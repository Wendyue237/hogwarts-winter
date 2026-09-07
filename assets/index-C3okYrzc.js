(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="180",Fs={ROTATE:0,DOLLY:1,PAN:2},Is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},If=0,Bc=1,Uf=2,du=1,pu=2,di=3,Ui=0,an=1,_e=2,_i=0,Os=1,Ni=2,kc=3,Hc=4,Nf=5,ji=100,Ff=101,Of=102,zf=103,Bf=104,kf=200,Hf=201,Vf=202,Gf=203,sl=204,rl=205,Wf=206,Xf=207,qf=208,Yf=209,jf=210,Zf=211,Kf=212,$f=213,Jf=214,ol=0,al=1,ll=2,Hs=3,cl=4,hl=5,ul=6,fl=7,mu=0,Qf=1,td=2,Di=0,gu=1,_u=2,vu=3,ic=4,xu=5,yu=6,Mu=7,Su=300,Vs=301,Gs=302,dl=303,pl=304,na=306,ei=1e3,$i=1001,ml=1002,Tn=1003,ed=1004,Jr=1005,jn=1006,ga=1007,Ji=1008,ni=1009,wu=1010,bu=1011,Er=1012,sc=1013,ss=1014,Zn=1015,$n=1016,rc=1017,oc=1018,Tr=1020,Eu=35902,Tu=35899,Au=1021,Ru=1022,Wn=1023,Ar=1026,Rr=1027,ac=1028,lc=1029,Cu=1030,cc=1031,hc=1033,Fo=33776,Oo=33777,zo=33778,Bo=33779,gl=35840,_l=35841,vl=35842,xl=35843,yl=36196,Ml=37492,Sl=37496,wl=37808,bl=37809,El=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Dl=37816,Ll=37817,Il=37818,Ul=37819,Nl=37820,Fl=37821,Ol=36492,zl=36494,Bl=36495,kl=36283,Hl=36284,Vl=36285,Gl=36286,nd=3200,id=3201,Pu=0,sd=1,Ai="",Ae="srgb",Ws="srgb-linear",Wo="linear",me="srgb",ds=7680,Vc=519,rd=512,od=513,ad=514,Du=515,ld=516,cd=517,hd=518,ud=519,Wl=35044,Gc="300 es",Kn=2e3,Xo=2001;class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wc=1234567;const _r=Math.PI/180,Xs=180/Math.PI;function Jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function uc(i,t){return(i%t+t)%t}function fd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function dd(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function pd(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function md(i,t=1){return t-Math.abs(uc(i,t*2)-t)}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xd(i,t){return i+Math.random()*(t-i)}function yd(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Wc=i);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(i){return i*_r}function wd(i){return i*Xs}function bd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const An={DEG2RAD:_r,RAD2DEG:Xs,generateUUID:Jn,clamp:ee,euclideanModulo:uc,mapLinear:fd,inverseLerp:dd,lerp:vr,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:vd,randFloat:xd,randFloatSpread:yd,seededRandom:Md,degToRad:Sd,radToDeg:wd,isPowerOfTwo:bd,ceilPowerOfTwo:Ed,floorPowerOfTwo:Td,setQuaternionFromProperEuler:Ad,normalize:ge,denormalize:Vn};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],p=r[o+1],_=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=v;return}if(h!==v||l!==d||c!==p||u!==_){let f=1-a;const m=l*d+c*p+u*_+h*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const b=Math.sqrt(y),A=Math.atan2(b,m*x);f=Math.sin(f*A)/b,a=Math.sin(a*A)/b}const M=a*x;if(l=l*f+d*M,c=c*f+p*M,u=u*f+_*M,h=h*f+v*M,f===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+u*h+l*p-c*d,t[e+1]=l*_+u*d+c*h-a*p,t[e+2]=c*_+u*p+a*d-l*h,t[e+3]=u*_-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"YXZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"ZXY":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"ZYX":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"YZX":this._x=d*u*h+c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h-d*p*_;break;case"XZY":this._x=d*u*h-c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _a=new I,Xc=new rs;class ne{constructor(t,e,n,s,r,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],_=n[8],v=s[0],f=s[3],m=s[6],x=s[1],y=s[4],M=s[7],b=s[2],A=s[5],S=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*f+a*y+l*A,r[6]=o*m+a*M+l*S,r[1]=c*v+u*x+h*b,r[4]=c*f+u*y+h*A,r[7]=c*m+u*M+h*S,r[2]=d*v+p*x+_*b,r[5]=d*f+p*y+_*A,r[8]=d*m+p*M+_*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,_=e*h+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const va=new ne;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=qo("canvas");return i.style.display="block",i}const qc={};function Cr(i){i in qc||(qc[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Yc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:t,whitePoint:n,transfer:Wo,toXYZ:Yc,fromXYZ:jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Yc,fromXYZ:jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}const ae=Pd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ps;class Dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=qo("canvas")),ps.width=t.width,ps.height=t.height;const s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class fc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Id=0;const ya=new I;class ln extends hs{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=$i,s=$i,r=jn,o=Ji,a=Wn,l=ni,c=ln.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Jn(),this.name="",this.source=new fc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Su;ln.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],_=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(_-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(_+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,b=(m+1)/2,A=(u+d)/4,S=(h+v)/4,L=(_+f)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=S/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=L/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=S/r,s=L/r),this.set(n,s,r,e),this}let x=Math.sqrt((f-_)*(f-_)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(f-_)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends hs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ln(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends Ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Iu extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),to.subVectors(this.max,nr),ms.subVectors(t.a,nr),gs.subVectors(t.b,nr),_s.subVectors(t.c,nr),yi.subVectors(gs,ms),Mi.subVectors(_s,gs),Hi.subVectors(ms,_s);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Hi.z,Hi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Hi.z,0,-Hi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Hi.y,Hi.x,0];return!Ma(e,ms,gs,_s,to)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,ms,gs,_s,to))?!1:(eo.crossVectors(yi,Mi),e=[eo.x,eo.y,eo.z],Ma(e,ms,gs,_s,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new I,new I,new I,new I,new I,new I,new I,new I],zn=new I,Qr=new oi,ms=new I,gs=new I,_s=new I,yi=new I,Mi=new I,Hi=new I,nr=new I,to=new I,eo=new I,Vi=new I;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);const a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Fd=new oi,ir=new I,Sa=new I;class us{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Sa)),this.expandByPoint(ir.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ci=new I,wa=new I,no=new I,Si=new I,ba=new I,io=new I,Ea=new I;class Vr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(wa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Si.dot(this.direction),l=-Si.dot(no),c=Si.lengthSq(),u=Math.abs(1-o*o);let h,d,p,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const v=1/u;h*=v,d*=v,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wa).addScaledVector(no,d),p}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),io.subVectors(n,t),Ea.crossVectors(ba,io);let o=this.direction.dot(Ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);const l=a*this.direction.dot(io.crossVectors(Si,io));if(l<0)return null;const c=a*this.direction.dot(ba.cross(Si));if(c<0||l+c>o)return null;const u=-a*Si.dot(Ea);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,o,a,l,c,u,h,d,p,_,v,f){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,p,_,v,f)}set(t,e,n,s,r,o,a,l,c,u,h,d,p,_,v,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=_,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,p=o*h,_=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+_*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,p=l*h,_=c*u,v=c*h;e[0]=d+v*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,p=l*h,_=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,p=o*h,_=a*u,v=a*h;e[0]=l*u,e[4]=_*c-p,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,_=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=_*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+_,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*l,p=o*c,_=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=p*h-_,e[2]=_*h-p,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,zd)}lookAt(t,e,n){const s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),wi.crossVectors(n,yn),wi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),wi.crossVectors(n,yn)),wi.normalize(),so.crossVectors(yn,wi),s[0]=wi.x,s[4]=so.x,s[8]=yn.x,s[1]=wi.y,s[5]=so.y,s[9]=yn.y,s[2]=wi.z,s[6]=so.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],_=n[2],v=n[6],f=n[10],m=n[14],x=n[3],y=n[7],M=n[11],b=n[15],A=s[0],S=s[4],L=s[8],E=s[12],w=s[1],z=s[5],F=s[9],H=s[13],X=s[2],Z=s[6],G=s[10],j=s[14],Y=s[3],ot=s[7],dt=s[11],vt=s[15];return r[0]=o*A+a*w+l*X+c*Y,r[4]=o*S+a*z+l*Z+c*ot,r[8]=o*L+a*F+l*G+c*dt,r[12]=o*E+a*H+l*j+c*vt,r[1]=u*A+h*w+d*X+p*Y,r[5]=u*S+h*z+d*Z+p*ot,r[9]=u*L+h*F+d*G+p*dt,r[13]=u*E+h*H+d*j+p*vt,r[2]=_*A+v*w+f*X+m*Y,r[6]=_*S+v*z+f*Z+m*ot,r[10]=_*L+v*F+f*G+m*dt,r[14]=_*E+v*H+f*j+m*vt,r[3]=x*A+y*w+M*X+b*Y,r[7]=x*S+y*z+M*Z+b*ot,r[11]=x*L+y*F+M*G+b*dt,r[15]=x*E+y*H+M*j+b*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],_=t[3],v=t[7],f=t[11],m=t[15];return _*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*p-n*l*p)+v*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+f*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],_=t[12],v=t[13],f=t[14],m=t[15],x=h*f*c-v*d*c+v*l*p-a*f*p-h*l*m+a*d*m,y=_*d*c-u*f*c-_*l*p+o*f*p+u*l*m-o*d*m,M=u*v*c-_*h*c+_*a*p-o*v*p-u*a*m+o*h*m,b=_*h*l-u*v*l-_*a*d+o*v*d+u*a*f-o*h*f,A=e*x+n*y+s*M+r*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/A;return t[0]=x*S,t[1]=(v*d*r-h*f*r-v*s*p+n*f*p+h*s*m-n*d*m)*S,t[2]=(a*f*r-v*l*r+v*s*c-n*f*c-a*s*m+n*l*m)*S,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*p-n*l*p)*S,t[4]=y*S,t[5]=(u*f*r-_*d*r+_*s*p-e*f*p-u*s*m+e*d*m)*S,t[6]=(_*l*r-o*f*r-_*s*c+e*f*c+o*s*m-e*l*m)*S,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*p+e*l*p)*S,t[8]=M*S,t[9]=(_*h*r-u*v*r-_*n*p+e*v*p+u*n*m-e*h*m)*S,t[10]=(o*v*r-_*a*r+_*n*c-e*v*c-o*n*m+e*a*m)*S,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*p-e*a*p)*S,t[12]=b*S,t[13]=(u*v*s-_*h*s+_*n*d-e*v*d-u*n*f+e*h*f)*S,t[14]=(_*a*s-o*v*s-_*n*l+e*v*l+o*n*f-e*a*f)*S,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*S,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,_=r*h,v=o*u,f=o*h,m=a*h,x=l*c,y=l*u,M=l*h,b=n.x,A=n.y,S=n.z;return s[0]=(1-(v+m))*b,s[1]=(p+M)*b,s[2]=(_-y)*b,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+m))*A,s[6]=(f+x)*A,s[7]=0,s[8]=(_+y)*S,s[9]=(f-x)*S,s[10]=(1-(d+v))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);const c=1/r,u=1/o,h=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Kn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let _,v;if(l)_=r/(o-r),v=o*r/(o-r);else if(a===Kn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Xo)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let _,v;if(l)_=1/(o-r),v=o/(o-r);else if(a===Kn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===Xo)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vs=new I,Bn=new he,Od=new I(0,0,0),zd=new I(1,1,1),wi=new I,so=new I,yn=new I,Zc=new he,Kc=new rs;class ii{constructor(t=0,e=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const $c=new I,xs=new rs,hi=new he,ro=new I,sr=new I,kd=new I,Hd=new rs,Jc=new I(1,0,0),Qc=new I(0,1,0),th=new I(0,0,1),eh={type:"added"},Vd={type:"removed"},ys={type:"childadded",child:null},Ta={type:"childremoved",child:null};class we extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new I,e=new ii,n=new rs,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ne}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(sr,ro,this.up):hi.lookAt(ro,sr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(hi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new I,ui=new I,Aa=new I,fi=new I,Ms=new I,Ss=new I,nh=new I,Ra=new I,Ca=new I,Pa=new I,Da=new de,La=new de,Ia=new de;class Nn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ui.subVectors(n,e),Aa.subVectors(t,e);const o=kn.dot(kn),a=kn.dot(ui),l=kn.dot(Aa),c=ui.dot(ui),u=ui.dot(Aa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Da.setScalar(0),La.setScalar(0),Ia.setScalar(0),Da.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),Ia.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Da,r.x),o.addScaledVector(La,r.y),o.addScaledVector(Ia,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ui.subVectors(t,e),kn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),kn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ms.subVectors(s,n),Ss.subVectors(r,n),Ra.subVectors(t,n);const l=Ms.dot(Ra),c=Ss.dot(Ra);if(l<=0&&c<=0)return e.copy(n);Ca.subVectors(t,s);const u=Ms.dot(Ca),h=Ss.dot(Ca);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ms,o);Pa.subVectors(t,r);const p=Ms.dot(Pa),_=Ss.dot(Pa);if(_>=0&&p<=_)return e.copy(r);const v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Ss,a);const f=u*_-p*h;if(f<=0&&h-u>=0&&p-_>=0)return nh.subVectors(r,s),a=(h-u)/(h-u+(p-_)),e.copy(s).addScaledVector(nh,a);const m=1/(f+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(Ms,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=uc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ae.workingToColorSpace(sn.copy(this),t),Math.round(ee(sn.r*255,0,255))*65536+Math.round(ee(sn.g*255,0,255))*256+Math.round(ee(sn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ae){ae.workingToColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(oo);const n=vr(bi.h,oo.h,e),s=vr(bi.s,oo.s,e),r=vr(bi.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new zt;zt.NAMES=Uu;let Gd=0;class Fi extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Os,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pn extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new I,ao=new ft;let Wd=0;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}}class Nu extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fu extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xd=0;const Pn=new he,Na=new we,ws=new I,Mn=new oi,rr=new oi,Ze=new I;class oe extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?Fu:Nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Mn.min,rr.min),Mn.expandByPoint(Ze),Ze.addVectors(Mn.max,rr.max),Mn.expandByPoint(Ze)):(Mn.expandByPoint(rr.min),Mn.expandByPoint(rr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ze.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Ze.add(ws)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new I,l[L]=new I;const c=new I,u=new I,h=new I,d=new ft,p=new ft,_=new ft,v=new I,f=new I;function m(L,E,w){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,w),u.sub(c),h.sub(c),p.sub(d),_.sub(d);const z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(z),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(z),a[L].add(v),a[E].add(v),a[w].add(v),l[L].add(f),l[E].add(f),l[w].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,E=x.length;L<E;++L){const w=x[L],z=w.start,F=w.count;for(let H=z,X=z+F;H<X;H+=3)m(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new I,M=new I,b=new I,A=new I;function S(L){b.fromBufferAttribute(s,L),A.copy(b);const E=a[L];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),M.crossVectors(A,E);const z=M.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,z)}for(let L=0,E=x.length;L<E;++L){const w=x[L],z=w.start,F=w.count;for(let H=z,X=z+F;H<X;H+=3)S(t.getX(H+0)),S(t.getX(H+1)),S(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,f),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,_=0;for(let v=0,f=l.length;v<f;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let m=0;m<u;m++)d[_++]=c[p++]}return new Je(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ih=new he,Gi=new Vr,lo=new us,sh=new I,co=new I,ho=new I,uo=new I,Fa=new I,fo=new I,rh=new I,po=new I;class Qt extends we{constructor(t=new oe,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Fa.fromBufferAttribute(h,t),o?fo.addScaledVector(Fa,u):fo.addScaledVector(Fa.sub(e),u))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(lo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(lo,sh)===null||Gi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const f=d[_],m=o[f.materialIndex],x=Math.max(f.start,p.start),y=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,b=y;M<b;M+=3){const A=a.getX(M),S=a.getX(M+1),L=a.getX(M+2);s=mo(this,m,t,n,c,u,h,A,S,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let f=_,m=v;f<m;f+=3){const x=a.getX(f),y=a.getX(f+1),M=a.getX(f+2);s=mo(this,o,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const f=d[_],m=o[f.materialIndex],x=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,b=y;M<b;M+=3){const A=M,S=M+1,L=M+2;s=mo(this,m,t,n,c,u,h,A,S,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=_,m=v;f<m;f+=3){const x=f,y=f+1,M=f+2;s=mo(this,o,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function qd(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ui,a),l===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,co),i.getVertexPosition(l,ho),i.getVertexPosition(c,uo);const u=qd(i,t,e,n,co,ho,uo,rh);if(u){const h=new I;Nn.getBarycoord(rh,co,ho,uo,h),s&&(u.uv=Nn.getInterpolatedAttribute(s,a,l,c,h,new ft)),r&&(u.uv1=Nn.getInterpolatedAttribute(r,a,l,c,h,new ft)),o&&(u.normal=Nn.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};Nn.getNormal(co,ho,uo,d.normal),u.face=d,u.barycoord=h}return u}class Qe extends oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function _(v,f,m,x,y,M,b,A,S,L,E){const w=M/S,z=b/L,F=M/2,H=b/2,X=A/2,Z=S+1,G=L+1;let j=0,Y=0;const ot=new I;for(let dt=0;dt<G;dt++){const vt=dt*z-H;for(let At=0;At<Z;At++){const Ut=At*w-F;ot[v]=Ut*x,ot[f]=vt*y,ot[m]=X,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[f]=0,ot[m]=A>0?1:-1,u.push(ot.x,ot.y,ot.z),h.push(At/S),h.push(1-dt/L),j+=1}}for(let dt=0;dt<L;dt++)for(let vt=0;vt<S;vt++){const At=d+vt+Z*dt,Ut=d+vt+Z*(dt+1),Wt=d+(vt+1)+Z*(dt+1),qt=d+(vt+1)+Z*dt;l.push(At,Ut,qt),l.push(Ut,Wt,qt),Y+=6}a.addGroup(p,Y,E),p+=Y,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function Yd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Ys={clone:qs,merge:un};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zu extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new I,oh=new ft,ah=new ft;class $e extends zu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,oh,ah),e.subVectors(ah,oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,Es=1;class Kd extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(bs,Es,t,e);s.layers=this.layers,this.add(s);const r=new $e(bs,Es,t,e);r.layers=this.layers,this.add(r);const o=new $e(bs,Es,t,e);o.layers=this.layers,this.add(o);const a=new $e(bs,Es,t,e);a.layers=this.layers,this.add(a);const l=new $e(bs,Es,t,e);l.layers=this.layers,this.add(l);const c=new $e(bs,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Bu extends ln{constructor(t=[],e=Vs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $d extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:_i});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=jn),new Kd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ht extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Gr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new Gr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new pc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wr extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new I;class Yo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pr extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const or=new I,As=new I,Rs=new I,Cs=new ft,ar=new ft,ku=new he,go=new I,lr=new I,_o=new I,lh=new ft,za=new ft,ch=new ft;class jo extends we{constructor(t=new Pr){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qd(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Yo(n,3,0,!1)),Ts.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),ku.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;vo(go.set(-.5,-.5,0),Rs,o,As,s,r),vo(lr.set(.5,-.5,0),Rs,o,As,s,r),vo(_o.set(.5,.5,0),Rs,o,As,s,r),lh.set(0,0),za.set(1,0),ch.set(1,1);let a=t.ray.intersectTriangle(go,lr,_o,!1,or);if(a===null&&(vo(lr.set(-.5,.5,0),Rs,o,As,s,r),za.set(0,1),a=t.ray.intersectTriangle(go,_o,lr,!1,or),a===null))return;const l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:Nn.getInterpolation(or,go,lr,_o,lh,za,ch,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vo(i,t,e,n,s,r){Cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*Cs.x-s*Cs.y,ar.y=s*Cs.x+r*Cs.y):ar.copy(Cs),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(ku)}class tp extends ln{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Tn,u=Tn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hh extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new he,uh=new he,xo=[],fh=new oi,ep=new he,cr=new Qt,hr=new us;class Ne extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),fh.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(fh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),hr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),uh.multiplyMatrices(n,Ps),cr.matrixWorld=uh,cr.raycast(t,xo);for(let o=0,a=xo.length;o<a;o++){const l=xo[o];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tp(new Float32Array(s*this.count),s,this.count,ac,Zn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ba=new I,np=new I,ip=new ne;class pi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ba.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new us,sp=new ft(.5,.5),yo=new I;class mc{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],_=r[8],v=r[9],f=r[10],m=r[11],x=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,p-u,m-_,b-x).normalize(),s[1].setComponents(c+o,p+u,m+_,b+x).normalize(),s[2].setComponents(c+a,p+h,m+v,b+y).normalize(),s[3].setComponents(c-a,p-h,m-v,b-y).normalize(),n)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,p-d,m-f,b-M).normalize();else if(s[4].setComponents(c-l,p-d,m-f,b-M).normalize(),e===Kn)s[5].setComponents(c+l,p+d,m+f,b+M).normalize();else if(e===Xo)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=sp.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hu extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Zo=new I,Ko=new I,dh=new he,ur=new Vr,Mo=new us,ka=new I,ph=new I;class rp extends we{constructor(t=new oe,e=new Hu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zo.fromBufferAttribute(e,s-1),Ko.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zo.distanceTo(Ko);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;dh.copy(s).invert(),ur.copy(t.ray).applyMatrix4(dh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=p,f=_-1;v<f;v+=c){const m=u.getX(v),x=u.getX(v+1),y=So(this,t,ur,l,m,x,v);y&&e.push(y)}if(this.isLineLoop){const v=u.getX(_-1),f=u.getX(p),m=So(this,t,ur,l,v,f,_-1);m&&e.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let v=p,f=_-1;v<f;v+=c){const m=So(this,t,ur,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=So(this,t,ur,l,_-1,p,_-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function So(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Zo.fromBufferAttribute(a,s),Ko.fromBufferAttribute(a,r),e.distanceSqToSegment(Zo,Ko,ka,ph)>n)return;ka.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ka);if(!(c<t.near||c>t.far))return{distance:c,point:ph.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const mh=new I,gh=new I;class op extends rp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mh.fromBufferAttribute(e,s),gh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mh.distanceTo(gh);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class si extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _h=new he,Xl=new Vr,wo=new us,bo=new I;class xi extends we{constructor(t=new oe,e=new si){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;_h.copy(s).invert(),Xl.copy(t.ray).applyMatrix4(_h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,v=p;_<v;_++){const f=c.getX(_);bo.fromBufferAttribute(h,f),vh(bo,f,l,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,v=p;_<v;_++)bo.fromBufferAttribute(h,_),vh(bo,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vh(i,t,e,n,s,r,o){const a=Xl.distanceSqToPoint(i);if(a<e){const l=new I;Xl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ze extends ln{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vu extends ln{constructor(t,e,n=ss,s,r,o,a=Tn,l=Tn,c,u=Ar,h=1){if(u!==Ar&&u!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gu extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class gc extends oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,p=2*h+d,_=n*2+r,v=s+1,f=new I,m=new I;for(let x=0;x<=_;x++){let y=0,M=0,b=0,A=0;if(x<=n){const E=x/n,w=E*Math.PI/2;M=-u-t*Math.cos(w),b=t*Math.sin(w),A=-t*Math.cos(w),y=E*h}else if(x<=n+r){const E=(x-n)/r;M=-u+E*e,b=t,A=0,y=h+E*d}else{const E=(x-n-r)/n,w=E*Math.PI/2;M=u+t*Math.sin(w),b=t*Math.cos(w),A=t*Math.sin(w),y=h+d+E*h}const S=Math.max(0,Math.min(1,y/p));let L=0;x===0?L=.5/s:x===_&&(L=-.5/s);for(let E=0;E<=s;E++){const w=E/s,z=w*Math.PI*2,F=Math.sin(z),H=Math.cos(z);m.x=-b*H,m.y=M,m.z=b*F,a.push(m.x,m.y,m.z),f.set(-b*H,A,b*F),f.normalize(),l.push(f.x,f.y,f.z),c.push(w+L,S)}if(x>0){const E=(x-1)*v;for(let w=0;w<s;w++){const z=E+w,F=E+w+1,H=x*v+w,X=x*v+w+1;o.push(z,F,H),o.push(F,X,H)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Gn extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ee extends oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let _=0;const v=[],f=n/2;let m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(p,2));function x(){const M=new I,b=new I;let A=0;const S=(e-t)/n;for(let L=0;L<=r;L++){const E=[],w=L/r,z=w*(e-t)+t;for(let F=0;F<=s;F++){const H=F/s,X=H*l+a,Z=Math.sin(X),G=Math.cos(X);b.x=z*Z,b.y=-w*n+f,b.z=z*G,h.push(b.x,b.y,b.z),M.set(Z,S,G).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-w),E.push(_++)}v.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const w=v[E][L],z=v[E+1][L],F=v[E+1][L+1],H=v[E][L+1];(t>0||E!==0)&&(u.push(w,z,H),A+=3),(e>0||E!==r-1)&&(u.push(z,F,H),A+=3)}c.addGroup(m,A,0),m+=A}function y(M){const b=_,A=new ft,S=new I;let L=0;const E=M===!0?t:e,w=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,f*w,0),d.push(0,w,0),p.push(.5,.5),_++;const z=_;for(let F=0;F<=s;F++){const X=F/s*l+a,Z=Math.cos(X),G=Math.sin(X);S.x=E*G,S.y=f*w,S.z=E*Z,h.push(S.x,S.y,S.z),d.push(0,w,0),A.x=Z*.5+.5,A.y=G*.5*w+.5,p.push(A.x,A.y),_++}for(let F=0;F<s;F++){const H=b+F,X=z+F;M===!0?u.push(X,X+1,H):u.push(X+1,X,H),L+=3}c.addGroup(m,L,M===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tn extends Ee{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ia extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new I,M=new I,b=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],M),p(e[A+2],b),l(y,M,b,x)}function l(x,y,M,b){const A=b+1,S=[];for(let L=0;L<=A;L++){S[L]=[];const E=x.clone().lerp(M,L/A),w=y.clone().lerp(M,L/A),z=A-L;for(let F=0;F<=z;F++)F===0&&L===A?S[L][F]=E:S[L][F]=E.clone().lerp(w,F/z)}for(let L=0;L<A;L++)for(let E=0;E<2*(A-L)-1;E++){const w=Math.floor(E/2);E%2===0?(d(S[L][w+1]),d(S[L+1][w]),d(S[L][w])):(d(S[L][w+1]),d(S[L+1][w+1]),d(S[L+1][w]))}}function c(x){const y=new I;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=f(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;o.push(M,1-b)}_(),h()}function h(){for(let x=0;x<o.length;x+=6){const y=o[x+0],M=o[x+2],b=o[x+4],A=Math.max(y,M,b),S=Math.min(y,M,b);A>.9&&S<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function _(){const x=new I,y=new I,M=new I,b=new I,A=new ft,S=new ft,L=new ft;for(let E=0,w=0;E<r.length;E+=9,w+=6){x.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),A.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),L.set(o[w+4],o[w+5]),b.copy(x).add(y).add(M).divideScalar(3);const z=f(b);v(A,w+0,x,z),v(S,w+2,y,z),v(L,w+4,M,z)}}function v(x,y,M,b){b<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=b/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.details)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new he;for(let p=0;p<=t;p++){const _=p/t;s[p]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dr extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ap extends Dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Eo=new I,Ha=new _c,Va=new _c,Ga=new _c;class Xr extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),_<1e-4&&(_=v),f<1e-4&&(f=v),Ha.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,v,f),Va.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,v,f),Ga.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,v,f)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Va.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ga.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Ha.calc(l),Va.calc(l),Ga.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lp(i,t){const e=1-i;return e*e*t}function cp(i,t){return 2*(1-i)*i*t}function hp(i,t){return i*i*t}function xr(i,t,e,n){return lp(i,t)+cp(i,e)+hp(i,n)}function up(i,t){const e=1-i;return e*e*e*t}function fp(i,t){const e=1-i;return 3*e*e*i*t}function dp(i,t){return 3*(1-i)*i*i*t}function pp(i,t){return i*i*i*t}function yr(i,t,e,n,s){return up(i,t)+fp(i,e)+dp(i,n)+pp(i,s)}class Wu extends ai{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mp extends ai{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y),yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xu extends ai{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gp extends ai{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends ai{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends ai{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(xh(a,l.x,c.x,u.x,h.x),xh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var $o=Object.freeze({__proto__:null,ArcCurve:ap,CatmullRomCurve3:Xr,CubicBezierCurve:Wu,CubicBezierCurve3:mp,EllipseCurve:Dr,LineCurve:Xu,LineCurve3:gp,QuadraticBezierCurve:qu,QuadraticBezierCurve3:Yu,SplineCurve:ju});class _p extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $o[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $o[s.type]().fromJSON(s))}return this}}class Lr extends _p{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xu(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new qu(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Wu(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ju(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Dr(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mn extends Lr{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Lr().fromJSON(s))}return this}}function vp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Zu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=wp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){const p=i[d],_=i[d+1];p<a&&(a=p),_<l&&(l=_),p>u&&(u=p),_>h&&(h=_)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ir(r,o,e,a,l,c,0),o}function Zu(i,t,e,n,s){let r;if(s===Up(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=yh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=yh(o/n|0,i[o],i[o+1],r);return r&&js(r,r.next)&&(Nr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(js(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Rp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?yp(i,n,s,r):xp(i)){t.push(l.i,i.i,c.i),Nr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Mp(os(i),t),Ir(i,t,e,n,s,r,2)):o===2&&Sp(i,t,e,n,s,r):Ir(os(i),t,e,n,s,r,1);break}}}function xp(i){const t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=p&&mr(s,a,r,l,o,c,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function yp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,l,c),_=Math.min(u,h,d),v=Math.max(a,l,c),f=Math.max(u,h,d),m=ql(p,_,t,e,n),x=ql(v,f,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=_&&y.y<=f&&y!==s&&y!==o&&mr(a,u,l,h,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=v&&M.y>=_&&M.y<=f&&M!==s&&M!==o&&mr(a,u,l,h,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=v&&y.y>=_&&y.y<=f&&y!==s&&y!==o&&mr(a,u,l,h,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=_&&M.y<=f&&M!==s&&M!==o&&mr(a,u,l,h,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Mp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!js(n,s)&&$u(n,e,e.next,s)&&Ur(n,s)&&Ur(s,n)&&(t.push(n.i,e.i,s.i),Nr(e),Nr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function Sp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dp(o,a)){let l=Ju(o,a);o=os(o,o.next),l=os(l,l.next),Ir(o,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function wp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Zu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Pp(c))}s.sort(bp);for(let r=0;r<s.length;r++)e=Ep(s[r],e);return e}function bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ep(i,t){const e=Tp(i,t);if(!e)return t;const n=Ju(e,i);return os(n,n.next),os(e,e.next)}function Tp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(js(i,e))return e;do{if(js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ku(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Ur(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Ap(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Ap(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function Rp(i,t,e,n){let s=i;do s.z===0&&(s.z=ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ku(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ku(i,t,e,n,s,r,o,a)}function Dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lp(i,t)&&(Ur(i,t)&&Ur(t,i)&&Ip(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||js(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function js(i,t){return i.x===t.x&&i.y===t.y}function $u(i,t,e,n){const s=Ao(Ie(i,t,e)),r=Ao(Ie(i,t,n)),o=Ao(Ie(e,n,i)),a=Ao(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&To(i,e,t)||r===0&&To(i,n,t)||o===0&&To(e,i,n)||a===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ao(i){return i>0?1:i<0?-1:0}function Lp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ju(i,t){const e=Yl(i.i,i.x,i.y),n=Yl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yh(i,t,e,n){const s=Yl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Np{static triangulate(t,e,n=2){return vp(t,e,n)}}class mi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Mh(t),Sh(n,t);let o=t.length;e.forEach(Mh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sh(n,e[l]);const a=Np.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Mh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Js extends oe{constructor(t=new mn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Fp;let y,M=!1,b,A,S,L;m&&(y=m.getSpacedPoints(u),M=!0,d=!1,b=m.computeFrenetFrames(u,!1),A=new I,S=new I,L=new I),d||(f=0,p=0,_=0,v=0);const E=a.extractPoints(c);let w=E.shape;const z=E.holes;if(!mi.isClockWise(w)){w=w.reverse();for(let T=0,P=z.length;T<P;T++){const R=z[T];mi.isClockWise(R)&&(z[T]=R.reverse())}}function H(T){const R=10000000000000001e-36;let C=T[0];for(let B=1;B<=T.length;B++){const N=B%T.length,q=T[N],nt=q.x-C.x,et=q.y-C.y,U=nt*nt+et*et,D=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(C.x),Math.abs(C.y)),K=R*D*D;if(U<=K){T.splice(N,1),B--;continue}C=q}}H(w),z.forEach(H);const X=z.length,Z=w;for(let T=0;T<X;T++){const P=z[T];w=w.concat(P)}function G(T,P,R){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(P,R)}const j=w.length;function Y(T,P,R){let C,B,N;const q=T.x-P.x,nt=T.y-P.y,et=R.x-T.x,U=R.y-T.y,D=q*q+nt*nt,K=q*U-nt*et;if(Math.abs(K)>Number.EPSILON){const it=Math.sqrt(D),_t=Math.sqrt(et*et+U*U),ct=P.x-nt/it,Vt=P.y+q/it,Tt=R.x-U/_t,Ot=R.y+et/_t,Bt=((Tt-ct)*U-(Ot-Vt)*et)/(q*U-nt*et);C=ct+q*Bt-T.x,B=Vt+nt*Bt-T.y;const bt=C*C+B*B;if(bt<=2)return new ft(C,B);N=Math.sqrt(bt/2)}else{let it=!1;q>Number.EPSILON?et>Number.EPSILON&&(it=!0):q<-Number.EPSILON?et<-Number.EPSILON&&(it=!0):Math.sign(nt)===Math.sign(U)&&(it=!0),it?(C=-nt,B=q,N=Math.sqrt(D)):(C=q,B=nt,N=Math.sqrt(D/2))}return new ft(C/N,B/N)}const ot=[];for(let T=0,P=Z.length,R=P-1,C=T+1;T<P;T++,R++,C++)R===P&&(R=0),C===P&&(C=0),ot[T]=Y(Z[T],Z[R],Z[C]);const dt=[];let vt,At=ot.concat();for(let T=0,P=X;T<P;T++){const R=z[T];vt=[];for(let C=0,B=R.length,N=B-1,q=C+1;C<B;C++,N++,q++)N===B&&(N=0),q===B&&(q=0),vt[C]=Y(R[C],R[N],R[q]);dt.push(vt),At=At.concat(vt)}let Ut;if(f===0)Ut=mi.triangulateShape(Z,z);else{const T=[],P=[];for(let R=0;R<f;R++){const C=R/f,B=p*Math.cos(C*Math.PI/2),N=_*Math.sin(C*Math.PI/2)+v;for(let q=0,nt=Z.length;q<nt;q++){const et=G(Z[q],ot[q],N);Dt(et.x,et.y,-B),C===0&&T.push(et)}for(let q=0,nt=X;q<nt;q++){const et=z[q];vt=dt[q];const U=[];for(let D=0,K=et.length;D<K;D++){const it=G(et[D],vt[D],N);Dt(it.x,it.y,-B),C===0&&U.push(it)}C===0&&P.push(U)}}Ut=mi.triangulateShape(T,P)}const Wt=Ut.length,qt=_+v;for(let T=0;T<j;T++){const P=d?G(w[T],At[T],qt):w[T];M?(S.copy(b.normals[0]).multiplyScalar(P.x),A.copy(b.binormals[0]).multiplyScalar(P.y),L.copy(y[0]).add(S).add(A),Dt(L.x,L.y,L.z)):Dt(P.x,P.y,0)}for(let T=1;T<=u;T++)for(let P=0;P<j;P++){const R=d?G(w[P],At[P],qt):w[P];M?(S.copy(b.normals[T]).multiplyScalar(R.x),A.copy(b.binormals[T]).multiplyScalar(R.y),L.copy(y[T]).add(S).add(A),Dt(L.x,L.y,L.z)):Dt(R.x,R.y,h/u*T)}for(let T=f-1;T>=0;T--){const P=T/f,R=p*Math.cos(P*Math.PI/2),C=_*Math.sin(P*Math.PI/2)+v;for(let B=0,N=Z.length;B<N;B++){const q=G(Z[B],ot[B],C);Dt(q.x,q.y,h+R)}for(let B=0,N=z.length;B<N;B++){const q=z[B];vt=dt[B];for(let nt=0,et=q.length;nt<et;nt++){const U=G(q[nt],vt[nt],C);M?Dt(U.x,U.y+y[u-1].y,y[u-1].x+R):Dt(U.x,U.y,h+R)}}}ut(),gt();function ut(){const T=s.length/3;if(d){let P=0,R=j*P;for(let C=0;C<Wt;C++){const B=Ut[C];It(B[2]+R,B[1]+R,B[0]+R)}P=u+f*2,R=j*P;for(let C=0;C<Wt;C++){const B=Ut[C];It(B[0]+R,B[1]+R,B[2]+R)}}else{for(let P=0;P<Wt;P++){const R=Ut[P];It(R[2],R[1],R[0])}for(let P=0;P<Wt;P++){const R=Ut[P];It(R[0]+j*u,R[1]+j*u,R[2]+j*u)}}n.addGroup(T,s.length/3-T,0)}function gt(){const T=s.length/3;let P=0;Rt(Z,P),P+=Z.length;for(let R=0,C=z.length;R<C;R++){const B=z[R];Rt(B,P),P+=B.length}n.addGroup(T,s.length/3-T,1)}function Rt(T,P){let R=T.length;for(;--R>=0;){const C=R;let B=R-1;B<0&&(B=T.length-1);for(let N=0,q=u+f*2;N<q;N++){const nt=j*N,et=j*(N+1),U=P+C+nt,D=P+B+nt,K=P+B+et,it=P+C+et;$(U,D,K,it)}}}function Dt(T,P,R){l.push(T),l.push(P),l.push(R)}function It(T,P,R){k(T),k(P),k(R);const C=s.length/3,B=x.generateTopUV(n,s,C-3,C-2,C-1);g(B[0]),g(B[1]),g(B[2])}function $(T,P,R,C){k(T),k(P),k(C),k(P),k(R),k(C);const B=s.length/3,N=x.generateSideWallUV(n,s,B-6,B-3,B-2,B-1);g(N[0]),g(N[1]),g(N[3]),g(N[1]),g(N[2]),g(N[3])}function k(T){s.push(l[T*3+0]),s.push(l[T*3+1]),s.push(l[T*3+2])}function g(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Op(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $o[s.type]().fromJSON(s)),new Js(n,t.options)}}const Fp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],p=t[s*3+1],_=t[s*3+2],v=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-h),new ft(d,1-_),new ft(v,1-m)]:[new ft(a,1-l),new ft(u,1-h),new ft(p,1-_),new ft(f,1-m)]}};function Op(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qr extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qr(t.radius,t.detail)}}class Fr extends oe{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,d=new ft,p=new I,_=new I,v=new I;let f=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-f,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:f=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-f,p.z=m*0,_.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(_)}for(let x=0;x<=e;x++){const y=n+x*u*s,M=Math.sin(y),b=Math.cos(y);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*M,h.y=t[A].y,h.z=t[A].x*b,o.push(h.x,h.y,h.z),d.x=x/e,d.y=A/(t.length-1),a.push(d.x,d.y);const S=l[3*A+0]*M,L=l[3*A+1],E=l[3*A+0]*b;c.push(S,L,E)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,b=M,A=M+t.length,S=M+t.length+1,L=M+1;r.push(b,A,L),r.push(S,L,A)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.points,t.segments,t.phiStart,t.phiLength)}}class vc extends ia{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vc(t.radius,t.detail)}}class Ge extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,p=[],_=[],v=[],f=[];for(let m=0;m<u;m++){const x=m*d-o;for(let y=0;y<c;y++){const M=y*h-r;_.push(M,-x,0),v.push(0,0,1),f.push(y/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const y=x+c*m,M=x+c*(m+1),b=x+1+c*(m+1),A=x+1+c*m;p.push(y,M,A),p.push(M,b,A)}this.setIndex(p),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qn extends oe{constructor(t=new mn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let p=d.shape;const _=d.holes;mi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=_.length;f<m;f++){const x=_[f];mi.isClockWise(x)===!0&&(_[f]=x.reverse())}const v=mi.triangulateShape(p,_);for(let f=0,m=_.length;f<m;f++){const x=_[f];p=p.concat(x)}for(let f=0,m=p.length;f<m;f++){const x=p[f];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let f=0,m=v.length;f<m;f++){const x=v[f],y=x[0]+h,M=x[1]+h,b=x[2]+h;n.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return zp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Qn(n,t.curveSegments)}}function zp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class fe extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,d=new I,p=[],_=[],v=[],f=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const A=b/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),f.push(A+M,1-y),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=u[m][x+1],M=u[m][x],b=u[m+1][x],A=u[m+1][x+1];(m!==0||o>0)&&p.push(y,M,A),(m!==n-1||l<Math.PI)&&p.push(M,b,A)}this.setIndex(p),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new I,h=new I,d=new I;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){const v=_/s*r,f=p/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(v),h.y=(t+e*Math.cos(f))*Math.sin(v),h.z=e*Math.sin(f),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){const v=(s+1)*p+_-1,f=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,x=(s+1)*p+_;o.push(v,f,x),o.push(f,m,x)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yr extends oe{constructor(t=new Yu(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new ft;let u=new I;const h=[],d=[],p=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(p,2));function v(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),x(),m()}function f(y){u=t.getPointAt(y/e,u);const M=o.normals[y],b=o.binormals[y];for(let A=0;A<=s;A++){const S=A/s*Math.PI*2,L=Math.sin(S),E=-Math.cos(S);l.x=E*M.x+L*b.x,l.y=E*M.y+L*b.y,l.z=E*M.z+L*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const b=(s+1)*(y-1)+(M-1),A=(s+1)*y+(M-1),S=(s+1)*y+M,L=(s+1)*(y-1)+M;_.push(b,A,L),_.push(A,S,L)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yr(new $o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bp extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wa extends wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class kp extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hp extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sa extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qi extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xa=new he,wh=new I,bh=new I;class xc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vp extends xc{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Xs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class yc extends sa{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Eh=new he,fr=new I,qa=new I;class Gp extends xc{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(fr),qa.copy(n.position),qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(qa),n.updateMatrixWorld(),s.makeTranslation(-fr.x,-fr.y,-fr.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,n.coordinateSystem,n.reversedDepth)}}class as extends sa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mc extends zu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wp extends xc{constructor(){super(new Mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ra extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Wp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xp extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class qp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Th=new he;class oa{constructor(t,e,n=0,s=1/0){this.ray=new Vr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return jl(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jl(t[s],this,n,e);return n.sort(Ah),n}}function Ah(i,t){return i.distance-t.distance}function jl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)jl(r[o],t,e,!0)}}class Rh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Ro=new oi;class Qu extends op{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new oe;r.setIndex(new Je(n,1)),r.setAttribute("position",new Je(s,3)),super(r,new Hu({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ro.setFromObject(this.object),Ro.isEmpty())return;const t=Ro.min,e=Ro.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Yp extends hs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ch(i,t,e,n){const s=jp(n);switch(e){case Au:return i*t;case ac:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case xl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case vl:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case zl:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(i){switch(i){case ni:case wu:return{byteLength:1,components:1};case Er:case bu:case $n:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case ss:case sc:case Zn:return{byteLength:4,components:1};case Eu:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zp(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<h.length;p++){const _=h[d],v=h[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){const v=h[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,jm=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Kp,alphahash_pars_fragment:$p,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:_m,color_vertex:vm,common:xm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:Sm,displacementmap_vertex:wm,emissivemap_fragment:bm,emissivemap_pars_fragment:Em,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Vm,envmap_vertex:Lm,fog_vertex:Im,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:zm,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:jm,lights_fragment_begin:Zm,lights_fragment_maps:Km,lights_fragment_end:$m,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:b0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:L0,shadowmap_vertex:I0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:z0,specularmap_fragment:B0,specularmap_pars_fragment:k0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:j0,background_vert:Z0,background_frag:K0,backgroundCube_vert:$0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:_g,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:yg,meshtoon_vert:Mg,meshtoon_frag:Sg,points_vert:wg,points_frag:bg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg},Ct={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Yn={basic:{uniforms:un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:un([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:un([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:un([Ct.points,Ct.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:un([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:un([Ct.common,Ct.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:un([Ct.sprite,Ct.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:un([Ct.common,Ct.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:un([Ct.lights,Ct.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Yn.physical={uniforms:un([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Co={r:0,b:0,g:0},Xi=new ii,Cg=new he;function Pg(i,t,e,n,s,r,o){const a=new zt(0);let l=r===!0?0:1,c,u,h=null,d=0,p=null;function _(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1;const b=_(y);b===null?m(a,l):b&&b.isColor&&(m(b,1),M=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,M){const b=_(M);b&&(b.isCubeTexture||b.mapping===na)?(u===void 0&&(u=new Qt(new Qe(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:qs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xi.copy(M.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Xi)),u.material.toneMapped=ae.getTransfer(b.colorSpace)!==me,(h!==b||d!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Qt(new Ge(2,2),new Oe({name:"BackgroundMaterial",uniforms:qs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(b.colorSpace)!==me,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB(Co,Ou(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,M,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:f,dispose:x}}function Dg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(w,z,F,H,X){let Z=!1;const G=h(H,F,z);r!==G&&(r=G,c(r.object)),Z=p(w,H,F,X),Z&&_(w,H,F,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(w,z,F,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,z,F){const H=F.wireframe===!0;let X=n[w.id];X===void 0&&(X={},n[w.id]=X);let Z=X[z.id];Z===void 0&&(Z={},X[z.id]=Z);let G=Z[H];return G===void 0&&(G=d(l()),Z[H]=G),G}function d(w){const z=[],F=[],H=[];for(let X=0;X<e;X++)z[X]=0,F[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:H,object:w,attributes:{},index:null}}function p(w,z,F,H){const X=r.attributes,Z=z.attributes;let G=0;const j=F.getAttributes();for(const Y in j)if(j[Y].location>=0){const dt=X[Y];let vt=Z[Y];if(vt===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor)),dt===void 0||dt.attribute!==vt||vt&&dt.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function _(w,z,F,H){const X={},Z=z.attributes;let G=0;const j=F.getAttributes();for(const Y in j)if(j[Y].location>=0){let dt=Z[Y];dt===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor));const vt={};vt.attribute=dt,dt&&dt.data&&(vt.data=dt.data),X[Y]=vt,G++}r.attributes=X,r.attributesNum=G,r.index=H}function v(){const w=r.newAttributes;for(let z=0,F=w.length;z<F;z++)w[z]=0}function f(w){m(w,0)}function m(w,z){const F=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;F[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),X[w]!==z&&(i.vertexAttribDivisor(w,z),X[w]=z)}function x(){const w=r.newAttributes,z=r.enabledAttributes;for(let F=0,H=z.length;F<H;F++)z[F]!==w[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function y(w,z,F,H,X,Z,G){G===!0?i.vertexAttribIPointer(w,z,F,X,Z):i.vertexAttribPointer(w,z,F,H,X,Z)}function M(w,z,F,H){v();const X=H.attributes,Z=F.getAttributes(),G=z.defaultAttributeValues;for(const j in Z){const Y=Z[j];if(Y.location>=0){let ot=X[j];if(ot===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),ot!==void 0){const dt=ot.normalized,vt=ot.itemSize,At=t.get(ot);if(At===void 0)continue;const Ut=At.buffer,Wt=At.type,qt=At.bytesPerElement,ut=Wt===i.INT||Wt===i.UNSIGNED_INT||ot.gpuType===sc;if(ot.isInterleavedBufferAttribute){const gt=ot.data,Rt=gt.stride,Dt=ot.offset;if(gt.isInstancedInterleavedBuffer){for(let It=0;It<Y.locationSize;It++)m(Y.location+It,gt.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let It=0;It<Y.locationSize;It++)f(Y.location+It);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let It=0;It<Y.locationSize;It++)y(Y.location+It,vt/Y.locationSize,Wt,dt,Rt*qt,(Dt+vt/Y.locationSize*It)*qt,ut)}else{if(ot.isInstancedBufferAttribute){for(let gt=0;gt<Y.locationSize;gt++)m(Y.location+gt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let gt=0;gt<Y.locationSize;gt++)f(Y.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let gt=0;gt<Y.locationSize;gt++)y(Y.location+gt,vt/Y.locationSize,Wt,dt,vt*qt,vt/Y.locationSize*gt*qt,ut)}}else if(G!==void 0){const dt=G[j];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(Y.location,dt);break;case 3:i.vertexAttrib3fv(Y.location,dt);break;case 4:i.vertexAttrib4fv(Y.location,dt);break;default:i.vertexAttrib1fv(Y.location,dt)}}}}x()}function b(){L();for(const w in n){const z=n[w];for(const F in z){const H=z[F];for(const X in H)u(H[X].object),delete H[X];delete z[F]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const z=n[w.id];for(const F in z){const H=z[F];for(const X in H)u(H[X].object),delete H[X];delete z[F]}delete n[w.id]}function S(w){for(const z in n){const F=n[z];if(F[w.id]===void 0)continue;const H=F[w.id];for(const X in H)u(H[X].object),delete H[X];delete F[w.id]}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function Lg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let v=0;v<h;v++)_+=u[v]*d[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ig(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Wn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const L=S===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ni&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Zn&&!L)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:b,maxSamples:A}}function Ug(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new pi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){const _=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,m=i.get(h);if(!s||_===null||_.length===0||r&&!f)r?u(null):c();else{const x=r?0:n,y=x*4;let M=m.clippingState||null;l.value=M,M=u(_,d,y,p);for(let b=0;b!==y;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,_){const v=h!==null?h.length:0;let f=null;if(v!==0){if(f=l.value,_!==!0||f===null){const m=p+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,M=p;y!==v;++y,M+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function Ng(i){let t=new WeakMap;function e(o,a){return a===dl?o.mapping=Vs:a===pl&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===dl||a===pl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new $d(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Us=4,Ph=[.125,.215,.35,.446,.526,.582],Zi=20,Ya=new Mc,Dh=new zt;let ja=null,Za=0,Ka=0,$a=!1;const Yi=(1+Math.sqrt(5))/2,Ds=1/Yi,Lh=[new I(-Yi,Ds,0),new I(Yi,Ds,0),new I(-Ds,0,Yi),new I(Ds,0,Yi),new I(0,Yi,-Ds),new I(0,Yi,Ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Fg=new I;class Ih{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Fg}=r;ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Za,Ka),this._renderer.xr.enabled=$a,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:$n,format:Wn,colorSpace:Ws,depthBuffer:!1},s=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=zg(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,n,s,r){const l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Dh),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new pn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),f=new Qt(new Qe,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(Dh),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const b=this._cubeSize;Po(s,M*b,y>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(f,l),h.render(t,l)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Vs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ya)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lh[(s-r-1)%Lh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Qt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),v=r/_,f=isFinite(r)?1+Math.floor(u*v):Zi;f>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Zi}`);const m=[];let x=0;for(let S=0;S<Zi;++S){const L=S/v,E=Math.exp(-L*L/2);m.push(E),S===0?x+=E:S<f&&(x+=2*E)}for(let S=0;S<m.length;S++)m[S]=m[S]/x;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const M=this._sizeLods[s],b=3*M*(s>y-Us?s-y+Us:0),A=4*(this._cubeSize-M);Po(e,b,A,3*M,2*M),l.setRenderTarget(e),l.render(h,Ya)}}function Og(i){const t=[],e=[],n=[];let s=i;const r=i-Us+1+Ph.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Us?l=Ph[o-i+Us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,v=3,f=2,m=1,x=new Float32Array(v*_*p),y=new Float32Array(f*_*p),M=new Float32Array(m*_*p);for(let A=0;A<p;A++){const S=A%3*2/3-1,L=A>2?0:-1,E=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];x.set(E,v*_*A),y.set(d,f*_*A);const w=[A,A,A,A,A,A];M.set(w,m*_*A)}const b=new oe;b.setAttribute("position",new Je(x,v)),b.setAttribute("uv",new Je(y,f)),b.setAttribute("faceIndex",new Je(M,m)),t.push(b),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(i,t,e){const n=new On(i,t,e);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zg(i,t,e){const n=new Float32Array(Zi),s=new I(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Nh(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Fh(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function Bg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===dl||l===pl,u=l===Vs||l===Gs;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ih(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Ih(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,_=h.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let y=0,M=x.length;y<M;y+=3){const b=x[y+0],A=x[y+1],S=x[y+2];d.push(b,A,A,S,S,b)}}else if(_!==void 0){const x=_.array;v=_.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const b=y+0,A=y+1,S=y+2;d.push(b,A,A,S,S,b)}}else return;const f=new(Lu(d)?Fu:Nu)(d,1);f.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,f)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Vg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*o,_),e.update(p,n,_))}function u(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let f=0;for(let m=0;m<_;m++)f+=p[m];e.update(f,n,1)}function h(d,p,_,v){if(_===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,_);let m=0;for(let x=0;x<_;x++)m+=p[x]*v[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,t,e){const n=new WeakMap,s=new de;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var p=w;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),v===!0&&(M=2),f===!0&&(M=3);let b=a.attributes.position.count*M,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const S=new Float32Array(b*A*4*h),L=new Iu(S,b,A,h);L.type=Zn,L.needsUpdate=!0;const E=M*4;for(let z=0;z<h;z++){const F=m[z],H=x[z],X=y[z],Z=b*A*4*z;for(let G=0;G<F.count;G++){const j=G*E;_===!0&&(s.fromBufferAttribute(F,G),S[Z+j+0]=s.x,S[Z+j+1]=s.y,S[Z+j+2]=s.z,S[Z+j+3]=0),v===!0&&(s.fromBufferAttribute(H,G),S[Z+j+4]=s.x,S[Z+j+5]=s.y,S[Z+j+6]=s.z,S[Z+j+7]=0),f===!0&&(s.fromBufferAttribute(X,G),S[Z+j+8]=s.x,S[Z+j+9]=s.y,S[Z+j+10]=s.z,S[Z+j+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new ft(b,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const ef=new ln,Oh=new Vu(1,1),nf=new Iu,sf=new Nd,rf=new Bu,zh=[],Bh=[],kh=new Float32Array(16),Hh=new Float32Array(9),Vh=new Float32Array(4);function Qs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function aa(i,t){let e=Bh[t];e===void 0&&(e=new Int32Array(t),Bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),je(e,n)}}function $g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),je(e,n)}}function Jg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),je(e,n)}}function Qg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function i_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function r_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function o_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function a_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Oh.compareFunction=Du,r=Oh):r=ef,e.setTexture2D(t||r,s)}function l_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sf,s)}function c_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rf,s)}function h_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nf,s)}function u_(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return jg;case 35666:return Zg;case 35674:return Kg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(i,t){i.uniform1fv(this.addr,t)}function d_(i,t){const e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function p_(i,t){const e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function m_(i,t){const e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function g_(i,t){const e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function __(i,t){const e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){const e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x_(i,t){i.uniform1iv(this.addr,t)}function y_(i,t){i.uniform2iv(this.addr,t)}function M_(i,t){i.uniform3iv(this.addr,t)}function S_(i,t){i.uniform4iv(this.addr,t)}function w_(i,t){i.uniform1uiv(this.addr,t)}function b_(i,t){i.uniform2uiv(this.addr,t)}function E_(i,t){i.uniform3uiv(this.addr,t)}function T_(i,t){i.uniform4uiv(this.addr,t)}function A_(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ef,r[o])}function R_(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sf,r[o])}function C_(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rf,r[o])}function P_(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nf,r[o])}function D_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return b_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}class L_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u_(e.type)}}class I_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}}class U_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function N_(i,t,e){const n=i.name,s=n.length;for(Ja.lastIndex=0;;){const r=Ja.exec(n),o=Ja.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gh(e,c===void 0?new L_(a,i,t):new I_(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new U_(a),Gh(e,h)),e=h}}}class ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);N_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Wh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const F_=37297;let O_=0;function z_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Xh=new ne;function B_(i){ae._getMatrix(Xh,ae.workingColorSpace,i);const t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(t),a)}else return r}function k_(i,t){const e=B_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H_(i,t){let e;switch(t){case gu:e="Linear";break;case _u:e="Reinhard";break;case vu:e="Cineon";break;case ic:e="ACESFilmic";break;case yu:e="AgX";break;case Mu:e="Neutral";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Do=new I;function V_(){ae.getLuminanceCoefficients(Do);const i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function W_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function gr(i){return i!==""}function Yh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(q_,j_)}const Y_=new Map;function j_(i,t){let e=ie[t];if(e===void 0){const n=Y_.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}const Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(i){return i.replace(Z_,K_)}function K_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function J_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Gs:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:t="ENVMAP_MODE_REFRACTION";break}return t}function t1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case td:t="ENVMAP_BLENDING_ADD";break}return t}function e1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$_(e),c=J_(e),u=Q_(e),h=t1(e),d=e1(e),p=G_(e),_=W_(r),v=s.createProgram();let f,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(gr).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(gr).join(`
`),m.length>0&&(m+=`
`)):(f=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),m=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ie.tonemapping_pars_fragment:"",e.toneMapping!==Di?H_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),o=Zl(o),o=Yh(o,e),o=jh(o,e),a=Zl(a),a=Yh(a,e),a=jh(a,e),o=Zh(o),a=Zh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+f+o,M=x+m+a,b=Wh(s,s.VERTEX_SHADER,y),A=Wh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,b),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(z){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",Z=F.trim(),G=H.trim(),j=X.trim();let Y=!0,ot=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,A);else{const dt=qh(s,b,"vertex"),vt=qh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Z+`
`+dt+`
`+vt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(G===""||j==="")&&(ot=!1);ot&&(z.diagnostics={runnable:Y,programLog:Z,vertexShader:{log:G,prefix:f},fragmentShader:{log:j,prefix:m}})}s.deleteShader(b),s.deleteShader(A),L=new ko(s,v),E=X_(s,v)}let L;this.getUniforms=function(){return L===void 0&&S(this),L};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,F_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let i1=0;class s1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new r1(t),e.set(t,n)),n}}class r1{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}}function o1(i,t,e,n,s,r,o){const a=new dc,l=new s1,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function f(E,w,z,F,H){const X=F.fog,Z=H.geometry,G=E.isMeshStandardMaterial?F.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||G),Y=j&&j.mapping===na?j.image.height:null,ot=_[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=dt!==void 0?dt.length:0;let At=0;Z.morphAttributes.position!==void 0&&(At=1),Z.morphAttributes.normal!==void 0&&(At=2),Z.morphAttributes.color!==void 0&&(At=3);let Ut,Wt,qt,ut;if(ot){const se=Yn[ot];Ut=se.vertexShader,Wt=se.fragmentShader}else Ut=E.vertexShader,Wt=E.fragmentShader,l.update(E),qt=l.getVertexShaderID(E),ut=l.getFragmentShaderID(E);const gt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Dt=H.isInstancedMesh===!0,It=H.isBatchedMesh===!0,$=!!E.map,k=!!E.matcap,g=!!j,T=!!E.aoMap,P=!!E.lightMap,R=!!E.bumpMap,C=!!E.normalMap,B=!!E.displacementMap,N=!!E.emissiveMap,q=!!E.metalnessMap,nt=!!E.roughnessMap,et=E.anisotropy>0,U=E.clearcoat>0,D=E.dispersion>0,K=E.iridescence>0,it=E.sheen>0,_t=E.transmission>0,ct=et&&!!E.anisotropyMap,Vt=U&&!!E.clearcoatMap,Tt=U&&!!E.clearcoatNormalMap,Ot=U&&!!E.clearcoatRoughnessMap,Bt=K&&!!E.iridescenceMap,bt=K&&!!E.iridescenceThicknessMap,Pt=it&&!!E.sheenColorMap,Zt=it&&!!E.sheenRoughnessMap,kt=!!E.specularMap,W=!!E.specularColorMap,st=!!E.specularIntensityMap,V=_t&&!!E.transmissionMap,J=_t&&!!E.thicknessMap,ht=!!E.gradientMap,St=!!E.alphaMap,pt=E.alphaTest>0,rt=!!E.alphaHash,Mt=!!E.extensions;let Nt=Di;E.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Nt=i.toneMapping);const te={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:Ut,fragmentShader:Wt,defines:E.defines,customVertexShaderID:qt,customFragmentShaderID:ut,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:It,batchingColor:It&&H._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&H.instanceColor!==null,instancingMorph:Dt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ws,alphaToCoverage:!!E.alphaToCoverage,map:$,matcap:k,envMap:g,envMapMode:g&&j.mapping,envMapCubeUVHeight:Y,aoMap:T,lightMap:P,bumpMap:R,normalMap:C,displacementMap:d&&B,emissiveMap:N,normalMapObjectSpace:C&&E.normalMapType===sd,normalMapTangentSpace:C&&E.normalMapType===Pu,metalnessMap:q,roughnessMap:nt,anisotropy:et,anisotropyMap:ct,clearcoat:U,clearcoatMap:Vt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Ot,dispersion:D,iridescence:K,iridescenceMap:Bt,iridescenceThicknessMap:bt,sheen:it,sheenColorMap:Pt,sheenRoughnessMap:Zt,specularMap:kt,specularColorMap:W,specularIntensityMap:st,transmission:_t,transmissionMap:V,thicknessMap:J,gradientMap:ht,opaque:E.transparent===!1&&E.blending===Os&&E.alphaToCoverage===!1,alphaMap:St,alphaTest:pt,alphaHash:rt,combine:E.combine,mapUv:$&&v(E.map.channel),aoMapUv:T&&v(E.aoMap.channel),lightMapUv:P&&v(E.lightMap.channel),bumpMapUv:R&&v(E.bumpMap.channel),normalMapUv:C&&v(E.normalMap.channel),displacementMapUv:B&&v(E.displacementMap.channel),emissiveMapUv:N&&v(E.emissiveMap.channel),metalnessMapUv:q&&v(E.metalnessMap.channel),roughnessMapUv:nt&&v(E.roughnessMap.channel),anisotropyMapUv:ct&&v(E.anisotropyMap.channel),clearcoatMapUv:Vt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&v(E.sheenRoughnessMap.channel),specularMapUv:kt&&v(E.specularMap.channel),specularColorMapUv:W&&v(E.specularColorMap.channel),specularIntensityMapUv:st&&v(E.specularIntensityMap.channel),transmissionMapUv:V&&v(E.transmissionMap.channel),thicknessMapUv:J&&v(E.thicknessMap.channel),alphaMapUv:St&&v(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(C||et),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&($||St),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Rt,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:At,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:$&&E.map.isVideoTexture===!0&&ae.getTransfer(E.map.colorSpace)===me,decodeVideoTextureEmissive:N&&E.emissiveMap.isVideoTexture===!0&&ae.getTransfer(E.emissiveMap.colorSpace)===me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_e,flipSided:E.side===an,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&E.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function m(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const z in E.defines)w.push(z),w.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(x(w,E),y(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function x(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const w=_[E.type];let z;if(w){const F=Yn[w];z=Ys.clone(F.uniforms)}else z=E.uniforms;return z}function b(E,w){let z;for(let F=0,H=u.length;F<H;F++){const X=u[F];if(X.cacheKey===w){z=X,++z.usedTimes;break}}return z===void 0&&(z=new n1(i,w,E,r),u.push(z)),z}function A(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function S(E){l.remove(E)}function L(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:M,acquireProgram:b,releaseProgram:A,releaseShaderCache:S,programs:u,dispose:L}}function a1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,p,_,v,f){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:p,groupOrder:_,renderOrder:h.renderOrder,z:v,group:f},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=v,m.group=f),t++,m}function a(h,d,p,_,v,f){const m=o(h,d,p,_,v,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(h,d,p,_,v,f){const m=o(h,d,p,_,v,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||l1),n.length>1&&n.sort(d||$h),s.length>1&&s.sort(d||$h)}function u(){for(let h=t,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function c1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Jh,i.set(n,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function h1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new zt};break;case"SpotLight":e={position:new I,direction:new I,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function u1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let f1=0;function d1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p1(i){const t=new h1,e=u1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new he,o=new he;function a(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,_=0,v=0,f=0,m=0,x=0,y=0,M=0,b=0,A=0,S=0;c.sort(d1);for(let E=0,w=c.length;E<w;E++){const z=c[E],F=z.color,H=z.intensity,X=z.distance,Z=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=F.r*H,h+=F.g*H,d+=F.b*H;else if(z.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(z.sh.coefficients[G],H);S++}else if(z.isDirectionalLight){const G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const j=z.shadow,Y=e.get(z);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=z.shadow.matrix,x++}n.directional[p]=G,p++}else if(z.isSpotLight){const G=t.get(z);G.position.setFromMatrixPosition(z.matrixWorld),G.color.copy(F).multiplyScalar(H),G.distance=X,G.coneCos=Math.cos(z.angle),G.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),G.decay=z.decay,n.spot[v]=G;const j=z.shadow;if(z.map&&(n.spotLightMap[b]=z.map,b++,j.updateMatrices(z),z.castShadow&&A++),n.spotLightMatrix[v]=j.matrix,z.castShadow){const Y=e.get(z);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Z,M++}v++}else if(z.isRectAreaLight){const G=t.get(z);G.color.copy(F).multiplyScalar(H),G.halfWidth.set(z.width*.5,0,0),G.halfHeight.set(0,z.height*.5,0),n.rectArea[f]=G,f++}else if(z.isPointLight){const G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),G.distance=z.distance,G.decay=z.decay,z.castShadow){const j=z.shadow,Y=e.get(z);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=z.shadow.matrix,y++}n.point[_]=G,_++}else if(z.isHemisphereLight){const G=t.get(z);G.skyColor.copy(z.color).multiplyScalar(H),G.groundColor.copy(z.groundColor).multiplyScalar(H),n.hemi[m]=G,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==_||L.spotLength!==v||L.rectAreaLength!==f||L.hemiLength!==m||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==b||L.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=f,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,L.directionalLength=p,L.pointLength=_,L.spotLength=v,L.rectAreaLength=f,L.hemiLength=m,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=b,L.numLightProbes=S,n.version=f1++)}function l(c,u){let h=0,d=0,p=0,_=0,v=0;const f=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const y=c[m];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),h++}else if(y.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),p++}else if(y.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:n}}function Qh(i){const t=new p1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function m1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Qh(i),t.set(s,[a])):r>=o.length?(a=new Qh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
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
}`;function v1(i,t,e){let n=new mc;const s=new ft,r=new ft,o=new de,a=new kp({depthPacking:id}),l=new Hp,c={},u=e.maxTextureSize,h={[Ui]:an,[an]:Ui,[_e]:_e},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:g1,fragmentShader:_1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new oe;_.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let m=this.type;this.render=function(A,S,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),F=i.state;F.setBlending(_i),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=m!==di&&this.type===di,X=m===di&&this.type!==di;for(let Z=0,G=A.length;Z<G;Z++){const j=A[Z],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ot=Y.getFrameExtents();if(s.multiply(ot),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,Y.mapSize.y=r.y)),Y.map===null||H===!0||X===!0){const vt=this.type!==di?{minFilter:Tn,magFilter:Tn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new On(s.x,s.y,vt),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const dt=Y.getViewportCount();for(let vt=0;vt<dt;vt++){const At=Y.getViewport(vt);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),F.viewport(o),Y.updateMatrices(j,vt),n=Y.getFrustum(),M(S,L,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===di&&x(Y,L),Y.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(E,w,z)};function x(A,S){const L=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,L,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,L,p,v,null)}function y(A,S,L,E){let w=null;const z=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)w=z;else if(w=L.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const F=w.uuid,H=S.uuid;let X=c[F];X===void 0&&(X={},c[F]=X);let Z=X[H];Z===void 0&&(Z=w.clone(),X[H]=Z,S.addEventListener("dispose",b)),w=Z}if(w.visible=S.visible,w.wireframe=S.wireframe,E===di?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=i.properties.get(w);F.light=L}return w}function M(A,S,L,E,w){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const H=t.update(A),X=A.material;if(Array.isArray(X)){const Z=H.groups;for(let G=0,j=Z.length;G<j;G++){const Y=Z[G],ot=X[Y.materialIndex];if(ot&&ot.visible){const dt=y(A,ot,E,w);A.onBeforeShadow(i,A,S,L,H,dt,Y),i.renderBufferDirect(L,null,H,dt,A,Y),A.onAfterShadow(i,A,S,L,H,dt,Y)}}}else if(X.visible){const Z=y(A,X,E,w);A.onBeforeShadow(i,A,S,L,H,Z,null),i.renderBufferDirect(L,null,H,Z,A,null),A.onAfterShadow(i,A,S,L,H,Z,null)}}const F=A.children;for(let H=0,X=F.length;H<X;H++)M(F[H],S,L,E,w)}function b(A){A.target.removeEventListener("dispose",b);for(const L in c){const E=c[L],w=A.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const x1={[ol]:al,[ll]:ul,[cl]:fl,[Hs]:hl,[al]:ol,[ul]:ll,[fl]:cl,[hl]:Hs};function y1(i,t){function e(){let V=!1;const J=new de;let ht=null;const St=new de(0,0,0,0);return{setMask:function(pt){ht!==pt&&!V&&(i.colorMask(pt,pt,pt,pt),ht=pt)},setLocked:function(pt){V=pt},setClear:function(pt,rt,Mt,Nt,te){te===!0&&(pt*=Nt,rt*=Nt,Mt*=Nt),J.set(pt,rt,Mt,Nt),St.equals(J)===!1&&(i.clearColor(pt,rt,Mt,Nt),St.copy(J))},reset:function(){V=!1,ht=null,St.set(-1,0,0,0)}}}function n(){let V=!1,J=!1,ht=null,St=null,pt=null;return{setReversed:function(rt){if(J!==rt){const Mt=t.get("EXT_clip_control");rt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),J=rt;const Nt=pt;pt=null,this.setClear(Nt)}},getReversed:function(){return J},setTest:function(rt){rt?gt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(rt){ht!==rt&&!V&&(i.depthMask(rt),ht=rt)},setFunc:function(rt){if(J&&(rt=x1[rt]),St!==rt){switch(rt){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=rt}},setLocked:function(rt){V=rt},setClear:function(rt){pt!==rt&&(J&&(rt=1-rt),i.clearDepth(rt),pt=rt)},reset:function(){V=!1,ht=null,St=null,pt=null,J=!1}}}function s(){let V=!1,J=null,ht=null,St=null,pt=null,rt=null,Mt=null,Nt=null,te=null;return{setTest:function(se){V||(se?gt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(se){J!==se&&!V&&(i.stencilMask(se),J=se)},setFunc:function(se,We,qn){(ht!==se||St!==We||pt!==qn)&&(i.stencilFunc(se,We,qn),ht=se,St=We,pt=qn)},setOp:function(se,We,qn){(rt!==se||Mt!==We||Nt!==qn)&&(i.stencilOp(se,We,qn),rt=se,Mt=We,Nt=qn)},setLocked:function(se){V=se},setClear:function(se){te!==se&&(i.clearStencil(se),te=se)},reset:function(){V=!1,J=null,ht=null,St=null,pt=null,rt=null,Mt=null,Nt=null,te=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],_=null,v=!1,f=null,m=null,x=null,y=null,M=null,b=null,A=null,S=new zt(0,0,0),L=0,E=!1,w=null,z=null,F=null,H=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=j>=2);let ot=null,dt={};const vt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Ut=new de().fromArray(vt),Wt=new de().fromArray(At);function qt(V,J,ht,St){const pt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(V,rt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ht;Mt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(J+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return rt}const ut={};ut[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Hs),R(!1),C(Bc),gt(i.CULL_FACE),T(_i);function gt(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Rt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Dt(V,J){return h[V]!==J?(i.bindFramebuffer(V,J),h[V]=J,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function It(V,J){let ht=p,St=!1;if(V){ht=d.get(J),ht===void 0&&(ht=[],d.set(J,ht));const pt=V.textures;if(ht.length!==pt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Mt=pt.length;rt<Mt;rt++)ht[rt]=i.COLOR_ATTACHMENT0+rt;ht.length=pt.length,St=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,St=!0);St&&i.drawBuffers(ht)}function $(V){return _!==V?(i.useProgram(V),_=V,!0):!1}const k={[ji]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};k[zf]=i.MIN,k[Bf]=i.MAX;const g={[kf]:i.ZERO,[Hf]:i.ONE,[Vf]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Zf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function T(V,J,ht,St,pt,rt,Mt,Nt,te,se){if(V===_i){v===!0&&(Rt(i.BLEND),v=!1);return}if(v===!1&&(gt(i.BLEND),v=!0),V!==Nf){if(V!==f||se!==E){if((m!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,M=ji),se)switch(V){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,y=null,b=null,A=null,S.set(0,0,0),L=0,f=V,E=se}return}pt=pt||J,rt=rt||ht,Mt=Mt||St,(J!==m||pt!==M)&&(i.blendEquationSeparate(k[J],k[pt]),m=J,M=pt),(ht!==x||St!==y||rt!==b||Mt!==A)&&(i.blendFuncSeparate(g[ht],g[St],g[rt],g[Mt]),x=ht,y=St,b=rt,A=Mt),(Nt.equals(S)===!1||te!==L)&&(i.blendColor(Nt.r,Nt.g,Nt.b,te),S.copy(Nt),L=te),f=V,E=!1}function P(V,J){V.side===_e?Rt(i.CULL_FACE):gt(i.CULL_FACE);let ht=V.side===an;J&&(ht=!ht),R(ht),V.blending===Os&&V.transparent===!1?T(_i):T(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const St=V.stencilWrite;a.setTest(St),St&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),N(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function R(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function C(V){V!==If?(gt(i.CULL_FACE),V!==z&&(V===Bc?i.cullFace(i.BACK):V===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),z=V}function B(V){V!==F&&(G&&i.lineWidth(V),F=V)}function N(V,J,ht){V?(gt(i.POLYGON_OFFSET_FILL),(H!==J||X!==ht)&&(i.polygonOffset(J,ht),H=J,X=ht)):Rt(i.POLYGON_OFFSET_FILL)}function q(V){V?gt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function nt(V){V===void 0&&(V=i.TEXTURE0+Z-1),ot!==V&&(i.activeTexture(V),ot=V)}function et(V,J,ht){ht===void 0&&(ot===null?ht=i.TEXTURE0+Z-1:ht=ot);let St=dt[ht];St===void 0&&(St={type:void 0,texture:void 0},dt[ht]=St),(St.type!==V||St.texture!==J)&&(ot!==ht&&(i.activeTexture(ht),ot=ht),i.bindTexture(V,J||ut[V]),St.type=V,St.texture=J)}function U(){const V=dt[ot];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(V){Ut.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ut.copy(V))}function Zt(V){Wt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Wt.copy(V))}function kt(V,J){let ht=c.get(J);ht===void 0&&(ht=new WeakMap,c.set(J,ht));let St=ht.get(V);St===void 0&&(St=i.getUniformBlockIndex(J,V.name),ht.set(V,St))}function W(V,J){const St=c.get(J).get(V);l.get(J)!==St&&(i.uniformBlockBinding(J,St,V.__bindingPointIndex),l.set(J,St))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ot=null,dt={},h={},d=new WeakMap,p=[],_=null,v=!1,f=null,m=null,x=null,y=null,M=null,b=null,A=null,S=new zt(0,0,0),L=0,E=!1,w=null,z=null,F=null,H=null,X=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Rt,bindFramebuffer:Dt,drawBuffers:It,useProgram:$,setBlending:T,setMaterial:P,setFlipSided:R,setCullFace:C,setLineWidth:B,setPolygonOffset:N,setScissorTest:q,activeTexture:nt,bindTexture:et,unbindTexture:U,compressedTexImage2D:D,compressedTexImage3D:K,texImage2D:Bt,texImage3D:bt,updateUBOMapping:kt,uniformBlockBinding:W,texStorage2D:Tt,texStorage3D:Ot,texSubImage2D:it,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:Vt,scissor:Pt,viewport:Zt,reset:st}}function M1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,D){return p?new OffscreenCanvas(U,D):qo("canvas")}function v(U,D,K){let it=1;const _t=et(U);if((_t.width>K||_t.height>K)&&(it=K/Math.max(_t.width,_t.height)),it<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ct=Math.floor(it*_t.width),Vt=Math.floor(it*_t.height);h===void 0&&(h=_(ct,Vt));const Tt=D?_(ct,Vt):h;return Tt.width=ct,Tt.height=Vt,Tt.getContext("2d").drawImage(U,0,0,ct,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ct+"x"+Vt+")."),Tt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function f(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function x(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,D,K,it,_t=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ct=D;if(D===i.RED&&(K===i.FLOAT&&(ct=i.R32F),K===i.HALF_FLOAT&&(ct=i.R16F),K===i.UNSIGNED_BYTE&&(ct=i.R8)),D===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.R8UI),K===i.UNSIGNED_SHORT&&(ct=i.R16UI),K===i.UNSIGNED_INT&&(ct=i.R32UI),K===i.BYTE&&(ct=i.R8I),K===i.SHORT&&(ct=i.R16I),K===i.INT&&(ct=i.R32I)),D===i.RG&&(K===i.FLOAT&&(ct=i.RG32F),K===i.HALF_FLOAT&&(ct=i.RG16F),K===i.UNSIGNED_BYTE&&(ct=i.RG8)),D===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RG8UI),K===i.UNSIGNED_SHORT&&(ct=i.RG16UI),K===i.UNSIGNED_INT&&(ct=i.RG32UI),K===i.BYTE&&(ct=i.RG8I),K===i.SHORT&&(ct=i.RG16I),K===i.INT&&(ct=i.RG32I)),D===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),K===i.UNSIGNED_INT&&(ct=i.RGB32UI),K===i.BYTE&&(ct=i.RGB8I),K===i.SHORT&&(ct=i.RGB16I),K===i.INT&&(ct=i.RGB32I)),D===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),K===i.UNSIGNED_INT&&(ct=i.RGBA32UI),K===i.BYTE&&(ct=i.RGBA8I),K===i.SHORT&&(ct=i.RGBA16I),K===i.INT&&(ct=i.RGBA32I)),D===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),D===i.RGBA){const Vt=_t?Wo:ae.getTransfer(it);K===i.FLOAT&&(ct=i.RGBA32F),K===i.HALF_FLOAT&&(ct=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ct=Vt===me?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function M(U,D){let K;return U?D===null||D===ss||D===Tr?K=i.DEPTH24_STENCIL8:D===Zn?K=i.DEPTH32F_STENCIL8:D===Er&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ss||D===Tr?K=i.DEPTH_COMPONENT24:D===Zn?K=i.DEPTH_COMPONENT32F:D===Er&&(K=i.DEPTH_COMPONENT16),K}function b(U,D){return f(U)===!0||U.isFramebufferTexture&&U.minFilter!==Tn&&U.minFilter!==jn?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function A(U){const D=U.target;D.removeEventListener("dispose",A),L(D),D.isVideoTexture&&u.delete(D)}function S(U){const D=U.target;D.removeEventListener("dispose",S),w(D)}function L(U){const D=n.get(U);if(D.__webglInit===void 0)return;const K=U.source,it=d.get(K);if(it){const _t=it[D.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&E(U),Object.keys(it).length===0&&d.delete(K)}n.remove(U)}function E(U){const D=n.get(U);i.deleteTexture(D.__webglTexture);const K=U.source,it=d.get(K);delete it[D.__cacheKey],o.memory.textures--}function w(U){const D=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(D.__webglFramebuffer[it]))for(let _t=0;_t<D.__webglFramebuffer[it].length;_t++)i.deleteFramebuffer(D.__webglFramebuffer[it][_t]);else i.deleteFramebuffer(D.__webglFramebuffer[it]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[it])}else{if(Array.isArray(D.__webglFramebuffer))for(let it=0;it<D.__webglFramebuffer.length;it++)i.deleteFramebuffer(D.__webglFramebuffer[it]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let it=0;it<D.__webglColorRenderbuffer.length;it++)D.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[it]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const K=U.textures;for(let it=0,_t=K.length;it<_t;it++){const ct=n.get(K[it]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(K[it])}n.remove(U)}let z=0;function F(){z=0}function H(){const U=z;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function X(U){const D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function Z(U,D){const K=n.get(U);if(U.isVideoTexture&&q(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){const it=U.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(K,U,D);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+D)}function G(U,D){const K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){ut(K,U,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+D)}function j(U,D){const K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){ut(K,U,D);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+D)}function Y(U,D){const K=n.get(U);if(U.version>0&&K.__version!==U.version){gt(K,U,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+D)}const ot={[ei]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},dt={[Tn]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},vt={[rd]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[Du]:i.LEQUAL,[ad]:i.EQUAL,[hd]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function At(U,D){if(D.type===Zn&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===jn||D.magFilter===ga||D.magFilter===Jr||D.magFilter===Ji||D.minFilter===jn||D.minFilter===ga||D.minFilter===Jr||D.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ot[D.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ot[D.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ot[D.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,dt[D.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,dt[D.minFilter]),D.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,vt[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Tn||D.minFilter!==Jr&&D.minFilter!==Ji||D.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Ut(U,D){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",A));const it=D.source;let _t=d.get(it);_t===void 0&&(_t={},d.set(it,_t));const ct=X(D);if(ct!==U.__cacheKey){_t[ct]===void 0&&(_t[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),_t[ct].usedTimes++;const Vt=_t[U.__cacheKey];Vt!==void 0&&(_t[U.__cacheKey].usedTimes--,Vt.usedTimes===0&&E(D)),U.__cacheKey=ct,U.__webglTexture=_t[ct].texture}return K}function Wt(U,D,K){return Math.floor(Math.floor(U/K)/D)}function qt(U,D,K,it){const ct=U.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,K,it,D.data);else{ct.sort((bt,Pt)=>bt.start-Pt.start);let Vt=0;for(let bt=1;bt<ct.length;bt++){const Pt=ct[Vt],Zt=ct[bt],kt=Pt.start+Pt.count,W=Wt(Zt.start,D.width,4),st=Wt(Pt.start,D.width,4);Zt.start<=kt+1&&W===st&&Wt(Zt.start+Zt.count-1,D.width,4)===W?Pt.count=Math.max(Pt.count,Zt.start+Zt.count-Pt.start):(++Vt,ct[Vt]=Zt)}ct.length=Vt+1;const Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Ot=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let bt=0,Pt=ct.length;bt<Pt;bt++){const Zt=ct[bt],kt=Math.floor(Zt.start/4),W=Math.ceil(Zt.count/4),st=kt%D.width,V=Math.floor(kt/D.width),J=W,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,st,V,J,ht,K,it,D.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function ut(U,D,K){let it=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(it=i.TEXTURE_3D);const _t=Ut(U,D),ct=D.source;e.bindTexture(it,U.__webglTexture,i.TEXTURE0+K);const Vt=n.get(ct);if(ct.version!==Vt.__version||_t===!0){e.activeTexture(i.TEXTURE0+K);const Tt=ae.getPrimaries(ae.workingColorSpace),Ot=D.colorSpace===Ai?null:ae.getPrimaries(D.colorSpace),Bt=D.colorSpace===Ai||Tt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let bt=v(D.image,!1,s.maxTextureSize);bt=nt(D,bt);const Pt=r.convert(D.format,D.colorSpace),Zt=r.convert(D.type);let kt=y(D.internalFormat,Pt,Zt,D.colorSpace,D.isVideoTexture);At(it,D);let W;const st=D.mipmaps,V=D.isVideoTexture!==!0,J=Vt.__version===void 0||_t===!0,ht=ct.dataReady,St=b(D,bt);if(D.isDepthTexture)kt=M(D.format===Rr,D.type),J&&(V?e.texStorage2D(i.TEXTURE_2D,1,kt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,kt,bt.width,bt.height,0,Pt,Zt,null));else if(D.isDataTexture)if(st.length>0){V&&J&&e.texStorage2D(i.TEXTURE_2D,St,kt,st[0].width,st[0].height);for(let pt=0,rt=st.length;pt<rt;pt++)W=st[pt],V?ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,W.width,W.height,Pt,Zt,W.data):e.texImage2D(i.TEXTURE_2D,pt,kt,W.width,W.height,0,Pt,Zt,W.data);D.generateMipmaps=!1}else V?(J&&e.texStorage2D(i.TEXTURE_2D,St,kt,bt.width,bt.height),ht&&qt(D,bt,Pt,Zt)):e.texImage2D(i.TEXTURE_2D,0,kt,bt.width,bt.height,0,Pt,Zt,bt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){V&&J&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,kt,st[0].width,st[0].height,bt.depth);for(let pt=0,rt=st.length;pt<rt;pt++)if(W=st[pt],D.format!==Wn)if(Pt!==null)if(V){if(ht)if(D.layerUpdates.size>0){const Mt=Ch(W.width,W.height,D.format,D.type);for(const Nt of D.layerUpdates){const te=W.data.subarray(Nt*Mt/W.data.BYTES_PER_ELEMENT,(Nt+1)*Mt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Nt,W.width,W.height,1,Pt,te)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,W.width,W.height,bt.depth,Pt,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,kt,W.width,W.height,bt.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,W.width,W.height,bt.depth,Pt,Zt,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,kt,W.width,W.height,bt.depth,0,Pt,Zt,W.data)}else{V&&J&&e.texStorage2D(i.TEXTURE_2D,St,kt,st[0].width,st[0].height);for(let pt=0,rt=st.length;pt<rt;pt++)W=st[pt],D.format!==Wn?Pt!==null?V?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,W.width,W.height,Pt,W.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,kt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,W.width,W.height,Pt,Zt,W.data):e.texImage2D(i.TEXTURE_2D,pt,kt,W.width,W.height,0,Pt,Zt,W.data)}else if(D.isDataArrayTexture)if(V){if(J&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,kt,bt.width,bt.height,bt.depth),ht)if(D.layerUpdates.size>0){const pt=Ch(bt.width,bt.height,D.format,D.type);for(const rt of D.layerUpdates){const Mt=bt.data.subarray(rt*pt/bt.data.BYTES_PER_ELEMENT,(rt+1)*pt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,bt.width,bt.height,1,Pt,Zt,Mt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Pt,Zt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,bt.width,bt.height,bt.depth,0,Pt,Zt,bt.data);else if(D.isData3DTexture)V?(J&&e.texStorage3D(i.TEXTURE_3D,St,kt,bt.width,bt.height,bt.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Pt,Zt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,bt.width,bt.height,bt.depth,0,Pt,Zt,bt.data);else if(D.isFramebufferTexture){if(J)if(V)e.texStorage2D(i.TEXTURE_2D,St,kt,bt.width,bt.height);else{let pt=bt.width,rt=bt.height;for(let Mt=0;Mt<St;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,kt,pt,rt,0,Pt,Zt,null),pt>>=1,rt>>=1}}else if(st.length>0){if(V&&J){const pt=et(st[0]);e.texStorage2D(i.TEXTURE_2D,St,kt,pt.width,pt.height)}for(let pt=0,rt=st.length;pt<rt;pt++)W=st[pt],V?ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Pt,Zt,W):e.texImage2D(i.TEXTURE_2D,pt,kt,Pt,Zt,W);D.generateMipmaps=!1}else if(V){if(J){const pt=et(bt);e.texStorage2D(i.TEXTURE_2D,St,kt,pt.width,pt.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Zt,bt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Pt,Zt,bt);f(D)&&m(it),Vt.__version=ct.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function gt(U,D,K){if(D.image.length!==6)return;const it=Ut(U,D),_t=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+K);const ct=n.get(_t);if(_t.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+K);const Vt=ae.getPrimaries(ae.workingColorSpace),Tt=D.colorSpace===Ai?null:ae.getPrimaries(D.colorSpace),Ot=D.colorSpace===Ai||Vt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const Bt=D.isCompressedTexture||D.image[0].isCompressedTexture,bt=D.image[0]&&D.image[0].isDataTexture,Pt=[];for(let rt=0;rt<6;rt++)!Bt&&!bt?Pt[rt]=v(D.image[rt],!0,s.maxCubemapSize):Pt[rt]=bt?D.image[rt].image:D.image[rt],Pt[rt]=nt(D,Pt[rt]);const Zt=Pt[0],kt=r.convert(D.format,D.colorSpace),W=r.convert(D.type),st=y(D.internalFormat,kt,W,D.colorSpace),V=D.isVideoTexture!==!0,J=ct.__version===void 0||it===!0,ht=_t.dataReady;let St=b(D,Zt);At(i.TEXTURE_CUBE_MAP,D);let pt;if(Bt){V&&J&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,st,Zt.width,Zt.height);for(let rt=0;rt<6;rt++){pt=Pt[rt].mipmaps;for(let Mt=0;Mt<pt.length;Mt++){const Nt=pt[Mt];D.format!==Wn?kt!==null?V?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,0,0,Nt.width,Nt.height,kt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,st,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,0,0,Nt.width,Nt.height,kt,W,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,st,Nt.width,Nt.height,0,kt,W,Nt.data)}}}else{if(pt=D.mipmaps,V&&J){pt.length>0&&St++;const rt=et(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,st,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(bt){V?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Pt[rt].width,Pt[rt].height,kt,W,Pt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,st,Pt[rt].width,Pt[rt].height,0,kt,W,Pt[rt].data);for(let Mt=0;Mt<pt.length;Mt++){const te=pt[Mt].image[rt].image;V?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,0,0,te.width,te.height,kt,W,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,st,te.width,te.height,0,kt,W,te.data)}}else{V?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,W,Pt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,st,kt,W,Pt[rt]);for(let Mt=0;Mt<pt.length;Mt++){const Nt=pt[Mt];V?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,0,0,kt,W,Nt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,st,kt,W,Nt.image[rt])}}}f(D)&&m(i.TEXTURE_CUBE_MAP),ct.__version=_t.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function Rt(U,D,K,it,_t,ct){const Vt=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),Ot=y(K.internalFormat,Vt,Tt,K.colorSpace),Bt=n.get(D),bt=n.get(K);if(bt.__renderTarget=D,!Bt.__hasExternalTextures){const Pt=Math.max(1,D.width>>ct),Zt=Math.max(1,D.height>>ct);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,ct,Ot,Pt,Zt,D.depth,0,Vt,Tt,null):e.texImage2D(_t,ct,Ot,Pt,Zt,0,Vt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),N(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,_t,bt.__webglTexture,0,B(D)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,_t,bt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(U,D,K){if(i.bindRenderbuffer(i.RENDERBUFFER,U),D.depthBuffer){const it=D.depthTexture,_t=it&&it.isDepthTexture?it.type:null,ct=M(D.stencilBuffer,_t),Vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=B(D);N(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,ct,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ct,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ct,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,U)}else{const it=D.textures;for(let _t=0;_t<it.length;_t++){const ct=it[_t],Vt=r.convert(ct.format,ct.colorSpace),Tt=r.convert(ct.type),Ot=y(ct.internalFormat,Vt,Tt,ct.colorSpace),Bt=B(D);K&&N(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Ot,D.width,D.height):N(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Ot,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(D.depthTexture);it.__renderTarget=D,(!it.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),Z(D.depthTexture,0);const _t=it.__webglTexture,ct=B(D);if(D.depthTexture.format===Ar)N(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(D.depthTexture.format===Rr)N(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function $(U){const D=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){const it=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),it){const _t=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,it.removeEventListener("dispose",_t)};it.addEventListener("dispose",_t),D.__depthDisposeCallback=_t}D.__boundDepthTexture=it}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const it=U.texture.mipmaps;it&&it.length>0?It(D.__webglFramebuffer[0],U):It(D.__webglFramebuffer,U)}else if(K){D.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[it]),D.__webglDepthbuffer[it]===void 0)D.__webglDepthbuffer[it]=i.createRenderbuffer(),Dt(D.__webglDepthbuffer[it],U,!1);else{const _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=D.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ct)}}else{const it=U.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Dt(D.__webglDepthbuffer,U,!1);else{const _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(U,D,K){const it=n.get(U);D!==void 0&&Rt(it.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&$(U)}function g(U){const D=U.texture,K=n.get(U),it=n.get(D);U.addEventListener("dispose",S);const _t=U.textures,ct=U.isWebGLCubeRenderTarget===!0,Vt=_t.length>1;if(Vt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=D.version,o.memory.textures++),ct){K.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(D.mipmaps&&D.mipmaps.length>0){K.__webglFramebuffer[Tt]=[];for(let Ot=0;Ot<D.mipmaps.length;Ot++)K.__webglFramebuffer[Tt][Ot]=i.createFramebuffer()}else K.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){K.__webglFramebuffer=[];for(let Tt=0;Tt<D.mipmaps.length;Tt++)K.__webglFramebuffer[Tt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let Tt=0,Ot=_t.length;Tt<Ot;Tt++){const Bt=n.get(_t[Tt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&N(U)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Tt=0;Tt<_t.length;Tt++){const Ot=_t[Tt];K.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Tt]);const Bt=r.convert(Ot.format,Ot.colorSpace),bt=r.convert(Ot.type),Pt=y(Ot.internalFormat,Bt,bt,Ot.colorSpace,U.isXRRenderTarget===!0),Zt=B(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Pt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,K.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(K.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),At(i.TEXTURE_CUBE_MAP,D);for(let Tt=0;Tt<6;Tt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ot=0;Ot<D.mipmaps.length;Ot++)Rt(K.__webglFramebuffer[Tt][Ot],U,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot);else Rt(K.__webglFramebuffer[Tt],U,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);f(D)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Tt=0,Ot=_t.length;Tt<Ot;Tt++){const Bt=_t[Tt],bt=n.get(Bt);let Pt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,bt.__webglTexture),At(Pt,Bt),Rt(K.__webglFramebuffer,U,Bt,i.COLOR_ATTACHMENT0+Tt,Pt,0),f(Bt)&&m(Pt)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Tt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,it.__webglTexture),At(Tt,D),D.mipmaps&&D.mipmaps.length>0)for(let Ot=0;Ot<D.mipmaps.length;Ot++)Rt(K.__webglFramebuffer[Ot],U,D,i.COLOR_ATTACHMENT0,Tt,Ot);else Rt(K.__webglFramebuffer,U,D,i.COLOR_ATTACHMENT0,Tt,0);f(D)&&m(Tt),e.unbindTexture()}U.depthBuffer&&$(U)}function T(U){const D=U.textures;for(let K=0,it=D.length;K<it;K++){const _t=D[K];if(f(_t)){const ct=x(U),Vt=n.get(_t).__webglTexture;e.bindTexture(ct,Vt),m(ct),e.unbindTexture()}}}const P=[],R=[];function C(U){if(U.samples>0){if(N(U)===!1){const D=U.textures,K=U.width,it=U.height;let _t=i.COLOR_BUFFER_BIT;const ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(U),Tt=D.length>1;if(Tt)for(let Bt=0;Bt<D.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Ot=U.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Bt=0;Bt<D.length;Bt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Bt]);const bt=n.get(D[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,_t,i.NEAREST),l===!0&&(P.length=0,R.length=0,P.push(i.COLOR_ATTACHMENT0+Bt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(P.push(ct),R.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,P))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Bt=0;Bt<D.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Bt]);const bt=n.get(D[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const D=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function B(U){return Math.min(s.maxSamples,U.samples)}function N(U){const D=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function q(U){const D=o.render.frame;u.get(U)!==D&&(u.set(U,D),U.update())}function nt(U,D){const K=U.colorSpace,it=U.format,_t=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Ws&&K!==Ai&&(ae.getTransfer(K)===me?(it!==Wn||_t!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),D}function et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=k,this.setupRenderTarget=g,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=N}function S1(i,t){function e(n,s=Ai){let r;const o=ae.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===bu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===zo||n===Bo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===_l||n===vl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wl||n===bl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Dl||n===Ll||n===Il||n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===zl||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Hl||n===Vl||n===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`;class E1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Gu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Oe({vertexShader:w1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T1 extends hs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,_=null;const v=typeof XRWebGLBinding<"u",f=new E1,m={},x=e.getContextAttributes();let y=null,M=null;const b=[],A=[],S=new ft;let L=null;const E=new $e;E.viewport=new de;const w=new $e;w.viewport=new de;const z=[E,w],F=new Xp;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let gt=b[ut];return gt===void 0&&(gt=new Oa,b[ut]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ut){let gt=b[ut];return gt===void 0&&(gt=new Oa,b[ut]=gt),gt.getGripSpace()},this.getHand=function(ut){let gt=b[ut];return gt===void 0&&(gt=new Oa,b[ut]=gt),gt.getHandSpace()};function Z(ut){const gt=A.indexOf(ut.inputSource);if(gt===-1)return;const Rt=b[gt];Rt!==void 0&&(Rt.update(ut.inputSource,ut.frame,c||o),Rt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let ut=0;ut<b.length;ut++){const gt=A[ut];gt!==null&&(A[ut]=null,b[ut].disconnect(gt))}H=null,X=null,f.reset();for(const ut in m)delete m[ut];t.setRenderTarget(y),p=null,d=null,h=null,s=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Dt=null,It=null;x.depth&&(It=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=x.stencil?Rr:Ar,Dt=x.stencil?Tr:ss);const $={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new On(d.textureWidth,d.textureHeight,{format:Wn,type:ni,depthTexture:new Vu(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new On(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(ut){for(let gt=0;gt<ut.removed.length;gt++){const Rt=ut.removed[gt],Dt=A.indexOf(Rt);Dt>=0&&(A[Dt]=null,b[Dt].disconnect(Rt))}for(let gt=0;gt<ut.added.length;gt++){const Rt=ut.added[gt];let Dt=A.indexOf(Rt);if(Dt===-1){for(let $=0;$<b.length;$++)if($>=A.length){A.push(Rt),Dt=$;break}else if(A[$]===null){A[$]=Rt,Dt=$;break}if(Dt===-1)break}const It=b[Dt];It&&It.connect(Rt)}}const Y=new I,ot=new I;function dt(ut,gt,Rt){Y.setFromMatrixPosition(gt.matrixWorld),ot.setFromMatrixPosition(Rt.matrixWorld);const Dt=Y.distanceTo(ot),It=gt.projectionMatrix.elements,$=Rt.projectionMatrix.elements,k=It[14]/(It[10]-1),g=It[14]/(It[10]+1),T=(It[9]+1)/It[5],P=(It[9]-1)/It[5],R=(It[8]-1)/It[0],C=($[8]+1)/$[0],B=k*R,N=k*C,q=Dt/(-R+C),nt=q*-R;if(gt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(nt),ut.translateZ(q),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),It[10]===-1)ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{const et=k+q,U=g+q,D=B-nt,K=N+(Dt-nt),it=T*g/U*et,_t=P*g/U*et;ut.projectionMatrix.makePerspective(D,K,it,_t,et,U),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function vt(ut,gt){gt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(gt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let gt=ut.near,Rt=ut.far;f.texture!==null&&(f.depthNear>0&&(gt=f.depthNear),f.depthFar>0&&(Rt=f.depthFar)),F.near=w.near=E.near=gt,F.far=w.far=E.far=Rt,(H!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,X=F.far),F.layers.mask=ut.layers.mask|6,E.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;const Dt=ut.parent,It=F.cameras;vt(F,Dt);for(let $=0;$<It.length;$++)vt(It[$],Dt);It.length===2?dt(F,E,w):F.projectionMatrix.copy(E.projectionMatrix),At(ut,F,Dt)};function At(ut,gt,Rt){Rt===null?ut.matrix.copy(gt.matrixWorld):(ut.matrix.copy(Rt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(gt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Xs*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ut){l=ut,d!==null&&(d.fixedFoveation=ut),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ut)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(ut){return m[ut]};let Ut=null;function Wt(ut,gt){if(u=gt.getViewerPose(c||o),_=gt,u!==null){const Rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Dt=!1;Rt.length!==F.cameras.length&&(F.cameras.length=0,Dt=!0);for(let g=0;g<Rt.length;g++){const T=Rt[g];let P=null;if(p!==null)P=p.getViewport(T);else{const C=h.getViewSubImage(d,T);P=C.viewport,g===0&&(t.setRenderTargetTextures(M,C.colorTexture,C.depthStencilTexture),t.setRenderTarget(M))}let R=z[g];R===void 0&&(R=new $e,R.layers.enable(g),R.viewport=new de,z[g]=R),R.matrix.fromArray(T.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(T.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(P.x,P.y,P.width,P.height),g===0&&(F.matrix.copy(R.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Dt===!0&&F.cameras.push(R)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const g=h.getDepthInformation(Rt[0]);g&&g.isValid&&g.texture&&f.init(g,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let g=0;g<Rt.length;g++){const T=Rt[g].camera;if(T){let P=m[T];P||(P=new Gu,m[T]=P);const R=h.getCameraImage(T);P.sourceTexture=R}}}}for(let Rt=0;Rt<b.length;Rt++){const Dt=A[Rt],It=b[Rt];Dt!==null&&It!==void 0&&It.update(Dt,gt,c||o)}Ut&&Ut(ut,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}const qt=new tf;qt.setAnimationLoop(Wt),this.setAnimationLoop=function(ut){Ut=ut},this.dispose=function(){}}}const qi=new ii,A1=new he;function R1(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Ou(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),_(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,x,y):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===an&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===an&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,M=x.envMapRotation;y&&(f.envMap.value=y,qi.copy(M),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),f.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(qi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=y*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const x=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const M=y.program;n.uniformBlockBinding(x,M)}function c(x,y){let M=s[x.id];M===void 0&&(_(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",f));const b=y.program;n.updateUBOMapping(x,b);const A=t.render.frame;r[x.id]!==A&&(d(x),r[x.id]=A)}function u(x){const y=h();x.__bindingPointIndex=y;const M=i.createBuffer(),b=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,S=M.length;A<S;A++){const L=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,w=L.length;E<w;E++){const z=L[E];if(p(z,A,E,b)===!0){const F=z.__offset,H=Array.isArray(z.value)?z.value:[z.value];let X=0;for(let Z=0;Z<H.length;Z++){const G=H[Z],j=v(G);typeof G=="number"||typeof G=="boolean"?(z.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+X,z.__data)):G.isMatrix3?(z.__data[0]=G.elements[0],z.__data[1]=G.elements[1],z.__data[2]=G.elements[2],z.__data[3]=0,z.__data[4]=G.elements[3],z.__data[5]=G.elements[4],z.__data[6]=G.elements[5],z.__data[7]=0,z.__data[8]=G.elements[6],z.__data[9]=G.elements[7],z.__data[10]=G.elements[8],z.__data[11]=0):(G.toArray(z.__data,X),X+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,y,M,b){const A=x.value,S=y+"_"+M;if(b[S]===void 0)return typeof A=="number"||typeof A=="boolean"?b[S]=A:b[S]=A.clone(),!0;{const L=b[S];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return b[S]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function _(x){const y=x.uniforms;let M=0;const b=16;for(let S=0,L=y.length;S<L;S++){const E=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,z=E.length;w<z;w++){const F=E[w],H=Array.isArray(F.value)?F.value:[F.value];for(let X=0,Z=H.length;X<Z;X++){const G=H[X],j=v(G),Y=M%b,ot=Y%j.boundary,dt=Y+ot;M+=ot,dt!==0&&b-dt<j.storage&&(M+=b-dt),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=j.storage}}}const A=M%b;return A>0&&(M+=b-A),x.__size=M,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function f(x){const y=x.target;y.removeEventListener("dispose",f);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class P1{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),v=new Int32Array(4);let f=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=Ae;let A=0,S=0,L=null,E=-1,w=null;const z=new de,F=new de;let H=null;const X=new zt(0);let Z=0,G=e.width,j=e.height,Y=1,ot=null,dt=null;const vt=new de(0,0,G,j),At=new de(0,0,G,j);let Ut=!1;const Wt=new mc;let qt=!1,ut=!1;const gt=new he,Rt=new I,Dt=new de,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function k(){return L===null?Y:1}let g=n;function T(O,Q){return e.getContext(O,Q)}try{const O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",pt,!1),g===null){const Q="webgl2";if(g=T(Q,O),g===null)throw T(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let P,R,C,B,N,q,nt,et,U,D,K,it,_t,ct,Vt,Tt,Ot,Bt,bt,Pt,Zt,kt,W,st;function V(){P=new kg(g),P.init(),kt=new S1(g,P),R=new Ig(g,P,t,kt),C=new y1(g,P),R.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),B=new Gg(g),N=new a1,q=new M1(g,P,C,N,R,kt,B),nt=new Ng(M),et=new Bg(M),U=new Zp(g),W=new Dg(g,U),D=new Hg(g,U,B,W),K=new Xg(g,D,U,B),bt=new Wg(g,R,q),Tt=new Ug(N),it=new o1(M,nt,et,P,R,W,Tt),_t=new R1(M,N),ct=new c1,Vt=new m1(P),Bt=new Pg(M,nt,et,C,K,p,l),Ot=new v1(M,K,R),st=new C1(g,B,R,C),Pt=new Lg(g,P,B),Zt=new Vg(g,P,B),B.programs=it.programs,M.capabilities=R,M.extensions=P,M.properties=N,M.renderLists=ct,M.shadowMap=Ot,M.state=C,M.info=B}V();const J=new T1(M,g);this.xr=J,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const O=P.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=P.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(O){O!==void 0&&(Y=O,this.setSize(G,j,!1))},this.getSize=function(O){return O.set(G,j)},this.setSize=function(O,Q,at=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=O,j=Q,e.width=Math.floor(O*Y),e.height=Math.floor(Q*Y),at===!0&&(e.style.width=O+"px",e.style.height=Q+"px"),this.setViewport(0,0,O,Q)},this.getDrawingBufferSize=function(O){return O.set(G*Y,j*Y).floor()},this.setDrawingBufferSize=function(O,Q,at){G=O,j=Q,Y=at,e.width=Math.floor(O*at),e.height=Math.floor(Q*at),this.setViewport(0,0,O,Q)},this.getCurrentViewport=function(O){return O.copy(z)},this.getViewport=function(O){return O.copy(vt)},this.setViewport=function(O,Q,at,lt){O.isVector4?vt.set(O.x,O.y,O.z,O.w):vt.set(O,Q,at,lt),C.viewport(z.copy(vt).multiplyScalar(Y).round())},this.getScissor=function(O){return O.copy(At)},this.setScissor=function(O,Q,at,lt){O.isVector4?At.set(O.x,O.y,O.z,O.w):At.set(O,Q,at,lt),C.scissor(F.copy(At).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(O){C.setScissorTest(Ut=O)},this.setOpaqueSort=function(O){ot=O},this.setTransparentSort=function(O){dt=O},this.getClearColor=function(O){return O.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(O=!0,Q=!0,at=!0){let lt=0;if(O){let tt=!1;if(L!==null){const Et=L.texture.format;tt=Et===hc||Et===cc||Et===lc}if(tt){const Et=L.texture.type,Lt=Et===ni||Et===ss||Et===Er||Et===Tr||Et===rc||Et===oc,Gt=Bt.getClearColor(),Ft=Bt.getClearAlpha(),Kt=Gt.r,Jt=Gt.g,Xt=Gt.b;Lt?(_[0]=Kt,_[1]=Jt,_[2]=Xt,_[3]=Ft,g.clearBufferuiv(g.COLOR,0,_)):(v[0]=Kt,v[1]=Jt,v[2]=Xt,v[3]=Ft,g.clearBufferiv(g.COLOR,0,v))}else lt|=g.COLOR_BUFFER_BIT}Q&&(lt|=g.DEPTH_BUFFER_BIT),at&&(lt|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Bt.dispose(),ct.dispose(),Vt.dispose(),N.dispose(),nt.dispose(),et.dispose(),K.dispose(),W.dispose(),st.dispose(),it.dispose(),J.dispose(),J.removeEventListener("sessionstart",qn),J.removeEventListener("sessionend",Ic),Bi.stop()};function ht(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const O=B.autoReset,Q=Ot.enabled,at=Ot.autoUpdate,lt=Ot.needsUpdate,tt=Ot.type;V(),B.autoReset=O,Ot.enabled=Q,Ot.autoUpdate=at,Ot.needsUpdate=lt,Ot.type=tt}function pt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function rt(O){const Q=O.target;Q.removeEventListener("dispose",rt),Mt(Q)}function Mt(O){Nt(O),N.remove(O)}function Nt(O){const Q=N.get(O).programs;Q!==void 0&&(Q.forEach(function(at){it.releaseProgram(at)}),O.isShaderMaterial&&it.releaseShaderCache(O))}this.renderBufferDirect=function(O,Q,at,lt,tt,Et){Q===null&&(Q=It);const Lt=tt.isMesh&&tt.matrixWorld.determinant()<0,Gt=Af(O,Q,at,lt,tt);C.setMaterial(lt,Lt);let Ft=at.index,Kt=1;if(lt.wireframe===!0){if(Ft=D.getWireframeAttribute(at),Ft===void 0)return;Kt=2}const Jt=at.drawRange,Xt=at.attributes.position;let re=Jt.start*Kt,xe=(Jt.start+Jt.count)*Kt;Et!==null&&(re=Math.max(re,Et.start*Kt),xe=Math.min(xe,(Et.start+Et.count)*Kt)),Ft!==null?(re=Math.max(re,0),xe=Math.min(xe,Ft.count)):Xt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Xt.count));const Ue=xe-re;if(Ue<0||Ue===1/0)return;W.setup(tt,lt,Gt,at,Ft);let Te,Me=Pt;if(Ft!==null&&(Te=U.get(Ft),Me=Zt,Me.setIndex(Te)),tt.isMesh)lt.wireframe===!0?(C.setLineWidth(lt.wireframeLinewidth*k()),Me.setMode(g.LINES)):Me.setMode(g.TRIANGLES);else if(tt.isLine){let jt=lt.linewidth;jt===void 0&&(jt=1),C.setLineWidth(jt*k()),tt.isLineSegments?Me.setMode(g.LINES):tt.isLineLoop?Me.setMode(g.LINE_LOOP):Me.setMode(g.LINE_STRIP)}else tt.isPoints?Me.setMode(g.POINTS):tt.isSprite&&Me.setMode(g.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))Me.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const jt=tt._multiDrawStarts,De=tt._multiDrawCounts,le=tt._multiDrawCount,vn=Ft?U.get(Ft).bytesPerElement:1,fs=N.get(lt).currentProgram.getUniforms();for(let xn=0;xn<le;xn++)fs.setValue(g,"_gl_DrawID",xn),Me.render(jt[xn]/vn,De[xn])}else if(tt.isInstancedMesh)Me.renderInstances(re,Ue,tt.count);else if(at.isInstancedBufferGeometry){const jt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,De=Math.min(at.instanceCount,jt);Me.renderInstances(re,Ue,De)}else Me.render(re,Ue)};function te(O,Q,at){O.transparent===!0&&O.side===_e&&O.forceSinglePass===!1?(O.side=an,O.needsUpdate=!0,$r(O,Q,at),O.side=Ui,O.needsUpdate=!0,$r(O,Q,at),O.side=_e):$r(O,Q,at)}this.compile=function(O,Q,at=null){at===null&&(at=O),m=Vt.get(at),m.init(Q),y.push(m),at.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),O!==at&&O.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),m.setupLights();const lt=new Set;return O.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Et=tt.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const Gt=Et[Lt];te(Gt,at,tt),lt.add(Gt)}else te(Et,at,tt),lt.add(Et)}),m=y.pop(),lt},this.compileAsync=function(O,Q,at=null){const lt=this.compile(O,Q,at);return new Promise(tt=>{function Et(){if(lt.forEach(function(Lt){N.get(Lt).currentProgram.isReady()&&lt.delete(Lt)}),lt.size===0){tt(O);return}setTimeout(Et,10)}P.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let se=null;function We(O){se&&se(O)}function qn(){Bi.stop()}function Ic(){Bi.start()}const Bi=new tf;Bi.setAnimationLoop(We),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(O){se=O,J.setAnimationLoop(O),O===null?Bi.stop():Bi.start()},J.addEventListener("sessionstart",qn),J.addEventListener("sessionend",Ic),this.render=function(O,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(Q),Q=J.getCamera()),O.isScene===!0&&O.onBeforeRender(M,O,Q,L),m=Vt.get(O,y.length),m.init(Q),y.push(m),gt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Wt.setFromProjectionMatrix(gt,Kn,Q.reversedDepth),ut=this.localClippingEnabled,qt=Tt.init(this.clippingPlanes,ut),f=ct.get(O,x.length),f.init(),x.push(f),J.enabled===!0&&J.isPresenting===!0){const Et=M.xr.getDepthSensingMesh();Et!==null&&pa(Et,Q,-1/0,M.sortObjects)}pa(O,Q,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(ot,dt),$=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,$&&Bt.addToRenderList(f,O),this.info.render.frame++,qt===!0&&Tt.beginShadows();const at=m.state.shadowsArray;Ot.render(at,O,Q),qt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=f.opaque,tt=f.transmissive;if(m.setupLights(),Q.isArrayCamera){const Et=Q.cameras;if(tt.length>0)for(let Lt=0,Gt=Et.length;Lt<Gt;Lt++){const Ft=Et[Lt];Nc(lt,tt,O,Ft)}$&&Bt.render(O);for(let Lt=0,Gt=Et.length;Lt<Gt;Lt++){const Ft=Et[Lt];Uc(f,O,Ft,Ft.viewport)}}else tt.length>0&&Nc(lt,tt,O,Q),$&&Bt.render(O),Uc(f,O,Q);L!==null&&S===0&&(q.updateMultisampleRenderTarget(L),q.updateRenderTargetMipmap(L)),O.isScene===!0&&O.onAfterRender(M,O,Q),W.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],qt===!0&&Tt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?f=x[x.length-1]:f=null};function pa(O,Q,at,lt){if(O.visible===!1)return;if(O.layers.test(Q.layers)){if(O.isGroup)at=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(Q);else if(O.isLight)m.pushLight(O),O.castShadow&&m.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||Wt.intersectsSprite(O)){lt&&Dt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(gt);const Lt=K.update(O),Gt=O.material;Gt.visible&&f.push(O,Lt,Gt,at,Dt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||Wt.intersectsObject(O))){const Lt=K.update(O),Gt=O.material;if(lt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Dt.copy(O.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Dt.copy(Lt.boundingSphere.center)),Dt.applyMatrix4(O.matrixWorld).applyMatrix4(gt)),Array.isArray(Gt)){const Ft=Lt.groups;for(let Kt=0,Jt=Ft.length;Kt<Jt;Kt++){const Xt=Ft[Kt],re=Gt[Xt.materialIndex];re&&re.visible&&f.push(O,Lt,re,at,Dt.z,Xt)}}else Gt.visible&&f.push(O,Lt,Gt,at,Dt.z,null)}}const Et=O.children;for(let Lt=0,Gt=Et.length;Lt<Gt;Lt++)pa(Et[Lt],Q,at,lt)}function Uc(O,Q,at,lt){const tt=O.opaque,Et=O.transmissive,Lt=O.transparent;m.setupLightsView(at),qt===!0&&Tt.setGlobalState(M.clippingPlanes,at),lt&&C.viewport(z.copy(lt)),tt.length>0&&Kr(tt,Q,at),Et.length>0&&Kr(Et,Q,at),Lt.length>0&&Kr(Lt,Q,at),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Nc(O,Q,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[lt.id]===void 0&&(m.state.transmissionRenderTarget[lt.id]=new On(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?$n:ni,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const Et=m.state.transmissionRenderTarget[lt.id],Lt=lt.viewport||z;Et.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);const Gt=M.getRenderTarget(),Ft=M.getActiveCubeFace(),Kt=M.getActiveMipmapLevel();M.setRenderTarget(Et),M.getClearColor(X),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),$&&Bt.render(at);const Jt=M.toneMapping;M.toneMapping=Di;const Xt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),m.setupLightsView(lt),qt===!0&&Tt.setGlobalState(M.clippingPlanes,lt),Kr(O,at,lt),q.updateMultisampleRenderTarget(Et),q.updateRenderTargetMipmap(Et),P.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let xe=0,Ue=Q.length;xe<Ue;xe++){const Te=Q[xe],Me=Te.object,jt=Te.geometry,De=Te.material,le=Te.group;if(De.side===_e&&Me.layers.test(lt.layers)){const vn=De.side;De.side=an,De.needsUpdate=!0,Fc(Me,at,lt,jt,De,le),De.side=vn,De.needsUpdate=!0,re=!0}}re===!0&&(q.updateMultisampleRenderTarget(Et),q.updateRenderTargetMipmap(Et))}M.setRenderTarget(Gt,Ft,Kt),M.setClearColor(X,Z),Xt!==void 0&&(lt.viewport=Xt),M.toneMapping=Jt}function Kr(O,Q,at){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let tt=0,Et=O.length;tt<Et;tt++){const Lt=O[tt],Gt=Lt.object,Ft=Lt.geometry,Kt=Lt.group;let Jt=Lt.material;Jt.allowOverride===!0&&lt!==null&&(Jt=lt),Gt.layers.test(at.layers)&&Fc(Gt,Q,at,Ft,Jt,Kt)}}function Fc(O,Q,at,lt,tt,Et){O.onBeforeRender(M,Q,at,lt,tt,Et),O.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),tt.onBeforeRender(M,Q,at,lt,O,Et),tt.transparent===!0&&tt.side===_e&&tt.forceSinglePass===!1?(tt.side=an,tt.needsUpdate=!0,M.renderBufferDirect(at,Q,lt,tt,O,Et),tt.side=Ui,tt.needsUpdate=!0,M.renderBufferDirect(at,Q,lt,tt,O,Et),tt.side=_e):M.renderBufferDirect(at,Q,lt,tt,O,Et),O.onAfterRender(M,Q,at,lt,tt,Et)}function $r(O,Q,at){Q.isScene!==!0&&(Q=It);const lt=N.get(O),tt=m.state.lights,Et=m.state.shadowsArray,Lt=tt.state.version,Gt=it.getParameters(O,tt.state,Et,Q,at),Ft=it.getProgramCacheKey(Gt);let Kt=lt.programs;lt.environment=O.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(O.isMeshStandardMaterial?et:nt).get(O.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&O.envMap===null?Q.environmentRotation:O.envMapRotation,Kt===void 0&&(O.addEventListener("dispose",rt),Kt=new Map,lt.programs=Kt);let Jt=Kt.get(Ft);if(Jt!==void 0){if(lt.currentProgram===Jt&&lt.lightsStateVersion===Lt)return zc(O,Gt),Jt}else Gt.uniforms=it.getUniforms(O),O.onBeforeCompile(Gt,M),Jt=it.acquireProgram(Gt,Ft),Kt.set(Ft,Jt),lt.uniforms=Gt.uniforms;const Xt=lt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Xt.clippingPlanes=Tt.uniform),zc(O,Gt),lt.needsLights=Cf(O),lt.lightsStateVersion=Lt,lt.needsLights&&(Xt.ambientLightColor.value=tt.state.ambient,Xt.lightProbe.value=tt.state.probe,Xt.directionalLights.value=tt.state.directional,Xt.directionalLightShadows.value=tt.state.directionalShadow,Xt.spotLights.value=tt.state.spot,Xt.spotLightShadows.value=tt.state.spotShadow,Xt.rectAreaLights.value=tt.state.rectArea,Xt.ltc_1.value=tt.state.rectAreaLTC1,Xt.ltc_2.value=tt.state.rectAreaLTC2,Xt.pointLights.value=tt.state.point,Xt.pointLightShadows.value=tt.state.pointShadow,Xt.hemisphereLights.value=tt.state.hemi,Xt.directionalShadowMap.value=tt.state.directionalShadowMap,Xt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Xt.spotShadowMap.value=tt.state.spotShadowMap,Xt.spotLightMatrix.value=tt.state.spotLightMatrix,Xt.spotLightMap.value=tt.state.spotLightMap,Xt.pointShadowMap.value=tt.state.pointShadowMap,Xt.pointShadowMatrix.value=tt.state.pointShadowMatrix),lt.currentProgram=Jt,lt.uniformsList=null,Jt}function Oc(O){if(O.uniformsList===null){const Q=O.currentProgram.getUniforms();O.uniformsList=ko.seqWithValue(Q.seq,O.uniforms)}return O.uniformsList}function zc(O,Q){const at=N.get(O);at.outputColorSpace=Q.outputColorSpace,at.batching=Q.batching,at.batchingColor=Q.batchingColor,at.instancing=Q.instancing,at.instancingColor=Q.instancingColor,at.instancingMorph=Q.instancingMorph,at.skinning=Q.skinning,at.morphTargets=Q.morphTargets,at.morphNormals=Q.morphNormals,at.morphColors=Q.morphColors,at.morphTargetsCount=Q.morphTargetsCount,at.numClippingPlanes=Q.numClippingPlanes,at.numIntersection=Q.numClipIntersection,at.vertexAlphas=Q.vertexAlphas,at.vertexTangents=Q.vertexTangents,at.toneMapping=Q.toneMapping}function Af(O,Q,at,lt,tt){Q.isScene!==!0&&(Q=It),q.resetTextureUnits();const Et=Q.fog,Lt=lt.isMeshStandardMaterial?Q.environment:null,Gt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ws,Ft=(lt.isMeshStandardMaterial?et:nt).get(lt.envMap||Lt),Kt=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Jt=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Xt=!!at.morphAttributes.position,re=!!at.morphAttributes.normal,xe=!!at.morphAttributes.color;let Ue=Di;lt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=M.toneMapping);const Te=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Me=Te!==void 0?Te.length:0,jt=N.get(lt),De=m.state.lights;if(qt===!0&&(ut===!0||O!==w)){const cn=O===w&&lt.id===E;Tt.setState(lt,O,cn)}let le=!1;lt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==De.state.version||jt.outputColorSpace!==Gt||tt.isBatchedMesh&&jt.batching===!1||!tt.isBatchedMesh&&jt.batching===!0||tt.isBatchedMesh&&jt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&jt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&jt.instancing===!1||!tt.isInstancedMesh&&jt.instancing===!0||tt.isSkinnedMesh&&jt.skinning===!1||!tt.isSkinnedMesh&&jt.skinning===!0||tt.isInstancedMesh&&jt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&jt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&jt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&jt.instancingMorph===!1&&tt.morphTexture!==null||jt.envMap!==Ft||lt.fog===!0&&jt.fog!==Et||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Tt.numPlanes||jt.numIntersection!==Tt.numIntersection)||jt.vertexAlphas!==Kt||jt.vertexTangents!==Jt||jt.morphTargets!==Xt||jt.morphNormals!==re||jt.morphColors!==xe||jt.toneMapping!==Ue||jt.morphTargetsCount!==Me)&&(le=!0):(le=!0,jt.__version=lt.version);let vn=jt.currentProgram;le===!0&&(vn=$r(lt,Q,tt));let fs=!1,xn=!1,er=!1;const Le=vn.getUniforms(),Rn=jt.uniforms;if(C.useProgram(vn.program)&&(fs=!0,xn=!0,er=!0),lt.id!==E&&(E=lt.id,xn=!0),fs||w!==O){C.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Le.setValue(g,"projectionMatrix",O.projectionMatrix),Le.setValue(g,"viewMatrix",O.matrixWorldInverse);const fn=Le.map.cameraPosition;fn!==void 0&&fn.setValue(g,Rt.setFromMatrixPosition(O.matrixWorld)),R.logarithmicDepthBuffer&&Le.setValue(g,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Le.setValue(g,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,xn=!0,er=!0)}if(tt.isSkinnedMesh){Le.setOptional(g,tt,"bindMatrix"),Le.setOptional(g,tt,"bindMatrixInverse");const cn=tt.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Le.setValue(g,"boneTexture",cn.boneTexture,q))}tt.isBatchedMesh&&(Le.setOptional(g,tt,"batchingTexture"),Le.setValue(g,"batchingTexture",tt._matricesTexture,q),Le.setOptional(g,tt,"batchingIdTexture"),Le.setValue(g,"batchingIdTexture",tt._indirectTexture,q),Le.setOptional(g,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Le.setValue(g,"batchingColorTexture",tt._colorsTexture,q));const Cn=at.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&bt.update(tt,at,vn),(xn||jt.receiveShadow!==tt.receiveShadow)&&(jt.receiveShadow=tt.receiveShadow,Le.setValue(g,"receiveShadow",tt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Rn.envMap.value=Ft,Rn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(Rn.envMapIntensity.value=Q.environmentIntensity),xn&&(Le.setValue(g,"toneMappingExposure",M.toneMappingExposure),jt.needsLights&&Rf(Rn,er),Et&&lt.fog===!0&&_t.refreshFogUniforms(Rn,Et),_t.refreshMaterialUniforms(Rn,lt,Y,j,m.state.transmissionRenderTarget[O.id]),ko.upload(g,Oc(jt),Rn,q)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ko.upload(g,Oc(jt),Rn,q),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Le.setValue(g,"center",tt.center),Le.setValue(g,"modelViewMatrix",tt.modelViewMatrix),Le.setValue(g,"normalMatrix",tt.normalMatrix),Le.setValue(g,"modelMatrix",tt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const cn=lt.uniformsGroups;for(let fn=0,ma=cn.length;fn<ma;fn++){const ki=cn[fn];st.update(ki,vn),st.bind(ki,vn)}}return vn}function Rf(O,Q){O.ambientLightColor.needsUpdate=Q,O.lightProbe.needsUpdate=Q,O.directionalLights.needsUpdate=Q,O.directionalLightShadows.needsUpdate=Q,O.pointLights.needsUpdate=Q,O.pointLightShadows.needsUpdate=Q,O.spotLights.needsUpdate=Q,O.spotLightShadows.needsUpdate=Q,O.rectAreaLights.needsUpdate=Q,O.hemisphereLights.needsUpdate=Q}function Cf(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,Q,at){const lt=N.get(O);lt.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),N.get(O.texture).__webglTexture=Q,N.get(O.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,Q){const at=N.get(O);at.__webglFramebuffer=Q,at.__useDefaultFramebuffer=Q===void 0};const Pf=g.createFramebuffer();this.setRenderTarget=function(O,Q=0,at=0){L=O,A=Q,S=at;let lt=!0,tt=null,Et=!1,Lt=!1;if(O){const Ft=N.get(O);if(Ft.__useDefaultFramebuffer!==void 0)C.bindFramebuffer(g.FRAMEBUFFER,null),lt=!1;else if(Ft.__webglFramebuffer===void 0)q.setupRenderTarget(O);else if(Ft.__hasExternalTextures)q.rebindTextures(O,N.get(O.texture).__webglTexture,N.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const Xt=O.depthTexture;if(Ft.__boundDepthTexture!==Xt){if(Xt!==null&&N.has(Xt)&&(O.width!==Xt.image.width||O.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(O)}}const Kt=O.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Lt=!0);const Jt=N.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Jt[Q])?tt=Jt[Q][at]:tt=Jt[Q],Et=!0):O.samples>0&&q.useMultisampledRTT(O)===!1?tt=N.get(O).__webglMultisampledFramebuffer:Array.isArray(Jt)?tt=Jt[at]:tt=Jt,z.copy(O.viewport),F.copy(O.scissor),H=O.scissorTest}else z.copy(vt).multiplyScalar(Y).floor(),F.copy(At).multiplyScalar(Y).floor(),H=Ut;if(at!==0&&(tt=Pf),C.bindFramebuffer(g.FRAMEBUFFER,tt)&&lt&&C.drawBuffers(O,tt),C.viewport(z),C.scissor(F),C.setScissorTest(H),Et){const Ft=N.get(O.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft.__webglTexture,at)}else if(Lt){const Ft=Q;for(let Kt=0;Kt<O.textures.length;Kt++){const Jt=N.get(O.textures[Kt]);g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+Kt,Jt.__webglTexture,at,Ft)}}else if(O!==null&&at!==0){const Ft=N.get(O.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Ft.__webglTexture,at)}E=-1},this.readRenderTargetPixels=function(O,Q,at,lt,tt,Et,Lt,Gt=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=N.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){C.bindFramebuffer(g.FRAMEBUFFER,Ft);try{const Kt=O.textures[Gt],Jt=Kt.format,Xt=Kt.type;if(!R.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=O.width-lt&&at>=0&&at<=O.height-tt&&(O.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+Gt),g.readPixels(Q,at,lt,tt,kt.convert(Jt),kt.convert(Xt),Et))}finally{const Kt=L!==null?N.get(L).__webglFramebuffer:null;C.bindFramebuffer(g.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(O,Q,at,lt,tt,Et,Lt,Gt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=N.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft)if(Q>=0&&Q<=O.width-lt&&at>=0&&at<=O.height-tt){C.bindFramebuffer(g.FRAMEBUFFER,Ft);const Kt=O.textures[Gt],Jt=Kt.format,Xt=Kt.type;if(!R.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,re),g.bufferData(g.PIXEL_PACK_BUFFER,Et.byteLength,g.STREAM_READ),O.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+Gt),g.readPixels(Q,at,lt,tt,kt.convert(Jt),kt.convert(Xt),0);const xe=L!==null?N.get(L).__webglFramebuffer:null;C.bindFramebuffer(g.FRAMEBUFFER,xe);const Ue=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await Cd(g,Ue,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,re),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,Et),g.deleteBuffer(re),g.deleteSync(Ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,Q=null,at=0){const lt=Math.pow(2,-at),tt=Math.floor(O.image.width*lt),Et=Math.floor(O.image.height*lt),Lt=Q!==null?Q.x:0,Gt=Q!==null?Q.y:0;q.setTexture2D(O,0),g.copyTexSubImage2D(g.TEXTURE_2D,at,0,0,Lt,Gt,tt,Et),C.unbindTexture()};const Df=g.createFramebuffer(),Lf=g.createFramebuffer();this.copyTextureToTexture=function(O,Q,at=null,lt=null,tt=0,Et=null){Et===null&&(tt!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=tt,tt=0):Et=0);let Lt,Gt,Ft,Kt,Jt,Xt,re,xe,Ue;const Te=O.isCompressedTexture?O.mipmaps[Et]:O.image;if(at!==null)Lt=at.max.x-at.min.x,Gt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,Kt=at.min.x,Jt=at.min.y,Xt=at.isBox3?at.min.z:0;else{const Cn=Math.pow(2,-tt);Lt=Math.floor(Te.width*Cn),Gt=Math.floor(Te.height*Cn),O.isDataArrayTexture?Ft=Te.depth:O.isData3DTexture?Ft=Math.floor(Te.depth*Cn):Ft=1,Kt=0,Jt=0,Xt=0}lt!==null?(re=lt.x,xe=lt.y,Ue=lt.z):(re=0,xe=0,Ue=0);const Me=kt.convert(Q.format),jt=kt.convert(Q.type);let De;Q.isData3DTexture?(q.setTexture3D(Q,0),De=g.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(q.setTexture2DArray(Q,0),De=g.TEXTURE_2D_ARRAY):(q.setTexture2D(Q,0),De=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,Q.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,Q.unpackAlignment);const le=g.getParameter(g.UNPACK_ROW_LENGTH),vn=g.getParameter(g.UNPACK_IMAGE_HEIGHT),fs=g.getParameter(g.UNPACK_SKIP_PIXELS),xn=g.getParameter(g.UNPACK_SKIP_ROWS),er=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,Te.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,Te.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Kt),g.pixelStorei(g.UNPACK_SKIP_ROWS,Jt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Xt);const Le=O.isDataArrayTexture||O.isData3DTexture,Rn=Q.isDataArrayTexture||Q.isData3DTexture;if(O.isDepthTexture){const Cn=N.get(O),cn=N.get(Q),fn=N.get(Cn.__renderTarget),ma=N.get(cn.__renderTarget);C.bindFramebuffer(g.READ_FRAMEBUFFER,fn.__webglFramebuffer),C.bindFramebuffer(g.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let ki=0;ki<Ft;ki++)Le&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,N.get(O).__webglTexture,tt,Xt+ki),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,N.get(Q).__webglTexture,Et,Ue+ki)),g.blitFramebuffer(Kt,Jt,Lt,Gt,re,xe,Lt,Gt,g.DEPTH_BUFFER_BIT,g.NEAREST);C.bindFramebuffer(g.READ_FRAMEBUFFER,null),C.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(tt!==0||O.isRenderTargetTexture||N.has(O)){const Cn=N.get(O),cn=N.get(Q);C.bindFramebuffer(g.READ_FRAMEBUFFER,Df),C.bindFramebuffer(g.DRAW_FRAMEBUFFER,Lf);for(let fn=0;fn<Ft;fn++)Le?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,Cn.__webglTexture,tt,Xt+fn):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Cn.__webglTexture,tt),Rn?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,cn.__webglTexture,Et,Ue+fn):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,cn.__webglTexture,Et),tt!==0?g.blitFramebuffer(Kt,Jt,Lt,Gt,re,xe,Lt,Gt,g.COLOR_BUFFER_BIT,g.NEAREST):Rn?g.copyTexSubImage3D(De,Et,re,xe,Ue+fn,Kt,Jt,Lt,Gt):g.copyTexSubImage2D(De,Et,re,xe,Kt,Jt,Lt,Gt);C.bindFramebuffer(g.READ_FRAMEBUFFER,null),C.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else Rn?O.isDataTexture||O.isData3DTexture?g.texSubImage3D(De,Et,re,xe,Ue,Lt,Gt,Ft,Me,jt,Te.data):Q.isCompressedArrayTexture?g.compressedTexSubImage3D(De,Et,re,xe,Ue,Lt,Gt,Ft,Me,Te.data):g.texSubImage3D(De,Et,re,xe,Ue,Lt,Gt,Ft,Me,jt,Te):O.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,Et,re,xe,Lt,Gt,Me,jt,Te.data):O.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,Et,re,xe,Te.width,Te.height,Me,Te.data):g.texSubImage2D(g.TEXTURE_2D,Et,re,xe,Lt,Gt,Me,jt,Te);g.pixelStorei(g.UNPACK_ROW_LENGTH,le),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,vn),g.pixelStorei(g.UNPACK_SKIP_PIXELS,fs),g.pixelStorei(g.UNPACK_SKIP_ROWS,xn),g.pixelStorei(g.UNPACK_SKIP_IMAGES,er),Et===0&&Q.generateMipmaps&&g.generateMipmap(De),C.unbindTexture()},this.initRenderTarget=function(O){N.get(O).__webglFramebuffer===void 0&&q.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?q.setTextureCube(O,0):O.isData3DTexture?q.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?q.setTexture2DArray(O,0):q.setTexture2D(O,0),C.unbindTexture()},this.resetState=function(){A=0,S=0,L=null,C.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const tu={type:"change"},wc={type:"start"},of={type:"end"},Lo=new Vr,eu=new pi,D1=Math.cos(70*An.DEG2RAD),Xe=new I,dn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qa=1e-6;class L1 extends Yp{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fs.ROTATE,MIDDLE:Fs.DOLLY,RIGHT:Fs.PAN},this.touches={ONE:Is.ROTATE,TWO:Is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new rs,this._lastTargetPosition=new I,this._quat=new rs().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rh,this._sphericalDelta=new Rh,this._scale=1,this._panOffset=new I,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new I,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U1.bind(this),this._onPointerDown=I1.bind(this),this._onPointerUp=N1.bind(this),this._onContextMenu=V1.bind(this),this._onMouseWheel=z1.bind(this),this._onKeyDown=B1.bind(this),this._onTouchStart=k1.bind(this),this._onTouchMove=H1.bind(this),this._onMouseDown=F1.bind(this),this._onMouseMove=O1.bind(this),this._interceptControlDown=G1.bind(this),this._interceptControlUp=W1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tu),this.update(),this.state=ye.NONE}update(t=null){const e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Xe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lo.origin.copy(this.object.position),Lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lo.direction))<D1?this.object.lookAt(this.target):(eu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lo.intersectPlane(eu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qa||this._lastTargetPosition.distanceToSquared(this.target)>Qa?(this.dispatchEvent(tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function I1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function U1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function N1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(of),this.state=ye.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function F1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case Fs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case Fs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(wc)}function O1(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function z1(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(wc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(of))}function B1(i){this.enabled!==!1&&this._handleKeyDown(i)}function k1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case Is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case Is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(wc)}function H1(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function V1(i){this.enabled!==!1&&i.preventDefault()}function G1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class la extends Qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new $e;const n=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||la.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new pi,h=new I,d=new I,p=new I,_=new he,v=new I(0,0,-1),f=new de,m=new I,x=new I,y=new de,M=new he,b=this.camera,A=new On(r,o,{samples:c,type:$n}),S=new Oe({name:l.name!==void 0?l.name:"unspecified",uniforms:Ys.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=A.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(L,E,w){if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(w.matrixWorld),_.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(_),m.subVectors(d,p),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),_.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(_),v.add(p),x.subVectors(d,v),x.reflect(h).negate(),x.add(d),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(_),b.up.reflect(h),b.lookAt(x),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(b.projectionMatrix),M.multiply(b.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(b.matrixWorldInverse),f.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const F=b.projectionMatrix;y.x=(Math.sign(f.x)+F.elements[8])/F.elements[0],y.y=(Math.sign(f.y)+F.elements[9])/F.elements[5],y.z=-1,y.w=(1+F.elements[10])/F.elements[14],f.multiplyScalar(2/f.dot(y)),F.elements[2]=f.x,F.elements[6]=f.y,F.elements[10]=f.z+1-a,F.elements[14]=f.w,n.visible=!1;const H=L.getRenderTarget(),X=L.xr.enabled,Z=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(A),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(E,b),L.xr.enabled=X,L.shadowMap.autoUpdate=Z,L.setRenderTarget(H);const G=w.viewport;G!==void 0&&L.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}la.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Se={x:0,z:124,rx:166,rz:124,level:-25},Kl={central:[17,0,-7],astronomy:[-8,0,9],bell:[11,0,-25],hall:[-11,0,7],east:[20,0,0],courtyard:[36,0,3],gate:[36,0,6]},Ve={bridge:{start:[-8,.9,19],end:[19,.9,19]},boathouse:[-38,-24.1,49],ravenclaw:[-44,0,-19],quidditch:[102,2,-40],hagrid:[-83,-1,-35],owlery:[-20,13,-91],slytherin:[-22,-30,34],hogsmeade:[-202,-4,250]},Fn={overview:{position:[80,51,155],target:[6,12,0]},mobile:{position:[135,94,305],target:[5,9,0]},lakeside:{position:[-15,-5,178],target:[0,10,0]},map:{position:[-55,400,440],target:[-70,-2,105]},village:{position:[-157,30,318],target:[-205,3,250]},courtyard:{position:[32,7,20],target:[26,23,-17]}};function tl(i,t){return t.map((e,n)=>{var s;return e+(((s=Kl[i])==null?void 0:s[n])||0)})}const Ln=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function X1(i,t){return Math.hypot((i-Se.x)/Se.rx,(t-Se.z)/Se.rz)}function q1(i,t,e){const n=1-Ln(.87,1.17,X1(i,t));return e*(1-n)+(Se.level-14+Math.sin(i*.11)*1.3+Math.cos(t*.08))*n}function Io(i,t){return Math.abs(Math.sin(i*127.1+t*311.7)*43758.5453%1)}function Ri(i,t){const e=Math.floor(i),n=Math.floor(t),s=Ln(0,1,i-e),r=Ln(0,1,t-n);return(Io(e,n)*(1-s)+Io(e+1,n)*s)*(1-r)+(Io(e,n+1)*(1-s)+Io(e+1,n+1)*s)*r}const Or=[[-34,.6,24],[-48,-6.1,30],[-30,-12.8,36],[-46,-19.4,42],[-38,-23.9,44]];function Y1(i,t){return Math.min(...Or.slice(1).map((e,n)=>{const s=Or[n],r=e[0]-s[0],o=e[2]-s[2],a=Math.max(0,Math.min(1,((i-s[0])*r+(t-s[2])*o)/(r*r+o*o)));return Math.hypot(i-s[0]-r*a,t-s[2]-o*a)}))}function Ci(i,t){const e=Math.hypot(i,t),n=Math.min(1,Math.max(0,(e-145)/290));let s=q1(i,t,-31+Ri(i*.018,t*.018)*19+Ri(i*.06,t*.06)*5+n*(40+Ri(i*.008,t*.008)*105));const r=(1-Ln(-18,-5,t))*(1-Ln(104,145,Math.abs(i)))*Ln(-170,-130,t);s=s*(1-r)+(-.7+Ri(i*.025,t*.025)*4)*r;for(const[h,d,p,_]of[[-31,0,32,35],[35,0,31,40]]){const v=Math.atan2((t-d)/_,(i-h)/p),f=1+.025*Math.sin(v*7)+.018*Math.sin(v*13),m=Math.hypot((i-h)/p,(t-d)/_)/f,x=1-Ln(.91,1.13,m);s=s*(1-x)+(-.4+Math.sin(i*.33)*Math.cos(t*.27)*.12)*x}const o=1-Ln(1,1.27,Math.hypot((i-102)/35,(t+40)/46));s=s*(1-o)+2*o;const a=Math.exp(-((i+20)**2+(t+91)**2)/420);s+=a*12;const l=1-Ln(1,1.35,Math.hypot((i+88)/22,(t+33)/17));s=s*(1-l)-l;const c=1-Ln(.8,1.2,Math.hypot((i+38)/12,(t-46)/10));s=s*(1-c)-24.1*c;const u=1-Ln(1,1.35,Math.hypot((i+202)/58,(t-250)/51));if(s=s*(1-u)-4*u,i>-55&&i<-24&&t>20&&t<48){const h=Or;for(let d=1;d<h.length;d++){const p=h[d-1],_=h[d],v=_[0]-p[0],f=_[2]-p[2],m=Math.max(0,Math.min(1,((i-p[0])*v+(t-p[2])*f)/(v*v+f*f))),x=Math.hypot(i-p[0]-v*m,t-p[2]-f*m),y=1-Ln(2.5,4.5,x),M=p[1]+(_[1]-p[1])*m-.55;s-=Math.max(0,s-M)*y}}return s}function j1(i){const t=new mn;for(let o=0;o<=128;o++){const a=o/128*Math.PI*2,l=1+.035*Math.sin(a*5)+.018*Math.sin(a*11),c=Math.cos(a)*Se.rx*l,u=Math.sin(a)*Se.rz*l;o?t.lineTo(c,u):t.moveTo(c,u)}t.closePath();const e=new la(new Qn(t),{textureWidth:768,textureHeight:768,color:3494744,clipBias:.008});e.rotation.x=-Math.PI/2,e.position.set(Se.x,Se.level,Se.z),i.add(e);const n=e.material.uniforms;n.time={value:0},n.night={value:0},n.sunStrength={value:1},e.material.vertexShader=e.material.vertexShader.replace("varying vec4 vUv;","varying vec4 vUv; varying vec3 waterPosition;").replace("vUv = textureMatrix","waterPosition=(modelMatrix*vec4(position,1.)).xyz; vUv = textureMatrix"),e.material.fragmentShader=e.material.fragmentShader.replace("uniform vec3 color;","uniform vec3 color; uniform float time; uniform float night; uniform float sunStrength; varying vec3 waterPosition;").replace("void main() {",`
      float waveHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float waveNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(waveHash(i),waveHash(i+vec2(1.,0.)),f.x),mix(waveHash(i+vec2(0.,1.)),waveHash(i+vec2(1.,1.)),f.x),f.y);
      }
      float waveHeight(vec2 p){
        vec2 drift=vec2(time*.18,-time*.11);
        float swell=waveNoise(p*vec2(.38,1.1)+drift);
        return swell*.10+waveNoise(p*vec2(1.2,3.7)-drift*1.6+swell)*.025;
      }
      void main() {`).replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
      vec2 p=waterPosition.xz;
      float height=waveHeight(p);
      vec2 slope=vec2(waveHeight(p+vec2(.08,0.))-height,waveHeight(p+vec2(0.,.08))-height)/.08;
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      vec3 viewDirection=normalize(cameraPosition-waterPosition);
      vec3 halfDirection=normalize(viewDirection+normalize(vec3(-35.,44.,-100.)));
      float alignment=max(dot(normal,halfDirection),0.);
      float reflectionBand=exp(-pow(halfDirection.x/.09,2.)-pow(halfDirection.z/.22,2.));
      float sparkle=pow(alignment,260.)*reflectionBand;
      float sheen=pow(alignment,90.)*reflectionBand*.055;
      vec4 uv=vUv;uv.xy+=slope*.006*uv.w;
      vec4 base=texture2DProj(tDiffuse,uv);`).replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
      float luminance=dot(base.rgb,vec3(.2126,.7152,.0722));
      vec3 reflection=mix(vec3(luminance),base.rgb,mix(.4,.82,night));
      float fresnel=pow(1.-max(viewDirection.y,0.),3.);
      vec3 waterColor=mix(color*mix(.5,.16,night),reflection,mix(.48,.68,night)+fresnel*.12);
      waterColor+=vec3(1.,.89,.65)*(sparkle*3.5+sheen)*sunStrength;
      gl_FragColor=vec4(waterColor,1.);`);const s=new wt({color:3425354,roughness:.95});for(let o=0;o<55;o++){const a=(o+.35*Math.sin(o*7.1))/55*Math.PI*2,l=1.03+.045*Math.sin(o*3.1),c=new Qt(new qr(1,1),s);c.position.set(Se.x+Math.cos(a)*Se.rx*l,Se.level+.1,Se.z+Math.sin(a)*Se.rz*l),c.scale.set(1.1+Math.abs(Math.sin(o*4.7))*3,.2+o%4*.28,1.3+Math.abs(Math.cos(o*2.1))*2.1),c.castShadow=c.receiveShadow=!0,Math.abs(Ci(c.position.x,c.position.z)-Se.level)<4&&i.add(c)}const r=new Qt(new Qe(8,13,8),s);return r.position.set(Ve.slytherin[0],Ve.slytherin[1]+2,Ve.slytherin[2]-4),r.castShadow=r.receiveShadow=!0,i.add(r),{update(o){e.material.uniforms.time.value=o},setLight(o){e.material.uniforms.night.value=o==="night"?1:0,e.material.uniforms.sunStrength.value=o==="night"?0:o==="dusk"?.45:1,e.material.uniforms.color.value.set(o==="night"?1055785:o==="dusk"?7830403:3494744)}}}function Z1(i){const t=new Ht;i.add(t);let e=513;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),s=[],r=new zt("#0b272b");function o(x){const y=new wt({color:x,roughness:.93});return y.onBeforeCompile=M=>{M.uniforms.lakeFog={value:r},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lakePosition;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
lakePosition=(modelMatrix*vec4(transformed,1.)).xyz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lakePosition;uniform vec3 lakeFog;`).replace("#include <fog_fragment>",`#include <fog_fragment>
float depthFade=1.-exp(-max(0.,-lakePosition.z-16.)*.047);gl_FragColor.rgb=mix(gl_FragColor.rgb,lakeFog,depthFade);`)},y}const a=o(2703417),l=o(2707004),c=o(6912107),u=new Ge(110,105,70,70);u.rotateX(-Math.PI/2);const h=u.attributes.position;for(let x=0;x<h.count;x++){const y=h.getX(x),M=h.getZ(x);h.setY(x,-2+Math.sin(y*.17)*.9+Math.cos(M*.13)*1.2+Math.sin(y*.5+M*.21)*.3)}u.computeVertexNormals();const d=new Qt(u,a);d.position.z=-65,d.receiveShadow=!0,t.add(d);for(let x=0;x<55;x++){const y=new Qt(new qr(1,2),a);y.position.set((n()-.5)*80,-.5,-19-n()*72),y.scale.set(1+n()*5,.6+n()*2.4,1+n()*4),y.rotation.set(n(),n()*6,n()),t.add(y)}for(let x=0;x<95;x++){const y=(n()-.5)*78,M=-20-n()*65,b=1.5+n()*6,A=new Ge(.16+n()*.24,b,1,12),S=A.attributes.position;for(let w=0;w<S.count;w++){const z=S.getY(w)+b/2;S.setXYZ(w,S.getX(w)+Math.sin(z*.6+x)*z*.1,z,S.getZ(w)+Math.sin(z*.8+x)*.25)}A.computeVertexNormals();const L=l.clone();L.side=_e;const E=new Qt(A,L);E.position.set(y,-1,M),E.rotation.y=n()*6,t.add(E),s.push(w=>E.rotation.z=Math.sin(w*.45+x)*.045)}for(let x=0;x<16;x++){const y=new Ht,M=new Qt(new fe(.25,14,8),c);M.scale.set(2.3,.8,.42),y.add(M);const b=new Qt(new tn(.27,.45,3),c);b.rotation.z=-Math.PI/2,b.position.x=-.66,y.add(b);const A=new Qt(new tn(.13,.35,3),c);A.position.set(-.08,.23,0),A.rotation.z=.6,y.add(A),t.add(y);const S=n()*6.28,L=2+n()*9,E=-30-n()*52,w=.025+n()*.025;y.scale.setScalar(.55+n()*.75),s.push(z=>{const F=z*w+S;y.position.set(Math.cos(F)*23,L+Math.sin(F*1.7)*.35,E+Math.sin(F)*5),y.rotation.y=Math.atan2(-Math.cos(F)*7,-Math.sin(F)*28),b.rotation.y=Math.sin(z*4+S)*.3})}const p=new Qt(new Ge(190,95),new Oe({uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float time;void main(){float h=smoothstep(.1,1.,v.y);float ray=pow(max(0.,sin(v.x*23.+sin(v.y*4.+time*.06)*1.3)),12.)*.009*h;gl_FragColor=vec4(mix(vec3(.014,.038,.035),vec3(.045,.16,.17),h)+ray,1.);}"}));p.position.set(0,19,-112),t.add(p);const _=[];for(let x=0;x<600;x++)_.push((n()-.5)*85,n()*24,-20-n()*80);const v=new oe;v.setAttribute("position",new Yt(_,3));const f=new xi(v,new si({color:9152667,size:.027,transparent:!0,opacity:.19,depthWrite:!1}));t.add(f);const m=new Oe({transparent:!0,depthWrite:!1,side:_e,blending:Ni,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(sin(v.x*3.14159),3.)*pow(v.y,1.7)*.065;gl_FragColor=vec4(.19,.46,.38,a);}"});for(let x=0;x<6;x++){const y=new Qt(new Ge(2.5+x*.5,29),m);y.position.set(-19+x*7,13,-29-x*7),y.rotation.z=-.2,t.add(y)}return x=>{s.forEach(y=>y(x)),p.material.uniforms.time.value=x,f.position.y=Math.sin(x*.06)*.15}}function ls(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new oe;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let _=0;_<p.count;++_)h.push(p.getX(_)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=nu(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][d]);const _=nu(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function nu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Je(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,p=u.count;d<p;d++)for(let _=0;_<e;_++){const v=u.getComponent(d,_);a.setComponent(d+h,_,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}let el=73;const $t=()=>(el=el*1664525+1013904223>>>0,el/4294967296),Jo=document.createElement("canvas");Jo.width=Jo.height=512;const Pi=Jo.getContext("2d");Pi.fillStyle="#313a42";Pi.fillRect(0,0,512,512);for(let i=0;i<512;i+=32)for(let t=-64;t<512;t+=64){const e=i/32%2*32,n=62+$t()*27;Pi.fillStyle=`rgb(${n},${n+6},${n+10})`,Pi.fillRect(t+e+1,i+1,61,29),Pi.fillStyle="#a3aeb025",Pi.fillRect(t+e+2,i+1,59,1)}for(let i=0;i<55e3;i++)Pi.fillStyle=$t()>.5?"#cad4dd12":"#030c1622",Pi.fillRect($t()*512,$t()*512,$t()*3+.5,$t()*2+.5);const ri=new ze(Jo);ri.wrapS=ri.wrapT=ei;ri.colorSpace=Ae;ri.anisotropy=8;const Qo=document.createElement("canvas");Qo.width=Qo.height=512;const Ki=Qo.getContext("2d");Ki.fillStyle="#232323";Ki.fillRect(0,0,512,512);for(let i=0;i<512;i+=32)for(let t=-64;t<512;t+=64){const e=t+i/32%2*32,n=145+$t()*35;Ki.fillStyle=`rgb(${n},${n},${n})`,Ki.fillRect(e+2,i+2,60,28),Ki.fillStyle="#6d6d6d",Ki.fillRect(e+2,i+27,60,3),Ki.fillRect(e+59,i+2,3,28)}const zr=new ze(Qo);zr.wrapS=zr.wrapT=ei;zr.anisotropy=8;const ta=document.createElement("canvas");ta.width=ta.height=512;const Ns=ta.getContext("2d");Ns.fillStyle="#273541";Ns.fillRect(0,0,512,512);for(let i=0;i<512;i+=16)for(let t=-20;t<512;t+=32){let e=34+$t()*28;const n=$t()>.72;e=n?120+$t()*65:e,Ns.fillStyle=`rgb(${e},${e+7},${e+12})`,Ns.fillRect(t+i/16%2*16,i+1,30,14),Ns.fillStyle=n?"#dfebef99":"#131e2c66",Ns.fillRect(t+i/16%2*16,i,30,2)}const Zs=new ze(ta);Zs.wrapS=Zs.wrapT=ei;Zs.colorSpace=Ae;Zs.anisotropy=8;const xt={stone:new wt({map:ri,bumpMap:zr,bumpScale:.24,roughness:.94,color:11187389}),trim:new wt({color:7701389,roughness:.86}),roof:new wt({map:Zs,bumpMap:Zs,bumpScale:.12,color:9808573,roughness:.82}),snow:new wt({color:14477032,roughness:.95}),dark:new wt({color:858659,roughness:.7}),glass:new wt({color:2503742,emissive:15119479,emissiveIntensity:.08,roughness:.42,metalness:.1}),gold:new wt({color:9600596,roughness:.6,metalness:.5}),wood:new wt({color:3747114,roughness:1})};function ce(i,t,e,n=0,s=0,r=0,o=0){const a=new Qt(t,e);return a.position.set(n,s,r),a.rotation.y=o,a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function yt(i,t,e,n,s,r,o,a=xt.stone){const l=new Qe(t,e,n),c=l.attributes.uv,u=l.attributes.normal,h=l.attributes.position;if(a.map===ri)for(let d=0;d<c.count;d++){let p=Math.abs(u.getX(d))>.5?h.getZ(d):h.getX(d),_=Math.abs(u.getY(d))>.5?h.getZ(d):h.getY(d);c.setXY(d,p/8,_/8)}return ce(i,l,a,s,r,o)}function He(i,t,e,n,s,r,o=xt.stone,a=32,l=t){const c=new Ee(l,t,e,a);if(o.map===ri){const u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)*t*.8,u.getY(h)*e/8)}return ce(i,c,o,n,s,r)}function qe(i,t,e,n,s=xt.trim){const r=e.clone().sub(t),o=ce(i,new Ee(n,n,r.length(),5),s);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new I(0,1,0),r.normalize()),o}function Ho(i,t){const e=new mn;return e.moveTo(-i/2,0),e.lineTo(-i/2,t*.66),e.quadraticCurveTo(-i*.42,t*.86,0,t),e.quadraticCurveTo(i*.42,t*.86,i/2,t*.66),e.lineTo(i/2,0),e.closePath(),e}const Ls=new Map;function be(i,t,e,n,s,r,o=0,a=!0){const l=new Ht;l.position.set(n,s,r),l.rotation.y=o,i.add(l);const c=t+","+e;Ls.has(c)||Ls.set(c,new Qn(Ho(t,e),8)),a!==null&&ce(l,Ls.get(c),a?xt.glass:xt.dark,0,0,.025);const u="reveal:"+c;if(!Ls.has(u)){const d=Ho(t+.24,e+.15),p=new Lr(Ho(t,e).getPoints(16));d.holes.push(p),Ls.set(u,new Js(d,{depth:.2,bevelEnabled:!1,curveSegments:8}))}ce(l,Ls.get(u),xt.trim,0,0,.03);const h=[];h.push(new I(-t/2,0,0),new I(-t/2,e*.66,0));for(let d=1;d<=8;d++){const p=d/8;h.push(new I((1-p)**2*(-t/2)+2*(1-p)*p*(-t*.42),(1-p)**2*e*.66+2*(1-p)*p*e*.86+p*p*e,0))}for(let d=1;d<=8;d++){const p=d/8;h.push(new I(2*(1-p)*p*t*.42+p*p*t/2,(1-p)**2*e+2*(1-p)*p*e*.86+p*p*e*.66,0))}h.push(new I(t/2,0,0));for(let d=1;d<h.length;d++)qe(l,h[d-1],h[d],.075);if(yt(l,t+.22,.14,.25,0,0,.02,xt.trim),a!==null&&(yt(l,.055,e*.83,.075,0,e*.415,.09,xt.trim),yt(l,t,.055,.075,0,e*.44,.09,xt.trim),e>2.5)){yt(l,t,.055,.075,0,e*.22,.09,xt.trim);for(let d of[-.24,.24])yt(l,.035,e*.72,.06,t*d,e*.36,.09,xt.trim)}}function Bs(i,t,e,n,s,r,o=32){const a=new tn(t,e,o,1),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*t*2,l.getY(c)*e/5);ce(i,a,xt.roof,n,s+e/2,r),He(i,t+.05,.14,n,s+.01,r,xt.snow,o);for(let c=0;c<o;c+=Math.max(1,Math.floor(o/12))){const u=c/o*Math.PI*2;qe(i,new I(n+Math.sin(u)*t,s+.08,r+Math.cos(u)*t),new I(n,s+e,r),.055,xt.trim)}He(i,.08,1.6,n,s+e+.45,r,xt.gold,6,.025)}function ks(i,t,e,n,s,r=!0){He(i,t,.3,n,e,s,xt.trim),r&&He(i,t+.025,.08,n,e+.2,s,xt.snow)}function In(i,t,e,n,s,r,o=0){He(i,n,s,t,o+s/2,e),ks(i,n+.28,o+.25,t,e),ks(i,n+.18,o+s*.48,t,e),ks(i,n+.42,o+s-.15,t,e);for(let a=0;a<12;a++){const l=a*Math.PI/6,c=t+Math.sin(l)*(n+.035),u=e+Math.cos(l)*(n+.035);for(let p=o+4;p<o+s-2;p+=5)be(i,.7,2.25,c,p,u,l,$t()>.55);const h=l+Math.PI/12,d=yt(i,.45,s-1,.58,t+Math.sin(h)*(n+.1),o+s/2,e+Math.cos(h)*(n+.1));d.rotation.y=h,yt(i,.55,.1,.7,t+Math.sin(h)*(n+.1),o+s-.4,e+Math.cos(h)*(n+.1),xt.snow).rotation.y=h}Bs(i,n+.75,r,t,o+s,e)}function wn(i,t,e,n,s,r,o){const a=new Ht;a.position.set(s,r,o),i.add(a);const l=new mn;l.moveTo(-t/2,0),l.lineTo(0,n),l.lineTo(t/2,0),l.closePath();const c=new Js(l,{depth:e,bevelEnabled:!1});c.translate(0,0,-e/2);const u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)/3,u.getY(h)/3);ce(a,c,xt.roof);for(const h of[-e/2,e/2])qe(a,new I(-t/2,0,h),new I(0,n,h),.14,xt.snow),qe(a,new I(0,n,h),new I(t/2,0,h),.14,xt.snow);return qe(a,new I(0,n,-e/2),new I(0,n,e/2),.1,xt.snow),a}function rn(i,t,e,n,s,r){yt(i,n,r,s,t,r/2,e),yt(i,n+.5,.4,s+.5,t,r-.2,e,xt.trim),wn(i,n+1,s+1,n*.65,t,r,e);for(let o of[-1,1])for(let a=e-s/2+2;a<e+s/2-1;a+=3.1)be(i,1.35,r*.56,t+o*(n/2+.02),r*.24,a,o*Math.PI/2),yt(i,.65,r+1,.6,t+o*(n/2+.1),r/2,a+1.5),yt(i,.85,.14,.9,t+o*(n/2+.1),r+.4,a+1.5,xt.snow);be(i,n*.45,r*.65,t,r*.22,e+s/2+.02);for(let o of[-1,1])In(i,t+o*n/2,e+s/2,.7,r+1,4)}function K1(i){var e;i.updateMatrixWorld(!0);const t=new Map;i.traverse(n=>{if(n.isMesh){const s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(n.matrixWorld),t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(s)}}),i.clear();for(const[n,s]of t){const r=ls(s,!1),o=ce(i,r,n.clone());o.userData.originalEmissive=(e=o.material.emissive)==null?void 0:e.clone(),o.userData.originalIntensity=o.material.emissiveIntensity;for(const a of s)a.dispose()}return i}const Br=[{id:"central",name:"中央主塔",en:"The Grand Spire",category:"城堡主体 / 层叠塔群",material:"深灰石砌 · 覆雪板岩",feature:"多层尖拱窗与环形扶壁",desc:"层叠的尖顶与附属小塔构成画面中心。石墙上的竖向扶壁将视线引向高处，积雪沿飞檐与屋脊勾勒出建筑的轮廓。"},{id:"astronomy",name:"大阶梯塔",en:"The Grand Staircase Tower",category:"西侧高塔 / 临湖圆塔",material:"风化石墙 · 尖锥瓦顶",feature:"高耸圆塔与放射状屋脊",desc:"参考图左侧最醒目的圆形高塔。厚重的塔身托起陡峭的锥形屋顶，在风雪中形成霍格沃茨极具辨识度的天际线。"},{id:"bell",name:"天文与钟塔",en:"The Astronomy Tower",category:"北侧高塔 / 开敞钟室",material:"灰石 · 铜钟 · 雪檐",feature:"尖拱钟室与四角小尖塔",desc:"狭长的方形塔身从建筑群中升起。上层开敞的尖拱钟室容纳一口铜钟，四周的小尖塔与陡屋顶形成向上的节奏。"},{id:"hall",name:"大礼堂",en:"The Great Hall",category:"西翼建筑 / 高窗礼堂",material:"石砌扶壁 · 板岩双坡顶",feature:"连续高窗与陡峭山墙",desc:"长形礼堂依偎在高塔下方，尖拱窗与外侧扶壁交替排列。冬日的石墙冷峻，而暮色中亮起的窗光让城堡有了生活的温度。"},{id:"courtyard",name:"庭院与回廊",en:"The Courtyard",category:"低层建筑 / 围合空间",material:"石拱廊 · 积雪露台",feature:"开放式尖拱与层层栏杆",desc:"塔楼之间留出一片安静的雪地。低矮的回廊连接两翼，在高塔密集的垂直线条之间，提供一段可以缓缓穿行的水平空间。"},{id:"bridge",name:"山谷石桥",en:"The Stone Bridge",category:"场景补全 / 山谷通道",material:"石砌桥墩 · 雪覆桥面",feature:"连续拱洞与细石栏杆",desc:"石桥横跨两片临湖高地之间的峡谷，将西侧礼堂与东侧庭院相连。桥下的岩壁一直落到黑湖水面，桥头两端都连接城堡露台。"},{id:"east",name:"东翼尖塔",en:"The Eastern Spires",category:"东侧建筑 / 尖顶群落",material:"暗色瓦顶 · 细石窗框",feature:"主尖顶与四角细长辅塔",desc:"画面右侧的密集尖塔是一组精巧的垂直构图。窄长窗洞、锐利屋脊与附属角塔，在雪山的浅色背景前形成清晰的剪影。"},{id:"gate",name:"门楼",en:"The Gatehouse",category:"前景建筑 / 入口塔楼",material:"粗砌石块 · 木门 · 雪帽",feature:"双塔门洞与铜色尖顶",desc:"前景的小型双塔门楼承接主城堡的尺度。穿过深色尖拱门洞，视线会自然落向庭院与中央主塔，为整个建筑群增加一层空间。"}];Br.push({id:"raven",name:"拉文克劳塔",en:"Ravenclaw Tower",category:"西北高塔 / 学院休息室",material:"灰石 · 蓝灰板岩",feature:"面向高空的圆形高窗",desc:"独立高塔位于西侧礼堂后方。拉文克劳的入口随塔身定位，沿高窗推进可以进入休息室。"},{id:"library",name:"北翼与图书馆",en:"The Northern Wings",category:"北侧建筑 / 连通廊道",material:"石墙 · 覆雪长屋顶",feature:"围合庭院的横向连廊",desc:"北侧教学长翼连接拉文克劳塔、大阶梯塔与中央塔；图书馆和侧翼继续通向钟塔、东翼、庭院与门楼。西侧廊楼接到石桥桥头，使两片高地上的建筑形成连续整体。"},{id:"boathouse",name:"船屋与临湖阶梯",en:"The Boathouse",category:"南侧湖岸 / 水上入口",material:"石砌台阶 · 木码头 · 划艇",feature:"沿悬崖折返的阶梯",desc:"从大礼堂露台沿折返石阶下行，抵达黑湖水边的船屋。木栈桥和小艇停靠在低于城堡约二十五米的水面。"},{id:"quidditch",name:"魁地奇球场",en:"The Quidditch Pitch",category:"东北场地 / 露天球场",material:"草坪 · 木看台 · 铜环",feature:"连续阶梯看台 · 棋盘布幔 · 六座高低球环",desc:"按照地图的区域关系，球场位于城堡东侧的独立平坦场地。十二座高耸的学院亭塔以连续阶梯看台相连，棋盘格布幔、木栏杆和观众围绕条纹草坪，两端各有三座金色球环。"},{id:"hagrid",name:"海格小屋与菜园",en:"Hagrid’s Hut",category:"西侧林缘 / 小屋与南瓜地",material:"粗石 · 木围栏 · 南瓜",feature:"禁林边缘的小屋与菜园",desc:"低矮的圆形石屋坐落在城堡西侧，背后紧接浓密的禁林。前方留出木门石阶、南瓜菜园与通向城堡的小路，分层屋顶和粗石烟囱构成轮廓。"},{id:"owlery",name:"猫头鹰棚屋",en:"The Owlery",category:"北侧山丘 / 独立塔楼",material:"风化石 · 深色瓦顶",feature:"山丘上的开放式圆塔",desc:"远离主城堡的棚屋立在后方独立山丘上，与禁林和球场共同构成城堡的北侧背景。"});Br.push(...[["hogsmeade","霍格莫德村","Hogsmeade","沿弯曲主街展开的雪顶村庄。按用户地图安排在城堡西南、黑湖另一端，以西岸山路连接校地。街区布局为原创补全。"],["broomsticks","三把扫帚","The Three Broomsticks","霍格莫德热闹而温暖的酒吧，由罗斯默塔女士经营。"],["honeydukes","蜂蜜公爵","Honeydukes","出售魔法糖果的糖果店，地下室有通往霍格沃茨的秘密通道。"],["zonkos","佐科笑话店","Zonko’s Joke Shop","深受学生欢迎的魔法笑话商店。"],["hogshead","猪头酒吧","The Hog’s Head","位于村中的另一间酒吧，安排在偏静的小巷。"],["shack","尖叫棚屋","The Shrieking Shack","村庄边缘废弃的旧屋，封板窗和暗色立面与主街形成对比。"]].map(([i,t,e,n])=>({id:i,name:t,en:e,desc:n,category:"霍格莫德 / 雪中村落",material:"石墙 · 木构 · 覆雪板岩",feature:"陡坡山墙 · 高烟囱 · 凸出橱窗"})));function $1(i){const t=new Map;for(const o of Br){const a=new Ht;a.name=o.id,a.userData.info=o,t.set(o.id,a)}let e=t.get("central");yt(e,12,23,12,0,11.5,0);for(let o of[1,8,16,23])yt(e,12.6,.45,12.6,0,o,0,xt.trim),yt(e,12.7,.1,12.7,0,o+.28,0,xt.snow);for(let o=0;o<4;o++){const a=new Ht;a.rotation.y=o*Math.PI/2,e.add(a);for(let l of[-4,0,4])be(a,2.2,5.6,l,17,6.04),be(a,1.4,4,l,10,6.04),be(a,1.7,5,l,2,6.04);for(let l of[-5.8,-2,2,5.8])yt(a,.55,24,1,l,12,6.05),yt(a,.7,.12,1.2,l,24.1,6.05,xt.snow);for(let l of[-4.8,-2.4,0,2.4,4.8])be(a,1.85,2.2,l,7.6,6.65,0,!1)}He(e,6.9,6,0,26,0,xt.stone,12),ks(e,7.2,29,0,0),Bs(e,7.8,24,0,29,0,24);for(const[o,a]of[[-6,-6],[6,-6],[-6,6],[6,6]])In(e,o,a,1.6,26,10);for(let o=0;o<4;o++){const a=new Ht;a.rotation.y=o*Math.PI/2,e.add(a),yt(a,2.6,5,2.5,0,33,5.1),be(a,1.6,3.6,0,30.6,6.4),wn(a,3.2,3.2,3,0,35.5,5.2)}e=t.get("astronomy"),In(e,-15,-7,5.1,34,24);for(let o=0;o<16;o++){const a=o*Math.PI/8;yt(e,.5,2,.5,-15+Math.sin(a)*5.25,32.2,-7+Math.cos(a)*5.25,xt.trim)}In(e,-11,-15,1.6,24,13),rn(e,-11,-8,4,17,13);for(let o=0;o<3;o++)for(let a=0;a<12;a++){const l=(a+o%2*.5)/12*Math.PI*2,c=37+o*5.4,u=5.85*(1-(c-34)/24),h=new Ht;h.position.set(-15+Math.sin(l)*u,c,-7+Math.cos(l)*u),h.rotation.y=l,e.add(h),yt(h,.7,1.25,.65,0,.45,0),be(h,.43,.85,0,.03,.34,0,!1),wn(h,.92,.9,.7,0,1.05,0)}for(let o=0;o<32;o++){const a=o/32*Math.PI*2;for(let l=0;l<3;l++){const c=5.1+l*.15,u=yt(e,.32,.3,.5,-15+Math.sin(a)*c,32.6+l*.32,-7+Math.cos(a)*c,xt.trim);u.rotation.y=a}}ks(e,5.62,33.65,-15,-7),ks(e,5.48,30.8,-15,-7),e=t.get("bell");const n=17,s=-6;yt(e,7.5,36,8,n,18,s);for(let o of[2,19,31,36,43])yt(e,8.2,.35,8.7,n,o,s,xt.trim),yt(e,8.3,.09,8.8,n,o+.22,s,xt.snow);for(let o=0;o<4;o++){const a=new Ht;a.position.set(n,0,s),a.rotation.y=o*Math.PI/2,e.add(a);for(let l of[-3.5,3.5])yt(a,.65,43,.8,l,21.5,4);be(a,.75,5,0,25,4.02,!1);for(let l of[-2.4,0,2.4])be(a,1.85,5.7,l,36.8,4.12,0,null),yt(a,.35,7,.45,l+1.15,39.5,4.2,xt.trim);yt(a,8,1,1,0,43,4)}const r=new wt({color:12631464,roughness:.65});for(let o=0;o<4;o++){const a=new Ht;a.position.set(n,32.8,s),a.rotation.y=o*Math.PI/2,e.add(a),ce(a,new Gn(1.95,64),r,0,0,4.46),ce(a,new bn(2.03,.12,8,64),xt.trim,0,0,4.49);for(let l=0;l<12;l++){const c=l/12*Math.PI*2,u=yt(a,.075,.23,.045,Math.sin(c)*1.65,Math.cos(c)*1.65,4.51,xt.dark);u.rotation.z=-c}qe(a,new I(0,0,4.55),new I(-.88,.52,4.55),.07,xt.dark),qe(a,new I(0,0,4.56),new I(.54,1.29,4.56),.045,xt.dark),ce(a,new fe(.13,8,8),xt.gold,0,0,4.56)}He(e,1.2,1.5,n,39,s,xt.gold,20,.5),wn(e,8.5,9,14,n,43,s);for(let o of[n-3.8,n+3.8])for(let a of[s-4,s+4])In(e,o,a,.63,44,7);e=t.get("hall"),rn(e,-23,4,10,26,13),wn(e,11,5,8,-23,13,15),be(e,3.8,8,-23,3,17.54),In(e,-27,9,1.5,16,8),In(e,-18,13,2.6,18,11);for(const o of[-1,1])for(let a=-6;a<16;a+=3.4){const l=new Ht;l.position.set(-23+o*3.2,15.1,a),l.rotation.y=o*Math.PI/2,e.add(l),yt(l,.8,1.35,1,0,.6,0),be(l,.5,1.05,0,.1,.52,0,!1),wn(l,1.15,1.3,1,0,1.3,0),Bs(e,.23,1.5,-23+o*5.4,14.2,a,6)}e=t.get("east"),rn(e,25,10,8,20,16),In(e,25,10,4.1,20,24);for(let o of[21,29])for(let a of[3,17])In(e,o,a,.95,22,12);e=t.get("courtyard"),yt(e,32,.8,16,-1,.4,16,xt.stone),yt(e,32,.12,16,-1,.88,16,xt.snow);for(let o of[9,23]){yt(e,33,.5,2,-1,6,o),yt(e,33,.1,2.1,-1,6.3,o,xt.snow);for(let a=-17;a<16;a+=2.4){yt(e,.45,6,1.4,a,3,o);const c=Ho(1.9,2).getPoints(18);for(let u=0;u<c.length-2;u++)c[u].y>.1&&c[u+1].y>.1&&qe(e,new I(a+1.2+c[u].x,3.5+c[u].y,o+.72),new I(a+1.2+c[u+1].x,3.5+c[u+1].y,o+.72),.11);yt(e,.3,1.5,.3,a,7.1,o,xt.trim),Bs(e,.22,1.1,a,7.9,o,6)}}rn(e,10,16,5,13,7);for(const o of[-17,15]){yt(e,2,.35,14,o,6,16,xt.trim),wn(e,2.9,15,1.8,o,6.2,16);for(let a=9;a<=23;a+=2.8)yt(e,.65,6,.65,o,3,a),a<22&&be(e,2.1,3.4,o,1.8,a+1.4,Math.PI/2,null)}e=t.get("gate"),yt(e,10,8,7,0,4,26),be(e,4,6,0,.1,29.53,0,!1),wn(e,10,8,5,0,8,26);for(let o of[-5,5])In(e,o,27,1.6,12,8);Q1(t),nv(t);for(const[o,a]of t)K1(a),Kl[o]&&a.position.set(...Kl[o]),o==="quidditch"&&J1(a),a.userData.info=Br.find(l=>l.id===o),a.name=o,i.add(a);return t}function J1(i){const t={value:0},e=[8137012,2577737,11835190,3166074],[n,s,r]=Ve.quidditch;for(let o=0;o<12;o++){const a=o/12*Math.PI*2,l=18+(o%3===0?2:0),c=new wt({color:e[o%4],roughness:1,side:_e});c.onBeforeCompile=d=>{d.uniforms.flagTime=t,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float flagTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(uv.x*7.-flagTime*2.6+float(`+o+"))*.28*uv.x;transformed.y+=sin(uv.x*5.-flagTime*1.8)*.08*uv.x;")};const u=new Ge(3.2,1.2,14,4);u.translate(1.6,0,0);const h=ce(i,u,c,n+Math.cos(a)*26,s+l+10.2,r+Math.sin(a)*37);h.castShadow=!1,h.userData.originalEmissive=c.emissive.clone(),h.userData.originalIntensity=c.emissiveIntensity}i.userData.update=o=>t.value=o}function Q1(i){let t=i.get("bridge");const{start:e,end:n}=Ve.bridge,s=n[0]-e[0],r=(e[0]+n[0])/2,o=e[2];yt(t,s,1,5,r,.35,o),yt(t,s,.12,5.1,r,.91,o,xt.snow);for(const $ of[-1,1]){yt(t,s,.7,.45,r,1.35,o+$*2.3),yt(t,s,.12,.55,r,1.75,o+$*2.3,xt.snow);for(let k=0;k<=4;k++){const g=e[0]+s*k/4;yt(t,1.4,35,1.4,g,-17.5,o+$*1.8),yt(t,1.8,.45,1.8,g,-6,o+$*1.8,xt.trim)}for(let k=0;k<4;k++){const g=e[0]+s*(k+.5)/4,T=new Dr(g,-5.6,s/8-.4,5,0,Math.PI).getPoints(24);for(let P=1;P<T.length;P++)qe(t,new I(T[P-1].x,T[P-1].y,o+$*1.8),new I(T[P].x,T[P].y,o+$*1.8),.55,xt.stone)}}t=i.get("raven"),In(t,Ve.ravenclaw[0],Ve.ravenclaw[2],4.1,35,18),rn(t,-43,-30,7,14,10),t=i.get("library");for(const[$,k,g,T]of[[-50,-12,-50,16],[-50,16,-40,26],[-40,26,-36,26],[-32,26,-14,18],[20,25,28,33],[44,33,52,25],[52,-25,52,25]]){const P=Math.hypot(g-$,T-k),R=new Ht;R.position.set(($+g)/2,0,(k+T)/2),R.rotation.y=Math.atan2(g-$,T-k),t.add(R),yt(R,1.5,3,P,0,1.5,0),yt(R,1.7,.14,P,0,3.1,0,xt.snow);for(let C=-P/2;C<=P/2;C+=2.6)yt(R,1.5,.9,1.2,0,3.5,C),yt(R,1.6,.1,1.3,0,4,C,xt.snow)}rn(t,21,-22,8,20,14),rn(t,42,-18,9,24,12);const a=new Ht;rn(a,0,0,8,62,15),a.rotation.y=Math.PI/2,a.position.set(-11,0,-19),t.add(a);const l=new Ht;rn(l,0,0,7,25,9),l.rotation.y=Math.PI/2,l.position.set(35,0,-32),t.add(l),rn(t,-38,-8,7,20,10),rn(t,-23,-10,7,16,14),rn(t,19,5,6,16,11),rn(t,42,-4,8,14,12),rn(t,48,23,6,9,9),rn(t,36,28,6,8,6);const c=new Ht;rn(c,0,0,4.8,23,6.5),c.rotation.y=Math.PI/2,c.position.set(-18.5,0,19),t.add(c);for(const[$,k,g,T]of[[-11,-19,62,8],[-38,-8,7,20],[-23,-10,7,16],[19,5,6,16],[42,-4,8,14],[48,23,6,9],[36,28,6,8],[-18.5,19,23,4.8],[21,-22,8,20],[42,-18,9,24],[35,-32,25,7]]){let P=-.5;for(let R=$-g/2;R<=$+g/2;R+=1)for(let C=k-T/2;C<=k+T/2;C+=1)P=Math.min(P,Ci(R,C)-.3);yt(t,g,-P,T,$,P/2,k)}be(t,2.8,4.8,-6.95,.95,19,Math.PI/2,!1),t=i.get("boathouse");const[u,h,d]=Ve.boathouse;yt(t,17,1,19,u,h-.5,d),yt(t,17.2,.12,19.2,u,h+.06,d,xt.snow),yt(t,.8,8,9,u-5,h+4,d+1),yt(t,.8,3.2,4,u-5,h+6.4,d-5.5),yt(t,.8,8,13,u+5,h+4,d-1),yt(t,10,8,.8,u,h+4,d-7.5),wn(t,12,16,7,u,h+8,d-1),be(t,7.8,7.3,u,h+.2,d+5.5,0,null);for(const $ of[-5,5])yt(t,.7,9,.8,u+$,h+4.5,d+5.5),Bs(t,.65,3.2,u+$,h+9,d+5.5,8);be(t,2.2,4.2,u,h+8.2,d+7.05,0,!0);for(const $ of[-6.5,6.5]){yt(t,2,1,14,u+$,h-.1,d+15,xt.wood);for(let k=0;k<7;k++)yt(t,2.1,.08,.15,u+$,h+.45,d+9+k*2,xt.trim);for(let k=0;k<3;k++)He(t,.17,4,u+$,h-1,d+9+k*6,xt.wood,8)}for(const $ of[-6.5,6.5])for(let k=0;k<40;k++){const g=d+8.2+k*.34;yt(t,1.94,.065,.3,u+$,h+.44+Math.sin(k*7)*.008,g,xt.wood);for(const T of[-.72,.72])He(t,.035,.014,u+$+T,h+.48,g,xt.trim,6)}for(let $=0;$<3;$++){const k=ce(t,new bn(.25+$*.06,.025,5,24),xt.wood,u-6.4,h+.55,d+17);k.rotation.x=Math.PI/2}for(const $ of[-1,1])for(let k=0;k<23;k++)ce(t,new fe(1,7,5),xt.snow,u+$*6.05,h+8.06,d-8+k*.7).scale.set(.16+$t()*.13,.07+$t()*.09,.3+$t()*.2);const p=new wt({color:5323561,roughness:.85,side:_e});for(let $=0;$<3;$++){const k=new Ht;k.position.set(u-3+$*3,h-.6,d+12+$%2*4),t.add(k);const g=new fe(1,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2);g.scale(.95,.65,2.4),ce(k,g,p);for(const T of[-1,0,1])yt(k,1.6,.13,.35,0,-.12,T,xt.wood)}const _=Or;for(let $=1;$<_.length;$++){const k=new I(..._[$-1]),g=new I(..._[$]),T=g.x-k.x,P=g.z-k.z,R=Math.ceil((k.y-g.y)/.27),C=Math.atan2(T,P),B=new I(Math.cos(C),0,-Math.sin(C));for(let N=0;N<R;N++){const q=k.clone().lerp(g,(N+.5)/R),nt=yt(t,2.3,1.15,Math.hypot(T,P)/R+.1,q.x,q.y-.55,q.z,xt.stone);nt.rotation.y=C,yt(t,2.3,.06,Math.hypot(T,P)/R+.12,q.x,q.y+.05,q.z,xt.snow).rotation.y=C}for(const N of[-1,1]){const q=k.clone().addScaledVector(B,N*1.2),nt=g.clone().addScaledVector(B,N*1.2);q.y+=.9,nt.y+=.9,qe(t,q,nt,.09);for(let et=0;et<=5;et++){const U=q.clone().lerp(nt,et/5);yt(t,.16,1.1,.16,U.x,U.y-.5,U.z)}}yt(t,3,1.2,3,g.x,g.y-.6,g.z,xt.stone)}t=i.get("quidditch");const[v,f,m]=Ve.quidditch,x=document.createElement("canvas");x.width=x.height=512;const y=x.getContext("2d");y.fillStyle="#526c33",y.fillRect(0,0,512,512);for(let $=0;$<12;$++)y.fillStyle=$%2?"#718748":"#627b3e",y.fillRect(0,$*512/12,512,512/12);for(let $=0;$<45e3;$++)y.fillStyle=$t()>.5?"#e0c87822":"#172d222b",y.fillRect($t()*512,$t()*512,.6+$t()*1.3,1+$t()*3);const M=new ze(x);M.colorSpace=Ae,M.anisotropy=8;const b=new wt({map:M,roughness:1}),A=ce(t,new Gn(1,100),b,v,f+.05,m);A.rotation.x=-Math.PI/2,A.scale.set(18,29,1);function S($,k,g,T,P=.075,R=0,C=Math.PI*2){let B;for(let N=0;N<=100;N++){const q=R+(C-R)*N/100,nt=new I(v+Math.cos(q)*$,g,m+Math.sin(q)*k);B&&qe(t,B,nt,P,T),B=nt}}S(17,28,f+.13,xt.snow),S(5,5,f+.15,xt.snow),qe(t,new I(v-17,f+.15,m),new I(v+17,f+.15,m),.075,xt.snow);for(const $ of[-1,1]){const k=new Dr(0,$*23,7,4,$===1?Math.PI:0,$===1?Math.PI*2:Math.PI).getPoints(36);for(let g=1;g<k.length;g++)qe(t,new I(v+k[g-1].x,f+.15,m+k[g-1].y),new I(v+k[g].x,f+.15,m+k[g].y),.07,xt.snow)}const L=[["#7c2934","#c7a454"],["#275549","#b7c5b6"],["#b49736","#292925"],["#304f7a","#c5d0d8"]],E=L.map(([$,k])=>{const g=document.createElement("canvas");g.width=256,g.height=1024;const T=g.getContext("2d");for(let R=0;R<10;R++)for(let C=0;C<2;C++){const B=C*128,N=R*102.4;T.fillStyle=(R+C)%2?$:k,T.fillRect(B,N,128,103),T.strokeStyle=(R+C)%2?k:$,T.lineWidth=2,T.beginPath(),T.moveTo(B+46,N+27),T.lineTo(B+82,N+27),T.lineTo(B+79,N+61),T.lineTo(B+64,N+78),T.lineTo(B+49,N+61),T.closePath(),T.stroke(),T.beginPath(),T.moveTo(B+64,N+34),T.lineTo(B+64,N+62),T.moveTo(B+54,N+46),T.lineTo(B+74,N+46),T.stroke()}for(let R=0;R<16e3;R++)T.fillStyle=$t()>.5?"#eee2c018":"#17171922",T.fillRect($t()*256,$t()*1024,1,2);const P=new ze(g);return P.colorSpace=Ae,P.anisotropy=8,new wt({map:P,roughness:.98})}),w=L.map(([$])=>new wt({color:$,roughness:.9})),z=new wt({color:5324852,roughness:.95}),F=new wt({color:3156516,roughness:.92});function H($,k,g,T,P){const R=new mn;R.absellipse(0,0,$,k,0,Math.PI*2,!1);const C=new Lr;C.absellipse(0,0,$-g,k-g,0,Math.PI*2,!0),R.holes.push(C);const B=new Js(R,{depth:T,bevelEnabled:!1,curveSegments:90});B.rotateX(-Math.PI/2),ce(t,B,z,v,P,m)}H(27,38,8,.65,f+.1);for(let $=0;$<10;$++)H(19.8+$*.72,30.8+$*.72,.75,.46,f+.6+$*.49);S(27.1,38.1,f+6.2,F,.12),S(19.2,30.2,f+2,F,.1);for(let $=0;$<72;$++){const k=$/72*Math.PI*2,g=v+Math.cos(k)*27,T=m+Math.sin(k)*38;yt(t,.17,6,.17,g,f+3,T,F);const P=yt(t,2.1,3,.08,v+Math.cos(k)*19.1,f+1.55,m+Math.sin(k)*30.1,E[Math.floor($/18)]);P.rotation.y=-k+Math.PI/2}for(let $=0;$<12;$++){const k=$/12*Math.PI*2,g=v+Math.cos(k)*26,T=m+Math.sin(k)*37,P=E[$%4],R=18+($%3===0?2:0);yt(t,3.1,R,3.1,g,f+R/2,T,P);for(const B of[-1.58,1.58])for(const N of[-1.58,1.58])yt(t,.16,R+.2,.16,g+B,f+R/2,T+N,F);for(let B=3;B<R;B+=3)yt(t,3.3,.14,3.3,g,f+B,T,F);yt(t,4.7,.5,4.7,g,f+R,T,F),yt(t,4.9,.12,4.9,g,f+R+.28,T,xt.trim);for(const B of[-1.9,1.9])for(const N of[-1.9,1.9])yt(t,.23,3.1,.23,g+B,f+R+1.8,T+N,F);for(let B=0;B<4;B++){const N=new Ht;N.position.set(g,f+R,T),N.rotation.y=B*Math.PI/2,t.add(N),yt(N,3.8,.65,.18,0,.7,2,F);for(const q of[-1.5,-.75,0,.75,1.5])yt(N,.09,.7,.12,q,1.05,2,xt.trim)}const C=[[-2.8,-2.8],[2.8,-2.8],[2.8,2.8],[-2.8,2.8]];for(let B=0;B<4;B++){const N=C[B],q=C[(B+1)%4],nt=new oe;nt.setAttribute("position",new Yt([g+N[0],f+R+3.2,T+N[1],g,f+R+8,T,g+q[0],f+R+3.2,T+q[1]],3)),nt.computeVertexNormals(),ce(t,nt,B%2?w[$%4]:new wt({color:L[$%4][1],roughness:.9,side:_e}))}qe(t,new I(g,f+R+7,T),new I(g,f+R+11,T),.055,xt.gold)}for(const $ of[-1,1])for(let k=-1;k<=1;k++){const g=v+k*4.5,T=f+[11,15,12.5][k+1],P=m+$*22;qe(t,new I(g,f,P),new I(g,T-1.6,P),.14,xt.gold),ce(t,new bn(1.65,.14,10,40),xt.gold,g,T,P),He(t,.35,.3,g,f+.15,P,xt.gold,12)}const X=[4471097,2440503,3818070,7100472,7430490].map($=>new wt({color:$,roughness:1})),Z=new wt({color:10191728,roughness:1});for(let $=0;$<280;$++){const k=1+Math.floor($t()*8),g=$t()*Math.PI*2;if(Math.abs(Math.sin(g*12))<.16)continue;const T=v+Math.cos(g)*(19.8+k*.72),P=m+Math.sin(g)*(30.8+k*.72),R=f+1.1+k*.49;ce(t,new tn(.19,.65,5),X[$%5],T,R+.28,P),ce(t,new fe(.17,6,5),Z,T,R+.72,P)}for(const $ of[-1,1]){const k=v+$*30;yt(t,5,5,7,k,f+2.5,m),wn(t,6,8,3,k,f+5,m),be(t,2.7,4.2,k,f,m+3.54,0,!1);for(let g=0;g<11;g++)yt(t,2.2,.5,1,k-$*g*.53,f+.25+g*.47,m+5,z)}t=i.get("hagrid");const[G,j,Y]=Ve.hagrid,ot=new wt({color:9079168,map:ri,roughness:1,bumpMap:ri,bumpScale:.22}),dt=He(t,3.8,2.85,G,j+1.425,Y,ot,32);dt.scale.z=.86;for(let $=0;$<8;$++)for(let k=0;k<24;k++){const g=(k+$%2*.5)/24*Math.PI*2,T=yt(t,.86,.31,.19,G+Math.sin(g)*3.77,j+.2+$*.35,Y+Math.cos(g)*3.25,ot);T.rotation.y=g}const vt=document.createElement("canvas");vt.width=vt.height=512;const At=vt.getContext("2d");At.fillStyle="#554c3d",At.fillRect(0,0,512,512);for(let $=0;$<14e3;$++){const k=50+$t()*65;At.strokeStyle=`rgba(${k+15},${k+8},${k},.55)`,At.beginPath();const g=$t()*512,T=$t()*512;At.moveTo(g,T),At.lineTo(g+$t()*2,T+8+$t()*42),At.stroke()}const Ut=new ze(vt);Ut.colorSpace=Ae,Ut.anisotropy=8;const Wt=new wt({map:Ut,bumpMap:Ut,bumpScale:.09,roughness:1});for(let $=0;$<8;$++){const k=4.25-$*.48,g=j+2.8+$*.43,T=He(t,k,.5,G,g+.25,Y,Wt,40,k-.55);T.scale.z=.86;const P=ce(t,new bn(k-.03,.035,4,60),xt.wood,G,g,Y);P.rotation.x=Math.PI/2,P.scale.y=.86}He(t,.16,.48,G,j+6.4,Y,xt.wood,8,.05),yt(t,.95,5.3,1,G-2.45,j+2.65,Y-1.1,ot),yt(t,1.25,.23,1.3,G-2.45,j+5.35,Y-1.1,xt.trim),yt(t,.55,.04,.6,G-2.45,j+5.49,Y-1.1,xt.dark);const qt=new mn;qt.moveTo(-.63,0),qt.lineTo(-.63,1.52),qt.absarc(0,1.52,.63,Math.PI,0,!0),qt.lineTo(.63,0),qt.closePath(),ce(t,new Qn(qt,20),xt.wood,G,j+.18,Y+3.52);for(const $ of[-.81,.81])yt(t,.28,1.75,.38,G+$,j+1.03,Y+3.5,ot);for(let $=0;$<11;$++){const k=$/10*Math.PI,g=yt(t,.25,.32,.4,G+Math.cos(k)*.79,j+1.7+Math.sin(k)*.79,Y+3.5,ot);g.rotation.z=k-Math.PI/2}for(let $=-3;$<=3;$++)yt(t,.018,1.75,.025,G+$*.16,j+1.09,Y+3.55,xt.dark);for(const $ of[.65,1.5])yt(t,.34,.06,.045,G+.35,j+$,Y+3.6,xt.gold),He(t,.035,.1,G+.51,j+$,Y+3.61,xt.gold,6);ce(t,new bn(.1,.022,6,16),xt.gold,G-.35,j+1.1,Y+3.63);for(let $=0;$<3;$++)yt(t,2.15,.18,.65,G,j+.07-$*.13,Y+3.55+$*.5,ot);for(const $ of[-1,1]){const k=G+$*2.2,g=Y+2.77;yt(t,.85,.95,.12,k,j+1.55,g,xt.glass);for(const T of[-.5,.5])yt(t,.13,1.22,.22,k+T,j+1.55,g+.05,xt.wood);for(const T of[-.55,.55])yt(t,1.12,.14,.24,k,j+1.55+T,g+.05,xt.wood);yt(t,.06,1,.15,k,j+1.55,g+.14,xt.wood),yt(t,1,.06,.15,k,j+1.55,g+.14,xt.wood),yt(t,1.3,.15,.42,k,j+.93,g+.05,ot)}wn(t,2.05,1.3,.85,G,j+2.58,Y+3.3);for(let $=0;$<3;$++)for(let k=0;k<4-$;k++){const g=He(t,.12,1.15,G+2.8+k*.22,j+.15+$*.23,Y+3.2,xt.wood,7);g.rotation.z=Math.PI/2}const ut=new wt({color:3419684,roughness:1}),gt=new wt({color:10638117,roughness:.85});yt(t,13,.22,10,G-10,j-.1,Y+2,ut);for(let $=0;$<18;$++){const k=G-15+$t()*10,g=Y-2+$t()*8,T=ce(t,new fe(.55+$t()*.25,9,7),gt,k,j+.4,g);T.scale.y=.78,He(t,.07,.3,k,j+.9,g,xt.wood,5)}for(let $=G-17;$<=G-3;$+=2)for(const k of[Y-3,Y+7])yt(t,.13,1.4,.13,$,j+.7,k,xt.wood);for(const $ of[Y-3,Y+7])yt(t,14,.1,.1,G-10,j+1,$,xt.wood);t=i.get("owlery");const[Rt,Dt,It]=Ve.owlery;In(t,Rt,It,3.5,17,10,Dt);for(let $=0;$<8;$++){const k=$/8*Math.PI*2;be(t,1.2,3,Rt+Math.sin(k)*3.55,Dt+11,It+Math.cos(k)*3.55,k,!1)}}function tv(i){const t=new Ht;t.name="landscape",i.add(t);const e=new Ge(1100,1100,440,440);e.rotateX(-Math.PI/2);const n=e.attributes.position,s=[];for(let b=0;b<n.count;b++){const A=n.getX(b),S=n.getZ(b),L=Ci(A,S);n.setY(b,L),L<-2&&L>Se.level-4&&Math.hypot(A,S)<125&&(n.setX(b,A+Math.sin(L*.8+A*.25)*.8),n.setZ(b,S+Math.sin(L*.7+S*.35)*.8));const E=Ri(A*.12,S*.12);s.push(.61+E*.14,.66+E*.13,.7+E*.12)}e.computeVertexNormals();const r=e.attributes.normal;for(let b=0;b<r.count;b++){const A=r.getY(b),S=n.getY(b),L=n.getX(b),E=n.getZ(b);if((A<.79||S<Se.level+.4||A<.95&&(S+Ri(L*.1,E*.1)*4)%7<1.6)&&(s[b*3]*=.23,s[b*3+1]*=.25,s[b*3+2]*=.27),S<-1.7&&S>Se.level-4&&Math.hypot(L,E)<125){const w=.045+Ri(L*.23,E*.21)*.05+Ri(L*.49+S*.32,E*.39-S*.21)*.025;s[b*3]=w*.86,s[b*3+1]=w,s[b*3+2]=w*1.08}}e.setAttribute("color",new Yt(s,3));const o=new wt({vertexColors:!0,roughness:1});o.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 groundPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
groundPosition=position;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 groundPosition;`).replace("#include <color_fragment>",`#include <color_fragment>
float grain=fract(sin(dot(floor(groundPosition*7.),vec3(127.1,73.2,311.7)))*43758.5453);float fracture=sin(groundPosition.y*1.6+sin(groundPosition.x*.17+groundPosition.z*.24)*4.+sin(groundPosition.z*.47)*2.);diffuseColor.rgb*=.88+grain*.18+fracture*.025;`)},ce(t,e,o);const a=new wt({color:4739930,roughness:1,flatShading:!0});for(let b=0;b<210;b++){const A=-70+$t()*140,S=8+$t()*38,L=Ci(A,S);if(L>-2||L<Se.level-4||Y1(A,S)<5)continue;const E=ce(t,new qr(1,0),a,A,L-1,S);E.scale.set(1.3+$t()*3.5,1.1+$t()*3.2,1.2+$t()*2.5),E.rotation.set($t()*.8,$t()*6,$t()*.7)}const l=[],c=[];for(let b=0;b<4;b++){const A=new tn(1.3-b*.25,2.4-b*.25,8);A.translate(0,1+b*.85,0),l.push(A.toNonIndexed());const S=new tn((1.3-b*.25)*.84,1.65-b*.16,8);S.translate(0,1.45+b*.84,0),c.push(S.toNonIndexed())}const u=2e3,h=new Ne(ls(l),new wt({color:2835264,roughness:1}),u),d=new Ne(ls(c),xt.snow,u),p=new we,_=new tn(1.55,6,14,16),v=_.attributes.position;for(let b=0;b<v.count;b++){const A=v.getY(b),S=Math.atan2(v.getZ(b),v.getX(b)),L=1+.16*Math.sin(A*7.8)+.12*Math.sin(S*7+A*3);v.setXYZ(b,v.getX(b)*L,A+3,v.getZ(b)*L)}_.computeVertexNormals();const f=[];for(let b=0;b<5;b++)for(let A=0;A<5;A++){const S=A/5*Math.PI*2+b*.8,L=.65+b*.98,E=1.4*(1-L/6);f.push(Math.cos(S)*E,L,Math.sin(S)*E,Math.cos(S+.19)*(E+.28),L-.13,Math.sin(S+.19)*(E+.28),Math.cos(S-.19)*(E+.28),L-.13,Math.sin(S-.19)*(E+.28))}const m=new oe;m.setAttribute("position",new Yt(f,3)),m.computeVertexNormals();const x=new Ne(_,new wt({color:2506292,roughness:1}),650),y=new Ne(m,new wt({color:13161685,side:_e,roughness:1}),650);x.castShadow=x.receiveShadow=!0,t.add(x,y);const M=()=>{const b=Math.sqrt(-2*Math.log(1-$t())),A=$t()*Math.PI*2;return[Math.cos(A)*b,Math.sin(A)*b]};for(let b=0;b<u;b++){let A,S,L;do{if(b<650){const[z,F]=M(),H=$t(),[X,Z,G,j]=H<.5?[-96,-76,23,19]:H<.8?[-127,-96,27,24]:[-69,-99,19,28];A=X+z*G+F*7,S=Z+F*j}else if(b<1550){const[z,F]=M();A=-150+z*54+F*17,S=-134+F*51}else{const z=$t()*Math.PI*2,F=110+$t()*185;A=Math.cos(z)*F,S=Math.sin(z)*F}L=Ci(A,S)}while(Math.hypot((A+202)/62,(S-250)/58)<1||L<Se.level+1||Math.hypot((A-102)/40,(S+40)/51)<1||Math.hypot((A+88)/24,(S+33)/18)<1||Math.hypot(A+20,S+91)<10||A>-63&&A<65&&S>-45&&S<42||A>-87&&A<-42&&Math.abs(S+29)<2.7);const E=Math.exp(-((A+96)**2/2200+(S+80)**2/1500)),w=b<650?.7+E*1.4+$t()*(.7+E*.5):.65+$t()*1.45;p.position.set(A,L,S),p.scale.setScalar(w),p.rotation.y=$t()*6.28,p.updateMatrix(),b<650&&(x.setMatrixAt(b,p.matrix),y.setMatrixAt(b,p.matrix),p.scale.setScalar(0),p.updateMatrix()),h.setMatrixAt(b,p.matrix),d.setMatrixAt(b,p.matrix)}h.castShadow=h.receiveShadow=!0,t.add(h,d);for(const b of[[[-45,-27],[-64,-29],[-83,-29]],[[43,-34],[70,-45],[80,-42]],[[18,-34],[2,-57],[-18,-84]]])for(let A=1;A<b.length;A++){const[S,L]=b[A-1],[E,w]=b[A],z=Math.ceil(Math.hypot(E-S,w-L));for(let F=0;F<z;F++){const H=S+(E-S)*(F+.5)/z,X=L+(w-L)*(F+.5)/z,Z=yt(t,2,.12,1.2,H,Ci(H,X)+.1,X,xt.trim);Z.rotation.y=Math.atan2(E-S,w-L)}}return t.userData.lake=j1(t),t}function ev(i){const t=new Ht,e=new wt({color:3810101,roughness:.85}),n=new wt({color:12298385,roughness:.9});qe(t,new I(-1.8,0,0),new I(1.7,.2,0),.06,xt.wood),He(t,.24,.8,-1.8,-.04,0,xt.wood,7,.1).rotation.z=Math.PI/2,ce(t,new fe(.19,10,10),n,.15,1.15,0);const s=ce(t,new tn(.48,1.1,8),e,-.1,.55,0);s.rotation.z=-.3,qe(t,new I(.15,.8,0),new I(.8,.25,0),.065,e);for(let r of[-.17,.17])qe(t,new I(0,.15,r),new I(.55,-.25,r),.09,e),qe(t,new I(.55,-.25,r),new I(.4,-.8,r),.065,xt.dark);return i.add(t),t}function nv(i){const t=i.get("hogsmeade"),e=new wt({color:7433316,roughness:.95,map:ri,bumpMap:zr,bumpScale:.2}),n=new wt({color:8884634,roughness:.95}),s=new wt({color:3694159,roughness:.8});function r(h,d,p,_,v,f){const m=document.createElement("canvas");m.width=512,m.height=128;const x=m.getContext("2d");x.fillStyle="#20312d",x.fillRect(0,0,512,128),x.strokeStyle="#c7b38b",x.lineWidth=5,x.strokeRect(6,6,500,116),x.fillStyle="#f0ddaf",x.font="bold 38px serif",x.textAlign="center",x.fillText(d,256,79);const y=new wt({map:new ze(m),roughness:.8});ce(h,new Ge(p,p/4),y,_,v,f)}function o(h,d,p,_,v,f,m,x,y=xt.wood,M=!1){const b=new Ht;b.position.set(d,-4,p),b.rotation.y=m,h.add(b),yt(b,_,f,v,0,f/2,0,e),yt(b,_+.15,.3,v+.15,0,f*.52,0,xt.wood);const A=_*(.95+Math.sin(d)*.12);wn(b,_+.9,v+1,A,0,f,0);for(const S of[-1,1]){const L=Math.hypot(_/2+.45,A),E=new Qt(new Ge(L,v+.85),xt.snow);E.position.set(S*(_/4+.225),f+A/2+.18,0),E.rotation.set(-Math.PI/2,S*Math.atan2(A,_/2+.45),0),b.add(E)}for(const S of[-_*.32,_*.32]){yt(b,.16,f,.18,S,f/2,v/2+.07,xt.wood);for(const L of[1,f*.62])be(b,1.35,2.3,S,L,v/2+.04,0,!M)}for(const S of[-1,1])for(const L of[-v*.25,v*.25])for(const E of[1,f*.62])be(b,.95,1.8,S*(_/2+.04),E,L,S*Math.PI/2,!M);for(const S of[-_*.25,_*.25])be(b,1.1,2.1,S,f*.62,-v/2-.04,Math.PI,!M);be(b,1.5,2.9,0,.1,v/2+.1,0,!1),yt(b,1.7,.25,.8,0,.1,v/2+.4);for(const S of[-_*.24,_*.24])yt(b,1.5,2,1.3,S,f+A*.25,v/2-.1,e),wn(b,2,1.8,1.7,S,f+A*.25+1,v/2),be(b,.8,1.4,S,f+A*.25-.7,v/2+.62,0,!M);for(const S of[-1,1])yt(b,1,7,1.2,S*_*.33,f+A*.52,S*v*.22),yt(b,1.3,.35,1.5,S*_*.33,f+A*.52+3.45,S*v*.22,xt.trim);if(!M){He(b,1.45,2.8,-_*.28,1.7,v/2+.15,y,12);for(let S=-2;S<=2;S++){const L=S*.42;be(b,.65,2,-_*.28+Math.sin(L)*1.48,.7,v/2+.15+Math.cos(L)*1.48,L,!0)}He(b,1.6,.2,-_*.28,3.2,v/2+.15,xt.snow,12)}if(x&&r(b,x,_*.94,0,f*.5,v/2+.23),M)for(const S of[-_*.32,_*.32])for(const L of[1.8,f*.62+.6])yt(b,1.8,.17,.2,S,L,v/2+.18,xt.wood).rotation.z=.3}const a=[["broomsticks",-213,246,11,12,9,.22,"三把扫帚"],["honeydukes",-186,238,9,10,7,-Math.PI/2,"蜂蜜公爵"],["zonkos",-185,260,8,9,8,-Math.PI/2,"佐科笑话店"],["hogshead",-237,262,9,10,7,.8,"猪头酒吧"],["shack",-238,215,8,10,9,.3,"尖叫棚屋"]];for(const[h,d,p,_,v,f,m,x]of a)o(i.get(h),d,p,_,v,f,m,x,h==="honeydukes"?s:xt.wood,h==="shack");for(let h=0;h<18;h++){const d=h%2?1:-1,p=Math.floor(h/2),_=219+p*7.7,v=-202+Math.sin(_*.045)*5+d*(13+p%3*6);a.some(f=>Math.hypot(f[1]-v,f[2]-_)<13)||o(t,v,_,6+h%3,7+h%4,5.6+h%4,d<0?Math.PI/2:-Math.PI/2,"")}for(let h=0;h<85;h++){const d=208+h*1.02,p=-202+Math.sin(d*.045)*5;yt(t,8,.12,1.2,p,-3.92,d,n);for(const _ of[-1,1])yt(t,.6,.16,1.2,p+_*4.3,-3.88,d,xt.snow)}for(let h=0;h<40;h++){const d=-235+h*1.3;yt(t,1.5,.13,5,d,-3.9,254+Math.sin(h*.08)*3,n)}const l=[[-202,210],[-182,182],[-183,139],[-174,92],[-143,43],[-117,-3],[-84,-27],[-48,-27]],c=[];for(let h=1;h<l.length;h++){const[d,p]=[l[h-1],l[h]],_=Math.hypot(p[0]-d[0],p[1]-d[1]),v=Math.ceil(_),f=(p[1]-d[1])/_*1.75,m=-(p[0]-d[0])/_*1.75;for(let x=0;x<v;x++){const y=[];for(const[M,b]of[[x/v,-1],[x/v,1],[(x+1)/v,-1],[(x+1)/v,1]]){const A=d[0]+(p[0]-d[0])*M+f*b,S=d[1]+(p[1]-d[1])*M+m*b;y.push([A,Ci(A,S)+.18,S])}for(const M of[0,2,1,1,2,3])c.push(...y[M])}}const u=new oe;u.setAttribute("position",new Yt(c,3)),u.setAttribute("uv",new Yt(c.flatMap((h,d)=>d%3===1?[]:[h/3]),2)),u.computeVertexNormals(),ce(t,u,n);for(let h=0;h<12;h++){const d=216+h*6.3,p=-202+Math.sin(d*.045)*5+(h%2?4:-4);He(t,.08,3,p,-2.4,d,xt.gold,8),ce(t,new fe(.22,8,6),xt.glass,p,-.75,d),Bs(t,.36,.4,p,-.45,d,4)}}const Vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iv=new Mc(-1,1,1,-1,0,1);class sv extends oe{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const rv=new sv;class bc{constructor(t){this._mesh=new Qt(rv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ov extends tr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ys.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new bc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iu extends tr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class av extends tr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class af{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ft);this._width=n.width,this._height=n.height,e=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ov(Vo),this.copyPass.material.blending=_i,this.clock=new qp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}iu!==void 0&&(o instanceof iu?n=!0:o instanceof av&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lf extends tr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const lv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cs extends tr{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(r,o,{type:$n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new On(r,o,{type:$n});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new On(r,o,{type:$n});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=lv;this.highPassUniforms=Ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ft(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ys.clone(Vo.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:Ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new bc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}cs.BlurDirectionX=new ft(1,0);cs.BlurDirectionY=new ft(0,1);const Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class cf extends tr{constructor(){super(),this.uniforms=Ys.clone(Uo.uniforms),this.material=new Bp({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new bc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_u?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ic?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ec=[-11.7,-5.6,5.6,11.7],hf=[{x:-15.5,z:12,r:1.15,h:7},{x:15.5,z:12,r:1.15,h:8},{x:-17,z:-8,r:.65,h:7},{x:17,z:-8,r:.65,h:8},{x:-12,z:-36,r:1.5,h:10},{x:12,z:-36,r:1.5,h:11}];function $l(i,t,e="christmas"){return!(e==="christmas"&&hf.some(n=>Math.hypot(i-n.x,t-n.z)<n.r+.3)||Math.abs(i)>16.3||t<-34||t>17.5||t>-30.8&&t<7.8&&Ec.some(n=>Math.abs(i-n)<2.45))}function su(i,t,e,n="christmas"){const s=Math.max(1,Math.ceil(Math.hypot(t,e)/.2));let{x:r,z:o}=i;for(let a=0;a<s;a++)$l(r+t/s,o,n)&&(r+=t/s),$l(r,o+e/s,n)&&(o+=e/s);return{x:r,z:o}}function cv(i,t){const e=new we,n=[],s=new wt({color:2105641,roughness:.94}),r=new wt({roughness:.8}),o=new wt({roughness:.9}),a=new Ne(new Ee(.24,.37,.83,10),s,54),l=new Ne(new Ee(.09,.11,.65,8),s,108),c=new Ne(new fe(.18,12,8),r,54),u=new Ne(new fe(.185,12,8,0,Math.PI*2,0,Math.PI*.58),o,54),h=new Ne(new gc(.085,.42,3,8),s,108),d=new Ne(new Qe(.12,.5,.07),new wt({roughness:.9}),54),p=new Ne(new Ee(.07,.045,.15,8),new wt({color:12163681,metalness:.65,roughness:.35}),54);for(const H of[a,l,c,u,h,d,p])i.add(H),H.castShadow=H.receiveShadow=!0;Ec.forEach((H,X)=>{for(const Z of[-1,1])for(const G of[-26,-23,-15,-12,-4,0])n.push({x:H+Z*1.95,y:.94,z:G,angle:-Z*Math.PI/2,house:X})});for(let H=0;H<6;H++)n.push({x:-10+H*4,y:1.65,z:-42.8,angle:0,house:H%4});function _(H,X,Z,G,j,Y=1,ot=1,dt=1,vt=0){e.position.set(Z,G,j),e.scale.set(Y,ot,dt),e.rotation.set(0,vt,0),e.updateMatrix(),H.setMatrixAt(X,e.matrix)}for(const[H,X]of n.entries()){_(a,H,X.x,X.y+.38,X.z,1,1,1,X.angle);for(const Z of[-1,1])_(l,H*2+(Z===1?1:0),X.x+Math.cos(X.angle)*Z*.15+Math.sin(X.angle)*.17,X.y-.44,X.z-Math.sin(X.angle)*Z*.15+Math.cos(X.angle)*.17);c.setColorAt(H,new zt([14003593,12093282,8410686,12751987][H%4])),u.setColorAt(H,new zt([2629661,5650723,11571547,6767148][H%4])),_(d,H,X.x+Math.sin(X.angle)*.24,X.y+.57,X.z+Math.cos(X.angle)*.24,1,1,1,X.angle),d.setColorAt(H,new zt([3233092,8531501,11571774,3429750][X.house]))}function v(H){for(const[X,Z]of n.entries()){const G=Z.angle+Math.sin(H*.4+X*2)*.15;_(c,X,Z.x,Z.y+1.01,Z.z,1,1.15,1,G),_(u,X,Z.x,Z.y+1.06,Z.z,1,1.12,1,G);for(const j of[-1,1]){const Y=j===1?Math.max(0,Math.sin(H*.6+X*1.3))*.18:0,ot=Z.x+Math.cos(Z.angle)*j*.28+Math.sin(Z.angle)*.13,dt=Z.z-Math.sin(Z.angle)*j*.28+Math.cos(Z.angle)*.13;_(h,X*2+(j===1?1:0),ot,Z.y+.5+Y,dt,1,1,1,Z.angle),j===1&&_(p,X,ot,Z.y+.82+Y,dt)}}for(const X of[c,u,h,p])X.instanceMatrix.needsUpdate=!0}v(0);const f=[],m=new Ht;i.add(m);const x=new wt({color:2443063,roughness:1}),y=new wt({color:10297384,metalness:.3,roughness:.35}),M=new wt({color:13148504,metalness:.55,roughness:.35}),b=new pn({color:16765580,toneMapped:!1});hf.forEach(({x:H,z:X,r:Z,h:G},j)=>{const Y=t(new Ht,"圣诞树","层叠的常青枝叶、红金饰球和暖色灯串装点礼堂。魔法雪花在触及长桌前消散。");f.push(Y);for(let At=0;At<7;At++){const Ut=new Qt(new tn(Z*(1-At*.115),G*.32,16),x);Ut.position.set(H,1+At*G*.105,X),Ut.castShadow=!0,Y.add(Ut)}const ot=new Ne(new fe(.085,8,6),j%2?y:M,55),dt=new Ne(new fe(.035,6,4),b,85);Y.add(ot,dt);for(const[At,Ut]of[[ot,55],[dt,85]])for(let Wt=0;Wt<Ut;Wt++){const qt=Wt/Ut,ut=Wt*2.4,gt=Z*(1-qt)*.88;_(At,Wt,H+Math.cos(ut)*gt,.65+qt*G*.83,X+Math.sin(ut)*gt)}const vt=new Qt(new vc(.22),M);vt.position.set(H,G*.91,X),Y.add(vt)});const A=new Ne(new fe(.33,7,5),x,144);m.add(A);const S=new Ne(new fe(.12,8,6),y,48);m.add(S);for(let H=0;H<144;H++){const X=H<72?-1:1,Z=H%72,G=-39+Z*.78,j=11+Math.sin(Z*.28)*.55;_(A,H,X*16.2,j,G,1,1,1.5),H%3===0&&_(S,H/3,X*15.95,j-.2,G)}const L=new Ne(new tn(.075,.75,6),new wt({color:12968421,transparent:!0,opacity:.62,roughness:.2}),48);m.add(L);for(let H=0;H<48;H++)e.position.set(H<24?-16:16,17.5,-38+H%24*2.2),e.rotation.set(Math.PI,0,0),e.scale.setScalar(.6+H%5*.2),e.updateMatrix(),L.setMatrixAt(H,e.matrix);const E=new Float32Array(1200*3);for(let H=0;H<1200;H++)E[H*3]=Math.sin(H*41)*16,E[H*3+1]=4+H%97/97*25,E[H*3+2]=-42+H%113/113*59;const w=new oe;w.setAttribute("position",new Je(E,3));const z=new si({color:14544639,size:.065,transparent:!0,opacity:.65,depthWrite:!1});z.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("void main() {","varying float snowFade; void main() { snowFade=smoothstep(4.,7.,position.y);"),H.fragmentShader=H.fragmentShader.replace("void main() {","varying float snowFade; void main() {").replace("#include <opaque_fragment>",`diffuseColor.a*=snowFade;
#include <opaque_fragment>`)};const F=new xi(w,z);return m.add(F),{setTheme(H){m.visible=H==="christmas",f.forEach(X=>X.visible=m.visible)},update(H){v(H);for(let X=0;X<1200;X++)E[X*3+1]=4+(X%97/97*25-H*.65%25+25)%25,E[X*3]=Math.sin(X*41)*16+Math.sin(H*.3+X)*.12;w.attributes.position.needsUpdate=!0}}}const Mr=Math.PI*2;let nl=417;function pe(){return nl=nl*1664525+1013904223>>>0,nl/4294967296}function il(i){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d");if(e.fillStyle=i==="wood"?"#39231a":"#514a42",e.fillRect(0,0,1024,1024),i==="wood"){for(let s=0;s<16e3;s++){const r=20+pe()*50;e.strokeStyle=`rgba(${r+30},${r+10},${r},.22)`,e.beginPath();const o=pe()*1024,a=pe()*1024;e.moveTo(o,a),e.bezierCurveTo(o+70,a+4,o+170,a-3,o+280,a),e.stroke()}for(let s=0;s<1024;s+=128)e.fillStyle="#110b0999",e.fillRect(0,s,1024,3)}else{const s=i==="floor"?128:64,r=i==="floor"?256:160;for(let o=0;o<1024;o+=s)for(let a=-r;a<1024;a+=r){const l=pe()*30;e.fillStyle=`rgb(${80+l},${73+l},${63+l})`,e.fillRect(a+o/s%2*r/2+3,o+3,r-6,s-6),e.fillStyle="#b4a38844",e.fillRect(a+o/s%2*r/2+4,o+4,r-8,2)}for(let o=0;o<9e4;o++)e.fillStyle=pe()>.5?"#ddcdb414":"#0506051a",e.fillRect(pe()*1024,pe()*1024,pe()*4,pe()*3)}const n=new ze(t);return n.colorSpace=Ae,n.wrapS=n.wrapT=ei,n.anisotropy=8,n}function ru(i,t){const e=new mn;return e.moveTo(-i/2,0),e.lineTo(-i/2,t*.73),e.quadraticCurveTo(-i*.48,t*.88,0,t),e.quadraticCurveTo(i*.48,t*.88,i/2,t*.73),e.lineTo(i/2,0),e.closePath(),e}function hv(){const i=document.createElement("canvas");i.width=512,i.height=1024;const t=i.getContext("2d");t.fillStyle="#132b48",t.fillRect(0,0,512,1024);const e=["#356076","#29456b","#476a92","#625b6c","#283e55","#658795"];for(let s=-64;s<1100;s+=56)for(let r=-50;r<600;r+=68){const o=r+Math.floor(s/56)%2*34;t.fillStyle=e[Math.floor(pe()*e.length)],t.beginPath(),t.moveTo(o,s),t.lineTo(o+34,s+56),t.lineTo(o,s+112),t.lineTo(o-34,s+56),t.closePath(),t.fill(),t.strokeStyle="#111b22",t.lineWidth=5,t.stroke()}for(let s of[210,500,790]){t.strokeStyle="#b9a672",t.lineWidth=9,t.beginPath(),t.ellipse(256,s,146,170,0,0,Mr),t.stroke(),t.fillStyle="#1d344bdd",t.fill(),t.strokeStyle="#719b9c",t.lineWidth=19,t.beginPath(),t.moveTo(225,s+123),t.bezierCurveTo(400,s+45,75,s-20,270,s-126),t.bezierCurveTo(361,s-79,127,s+25,283,s+85),t.stroke(),t.strokeStyle="#17232b",t.lineWidth=5;for(let r=0;r<Mr;r+=Mr/12)t.beginPath(),t.moveTo(256+Math.cos(r)*100,s+Math.sin(r)*125),t.lineTo(256+Math.cos(r)*145,s+Math.sin(r)*169),t.stroke()}const n=new ze(i);return n.colorSpace=Ae,n}function uv(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);return e.addColorStop(0,"#fff7dc"),e.addColorStop(.13,"#ffcc77b0"),e.addColorStop(.4,"#ffac4225"),e.addColorStop(1,"#ffad4300"),t.fillStyle=e,t.fillRect(0,0,64,64),new ze(i)}function fv(i,t,e){const n=new Wr;n.background=new zt("#101521"),n.fog=new Gr("#171719",.005);const s=new $e(64,innerWidth/innerHeight,.08,160),r=il("stone"),o=il("floor"),a=il("wood"),l={stone:new wt({map:r,bumpMap:r,bumpScale:.16,roughness:.92,color:11183256}),floor:new wt({map:o,bumpMap:o,bumpScale:.08,roughness:.75,color:12169630}),wood:new wt({map:a,bumpMap:a,bumpScale:.07,roughness:.48}),trim:new wt({color:6575432,roughness:.86}),gold:new wt({color:11965519,metalness:.75,roughness:.28}),pewter:new wt({color:9409166,metalness:.8,roughness:.3}),wax:new wt({color:15255184,roughness:.8}),flame:new pn({color:new zt(2.5,1.55,.55),toneMapped:!1}),pumpkinGlow:new pn({color:new zt(1.8,.75,.2),toneMapped:!1}),pumpkin:new wt({color:11290392,roughness:.63}),stem:new wt({color:5326891,roughness:.95}),food:new wt({color:7748384,roughness:.52}),fruit:new wt({color:9516329,roughness:.55}),red:new wt({color:6759715,roughness:.97}),green:new wt({color:2313536,roughness:.97}),blue:new wt({color:2374757,roughness:.97}),yellow:new wt({color:10188594,roughness:.97})},c=new Ht;n.add(c);const u=[],h=[],d=[],p=[];function _(W,st,V,J=0,ht=0,St=0){const pt=new Qt(st,V);return pt.position.set(J,ht,St),pt.castShadow=!0,pt.receiveShadow=!0,W.add(pt),pt}function v(W,st,V,J,ht,St,pt,rt=l.stone){const Mt=new Qe(st,V,J);if(rt.map){const Nt=Mt.attributes.uv,te=Mt.attributes.position,se=Mt.attributes.normal;for(let We=0;We<Nt.count;We++)Nt.setXY(We,(Math.abs(se.getX(We))>.5?te.getZ(We):te.getX(We))/6,(Math.abs(se.getY(We))>.5?te.getZ(We):te.getY(We))/6)}return _(W,Mt,rt,ht,St,pt)}function f(W,st,V,J,ht,St,pt=l.trim,rt=st){return _(W,new Ee(rt,st,V,12),pt,J,ht,St)}function m(W,st,V,J,ht=l.trim){const St=V.clone().sub(st),pt=f(W,J,St.length(),0,0,0,ht);pt.position.copy(st).add(V).multiplyScalar(.5),pt.quaternion.setFromUnitVectors(new I(0,1,0),St.normalize())}function x(W,st,V,J,ht,St,pt=0,rt=.16){const Mt=new Ht;Mt.position.set(J,ht,St),Mt.rotation.y=pt,W.add(Mt);const Nt=ru(st,V).getPoints(24);for(let te=0;te<Nt.length-2;te++)m(Mt,new I(Nt[te].x,Nt[te].y,0),new I(Nt[te+1].x,Nt[te+1].y,0),rt)}function y(W,st,V){return W.userData={title:st,description:V},u.push(W),n.add(W),W}function M(W){W.updateMatrixWorld(!0);const st=new Map;W.traverse(V=>{if(!V.isMesh)return;const J=V.geometry.index?V.geometry.toNonIndexed():V.geometry.clone();J.applyMatrix4(V.matrixWorld),st.has(V.material)||st.set(V.material,[]),st.get(V.material).push(J)}),W.clear();for(const[V,J]of st)_(W,ls(J),V),J.forEach(ht=>ht.dispose())}v(c,38,.5,66,0,-.3,-13,l.floor);for(let W of[-1,1]){v(c,1.2,28,66,W*18.6,14,-13),v(c,.5,3.4,66,W*17.85,1.7,-13,l.wood),v(c,.8,.28,66,W*17.65,3.5,-13,l.wood);for(let st=-40;st<=16;st+=8){v(c,1.4,25,1.5,W*16.9,12.5,st);for(let V of[.5,6,15,24])v(c,2,.55,2,W*16.9,V,st,l.trim);f(c,.28,23,W*16.05,11.5,st),x(c,6.5,13,W*17.75,5,st+4,W*Math.PI/2,.22),v(c,2.2,.7,5,W*16.7,19,st+4,l.wood)}}v(c,38,5,1,0,2.5,-45),v(c,8,29,1,-15,14.5,-45),v(c,8,29,1,15,14.5,-45),v(c,38,7,1,0,31.5,-45),v(c,38,28,1,0,14,20),v(c,6,9,.2,0,4.5,19.45,l.wood),x(c,6,10,0,0,19.25,0,.3);for(let W of[-.8,.8])_(c,new bn(.18,.055,6,18),l.gold,W,3.2,19.1);const b=new mn;b.moveTo(-19,25),b.quadraticCurveTo(-14,34,0,37),b.quadraticCurveTo(14,34,19,25);const A=b.getPoints(48),S=[],L=[];for(const W of A)S.push(W.x,W.y,-46,W.x,W.y,21);for(let W=0;W<A.length-1;W++)L.push(W*2,W*2+1,W*2+2,W*2+1,W*2+3,W*2+2);const E=new oe;E.setAttribute("position",new Yt(S,3)),E.setIndex(L),E.computeVertexNormals();const w=new wt({color:1057079,emissive:1322053,emissiveIntensity:.3,roughness:1,side:_e});_(c,E,w);for(let W=-40;W<=16;W+=8)for(let st=1;st<A.length;st++)m(c,new I(A[st-1].x,A[st-1].y-.1,W),new I(A[st].x,A[st].y-.1,W),.22);const z=[];for(let W=0;W<700;W++)z.push((pe()-.5)*27,32.5+pe()*2,pe()*63-44);const F=new oe;F.setAttribute("position",new Yt(z,3)),n.add(new xi(F,new si({color:11389672,size:.045,transparent:!0,opacity:.7})));const H=y(new Ht,"彩绘高窗","冷蓝、青绿与金色玻璃组成尖拱高窗。细密的铅条和盘绕纹样，让烛火之外的月色有了形状。"),X=new wt({map:hv(),emissiveMap:null,color:10863326,emissive:5998002,emissiveIntensity:.7,roughness:.3,side:_e});X.emissiveMap=X.map;function Z(W,st,V,J,ht,St,pt=0){const rt=new Qn(ru(st,V),20),Mt=rt.attributes.position,Nt=rt.attributes.uv;for(let se=0;se<Nt.count;se++)Nt.setXY(se,Mt.getX(se)/st+.5,Mt.getY(se)/V);const te=_(W,rt,X,J,ht,St);te.rotation.y=pt,x(W,st+.22,V+.2,J,ht,St+.1,pt,.14)}for(let W of[-8.4,-4.2,0,4.2,8.4]){Z(H,3.75,24-Math.abs(W)*.36,W,4.5,-44.35);for(let st of[5,13,21])v(H,4.1,.16,.22,W,st,-44.05,l.trim);for(let st of[-1,1])v(H,.07,16,.12,W+st,12.5,-44.05,l.trim)}for(let W of[-1,1])for(let st=-36;st<18;st+=8)Z(c,3.2,9,W*17.85,8,st,-W*Math.PI/2);M(H);for(let W=0;W<3;W++)v(c,32,.28,8-W*1.1,0,.14+W*.28,-40-W*.55,l.floor);v(c,26,.25,2,0,2.25,-41.5,l.wood);for(let W=-12;W<=12;W+=3)v(c,.2,1.5,1.3,W,1.45,-41.5,l.wood),v(c,1.2,2.4,.24,W,2,-43,l.wood);const G=[l.green,l.red,l.yellow,l.blue];for(let W=0;W<4;W++){const st=W<2?-1:1,V=W%2===0?-27:-11,J=new Ht;J.position.set(st*16,11,V),J.rotation.y=-st*Math.PI/2,v(J,2.15,7.7,.08,0,0,0,G[W]);for(let St of[-1,1])v(J,.055,7.5,.1,St,0,.06,l.gold);const ht=_(J,new Gn(.7,5),l.gold,0,.6,.06);ht.scale.y=1.3,v(J,2.9,.09,.15,0,4.05,0,l.gold),c.add(J)}function j(W,st,V,J){f(W,.15,.04,st,V,J,l.gold),f(W,.025,.25,st,V+.13,J,l.gold),f(W,.1,.22,st,V+.36,J,l.gold,.16),f(W,.135,.008,st,V+.476,J,l.wood)}function Y(W,st,V,J){f(W,.3,.035,st,V,J,l.pewter);const ht=_(W,new bn(.285,.021,5,20),l.gold,st,V+.024,J);ht.rotation.x=Math.PI/2}Ec.forEach((W,st)=>{const V=y(new Ht,["斯莱特林长桌","格兰芬多长桌","赫奇帕奇长桌","拉文克劳长桌"][st],"厚重的深色木桌延伸向礼堂尽头。金属高脚杯、餐盘、果盘与烤肉摆满桌面，两侧长凳留出可穿行的过道。");v(V,2.65,.2,36,W,1.65,-11.5,l.wood);for(let J=-28;J<6;J+=5){for(let ht of[-1,1])v(V,.18,1.55,.22,W+ht*1.05,.77,J,l.wood),v(V,.12,.8,.16,W+ht*1.95,.4,J,l.wood);v(V,2.25,.12,.18,W,.3,J,l.wood)}for(let J of[-1,1])v(V,.57,.15,36,W+J*1.95,.84,-11.5,l.wood);v(V,.85,.025,36.1,W,1.77,-11.5,G[st]),v(V,.85,1.3,.05,W,1.12,6.58,G[st]);for(let J of[-.39,.39])v(V,.03,.035,36,W+J,1.79,-11.5,l.gold),v(V,.03,1.3,.08,W+J,1.12,6.6,l.gold);_(V,new Gn(.24,5),l.gold,W,1.05,6.63);for(let J=-28.5;J<6;J+=2.1){for(let ht of[-1,1])Y(V,W+ht*.9,1.77,J),j(V,W+ht*.62,1.79,J-.55),v(V,.025,.025,.43,W+ht*1.25,1.8,J,l.pewter);if(Math.round(J*10)%3===0)Y(V,W,1.81,J),_(V,new fe(.35,10,8),l.food,W,2.04,J).scale.set(.8,.65,1.3);else for(let ht=0;ht<3;ht++)_(V,new fe(.115,8,6),l.fruit,W+(ht-1)*.18,1.91,J)}M(V)});function ot(W,st,V,J=1){const ht=new Ht,St=new fe(.72,36,24),pt=St.attributes.position;for(let Mt=0;Mt<pt.count;Mt++){const Nt=Math.atan2(pt.getZ(Mt),pt.getX(Mt)),te=1+.085*Math.cos(Nt*10);pt.setXYZ(Mt,pt.getX(Mt)*te,pt.getY(Mt)*.82,pt.getZ(Mt)*te)}St.computeVertexNormals(),_(ht,St,l.pumpkin),f(ht,.1,.26,.02,.66,0,l.stem,.06);for(let Mt of[-1,1]){const Nt=new mn;Nt.moveTo(Mt*.25-.13,.1),Nt.lineTo(Mt*.25,.31),Nt.lineTo(Mt*.25+.13,.09),Nt.closePath(),_(ht,new Qn(Nt),l.pumpkinGlow,0,0,.65)}const rt=new mn;rt.moveTo(-.45,-.14),rt.lineTo(-.28,-.2),rt.lineTo(-.15,-.15),rt.lineTo(0,-.24),rt.lineTo(.15,-.15),rt.lineTo(.28,-.2),rt.lineTo(.45,-.14),rt.lineTo(.28,-.4),rt.lineTo(0,-.48),rt.lineTo(-.28,-.4),rt.closePath(),_(ht,new Qn(rt),l.pumpkinGlow,0,0,.64),y(ht,"悬浮南瓜灯","南瓜灯被悬浮魔法托在半空。雕刻的笑脸透出暖光，灯身缓慢起伏，与漫天烛火一起构成万圣节礼堂的气氛。"),ht.position.set(W,st,V),ht.scale.setScalar(J),d.push({group:ht,y:st,phase:pe()*Mr})}for(let W=0;W<15;W++)ot((pe()-.5)*29,7+pe()*14,pe()*48-37,.6+pe()*1.05);const dt=360,vt=new Ne(new Ee(.055,.072,1,8),l.wax,dt),At=new Ne(new fe(.075,8,8),l.flame,dt),Ut=new we,Wt=y(new Ht,"悬浮烛群","数百支蜡烛悬浮在宴席上方，火焰轻轻摇曳。你可以抬头看向烛群背后的魔法星空。");Wt.add(vt,At);const qt=new Pr({map:uv(),color:16764800,transparent:!0,blending:Ni,depthWrite:!1,opacity:.5});for(let W=0;W<dt;W++){const st=(pe()-.5)*32,V=8+pe()*19,J=pe()*59-42,ht=.55+pe()*.75;if(h.push({x:st,y:V,z:J,h:ht,phase:pe()*Mr}),Ut.position.set(st,V,J),Ut.scale.set(1,ht,1),Ut.updateMatrix(),vt.setMatrixAt(W,Ut.matrix),W%3===0){const St=new jo(qt);St.position.set(st,V+ht*.5+.1,J),St.scale.set(1.5,1.5,1.5),Wt.add(St)}}vt.castShadow=!1;const ut=new Qi(8623286,5255196,.85);n.add(ut);const gt=new ra(9682419,1.4);gt.position.set(0,23,-42),gt.target.position.set(0,0,5),n.add(gt,gt.target);for(let W of[-32,-13,6]){const st=new as(16759668,190,40,1.6);st.position.set(0,9,W),n.add(st),p.push(st)}for(let W of[-1,1])for(let st of[-32,-16,0,15]){const V=new Ht;f(V,.5,.55,W*15.8,4.8,st,l.gold,.72),m(V,new I(W*17,3.5,st),new I(W*15.8,4.5,st),.1,l.gold);for(let ht=0;ht<5;ht++){const St=_(V,new fe(.12,8,8),l.flame,W*15.8+(pe()-.5)*.6,5.25+pe()*.25,st+(pe()-.5)*.5);St.scale.y=3}c.add(V);const J=new as(16753484,100,15,1.5);J.position.set(W*15.5,5.5,st),n.add(J),p.push(J)}for(const W of[-1,1])for(let st=-42;st<19;st+=2)v(c,.12,2.8,.1,W*17.55,1.6,st,l.trim);M(c);const Rt=cv(n,y),Dt=new yc(16769440,700,100,.65,.65,1.4);Dt.position.set(0,24,-43),Dt.target.position.set(0,0,-5),Dt.castShadow=!0,Dt.shadow.mapSize.set(1024,1024),Dt.shadow.bias=-3e-4,n.add(Dt,Dt.target),p.forEach(W=>W.userData.baseIntensity=W.intensity);const It=new oe,$=[];for(let W=0;W<450;W++)$.push((pe()-.5)*34,pe()*23+2,pe()*60-43);It.setAttribute("position",new Yt($,3));const k=new xi(It,new si({color:14465418,size:.025,transparent:!0,opacity:.4}));n.add(k);const g=new af(i);g.addPass(new lf(n,s));const T=new cs(new ft(innerWidth,innerHeight),.32,.45,1.1);g.addPass(T),g.addPass(new cf);let P="christmas",R=!1,C=0,B=.1,N=null,q=new Set,nt=0,et=null,U=-1;const D=()=>document.body.classList.contains("in-passage")||document.querySelector("#house-dialog").open||document.querySelector("#reference-dialog").open,K=new oa,it=new ft;function _t(){s.rotation.order="YXZ",s.rotation.set(B,C,0)}function ct(){U=-1,et&&(et.box.removeFromParent(),et=null),q.clear(),s.position.set(0,2.8,16.8),C=0,B=.105,_t(),document.querySelector("#hall-object-info").hidden=!0}function Vt(){kt(P),R=!0,q.clear(),ct(),U=matchMedia("(prefers-reduced-motion: reduce)").matches?-1:0,Ot()}function Tt(){R=!1,q.clear(),N=null,et&&(et.box.removeFromParent(),et=null)}function Ot(){s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),g.setSize(innerWidth,innerHeight)}t.addEventListener("pointerdown",W=>{!R||D()||(N={x:W.clientX,y:W.clientY,ox:W.clientX,oy:W.clientY,moved:!1},t.setPointerCapture(W.pointerId))}),t.addEventListener("pointermove",W=>{if(!R||!N||D())return;const st=W.clientX-N.x,V=W.clientY-N.y;C-=st*.003,B=An.clamp(B-V*.003,-1.1,1.2),N.x=W.clientX,N.y=W.clientY,N.moved||(N.moved=Math.hypot(W.clientX-N.ox,W.clientY-N.oy)>5),_t()}),t.addEventListener("pointerup",W=>{!R||!N||D()||(N.moved||Bt(W),N=null)}),t.addEventListener("pointercancel",()=>{N=null,q.clear()});function Bt(W){it.set(W.clientX/innerWidth*2-1,-W.clientY/innerHeight*2+1),K.setFromCamera(it,s);const st=K.intersectObjects(u.filter(J=>J.visible),!0)[0];if(!st){document.querySelector("#hall-object-info").hidden=!0,et&&et.box.removeFromParent(),et=null;return}let V=st.object;for(;V.parent!==n;)V=V.parent;if(et&&et.box.removeFromParent(),V!==Wt){const J=new Qu(V,12886638);n.add(J),et={box:J}}else et=null;document.querySelector("#hall-object-title").textContent=V.userData.title,document.querySelector("#hall-object-description").textContent=V.userData.description,document.querySelector("#hall-object-info").hidden=!1}const bt=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];window.addEventListener("keydown",W=>{!R||D()||/INPUT|TEXTAREA/.test(document.activeElement.tagName)||bt.includes(W.code)&&(W.preventDefault(),q.add(W.code))}),window.addEventListener("keyup",W=>q.delete(W.code)),window.addEventListener("blur",()=>{q.clear(),N=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&q.clear()}),document.querySelectorAll("[data-walk]").forEach(W=>{const st=W.dataset.walk;let V=0;W.addEventListener("pointerdown",J=>{J.preventDefault(),V=performance.now(),q.add(st),W.setPointerCapture(J.pointerId)}),W.addEventListener("pointerup",()=>{if(R&&!D()&&performance.now()-V<200){const J=st==="KeyW"?1:st==="KeyS"?-1:0,ht=st==="KeyD"?1:st==="KeyA"?-1:0,St=su(s.position,(-Math.sin(C)*J+Math.cos(C)*ht)*.9,(-Math.cos(C)*J-Math.sin(C)*ht)*.9);s.position.x=St.x,s.position.z=St.z}});for(const J of["pointerup","pointercancel","lostpointercapture"])W.addEventListener(J,()=>q.delete(st));W.addEventListener("keydown",J=>{(J.key===" "||J.key==="Enter")&&(J.preventDefault(),q.add(st))}),W.addEventListener("keyup",()=>q.delete(st)),W.addEventListener("blur",()=>q.delete(st))}),document.querySelector("#hall-reset").onclick=ct,document.querySelector("#hall-exit").onclick=e,document.querySelector("#hall-info-close").onclick=()=>{document.querySelector("#hall-object-info").hidden=!0,et&&et.box.removeFromParent(),et=null},document.querySelector("#hall-look-up").onclick=()=>{B=B>.5?.105:.95,_t()};function Pt(W,st){D()&&q.clear(),U>=0&&(U=Math.min(U+W/.65,1),s.position.z=16.8+1.2*(1-U)**3,U===1&&(U=-1)),st&&(nt+=W,Rt.update(nt)),et&&et.box.update();const V=(q.has("KeyW")||q.has("ArrowUp")?1:0)-(q.has("KeyS")||q.has("ArrowDown")?1:0),J=(q.has("KeyD")||q.has("ArrowRight")?1:0)-(q.has("KeyA")||q.has("ArrowLeft")?1:0),ht=Math.hypot(V,J)||1,St=(-Math.sin(C)*V+Math.cos(C)*J)*W*4.5/ht,pt=(-Math.cos(C)*V-Math.sin(C)*J)*W*4.5/ht;if(!D()){const rt=su(s.position,St,pt,P);s.position.x=rt.x,s.position.z=rt.z}for(let rt=0;rt<dt;rt++){const Mt=h[rt],Nt=Math.sin(nt*.65+Mt.phase)*.055;Ut.position.set(Mt.x,Mt.y+Mt.h*.5+.15+Nt,Mt.z),Ut.scale.set(.72+Math.sin(nt*5+Mt.phase)*.13,2.6+Math.sin(nt*7+Mt.phase)*.45,.72),Ut.updateMatrix(),At.setMatrixAt(rt,Ut.matrix)}At.instanceMatrix.needsUpdate=!0;for(const rt of d)rt.group.position.y=rt.y+Math.sin(nt*.5+rt.phase)*.24,rt.group.rotation.y=Math.sin(nt*.13+rt.phase)*.2;p.forEach((rt,Mt)=>rt.intensity=rt.userData.baseIntensity*(1+.025*Math.sin(nt*4+Mt))),k.rotation.y=Math.sin(nt*.015)*.006}function Zt(W,st){Pt(W,st),i.toneMappingExposure=P==="christmas"?1.02:.96,g.render()}function kt(W){P=W;for(let st=0;st<170&&!$l(s.position.x,s.position.z,P);st++)s.position.x-=Math.sign(s.position.x)*.1;Rt.setTheme(P),d.forEach(st=>st.group.visible=P==="halloween"),et&&(et.box.removeFromParent(),et=null),document.querySelector("#hall-object-info").hidden=!0,Dt.intensity=P==="christmas"?700:0,gt.color.set(P==="christmas"?16770481:9682419),gt.intensity=P==="christmas"?1.8:.7,ut.intensity=P==="christmas"?.65:.45,X.color.set(P==="christmas"?16770749:10863326),X.emissive.set(P==="christmas"?14661497:5998002),X.emissiveIntensity=P==="christmas"?.85:.5,w.color.set(P==="christmas"?5592162:1057079),T.strength=P==="christmas"?.2:.25,document.querySelector(".hall-heading h2 span").textContent={classic:"烛光下的学院宴会",christmas:"圣诞盛宴",halloween:"万圣夜的盛宴"}[P],document.querySelectorAll("[data-hall-theme]").forEach(st=>st.setAttribute("aria-pressed",String(st.dataset.hallTheme===P)))}return document.querySelectorAll("[data-hall-theme]").forEach(W=>W.onclick=()=>kt(W.dataset.hallTheme)),ct(),kt("christmas"),{activate:Vt,deactivate:Tt,render:Zt,resize:Ot,reset:ct,setTheme:kt}}function dv(i){const t=new Ht,e=new Ht,n=new Ht,s=[];t.add(e,n),n.position.y=2.58;const r=i==="snape",o=(S,L=.8,E=0)=>new wt({color:S,roughness:L,metalness:E}),a=o(r?1513763:7567496),l=o(r?2697781:10132397),c=o(r?13021602:13677728),u=o(r?1119516:13947338),h=o(1775385),d=o(12169888,.4,.55),p=new fe(1,16,12);new Qe(1,1,1);function _(S,L,E,w,z=[1,1,1]){const F=new Qt(L,E);return F.position.set(...w),F.scale.set(...z),F.castShadow=F.receiveShadow=!0,S.add(F),F}const v=(S,L,E,w)=>_(S,p,L,E,w);function f(S,L,E,w,z){const F=new I(...E).sub(new I(...L)),H=_(S,new Ee(w,w,F.length(),10),z,L);return H.position.addScaledVector(F,.5),H.quaternion.setFromUnitVectors(new I(0,1,0),F.normalize()),H}function m(S,L,E,w){return _(S,new Yr(new Xr(L.map(z=>new I(...z))),20,E,6,!1),w,[0,0,0])}function x(S){S.updateMatrixWorld(!0);const L=S.matrixWorld.clone().invert(),E=new Map;S.traverse(w=>{if(!w.isMesh)return;const z=w.geometry.clone().applyMatrix4(L.clone().multiply(w.matrixWorld)),F=E.get(w.material)||[];F.push(z),E.set(w.material,F)}),S.clear();for(const[w,z]of E)_(S,ls(z.map(F=>F.index?F.toNonIndexed():F)),w,[0,0,0]),z.forEach(F=>F.dispose())}const y=[[.63,.08],[.64,.2],[.52,.8],[.36,1.35],[.34,1.7],[.49,2.15],[.3,2.35],[.15,2.41]],M=new Fr(y.map(([S,L])=>new ft(S,L)),64),b=M.attributes.position;for(let S=0;S<b.count;S++){const L=Math.atan2(b.getZ(S),b.getX(S)),E=b.getY(S),w=1+Math.sin(L*14+E*.25)*.055+Math.sin(L*23)*.018;b.setXYZ(S,b.getX(S)*w,E,b.getZ(S)*w*.67)}M.computeVertexNormals(),_(e,M,a,[0,0,0]);for(const S of[-1,1]){const L=new Ge(.7,2.2,12,20),E=L.attributes.position;for(let z=0;z<E.count;z++){const F=E.getY(z),H=E.getX(z);E.setXYZ(z,S*(.42+H*(1.15-F*.2)),F+1.22,-.12-Math.abs(H)*.5+.06*Math.sin(H*25+F))}L.computeVertexNormals();const w=l.clone();w.side=_e,_(e,L,w,[0,0,0]),v(e,h,[S*.23,.1,.2],[.19,.1,.32])}_(e,new Ee(.15,.2,.26,16),a,[0,2.36,0]),v(n,c,[0,0,0],[.245,.335,.225]),v(n,c,[0,-.035,.222],[.065,.115,r?.13:.095]);for(const S of[-1,1]){v(n,c,[S*.236,-.035,0],[.053,.094,.055]),v(n,h,[S*.095,.055,.211],[.031,.014,.012]);const L=v(n,u,[S*.09,.104,.208],[.066,.016,.013]);L.rotation.z=S*(r?.2:-.08)}if(m(n,[[-.055,-.148,.197],[0,-.155,.215],[.055,-.148,.197]],.008,h),r){for(const S of[-1,1])for(let L=0;L<7;L++){const E=.65+L*.29;m(n,[[S*.035,.306,-.015],[S*.22,.24,.12-L*.04],[S*.27,-.03,Math.cos(E)*.14],[S*(.26+L*.009),-.49,-.035-L*.025]],.025,u)}for(let S=0;S<13;S++)v(e,h,[0,2.28-S*.103,.235],[.033,.033,.024])}else{for(const S of[-1,1]){const L=_(n,new bn(.072,.008,6,24),d,[S*.09,.028,.233]);L.scale.y=.65,f(n,[S*.16,.03,.23],[S*.23,.015,-.025],.008,d)}f(n,[-.018,.04,.245],[.018,.04,.245],.007,d);{for(const S of[-1,1])for(let L=0;L<6;L++)m(n,[[S*.17,.27,-.04],[S*.265,.02,-.06],[S*.26,-.45,-.13],[S*(.24+L*.01),-.72,-.05-L*.025]],.028,u);for(let S=0;S<13;S++){const L=(S-6)*.028;m(n,[[L,-.13,.175],[L*1.25,-.35,.28],[L*.8+.015*Math.sin(S),-.64,.27],[L*.35,-.95+Math.abs(L)*1.1,.19]],.035,u)}for(const S of[-1,1])m(n,[[0,-.08,.28],[S*.085,-.11,.28],[S*.17,-.18,.2]],.026,u);_(n,new Ee(.22,.27,.18,32),l,[0,.33,-.02]);for(let S=0;S<2;S++)_(n,new bn(.252,.012,6,32),d,[0,.27+S*.1,-.02]).rotation.x=Math.PI/2;for(const S of[-1,1])m(e,[[S*.2,2.22,.24],[S*.25,1.7,.24],[S*.37,.7,.3],[S*.46,.16,.35]],.012,d)}}for(const S of[-1,1]){const L=new Ht;L.position.set(S*.43,2.15,0),e.add(L);const E=r&&S===1,w=E?-.2:-.47,z=E?.08:-.63;f(L,[0,0,0],[S*.13,w,.13],.145,a),f(L,[S*.13,w,.13],[S*.1,z,.48],.16,a),v(L,c,[S*.1,z-.01,.53],[.09,.07,.15]);for(let F=0;F<4;F++)v(L,c,[S*.1+(F-1.5)*.037,z-.02,.64],[.018,.028,.09]);E&&f(L,[S*.1,z-.04,.66],[S*.1,-.36,1.05],.018,d),t.attach(L),s.push(L),x(L)}x(e),x(n);const A=s.map(S=>S.rotation.clone());return{root:t,update(S){n.rotation.y=Math.sin(S*.36+(r?1:0))*.07,n.rotation.x=(r?.075:0)+Math.sin(S*.48)*.014,s.forEach((L,E)=>{L.rotation.copy(A[E]),L.rotation.x=Math.sin(S*(r?.9:.45)+E)*.035,L.rotation.z=Math.sin(S*(r?.9:.3)+E)*.025})}}}const pv=["potions","office"],uf=[-4.4,4.4].flatMap(i=>[1,-3.2].map(t=>({x:i,z:t,w:3.6,d:2.1}))),ff={potions:[{kind:"snape",x:-.95,z:-7.4,rotation:.08}],office:[{kind:"dumbledore",x:-3,z:-4.5,rotation:.25}]},Hn=(i,t,e,n)=>({minX:i-e/2-.3,maxX:i+e/2+.3,minZ:t-n/2-.3,maxZ:t+n/2+.3});function mv(i){const t=ff[i].map(e=>Hn(e.x,e.z,1.4,1.2));return i==="potions"?(t.push(...uf.map(e=>Hn(e.x,e.z,e.w,e.d)),Hn(0,-6.4,5.3,1.7)),t.push(Hn(-8,-2.7,1.25,15),Hn(8,-2.7,1.25,15))):i==="office"&&(t.push(Hn(0,-3.8,4.8,1.8),Hn(0,-5.7,1.2,1),Hn(5,-3.8,1.7,1.7),Hn(0,-8,5,2)),t.push(Hn(-7.8,-2,1.4,13),Hn(7.8,-2,1.4,13))),{bounds:{minX:-8.1,maxX:8.1,minZ:-9,maxZ:8.3},obstacles:t,start:{x:0,y:2.15,z:i==="potions"?5.8:5.2,yaw:0,pitch:.035}}}function gv(i){const t=i==="potions",e=new Wr,n=new Ht,s=[],r=[];e.add(n),e.background=new zt(t?1647400:1515825),e.fog=new pc(1647400,32,80);let o=819;const a=()=>(o=o*1664525+1013904223>>>0,o/4294967296),l=(g,T=.8,P=0)=>new wt({color:g,roughness:T,metalness:P}),c=document.createElement("canvas");c.width=c.height=512;const u=c.getContext("2d");u.fillStyle="#272c2f",u.fillRect(0,0,512,512);for(let g=0;g<512;g+=64)for(let T=-128;T<512;T+=128){const P=70+Math.floor(a()*45);u.fillStyle=`rgb(${P+15},${P+10},${P})`,u.fillRect(T+g/64%2*64+3,g+3,122,58),u.fillStyle="#ffffff15",u.fillRect(T+g/64%2*64+4,g+4,119,2)}for(let g=0;g<22e3;g++)u.fillStyle=a()>.5?"#ffffff10":"#00000018",u.fillRect(a()*512,a()*512,2,2);const h=new ze(c);h.colorSpace=Ae,h.wrapS=h.wrapT=ei,h.anisotropy=8;const d=new wt({map:h,bumpMap:h,bumpScale:.15,roughness:.88,color:t?10002076:14076083}),p=l(9141865),_=l(3483423),v=l(5784882),f=l(11372880,.32,.72),m=l(2436145,.37,.65),x=l(13688032,.95),y=l(4288384,.24,.25),M=new pn({color:new zt(1.55,.79,.3)}),b=document.createElement("canvas");b.width=b.height=256;const A=b.getContext("2d");A.fillStyle="#aa9580",A.fillRect(0,0,256,256);for(let g=0;g<2200;g++){A.strokeStyle=a()>.5?"#dfcab32c":"#24170f2b";const T=a()*256,P=a()*256;A.beginPath(),A.moveTo(P,T),A.bezierCurveTo(P+45,T+a()*3,P+95,T-2,P+180,T),A.stroke()}const S=new ze(b);S.colorSpace=Ae;for(const g of[_,v])g.map=S,g.bumpMap=S,g.bumpScale=.045;const L=new Qe(1,1,1),E=new fe(1,16,12);function w(g,T,P,R=0,C=0,B=0){const N=new Qt(T,P);return N.position.set(R,C,B),N.castShadow=N.receiveShadow=!0,g.add(N),N}function z(g,T,P,R,C,B,N,q=_){let nt=L;if(q===d){nt=new Qe(T,P,R);const U=nt.attributes.position,D=nt.attributes.normal,K=nt.attributes.uv;for(let it=0;it<U.count;it++)K.setXY(it,(Math.abs(D.getX(it))>.5?U.getZ(it):U.getX(it))/4,(Math.abs(D.getY(it))>.5?U.getZ(it):U.getY(it))/4);return w(g,nt,q,C,B,N)}const et=w(g,nt,q,C,B,N);return et.scale.set(T,P,R),et}function F(g,T,P,R,C,B){const N=w(g,E,B,T,P,R);return N.scale.set(...C),N}function H(g,T,P,R,C,B,N=f,q=T){return w(g,new Ee(q,T,P,24),N,R,C,B)}function X(g,T,P,R,C=f){const B=new I(...P).sub(new I(...T)),N=H(g,R,B.length(),...T,C);return N.position.addScaledVector(B,.5),N.quaternion.setFromUnitVectors(new I(0,1,0),B.normalize()),N}function Z(g,T,P,R=p){return w(g,new Yr(new Xr(T.map(C=>new I(...C))),40,P,8,!1),R)}function G(g,T,P,R,C,B=f,N=0){const q=w(g,new bn(T,.035,8,64),B,P,R,C);return q.rotation.x=N,q}function j(g){g.updateWorldMatrix(!0,!0);const T=g.matrixWorld.clone().invert(),P=new Map;g.traverse(R=>{if(!R.isMesh)return;const C=R.geometry.index?R.geometry.toNonIndexed():R.geometry.clone();C.applyMatrix4(T.clone().multiply(R.matrixWorld)),P.has(R.material)||P.set(R.material,[]),P.get(R.material).push(C)}),g.clear();for(const[R,C]of P)w(g,ls(C),R),C.forEach(B=>B.dispose())}function Y(g,T){const P=new Ht;return P.userData={title:g,description:T},e.add(P),s.push(P),P}function ot(g,T,P,R,C,B=25){const N=new as(R,C,B,2);return N.position.set(g,T,P),e.add(N),N}function dt(g,T,P,R){const C=new yc(P,R,45,.95,.7,2);C.position.set(...g),C.target.position.set(...T),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),C.shadow.normalBias=.035,e.add(C,C.target)}function vt(g,T,P,R,C,B=0){const N=new Ht;N.position.set(T,0,P),N.rotation.y=B,g.add(N);for(const q of[-1,1])H(N,.21,C*.68,q*R/2,C*.34,0,p),H(N,.32,.2,q*R/2,.12,0,p),H(N,.29,.15,q*R/2,C*.67,0,p);return Z(N,[[-R/2,C*.66,0],[-R*.39,C*.89,0],[0,C,0],[R*.39,C*.89,0],[R/2,C*.66,0]],.22),N}function At(g,T,P,R,C,B=1.5){const N=document.createElement("canvas");N.width=512,N.height=128;const q=N.getContext("2d");q.fillStyle="#d4c1a0",q.fillRect(0,0,512,128),q.strokeStyle="#614d35",q.lineWidth=5,q.strokeRect(9,9,494,110),q.fillStyle="#382b22",q.font="34px serif",q.textAlign="center",q.fillText(T,256,79);const nt=new ze(N);nt.colorSpace=Ae,w(g,new Ge(B,B/4),new wt({map:nt,roughness:.9}),P,R,C)}function Ut(g,T,P,R,C){z(g,R,.18,C,T,1.3,P,v),z(g,R-.14,.13,C-.14,T,1.42,P,t?p:_);for(const B of[-1,1])for(const N of[-1,1])z(g,.17,1.2,.17,T+B*(R/2-.2),.62,P+N*(C/2-.2)),F(g,T+B*(R/2-.2),.17,P+N*(C/2-.2),[.17,.13,.17],v);z(g,R-.4,.14,.13,T,.34,P)}function Wt(g,T,P,R){H(g,.075,.48,T,P+.24,R,l(14272934)),H(g,.16,.045,T,P,R),F(g,T,P+.55,R,[.045,.12,.045],M)}function qt(g){const T=n,P=g*8;z(T,1,7,15,P,3.5,-2.7);for(let R=0;R<6;R++)z(T,1.4,.12,15,P,R*1.05+.45,-2.7,v);for(let R=-10;R<5;R+=3)z(T,1.45,7,.13,P,3.5,R,v)}function ut(g,T){const P=[4423540,10383424,5859979,7818326].map(q=>l(q,.27,.15)),R=new Fr([[.07,0],[.14,.03],[.145,.26],[.12,.35],[.047,.41],[.047,.6],[.058,.61]].map(q=>new ft(...q)),14),C=new Ee(.058,.056,.055,10),B=new Qe(.19,.12,.012),N=new we;P.forEach((q,nt)=>{const et=T.filter((it,_t)=>_t%4===nt),U=new Ne(R,q,et.length),D=new Ne(C,v,et.length),K=new Ne(B,l(13351572),et.length);et.forEach((it,_t)=>{const ct=it.s||1;N.position.set(it.x,it.y,it.z),N.scale.setScalar(ct),N.rotation.set(0,it.rot||0,0),N.updateMatrix(),U.setMatrixAt(_t,N.matrix),N.position.y+=.62*ct,N.updateMatrix(),D.setMatrixAt(_t,N.matrix),N.position.y=it.y+.2*ct,N.position.x+=Math.sin(it.rot||0)*.14*ct,N.position.z+=Math.cos(it.rot||0)*.14*ct,N.updateMatrix(),K.setMatrixAt(_t,N.matrix)}),U.castShadow=!0,g.add(U,D,K)})}function gt(g,T){const P=[6305840,3821905,6840388,3949917].map(C=>l(C)),R=new we;P.forEach((C,B)=>{const N=T.filter((nt,et)=>et%4===B),q=new Ne(L,C,N.length);N.forEach((nt,et)=>{R.position.set(nt.x,nt.y,nt.z),R.rotation.set(0,nt.rot||0,0),R.scale.set(nt.w||.15,nt.h||.6,.42),R.updateMatrix(),q.setMatrixAt(et,R.matrix)}),q.castShadow=!0,g.add(q)})}function Rt(g,T,P,R=1){const C=new Ht;C.position.set(T,1.5,P),C.scale.setScalar(R),g.add(C);const B=new Fr([[.28,.2],[.48,.24],[.65,.55],[.62,.85],[.46,1.04],[.49,1.1],[.43,1.1],[.41,1.01],[.52,.75],[.53,.5]].map(N=>new ft(...N)),32);w(C,B,m),G(C,.47,0,1.09,0,m,Math.PI/2),H(C,.435,.02,0,1.02,0,l(3766125,.22));for(const N of[-1,1])G(C,.16,N*.61,.8,0,m),X(C,[N*.35,.32,0],[N*.4,0,.1],.045,m);return H(C,.54,.09,0,.06,0,m),F(C,0,.16,0,[.23,.13,.23],M),[T,1.5+1.08*R,P]}function Dt(g){const T=g.length*24,P=new Float32Array(T*3),R=Array.from({length:T},()=>a()),C=new oe;C.setAttribute("position",new Je(P,3));const B=document.createElement("canvas");B.width=B.height=64;const N=B.getContext("2d"),q=N.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"#d5e8dd55"),q.addColorStop(.5,"#d5e8dd22"),q.addColorStop(1,"#d5e8dd00"),N.fillStyle=q,N.fillRect(0,0,64,64);const nt=new xi(C,new si({map:new ze(B),size:.9,transparent:!0,depthWrite:!1,opacity:.45}));e.add(nt),r.push(et=>{for(let U=0;U<T;U++){const D=g[U%g.length],K=(R[U]+et*.115)%1;P[U*3]=D[0]+Math.sin(K*4+R[U]*7)*K*.45,P[U*3+1]=D[1]+K*1.8,P[U*3+2]=D[2]+Math.cos(K*5+R[U]*8)*K*.3}C.attributes.position.needsUpdate=!0})}z(n,18,.35,21,0,-.2,-.5,d);for(let g=-10;g<10;g+=1.25)z(n,17.7,.018,.026,0,.005,g,p);{if(z(n,.65,10,21,-9,5,-.5,d),z(n,.65,10,21,9,5,-.5,d),t)z(n,18,16,.65,0,8,-10.6,d);else{const R=new mn;R.moveTo(-9,0),R.lineTo(9,0),R.lineTo(9,16),R.lineTo(-9,16),R.closePath();const C=new Lr;C.moveTo(-3,2),C.lineTo(-3,8.5),C.quadraticCurveTo(-2.8,10.8,0,12),C.quadraticCurveTo(2.8,10.8,3,8.5),C.lineTo(3,2),C.closePath(),R.holes.push(C);const B=new Js(R,{depth:.65,bevelEnabled:!1,curveSegments:24}),N=B.attributes.uv;for(let nt=0;nt<N.count;nt++)N.setXY(nt,N.getX(nt)/4,N.getY(nt)/4);w(n,B,d,0,0,-10.9);const q=new wt({color:2443110,emissive:1651804,emissiveIntensity:.45,roughness:.35});z(n,6,10,.08,0,7,-10.85,q),vt(n,0,-10.14,6,12.1);for(const nt of[-1.5,0,1.5])X(n,[nt,2,-10.07],[nt,10.5,-10.07],.055,m);for(const nt of[4,6,8])X(n,[-3,nt,-10.07],[3,nt,-10.07],.045,m)}z(n,18,16,.65,0,8,10,d);const g=new Ee(9,9,21,48,1,!0,0,Math.PI);g.rotateZ(Math.PI/2),g.rotateY(Math.PI/2);const T=d.clone();T.side=_e,w(n,g,T,0,6.5,-.5);for(let R=-9;R<=9;R+=4.5)vt(n,0,R,17.5,t?10:13);for(const R of[-1,1]){qt(R);for(let C=-7;C<6;C+=4.5)vt(n,R*8.62,C,3,7.8,Math.PI/2)}const P=new Ht;n.add(P),G(P,2.1,0,6.8,1,f,Math.PI/2),X(P,[0,6.8,1],[0,10.5,1],.055);for(let R=0;R<8;R++){const C=R*Math.PI/4,B=Math.cos(C)*2.1,N=1+Math.sin(C)*2.1;Wt(P,B,6.8,N),X(P,[0,8.6,1],[B,6.8,N],.03)}ot(0,6.2,1,16766624,t?150:180),e.add(new Qi(12438486,3616807,t?.8:1)),dt([0,8,5],[0,1,-5],16769204,t?520:650),dt([-6,7,-7],[0,1,-4],10206682,t?240:350)}if(t){const g=Y("魔药材料架","琥珀瓶、药草罐与手写标签沿地窖石壁排列。请沿中央或两侧通道靠近教授的实验台。"),T=[];for(const C of[-1,1])for(let B=0;B<6;B++)for(let N=0;N<34;N++)T.push({x:C*7.4,y:.53+B*1.05,z:-9.55+N*.42,s:.72+a()*.36,rot:-C*Math.PI/2});ut(g,T);const P=[];for(const C of[...uf,{x:0,z:-6.4,w:5.3,d:1.7}]){const B=Y("坩埚与实验台","黑铁坩埚里缓缓升起蒸汽。瓶罐、量杯和翻开的课堂笔记摆在耐热石台上。");Ut(B,C.x,C.z,C.w,C.d),P.push(Rt(B,C.x===0?-.3:C.x,C.z,C.x===0?.62:.72));for(const N of[-1,1])z(B,.62,.08,.45,C.x+N*1.1,1.56,C.z+.3,v),z(B,.58,.015,.41,C.x+N*1.1,1.61,C.z+.3,x);j(B),ut(B,[-1,1].flatMap(N=>[0,1].map(q=>({x:C.x+N*(.95+q*.33),y:1.52,z:C.z-.3,s:.68+q*.12}))))}Dt(P),At(n,"POTIONS · 魔药学",0,4.7,-10.2,3.6);const R=Y("课堂黑板","今天的练习：观察药液的颜色变化，耐心控制搅拌与火候。");z(R,3.4,2,.12,0,3.55,-10.15,l(2504495)),At(R,"火候 · 顺序 · 耐心",0,3.6,-10.07,2.7),j(R)}else{const g=Y("校长的藏书","旧书沿塔楼两侧的深色书架向上延伸，青铜仪器与书页在暖光中留下细小反光。"),T=[];for(const et of[-1,1])for(let U=0;U<6;U++)for(let D=0;D<62;D++)T.push({x:et*7.43,y:.54+U*1.05+.36,z:-9.7+D*.23,rot:Math.PI/2,w:.14+a()*.07,h:.46+a()*.3});gt(g,T);const P=Y("校长办公桌","雕花木桌上摆着书卷与银器。桌后的高背椅面向来客，背后是缓慢旋转的天文仪器。");Ut(P,0,-3.8,4.8,1.8),z(P,4.5,.95,.15,0,.8,-2.95);for(let et=-1.8;et<=1.8;et+=.6)G(P,.28,et,.9,-2.84,f),X(P,[et,.37,-2.84],[et,1.27,-2.84],.023);z(P,1.1,1.5,.18,0,1.9,-6.05,v),z(P,1.1,.18,1.1,0,1.2,-5.65),vt(P,0,-6.06,1.1,3),Wt(P,-1.9,1.53,-3.8),Wt(P,1.9,1.53,-3.8);for(let et=0;et<4;et++)z(P,.75,.12,.5,.7,1.59+et*.12,-3.8,v);H(P,.19,.23,-.8,1.66,-3.5,m),j(P);const R=Y("天文仪器","多层黄铜轨道环绕深蓝星球，缓缓转动的轨迹映在后方石拱之间。");R.position.set(0,4.8,-8.3),F(R,0,0,0,[1.5,1.5,1.5],y);for(let et=0;et<12;et++){const U=et*Math.PI/6;Z(R,[[Math.sin(U)*1.5,-.15,Math.cos(U)*1.5],[Math.sin(U)*1.1,1.05,Math.cos(U)*1.1],[0,1.51,0]],.013,f)}for(let et=0;et<3;et++){const U=G(R,1.8+et*.22,0,0,0,f);U.rotation.y=et*.7,U.rotation.x=et*.65}j(R),r.push(et=>R.rotation.y=et*.075);for(const et of[-1,1])vt(n,et*2.9,-9.2,1.8,10.2);z(n,5.1,.22,2,0,2,-8.2,_);for(let et=-2.4;et<=2.4;et+=.6)X(n,[et,2.1,-7.2],[et,3,-7.2],.038,m);X(n,[-2.5,3,-7.2],[2.5,3,-7.2],.055,m);const C=Y("福克斯","火红与金色的凤凰栖在黄铜架上，尾羽垂向石地。走近可以看到层叠的翼羽与轻轻转动的头部。");C.position.set(5,0,-3.8),H(C,.58,.12,0,.1,0),H(C,.055,2.1,0,1.17,0),G(C,.55,0,1.9,0),X(C,[-.65,2.25,0],[.65,2.25,0],.06);const B=l(10237993),N=l(13863481),q=new Ht;C.add(q),q.position.y=2.65,F(q,0,0,0,[.28,.48,.24],B),F(q,0,.53,.05,[.19,.22,.19],N);const nt=w(q,new tn(.08,.23,12),f,0,.49,.26);nt.rotation.x=Math.PI/2;for(const et of[-1,1]){F(q,et*.13,.57,.17,[.022,.025,.018],m);for(let U=0;U<8;U++){const D=F(q,et*(.24+U*.018),-.07-U*.05,-.025-U*.025,[.07,.38,.04],U%3?B:N);D.rotation.z=et*.25}for(let U=0;U<4;U++)Z(q,[[et*.05,-.3,-.15],[et*(.1+U*.04),-.75,-.3],[et*(.14+U*.07),-1.5-U*.08,-.18]],.027,U%2?B:N)}for(let et=0;et<4;et++)Z(q,[[0,.68,0],[(et-1.5)*.07,.96,-.12]],.015,N);j(q),r.push(et=>q.rotation.y=Math.sin(et*.4)*.09),ot(3,4,-4,16760186,40,12)}j(n);const It={snape:"西弗勒斯 · 斯内普",dumbledore:"阿不思 · 邓布利多"},$={snape:"黑袍教授守在实验台后，低头留意坩埚的变化，手中搅拌棒缓缓移动。点击「放大查看」观察人物的长发、衣领与细密纽扣。",dumbledore:"银须、半月眼镜与绣边长袍。邓布利多站在办公桌旁，身后的天文仪器徐徐转动，福克斯停在另一侧的栖架上。"};for(const g of ff[i]){const T=dv(g.kind);T.root.position.set(g.x,0,g.z),T.root.rotation.y=g.rotation,T.root.userData={title:It[g.kind],description:$[g.kind]},e.add(T.root),s.push(T.root),r.push(T.update)}const k=mv(i);return{scene:e,objects:s,...k,get start(){return innerWidth<600&&!t?{...k.start,x:-1.4,z:7}:k.start},exposure:t?1.15:1.05,update(g){r.forEach(T=>T(g))}}}const dr=new I;function Dn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;dr.copy(t),dr[n]=0,dr.normalize();const c=.5*o/(o+a),u=1-dr.angleTo(i)/l;return Math.sign(dr[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Tc extends Qe{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,u=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=h.length/6,v=new I,f=.5/o;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/_)){case 0:v.set(1,0,0),p[x+0]=Dn(v,c,"z","y",r,n),p[x+1]=1-Dn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),p[x+0]=1-Dn(v,c,"z","y",r,n),p[x+1]=1-Dn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),p[x+0]=1-Dn(v,c,"x","z",r,t),p[x+1]=Dn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[x+0]=1-Dn(v,c,"x","z",r,t),p[x+1]=1-Dn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[x+0]=1-Dn(v,c,"x","y",r,t),p[x+1]=1-Dn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),p[x+0]=Dn(v,c,"x","y",r,t),p[x+1]=1-Dn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Tc(t.width,t.height,t.depth,t.segments,t.radius)}}const Ke=Math.PI*2;function _v(i){if(pv.includes(i))return gv(i);let t=193+i.length;const e=()=>(t=t*1664525+1013904223>>>0,t/4294967296),n=new Wr,s=[],r=[],o=[],a=new Ht;n.add(a);const l=i==="ravenclaw",c=l?{minX:-12,maxX:12,minZ:-12,maxZ:12,radius:11.8}:i==="hufflepuff"?{minX:-12,maxX:12,minZ:-10.5,maxZ:10.5}:{minX:-10,maxX:10,minZ:-13.3,maxZ:11.2},u={x:0,y:2.15,z:l?8.5:9.2,yaw:0,pitch:.065};function h(k,g,T){const P=document.createElement("canvas");P.width=P.height=512;const R=P.getContext("2d");if(R.fillStyle=g,R.fillRect(0,0,512,512),k==="wood"){for(let B=0;B<9e3;B++){R.strokeStyle=e()>.5?T+"55":"#00000022";const N=e()*512,q=e()*512;R.beginPath(),R.moveTo(N,q),R.bezierCurveTo(N+40,q+3,N+95,q-2,N+200,q),R.stroke()}for(let B=0;B<512;B+=64)R.fillStyle="#10090588",R.fillRect(0,B,512,2)}else if(k==="cloth"){R.strokeStyle=T+"35";for(let B=0;B<512;B+=3)R.beginPath(),R.moveTo(0,B),R.lineTo(512,B),R.moveTo(B,0),R.lineTo(B,512),R.stroke()}else{R.fillStyle=T;for(let B=0;B<512;B+=48)for(let N=-96;N<512;N+=96)R.globalAlpha=.25+e()*.5,R.fillRect(N+B/48%2*48+2,B+2,92,44);R.globalAlpha=1;for(let B=0;B<33e3;B++)R.fillStyle=e()>.5?"#e0d3b415":"#01050422",R.fillRect(e()*512,e()*512,e()*3,e()*2)}const C=new ze(P);return C.colorSpace=Ae,C.wrapS=C.wrapT=ei,C.anisotropy=8,C}const d=h("stone",i==="slytherin"?"#253938":"#695b48",i==="slytherin"?"#45605a":"#9b8d73"),p=h("wood",i==="hufflepuff"?"#765032":"#35231c","#ad8150"),_={gryffindor:9120037,slytherin:1457457,hufflepuff:12950072,ravenclaw:3233412},v=h("cloth","#"+_[i].toString(16).padStart(6,"0"),"#deb980"),f={stone:new wt({map:d,bumpMap:d,bumpScale:.1,roughness:.9}),wood:new wt({map:p,bumpMap:p,bumpScale:.045,roughness:.74}),trim:new wt({color:i==="hufflepuff"?10317897:i==="ravenclaw"?8811350:5326649,roughness:.7}),cloth:new Wa({map:v,roughness:.8,sheen:1,sheenColor:_[i],sheenRoughness:.65}),pillow:new Wa({color:12162389,roughness:.95,sheen:.7,sheenColor:14467990}),gold:new wt({color:i==="ravenclaw"?10517323:11638105,metalness:.75,roughness:.32}),silver:new wt({color:10135973,metalness:.8,roughness:.24}),dark:new wt({color:1052171,roughness:.9}),ivory:new wt({color:14207920,roughness:.85}),leaf:new wt({color:4158513,side:_e,roughness:.8}),leafLight:new wt({color:7967810,side:_e,roughness:.8}),pot:new wt({color:7952181,roughness:.8}),fire:new pn({color:new zt(1.7,.68,.13),toneMapped:!0})},m=[5973541,2571832,10451271,2833753,6046517,5588056].map(k=>new wt({color:k,roughness:.8}));function x(k,g,T,P=0,R=0,C=0){const B=new Qt(g,T);return B.position.set(P,R,C),B.castShadow=T!==f.fire&&!T.transparent,B.receiveShadow=!0,k.add(B),B}function y(k,g,T,P,R,C,B,N=f.wood,q=0){const nt=q?new Tc(g,T,P,2,Math.min(q,g/3,T/3,P/3)):new Qe(g,T,P);if(!q&&N.map){const et=nt.attributes.uv,U=nt.attributes.position,D=nt.attributes.normal;for(let K=0;K<et.count;K++)et.setXY(K,(Math.abs(D.getX(K))>.5?U.getZ(K):U.getX(K))/4,(Math.abs(D.getY(K))>.5?U.getZ(K):U.getY(K))/4)}return x(k,nt,N,R,C,B)}function M(k,g,T,P,R,C,B=f.wood,N=g){return x(k,new Ee(N,g,T,24),B,P,R,C)}function b(k,g,T,P,R,C,B=[1,1,1]){const N=x(k,new fe(g,16,12),C,T,P,R);return N.scale.set(...B),N}function A(k,g,T,P=.08,R=f.trim){const C=T.clone().sub(g),B=M(k,P,C.length(),0,0,0,R);return B.position.copy(g).add(T).multiplyScalar(.5),B.quaternion.setFromUnitVectors(new I(0,1,0),C.normalize()),B}function S(k,g,T=.1,P=f.trim){return x(k,new Yr(new Xr(g.map(R=>new I(...R))),36,T,7,!1),P)}function L(k,g,T,P,R,C=f.gold,B=0){const N=x(k,new bn(g,.055,8,72),C,T,P,R);return N.rotation.x=B,N}function E(k,g,T,P,R,C,B=0,N=.16){const q=new Ht;return q.position.set(P,R,C),q.rotation.y=B,k.add(q),S(q,[[-g/2,0,0],[-g/2,T*.67,0],[-g*.4,T*.83,0],[0,T,0],[g*.4,T*.83,0],[g/2,T*.67,0],[g/2,0,0]],N),q}function w(k,g,T=new Ht){return T.userData={title:k,description:g},s.push(T),n.add(T),T}function z(k,g,T,P,R=0){const C=Math.abs(Math.cos(R)),B=Math.abs(Math.sin(R)),N=(T*C+P*B)/2+.28,q=(T*B+P*C)/2+.28;r.push({minX:k-N,maxX:k+N,minZ:g-q,maxZ:g+q})}function F(k){k.updateWorldMatrix(!0,!0);const g=k.matrixWorld.clone().invert(),T=new Map;k.traverse(P=>{if(!P.isMesh)return;const R=P.geometry.index?P.geometry.toNonIndexed():P.geometry.clone();R.applyMatrix4(g.clone().multiply(P.matrixWorld)),T.has(P.material)||T.set(P.material,[]),T.get(P.material).push(R)}),k.clear();for(const[P,R]of T)x(k,ls(R),P),R.forEach(C=>C.dispose())}function H(k,g,T,P,R=24,C=16){const B=new as(P,R,C,2);return B.position.set(k,g,T),n.add(B),B}function X(k,g,T,P,R=.9){const C=new yc(T,P,60,R,.65,2);return C.position.set(...k),C.target.position.set(...g),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),C.shadow.bias=-4e-4,C.shadow.normalBias=.035,C.shadow.radius=3,C.shadow.camera.near=.3,n.add(C,C.target),C}function Z(k,g,T,P,R=f.ivory){M(k,.28,.09,g,T,P,f.gold),M(k,.035,.8,g,T+.4,P,f.gold),M(k,.36,.44,g,T+.98,P,R,.2),b(k,.09,g,T+1.05,P,f.fire),k.updateWorldMatrix(!0,!1);const C=k.localToWorld(new I(g,T+.95,P));H(C.x,C.y,C.z,16763018,8,7)}function G(k,g,T,P=2){M(a,.055,2.4,k,g+1.2,T,f.gold),L(a,P,k,g,T,f.gold,Math.PI/2);for(let R=0;R<Ke;R+=Ke/10){const C=k+Math.sin(R)*P,B=T+Math.cos(R)*P;M(a,.045,.55,C,g+.27,B,f.ivory),b(a,.065,C,g+.62,B,f.fire,[1,2.7,1]),A(a,new I(k,g+1.1,T),new I(C,g,B),.035,f.gold)}H(k,g-.3,T,16765850,i==="gryffindor"?90:i==="hufflepuff"?55:i==="slytherin"?45:22,26)}function j(k,g,T=5,P=8,R=0){const C=w("藏书架","旧书沿木架层层排列。厚薄不同的书脊、烫金纹线与深色木纹，都可以走近观察。");C.position.set(k,0,g),C.rotation.y=R,y(C,T,P,.45,0,P/2,-.4);for(const B of[-T/2,T/2])y(C,.18,P+.3,.95,B,P/2,0);for(let B=.3;B<P;B+=1.15){y(C,T,.14,1,0,B,0);for(let N=-T/2+.3;N<T/2-.2;){const q=.12+e()*.16,nt=.62+e()*.34,et=m[Math.floor(e()*m.length)];y(C,q,nt,.48,N,B+.08+nt/2,0,et);for(const U of[.13,nt-.13])y(C,q*.9,.026,.02,N,B+.08+U,.25,f.gold);N+=q+.03}}z(k,g,T+.3,1,R),F(C)}function Y(k,g,T=4.3,P=0){const R=w(i==="gryffindor"?"猩红绒面沙发":i==="slytherin"?"墨绿皮革沙发":i==="hufflepuff"?"蜂蜜黄软椅":"蓝色阅读沙发","扶手、独立软垫与靠背组成完整的家具结构。绕过沙发，就能走到一旁的茶桌和窗边。");R.position.set(k,0,g),R.rotation.y=P,y(R,T,.45,1.65,0,.55,0,f.cloth,.18),y(R,T,1.5,.4,0,1.25,-.72,f.cloth,.19);for(const B of[-1,1]){y(R,.5,.9,1.9,B*T/2,1.06,0,f.cloth,.24),b(R,.26,B*T/2,1.35,.75,f.cloth);for(const N of[-.6,.6])M(R,.08,.3,B*(T/2-.3),.15,N)}const C=Math.max(1,Math.round(T/1.35));for(let B=0;B<C;B++){const N=-T/2+.3+(B+.5)*(T-.6)/C;y(R,(T-.65)/C,.26,1.3,N,.87,.1,f.cloth,.12);const q=y(R,.65,.63,.17,N,1.3,-.43,B%2?f.cloth:f.pillow,.13);q.rotation.z=(B%2?-1:1)*.16}for(let B=-T/2+.5;B<T/2-.2;B+=.55)for(const N of[1.28,1.72])b(R,.04,B,N,-.49,f.gold);z(k,g,T+.5,2,P),F(R)}function ot(k,g,T=3.3,P=1.9){const R=w("茶桌与旧书","厚木茶桌上摊着书本与茶具。书页、封面和杯柄分别建模，构成一处安静的阅读角落。");y(R,T,.2,P,k,1,g,f.wood,.06);for(const C of[-1,1])for(const B of[-1,1])y(R,.14,.9,.14,k+C*(T/2-.2),.45,g+B*(P/2-.2));for(let C=0;C<3;C++)y(R,.7,.08,.9,k-.65,1.15+C*.11,g,m[C]),y(R,.65,.065,.85,k-.65,1.15+C*.11,g,f.ivory);M(R,.16,.24,k+.7,1.24,g,f.ivory),L(R,.09,k+.89,1.25,g,f.gold),M(R,.23,.025,k+.7,1.12,g,f.gold),z(k,g,T,P),F(R)}function dt(k,g,T,P,R,C=0){const B=document.createElement("canvas");B.width=512,B.height=768;const N=B.getContext("2d");N.fillStyle="#"+_[i].toString(16).padStart(6,"0"),N.fillRect(0,0,512,768),N.strokeStyle="#c3a15d",N.lineWidth=8,N.strokeRect(25,25,462,718),N.lineWidth=2,N.strokeRect(43,43,426,682);for(let U=0;U<80;U++){const D=e()*460+26,K=e()*710+30;N.strokeStyle="#cfad673a",N.beginPath(),N.ellipse(D,K,12,24,e()*3,0,Ke),N.stroke()}N.strokeStyle="#d6b86f",N.fillStyle="#15171888",N.lineWidth=10,N.beginPath(),N.moveTo(120,220),N.lineTo(392,220),N.lineTo(368,420),N.quadraticCurveTo(320,520,256,565),N.quadraticCurveTo(170,510,144,420),N.closePath(),N.fill(),N.stroke(),N.fillStyle="#dbbc74",N.font="bold 148px Georgia",N.textAlign="center",N.fillText(i[0].toUpperCase(),256,420);const q=new ze(B);q.colorSpace=Ae;const nt=x(a,new Ge(P,R,8,16),new wt({map:q,roughness:1,side:_e}),k,g,T);nt.rotation.y=C;const et=nt.geometry.attributes.position;for(let U=0;U<et.count;U++)et.setZ(U,Math.sin(et.getX(U)*5)*.045)}function vt(k,g,T,P,R=!1){const C=new Ht;n.add(C);const B=x(C,R?new Gn(T/2,72):new Ge(T,P),f.cloth,k,.015,g);if(B.rotation.x=-Math.PI/2,R){L(C,T/2-.2,k,.024,g,f.gold,Math.PI/2),L(C,T/2-.5,k,.024,g,f.gold,Math.PI/2);for(let N=0;N<Ke;N+=Ke/16){const q=x(C,new Gn(.15,4),f.gold,k+Math.sin(N)*T*.31,.026,g+Math.cos(N)*T*.31);q.rotation.x=-Math.PI/2}}else{for(const N of[-1,1])y(C,.06,.025,P-.3,k+N*(T/2-.15),.032,g,f.gold),y(C,T-.3,.025,.06,k,.032,g+N*(P/2-.15),f.gold);for(let N=-P/2+.7;N<P/2-.5;N+=.65)for(const q of[-1,1]){const nt=x(C,new Gn(.15,4),f.gold,k+q*(T/2-.45),.038,g+N);nt.rotation.x=-Math.PI/2}}}function At(k,g,T=5.7,P=0){const R=w("壁炉","火焰在石砌炉膛里轻轻跃动。靠近炉边可以看到木柴、炉架与厚重的石制壁炉台。");R.position.set(k,0,g),R.rotation.y=P,y(R,T,.3,1.8,0,.15,.15,f.stone);for(const nt of[-1,1])y(R,.7,4,1.1,nt*(T/2-.35),2,0,f.stone);y(R,T,.8,1,0,4,0,f.stone),y(R,T+.6,.32,1.5,0,4.55,.1,f.trim),y(R,T-1.4,3.5,.08,0,1.8,-.51,f.dark),E(R,T-1.2,3.3,0,.35,.58,0,.12);for(const nt of[-1,1])A(R,new I(nt*1.2,.43,-.1),new I(-nt*1.1,.55,.7),.17,f.wood);for(let nt=-1.3;nt<=1.3;nt+=.32)A(R,new I(nt,.25,1),new I(nt,1.1,1),.035,f.dark);const C=new Ht;R.add(C);const B=[];for(let nt=0;nt<20;nt++){const et=(e()-.5)*2.4,U=.6+e()*1.1,D=b(C,.16,et,.7+U*.25,.2+e()*.5,f.fire,[1,U*3,1]);B.push({flame:D,h:U,x:et,phase:e()*Ke})}const N=new I(0,1.5,1.3).applyAxisAngle(new I(0,1,0),P).add(new I(k,0,g)),q=H(N.x,N.y,N.z,16756578,130,24);q.castShadow=!0,q.shadow.mapSize.set(512,512),q.shadow.bias=-.002,q.shadow.normalBias=.045,q.shadow.radius=3,o.push(nt=>{B.forEach(et=>{et.flame.scale.y=et.h*(2.6+Math.sin(nt*6+et.phase)*.6),et.flame.position.x=et.x+Math.sin(nt*2.1+et.phase)*.045}),q.intensity=130+Math.sin(nt*5)*5}),z(k,g,T+.3,2,P)}function Ut(k,g,T=1,P=0,R=!1){const C=w("盆栽与绿叶","陶盆里的植物由茎秆与独立叶片组成，叶丛随微风轻摆。可以绕到近处观察。");if(C.position.set(k,P,g),a.add(C),M(C,.42*T,.62*T,0,.31*T,0,f.pot,.55*T),M(C,.48*T,.03,0,.63*T,0,f.dark),R)for(let N=0;N<Ke;N+=Ke/3)A(C,new I(Math.sin(N)*T*.46,.6*T,Math.cos(N)*T*.46),new I(0,2.7*T,0),.018,f.gold);const B=new Ht;C.add(B);for(let N=0;N<18;N++){const q=e()*Ke,nt=(.25+e()*.6)*T,et=(.6+e())*T;A(B,new I(0,.5*T,0),new I(Math.sin(q)*nt,et,Math.cos(q)*nt),.015*T,f.leaf),b(B,.27*T,Math.sin(q)*nt,et,Math.cos(q)*nt,N%3?f.leaf:f.leafLight,[.55,1.7,.13]).rotation.set(.3,q,Math.sin(q)*.65)}!R&&P===0&&z(k,g,T*.9,T*.9),a.remove(C),n.add(C),F(B),o.push(N=>{B.rotation.z=Math.sin(N*.7+k)*.025,B.rotation.x=Math.sin(N*.5+g)*.025})}function Wt(k,g,T=8){const P=[];for(let R=0;R<=T;R+=.4)P.push([k+Math.sin(R*1.6)*.35,R,g+Math.cos(R*1.6)*.25]);S(a,P,.038,f.leaf);for(let R=0;R<50;R++){const C=e()*T,B=e()*Ke;b(a,.19,k+Math.sin(C*1.6)*.35+Math.sin(B)*.35,C,g+Math.cos(C*1.6)*.25+Math.cos(B)*.3,R%3?f.leaf:f.leafLight,[.6,1.4,.14]).rotation.set(.6,B,e())}}function qt(k,g,T=0){const P=w("窗边书桌","望向窗外的阅读位置。桌上摆着展开的书、笔和黄铜台灯，桌旁可以绕行。");P.position.set(k,0,g),P.rotation.y=T,y(P,2.9,.16,1.5,0,1.5,0);for(const R of[-1,1])for(const C of[-1,1])y(P,.1,1.4,.1,R*1.28,.7,C*.55);for(const R of[-1,1]){const C=y(P,.55,.05,.7,R*.27,1.62,.12,f.ivory);C.rotation.z=R*.07}Z(P,.9,1.58,-.35),y(P,.95,.14,.9,0,.75,1.2),y(P,.95,1.35,.12,0,1.28,1.6);for(const R of[-1,1])for(const C of[-1,1])y(P,.08,.72,.08,R*.39,.36,1.2+C*.36);z(k,g+Math.cos(T)*.45,3.1,2.8,T),F(P)}function ut(k,g,T,P,R,C=0,B=!0){const N=E(k,P,R,g,1.1,T,C,.2);y(N,P+.4,.25,.5,0,0,0,f.trim);for(const q of[-1,1])y(N,.08,R*.73,.13,q*P*.23,R*.365,.05,f.trim);if(S(N,[[-P*.46,R*.72,0],[-P*.2,R*.85,0],[0,R*.69,0],[P*.2,R*.85,0],[P*.46,R*.72,0]],.05),B)for(let q=.3;q<R*.73;q+=.7)for(let nt=-P/2+.12;nt<P/2-.3;nt+=.5)A(N,new I(nt,q,.03),new I(Math.min(nt+.5,P/2),q+.7,.03),.016,f.trim),A(N,new I(nt,q+.7,.03),new I(Math.min(nt+.5,P/2),q,.03),.016,f.trim);return N}function gt(k=!1){const g=new Ht;n.add(g);const T=new Oe({side:an,uniforms:{time:{value:0},day:{value:k?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float time;uniform float day;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 v=normalize(p);vec3 c=mix(vec3(.025,.045,.10),mix(vec3(.22,.43,.65),vec3(.08,.25,.50),max(v.y,0.)),day);float cloud=smoothstep(.48,.72,n(v.xz*5.+time*.009)+.22*n(v.xz*12.));c=mix(c,mix(vec3(.1,.15,.25),vec3(.76,.83,.91),day),cloud*.55);gl_FragColor=vec4(c,1.);}"});if(x(g,new fe(95,32,16),T),o.push(P=>{T.uniforms.time.value=P}),k)for(let P=0;P<16;P++){const R=P/16*Ke,C=x(g,new tn(13+e()*9,28+e()*22,7),new wt({color:9350080,roughness:1}),Math.sin(R)*70,-12,Math.cos(R)*70);C.rotation.y=e()*Ke}else{const P=[];for(let C=0;C<600;C++){const B=e()*Ke,N=e();P.push(Math.cos(B)*80*Math.sqrt(1-N*N),N*80,Math.sin(B)*80*Math.sqrt(1-N*N))}const R=new oe;R.setAttribute("position",new Yt(P,3)),g.add(new xi(R,new si({color:12703215,size:.09})))}}function Rt(k,g,T,P=!1){y(a,k,.35,g,0,-.2,-1,i==="slytherin"?f.stone:f.wood);for(const R of[-1,1])y(a,.6,T,g,R*k/2,T/2,-1,f.stone),y(a,.35,2.4,g,R*(k/2-.36),1.2,-1),y(a,.5,.2,g,R*(k/2-.5),2.5,-1);y(a,k,T,.5,0,T/2,g/2-1,f.stone),P||y(a,k,T,.5,0,T/2,-g/2-1,f.stone)}if(i==="gryffindor"){n.background=new zt("#17131a"),n.add(new Qi(10267328,3745308,.52)),Rt(22,26,11);for(let P=-13;P<=12;P+=4.2)S(a,[[-11,10.7,P],[-5.5,14,P],[0,15,P],[5.5,14,P],[11,10.7,P]],.23,f.wood),y(a,22,.26,.26,0,10.8,P);for(const P of[-1,1]){const R=y(a,12.2,.25,26,P*5.4,12.9,-1,f.wood);R.rotation.z=-P*.33}const k=new mn;k.moveTo(-11,10.8),k.lineTo(0,15),k.lineTo(11,10.8),k.closePath(),x(a,new Qn(k),f.wood,0,0,-13.9),At(5.6,-12.5,6.6),dt(5.6,8.1,-12.1,4.8,5.8),j(-5.2,-12.5,7.8,10),j(10.1,-4.4,5.5,8.8,-Math.PI/2);const g=w("塔楼夜窗","格兰芬多休息室位于塔楼。高窗外的星光与远处灯火，为炉火旁的猩红色空间留下一点冷蓝。");for(const P of[-7,-1,5]){const R=ut(g,-10.55,P,3.8,7.5,Math.PI/2);x(R,new Ge(3.6,6.8),new pn({color:1057595}),0,3.45,-.1);for(let C=0;C<16;C++)b(R,.017,(e()-.5)*3.3,e()*6.1+.3,-.07,f.ivory)}F(g),vt(1,-2.8,13,12),Y(-2.8,-6.3,5.4),Y(5.2,-.7,4.5,-Math.PI/2),Y(-5.1,.3,4.5,Math.PI/2),ot(.3,-2.4,3.8,2.5),qt(-5.7,6,-Math.PI/2);const T=w("尖顶旧帽","茶桌上的尖顶旧帽由帽檐和弯曲帽身组成，是这处阅读角落里的一件魔法小摆设。");M(T,.5,.06,.45,1.19,-2.5,f.dark),S(T,[[.45,1.23,-2.5],[.45,1.55,-2.5],[.3,1.9,-2.5],[.65,2.13,-2.5]],.17,f.dark),X([-10.1,6,-5],[0,.2,0],9481433,130,.85),G(0,9.3,-1,1.8),Z(a,8.7,1.2,4),H(-7,5,-4,9021940,22,16),H(0,5,4,16763012,14,16)}if(i==="slytherin"){n.background=new zt("#071b21"),n.fog=new Gr("#0e2525",.004),f.stone.roughness=.7,f.cloth.roughness=.58,f.cloth.sheen=.3,n.add(new Qi(7711134,1055768,.46)),Rt(22,30,15,!0);for(let C=-16;C<=13;C+=4.8){E(a,21,17,0,0,C,0,.32);for(const B of[-1,1])M(a,.4,10.8,B*10.1,5.4,C,f.stone),y(a,1.15,.4,1.15,B*10.1,6.5,C,f.trim)}const k=new Ee(12.2,12.2,30,40,1,!0,0,Math.PI);k.rotateZ(Math.PI/2),k.rotateY(Math.PI/2);const g=new wt({map:d,color:2373426,roughness:.7,side:_e});x(a,k,g,0,6,-1),o.push(Z1(n)),y(a,22,1.4,1,0,.7,-15.7,f.stone),y(a,22,3.5,1,0,17.5,-15.7,f.stone);const T=w("黑湖观景窗","斯莱特林休息室在黑湖水面之下。这里将参考图的水下高窗、水草与生物剪影转化为可观察的三维景物。");for(const C of[-7,0,7])ut(T,C,-15.3,6,C===0?15.5:12.5,0,!1),y(a,.8,17,1,C-3.3,8.5,-15.8,f.stone),x(T,new Ge(5.7,11.5),new pn({color:4565651,transparent:!0,opacity:.1,side:_e}),C,7,-15.4);F(T);const P=new Oe({transparent:!0,depthWrite:!1,blending:Ni,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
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
        gl_FragColor=vec4(.14,.3,.24,edge*.065*fade);
      }`}),R=x(n,new Ge(21,24),P,0,.012,-3);R.rotation.x=-Math.PI/2,o.push(C=>P.uniforms.time.value=C),Y(0,-10,6),Y(-6.5,-3.8,5,Math.PI/2),Y(6.4,-2.5,5,-Math.PI/2),ot(0,-5.8,4,2),vt(0,-5,9,9,!0),At(-9.3,-9,4.4,Math.PI/2),j(9.6,6,5,7,-Math.PI/2),qt(-6.8,6,Math.PI/2);for(const C of[-5,5])Z(a,C,.8,-8.2,f.cloth),H(C,5,-12,7977125,15,18);X([0,12,-15],[0,0,2],9484198,720,.75),H(2,5,6,7511441,38,30),X([-12,25,-37],[0,-2,-27],7775122,650,.8),G(0,11,1,1.3),dt(10.25,7,1,2.8,5.2,-Math.PI/2)}if(i==="hufflepuff"){n.background=new zt("#746548"),n.add(new Qi(15459270,3486497,.6)),Rt(26,24,10),y(a,26,.5,24,0,10.2,-1,f.wood);for(const g of[-10,-4,3,9])S(a,[[-12.5,0,g],[-11.8,5,g],[-7,8.2,g],[0,9.6,g],[7,8.2,g],[11.8,5,g],[12.5,0,g]],.25,f.wood);const k=w("圆门与木桶","原著中的赫奇帕奇入口藏在厨房附近的木桶后。休息室以圆门、黄色、木材和丰富植物营造温暖的半地下空间。");for(const g of[-8.6,0,8.6]){x(k,new Gn(2.2,64),f.wood,g,2.35,-12.65),L(k,2.23,g,2.35,-12.5,f.trim),L(k,1.96,g,2.35,-12.48,f.gold),b(k,.12,g+1.3,2.3,-12.35,f.gold);for(let T=0;T<Ke;T+=Ke/12)b(k,.05,g+Math.cos(T)*1.82,2.35+Math.sin(T)*1.82,-12.4,f.gold)}for(let g=0;g<5;g++){const T=-10+g%3*1.25,P=9.6,R=.65+Math.floor(g/3)*1.2;M(k,.58,1.15,T,R,P,f.wood);for(const C of[R-.4,R+.4])M(k,.59,.06,T,C,P,f.gold)}F(k);for(const g of[-1,1]){y(a,3.3,.35,23,g*11,5.9,-1),y(a,.13,.13,23,g*9.45,7.05,-1);for(let T=-11;T<=10;T+=.45)M(a,.037,1.05,g*9.45,6.5,T)}for(const g of[-1,1])for(const T of[-8,-.5,7]){const P=new Ht;P.position.set(g*12.6,3.3,T),P.rotation.y=-g*Math.PI/2,a.add(P),x(P,new Gn(1.3,48),new pn({color:13358743})),L(P,1.35,0,0,.08,f.trim),y(P,.1,2.6,.1,0,0,.1,f.wood),y(P,2.6,.1,.1,0,0,.1,f.wood),H(g*10.8,3.7,T,14739365,20,10)}vt(0,-3,10,10,!0),Y(-5.5,-4,3.8,Math.PI/2),Y(4.8,-4,3.8,-Math.PI/2),Y(0,-8.2,4.8),ot(0,-3.8,3.3,2.5),qt(6,5,-.35),j(-11.4,4,4.8,4.4,Math.PI/2);for(const g of[-11.4,-8.4,8.4,11.4])for(const T of[-10,-1,8])Ut(g,T,.9+e()*.5);for(const g of[-7.5,-3.6,3.6,7.5])Ut(g,-10,.9,5.8,!0);for(const g of[-9.4,9.4])for(const T of[-10,-4,3,9])Wt(g,T,8.8);for(const g of[-9,0,8])Wt(-12,g,9),Wt(12,g,9);X([-11.8,4.2,-.5],[2,0,-3],16769184,190,.85),X([11.8,4.2,-8],[-2,0,-5],15002819,100,.8),G(0,7.8,0,2.3),Z(a,-3,1.1,5.4),dt(-12.55,4,-4,2.2,3.3,Math.PI/2)}if(i==="ravenclaw"){n.background=new zt("#a8cadf"),n.add(new Qi(13098483,3290692,.85)),gt(!0);const k=new ra(16774363,2.1);k.position.set(-25,27,-20),k.castShadow=!0,k.shadow.mapSize.set(2048,2048),Object.assign(k.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90}),k.shadow.normalBias=.035,k.shadow.bias=-3e-4,k.shadow.radius=3,n.add(k),M(a,12.7,.3,0,-.18,0,f.wood),L(a,12.6,0,11.7,0,f.trim,Math.PI/2);const g=w("临空拱窗","拉文克劳休息室位于塔顶。环绕的拱窗望向远山与天空，流云从窗外经过，蓝色与青铜装饰回应学院的原著配色。");for(let C=0;C<16;C++){const B=C/16*Ke,N=Math.sin(B)*12.15,q=Math.cos(B)*12.15,nt=B+Math.PI,et=new Ht;et.position.set(N,0,q),et.rotation.y=nt,a.add(et),C<3||C>13?y(et,4.9,11.5,.6,0,5.75,0,f.stone):(y(et,4.9,1,.6,0,.5,0,f.stone),y(et,4.9,1.8,.6,0,10.65,0,f.stone),ut(g,N,q,4.25,9.8,nt)),y(et,.35,11.5,.6,-2.35,5.75,.1,f.trim)}F(g);const T=f.stone.clone();T.side=_e,x(a,new Ee(12.4,12.4,1.4,64,1,!0),T,0,12,0),M(a,12.7,.3,0,12.6,0,new wt({color:1717851,emissive:1058630,emissiveIntensity:.3}));for(let C=0;C<16;C++){const B=C/16*Ke;S(a,[[Math.sin(B)*12,10.9,Math.cos(B)*12],[Math.sin(B)*6.5,12.2,Math.cos(B)*6.5],[0,12.4,0]],.1,f.gold)}for(let C=0;C<130;C++){const B=e()*Ke,N=Math.sqrt(e())*11;b(a,.025,Math.sin(B)*N,12.35,Math.cos(B)*N,f.ivory)}vt(0,-1,11,11,!0),j(6.2,8.2,6,9.5,-.62),j(-6.2,8.2,6,9.5,.62);for(const C of[-6.5,0,6.5])qt(C,-7.6,C*-.065);Y(-6.5,-.5,4.2,Math.PI/2),Y(6.5,1,4.2,-Math.PI/2),ot(0,-.1,3.4,2.2);const P=w("黄铜浑天仪","层层圆环以不同角度围绕星球旋转。这件可绕行观察的天文仪器，与穹顶上的星图共同构成高塔书房的中心。");M(P,.65,.18,0,.09,-4.9,f.gold),M(P,.08,1.8,0,1,-4.9,f.gold);const R=new Ht;R.position.set(0,2.3,-4.9),P.add(R),b(R,.24,0,0,0,f.gold);for(let C=0;C<4;C++)L(R,.7+C*.18,0,0,0,f.gold).rotation.set(C*.63,C*.84,C*.22);o.push(C=>R.rotation.y=C*.08),z(0,-4.9,1.7,1.7);for(const C of[-1,1]){const B=new Ge(2.4,9,20,25),N=B.attributes.position;for(let nt=0;nt<N.count;nt++)N.setZ(nt,Math.sin(N.getX(nt)*8)*.18);const q=x(n,B,new Wa({color:5537711,side:_e,roughness:.9,sheen:.7}),C*10.4,6,3.7);q.rotation.y=C*.45,o.push(nt=>{q.rotation.z=Math.sin(nt*.4+C)*.012})}Ut(-9,-3.8,.85),Ut(8.6,-5,.8),G(0,9,1,1.5)}F(a);const Dt=[],It=new oe;for(let k=0;k<180;k++)Dt.push((e()-.5)*19,e()*9+1,(e()-.5)*23);It.setAttribute("position",new Yt(Dt,3));const $=new xi(It,new si({color:i==="slytherin"?8172454:14404525,size:.021,transparent:!0,opacity:.35}));return n.add($),{scene:n,objects:s,bounds:c,obstacles:r,start:u,exposure:i==="ravenclaw"?.98:i==="slytherin"?1.12:1.06,update(k){o.forEach(g=>g(k)),$.rotation.y=Math.sin(k*.03)*.01}}}function ou(i,t,e,n){return i<e.minX||i>e.maxX||t<e.minZ||t>e.maxZ||e.radius&&i*i+t*t>e.radius*e.radius?!1:!n.some(s=>i>s.minX&&i<s.maxX&&t>s.minZ&&t<s.maxZ)}function vv(i,t,e,n,s){let{x:r,z:o}=i;const a=Math.max(1,Math.ceil(Math.hypot(t,e)/.15));for(let l=0;l<a;l++)ou(r+t/a,o,n,s)&&(r+=t/a),ou(r,o+e/a,n,s)&&(o+=e/a);return{x:r,z:o}}function xv(i,t){const e=new Map,n=new $e(66,innerWidth/innerHeight,.08,220),s=new af(i),r=new lf(new Wr,n);s.addPass(r),s.addPass(new cs(new ft(innerWidth,innerHeight),.23,.4,1.15)),s.addPass(new cf);let o=!1,a=null,l=0,c=0,u=0,h=-1,d=null,p=null,_=null,v=!1;const f=new Set,m=new oa,x=new ft,y=()=>document.body.classList.contains("in-passage")||document.querySelector("#house-dialog").open||document.querySelector("#reference-dialog").open;function M(){n.rotation.order="YXZ",n.rotation.set(c,l,0)}function b(){_=null,v=!1,document.querySelector("#room-item-focus").textContent="放大查看",p&&(p.removeFromParent(),p.geometry.dispose(),p.material.dispose(),p=null),document.querySelector("#room-item").hidden=!0}function A(){a&&(h=-1,f.clear(),d=null,n.position.set(a.start.x,a.start.y,a.start.z),l=a.start.yaw,c=a.start.pitch,M(),b())}function S(){n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),s.setSize(innerWidth,innerHeight)}function L(F){e.has(F)||e.set(F,_v(F)),a=e.get(F),r.scene=a.scene,o=!0,A(),h=matchMedia("(prefers-reduced-motion: reduce)").matches?-1:0,S()}function E(){o=!1,f.clear(),d=null,b()}function w(F,H,X){if(!o||y())return;const Z=Math.hypot(F,H)||1,G=vv(n.position,(-Math.sin(l)*F+Math.cos(l)*H)*X/Z,(-Math.cos(l)*F-Math.sin(l)*H)*X/Z,a.bounds,a.obstacles);n.position.x=G.x,n.position.z=G.z}t.addEventListener("pointerdown",F=>{!o||y()||(d={x:F.clientX,y:F.clientY,ox:F.clientX,oy:F.clientY,moved:!1},t.setPointerCapture(F.pointerId))}),t.addEventListener("pointermove",F=>{!o||!d||y()||(l-=(F.clientX-d.x)*.003,c=An.clamp(c-(F.clientY-d.y)*.003,-1.05,1.2),d.x=F.clientX,d.y=F.clientY,d.moved||(d.moved=Math.hypot(F.clientX-d.ox,F.clientY-d.oy)>5),M())}),t.addEventListener("pointerup",F=>{if(!(!o||!d||y())){if(!d.moved){b(),x.set(F.clientX/innerWidth*2-1,-F.clientY/innerHeight*2+1),m.setFromCamera(x,n);const H=m.intersectObjects(a.objects,!0)[0];if(H){let X=H.object;for(;X.parent!==a.scene;)X=X.parent;_=X,p=new Qu(X,13811078),a.scene.add(p),document.querySelector("#room-item h3").textContent=X.userData.title,document.querySelector("#room-item p").textContent=X.userData.description,document.querySelector("#room-item").hidden=!1}}d=null}}),t.addEventListener("pointercancel",()=>{f.clear(),d=null}),window.addEventListener("keydown",F=>{!o||y()||/INPUT|TEXTAREA/.test(document.activeElement.tagName)||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(F.code)&&(F.preventDefault(),f.add(F.code))}),window.addEventListener("keyup",F=>f.delete(F.code)),window.addEventListener("blur",()=>{f.clear(),d=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&f.clear()}),document.querySelectorAll("[data-room-walk]").forEach(F=>{const H=F.dataset.roomWalk;let X=0;F.addEventListener("pointerdown",Z=>{Z.preventDefault(),X=performance.now(),f.add(H),F.setPointerCapture(Z.pointerId)}),F.addEventListener("pointerup",()=>{performance.now()-X<200&&w(H==="KeyW"?1:H==="KeyS"?-1:0,H==="KeyD"?1:H==="KeyA"?-1:0,.7)});for(const Z of["pointerup","pointercancel","lostpointercapture","blur"])F.addEventListener(Z,()=>f.delete(H));F.addEventListener("keydown",Z=>{[" ","Enter"].includes(Z.key)&&(Z.preventDefault(),f.add(H))}),F.addEventListener("keyup",()=>f.delete(H))}),document.querySelector("#room-item-focus").onclick=()=>{if(_){if(v=!v,v){const F=new oi().setFromObject(_).getCenter(new I),H=F.sub(n.position).normalize();l=Math.atan2(-H.x,-H.z),c=Math.asin(H.y),M()}document.querySelector("#room-item-focus").textContent=v?"恢复视野":"放大查看"}},document.querySelector("#room-reset").onclick=A,document.querySelector("#room-item-close").onclick=b;function z(F,H){n.fov=An.lerp(n.fov,v?38:66,1-Math.exp(-F*8)),n.updateProjectionMatrix(),h>=0&&(h=Math.min(h+F/.65,1),n.position.z=a.start.z+1.2*(1-h)**3,h===1&&(h=-1)),H&&(u+=F),y()&&f.clear();const X=(f.has("KeyW")||f.has("ArrowUp")?1:0)-(f.has("KeyS")||f.has("ArrowDown")?1:0),Z=(f.has("KeyD")||f.has("ArrowRight")?1:0)-(f.has("KeyA")||f.has("ArrowLeft")?1:0);w(X,Z,F*3.2),a.update(u),p&&p.update(),i.toneMappingExposure=a.exposure,s.render()}return{activate:L,deactivate:E,render:z,reset:A,resize:S}}const df=[{id:"gryffindor",name:"格兰芬多",english:"GRYFFINDOR",subtitle:"炉火长明，勇气归处",location:"上行 · 格兰芬多塔楼",entry:"胖夫人肖像后的入口",accent:"#d6a16b",description:"猩红与金色的温暖塔楼。绒面沙发围着壁炉，旧书、挂毯与木梁把夜色挡在窗外。",source:"https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms"},{id:"slytherin",name:"斯莱特林",english:"SLYTHERIN",subtitle:"黑湖之下，静听深水",location:"下行 · 黑湖水面下的地牢",entry:"地下石墙后的隐秘入口",accent:"#8cbeb1",description:"银绿与深色石拱构成湖底休息室。鱼影经过高窗，水光缓缓爬过石地板，壁炉留住一小片温暖。",source:"https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms"},{id:"hufflepuff",name:"赫奇帕奇",english:"HUFFLEPUFF",subtitle:"泥土芬芳，万物生长",location:"下行 · 厨房附近的半地下",entry:"厨房走廊的木桶入口",accent:"#dec777",description:"蜂蜜色木拱、柔软黄椅与圆形门洞。藤蔓顺着梁柱生长，吊盆和绿叶让这间亲近土地的休息室充满生命。",source:"https://www.harrypotter.com/writing-by-jk-rowling/hufflepuff-common-room"},{id:"ravenclaw",name:"拉文克劳",english:"RAVENCLAW",subtitle:"越过云层，思想自由",location:"上行 · 拉文克劳塔顶",entry:"螺旋楼梯尽头的鹰形门环",accent:"#9ebcde",description:"蓝色与青铜的圆形高塔书房。拱窗望向群山和天空，星图穹顶、藏书与天文仪器陪伴每一次思考。",source:"https://www.harrypotter.com/fact-file/locations/the-ravenclaw-common-room"}],pf=[{id:"potions",name:"魔药教室",english:"THE POTIONS CLASSROOM",subtitle:"石拱之下，药香与低语",location:"地窖 · 斯内普的课堂",entry:"沿城堡下层石廊进入",accent:"#91b9b0",description:"在幽深石拱下拜访斯内普。材料架、实验笔记与冒着蒸汽的坩埚，组成一堂安静的魔药课。"},{id:"office",name:"邓布利多办公室",english:"THE HEADMASTER’S OFFICE",subtitle:"星辰运转，炉光温存",location:"高塔 · 校长办公室",entry:"顺着高塔向上，拜访校长",accent:"#d3b682",description:"邓布利多站在雕花书桌旁。藏书延伸向高拱，黄铜天文仪器徐徐转动，凤凰福克斯栖在桌侧。"}];function Go(i){return[...df,...pf].find(t=>t.id===i)}const au=[{id:"potions",name:"魔药教室",label:"斯内普",point:[-47,4,10],color:"#91b9b0"},{id:"office",name:"邓布利多办公室",label:"校长高塔",point:[28,43,-28],color:"#d3b682"},{id:"hall",name:"大礼堂",label:"宴会厅",point:tl("hall",[-23,6,17.7]),color:"#dfc18b"},{id:"gryffindor",name:"格兰芬多",label:"塔楼",point:tl("central",[0,25.5,7.2]),color:"#d89880"},{id:"ravenclaw",name:"拉文克劳",label:"高塔",point:[Ve.ravenclaw[0],31,Ve.ravenclaw[2]+4.3],color:"#a6c8ec"},{id:"hufflepuff",name:"赫奇帕奇",label:"厨房下层",point:tl("hall",[-29,1.5,11]),color:"#dfcb80"},{id:"slytherin",name:"斯莱特林",label:"湖底地牢",point:[-22,Se.level,38],interiorPoint:Ve.slytherin,approach:[[-17,-7,77],[-22,-23,49]],color:"#90c3aa"}],yv=i=>i*i*i*(i*(i*6-15)+10);function Mv({camera:i,controls:t,reduced:e,isInside:n,onEnter:s,onLeave:r,onStart:o}){const a=document.querySelector("#castle-portals"),l=document.querySelector("#passage-veil");let c=null,u=null,h=null,d=null;const p=new I,_=au.map(b=>{const A=document.createElement("button");return A.className="castle-portal",A.dataset.destination=b.id,A.style.setProperty("--portal-color",b.color),A.setAttribute("aria-label","从城堡进入"+b.name),A.innerHTML=`<i></i><span>${b.name}<small>${b.label} ↗</small></span>`,A.onclick=()=>m(b.id),a.appendChild(A),{destination:b,button:A,point:new I(...b.point)}});function v(b){return new I(...b.interiorPoint||b.point).add(new I(0,.3,2.5))}function f(b){const A=new I(...b.interiorPoint||b.point),S=i.position.clone(),L=A.clone().add(new I(0,4,24)),E=[S],w=b.id==="hall"&&S.distanceTo(A)<12;w?E.push(v(b)):S.z<25?E.push(new I(S.x,72,S.z),new I(A.x,72,49)):E.push(S.clone().lerp(L,.5).add(new I(0,4,0))),w||(b.approach?E.push(...b.approach.map(z=>new I(...z)),v(b)):E.push(L,v(b))),c={phase:"approach",elapsed:0,duration:e?.01:w?1.4:S.z<25?3:2.3,path:new Xr(E),target0:t.target.clone(),target1:A,destination:b}}function m(b){if(c)return;const A=au.find(S=>S.id===b);A&&(n()||(u={position:i.position.clone(),target:t.target.clone()}),o(),t.enabled=!1,document.body.classList.add("in-passage"),l.style.background=A.id==="slytherin"?"#0b2429":"#10191e",l.querySelector("span").textContent=A.label,l.querySelector("strong").textContent=A.name,n()?c={phase:"switch-out",elapsed:0,duration:e?.01:.25,destination:A}:f(A))}function x(){c||!n()||(o(),t.enabled=!1,document.body.classList.add("in-passage"),l.querySelector("span").textContent="沿来路返回",l.querySelector("strong").textContent="霍格沃茨",c={phase:"exit-out",elapsed:0,duration:e?.01:.25,destination:h})}function y(){c=null,l.style.opacity="0",document.body.classList.remove("in-passage"),t.enabled=!n()}function M(b){if(a.hidden=n()||!!c||document.body.classList.contains("inspecting"),!a.hidden){const E=[];for(const{button:w,point:z}of _){if(p.copy(z).project(i),w.hidden=p.z>1||p.z<-1||Math.abs(p.x)>.95||Math.abs(p.y)>.9||i.position.z<z.z,w.hidden)continue;const F=(p.x*.5+.5)*innerWidth,H=(-p.y*.5+.5)*innerHeight,X=w.offsetWidth,Z=w.offsetHeight;let G=An.clamp(F,8+X/2,innerWidth-8-X/2),j=H;for(let Y=0;Y<32;Y++){const ot={left:G-X/2,right:G+X/2,top:j-Z,bottom:j};if(!E.some(dt=>ot.left<dt.right+6&&ot.right>dt.left-6&&ot.top<dt.bottom+6&&ot.bottom>dt.top-6))break;j-=Z+8,j-Z<110&&(j=H,G+=X+14,G+X/2>innerWidth-8&&(G=An.clamp(F-X-14,8+X/2,innerWidth-8-X/2)))}E.push({left:G-X/2,right:G+X/2,top:j-Z,bottom:j}),w.style.left=G+"px",w.style.top=j+"px",w.style.setProperty("--anchor-shift",F-G+"px"),w.style.setProperty("--anchor-lift",H-j+"px")}}if(!c)return;const A=c;A.elapsed+=b;const S=Math.min(A.elapsed/A.duration,1),L=yv(S);A.phase==="approach"?(i.position.copy(A.path.getPoint(L)),t.target.lerpVectors(A.target0,A.target1,L),i.lookAt(t.target),l.style.opacity=String(Math.max(0,(S-(A.destination.id==="slytherin"?.7:.84))/(A.destination.id==="slytherin"?.3:.16))),S===1&&(h=A.destination,d=A.path,s(h.id),c={phase:"reveal",elapsed:0,duration:e?.01:.65})):A.phase==="reveal"?(l.style.opacity=String(1-L),S===1&&y()):A.phase==="switch-out"?(l.style.opacity=String(L),S===1&&(r(),f(A.destination))):A.phase==="exit-out"?(l.style.opacity=String(L),S===1&&(r(),i.position.copy(v(A.destination)),t.target.set(...A.destination.interiorPoint||A.destination.point),i.lookAt(t.target),c={phase:"retreat",elapsed:0,duration:e?.01:2.1,destination:A.destination,p0:i.position.clone(),t0:t.target.clone()})):A.phase==="retreat"&&(l.style.opacity=String(Math.max(0,1-S*5)),i.position.copy(d.getPoint(1-L)),t.target.lerpVectors(A.t0,u.target,L),i.lookAt(t.target),A.destination.id==="slytherin"&&(l.style.opacity=String(An.clamp((Se.level+5-i.position.y)/8,0,1))),S===1&&y())}return{go:m,exit:x,update:M,get busy(){return!!c}}}function Sv({scene:i,camera:t,controls:e,canvas:n,buildings:s,onStart:r,onExit:o}){const a=new Ht;t.add(a),i.add(t),a.visible=!1;const l=new wt({color:5256485,roughness:.8}),c=document.createElement("canvas");c.width=c.height=128;const u=c.getContext("2d");u.fillStyle="#45515a",u.fillRect(0,0,128,128);for(let G=0;G<16;G++)for(let j=0;j<16;j++)u.fillStyle=(G+j)%3?"#303b43":"#53606a",u.beginPath(),u.ellipse(j*8+G%2*4,G*8,3.8,5,0,0,Math.PI*2),u.fill();const h=new ze(c);h.wrapS=h.wrapT=ei,h.repeat.set(3,3);const d=new wt({map:h,bumpMap:h,bumpScale:.045,color:10267575,roughness:.68,metalness:.15}),p=new wt({color:12826784,roughness:1,side:_e}),_=new wt({color:4929856,roughness:.8,side:_e}),v=new wt({color:10918009,roughness:.65}),f=new Map,m=[];function x(G,j,Y,ot,dt,vt,At,Ut){const Wt=new Qt(new fe(1,12,8),Ut);return Wt.position.set(j,Y,ot),Wt.scale.set(dt,vt,At),G.add(Wt),Wt}function y(G,j,Y,ot,dt){const vt=new I().subVectors(Y,j),At=new Qt(new Ee(ot,ot,vt.length(),8),dt);At.position.copy(j).add(Y).multiplyScalar(.5),At.quaternion.setFromUnitVectors(new I(0,1,0),vt.normalize()),G.add(At)}for(const G of["broom","thestral","dragon","owl"]){const j=new Ht;if(a.add(j),f.set(G,j),G==="broom"){y(j,new I(.2,-.65,-.3),new I(0,-.48,-2.7),.055,l);for(const Y of[-.22,.3])x(j,Y,-.63,-.85,.16,.12,.22,l),y(j,new I(Y*2,-1,-.2),new I(Y,-.63,-.85),.11,d);continue}if(G!=="owl"){x(j,0,-1,-1.4,.45,.45,.9,d),x(j,0,-.64,-2.1,.22,.55,.3,d),x(j,0,-.38,-2.5,.24,.22,.44,d);for(const Y of[-.18,.18]){const ot=new Qt(new tn(.09,.48,7),v);ot.position.set(Y,-.12,-2.35),ot.rotation.z=-Y*2,j.add(ot)}if(G==="dragon")for(let Y=0;Y<7;Y++){const ot=new Qt(new tn(.09,.28,6),v);ot.position.set(0,-.58+Y*.04,-.7-Y*.22),j.add(ot)}for(const Y of[-.23,.23])y(j,new I(Y,-.7,-.4),new I(Y*.6,-.4,-2.4),.018,l)}for(const Y of[-1,1]){const ot=new Ht;if(ot.position.set(Y*.35,-.8,-1),j.add(ot),m.push({wing:ot,side:Y,id:G}),G==="owl")for(let dt=0;dt<13;dt++){const vt=x(ot,Y*(.18+dt*.13),.03,-dt*.065,.16,.045,.6-dt*.017,p);vt.rotation.y=Y*.35}else{const dt=new mn;dt.moveTo(0,0),dt.lineTo(Y*1.2,-.3),dt.lineTo(Y*2.6,.1),dt.quadraticCurveTo(Y*1.6,.6,Y*2,1.4),dt.quadraticCurveTo(Y*.9,.7,Y*.7,1.4),dt.lineTo(0,.8);const vt=new Qt(new Qn(dt),_);vt.rotation.x=-Math.PI/2,ot.add(vt);for(const[At,Ut]of[[1.2,-.3],[2.6,.1],[2,1.4],[.7,1.4]])y(ot,new I(0,0,0),new I(Y*At,0,-Ut),.035,d)}}}const M=document.createElement("section");M.id="flight-ui",M.hidden=!0,M.innerHTML='<div class="flight-top"><strong>第一视角飞行</strong><button id="flight-exit">结束飞行 · Esc</button></div><div class="flight-bottom"><div class="flight-mounts"><button data-mount="broom">扫帚</button><button data-mount="thestral">夜骐</button><button data-mount="dragon">龙</button><button data-mount="owl">猫头鹰</button></div><p>拖动转向 · W/S 前后 · A/D 横移 · Q/E 降低/升高 · Shift 加速</p><span id="flight-status">准备起飞</span><div class="flight-touch"><button data-fly="KeyQ">下降</button><button data-fly="KeyA">←</button><button data-fly="KeyW">前进</button><button data-fly="KeyD">→</button><button data-fly="KeyE">上升</button></div></div>',document.body.appendChild(M);let b=!1,A="broom",S=0,L=0,E=null,w=null,z=0;const F=new Set,H=new oa;function X(G){A=G;for(const[j,Y]of f)Y.visible=j===G;M.querySelectorAll("[data-mount]").forEach(j=>j.setAttribute("aria-pressed",String(j.dataset.mount===G)))}M.querySelectorAll("[data-mount]").forEach(G=>G.onclick=()=>X(G.dataset.mount));function Z(){b&&(b=!1,F.clear(),a.visible=!1,M.hidden=!0,document.body.classList.remove("first-flight"),t.position.copy(E.position),t.quaternion.copy(E.rotation),t.fov=E.fov,t.updateProjectionMatrix(),e.target.copy(E.target),e.enabled=!0,o())}return M.querySelector("#flight-exit").onclick=Z,addEventListener("keydown",G=>{if(b){if(G.code==="Escape"){G.preventDefault(),Z();return}["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowUp","ArrowDown"].includes(G.code)&&(G.preventDefault(),F.add(G.code))}}),addEventListener("keyup",G=>F.delete(G.code)),addEventListener("blur",()=>{F.clear(),w=null}),n.addEventListener("pointerdown",G=>{b&&(w={x:G.clientX,y:G.clientY},n.setPointerCapture(G.pointerId))}),n.addEventListener("pointermove",G=>{b&&w&&(S-=(G.clientX-w.x)*.003,L=An.clamp(L-(G.clientY-w.y)*.003,-1.2,1.2),w={x:G.clientX,y:G.clientY})}),n.addEventListener("pointerup",()=>w=null),n.addEventListener("pointercancel",()=>w=null),M.querySelectorAll("[data-fly]").forEach(G=>{G.onpointerdown=j=>{F.add(G.dataset.fly),G.setPointerCapture(j.pointerId)},G.onpointerup=G.onpointercancel=()=>F.delete(G.dataset.fly)}),{get active(){return b},start(){var G;b||(r(),E={position:t.position.clone(),rotation:t.quaternion.clone(),target:e.target.clone(),fov:t.fov},b=!0,e.enabled=!1,(G=document.querySelector('[data-view="village"]'))!=null&&G.classList.contains("active")||E.position.x<-110&&E.position.z>160?t.position.set(-202,9,291):t.position.set(5,16,85),S=0,L=.05,t.fov=65,t.updateProjectionMatrix(),a.visible=!0,M.hidden=!1,document.body.classList.add("first-flight"),X(A))},stop:Z,update(G,j){if(!b)return;j&&(z+=G),t.rotation.set(L,S,0,"YXZ");const Y={broom:16,thestral:20,dragon:25,owl:13}[A]*(F.has("ShiftLeft")||F.has("ShiftRight")?1.8:1),ot=new I(Number(F.has("KeyD"))-Number(F.has("KeyA")),0,Number(F.has("KeyS")||F.has("ArrowDown"))-Number(F.has("KeyW")||F.has("ArrowUp")));ot.applyQuaternion(t.quaternion),ot.y+=Number(F.has("KeyE"))-Number(F.has("KeyQ")),ot.lengthSq()>0&&ot.normalize().multiplyScalar(Y*G);let dt=!1;if(ot.lengthSq()>0){H.set(t.position,ot.clone().normalize()),H.far=ot.length()+1.3,dt=H.intersectObjects([...s.values()].filter(At=>At.visible),!0).length>0;const vt=t.position.clone().add(ot);dt||(dt=vt.y<Math.max(Se.level+2,Ci(vt.x,vt.z)+2)||vt.y>160||Math.hypot(vt.x,vt.z)>430),dt||t.position.copy(vt)}a.position.y=j?Math.sin(z*2)*.018:0;for(const{wing:vt,side:At,id:Ut}of m)vt.rotation.z=At*Math.sin(z*(Ut==="owl"?4:2))*.23;M.querySelector("#flight-status").textContent=dt?"前方障碍 · 转向或升高":`高度 ${Math.round(t.position.y-Se.level)} m · ${ot.lengthSq()?Math.round(Y):0} m/s`}}}function wv(i){const t=new Ht;i.add(t);const e=[],n=new wt({color:6898989,roughness:.75,side:_e}),s=new wt({color:1581610,roughness:1}),r=new wt({color:10914153,roughness:1}),o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fff4ce"),l.addColorStop(.12,"#ffc778"),l.addColorStop(.35,"#ffb94855"),l.addColorStop(1,"#ffb94800"),a.fillStyle=l,a.fillRect(0,0,64,64);const c=new ze(o),u=new pn({color:16763509,toneMapped:!1});for(let h=0;h<6;h++){const d=new Ht;d.position.set(-57+h*19,Se.level+.35,90+h%3*15),d.rotation.y=.1*Math.sin(h*4),t.add(d);const p=new fe(1,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2);p.scale(1.5,1,3.4),d.add(new Qt(p,n));for(const x of[-1.6,0,1.6]){const y=new Qt(new Qe(2.5,.16,.4),n);y.position.set(0,-.1,x),d.add(y)}for(const x of[-1,1])for(const y of[-.55,.55]){const M=new Qt(new tn(.35,.9,8),s);M.position.set(y,.32,x),d.add(M);const b=new Qt(new fe(.21,10,8),r);b.position.set(y,.9,x),d.add(b)}const _=new Qt(new Ee(.055,.065,2.5,8),n);_.position.set(0,1,-2.1),d.add(_);const v=new Qt(new fe(.2,10,8),u);v.scale.y=1.5,v.position.set(0,2.3,-2.1),d.add(v);const f=new jo(new Pr({map:c,transparent:!0,depthWrite:!1,blending:Ni,toneMapped:!1}));f.position.copy(v.position),f.scale.setScalar(3.5),v.add(f),f.position.set(0,0,0);const m=new as(16760181,0,9,2);m.position.copy(v.position),d.add(m),e.push({boat:d,light:m,lamp:v,i:h})}return{setLight(h){for(const d of e)d.light.intensity=h==="night"?80:h==="dusk"?24:0,d.lamp.visible=h!=="day"},update(h){for(const{boat:d,i:p,light:_}of e)d.position.y=Se.level+.35+Math.sin(h*.7+p*2)*.12,d.rotation.z=Math.sin(h*.6+p)*.025,d.rotation.x=Math.cos(h*.5+p)*.016}}}const Ti=[{name:"黑湖 · 提灯渡船",duration:22,points:[[-43,-23.6,143],[-48,-23.6,114],[-45,-23.6,88],[-42.7,-23.6,68]],boat:!0},{name:"船屋 · 踏上木码头",duration:10,points:[[-44.5,-22,68],[-44.5,-22,56],[-44.5,-22,44.5],[-38,-22.1,44]]},{name:"临湖石阶 · 城堡入口",duration:24,points:[[-38,-22.1,44],[-46,-17.6,42],[-30,-11,36],[-48,-4.3,30],[-34,2.4,24]]}];function No(i,t){const e=i.points,n=e.slice(1).map((o,a)=>Math.hypot(...o.map((l,c)=>l-e[a][c]))),s=n.reduce((o,a)=>o+a,0);let r=An.clamp(t,0,1)*s;for(let o=0;o<n.length;o++){if(r<=n[o]||o===n.length-1)return e[o].map((a,l)=>An.lerp(a,e[o+1][l],r/n[o]));r-=n[o]}}function bv({camera:i,controls:t,scene:e,reduced:n,onStart:s,onFinish:r,onCancel:o}){const a=document.querySelector("#arrival-panel"),l=document.querySelector("#arrival-stage"),c=document.querySelector("#arrival-progress"),u=document.querySelector("#arrival-fade");let h=!1,d=!1,p=0,_=0,v=0,f=null;const m=new $e,x=new I,y=new Ht;i.add(y),e.add(i),y.visible=!1;const M=new wt({color:6374449,roughness:.82}),b=new wt({color:2501933,metalness:.6,roughness:.45});function A(X,Z,G,j,Y){const ot=new Qt(X,Z);return ot.position.set(G,j,Y),y.add(ot),ot}for(const X of[-.95,.95])A(new Qe(.14,.17,3.5),M,X,-.9,-1.1);A(new Qe(1.9,.1,.4),M,0,-.98,-1.3),A(new Ee(.035,.045,1.4,8),b,.68,-.22,-2);const S=A(new Ee(.13,.13,.28,8),new pn({color:16764037}),.68,.35,-2);for(const X of[-.13,.13])for(const Z of[-.1,.1])A(new Ee(.018,.018,.35,6),b,.68+X,.35,-2+Z);for(const X of[.17,.52])A(new Ee(.19,.14,.08,8),b,.68,X,-2);const L=new as(16761213,8,5,2);L.position.copy(S.position),y.add(L);function E(){l.textContent=Ti[p].name,y.visible=Ti[p].boat,c.value=p/Ti.length}function w(){i.position.copy(f.position),i.quaternion.copy(f.rotation),i.fov=f.fov,i.updateProjectionMatrix(),t.target.copy(f.target),t.enabled=!0,t.update()}function z(){h=!1,y.visible=!1,a.hidden=!0,u.style.opacity="0",document.body.classList.remove("arrival-active"),i.fov=f.fov,i.updateProjectionMatrix()}function F(){if(p===Ti.length-1){z(),t.target.set(-34,4,24),r();return}p++,_=0,i.position.set(...No(Ti[p],0)),E()}function H(){h&&(z(),w(),o())}return document.querySelector("#arrival-cancel").onclick=H,document.querySelector("#arrival-next").onclick=()=>{h&&(i.position.set(...No(Ti[p],1)),F())},document.querySelector("#arrival-pause").onclick=X=>{d=!d,d&&(u.style.opacity="0"),X.currentTarget.textContent=d?"继续旅程":"暂停旅程",X.currentTarget.setAttribute("aria-pressed",String(d))},window.addEventListener("keydown",X=>{h&&X.key==="Escape"&&(X.preventDefault(),H())}),{start(){h||(f={position:i.position.clone(),rotation:i.quaternion.clone(),target:t.target.clone(),fov:i.fov},s(),h=!0,d=!1,p=0,_=0,v=0,t.enabled=!1,i.fov=57,i.updateProjectionMatrix(),document.body.classList.add("arrival-active"),a.hidden=!1,document.querySelector("#arrival-pause").textContent="暂停旅程",document.querySelector("#arrival-pause").setAttribute("aria-pressed","false"),u.style.opacity="1",E())},update(X){if(!h||d||document.hidden)return;v+=X,_+=X;const Z=Ti[p],G=n?1.5:Z.duration,j=Math.min(_/G,1);i.position.set(...No(Z,j)),Z.boat&&!n&&(i.position.y+=Math.sin(v*1.3)*.045),x.set(...No(Z,Math.min(j+.045,1))),j>.96&&x.set(p===0?-38:-34,p===0?-17:4,p===0?49:24),Z.boat&&(x.set(-34,5,12),x.lerp(new I(-38,-21,55),An.smoothstep(j,.55,1))),m.position.copy(i.position),m.lookAt(x),i.quaternion.slerp(m.quaternion,1-Math.exp(-X*3)),y.rotation.z=n?0:Math.sin(v*.7)*.012,c.value=(p+j)/Ti.length,u.style.opacity=String(Math.max(0,1-_/.55,j>.975?(j-.975)/.025:0)),j===1&&F()},get active(){return h},get onBoat(){return h&&p===0}}}function Ev(){let i,t,e,n,s,r=!1;const o=document.querySelector("#sound-toggle");function a(l,c,u){const h=i.createBufferSource(),d=i.createBuffer(1,i.sampleRate*4,i.sampleRate),p=d.getChannelData(0);let _=0,v=0;for(let y=0;y<p.length;y++)_=(_+(Math.random()*2-1)*.035)/1.035,v=Math.random()>.9993?1:v*.965,p[y]=l==="highpass"?_+v*(Math.random()*2-1)*.6:_*3;h.buffer=d,h.loop=!0;const f=i.createBiquadFilter();f.type=l,f.frequency.value=c;const m=i.createGain();m.gain.value=0;const x=i.createStereoPanner();return x.pan.value=u,h.connect(f).connect(m).connect(x).connect(t),h.start(),m}return o.onclick=async()=>{try{i||(i=new AudioContext,t=i.createGain(),t.gain.value=0,t.connect(i.destination),e=a("lowpass",950,-.3),n=a("bandpass",430,.35),s=a("highpass",650,.1)),await i.resume(),r=!r,t.gain.setTargetAtTime(r?.48:0,i.currentTime,.25),o.textContent=r?"声音：开":"声音：关",o.setAttribute("aria-pressed",String(r))}catch{o.textContent="声音暂不可用"}},document.addEventListener("visibilitychange",()=>{i&&t.gain.setTargetAtTime(r&&!document.hidden?.48:0,i.currentTime,.15)}),{update({position:l,inside:c,onBoat:u,time:h}){if(!i||!r)return;const d=i.currentTime,p=u?1:Math.exp(-Math.abs(l.y+23)*.065)*Math.exp(-Math.max(0,Math.abs(l.z-110)-100)*.02);e.gain.setTargetAtTime(c?0:p*(.3+.08*Math.sin(h*.8)),d,.5),n.gain.setTargetAtTime(c?.018:.12+.025*Math.sin(h*.21),d,.7),s.gain.setTargetAtTime(c?.09+.025*Math.sin(h*4.3)*Math.sin(h*7.1):u?.035:0,d,.2)}}}function Tv(i,t){const e=new Ht;i.add(e);const n=document.createElement("canvas");n.width=n.height=64;const s=n.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#fff4cf"),r.addColorStop(.12,"#ffd489"),r.addColorStop(.35,"#ffab4538"),r.addColorStop(1,"#ffab4500"),s.fillStyle=r,s.fillRect(0,0,64,64);const o=new ze(n),a=[],l=new wt({color:6705210,metalness:.65,roughness:.5}),c=new pn({color:16767128,toneMapped:!1});function u(x,y,M,b){const A=new Ht;A.position.set(x,y,M),e.add(A);const S=new Qt(new Ee(.055,.09,1.45,6),l);S.position.y=.72,A.add(S);const L=new Qt(new tn(.28,.25,4),l);L.position.y=1.95,A.add(L);const E=new Qt(new fe(.13,8,6),c);E.scale.y=1.6,E.position.y=1.65,A.add(E);const w=new jo(new Pr({map:o,color:16766618,transparent:!0,depthWrite:!1,blending:Ni,toneMapped:!1}));w.position.y=1.65,w.scale.setScalar(2.1),A.add(w),a.push({lantern:A,halo:w,owner:b})}for(let x=-6;x<=18;x+=4)for(const y of[16.7,21.3])u(x,1,y,"bridge");for(let x=21;x<=49;x+=7)u(x,1,26.8,"courtyard");u(32,1,36.5,"gate"),u(40,1,36.5,"gate");const h=Or;for(let x=1;x<h.length;x++)for(let y=0;y<4;y++){const M=new I(...h[x-1]),b=new I(...h[x]),A=M.clone().lerp(b,y/4),S=new I(b.z-M.z,0,M.x-b.x).normalize().multiplyScalar(1.7);u(A.x+S.x,A.y+.35,A.z+S.z,"boathouse")}for(const x of[-45.3,-30.7])for(const y of[58,64,70])u(x,-23.6,y,"boathouse");const d=[[-34,6,25,170,22,"hall"],[-23,7,8,100,22,"astronomy"],[36,5,38,150,20,"gate"],[7,4,19,95,19,"bridge"],[-38,-19,56,130,22,"boathouse"]].map(([x,y,M,b,A,S])=>{const L=new as(16760176,0,A,2);return L.position.set(x,y,M),e.add(L),{light:L,power:b,owner:S}}),p=document.createElement("canvas");p.width=p.height=128;const _=p.getContext("2d"),v=_.createRadialGradient(64,64,13,64,64,64);v.addColorStop(0,"#b9cfff65"),v.addColorStop(1,"#b9cfff00"),_.fillStyle=v,_.fillRect(0,0,128,128),_.fillStyle="#dce4ee",_.beginPath(),_.arc(64,64,14,0,Math.PI*2),_.fill(),_.fillStyle="#8495aa45";for(let x=0;x<12;x++)_.beginPath(),_.arc(64+Math.sin(x*8)*9,64+Math.cos(x*5)*10,1+x%3,0,Math.PI*2),_.fill();const f=new jo(new Pr({map:new ze(p),fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}));f.position.set(-100,120,-360),f.scale.set(75,75,1),i.add(f);let m=0;return{setLight(x){m=x==="night"?1:x==="dusk"?.5:0,e.visible=m>0,f.visible=x==="night"},update(x,y){e.visible=m>0&&!y,f.visible=m===1&&!y;for(const[M,{lantern:b,halo:A,owner:S}]of a.entries())b.visible=t.get(S).visible,A.material.opacity=m*(.72+Math.sin(x*2.1+M*1.7)*.08);for(const{light:M,power:b,owner:A}of d)M.intensity=t.get(A).visible?b*m:0}}}const mt=i=>document.querySelector(i),Be=new Wr;Be.background=new zt(10991815);Be.fog=new Gr(10991815,.0032);let ue;try{ue=new P1({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0})}catch(i){throw mt("#loading p").textContent="此浏览器暂时无法启动 3D 场景",mt("#loading span").textContent="请启用硬件加速，或使用支持 WebGL 2 的浏览器。",i}ue.setPixelRatio(Math.min(devicePixelRatio,1.8));ue.setSize(innerWidth,innerHeight);ue.outputColorSpace=Ae;ue.toneMapping=ic;ue.toneMappingExposure=1.05;ue.shadowMap.enabled=!0;ue.shadowMap.type=pu;mt("#scene").appendChild(ue.domElement);const Pe=new $e(43,innerWidth/innerHeight,.15,1800),ve=new L1(Pe,ue.domElement);ve.enableDamping=!0;ve.dampingFactor=.065;ve.minDistance=6;ve.maxDistance=450;ve.maxPolarAngle=Math.PI*.78;ve.target.set(...Fn.overview.target);Pe.position.set(...Fn.overview.position);const Jl=new Qi(14084607,3425618,1.05);Be.add(Jl);const ti=new ra(16771792,3.6);ti.position.set(-35,44,-100);ti.castShadow=!0;ti.shadow.mapSize.set(2048,2048);Object.assign(ti.shadow.camera,{left:-115,right:115,top:110,bottom:-100,near:1,far:310});ti.shadow.bias=-3e-4;ti.shadow.normalBias=.09;Be.add(ti);const Ac=new ra(9548760,.9);Ac.position.set(50,40,-60);Be.add(Ac);const Av=new fe(950,32,16),Sr=new Oe({side:an,depthWrite:!1,uniforms:{top:{value:new zt("#7393b2")},bottom:{value:new zt("#d0d7da")},time:{value:0},sunVisibility:{value:1}},vertexShader:"varying vec3 vWorld; void main(){ vWorld=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vWorld; uniform vec3 top; uniform vec3 bottom;uniform float time;uniform float sunVisibility;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}void main(){vec3 n=normalize(vWorld);float h=max(n.y,0.);vec3 col=mix(bottom,top,pow(h,.5));vec2 uv=n.xz/(n.y+.35)*2.+vec2(time*.003,0.);float v=noise(uv)*.55+noise(uv*2.1)*.28+noise(uv*4.3)*.14;float cloud=smoothstep(.42,.73,v)*smoothstep(0.,.25,h);col=mix(col,bottom*1.13,cloud*.85);float sunAngle=dot(n,normalize(vec3(-35.,44.,-100.)));float disc=smoothstep(.99982,.99994,sunAngle);float halo=pow(max(sunAngle,0.),180.)*.32;col+=vec3(1.,.83,.55)*(disc*4.+halo)*sunVisibility*(1.-cloud*.35);gl_FragColor=vec4(col,1.);}"}),Rv=new Qt(Av,Sr);Be.add(Rv);const jr=tv(Be),gn=$1(Be),wr=ev(Be),Rc=Tv(Be,gn);Rc.setLight("day");const Cc=wv(jr);Cc.setLight("day");const mf=new oe,gf=[];for(let i=0;i<1200;i++){const t=Math.random()*Math.PI*2,e=Math.random()*.9+.1,n=750;gf.push(Math.cos(t)*n*Math.sqrt(1-e*e),e*n,Math.sin(t)*n*Math.sqrt(1-e*e))}mf.setAttribute("position",new Yt(gf,3));const _f=new xi(mf,new si({color:14739967,fog:!1,size:1.4,transparent:!0,opacity:0,depthWrite:!1}));Be.add(_f);const ea=document.createElement("canvas");ea.width=ea.height=32;const Pc=ea.getContext("2d"),ca=Pc.createRadialGradient(16,16,0,16,16,16);ca.addColorStop(0,"#fff");ca.addColorStop(.23,"#ffffffed");ca.addColorStop(1,"#ffffff00");Pc.fillStyle=ca;Pc.fillRect(0,0,32,32);const Zr=new oe,Dc=4300,Un=new Float32Array(Dc*3);for(let i=0;i<Un.length;i+=3)Un[i]=(Math.random()-.5)*180,Un[i+1]=Math.random()*110-20,Un[i+2]=(Math.random()-.5)*180;Zr.setAttribute("position",new Je(Un,3));Zr.setDrawRange(0,1505);const vf=new xi(Zr,new si({map:new ze(ea),color:15857407,size:.18,transparent:!0,opacity:.68,depthWrite:!1}));Be.add(vf);const ha=matchMedia("(prefers-reduced-motion: reduce)").matches;let Fe=!ha,ua=!0,ts=35,_n=!1,En=null,kr=!1,on=null,Sn=0;mt("#motion-toggle").checked=Fe;let Re=!1,Li=null,is=null,Ce=!1,es=null,Ii=null;for(const[i,t]of Br.entries()){const e=document.createElement("button");e.className="object-item",e.dataset.object=t.id,e.innerHTML=`<span class="number">${String(i+1).padStart(2,"0")}</span><span>${t.name}</span>`,e.onclick=()=>da(t.id),mt("#object-list").appendChild(e)}const Ks=document.createElement("div");Ks.id="grounds-labels";Ks.setAttribute("aria-label","校地地图标记");document.body.appendChild(Ks);const Cv=[["boathouse","船屋 · 黑湖岸",Ve.boathouse],["quidditch","魁地奇球场",Ve.quidditch],["hagrid","海格小屋 · 禁林边缘",Ve.hagrid],["owlery","猫头鹰棚屋",Ve.owlery],["hogsmeade","霍格莫德 · 黑湖西南岸",Ve.hogsmeade]].map(([i,t,e])=>{const n=document.createElement("button");return n.textContent=t,n.onclick=()=>da(i),Ks.appendChild(n),{button:n,point:new I(...e)}});let Ql=!1;const pr=new I;function Pv(){if(Ks.hidden=!Ql||Re||Ce||en.busy,!Ks.hidden)for(const{button:i,point:t}of Cv)pr.copy(t).project(Pe),i.hidden=Math.abs(pr.x)>.85||Math.abs(pr.y)>.84,i.style.left=(pr.x*.5+.5)*innerWidth+"px",i.style.top=(-pr.y*.5+.5)*innerHeight+"px"}mt("#explore-mobile").onclick=()=>{const i=document.body.classList.toggle("catalog-open");mt("#explore-mobile").setAttribute("aria-expanded",String(i))};function Oi(i){document.body.classList.toggle("pitch-view",i==="pitch"),Ql=i==="map",document.body.classList.toggle("map-view",Ql),document.querySelectorAll("[data-view]").forEach(t=>{t.classList.toggle("active",t.dataset.view===i),t.setAttribute("aria-pressed",String(t.dataset.view===i))})}function $s(i,t,e=1.6){on={start:performance.now(),duration:ha?.01:e,p0:Pe.position.clone(),p1:new I(...i),t0:ve.target.clone(),t1:new I(...t)}}function Lc(){for(const i of gn.values())i.traverse(t=>{t.isMesh&&t.material.emissive&&(t.material.emissive.copy(t.userData.originalEmissive),t.material.emissiveIntensity=t.userData.originalIntensity)})}function fa(){kr=!1,Be.fog.density=.0032,document.body.classList.remove("inspecting");for(const i of gn.values())i.visible=!0;jr.visible=!0,wr.visible=!0,mt("#return-btn").hidden=!0,mt("#inspect-btn").innerHTML="单体鉴赏 <span>↗</span>"}function zi(){fa(),Lc(),En=null,mt("#detail").hidden=!0,document.querySelectorAll("[data-object]").forEach(i=>i.classList.remove("active"))}function Hr(){if(Xn.active){Xn.stop();return}if(en.busy)return;if(Ce){Sf();return}if(Re){Mf();return}zi(),_n=!1,Oi("overview");const i=innerWidth<650;$s(Fn[i?"mobile":"overview"].position,Fn[i?"mobile":"overview"].target)}function tc(i,t=!1){const e=new oi().setFromObject(i),n=e.getCenter(new I),s=e.getSize(new I),r=Math.max(s.x,s.y,s.z),o=Math.min(Pe.fov*An.DEG2RAD,2*Math.atan(Math.tan(Pe.fov*An.DEG2RAD/2)*Pe.aspect)),a=r/(2*Math.tan(o/2))*(t?1.35:1.55),l=new I(.6,.24,1).normalize(),c=n.clone().addScaledVector(l,a);innerWidth>650?n.x+=r*.17:n.y-=r*.67,$s(c.toArray(),n.toArray())}function da(i,t){document.body.classList.remove("catalog-open"),mt("#explore-mobile").setAttribute("aria-expanded","false"),fa(),Lc(),En=i,_n=!1,Oi("");const e=gn.get(i),n=e.userData.info;e.traverse(s=>{s.isMesh&&s.material.emissive&&(s.material.emissive.set(7641514),s.material.emissiveIntensity=.26)}),mt("#detail").hidden=!1,mt("#detail-enter-hall").hidden=i!=="hall",mt("#detail-view-pitch").hidden=i!=="quidditch",mt("#environment").hidden=!0,mt("#environment-btn").setAttribute("aria-expanded","false"),mt("#detail-category").textContent=n.category,mt("#detail-title").textContent=n.name,mt("#detail-en").textContent=n.en,mt("#detail-desc").textContent=n.desc,mt("#detail-meta").innerHTML=`<dt>主要材质</dt><dd>${n.material}</dd><dt>建筑细节</dt><dd>${n.feature}</dd>`,document.querySelectorAll("[data-object]").forEach(s=>s.classList.toggle("active",s.dataset.object===i)),i==="hogsmeade"?$s(Fn.village.position,Fn.village.target):tc(e)}mt("#inspect-btn").onclick=()=>{if(En){if(kr){fa(),tc(gn.get(En));return}kr=!0,Be.fog.density=8e-4,document.body.classList.add("inspecting");for(const[i,t]of gn)t.visible=i===En;jr.visible=!1,wr.visible=!1,Lc(),mt("#return-btn").hidden=!1,mt("#inspect-btn").textContent="退出单体鉴赏",tc(gn.get(En),!0)}};mt("#return-btn").onclick=()=>{fa(),En&&da(En)};mt("#close-detail").onclick=Hr;document.querySelectorAll("[data-view]").forEach(i=>i.onclick=()=>{if(zi(),_n=i.dataset.view==="flight",Oi(i.dataset.view),Fn[i.dataset.view]&&i.dataset.view!=="overview"){const t=Fn[i.dataset.view],e=innerWidth<650&&["map","lakeside","village"].includes(i.dataset.view)?new I(...t.position).sub(new I(...t.target)).multiplyScalar(1.75).add(new I(...t.target)).toArray():t.position;$s(e,t.target)}else _n?$s(Fn.overview.position,Fn.overview.target):Hr()});mt("#reset-btn").onclick=Hr;function Dv(){Re||(zi(),_n=!1,on=null,ve.enabled=!1,Re=!0,Li||(Li=fv(ue,ue.domElement,Mf)),Li.activate(),mt("#scene").setAttribute("aria-label","可自由漫游的霍格沃茨大礼堂"),document.body.classList.add("inside-hall"),mt("#hall-ui").hidden=!1,mt("#environment").hidden=!0,mt("#environment-btn").setAttribute("aria-expanded","false"),mt("#hover-label").style.display="none",mt(".brand small").textContent="A MAGICAL FEAST",mt("#hall-animation").textContent=Fe?"暂停魔法":"继续魔法",mt("#hall-animation").setAttribute("aria-pressed",String(Fe)),ue.domElement.style.cursor="grab")}function Lv(){Re&&(Li.deactivate(),Re=!1,ve.enabled=!0,mt("#scene").setAttribute("aria-label","可交互的三维霍格沃茨雪景"),Pe.position.copy(is.position),ve.target.copy(is.target),ue.toneMappingExposure=is.exposure,ve.update(),document.body.classList.remove("inside-hall"),mt("#hall-ui").hidden=!0,mt(".brand small").textContent="AN IMMERSIVE WINTER",Oi(""))}mt("#detail-view-pitch").onclick=()=>{zi(),_n=!1,Oi("pitch");const[i,t,e]=Ve.quidditch;$s([i+10,t+18,e-18],[i-8,t+6,e+12],2.2)};mt("#enter-hall").onclick=yf;mt("#detail-enter-hall").onclick=yf;mt("#hall-animation").onclick=()=>{Fe=!Fe,mt("#motion-toggle").checked=Fe,mt("#hall-animation").textContent=Fe?"暂停魔法":"继续魔法",mt("#hall-animation").setAttribute("aria-pressed",String(Fe))};function xf(){en.busy||mt("#house-dialog").showModal()}for(const i of[...pf,...df]){const t=document.createElement("article");t.className="house-destination",t.style.setProperty("--house-accent",i.accent),t.innerHTML=`<img src="./${i.id}-reference.png" alt="${i.name}参考图"><div><p class="house-location">${i.location}</p><h3>${i.name}<small>${i.english}</small></h3><p class="house-description">${i.description}</p><span class="house-entry-note">${i.entry}</span><button data-house="${i.id}">进入${i.name} <span>↗</span></button>${i.source?`<a href="${i.source}" target="_blank" rel="noopener noreferrer">位置依据 ↗</a>`:""}</div>`,t.querySelector("button").onclick=()=>Nv(i.id),mt("#house-destinations").appendChild(t)}mt("#house-nav").onclick=xf;mt("#room-switch").onclick=xf;mt("#house-close").onclick=()=>mt("#house-dialog").close();mt("#house-dialog").onclick=i=>{i.target===mt("#house-dialog")&&mt("#house-dialog").close()};function Iv(i){zi(),_n=!1,on=null,ve.enabled=!1,Ii||(Ii=xv(ue,ue.domElement)),Ii.activate(i),Ce=!0,es=i;const t=Go(i);document.body.classList.add("inside-room"),document.body.dataset.house=i,document.body.style.setProperty("--room-accent",t.accent),mt("#room-ui").hidden=!1,mt("#environment").hidden=!0,mt("#environment-btn").setAttribute("aria-expanded","false"),mt("#hover-label").style.display="none",mt("#room-name").textContent=t.name,mt("#room-location").textContent=t.location,mt("#room-subtitle").textContent=t.subtitle,mt(".brand small").textContent=t.english+(t.source?" COMMON ROOM":""),mt("#scene").setAttribute("aria-label",t.name+"，支持自由漫游"),mt("#room-animation").textContent=Fe?"暂停氛围":"继续氛围",mt("#room-animation").setAttribute("aria-pressed",String(Fe)),ue.domElement.style.cursor="grab"}function Uv(){Ce&&(Ii.deactivate(),Ce=!1,es=null,ve.enabled=!0,Pe.position.copy(is.position),ve.target.copy(is.target),ue.toneMappingExposure=is.exposure,ve.update(),document.body.classList.remove("inside-room"),delete document.body.dataset.house,mt("#room-ui").hidden=!0,mt(".brand small").textContent="AN IMMERSIVE WINTER",mt("#scene").setAttribute("aria-label","可交互的三维霍格沃茨雪景"),Oi(""))}const en=Mv({camera:Pe,controls:ve,reduced:ha,isInside:()=>Re||Ce,onStart:()=>{!Re&&!Ce&&(is={position:Pe.position.clone(),target:ve.target.clone(),exposure:ue.toneMappingExposure}),_n=!1,on=null,zi(),mt("#environment").hidden=!0,mt("#hover-label").style.display="none"},onEnter:i=>i==="hall"?Dv():Iv(i),onLeave:()=>{Re&&Lv(),Ce&&Uv(),ve.enabled=!1}});function yf(){en.go("hall")}function Nv(i){mt("#house-dialog").close(),en.go(i)}function Mf(){en.exit()}function Sf(){en.exit()}mt("#room-exit").onclick=Sf;mt("#room-animation").onclick=()=>{Fe=!Fe,mt("#motion-toggle").checked=Fe,mt("#room-animation").textContent=Fe?"暂停氛围":"继续氛围",mt("#room-animation").setAttribute("aria-pressed",String(Fe))};mt("#environment-btn").onclick=()=>{const i=mt("#environment").hidden;mt("#environment").hidden=!i,mt("#environment-btn").setAttribute("aria-expanded",String(i))};mt("#close-environment").onclick=()=>{mt("#environment").hidden=!0,mt("#environment-btn").setAttribute("aria-expanded","false")};function wf(i){ua=i,vf.visible=i&&ts>0,mt("#snow-btn span").textContent=i?"飘雪中":"飘雪关闭",mt("#snow-btn").setAttribute("aria-pressed",String(i))}mt("#snow-btn").onclick=()=>wf(!ua);mt("#snow-density").oninput=i=>{ts=Number(i.target.value),mt("#snow-value").textContent=ts+"%",Zr.setDrawRange(0,Math.round(Dc*ts/100)),wf(ts>0)};mt("#motion-toggle").onchange=i=>{Fe=i.target.checked};const Fv={day:{fog:10991815,top:"#7393b2",bottom:"#d0d7da",sun:16774108,sunPower:3.6,ambient:1.05,exposure:1.05,windows:.08},dusk:{fog:7959946,top:"#46566f",bottom:"#bea090",sun:16758649,sunPower:2.4,ambient:.65,exposure:1.05,windows:2.1},night:{fog:528155,top:"#030710",bottom:"#172334",sun:11717615,sunPower:1.9,ambient:.22,exposure:.9,windows:1.3}};let bf="day";function ec(i){bf=i,ti.position.set(...i==="night"?[-100,90,75]:[-35,44,-100]),Sr.uniforms.sunVisibility.value=i==="night"?0:i==="dusk"?.55:1,Cc.setLight(i),Rc.setLight(i),Ac.intensity=i==="night"?.26:.9,Jl.groundColor.set(i==="night"?1053726:3425618),jr.userData.lake.setLight(i);const t=Fv[i];Be.fog.color.set(t.fog),Be.background.set(t.fog),Sr.uniforms.top.value.set(t.top),Sr.uniforms.bottom.value.set(t.bottom),ti.color.set(t.sun),ti.intensity=t.sunPower,Jl.intensity=t.ambient,ue.toneMappingExposure=t.exposure,_f.material.opacity=i==="night"?.85:0;for(const e of gn.values())e.traverse(n=>{var s;n.isMesh&&((s=n.userData.originalEmissive)==null?void 0:s.getHex())===15119479&&(n.userData.originalIntensity=t.windows,n.material.emissiveIntensity=t.windows)});document.querySelectorAll("[data-light]").forEach(e=>{e.classList.toggle("active",e.dataset.light===i),e.setAttribute("aria-pressed",String(e.dataset.light===i))})}document.querySelectorAll("[data-light]").forEach(i=>i.onclick=()=>ec(i.dataset.light));mt("#reference-btn").onclick=()=>{const i=!Ce&&!Re&&(document.querySelector('[data-view="village"]').classList.contains("active")||["hogsmeade","broomsticks","honeydukes","zonkos","hogshead","shack"].includes(En)),t=!Ce&&!Re&&En==="hagrid",e=!Ce&&!Re&&["central","astronomy","bell","hall","courtyard","library","gate"].includes(En),n=!Ce&&!Re&&(En==="quidditch"||document.body.classList.contains("pitch-view")),s=mt("#reference-dialog img");s.src="./"+(i?"hogsmeade-reference.png":Ce?""+es+"-reference.png":Re?"hall-reference.png":n?"quidditch-reference.png":t?"hagrid-blueprint.png":e?"castle-blueprint.png":"reference.png"),s.alt=i?"用户提供的霍格莫德雪景参考图":Ce?Go(es).name+"休息室参考图":Re?"用户提供的霍格沃茨大礼堂参考图":n?"用户提供的魁地奇球场细节参考图":t?"用户提供的海格小屋建筑参考图":e?"用户提供的霍格沃茨城堡建筑参考图":"用户提供的霍格沃茨冬日城堡参考图",mt("#reference-dialog p").textContent=i?"依据用户参考图原创建模；标志店铺依据 HarryPotter.com 官方百科，具体街道与相对距离为场景补全。":Ce?Go(es).location+"。"+Go(es).description:Re?"依据参考图原创建模：长桌、高窗、悬浮烛群、南瓜灯与暖色石墙。室内可以沿过道自由漫游。":n?"参照球场实景细化亭塔比例、学院棋盘格布幔、连续阶梯看台及金色球环，保留整个校区的冬日环境。":t?"参考圆形石屋、分层屋顶、石烟囱和门窗比例；小屋后方为禁林，前方保留菜园与小路。":e?"参考塔楼窗列、檐口托座、屋顶老虎窗与围合回廊。图示尺寸作为比例参考，未作精确测绘复刻。":"保留尖塔群的高低关系、冷灰石材与覆雪氛围。依据参考图原创建模，背面与遮挡部分为合理补全。",mt("#reference-dialog").showModal()};mt("#close-reference").onclick=()=>mt("#reference-dialog").close();mt("#reference-dialog").onclick=i=>{i.target===mt("#reference-dialog")&&mt("#reference-dialog").close()};mt("#fullscreen-btn").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{mt(".controls-hint").textContent="此浏览器不支持全屏，仍可拖动探索"}};document.addEventListener("fullscreenchange",()=>mt("#fullscreen-btn").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"进入全屏"));const Xn=Sv({scene:Be,camera:Pe,controls:ve,canvas:ue.domElement,buildings:gn,onStart:()=>{zi(),_n=!1,on=null},onExit:()=>ve.update()});mt("#first-flight-btn").onclick=()=>{!Re&&!Ce&&!en.busy&&Xn.start()};const Ov=Ev();let lu="day";const gi=bv({camera:Pe,controls:ve,scene:Be,reduced:ha,onStart:()=>{lu=bf,zi(),_n=!1,on=null,Oi(""),ec("night"),mt("#environment").hidden=!0},onFinish:()=>en.go("hall"),onCancel:()=>ec(lu)});mt("#arrival-start").onclick=()=>{!Re&&!Ce&&!en.busy&&!Xn.active&&gi.start()};const cu=new oa,hu=new ft;function Ef(i){var s;hu.set(i.clientX/innerWidth*2-1,-i.clientY/innerHeight*2+1),cu.setFromCamera(hu,Pe);const t=[...gn.values()].filter(r=>r.visible),e=cu.intersectObjects(t,!0)[0];if(!e)return null;let n=e.object;for(;n.parent&&n.parent!==Be;)n=n.parent;return(s=n.userData.info)==null?void 0:s.id}let ns=null;ue.domElement.addEventListener("pointerdown",i=>{Re||Ce||en.busy||Xn.active||gi.active||(ns={x:i.clientX,y:i.clientY},on=null,_n&&(_n=!1,Oi("")))});ue.domElement.addEventListener("pointerup",i=>{if(!(Re||Ce||en.busy||Xn.active||gi.active)){if(ns&&Math.hypot(i.clientX-ns.x,i.clientY-ns.y)<5){const t=Ef(i);t&&da(t)}ns=null}});ue.domElement.addEventListener("pointermove",i=>{if(Re||Ce||en.busy||Xn.active||gi.active)return;if(ns||i.pointerType==="touch"){mt("#hover-label").style.display="none";return}const t=Ef(i);ue.domElement.style.cursor=t?"pointer":"grab",mt("#hover-label").style.display=t?"block":"none",t&&(mt("#hover-label").textContent=gn.get(t).userData.info.name+" · 点击探索",mt("#hover-label").style.left=Math.min(i.clientX+16,innerWidth-180)+"px",mt("#hover-label").style.top=i.clientY+16+"px")});ue.domElement.addEventListener("pointerleave",()=>{mt("#hover-label").style.display="none",ns=null});ue.domElement.addEventListener("wheel",()=>{en.busy||(on=null)},{passive:!0});addEventListener("keydown",i=>{i.defaultPrevented||Xn.active||gi.active||(i.key==="Escape"&&!mt("#reference-dialog").open&&!mt("#house-dialog").open&&(mt("#environment").hidden=!0,Hr()),!en.busy&&i.key==="r"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&(Ce?Ii.reset():Re?Li.reset():Hr()))});addEventListener("resize",()=>{Pe.aspect=innerWidth/innerHeight,Pe.updateProjectionMatrix(),ue.setSize(innerWidth,innerHeight),Li&&Li.resize(),Ii&&Ii.resize()});let uu=performance.now(),fu=!1;const br=[];function Tf(i){requestAnimationFrame(Tf);const t=Math.min((i-uu)/1e3,.05);if(uu=i,gi.update(t),Ov.update({position:Pe.position,inside:Re||Ce,onBoat:gi.onBoat,time:Sn}),!Xn.active&&!gi.active&&en.update(t),Pv(),Rc.update(Sn,kr),Ce){Ii.render(t,Fe);return}if(Re){Li.render(t,Fe);return}if(Fe&&(Sn+=t,Cc.update(Sn),gn.get("quidditch").userData.update(Sn),jr.userData.lake.update(Sn),Sr.uniforms.time.value=Sn,wr.position.set(Math.sin(Sn*.13)*30,33+Math.sin(Sn*.25)*4,Math.cos(Sn*.13)*23),wr.rotation.y=-Sn*.13,wr.rotation.z=Math.sin(Sn*.4)*.08,ua)){for(let e=0;e<Math.round(Dc*ts/100)*3;e+=3)Un[e]+=t*(.5+Math.sin(Sn*.5+Un[e+1]*.1)*.25),Un[e+1]-=t*(1.1+e%7*.16),Un[e+1]<-20&&(Un[e+1]=90),Un[e]>90&&(Un[e]=-90);Zr.attributes.position.needsUpdate=!0}if(Xn.active){Xn.update(t,Fe),ue.render(Be,Pe);return}if(on){const e=Math.min((i-on.start)/(on.duration*1e3),1),n=e*e*(3-2*e);Pe.position.lerpVectors(on.p0,on.p1,n),ve.target.lerpVectors(on.t0,on.t1,n),e===1&&(on=null)}else if(_n){const e=Pe.position.clone().sub(ve.target);e.applyAxisAngle(new I(0,1,0),t*.075),Pe.position.copy(ve.target).add(e)}!en.busy&&!gi.active&&ve.update(),mt("#compass-needle").style.transform=`rotate(${-ve.getAzimuthalAngle()*180/Math.PI}deg)`,ue.render(Be,Pe),fu||(fu=!0,mt("#loading").style.opacity=0,setTimeout(()=>mt("#loading").hidden=!0,850)),br.push(1/Math.max(t,.001)),br.length>60&&br.shift()}innerWidth<650&&(Pe.position.set(...Fn.mobile.position),ve.target.set(...Fn.mobile.target));ve.update();requestAnimationFrame(Tf);window.sceneDiagnostics=()=>({inHall:Re,inRoom:Ce,roomId:es,models:[...gn.keys()],selected:En,isolated:kr,snowing:ua,snowDensity:ts,animateWorld:Fe,flight:_n,camera:Pe.position.toArray(),target:ve.target.toArray(),drawCalls:ue.info.render.calls,triangles:ue.info.render.triangles,fps:Math.round(br.reduce((i,t)=>i+t,0)/br.length),visibleModels:[...gn].filter(([,i])=>i.visible).map(([i])=>i)});
