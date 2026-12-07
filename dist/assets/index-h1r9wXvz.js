(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,R=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,z(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n){return(1-n)*e+n*t}function st(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ct(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lt(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ut(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pt.copy(this).projectOnVector(e),this.sub(pt)}reflect(e){return this.sub(pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pt=new H,mt=new ft,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ht.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ht.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ht=new U,gt=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_t=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vt(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xt(e.r),e.g=xt(e.g),e.b=xt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?R:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:R,toXYZ:gt,fromXYZ:_t,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:gt,fromXYZ:_t,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var yt=vt();function bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var St,Ct=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{St===void 0&&(St=Ke(`canvas`)),St.width=e.width,St.height=e.height;let t=St.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=St}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bt(t[e]/255)*255):t[e]=bt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wt=0,Tt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Et(r[t].image)):e.push(Et(r[t]))}else e=Et(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ct.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Dt=0,Ot=new H,kt=class r extends et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=it(),this.name=``,this.source=new Tt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ot).x}get height(){return this.source.getSize(Ot).y}get depth(){return this.source.getSize(Ot).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=300,kt.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new kt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mt=class extends jt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nt=class extends kt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pt=class extends kt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ft=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/It.setFromMatrixColumn(e,0).length(),i=1/It.setFromMatrixColumn(e,1).length(),a=1/It.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rt,e,zt)}lookAt(e,t,n){let r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bt.crossVectors(n,Ht),Bt.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bt.crossVectors(n,Ht)),Bt.normalize(),Vt.crossVectors(Ht,Bt),r[0]=Bt.x,r[4]=Vt.x,r[8]=Ht.x,r[1]=Bt.y,r[5]=Vt.y,r[9]=Ht.y,r[2]=Bt.z,r[6]=Vt.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=It.set(r[0],r[1],r[2]).length(),o=It.set(r[4],r[5],r[6]).length(),s=It.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Lt.copy(this);let c=1/a,l=1/o,u=1/s;return Lt.elements[0]*=c,Lt.elements[1]*=c,Lt.elements[2]*=c,Lt.elements[4]*=l,Lt.elements[5]*=l,Lt.elements[6]*=l,Lt.elements[8]*=u,Lt.elements[9]*=u,Lt.elements[10]*=u,t.setFromRotationMatrix(Lt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},It=new H,Lt=new Ft,Rt=new H(0,0,0),zt=new H(1,1,1),Bt=new H,Vt=new H,Ht=new H,Ut=new Ft,Wt=new ft,Gt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ut.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ut,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wt.setFromEuler(this),this.setFromQuaternion(Wt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER=`XYZ`;var Kt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},qt=0,Jt=new H,Yt=new ft,Xt=new Ft,Zt=new H,Qt=new H,$t=new H,en=new ft,tn=new H(1,0,0),nn=new H(0,1,0),rn=new H(0,0,1),an={type:`added`},on={type:`removed`},sn={type:`childadded`,child:null},cn={type:`childremoved`,child:null},ln=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Gt,r=new ft,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new U}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.multiply(Yt),this}rotateOnWorldAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.premultiply(Yt),this}rotateX(e){return this.rotateOnAxis(tn,e)}rotateY(e){return this.rotateOnAxis(nn,e)}rotateZ(e){return this.rotateOnAxis(rn,e)}translateOnAxis(e,t){return Jt.copy(e).applyQuaternion(this.quaternion),this.position.add(Jt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tn,e)}translateY(e){return this.translateOnAxis(nn,e)}translateZ(e){return this.translateOnAxis(rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zt.copy(e):Zt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xt.lookAt(Qt,Zt,this.up):Xt.lookAt(Zt,Qt,this.up),this.quaternion.setFromRotationMatrix(Xt),r&&(Xt.extractRotation(r.matrixWorld),Yt.setFromRotationMatrix(Xt),this.quaternion.premultiply(Yt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,e,$t),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,en,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ln.DEFAULT_UP=new H(0,1,0),ln.DEFAULT_MATRIX_AUTO_UPDATE=!0,ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var W=class extends ln{constructor(){super(),this.isGroup=!0,this.type=`Group`}},un={type:`move`},dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(un)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new W;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pn={h:0,s:0,l:0},mn={h:0,s:0,l:0};function hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yt.workingColorSpace){if(e=at(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hn(i,r,e+1/3),this.g=hn(i,r,e),this.b=hn(i,r,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=fn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}copyLinearToSRGB(e){return this.r=xt(e.r),this.g=xt(e.g),this.b=xt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return yt.workingToColorSpace(_n.copy(this),e),Math.round(V(_n.r*255,0,255))*65536+Math.round(V(_n.g*255,0,255))*256+Math.round(V(_n.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,i=_n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ze){yt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(mn);let n=ot(pn.h,mn.h,t),r=ot(pn.s,mn.s,t),i=ot(pn.l,mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new gn;gn.NAMES=fn;var vn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new gn(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},yn=class extends ln{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new H,xn=new H,Sn=new H,Cn=new H,wn=new H,Tn=new H,En=new H,Dn=new H,On=new H,kn=new H,An=new At,jn=new At,Mn=new At,Nn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bn.subVectors(r,t),xn.subVectors(n,t),Sn.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(xn),s=bn.dot(Sn),c=xn.dot(xn),l=xn.dot(Sn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cn.x),s.addScaledVector(a,Cn.y),s.addScaledVector(o,Cn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return An.setScalar(0),jn.setScalar(0),Mn.setScalar(0),An.fromBufferAttribute(e,t),jn.fromBufferAttribute(e,n),Mn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(An,i.x),a.addScaledVector(jn,i.y),a.addScaledVector(Mn,i.z),a}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),xn.subVectors(e,t),bn.cross(xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),bn.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wn.subVectors(r,n),Tn.subVectors(i,n),Dn.subVectors(e,n);let s=wn.dot(Dn),c=Tn.dot(Dn);if(s<=0&&c<=0)return t.copy(n);On.subVectors(e,r);let l=wn.dot(On),u=Tn.dot(On);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wn,a);kn.subVectors(e,i);let f=wn.dot(kn),p=Tn.dot(kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return En.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(En,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wn,a).addScaledVector(Tn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,In):In.fromBufferAttribute(r,t),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ln.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ln.copy(e.boundingBox)),Ln.applyMatrix4(e.matrixWorld),this.union(Ln)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wn),Gn.subVectors(this.max,Wn),Rn.subVectors(e.a,Wn),zn.subVectors(e.b,Wn),Bn.subVectors(e.c,Wn),Vn.subVectors(zn,Rn),Hn.subVectors(Bn,zn),Un.subVectors(Rn,Bn);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-Un.z,Un.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,Un.z,0,-Un.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-Un.y,Un.x,0];return!Jn(t,Rn,zn,Bn,Gn)||(t=[1,0,0,0,1,0,0,0,1],!Jn(t,Rn,zn,Bn,Gn))?!1:(Kn.crossVectors(Vn,Hn),t=[Kn.x,Kn.y,Kn.z],Jn(t,Rn,zn,Bn,Gn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new H,new H,new H,new H,new H,new H,new H,new H],In=new H,Ln=new Pn,Rn=new H,zn=new H,Bn=new H,Vn=new H,Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H;function Jn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qn.fromArray(e,a);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),s=t.dot(qn),c=n.dot(qn),l=r.dot(qn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Yn=new H,Xn=new dt,Zn=0,Qn=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXY(t,Xn.x,Xn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.array):Math.round(e*t)}},$n=class extends Qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},er=class extends Qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tr=class extends Qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},nr=new Pn,rr=new H,ir=new H,ar=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(ir)),this.expandByPoint(rr.copy(e.center).sub(ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},or=0,sr=new Ft,cr=new ln,lr=new H,ur=new Pn,dr=new Pn,fr=new H,pr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?er:$n)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sr.makeRotationFromQuaternion(e),this.applyMatrix4(sr),this}rotateX(e){return sr.makeRotationX(e),this.applyMatrix4(sr),this}rotateY(e){return sr.makeRotationY(e),this.applyMatrix4(sr),this}rotateZ(e){return sr.makeRotationZ(e),this.applyMatrix4(sr),this}translate(e,t,n){return sr.makeTranslation(e,t,n),this.applyMatrix4(sr),this}scale(e,t,n){return sr.makeScale(e,t,n),this.applyMatrix4(sr),this}lookAt(e){return cr.lookAt(e),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ur.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,ur.min),this.boundingBox.expandByPoint(fr),fr.addVectors(this.boundingBox.max,ur.max),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(ur.min),this.boundingBox.expandByPoint(ur.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ur.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(ur.min,dr.min),ur.expandByPoint(fr),fr.addVectors(ur.max,dr.max),ur.expandByPoint(fr)):(ur.expandByPoint(dr.min),ur.expandByPoint(dr.max))}ur.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fr.fromBufferAttribute(a,t),o&&(lr.fromBufferAttribute(e,t),fr.add(lr)),r=Math.max(r,n.distanceToSquared(fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Qn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new dt,p=new dt,m=new dt,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Qn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fr.fromBufferAttribute(e,t),fr.normalize(),e.setXYZ(t,fr.x,fr.y,fr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qn(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=new H,hr=new H,gr=new U,_r=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mr.subVectors(n,t).cross(hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gr.getNormalMatrix(e),r=this.coplanarPoint(mr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vr=0,yr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new dt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},br=new H,xr=new H,Sr=new H,Cr=new H,wr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,t),br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xr.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(xr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=Cr.dot(this.direction),s=-Cr.dot(Sr),c=Cr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xr).addScaledVector(Sr,d),f}intersectSphere(e,t){if(e.radius<0)return null;br.subVectors(e.center,this.origin);let n=br.dot(this.direction),r=br.dot(br)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Er=new Ft,Dr=new wr,Or=new ar,kr=new H,Ar=new H,jr=new H,Mr=new H,Nr=new H,Pr=new H,Fr=new H,Ir=new H,G=class extends ln{constructor(e=new pr,t=new Tr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Pr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Nr.fromBufferAttribute(s,e),a?Pr.addScaledVector(Nr,r):Pr.addScaledVector(Nr.sub(t),r))}t.add(Pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Dr.copy(e.ray).recast(e.near),Or.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Or,kr)===null||Dr.origin.distanceToSquared(kr)>(e.far-e.near)**2)||(Er.copy(i).invert(),Dr.copy(e.ray).applyMatrix4(Er),(n.boundingBox===null||Dr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Rr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Rr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Rr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Rr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Lr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ir.copy(s),Ir.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ir);return l<n.near||l>n.far?null:{distance:l,point:Ir.clone(),object:e}}function Rr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ar),e.getVertexPosition(c,jr),e.getVertexPosition(l,Mr);let u=Lr(e,t,n,r,Ar,jr,Mr,Fr);if(u){let e=new H;Nn.getBarycoord(Fr,Ar,jr,Mr,e),i&&(u.uv=Nn.getInterpolatedAttribute(i,s,c,l,e,new dt)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,s,c,l,e,new dt)),o&&(u.normal=Nn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Nn.getNormal(Ar,jr,Mr,t.normal),u.face=t,u.barycoord=e}return u}var zr=class extends kt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Br=new ar,Vr=new dt(.5,.5),Hr=new H,Ur=class{constructor(e=new _r,t=new _r,n=new _r,r=new _r,i=new _r,a=new _r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476+Vr.distanceTo(e.center),Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Hr.x=r.normal.x>0?e.max.x:e.min.x,Hr.y=r.normal.y>0?e.max.y:e.min.y,Hr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wr=new Ft,Gr=class e{constructor(){this.coordinateSystem=Ue,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Wr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ur),n[e].setFromProjectionMatrix(Wr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ur),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Kr=class extends kt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qr=class extends kt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends kt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yr=class extends Jr{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xr=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tr(c,3)),this.setAttribute(`normal`,new tr(l,3)),this.setAttribute(`uv`,new tr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zr=class e extends pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new dt;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new tr(a,3)),this.setAttribute(`normal`,new tr(o,3)),this.setAttribute(`uv`,new tr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new tr(u,3)),this.setAttribute(`normal`,new tr(d,3)),this.setAttribute(`uv`,new tr(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new dt,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class e extends q{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class e extends pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ei=class e extends pr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new dt;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new tr(s,3)),this.setAttribute(`normal`,new tr(c,3)),this.setAttribute(`uv`,new tr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ti=class e extends pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ni=class e extends pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new tr(c,3)),this.setAttribute(`normal`,new tr(l,3)),this.setAttribute(`uv`,new tr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ri(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ai(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ai(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ii(e){let t={};for(let n=0;n<e.length;n++){let r=ri(e[n]);for(let e in r)t[e]=r[e]}return t}function ai(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function oi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function si(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yt.workingColorSpace}var ci={clone:ri,merge:ii},li=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ui=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=li,this.fragmentShader=ui,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ri(e.uniforms),this.uniformsGroups=oi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new dt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new At().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ft().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fi=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},J=class extends yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new gn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pi=class extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mi=class extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _i=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vi=class extends _i{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yi=class extends _i{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bi=class extends _i{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xi=class extends _i{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wi(n,t,g,y,r);i[p]=Si(x,o,_,b,m)}return i}};function Si(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ci(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wi(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Si(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ci(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ti=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hi(t,this.TimeBufferType),this.values=hi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hi(e.times,Array),values:hi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gi(e.settings)&&(n.settings={inTangents:hi(e.settings.inTangents,Array),outTangents:hi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gi(this.settings)&&(Ei(this.settings.inTangents,e),Ei(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gi(this.settings)&&(Di(this.settings.inTangents,e),Di(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gi(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ei(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Di(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ti.prototype.ValueTypeName=``,Ti.prototype.TimeBufferType=Float32Array,Ti.prototype.ValueBufferType=Float32Array,Ti.prototype.DefaultInterpolation=Pe;var Oi=class extends Ti{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName=`bool`,Oi.prototype.ValueBufferType=Array,Oi.prototype.DefaultInterpolation=Ne,Oi.prototype.InterpolantFactoryMethodLinear=void 0,Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}};ki.prototype.ValueTypeName=`color`;var Ai=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}};Ai.prototype.ValueTypeName=`number`;var ji=class extends _i{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},Mi=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ji(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName=`quaternion`,Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Ti{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName=`string`,Ni.prototype.ValueBufferType=Array,Ni.prototype.DefaultInterpolation=Ne,Ni.prototype.InterpolantFactoryMethodLinear=void 0,Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}};Pi.prototype.ValueTypeName=`vector`;var Fi=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new gn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ii=class extends Fi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Li=new Ft,Ri=new H,zi=new H,Bi=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ri.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ri),zi.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zi),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Li,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Li)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vi=new H,Hi=new ft,Ui=new H,Wi=class extends ln{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vi,Hi,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vi,Hi,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vi,Hi,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vi,Hi,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new H,Ki=new dt,qi=new dt,Ji=class extends Wi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Ki,qi),t.subVectors(qi,Ki)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yi=class extends Bi{constructor(){super(new Ji(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xi=class extends Fi{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Yi}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends Bi{constructor(){super(new Ji(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends Fi{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Zi}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$i=class extends Wi{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ea=class extends Bi{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Fi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new ea}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},na=class extends Fi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},ra=-90,ia=1,aa=class extends ln{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ji(ra,ia,e,t);r.layers=this.layers,this.add(r);let i=new Ji(ra,ia,e,t);i.layers=this.layers,this.add(i);let a=new Ji(ra,ia,e,t);a.layers=this.layers,this.add(a);let o=new Ji(ra,ia,e,t);o.layers=this.layers,this.add(o);let s=new Ji(ra,ia,e,t);s.layers=this.layers,this.add(s);let c=new Ji(ra,ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oa=class extends Ji{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sa=`\\[\\]\\.:\\/`,ca=RegExp(`[\\[\\]\\.:\\/]`,`g`),la=`[^\\[\\]\\.:\\/]`,ua=`[^`+sa.replace(`\\.`,``)+`]`,da=`((?:WC+[\\/:])*)`.replace(`WC`,la),fa=`(WCOD+)?`.replace(`WCOD`,ua),pa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,la),ma=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,la),ha=RegExp(`^`+da+fa+pa+ma+`$`),ga=[`material`,`materials`,`bones`,`map`],_a=class{constructor(e,t,n){let r=n||va.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},va=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ca,``)}static parseTrackName(e){let t=ha.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ga.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};va.Composite=_a,va.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},va.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},va.prototype.GetterByBindingType=[va.prototype._getValue_direct,va.prototype._getValue_array,va.prototype._getValue_arrayElement,va.prototype._getValue_toArray],va.prototype.SetterByBindingTypeAndVersioning=[[va.prototype._setValue_direct,va.prototype._setValue_direct_setNeedsUpdate,va.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[va.prototype._setValue_array,va.prototype._setValue_array_setNeedsUpdate,va.prototype._setValue_array_setMatrixWorldNeedsUpdate],[va.prototype._setValue_arrayElement,va.prototype._setValue_arrayElement_setNeedsUpdate,va.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[va.prototype._setValue_fromArray,va.prototype._setValue_fromArray_setNeedsUpdate,va.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ya=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,z(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function ba(e,t,n,r){let i=xa(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xa(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Sa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ca(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new gn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new gn(0xffffff)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},wa={basic:{uniforms:ii([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:ii([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new gn(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:ii([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new gn(0)},specular:{value:new gn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:ii([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new gn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:ii([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new gn(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:ii([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:ii([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:ii([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:ii([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:ii([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:ii([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:ii([X.common,X.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:ii([X.lights,X.fog,{color:{value:new gn(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};wa.physical={uniforms:ii([wa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new gn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new gn(0)},specularColor:{value:new gn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Ta={r:0,b:0,g:0},Ea=new Ft,Da=new U;Da.set(-1,0,0,0,1,0,0,0,1);function Oa(e,t,n,r,i,a){let o=new gn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new K(1,1,1),new di({name:`BackgroundCubeMaterial`,uniforms:ri(wa.backgroundCube.uniforms),vertexShader:wa.backgroundCube.vertexShader,fragmentShader:wa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ea.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Da),l.material.toneMapped=yt.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new $r(2,2),new di({name:`BackgroundMaterial`,uniforms:ri(wa.background.uniforms),vertexShader:wa.background.vertexShader,fragmentShader:wa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yt.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ta,si(e)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ka(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Aa(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ja(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ma(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _r,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Na=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Kr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new K(5,5,5),i=new di({name:`CubemapFromEquirect`,uniforms:ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new aa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pa=256,Fa=3,Ia=20,La=256,Ra=16,za=3,Ba=new H,Va=new gn,Ha=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new aa(1,10,null),this._boxMesh=new G(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ba}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Va));let h=new aa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ya(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pa,st(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ua(e,!1,!1),n=Math.log2(e)-Fa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ua(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ya()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ja()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ga(),this._integrationMaterial=Ka());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ra);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-za)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(La*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qa());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ua(e,t,n){return new Na(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function Wa(e,t,n){return new di({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ga(){return Wa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${La}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ka(){return Wa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ra}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qa(){return Wa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ia}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ja(){return Wa(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ya(){return Wa(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xa(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Na(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ha(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ha(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Za(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qa(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?er:$n)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $a(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function eo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function to(e,t,n){let r=new WeakMap,i=new At;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Nt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new dt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function no(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ro={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function io(e,t,n,r,i,a){let o=new Mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pr;u.setAttribute(`position`,new tr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new tr([0,2,0,0,2,0],2));let d=new fi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new $i(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Mt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Mt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Jr(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ro[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ao=new kt,oo=new Jr(1,1),so=new Yr(1),co=new Nt,lo=new Pt,uo=new Kr,fo=[],po=[],mo=new Float32Array(16),ho=new Float32Array(9),go=new Float32Array(4);function _o(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fo[i];if(a===void 0&&(a=new Float32Array(i),fo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bo(e,t){let n=po[t];n===void 0&&(n=new Int32Array(t),po[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function So(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vo(n,t))return;e.uniform2fv(this.addr,t),yo(n,t)}}function Co(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vo(n,t))return;e.uniform3fv(this.addr,t),yo(n,t)}}function wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vo(n,t))return;e.uniform4fv(this.addr,t),yo(n,t)}}function To(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yo(n,t)}else{if(vo(n,r))return;go.set(r),e.uniformMatrix2fv(this.addr,!1,go),yo(n,r)}}function Eo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yo(n,t)}else{if(vo(n,r))return;ho.set(r),e.uniformMatrix3fv(this.addr,!1,ho),yo(n,r)}}function Do(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yo(n,t)}else{if(vo(n,r))return;mo.set(r),e.uniformMatrix4fv(this.addr,!1,mo),yo(n,r)}}function Oo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vo(n,t))return;e.uniform2iv(this.addr,t),yo(n,t)}}function Ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vo(n,t))return;e.uniform3iv(this.addr,t),yo(n,t)}}function jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vo(n,t))return;e.uniform4iv(this.addr,t),yo(n,t)}}function Mo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function No(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vo(n,t))return;e.uniform2uiv(this.addr,t),yo(n,t)}}function Po(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vo(n,t))return;e.uniform3uiv(this.addr,t),yo(n,t)}}function Fo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vo(n,t))return;e.uniform4uiv(this.addr,t),yo(n,t)}}function Io(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Lo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Io(oo):ao,n.setTexture2D(t||a,i)}function Ro(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lo,i)}function zo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Io(so):uo,n.setTextureCube(t||a,i)}function Bo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||co,i)}function Vo(e){switch(e){case 5126:return xo;case 35664:return So;case 35665:return Co;case 35666:return wo;case 35674:return To;case 35675:return Eo;case 35676:return Do;case 5124:case 35670:return Oo;case 35667:case 35671:return ko;case 35668:case 35672:return Ao;case 35669:case 35673:return jo;case 5125:return Mo;case 36294:return No;case 36295:return Po;case 36296:return Fo;case 35678:case 36198:case 36298:case 36306:case 35682:return Lo;case 35679:case 36299:case 36307:return Ro;case 35680:case 36300:case 36308:case 36293:return zo;case 36289:case 36303:case 36311:case 36292:return Bo}}function Ho(e,t){e.uniform1fv(this.addr,t)}function Uo(e,t){let n=_o(t,this.size,2);e.uniform2fv(this.addr,n)}function Wo(e,t){let n=_o(t,this.size,3);e.uniform3fv(this.addr,n)}function Go(e,t){let n=_o(t,this.size,4);e.uniform4fv(this.addr,n)}function Ko(e,t){let n=_o(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qo(e,t){let n=_o(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jo(e,t){let n=_o(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yo(e,t){e.uniform1iv(this.addr,t)}function Xo(e,t){e.uniform2iv(this.addr,t)}function Zo(e,t){e.uniform3iv(this.addr,t)}function Qo(e,t){e.uniform4iv(this.addr,t)}function $o(e,t){e.uniform1uiv(this.addr,t)}function es(e,t){e.uniform2uiv(this.addr,t)}function ts(e,t){e.uniform3uiv(this.addr,t)}function ns(e,t){e.uniform4uiv(this.addr,t)}function rs(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Io(oo):ao;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function is(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lo,a[e])}function as(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Io(so):uo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function os(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||co,a[e])}function ss(e){switch(e){case 5126:return Ho;case 35664:return Uo;case 35665:return Wo;case 35666:return Go;case 35674:return Ko;case 35675:return qo;case 35676:return Jo;case 5124:case 35670:return Yo;case 35667:case 35671:return Xo;case 35668:case 35672:return Zo;case 35669:case 35673:return Qo;case 5125:return $o;case 36294:return es;case 36295:return ts;case 36296:return ns;case 35678:case 36198:case 36298:case 36306:case 35682:return rs;case 35679:case 36299:case 36307:return is;case 35680:case 36300:case 36308:case 36293:return as;case 36289:case 36303:case 36311:case 36292:return os}}var cs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vo(t.type)}},ls=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ss(t.type)}},us=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ds=/(\w+)(\])?(\[|\.)?/g;function fs(e,t){e.seq.push(t),e.map[t.id]=t}function ps(e,t,n){let r=e.name,i=r.length;for(ds.lastIndex=0;;){let a=ds.exec(r),o=ds.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fs(n,l===void 0?new cs(s,e,t):new ls(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new us(s),fs(n,e)),n=e}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ps(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gs=37297,_s=0;function vs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ys=new U;function bs(e){yt._getMatrix(ys,yt.workingColorSpace,e);let t=`mat3( ${ys.elements.map(e=>e.toFixed(4))} )`;switch(yt.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vs(e.getShaderSource(t),r)}return i}function Ss(e,t){let n=bs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Cs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ws(e,t){let n=Cs[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ts=new H;function Es(){return yt.getLuminanceCoefficients(Ts),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ts.x.toFixed(4)}, ${Ts.y.toFixed(4)}, ${Ts.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ds(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(As).join(`
`)}function Os(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ks(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function As(e){return e!==``}function js(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ms(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ns=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ps(e){return e.replace(Ns,Fs)}function Fs(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ps(n)}var Is=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ls(e){return e.replace(Is,Rs)}function Rs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zs(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Bs={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Vs(e){return Bs[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Hs={302:`ENVMAP_MODE_REFRACTION`};function Us(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Hs[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ws={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Gs(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ws[e.combine]||`ENVMAP_BLENDING_NONE`}function Ks(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Vs(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Us(n),d=Gs(n),f=Ds(n),p=Os(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(As).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(As).join(`
`),g.length>0&&(g+=`
`)):(h=[zs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(As).join(`
`),g=[zs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:ws(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Ss(`linearToOutputTexel`,n.outputColorSpace),Es(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(As).join(`
`)),o=Ps(o),o=js(o,n),o=Ms(o,n),s=Ps(s),s=js(s,n),s=Ms(s,n),o=Ls(o),s=Ls(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hs(i,i.VERTEX_SHADER,v),x=hs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xs(i,b,`vertex`),n=xs(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ms(i,m),w=ks(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_s++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var qs=0,Js=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ys(e),t.set(e,n)),n}},Ys=class{constructor(e){this.id=qs++,this.code=e,this.usedTimes=0}};function Xs(e){return e===1030||e===37490||e===36285}function Zs(e,t,n,r,i,a){let o=new Kt,s=new Js,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=wa[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Xs(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wa[t];n=ci.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ks(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Qs(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function $s(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ec(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||$s),r.length>1&&r.sort(t||ec),i.length>1&&i.sort(t||ec)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function nc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new tc,e.set(t,[i])):n>=r.length?(i=new tc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function rc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new gn};break;case`SpotLight`:n={position:new H,direction:new H,color:new gn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new gn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new gn,groundColor:new gn};break;case`RectAreaLight`:n={color:new gn,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function ic(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ac=0;function oc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sc(e){let t=new rc,n=ic(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Ft,o=new Ft;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(oc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ac++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function cc(e){let t=new sc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function lc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cc(e),t.set(n,[a])):r>=i.length?(a=new cc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var uc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fc=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],pc=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],mc=new Ft,hc=new H,gc=new H;function _c(e,t,n){let i=new Ur,a=new dt,s=new dt,c=new At,l=new pi,u=new mi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:uc,fragmentShader:dc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new pr;y.setAttribute(`position`,new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Mt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Jr(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Na(a.x),p.map.depthTexture=new Yr(a.x,m)):(p.map=new Mt(a.x,a.y),p.map.depthTexture=new Jr(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hc.setFromMatrixPosition(d.matrixWorld),e.position.copy(hc),gc.copy(e.position),gc.add(fc[t]),e.up.copy(pc[t]),e.lookAt(gc),e.updateMatrixWorld(),n.makeTranslation(-hc.x,-hc.y,-hc.z),mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Mt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vc(e,t){function n(){let t=!1,n=new At,r=null,i=new At(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new gn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new At().fromArray(ie),se=new At().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new gn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function yc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new dt,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ke(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?R:yt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=yt.getPrimaries(yt.workingColorSpace),n=t.colorSpace===``?null:yt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=ba(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=ba(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=yt.getPrimaries(yt.workingColorSpace),o=t.colorSpace===``?null:yt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function bc(e,t){function n(n,r=``){let i,a=yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var xc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sc=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new di({vertexShader:xc,fragmentShader:Sc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new $r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Cc,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new dt,k=null,A=null,ee=new Ji;ee.viewport=new At;let j=new Ji;j.viewport=new At;let te=[ee,j],M=new oa,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Mt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Jr(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ji,o.layers.enable(n),o.viewport=new At,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Xr,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new Sa;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Tc=new Ft,Ec=new U;Ec.set(-1,0,0,0,1,0,0,0,1);function Dc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,si(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Tc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ec),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Oc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var kc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ac=null;function jc(){return Ac===null&&(Ac=new zr(kc,16,16,k,g),Ac.name=`DFG_LUT`,Ac.minFilter=o,Ac.magFilter=o,Ac.wrapS=t,Ac.wrapT=t,Ac.generateMipmaps=!1,Ac.needsUpdate=!0),Ac}var Mc=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new At,pe=new At,me=null,he=new gn(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new At(0,0,_e,ve),Ce=new At(0,0,_e,ve),we=!1,Te=new Ur,Ee=new Gr,De=!1,Oe=!1,ke=new Ft,Ae=new H,je=new At,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,Be,Ve,He,We,Ge,Ke,Je,Xe,Ze,$e,et,tt,nt,rt,it,V,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Za(F),Ie.init(),it=new bc(F,Ie),Le=new ja(F,Ie,e,it),I=new vc(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new eo(F),L=new Qs,R=new yc(F,Ie,I,L,Le,it,Re),Be=new Xa(N),Ve=new Ca(F),V=new ka(F,Ve),He=new Qa(F,Ve,Re,V),We=new no(F,He,Ve,V,Re),tt=new to(F,Le,R),Ze=new Ma(L),Ge=new Zs(N,Be,Ie,Le,V,Ze),Ke=new Dc(N,L),Je=new nc,Xe=new lc(Ie),et=new Oa(N,Be,I,We,x,s),$e=new _c(N,We,Le),at=new Oc(F,Re,Le,I),nt=new Aa(F,Ie,Re),rt=new $a(F,Ie,Re),Re.programs=Ge.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Je,N.shadowMap=$e,N.state=I,N.info=Re}S!==1009&&(ne=new io(S,t.width,t.height,o,r,i));let st=new wc(N,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){st.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),et.dispose(),Je.dispose(),Xe.dispose(),R.dispose(),L.dispose(),Be.dispose(),We.dispose(),He.dispose(),V.dispose(),at.dispose(),Ge.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,gt),st.removeEventListener(`sessionend`,_t),vt.stop()};function ct(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),re=!0}function lt(){Ye(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ot(),Re.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function ut(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),L.remove(e)}function pt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;V.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Xe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),De===!0&&Ze.setGlobalState(this.clippingPlanes,t),ie!==null&&$e.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let U=null;function ht(e){U&&U(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new Sa;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){U=e,st.setAnimationLoop(e),e===null?vt.stop():vt.start()},st.addEventListener(`sessionstart`,gt),st.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Xe.get(e,M.length),j.init(t),j.state.textureUnits=R.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ue,t.reversedDepth),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),k=Je.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,N.sortObjects)}bt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ne&&et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ze.beginShadows();let i=j.state.shadowsArray;if($e.render(i,e,t),De===!0&&Ze.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Ne&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(k,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Ne&&et.render(e),xt(k,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),V.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],R.setTextureUnits(j.state.textureUnits),De===!0&&Ze.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=We.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Ze.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Mt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&et.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Ze.setGlobalState(N.clippingPlanes,r),Ct(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ge.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),kt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ms.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Dt(r,t,i,s,h):Et(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,R),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,R),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=jc()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ms.upload(F,Ot(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ms.upload(F,Ot(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function It(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qe(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),V.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}},Nc=class{constructor(e){this.canvas=e,this.renderer=new Mc({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=ze,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.scene=new yn,this.scene.background=new gn(263691),this.scene.fog=new vn(461330,.028),this.camera=new Ji(72,window.innerWidth/window.innerHeight,.06,260),this.camera.position.set(0,1.7,6),this.stage=new W,this.scene.add(this.stage),this.hemi=new Ii(6254490,658708,.35),this.scene.add(this.hemi),this.ambient=new na(2765648,.45),this.scene.add(this.ambient),this.clock=new ya,this._onResize=()=>this.resize(),window.addEventListener(`resize`,this._onResize),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setPixelRatio(e){this.renderer.setPixelRatio(Math.min(e,2))}setExposure(e){this.renderer.toneMappingExposure=e}render(){this.renderer.render(this.scene,this.camera)}dispose(){window.removeEventListener(`resize`,this._onResize),this.renderer.dispose()}},Pc=(e,t,n)=>Math.max(t,Math.min(n,e)),Fc=(e,t,n)=>e+(t-e)*n,Ic=(e,t,n,r)=>Fc(e,t,1-Math.exp(-n*r)),Lc=(e,t,n,r)=>Math.hypot(n-e,r-t),Rc=(e=0,t=1)=>e+Math.random()*(t-e),zc=e=>e[Math.floor(Math.random()*e.length)],Bc=e=>Math.random()<e,Vc=e=>`$${Math.round(e).toLocaleString(`en-US`)}`,Hc=e=>{let t=(e%1440+1440)%1440;return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(Math.floor(t%60)).padStart(2,`0`)}`},Uc=[`Tab`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyE`,`KeyF`,`KeyC`,`KeyQ`],Wc=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.lookX=0,this.lookY=0,this.moveX=0,this.moveY=0,this.sensitivity=1,this.invertY=!1,this.locked=!1,this.enabled=!0,this.onAction=null,this.onEscape=null,this.onLockChange=null,this.touchRun=!1,this.touchCrouch=!1,this.isTouch=matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window,this._bind()}_bind(){window.addEventListener(`keydown`,e=>{Uc.includes(e.code)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.pressed.add(e.code),e.code===`Escape`&&this.onEscape?.(),this.enabled&&this._keyAction(e.code))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.moveX=0,this.moveY=0}),document.addEventListener(`mousemove`,e=>{this.locked&&this.enabled&&(this.lookX+=e.movementX*.0022*this.sensitivity,this.lookY+=e.movementY*.0022*this.sensitivity*(this.invertY?-1:1))}),this.canvas.addEventListener(`mousedown`,()=>{!this.locked&&this.enabled&&this.requestLock()}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.canvas,this.onLockChange?.(this.locked)}),this._bindTouch()}_keyAction(e){let t={KeyE:`interact`,KeyF:`flashlight`,KeyC:`camera`,Tab:`inventory`,KeyV:`camMode`,KeyQ:`secondary`,Space:`jump`,ShiftLeft:`run`,ControlLeft:`crouch`,KeyJ:`journal`,KeyM:`map`,KeyH:`hide`};t[e]&&this.onAction?.(t[e],e)}requestLock(){if(!this.isTouch)try{let e=this.canvas.requestPointerLock?.();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}releaseLock(){try{document.exitPointerLock?.()}catch{}}down(e){return this.keys.has(e)}consumePressed(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}get forward(){return(this.down(`KeyW`)||this.down(`ArrowUp`)?1:0)-(this.down(`KeyS`)||this.down(`ArrowDown`)?1:0)-this.moveY}get strafe(){return(this.down(`KeyD`)||this.down(`ArrowRight`)?1:0)-(this.down(`KeyA`)||this.down(`ArrowLeft`)?1:0)+this.moveX}get shift(){return this.down(`ShiftLeft`)||this.down(`ShiftRight`)||this.touchRun}get ctrl(){return this.down(`ControlLeft`)||this.down(`ControlRight`)||this.touchCrouch}look(e){let t=Pc(this.lookX,-.5,.5),n=Pc(this.lookY,-.5,.5);return this.lookX=0,this.lookY=0,{x:t,y:n}}endFrame(){this.pressed.clear()}_bindTouch(){let e=document.getElementById(`stick`),t=document.getElementById(`stick-knob`),n=document.getElementById(`touch`);if(!e||!n)return;let r=!1,i=0,a=0,o=null,s=t=>{let n=t.changedTouches?t.changedTouches[0]:t,s=e.getBoundingClientRect();i=s.left+s.width/2,a=s.top+s.height/2,r=!0,o=n.identifier??`m`,c(n),t.preventDefault()},c=n=>{if(!r)return;let s=n.changedTouches?[...n.changedTouches]:[n],c=s.find(e=>(e.identifier??`m`)===o)||s[0],l=c.clientX-i,u=c.clientY-a,d=e.getBoundingClientRect().width/2,f=Math.hypot(l,u)||1,p=Math.min(f,d)/d;this.moveX=l/f*p,this.moveY=u/f*p,t.style.transform=`translate(${l/f*p*d*.55}px, ${u/f*p*d*.55}px)`,n.preventDefault()},l=()=>{r=!1,o=null,this.moveX=0,this.moveY=0,t.style.transform=`translate(0,0)`};e.addEventListener(`touchstart`,s,{passive:!1}),e.addEventListener(`touchmove`,c,{passive:!1}),e.addEventListener(`touchend`,l),e.addEventListener(`touchcancel`,l),e.addEventListener(`mousedown`,s);let u=!1,d=0,f=0,p=null,m=e=>{let t=e.changedTouches?e.changedTouches[0]:e;t.clientX<window.innerWidth*.34||e.target.closest?.(`.t-btn, .stick`)||(u=!0,d=t.clientX,f=t.clientY,p=t.identifier??`m`)},h=e=>{if(!u)return;let t=e.changedTouches?[...e.changedTouches]:[e],n=t.find(e=>(e.identifier??`m`)===p)||t[0];this.lookX+=(n.clientX-d)*.004*this.sensitivity,this.lookY+=(n.clientY-f)*.004*this.sensitivity,d=n.clientX,f=n.clientY,e.preventDefault()},g=()=>{u=!1,p=null};document.addEventListener(`touchstart`,m,{passive:!0}),document.addEventListener(`touchmove`,h,{passive:!1}),document.addEventListener(`touchend`,g),document.addEventListener(`touchcancel`,g),n.querySelectorAll(`[data-act]`).forEach(e=>{let t=e.dataset.act;e.addEventListener(`click`,n=>{n.preventDefault(),t===`run`?(this.touchRun=!this.touchRun,e.classList.toggle(`run-on`,this.touchRun)):t===`crouch`?(this.touchCrouch=!this.touchCrouch,e.classList.toggle(`run-on`,this.touchCrouch)):this.onAction?.(t,null)})})}},Gc=class{constructor(e={}){this.ctx=null,this.volume=e.volume??.8,this.dread=0,this.scene=`hotel`,this.ready=!1,this.heartTimer=0,this.heartRate=0,this.creakTimer=6,this.intensity=0,this.muted=!1}init(){if(this.ctx)return this.ctx;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume*.9,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.amb=this.ctx.createGain(),this.amb.gain.value=.75,this.amb.connect(this.master),this.mus=this.ctx.createGain(),this.mus.gain.value=.55,this.mus.connect(this.master);let t=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return this.noiseBuf=n,this._buildAmbience(),this.ready=!0,this.ctx}ensure(){let e=this.init();return e&&e.state===`suspended`&&e.resume(),e}setVolume(e){this.volume=Pc(e,0,1),this.master&&(this.master.gain.value=this.volume*.9)}_buildAmbience(){let e=this.ctx,t=this.amb;this.droneGain=e.createGain(),this.droneGain.gain.value=0,this.droneFilter=e.createBiquadFilter(),this.droneFilter.type=`lowpass`,this.droneFilter.frequency.value=320,this.droneFilter.Q.value=3,this.droneGain.connect(this.droneFilter),this.droneFilter.connect(t);let n=(t,n,r)=>{let i=e.createOscillator();i.type=n,i.frequency.value=t;let a=e.createGain();return a.gain.value=r,i.connect(a),a.connect(this.droneGain),i.start(),{o:i,g:a}};this.droneA=n(41,`sine`,.5),this.droneB=n(61.5,`sine`,.26),this.droneC=n(122.7,`triangle`,.07);let r=e.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0,this.airFilter=e.createBiquadFilter(),this.airFilter.type=`bandpass`,this.airFilter.frequency.value=460,this.airFilter.Q.value=.6,this.airGain=e.createGain(),this.airGain.gain.value=.05,r.connect(this.airFilter),this.airFilter.connect(this.airGain),this.airGain.connect(t),r.start();let i=e.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=90,this.rumbleGain=e.createGain(),this.rumbleGain.gain.value=.12,i.connect(a),a.connect(this.rumbleGain),this.rumbleGain.connect(t),i.start(),this.humGain=e.createGain(),this.humGain.gain.value=0,this.humGain.connect(t);let o=e.createOscillator();o.type=`sawtooth`,o.frequency.value=120;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=240,s.Q.value=9,o.connect(s),s.connect(this.humGain),o.start(),this.droneGain.gain.setTargetAtTime(.16,e.currentTime,1.2)}setScene(e){if(!this.ready)return;this.scene=e;let t=this.ctx.currentTime;e===`mall`?(this.droneA.o.frequency.setTargetAtTime(36,t,2),this.droneB.o.frequency.setTargetAtTime(54.2,t,2),this.airFilter.frequency.setTargetAtTime(620,t,2),this.humGain.gain.setTargetAtTime(.008,t,2)):(this.droneA.o.frequency.setTargetAtTime(41,t,2),this.droneB.o.frequency.setTargetAtTime(61.5,t,2),this.airFilter.frequency.setTargetAtTime(400,t,2),this.humGain.gain.setTargetAtTime(0,t,2))}setDread(e){if(this.dread=Pc(e,0,100),!this.ready)return;let t=this.ctx.currentTime;this.droneGain.gain.setTargetAtTime(.14+this.dread/100*.5,t,.6),this.droneFilter.frequency.setTargetAtTime(220+this.dread*9,t,.8),this.rumbleGain.gain.setTargetAtTime(.1+this.dread/100*.45,t,.5),this.heartRate=this.dread>18?.42+(1-this.dread/100)*.5:0}setIntensity(e){if(this.intensity=Pc(e,0,1),!this.ready)return;let t=this.ctx.currentTime;this.airGain.gain.setTargetAtTime(.04+this.intensity*.1,t,.8)}update(e){this.ready&&(this.heartRate>0&&(this.heartTimer-=e,this.heartTimer<=0&&(this.heartTimer=this.heartRate*(.86+Math.random()*.3),this._heart())),this.creakTimer-=e,this.creakTimer<=0&&(this.creakTimer=Rc(7,19)-this.dread*.05,Math.random()<.65?this.creak():this.distantThud()))}_env(e,t,n,r,i){let a=this.ctx.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),t+r),a.gain.exponentialRampToValueAtTime(1e-4,t+r+i),e.connect(a),a}_tone(e,t,n=`sine`,r=.12,i=0,a=null){let o=this.ensure();if(!o)return;let s=o.currentTime+i,c=o.createOscillator();c.type=n,c.frequency.setValueAtTime(e,s),a&&c.frequency.exponentialRampToValueAtTime(a,s+t),this._env(c,s,r,.008,t).connect(this.sfx),c.start(s),c.stop(s+t+.05)}_noise(e,t,n,r=.1,i=0,a=1,o=0){let s=this.ensure();if(!s)return;let c=s.currentTime+i,l=s.createBufferSource();l.buffer=this.noiseBuf;let u=s.createBiquadFilter();u.type=t,u.frequency.value=n,u.Q.value=a;let d=this._env(l,c,r,.004,e),f=s.createStereoPanner();f.pan.value=Pc(o,-1,1),l.connect(u),u.connect(d),d.connect(f),f.connect(this.sfx),l.start(c),l.stop(c+e+.05)}_heart(){let e=.05+this.dread/100*.13;this._tone(52,.16,`sine`,e,0,38),this._tone(48,.13,`sine`,e*.7,.19,34)}click(){this.ensure(),this._noise(.035,`highpass`,2400,.035),this._tone(880,.04,`square`,.02)}uiHover(){this._tone(420,.03,`sine`,.012)}footstep(e=!1,t=`carpet`){let n=e?.055:.032;t===`tile`||t===`concrete`?(this._noise(.09,`bandpass`,700,n,0,.9),this._tone(110,.06,`triangle`,n*.4,0,70)):this._noise(.11,`lowpass`,380,n,0,.6)}paper(){this._noise(.24,`highpass`,2600,.05)}pickup(){this._tone(520,.08,`sine`,.05),this._tone(780,.13,`sine`,.04,.05)}door(){this._noise(.5,`bandpass`,300,.06,0,1.4),this._tone(72,.3,`triangle`,.05,.32,46)}locked(){this._noise(.06,`bandpass`,480,.07,0,2),this._tone(140,.06,`square`,.03)}keypad(){this._tone(1200,.03,`square`,.022)}keypadFail(){this._tone(220,.18,`square`,.04,0,130)}keypadOk(){this._tone(660,.07,`sine`,.05),this._tone(990,.12,`sine`,.045,.07)}flashlight(){this._noise(.02,`highpass`,3200,.05),this._tone(1500,.02,`square`,.012)}shutter(){this._noise(.05,`highpass`,2e3,.09),this._noise(.12,`bandpass`,800,.06,.05)}stinger(){this.ensure(),this._tone(880,.5,`sawtooth`,.05,0,110),this._noise(.6,`bandpass`,1400,.09,0,1.2),this._tone(48,.8,`sine`,.12,0,32)}stingQuiet(){this._noise(.35,`bandpass`,900,.045,0,2),this._tone(300,.4,`triangle`,.025,0,180)}whisper(e=0){let t=this.ensure();if(!t)return;let n=t.currentTime;for(let t=0;t<4;t++)this._noise(Rc(.18,.4),`bandpass`,Rc(900,2400),.028,t*.14,7,e+Rc(-.2,.2));let r=t.createOscillator();r.type=`sine`,r.frequency.value=Rc(180,260);let i=this._env(r,n,.012,.3,1.4),a=t.createStereoPanner();a.pan.value=e,i.connect(a),a.connect(this.sfx),r.start(n),r.stop(n+1.8)}distantThud(){this._tone(38,.7,`sine`,.07,0,26),this._noise(.4,`lowpass`,200,.03)}creak(){this._noise(Rc(.6,1.4),`bandpass`,Rc(200,430),.032,0,3.5)}doorSlam(){this._noise(.16,`lowpass`,900,.16),this._tone(55,.5,`sine`,.13,0,30)}alarm(){for(let e=0;e<3;e++)this._tone(520,.28,`square`,.035,e*.42,380),this._tone(390,.28,`square`,.028,e*.42+.2)}elevator(){this._tone(58,1.6,`sine`,.07,0,44),this._noise(1.6,`lowpass`,300,.03),this._tone(880,.18,`sine`,.03,1.5)}static(e=.5){this._noise(e,`highpass`,1600,.05)}thunder(){this._noise(2.4,`lowpass`,180,.13,0,.8),this._tone(30,2.2,`sine`,.1,0,22)}hurt(){this._noise(.22,`bandpass`,500,.13,0,.7),this._tone(120,.3,`sawtooth`,.06,0,55)}success(){[523,659,784].forEach((e,t)=>this._tone(e,.4,`sine`,.05,t*.1))}heartbeatBurst(){this._heart()}},Kc={story:{id:`story`,name:`STORY MODE`,tag:`CASE 07-13`,desc:`Full narrative. Management by day, investigation after hours, entities active. Your choices shape the ending.`,entities:!0,damage:!0,management:!0,relaxed:!1,survival:!1},explore:{id:`explore`,name:`FREE EXPLORATION`,tag:`NO PRESSURE`,desc:`Both properties unlocked. Roam every floor, read every file. Entities exist but will not corner you.`,entities:!0,damage:!1,management:!1,relaxed:!0,survival:!1},survival:{id:`survival`,name:`SURVIVAL CHALLENGE`,tag:`HIGH RISK`,desc:`No management. The building hunts. Last as long as you can and bank evidence before the lights fail.`,entities:!0,damage:!0,management:!1,relaxed:!1,survival:!0},relaxed:{id:`relaxed`,name:`RELAXED EXPLORATION`,tag:`REDUCED THREAT`,desc:`Atmosphere without the hunt. Explore, solve puzzles, collect the story at your own pace.`,entities:!0,damage:!1,management:!1,relaxed:!0,survival:!1}};function qc(){let e=[];for(let t=1;t<=6;t++)e.push({n:`20${t}`,floor:2,type:t===6?`suite`:t%2==0?`double`:`single`,state:`ready`,guest:null,request:null,clean:!0});e.push({n:`214`,floor:2,type:`suite`,state:`sealed`,guest:null,request:null,clean:!1});let t=t=>e.find(e=>e.n===t);return t(`206`).state=`dirty`,t(`206`).clean=!1,t(`203`).state=`occupied`,t(`203`).guest=`Mrs. Voss`,t(`203`).request=`Extra blanket, no housekeeping after 23:00.`,t(`202`).state=`occupied`,t(`202`).guest=`Mr. Sayer`,t(`202`).request=`A draught comes from the wardrobe.`,t(`204`).state=`maintenance`,t(`205`).state=`ready`,t(`201`).state=`ready`,{kind:`hotel`,funds:4200,day:1,clock:1090,reputation:74,rooms:e,supplies:{linen:18,food:26,parts:5,coffee:9,batteries:4},maintenance:[{id:`boiler`,name:`Boiler pressure`,desc:`Basement boiler is running hot. Risky to ignore.`,cost:140,parts:1,done:!1,room:`B2`},{id:`elevator`,name:`Elevator relay`,desc:`Car 2 stalls between floors. Guests are complaining.`,cost:90,parts:2,done:!1,room:`1F`},{id:`ice`,name:`Ice machine (2F)`,desc:`Leaking into the hallway carpet.`,cost:60,parts:0,done:!1,room:`2F`}],arrivals:[{name:`Mr. Halloran`,type:`single`,nights:1,request:`Quiet room, away from the elevator.`},{name:`Ms. Adeyemi`,type:`double`,nights:2,request:`Late check-in. Do not disturb before 09:00.`},{name:`The Voss Estate`,type:`suite`,nights:3,request:`Suite must be prepared before midnight.`}],requests:[{id:`req1`,text:`Room 203 requests extra linen.`,cost:0,supply:`linen`,qty:1,done:!1},{id:`req2`,text:`Room 102 reports a draught from the wardrobe.`,cost:30,done:!1}],log:[[`18:04`,`Shift started. 4 rooms occupied, 3 arrivals pending.`]],checkedIn:0,security:{cameras:6,online:5,alarms:!0}}}function Jc(){return{kind:`mall`,funds:3100,day:1,clock:560,reputation:61,circuits:[{id:`atrium`,name:`ATRIUM LIGHTING`,on:!0,load:.7,fuse:!1},{id:`food`,name:`FOOD COURT`,on:!0,load:.55,fuse:!1},{id:`cinema`,name:`CINEMA / ARCADE`,on:!1,load:.4,fuse:!0},{id:`parking`,name:`UNDERGROUND PARKING`,on:!1,load:.9,fuse:!0},{id:`security`,name:`SECURITY GRID`,on:!1,load:.35,fuse:!0}],stores:[{id:`s1`,name:`Halcyon Home`,unit:`W1`,state:`sealed`,inspected:!1,risk:`unreadable stock`},{id:`s2`,name:`Ninth & Thread`,unit:`W2`,state:`sealed`,inspected:!1,risk:`cold unit running`},{id:`s3`,name:`Cobalt Optics`,unit:`E1`,state:`sealed`,inspected:!1,risk:`water damage`},{id:`s4`,name:`Vantage Athletic`,unit:`E2`,state:`sealed`,inspected:!1,risk:`alarm looping`},{id:`s5`,name:`The Arcade`,unit:`E3`,state:`sealed`,inspected:!1,risk:`machines powered`}],security:{armed:!1,cameras:8,online:3,alarms:2},maintenance:[{id:`loading`,name:`Loading dock shutter`,cost:220,done:!1},{id:`escalator`,name:`West escalator`,cost:340,done:!1},{id:`fountain`,name:`Atrium fountain pump`,cost:120,done:!1}],reports:[{id:`rep1`,text:`Overnight cleaner did not clock out.`,done:!1},{id:`rep2`,text:`Unit W3 shows no power draw. Unit W3 does not exist on the plan.`,done:!1},{id:`rep3`,text:`Parking barrier logs a vehicle entering at 02:11. No exit.`,done:!1}],log:[[`09:14`,`Opening inspection pending. 3 of 8 cameras online.`]],inspected:0,discovered:[]}}var Yc=class{constructor(e=`story`){this.reset(e)}reset(e=`story`){this.version=3,this.mode=e,this.chapter=`hotel`,this.phase=`shift`,this.t=0,this.playTime=0,this.flags={metClerk:!1,ledgerRead:!1,boilerFixed:!1,elevatorFixed:!1,room206Prepared:!1,room214Prepared:!1,checkedInAll:!1,powerRestored:!1,foundBasement:!1,secretPassage:!1,floor3Open:!1,heardWhisper:!1,metGuest:!1,tookPhoto:!1,recorded:!1,hotelChoice:null,mallChoice:null,inspectedStores:0,circuitsRestored:0,securityArmed:!1,foundHidden:!1,gameStarted:!1,introSeen:!1,wardenAwake:!1,chorusCalm:!1,staffKey:!1,floor3Key:!1,boilerValve:0,mirrorAligned:0,guestRescued:!1,evidenceFound:0,endingsSeen:[],mallBlackout:!1,vossAsked:!1,securityLogRead:!1},this.health=100,this.maxHealth=100,this.stamina=100,this.battery=100,this.dread=0,this.sanity=100,this.torch=!0,this.inventory={torch:!0,camera:!1,film:2,battery:2,medkit:1,staffKey:!1,floor3Key:!1,masterKey:!1,fuses:0,tape:0,notebook:!0},this.documents=[],this.recordings=[],this.photos=[],this.taken=[],this.deductions=[],this.evidenceCount=0,this.objectives=[],this.objectivesDone=[],this.hotel=qc(),this.mall=Jc(),this.ending=null,this.choice=null,this.stats={encounters:0,damage:0,saves:0,photos:0,notes:0,roomsCleaned:0,storesInspected:0},this.settings={sensitivity:1,volume:.8,camMode:`first`,invertY:!1,quality:`high`},this.spawn={x:0,y:0,z:6,yaw:Math.PI}}addDoc(e){return!this.documents.includes(e)&&(this.documents.push(e),this.evidenceCount++,!0)}addRecording(e){return!this.recordings.includes(e)&&(this.recordings.push(e),this.evidenceCount++,!0)}hasDoc(e){return this.documents.includes(e)}addObjective(e,t=`obj`+this.objectives.length,n=this.chapter){this.objectives.some(t=>t.text===e)||this.objectives.push({id:t,text:e,done:!1,chapter:n})}completeObjective(e){let t=this.objectives.find(t=>t.id===e);return t&&!t.done?(t.done=!0,this.objectivesDone.push(t.text),!0):!1}damage(e){return this.health=Pc(this.health-e,0,this.maxHealth),this.stats.damage+=e,this.health<=0}heal(e){this.health=Pc(this.health+e,0,this.maxHealth)}useStamina(e){this.stamina=Pc(this.stamina-e,0,100)}addDread(e){this.dread=Pc(this.dread+e,0,100)}serialize(){return JSON.parse(JSON.stringify({version:this.version,mode:this.mode,chapter:this.chapter,phase:this.phase,flags:this.flags,health:this.health,stamina:this.stamina,battery:this.battery,dread:this.dread,inventory:this.inventory,documents:this.documents,recordings:this.recordings,photos:this.photos,deductions:this.deductions,objectives:this.objectives,hotel:this.hotel,mall:this.mall,taken:this.taken,ending:this.ending,choice:this.choice,stats:this.stats,settings:this.settings,playTime:this.playTime}))}load(e){let t=e;this.mode=t.mode??`story`,this.chapter=t.chapter??`hotel`,this.phase=t.phase??`shift`,this.flags={...this.flags,...t.flags||{}},this.health=t.health??100,this.stamina=t.stamina??100,this.battery=t.battery??100,this.dread=t.dread??0,this.inventory={...this.inventory,...t.inventory||{}},this.documents=t.documents||[],this.recordings=t.recordings||[],this.photos=t.photos||[],this.taken=t.taken||[],this.deductions=t.deductions||[],this.objectives=t.objectives||[],this.hotel=t.hotel||qc(),this.mall=t.mall||Jc(),this.ending=t.ending??null,this.choice=t.choice??null,this.stats={...this.stats,...t.stats||{}},this.settings={...this.settings,...t.settings||{}},this.playTime=t.playTime||0,this.evidenceCount=this.documents.length+this.recordings.length+this.photos.length}},Xc=`afterhours.save.v3`,Zc={slots(){let e=[];for(let t=0;t<4;t++){let n=this.raw(t);if(!n)e.push({slot:t,empty:!0});else try{let r=JSON.parse(n);e.push({slot:t,empty:!1,mode:r.mode,chapter:r.chapter,phase:r.phase,savedAt:r.savedAt,name:r.name||`SHIFT ${t+1}`,funds:r.snapshot?.funds,evidence:r.snapshot?.evidence,playTime:r.snapshot?.playTime,objectives:r.snapshot?.objectives||[]})}catch{e.push({slot:t,empty:!0,corrupt:!0})}}return e},raw(e){try{return localStorage.getItem(`${Xc}.${e}`)}catch{return null}},read(e){let t=this.raw(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},write(e,t){try{let n={...t,savedAt:Date.now(),name:`SHIFT ${e+1}`};return localStorage.setItem(`${Xc}.${e}`,JSON.stringify(n)),!0}catch(e){return console.error(`save failed`,e),!1}},remove(e){try{localStorage.removeItem(`${Xc}.${e}`)}catch{}},latest(){let e=null;for(let t=0;t<4;t++){let n=this.read(t);n&&(!e||n.savedAt>e.savedAt)&&(e={...n,slot:t})}return e},hasAny(){return this.slots().some(e=>!e.empty)}},Qc=new Map;function $c(e,t,n,r,i=`0,0,0`){for(let a=0;a<n;a++){let n=Math.random()*t,a=Math.random()*t,o=Math.random()*1.6+.3;e.fillStyle=`rgba(${i},${Math.random()*r})`,e.beginPath(),e.arc(n,a,o,0,6.3),e.fill()}}function el(e,t,n,r=`0,0,0`,i=.2){for(let a=0;a<n;a++){let n=Math.random()*t,a=Math.random()*t,o=Math.random()*t*.22+10,s=e.createRadialGradient(n,a,0,n,a,o);s.addColorStop(0,`rgba(${r},${i*Math.random()})`),s.addColorStop(1,`rgba(${r},0)`),e.fillStyle=s,e.fillRect(0,0,t,t)}}function tl(t,n,r){if(Qc.has(t))return Qc.get(t);let i=document.createElement(`canvas`);i.width=i.height=n,r(i.getContext(`2d`),n);let a=new qr(i);return a.wrapS=a.wrapT=e,a.colorSpace=ze,a.anisotropy=4,Qc.set(t,a),a}var nl={carpet(e,t){e.fillStyle=`#2b1826`,e.fillRect(0,0,t,t),e.strokeStyle=`rgba(122,80,130,0.16)`,e.lineWidth=1;let n=t/8;for(let t=0;t<8;t++)for(let r=0;r<8;r++){let i=r*n+n/2,a=t*n+n/2;e.beginPath(),e.moveTo(i,a-n*.34),e.lineTo(i+n*.24,a),e.lineTo(i,a+n*.34),e.lineTo(i-n*.24,a),e.closePath(),e.stroke(),e.beginPath(),e.arc(i,a,2,0,6.3),e.fillStyle=`rgba(150,110,160,.1)`,e.fill()}$c(e,t,4200,.1,`10,4,10`),el(e,t,8,`0,0,0`,.3)},carpetTeal(e,t){e.fillStyle=`#1d3234`,e.fillRect(0,0,t,t),e.strokeStyle=`rgba(120,170,160,.1)`,e.lineWidth=2;for(let n=0;n<5;n++){let r=n/5*t;e.beginPath(),e.moveTo(0,r),e.lineTo(t,r+t*.05),e.stroke()}$c(e,t,5e3,.14,`8,16,16`),el(e,t,10,`0,0,0`,.34)},wallpaper(e,t){e.fillStyle=`#2b3734`,e.fillRect(0,0,t,t),e.fillStyle=`rgba(150,175,160,.055)`;for(let n=0;n<t;n+=26)e.fillRect(n,0,10,t);e.fillStyle=`rgba(10,14,14,.16)`;for(let n=13;n<t;n+=26)e.fillRect(n,0,2,t);e.strokeStyle=`rgba(160,180,168,.07)`;for(let n=0;n<t;n+=64)for(let r=0;r<t;r+=64)e.beginPath(),e.ellipse(r+32,n+32,9,18,0,0,6.3),e.stroke(),e.beginPath(),e.ellipse(r+32,n+32,18,9,0,0,6.3),e.stroke();el(e,t,12,`12,10,8`,.3),$c(e,t,3e3,.07,`8,10,8`)},wallpaperRed(e,t){e.fillStyle=`#33202c`,e.fillRect(0,0,t,t),e.fillStyle=`rgba(140,60,74,.1)`;for(let n=0;n<t;n+=42)e.fillRect(n,0,16,t);e.strokeStyle=`rgba(190,120,140,.055)`;for(let n=0;n<t;n+=56)for(let r=0;r<t;r+=56)e.beginPath(),e.moveTo(r+28,n+8),e.lineTo(r+44,n+28),e.lineTo(r+28,n+48),e.lineTo(r+12,n+28),e.closePath(),e.stroke();el(e,t,14,`8,6,10`,.35),$c(e,t,3600,.08,`14,8,10`)},marble(e,t){e.fillStyle=`#1a2233`,e.fillRect(0,0,t,t);for(let n=0;n<12;n++){e.strokeStyle=`rgba(${180+Math.random()*40},${185+Math.random()*40},210,${.03+Math.random()*.07})`,e.lineWidth=Math.random()*1.6+.3,e.beginPath();let n=Math.random()*t,r=0;for(e.moveTo(n,r);r<t;)n+=(Math.random()-.5)*40,r+=Math.random()*30+8,e.lineTo(n,r);e.stroke()}el(e,t,7,`0,0,0`,.3),$c(e,t,2200,.06)},tile(e,t){e.fillStyle=`#0f1622`,e.fillRect(0,0,t,t);let n=t/4;for(let t=0;t<4;t++)for(let r=0;r<4;r++){let i=26+Math.floor(Math.random()*14);e.fillStyle=`rgb(${i},${i+10},${i+22})`,e.fillRect(r*n+2,t*n+2,n-4,n-4),e.fillStyle=`rgba(210,220,240,.03)`,e.fillRect(r*n+2,t*n+2,n-4,2)}el(e,t,10,`4,6,10`,.4),$c(e,t,3200,.08)},concrete(e,t){e.fillStyle=`#2b2f36`,e.fillRect(0,0,t,t),$c(e,t,9e3,.12,`15,17,20`),el(e,t,14,`8,10,14`,.42),e.strokeStyle=`rgba(10,12,16,.4)`;for(let n=0;n<3;n++){e.beginPath();let n=Math.random()*t,r=0;for(e.moveTo(n,r);r<t;)n+=(Math.random()-.5)*26,r+=Math.random()*26,e.lineTo(n,r);e.stroke()}},wood(e,t){e.fillStyle=`#2f2129`,e.fillRect(0,0,t,t);for(let n=0;n<t;n+=32){e.fillStyle=`rgba(${30+Math.random()*14},${18+Math.random()*10},${24+Math.random()*10},.7)`,e.fillRect(0,n,t,31),e.fillStyle=`rgba(8,4,8,.5)`,e.fillRect(0,n+30,t,2);for(let r=0;r<14;r++){e.strokeStyle=`rgba(90,60,70,.08)`,e.beginPath();let r=n+Math.random()*28;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+3,t*.6,r-3,t,r+1),e.stroke()}}el(e,t,8,`10,6,10`,.3)},metal(e,t){e.fillStyle=`#343a44`,e.fillRect(0,0,t,t);for(let n=0;n<t;n+=2)e.fillStyle=`rgba(255,255,255,${Math.random()*.015})`,e.fillRect(n,0,1,t);for(let n=0;n<20;n++){e.strokeStyle=`rgba(200,210,230,${Math.random()*.05})`,e.lineWidth=.6,e.beginPath();let n=Math.random()*t;e.moveTo(0,n),e.lineTo(t,n+(Math.random()-.5)*6),e.stroke()}el(e,t,8,`6,8,10`,.35)},ceiling(e,t){e.fillStyle=`#1e2229`,e.fillRect(0,0,t,t);let n=t/4;e.strokeStyle=`rgba(0,0,0,.45)`,e.lineWidth=2;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*n,0),e.lineTo(r*n,t),e.stroke(),e.beginPath(),e.moveTo(0,r*n),e.lineTo(t,r*n),e.stroke();for(let t=0;t<4;t++)for(let r=0;r<4;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.02})`,e.fillRect(r*n+3,t*n+3,n-6,n-6);el(e,t,8,`0,0,0`,.4),$c(e,t,2200,.06)},fabric(e,t){e.fillStyle=`#3b3048`,e.fillRect(0,0,t,t),$c(e,t,7e3,.1,`20,16,26`),e.strokeStyle=`rgba(255,255,255,.02)`;for(let n=0;n<t;n+=3)e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke()},darkPanel(e,t){e.fillStyle=`#161b25`,e.fillRect(0,0,t,t),e.strokeStyle=`rgba(120,140,180,.06)`,e.lineWidth=1;for(let n=0;n<t;n+=64)for(let r=0;r<t;r+=128)e.strokeRect(n+4,r+4,56,120);$c(e,t,2400,.05)},shoppingTile(e,t){e.fillStyle=`#131b27`,e.fillRect(0,0,t,t);let n=t/2;for(let t=0;t<2;t++)for(let r=0;r<2;r++)e.fillStyle=`rgb(${22+Math.random()*8},${30+Math.random()*10},${44+Math.random()*12})`,e.fillRect(r*n+2,t*n+2,n-4,n-4);el(e,t,9,`0,0,0`,.34),$c(e,t,3200,.06)},dirt(e,t){e.fillStyle=`#232528`,e.fillRect(0,0,t,t),$c(e,t,12e3,.16,`10,11,12`),el(e,t,18,`0,0,0`,.4)},asphalt(e,t){e.fillStyle=`#161a20`,e.fillRect(0,0,t,t),$c(e,t,14e3,.14,`30,34,40`),el(e,t,12,`0,0,0`,.4)}};function rl(t,n=1,r=1){let i=tl(t,512,nl[t]||nl.concrete);if(n===1&&r===1)return i;let a=`${t}_${n}_${r}`;if(Qc.has(a))return Qc.get(a);let o=i.clone();return o.needsUpdate=!0,o.repeat.set(n,r),o.wrapS=o.wrapT=e,Qc.set(a,o),o}var il={purple:6967196,purpleL:0xa48bd0,purpleD:2366518,red:8003114,redL:0xbf5563,blue:726310,blueL:1715015,teal:2785140,tealL:6536624,green:4678988,greenL:8824715,bone:0xd4d6e7,offwhite:0xbfc2d4,wood:3745327,brass:9073736,dark:724759,steel:4541271},al=class{constructor(e,t,n=`hotel`){this.engine=e,this.state=t,this.kind=n,this.group=new W,e.scene.add(this.group),this.colliders=[],this.ramps=[],this.interactables=[],this.doors=[],this.lights=[],this.lamps=[],this.animated=[],this.rooms=[],this.nodes={},this.markers={},this.time=0,this.game=null,this.lightTimer=0,this.mats=new Map,this.groups=new Map,this.ambient=new na(1713216,.35),e.scene.add(this.ambient)}solid(e,t={}){let n=`s:${e}:${t.rough??.82}:${t.metal??0}:${t.emissive??0}:${t.ei??1}:${t.opacity??1}`;if(this.mats.has(n))return this.mats.get(n);let r=new J({color:e,roughness:t.rough??.82,metalness:t.metal??0,emissive:t.emissive??0,emissiveIntensity:t.ei??1,transparent:(t.opacity??1)<1,opacity:t.opacity??1,side:t.side??0});return this.mats.set(n,r),r}texMat(e,t,n,r=0xffffff,i={}){let a=Math.max(.5,Math.round(t*2)/2),o=Math.max(.5,Math.round(n*2)/2),s=`t:${e}:${a}:${o}:${r}:${i.rough??.9}:${i.metal??0}`;if(this.mats.has(s))return this.mats.get(s);let c=new J({map:rl(e,a,o),color:r,roughness:i.rough??.9,metalness:i.metal??0});return this.mats.set(s,c),c}addCollider(e,t,n,r,i,a,o={}){let s={minX:e,maxX:t,minY:n,maxY:r,minZ:i,maxZ:a,enabled:!0,tag:o.tag||``,door:o.door||null};return this.colliders.push(s),s}addBox(e){let{x:t,z:n,w:r,d:i,y:a=0,h:o=3,tex:s,color:c=0xffffff,mat:l,collide:u=!0,rotY:d=0,name:f=``,cast:p=!0,receive:m=!0,temp:h=!1,parent:g=null,opacity:_}=e,v=l;v||(v=s?this.texMat(s,Math.max(1,r/2.6),Math.max(1,o/2.6),c):this.solid(c),s&&(e.texY||e.texX)&&(v=this.texMat(s,e.texX??r/2.6,e.texY??o/2.6,c))),_!==void 0&&(v=v.clone(),v.transparent=!0,v.opacity=_);let y=new G(new K(r,o,i),v);if(y.position.set(t,a+o/2,n),y.rotation.y=d,y.castShadow=p,y.receiveShadow=m,y.name=f,(g||this.group).add(y),u){let s=Math.abs(d%(Math.PI/2)),c=r,l=i;s>.01&&Math.abs(d%(Math.PI/2))<.01&&(c=i,l=r),e.rotCollide&&(c=Math.abs(r*Math.cos(d))+Math.abs(i*Math.sin(d)),l=Math.abs(r*Math.sin(d))+Math.abs(i*Math.cos(d))),this.addCollider(t-c/2,t+c/2,a,a+o,n-l/2,n+l/2,{tag:f})}return y}floor(e,t,n,r,i,a=`carpet`,o=0xffffff){return this.addBox({x:e+n/2,z:t+r/2,w:n,d:r,y:i-.24,h:.24,tex:a,color:o,collide:!0,receive:!0,cast:!1,name:`floor`,texX:n/3.4,texY:r/3.4})}ceiling(e,t,n,r,i,a,o){return this.addBox({x:e+n/2,z:t+r/2,w:n,d:r,y:i+a,h:.22,mat:o||this.solid(1448482),collide:!0,receive:!0,cast:!1,name:`ceiling`})}wallZ(e,t,n,r={}){let{y:i=0,h:a=3.2,t:o=.24,tex:s=`wallpaper`,color:c=0xffffff,collide:l=!0}=r;return n-t<=.01?null:this.addBox({x:(t+n)/2,z:e,w:n-t,d:o,y:i,h:a,tex:s,color:c,collide:l,name:`wall`,texX:(n-t)/2.6,texY:a/2.6})}wallX(e,t,n,r={}){let{y:i=0,h:a=3.2,t:o=.24,tex:s=`wallpaper`,color:c=0xffffff,collide:l=!0}=r;return n-t<=.01?null:this.addBox({x:e,z:(t+n)/2,w:o,d:n-t,y:i,h:a,tex:s,color:c,collide:l,name:`wall`,texX:(n-t)/2.6,texY:a/2.6})}wallZGaps(e,t,n,r=[],i={}){let{y:a=0,h:o=3.2,t:s=.24,tex:c=`wallpaper`,color:l=0xffffff}=i,u=r.map(e=>({at:e.at,width:e.width??1.9,header:e.header??2.28})).filter(e=>e.at>t-.1&&e.at<n+.1).sort((e,t)=>e.at-t.at),d=t;for(let t of u){let n=t.at-t.width/2,r=t.at+t.width/2;n>d+.02&&this.wallZ(e,d,n,{y:a,h:o,t:s,tex:c,color:l}),t.header<o&&this.addBox({x:t.at,z:e,w:t.width,d:s,y:a+t.header,h:o-t.header,tex:c,color:l,name:`wall`,texX:t.width/2.6,texY:(o-t.header)/2.6}),d=Math.max(d,r)}d<n-.02&&this.wallZ(e,d,n,{y:a,h:o,t:s,tex:c,color:l})}wallXGaps(e,t,n,r=[],i={}){let{y:a=0,h:o=3.2,t:s=.24,tex:c=`wallpaper`,color:l=0xffffff}=i,u=r.map(e=>({at:e.at,width:e.width??1.9,header:e.header??2.28})).filter(e=>e.at>t-.1&&e.at<n+.1).sort((e,t)=>e.at-t.at),d=t;for(let t of u){let n=t.at-t.width/2,r=t.at+t.width/2;n>d+.02&&this.wallX(e,d,n,{y:a,h:o,t:s,tex:c,color:l}),t.header<o&&this.addBox({x:e,z:t.at,w:s,d:t.width,y:a+t.header,h:o-t.header,tex:c,color:l,name:`wall`,texX:t.width/2.6,texY:(o-t.header)/2.6}),d=Math.max(d,r)}d<n-.02&&this.wallX(e,d,n,{y:a,h:o,t:s,tex:c,color:l})}room(e){let{x:t,z:n,w:r,d:i,y:a=0,h:o=3.2,tex:s=`wallpaper`,floorTex:c=`carpet`,ceilingTex:l,ceil:u=!0,floor:d=!0,sides:f=[`n`,`s`,`e`,`w`],doors:p=[],name:m=``,id:h,floorColor:g,wallColor:_=0xffffff,silence:v=!1}=e,y=t,b=t+r,x=n,S=n+i;d&&this.floor(y,x,r,i,a,c,g??0xffffff),u&&this.ceiling(y,x,r,i,a,o,l?this.texMat(l,r/2.5,i/2.5):null);let C=e=>p.filter(t=>t.side===e);f.includes(`n`)&&this.wallZGaps(x,y,b,C(`n`),{y:a,h:o,tex:s,color:_}),f.includes(`s`)&&this.wallZGaps(S,y,b,C(`s`),{y:a,h:o,tex:s,color:_}),f.includes(`w`)&&this.wallXGaps(y,x,S,C(`w`),{y:a,h:o,tex:s,color:_}),f.includes(`e`)&&this.wallXGaps(b,x,S,C(`e`),{y:a,h:o,tex:s,color:_});for(let e of p){let t=e.side===`n`||e.side===`s`?`x`:`z`,n=e.side===`n`?[e.at,x]:e.side===`s`?[e.at,S]:e.side===`w`?[y,e.at]:[b,e.at];this.addDoor({x:n[0],z:n[1],y:a,axis:t,width:e.width??1.9,height:e.height??2.24,id:e.id,label:e.label,locked:e.locked,code:e.code,key:e.key,double:e.double,opening:e.opening,swing:e.swing??1,doorTex:e.tex,hidden:e.hidden,tag:e.tag})}return v||this.rooms.push({id:h,name:m,x:y,z:x,w:r,d:i,y:a,h:o}),{x0:y,x1:b,z0:x,z1:S}}addDoor(e){let{x:t,z:n,y:r=0,axis:i=`x`,width:a=1.9,height:o=2.24,id:s=`door_`+this.doors.length,label:c=`Door`,locked:l=!1,code:u=null,key:d=null,double:f=!1,opening:p=!1,swing:m=1,hidden:h=!1,tag:g=``}=e;if(p)return null;let _=.26,v=this.solid(h?2828848:this.kind===`mall`?3882826:3812144,{rough:.7,metal:.08}),y=this.solid(h?2368298:4864576,{rough:.6}),b={id:s,label:c,locked:l,code:u,key:d,axis:i,x:t,z:n,y:r,width:a,height:o,open:!1,target:0,leaves:[],colliders:[],kind:`door`,hidden:h,tag:g},x=(e,t,n,i)=>{let a=new W;a.position.set(e,r,t),a.rotation.y=n;let s=new G(new K(i,o,.075),v);s.position.set(i/2,o/2,0),s.castShadow=!0,s.receiveShadow=!0,a.add(s);let c=new G(new K(i*.72,o*.55,.015),y);c.position.set(i/2,o*.53,.05),a.add(c);let l=new G(new ti(.045,8,8),this.solid(il.brass,{metal:.7,rough:.35}));return l.position.set(i*.88,o*.46,.09),a.add(l),this.group.add(a),{group:a,baseRot:n,target:0,current:0,swing:m,leafW:i}};if(f){let e=a/2;i===`x`?(b.leaves.push(x(t-e,n,0,e)),b.leaves.push(x(t+e,n,Math.PI,e))):(b.leaves.push(x(t,n+e,Math.PI/2,e)),b.leaves.push(x(t,n-e,-Math.PI/2,e)))}else i===`x`?b.leaves.push(x(t-a/2,n,0,a)):b.leaves.push(x(t,n+a/2,Math.PI/2,a));for(let e of b.leaves)e.swing=m;let S;S=i===`x`?this.addCollider(t-a/2,t+a/2,r,r+o,n-_/2,n+_/2,{tag:`door`,door:b}):this.addCollider(t-_/2,t+_/2,r,r+o,n-a/2,n+a/2,{tag:`door`,door:b}),b.colliders.push(S),this.doors.push(b);let C=[t,r+1.1,n];return this.addInteract({id:`door:`+s,kind:`door`,label:c,pos:C,radius:2.9,data:{doorId:s},enabled:!h,hiddenDoor:h}),b}getDoor(e){return this.doors.find(t=>t.id===e)}setDoorOpen(e,t,n=!1){let r=this.getDoor(e);if(r){r.open=t,r.target=+!!t;for(let e of r.colliders)e.enabled=!t;!n&&this.game?.audio&&this.game.audio.door()}}toggleDoor(e){let t=this.getDoor(e);t&&this.setDoorOpen(e,!t.open)}addRamp(e,t,n,r,i,a,o=`z`){this.ramps.push({minX:e,maxX:e+n,minZ:t,maxZ:t+r,y0:i,y1:a,axis:o})}stairs(e){let{x:t,z:n,w:r,d:i,y0:a,y1:o,axis:s=`z`,steps:c=12,tex:l=`concrete`,color:u=0xffffff}=e,d=Math.max(4,c);for(let e=0;e<d;e++){let c=(e+.5)/d,f=a+(o-a)*c;if(s===`z`){let a=i/d;this.addBox({x:t+r/2,z:n+a*e+a/2,w:r,d:a+.01,y:Math.min(f,o)-.16,h:.17,tex:l,color:u,collide:!1,name:`step`,texX:r/2,texY:.6})}else{let a=r/d;this.addBox({x:t+a*e+a/2,z:n+i/2,w:a+.01,d:i,y:Math.min(f,o)-.16,h:.17,tex:l,color:u,collide:!1,name:`step`,texX:i/2,texY:.6})}}this.addRamp(t,n,r,i,a,o,s);let f=this.solid(2830392,{metal:.6,rough:.4});s===`z`?(this.addBox({x:t+.08,z:n+i/2,w:.08,d:i,y:o-.2,h:1,mat:f,collide:!1}),this.addBox({x:t+r-.08,z:n+i/2,w:.08,d:i,y:o-.2,h:1,mat:f,collide:!1})):(this.addBox({x:t+r/2,z:n+.08,w:r,d:.08,y:o-.2,h:1,mat:f,collide:!1}),this.addBox({x:t+r/2,z:n+i-.08,w:r,d:.08,y:o-.2,h:1,mat:f,collide:!1}))}groundY(e,t,n){let r=-50,i=.62;for(let a of this.colliders)a.enabled&&a.tag!==`door`&&(e<a.minX-.02||e>a.maxX+.02||t<a.minZ-.02||t>a.maxZ+.02||a.maxY<=n+i&&a.maxY>r&&a.maxY>n-2&&(r=a.maxY));for(let a of this.ramps){if(e<a.minX||e>a.maxX||t<a.minZ||t>a.maxZ)continue;let o=a.axis===`x`?Pc((e-a.minX)/(a.maxX-a.minX),0,1):Pc((t-a.minZ)/(a.maxZ-a.minZ),0,1),s=a.y0+(a.y1-a.y0)*o;s<=n+i&&s>r&&(r=s)}return r===-50?null:r}collideCircle(e,t,n,r,i=1.7){let a=e,o=t;for(let e=0;e<2;e++)for(let e of this.colliders){if(!e.enabled||e.maxY<=r+.45||e.minY>=r+i-.08)continue;let t=Pc(a,e.minX,e.maxX),s=Pc(o,e.minZ,e.maxZ),c=a-t,l=o-s,u=c*c+l*l;if(!(u>=n*n)){if(u<1e-6){let t=a-e.minX,r=e.maxX-a,i=o-e.minZ,s=e.maxZ-o,c=Math.min(t,r,i,s);c===t?a=e.minX-n:c===r?a=e.maxX+n:o=c===i?e.minZ-n:e.maxZ+n}else{let e=Math.sqrt(u),t=n-e;a+=c/e*t,o+=l/e*t}}}return{x:a,z:o}}segmentBlocked(e,t,n=!1){let r=e.x,i=e.y,a=e.z,o=t.x,s=t.y,c=t.z,l=o-r,u=s-i,d=c-a;for(let e of this.colliders){if(!e.enabled||n&&e.tag===`door`)continue;let t=0,o=1,s=!0;for(let[n,c,f,p]of[[r,l,e.minX,e.maxX],[i,u,e.minY,e.maxY],[a,d,e.minZ,e.maxZ]])if(Math.abs(c)<1e-8){if(n<f||n>p){s=!1;break}}else{let e=(f-n)/c,r=(p-n)/c;if(e>r&&([e,r]=[r,e]),t=Math.max(t,e),o=Math.min(o,r),t>o){s=!1;break}}if(s&&o>=0&&t<=1&&o>.02)return!0}return!1}lineOfSight(e,t){let n=e.clone?e.clone():new H(e.x,e.y,e.z),r=t.clone?t.clone():new H(t.x,t.y,t.z);return n.y+=.1,r.y+=.1,!this.segmentBlocked(n,r)}addInteract(e){let t=e.pos instanceof H?e.pos.clone():new H(e.pos[0],e.pos[1],e.pos[2]),n={id:e.id,kind:e.kind||`inspect`,label:e.label||`Inspect`,hint:e.hint||``,pos:t,radius:e.radius??2.9,data:e.data||{},enabled:e.enabled!==!1,mesh:e.mesh||null,hiddenDoor:!!e.hiddenDoor,once:!!e.once};return this.interactables.push(n),n}removeInteract(e){let t=this.interactables.findIndex(t=>t.id===e);t>=0&&this.interactables.splice(t,1),this.game&&this.game.refreshFocus?.()}setInteractEnabled(e,t){let n=this.interactables.find(t=>t.id===e);n&&(n.enabled=t)}findFocus(e,t){let n=null,r=-1,i=new H;for(let a of this.interactables){if(!a.enabled)continue;let o=Math.hypot(a.pos.x-e.x,a.pos.z-e.z);if(o>a.radius)continue;i.copy(a.pos).sub(e);let s=i.length();if(s<.001)continue;i.divideScalar(s);let c=i.dot(t);if(c<(Math.abs(a.pos.y-e.y)>1.6?.8:.55))continue;let l=c*2-o*.05;if(!(l<=r)){if(s>1.6){let t=a.pos.clone().addScaledVector(i,-.4);if(this.segmentBlocked(e,t))continue}n=a,r=l}}return n}addLight(e,t,n,r=0xbfb0e0,i=8,a=12,o={}){let s=new Qi(r,i,a,o.decay??1.7);s.position.set(e,t,n),s.castShadow=!1,(o.parent||this.group).add(s);let c={light:s,base:i,enabled:!0,flicker:o.flicker||0,phase:Math.random()*10,distance:a};return this.lights.push(c),this.game?.quality===`high`&&(s.castShadow=!1),c}lamp(e){let{x:t,y:n,z:r,w:i=2.2,d:a=.5,color:o=0xd8d2f0,intensity:s=12,distance:c=13,tex:l=null,flicker:u=0,ceiling:d=!0,orient:f=`x`,shape:p=`rect`}=e,m=new J({color:1448484,emissive:o,emissiveIntensity:1.6,roughness:.6,metalness:.1}),h;h=p===`rect`?new G(new K(f===`x`?i:.34,.1,f===`x`?.34:a),m):new G(new q(.16,.22,.34,10),m),h.position.set(t,n,r),this.group.add(h),d&&this.addBox({x:t,z:r,w:p===`rect`&&f===`x`?i:.36,d:p===`rect`?f===`x`?.36:a:.36,y:n+.05,h:.16,mat:this.solid(1119259),collide:!1});let g=this.addLight(t,n-.3,r,o,s,c,{flicker:u}),_={mesh:h,mat:m,light:g,base:s,flicker:u,phase:Math.random()*10,on:!0,x:t,y:n,z:r,color:o};return this.lamps.push(_),_}setLampOn(e,t){let n=this.lamps[e];n&&(n.on=t,n.mat.emissiveIntensity=t?1.6:.04,n.light.light.intensity=t?n.base:0,n.mesh.visible=!0)}setAllLamps(e){this.lamps.forEach((t,n)=>this.setLampOn(n,e))}addSun(e,t,n,r=9413848,i=.55,a=null){let o=new ta(r,i);return o.position.set(e,t,n),a&&o.target.position.copy(a),this.group.add(o),this.group.add(o.target),o}addNode(e,t,n,r=0,i=``){this.nodes[e]={x:t,z:n,y:r,tag:i}}marker(e,t,n,r){this.markers[e]=new H(t,n,r)}update(e,t){this.time+=e;for(let t of this.doors)for(let n of t.leaves){let r=n.baseRot+t.target*1.92*n.swing;n.group.rotation.y+=(r-n.group.rotation.y)*Math.min(1,e*7)}for(let t of this.animated)t(e,this.time);for(let e=0;e<this.lamps.length;e++){let t=this.lamps[e];if(!t.flicker||!t.on)continue;let n=this.time*11+t.phase,r=Math.sin(n)*Math.sin(n*2.7)*Math.sin(n*.43),i=r>.82;t.light.light.intensity=i?t.base*.06:t.base*(.85+r*.12),t.mat.emissiveIntensity=i?.06:1.4+r*.25}if(this.lightTimer-=e,this.lightTimer<=0&&t){this.lightTimer=.25;for(let e of this.lights){let n=e.light.position.x-t.x,r=e.light.position.z-t.z;e.light.visible=n*n+r*r<1764}}}setFog(e,t){this.engine.scene.fog=new vn(e,t),this.engine.scene.background=new gn(e)}dispose(){this.engine.scene.remove(this.group),this.engine.scene.remove(this.ambient),this.group.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of this.mats.values())e.dispose?.();this.mats.clear(),this.colliders.length=0,this.interactables.length=0,this.doors.length=0,this.lights.length=0,this.lamps.length=0,this.animated.length=0}},ol=new Map;function sl(e,t={}){let{color:n=`#d4d6e7`,bg:r=`rgba(0,0,0,0)`,font:i=`Bahnschrift, sans-serif`,size:a=64,sub:o=``,align:s=`center`,tracking:c=4}=t,l=`${e}|${n}|${r}|${i}|${a}|${o}|${s}|${c}`;if(ol.has(l))return ol.get(l);let u=document.createElement(`canvas`);u.width=512,u.height=128;let d=u.getContext(`2d`);d.fillStyle=r,d.fillRect(0,0,512,128),d.fillStyle=n,d.font=`${a}px ${i}`,d.textAlign=s,d.textBaseline=`middle`;let f=s===`center`?256:s===`right`?500:12,p=c?e.split(``).join(` `.repeat(c>2?2:1)):e;d.fillText(p,f,o?50:64),o&&(d.font=`${Math.round(a*.42)}px ${i}`,d.fillStyle=`rgba(212,214,231,.55)`,d.fillText(o,f,92));let m=new qr(u);return m.colorSpace=ze,ol.set(l,m),m}function Z(e,t,n,r,i,a={}){let{w:o=2.4,h:s=.6,rotY:c=0,color:l=`#d4d6e7`,bg:u=`rgba(0,0,0,0)`,size:d=62,emissive:f=!1,sub:p=``,align:m=`center`,font:h}=a,g=new Tr({map:sl(i,{color:l,bg:u,size:d,sub:p,align:m,font:h,tracking:a.tracking??3}),transparent:!0,toneMapped:!f,depthWrite:!1}),_=new G(new $r(o,s),g);return _.position.set(t,n,r),_.rotation.y=c,_.renderOrder=2,e.group.add(_),_}function cl(e,t,n,r,i=0){let a=new W,o=new G(new K(2,.34,1.5),e.solid(2826281,{rough:.6}));o.position.y=.22,a.add(o);let s=new G(new K(1.9,.28,1.4),e.solid(0xcfcada,{roughness:.92}));s.position.y=.51,a.add(s);let c=new G(new K(1.92,.1,1),e.solid(9341094,{roughness:.95}));c.position.set(0,.67,.2),a.add(c);let l=new G(new K(.62,.16,.4),e.solid(0xd8d4e4,{roughness:.95}));l.position.set(-.55,.7,-.38),a.add(l);let u=new G(new K(2.02,.9,.1),e.solid(3811890,{rough:.7}));return u.position.set(0,.5,-.76),a.add(u),a.position.set(t,n,r),a.rotation.y=i,a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),a}function ll(e,t,n,r){let i=new W,a=new G(new K(.56,.58,.46),e.solid(3154731,{rough:.65}));a.position.y=.29,i.add(a);let o=new G(new K(.48,.14,.02),e.solid(4469050));o.position.set(0,.4,.24),i.add(o);let s=new G(new q(.1,.15,.3,8),e.solid(9075290,{emissive:5917226,ei:.5}));return s.position.y=.74,i.add(s),i.position.set(t,n,r),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),i}function ul(e,t,n,r,i=0){let a=new W,o=new G(new K(1.5,.9,.55),e.solid(3351853,{rough:.62}));o.position.y=.45,a.add(o);for(let t=0;t<3;t++){let n=new G(new K(1.34,.22,.03),e.solid(4600380));n.position.set(0,.2+t*.27,.29),a.add(n);let r=new G(new ti(.03,6,6),e.solid(il.brass,{metal:.6,rough:.3}));r.position.set(0,.2+t*.27,.32),a.add(r)}return a.position.set(t,n,r),a.rotation.y=i,a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),a}function dl(e,t,n,r,i=0,a={}){let o=new W,s=new G(new K(1.25,2.05,.6),e.solid(2892073,{rough:.7}));s.position.y=1.02,o.add(s);let c=new G(new K(.58,1.86,.04),e.solid(4008756));c.position.set(-.31,1.04,.31),o.add(c);let l=c.clone();l.position.x=.31,o.add(l);let u=new G(new K(.02,1.86,.02),e.solid(329484));if(u.position.set(0,1.04,.325),o.add(u),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),a.collide!==!1){let i=1.3,a=.7;e.addCollider(t-i/2,t+i/2,n,n+2.1,r-a/2,r+a/2,{tag:`wardrobe`})}return o}function fl(e,t,n,r,i=0,a={}){let o=new W,s=new G(new K(1.8,.08,.8),e.solid(3877683,{rough:.55}));s.position.y=.75,o.add(s);let c=e.solid(2498600);for(let[e,t]of[[-.8,-.33],[.8,-.33],[-.8,.33],[.8,.33]]){let n=new G(new K(.08,.75,.08),c);n.position.set(e,.37,t),o.add(n)}if(a.drawers!==!1){let t=new G(new K(.5,.6,.7),e.solid(3155245));t.position.set(.58,.4,0),o.add(t)}if(a.papers){let t=new G(new K(.3,.01,.42),e.solid(0xc9c6d8,{rough:.9}));t.position.set(-.2,.8,.05),t.rotation.y=.3,o.add(t)}if(o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),a.collide!==!1){let a=Math.abs(Math.sin(i))<.5,o=a?1.8:.85,s=a?.85:1.8;e.addCollider(t-o/2,t+o/2,n,n+.8,r-s/2,r+s/2,{tag:`desk`})}return o}function pl(e,t,n,r,i=0,a={}){let o=new W,s=new G(new K(.46,.07,.46),e.solid(3812922));s.position.y=.45,o.add(s);let c=new G(new K(.44,.5,.06),e.solid(3352627));c.position.set(0,.72,-.2),o.add(c);let l=e.solid(1709853);for(let[e,t]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]]){let n=new G(new K(.04,.45,.04),l);n.position.set(e,.22,t),o.add(n)}return o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function ml(e,t,n,r,i=1.4,a=1.4,o=0){let s=new W,c=new G(new K(i,.07,a),e.solid(3877940,{rough:.5}));c.position.y=.74,s.add(c);let l=new G(new q(.07,.09,.72,8),e.solid(2301478));l.position.y=.37,s.add(l);let u=new G(new q(.32,.36,.05,12),e.solid(2301478));return u.position.y=.03,s.add(u),s.position.set(t,n,r),s.rotation.y=o,s.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(s),s}function hl(e,t,n,r,i=0,a={}){let o=new W,s=a.w??2.2,c=new G(new K(s,.42,.95),e.solid(3029562,{rough:.95}));c.position.y=.28,o.add(c);let l=new G(new K(s,.55,.2),e.solid(2568498));l.position.set(0,.72,-.36),o.add(l);for(let t of[-1,1]){let n=new G(new K(.18,.4,.92),e.solid(2568498));n.position.set(t*(s/2-.09),.56,0),o.add(n)}let u=new G(new K(s-.4,.12,.7),e.solid(3754314));return u.position.set(0,.51,.03),o.add(u),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),e.addCollider(t-(Math.abs(Math.cos(i))*s+Math.abs(Math.sin(i))*1)/2,t+(Math.abs(Math.cos(i))*s+Math.abs(Math.sin(i))*1)/2,n,n+.8,r-(Math.abs(Math.sin(i))*s+Math.abs(Math.cos(i))*1)/2,r+(Math.abs(Math.sin(i))*s+Math.abs(Math.cos(i))*1)/2,{tag:`couch`}),o}function gl(e,t,n,r,i=1){let a=new W,o=new G(new q(.26,.2,.42,8),e.solid(2763306,{rough:.85}));o.position.y=.21,a.add(o);let s=e.solid(3099196,{rough:.9});for(let e=0;e<7;e++){let t=new G(new Qr(.11,.9+Math.random()*.5,4),s),n=e/7*Math.PI*2;t.position.set(Math.cos(n)*.13,.85,Math.sin(n)*.13),t.rotation.z=Math.cos(n)*.45,t.rotation.x=Math.sin(n)*.45,a.add(t)}return a.position.set(t,n,r),a.scale.setScalar(i),a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),a}function _l(e,t,n,r){let i=new W,a=new G(new q(.025,.03,1.5,6),e.solid(4867664,{metal:.6,rough:.4}));a.position.y=.75,i.add(a);let o=new G(new q(.2,.3,.34,12,1,!0),e.solid(5917290,{emissive:6967196,ei:.6,side:2}));o.position.y=1.55,i.add(o);let s=new G(new q(.22,.24,.04,12),e.solid(2762544));return s.position.y=.02,i.add(s),i.position.set(t,n,r),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),e.addLight(t,n+1.5,r,0xb9a8e0,4,7,{flicker:.25}),i}function vl(e,t,n,r){let i=new W,a=e.solid(4930090,{metal:.7,rough:.35});for(let e=0;e<3;e++){let t=new G(new ni(1.1-e*.28,.025,6,26),a);t.rotation.x=Math.PI/2,t.position.y=-e*.22,i.add(t)}let o=new J({color:3354692,emissive:0xcfc4ff,emissiveIntensity:2.4});for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=new G(new ti(.055,6,6),o);n.position.set(Math.cos(t)*(1.1-e%3*.28),-(e%3)*.22,Math.sin(t)*(1.1-e%3*.28)),i.add(n)}let s=new G(new q(.012,.012,1.4,4),a);return s.position.y=.7,i.add(s),i.position.set(t,n,r),e.group.add(i),e.addLight(t,n-.2,r,0xc8bce8,16,18),i}function yl(e,t,n,r,i=0,a=1.2,o=.9,s=0){let c=new W,l=new G(new K(a+.12,o+.12,.05),e.solid(4864556,{metal:.4,rough:.5}));c.add(l);let u=xl(s),d=new G(new $r(a,o),new J({map:u,roughness:.85}));return d.position.z=.032,c.add(d),c.position.set(t,n,r),c.rotation.y=i,e.group.add(c),c}var bl=new Map;function xl(e){let t=`p`+e;if(bl.has(t))return bl.get(t);let n=document.createElement(`canvas`);n.width=256,n.height=192;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,192);i.addColorStop(0,e%2?`#1d2a38`:`#2a2033`),i.addColorStop(1,e%2?`#0e151d`:`#141020`),r.fillStyle=i,r.fillRect(0,0,256,192),r.fillStyle=`rgba(160,150,180,.25)`,r.beginPath(),r.ellipse(128,150,70,40,0,0,6.3),r.fill(),r.fillStyle=`rgba(20,18,26,.85)`,r.beginPath(),r.ellipse(128,96,26,42,0,0,6.3),r.fill(),r.fillRect(100,130,56,62),r.fillStyle=`rgba(214,212,232,.5)`,r.beginPath(),r.arc(128,76,17,0,6.3),r.fill();for(let e=0;e<200;e++)r.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,r.fillRect(Math.random()*256,Math.random()*192,2,2);let a=new qr(n);return a.colorSpace=ze,bl.set(t,a),a}function Sl(e,t,n,r,i=0,a=1.1,o=1.8,s=`mirror`){let c=new W,l=new G(new K(a+.14,o+.14,.08),e.solid(3877684,{rough:.5,metal:.2}));c.add(l);let u=new G(new $r(a,o),new J({color:9343925,metalness:.95,roughness:.12,emissive:1053471,emissiveIntensity:.5}));u.position.z=.05,c.add(u);let d=new G(new $r(a*.55,o*.62),new Tr({transparent:!0,opacity:0,color:526605,depthWrite:!1}));d.position.set(0,-.02,.06),c.add(d);let f=new G(new Zr(a*.11,16),new Tr({transparent:!0,opacity:0,color:0xbfc2d4,depthWrite:!1}));return f.position.set(0,o*.28,.062),c.add(f),c.position.set(t,n,r),c.rotation.y=i,e.group.add(c),{group:c,glass:u,fig:d,figFace:f,id:s}}function Cl(e,t,n,r,i=0,a={}){let o=new W,s=a.w??1.8,c=a.h??2,l=a.d??.45,u=e.solid(3354681,{metal:.4,rough:.6});for(let e of[-s/2+.04,s/2-.04]){let t=new G(new K(.06,c,l),u);t.position.set(e,c/2,0),o.add(t)}for(let t=0;t<4;t++){let n=new G(new K(s,.05,l),u);if(n.position.set(0,.2+t*(c-.3)/3,0),o.add(n),a.boxes)for(let n=0;n<3;n++){if(Math.random()<.35)continue;let r=new G(new K(.4,.28,.3),e.solid(4930874-n*328707,{rough:.9}));r.position.set(-s/2+.3+n*.55,.37+t*(c-.3)/3,0),o.add(r)}}o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o);let d=Math.abs(Math.cos(i))*s+Math.abs(Math.sin(i))*l,f=Math.abs(Math.sin(i))*s+Math.abs(Math.cos(i))*l;return e.addCollider(t-d/2,t+d/2,n,n+c,r-f/2,r+f/2,{tag:`shelf`}),o}function wl(e,t,n,r,i=0,a={}){let o=new W,s=a.h??2,c=a.w??.9,l=new G(new K(c,s,.5),e.solid(3755082,{metal:.35,rough:.5}));l.position.y=s/2,o.add(l);let u=new G(new K(c-.06,s-.1,.03),e.solid(3096896,{metal:.4}));u.position.set(0,s/2,.26),o.add(u);for(let t=0;t<6;t++){let n=new G(new K(c*.6,.015,.02),e.solid(1054742));n.position.set(0,s*.72+t*.035,.28),o.add(n)}let d=new G(new K(.06,.16,.04),e.solid(il.brass,{metal:.7,rough:.3}));return d.position.set(c*.32,s*.5,.3),o.add(d),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),e.addCollider(t-(Math.abs(Math.cos(i))*c+Math.abs(Math.sin(i))*.55)/2,t+(Math.abs(Math.cos(i))*c+Math.abs(Math.sin(i))*.55)/2,n,n+s,r-(Math.abs(Math.sin(i))*c+Math.abs(Math.cos(i))*.55)/2,r+(Math.abs(Math.sin(i))*c+Math.abs(Math.cos(i))*.55)/2,{tag:`locker`}),o}function Tl(e,t,n,r,i=0,a=!1){let o=new W,s=new G(new K(.85,.95,.85),e.solid(a?3752268:3950416,{metal:.4,rough:.45}));s.position.y=.48,o.add(s);let c=new G(new q(.28,.28,.05,18),e.solid(1712168,{metal:.7,rough:.2}));c.rotation.x=Math.PI/2,c.position.set(0,.52,.44),o.add(c);let l=new G(new ni(.29,.025,6,20),e.solid(6976384,{metal:.8,rough:.2}));l.position.set(0,.52,.45),o.add(l);let u=new G(new K(.5,.12,.02),e.solid(1120030));return u.position.set(0,.86,.44),o.add(u),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function El(e,t,n,r){let i=new W,a=new G(new q(1,1,2.4,18),e.solid(3817544,{metal:.4,rough:.5}));a.position.y=1.25,i.add(a);let o=new G(new ti(1,18,8,0,6.3,0,1),e.solid(4541525,{metal:.4}));o.position.y=2.45,i.add(o);let s=new G(new ni(1.02,.05,6,24),e.solid(7033138,{metal:.6}));s.rotation.x=Math.PI/2,s.position.y=2.1,i.add(s);let c=new G(new q(.16,.16,.06,14),e.solid(0xd0c8b0,{emissive:5919552,ei:.2}));c.rotation.x=Math.PI/2,c.position.set(0,1.8,1.02),i.add(c);for(let t=0;t<3;t++){let n=new G(new q(.08,.08,3.2,8),e.solid(4870490,{metal:.5,rough:.4}));n.rotation.z=Math.PI/2,n.position.set(0,2.3-t*.4,-.5-t*.25),i.add(n)}return i.position.set(t,n,r),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),e.addCollider(t-1.05,t+1.05,n,n+2.6,r-1.05,r+1.05,{tag:`boiler`}),i}function Dl(e,t,n,r,i=6,a=`x`,o={}){let s=new W,c=e.solid(o.color??4475733,{metal:.5,rough:.45}),l=o.count??2;for(let e=0;e<l;e++){let t=new G(new q(.07,.07,i,8),c);t.rotation.z=a===`x`?Math.PI/2:0,t.position.set(0,-e*.22,0),a===`z`&&(t.rotation.x=Math.PI/2),s.add(t)}return s.position.set(t,n,r),e.group.add(s),s}function Ol(e,t,n,r,i=0,a=`LIFT`){let o=new W,s=new G(new K(2.1,2.4,.12),e.solid(2830392,{metal:.6,rough:.35}));s.position.y=1.2,o.add(s);let c=e.solid(5528422,{metal:.75,rough:.22});for(let t of[-1,1]){let n=new G(new K(.94,2.2,.06),c);n.position.set(t*.49,1.1,.08),o.add(n);let r=new G(new K(.012,2.2,.005),e.solid(658706));r.position.set(t*.49+t*.475,1.1,.115),o.add(r)}let l=new G(new $r(.7,.14),new Tr({color:6536624}));l.position.set(0,2.42,.04),o.add(l);let u=Z(e,0,0,0,a,{w:.66,h:.13,color:`#d4d6e7`,bg:`rgba(6,10,16,1)`,size:60});return u.position.set(0,2.42,.055),o.add(u),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function kl(e,t,n,r,i=0,a=3){let o=new W,s=new G(new K(.9,1.2,.14),e.solid(3291200,{metal:.5,rough:.4}));s.position.y=.6,o.add(s);for(let t=0;t<a;t++)for(let n=0;n<4;n++){let r=new G(new K(.1,.14,.04),e.solid(5923440,{metal:.4}));r.position.set(-.3+n*.2,.32+t*.3,.09),r.userData.switch=!0,o.add(r)}let c=new G(new ti(.03,6,6),new Tr({color:0xbf5563}));return c.position.set(.35,1.1,.1),o.add(c),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function Al(e,t,n,r,i=.9,a=0,o=!0){let s=e.addBox({x:t,z:r,w:i,d:i,y:n,h:i,tex:`wood`,color:0x9b8a92,rotY:a,texX:1,texY:1,collide:o});return e.addBox({x:t,z:r,w:i*1.02,d:i*1.02,y:n+i*.45,h:.05,mat:e.solid(3813432),collide:!1,rotY:a}),s}function jl(e,t,n,r,i=4147790){let a=new W,o=new G(new q(.3,.3,.9,14),e.solid(i,{metal:.35,rough:.55}));o.position.y=.45,a.add(o);for(let t of[.16,.74]){let n=new G(new ni(.305,.02,5,16),e.solid(2764852,{metal:.6}));n.rotation.x=Math.PI/2,n.position.y=t,a.add(n)}return a.position.set(t,n,r),a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),e.addCollider(t-.32,t+.32,n,n+.9,r-.32,r+.32,{tag:`barrel`}),a}function Ml(e,t,n,r,i=0){let a=new W,o=new G(new K(.4,.7,.03),e.solid(9073736,{rough:.8}));o.position.y=.35,o.rotation.x=.22,a.add(o);let s=o.clone();return s.rotation.x=-.22,s.position.z=-.18,a.add(s),a.position.set(t,n,r),a.rotation.y=i,e.group.add(a),a}function Nl(e,t,n,r,i=0,a=0){let o=new W,s=[6967196,2785140,8003114,4678988],c=s[a%s.length],l=new G(new K(.78,1.7,.72),e.solid(1843760,{metal:.2,rough:.6}));l.position.y=.85,o.add(l);let u=new G(new $r(.56,.46),new J({color:329484,emissive:c,emissiveIntensity:1.1}));u.position.set(0,1.2,.365),o.add(u);let d=new G(new $r(.66,.16),new J({color:658708,emissive:c,emissiveIntensity:1.6}));d.position.set(0,1.56,.365),o.add(d);let f=new G(new K(.62,.1,.3),e.solid(1448740));f.position.set(0,.92,.33),f.rotation.x=-.3,o.add(f);for(let e=0;e<3;e++){let t=new G(new q(.026,.026,.02,8),new J({color:c,emissive:c,emissiveIntensity:.9}));t.rotation.x=Math.PI/2,t.position.set(-.14+e*.13,.99,.4),o.add(t)}let p=new G(new q(.012,.012,.12,6),e.solid(2763306));p.position.set(.2,1.02,.4),o.add(p);let m=new G(new ti(.035,6,6),e.solid(8003114));return m.position.set(.2,1.09,.4),o.add(m),o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function Pl(e,t,n,r,i=0,a={}){let o=new W,s=e.solid(a.color??0x9b96ad,{roughness:.6,metalness:.05}),c=new G(new q(.17,.24,.8,8),s);c.position.y=1.25,o.add(c);let l=new G(new q(.22,.18,.28,8),s);l.position.y=.82,o.add(l);let u=new G(new ti(.14,10,10),s);u.position.y=1.76,o.add(u);for(let e of[-1,1]){let t=new G(new q(.06,.05,.75,6),s);t.position.set(e*.11,.4,0),o.add(t);let n=new G(new q(.045,.035,.68,6),s);n.position.set(e*.3,1.28,0),n.rotation.z=e*.12,o.add(n)}let d=new G(new q(.24,.28,.05,12),e.solid(2369582));return d.position.y=.025,o.add(d),o.position.set(t,n,r),o.rotation.y=i,a.headTilt&&(o.children[2].rotation.z=a.headTilt),o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function Fl(e,t,n,r,i=0){let a=new W,o=new G(new K(1,1.9,.7),e.solid(1976880,{metal:.3,rough:.45}));o.position.y=.95,a.add(o);let s=new G(new $r(.74,1.1),new J({color:659478,emissive:2785140,emissiveIntensity:.5,metalness:.4,roughness:.15}));s.position.set(-.06,1.25,.36),a.add(s);for(let t=0;t<3;t++)for(let n=0;n<4;n++){let r=new G(new K(.1,.16,.04),e.solid([6967196,8003114,2785140][t]));r.position.set(-.34+n*.19,.85+t*.32,.38),a.add(r)}return a.position.set(t,n,r),a.rotation.y=i,a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),e.addCollider(t-.55,t+.55,n,n+1.95,r-.45,r+.45,{tag:`vending`}),a}function Il(e,t,n,r){let i=new W,a=new G(new q(.65,.65,.06,16),e.solid(3814976,{rough:.45}));a.position.y=.74,i.add(a);let o=new G(new q(.06,.06,.72,8),e.solid(2368042));o.position.y=.36,i.add(o);let s=new G(new q(.3,.34,.04,12),e.solid(2368042));s.position.y=.02,i.add(s),i.position.set(t,n,r);for(let t of[0,Math.PI/2,Math.PI,Math.PI*1.5]){let n=new W,r=new G(new K(.38,.05,.38),e.solid(2832954));r.position.set(0,.44,.95),n.add(r);let a=new G(new K(.38,.4,.04),e.solid(2832954));a.position.set(0,.64,1.13),n.add(a),n.rotation.y=t,i.add(n)}return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),i}function Ll(e,t,n,r,i=0){let a=new W,o=new G(new K(.6,.16,.6),e.solid(4857386,{rough:.95}));o.position.y=.5,a.add(o);let s=new G(new K(.6,.72,.16),e.solid(4003618,{rough:.95}));s.position.set(0,.86,-.26),a.add(s);let c=new G(new K(.08,.22,.6),e.solid(1841696));c.position.set(.34,.62,0),a.add(c);let l=c.clone();return l.position.x=-.34,a.add(l),a.position.set(t,n,r),a.rotation.y=i,a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),a}function Rl(e,t,n,r,i=0,a={}){let o=new W,s=a.w??1.1,c=a.h??.66;o.position.set(t,n,r),o.rotation.y=i;let l=new G(new K(s+.12,c+.12,.09),e.solid(1514533));l.position.y=2.1,o.add(l);let u=new G(new $r(s,c),new J({color:396048,emissive:a.color??2785140,emissiveIntensity:1}));u.position.set(0,2.1,.05),o.add(u);let d=new G(new K(s+.8,.08,.75),e.solid(2894385));return d.position.set(0,.78,.35),o.add(d),o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),o}function zl(e,t,n,r,i=0){let a=new W,o=new G(new q(.02,.02,.3,5),e.solid(2764600,{metal:.5}));o.rotation.z=Math.PI/2,o.position.x=-.15,a.add(o);let s=new G(new K(.22,.14,.14),e.solid(3883080,{metal:.4,rough:.4}));a.add(s);let c=new G(new q(.05,.05,.04,10),e.solid(658964,{metal:.8,rough:.1}));c.rotation.x=Math.PI/2,c.position.z=.08,a.add(c);let l=new G(new ti(.008,4,4),new Tr({color:0xbf5563}));return l.position.set(.08,.05,.07),a.add(l),a.position.set(t,n,r),a.rotation.y=i,e.group.add(a),a}function Bl(e,t,n,r){let i=new W,a=new G(new K(1,.9,1),e.solid(2370355,{rough:.8}));a.position.y=.45,i.add(a);let o=e.solid(7303813,{metal:.3,rough:.55}),s=new G(new q(.16,.3,1.5,8),o);s.position.y=1.65,i.add(s);let c=new G(new ti(.17,10,10),o);c.position.y=2.52,i.add(c);let l=new G(new q(.05,.04,.9,6),o);l.position.set(.28,2,0),l.rotation.z=-.5,i.add(l);let u=l.clone();return u.position.x=-.28,u.rotation.z=.5,i.add(u),i.position.set(t,n,r),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),e.addCollider(t-.52,t+.52,n,n+2.6,r-.52,r+.52,{tag:`statue`}),i}function Vl(e,t,n,r){let i=new W,a=new G(new q(2,2.1,.5,28),e.solid(2634816,{rough:.6}));a.position.y=.25,i.add(a);let o=new G(new Zr(1.85,28),new J({color:1191988,metalness:.6,roughness:.15,emissive:664610,emissiveIntensity:.6}));o.rotation.x=-Math.PI/2,o.position.y=.48,i.add(o);let s=new G(new q(.24,.34,1.4,12),e.solid(2898502,{rough:.55}));s.position.y=1.1,i.add(s);let c=new G(new q(.8,.2,.24,16),e.solid(3161931,{rough:.55}));c.position.y=1.9,i.add(c);let l=new G(new Qr(.14,.5,8),e.solid(9073736,{metal:.6}));return l.position.y=2.4,i.add(l),i.position.set(t,n,r),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),e.addCollider(t-2.05,t+2.05,n,n+.5,r-2.05,r+2.05,{tag:`fountain`}),i}function Hl(e,t,n,r,i=0,a=!0){let o=new W,s=e.solid(2896444,{metal:.6,rough:.35});for(let t of[-1,1]){let n=new G(new K(.12,1,9),e.solid(1909548,{metal:.3,rough:.3,opacity:.7}));n.position.set(+t,1,0),o.add(n);let r=new G(new K(.1,.08,9),s);r.position.set(+t,1.52,0),o.add(r)}for(let t=0;t<12;t++){let n=new G(new K(1.8,.16,.55),e.solid(3817804,{metal:.5,rough:.4}));n.position.set(0,.35+t*.12,-4+t*.62),o.add(n)}let c=new G(new K(2,.4,9),e.solid(1711911));return c.position.set(0,.1,0),o.add(c),o.position.set(t,n,r),o.rotation.y=i,a||(o.scale.z=-1),o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),e.addCollider(t-1.1,t+1.1,n,n+1.2,r-4.5,r+4.5,{tag:`escalator`}),o}function Ul(e,t,n,r,i=0,a=2634304){let o=new W,s=new G(new K(1.9,.55,4.3),e.solid(a,{metal:.5,rough:.35}));s.position.y=.62,o.add(s);let c=new G(new K(1.75,.6,2.2),e.solid(790808,{metal:.2,rough:.2}));c.position.set(0,1.15,-.2),o.add(c);let l=e.solid(658448,{rough:.9});for(let[e,t]of[[-.92,1.35],[.92,1.35],[-.92,-1.35],[.92,-1.35]]){let n=new G(new q(.33,.33,.24,12),l);n.rotation.z=Math.PI/2,n.position.set(e,.34,t),o.add(n)}for(let e of[-1,1]){let t=new G(new K(.36,.14,.04),new J({color:2105384,emissive:2785140,emissiveIntensity:.25}));t.position.set(e*.62,.7,2.16),o.add(t)}o.position.set(t,n,r),o.rotation.y=i,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o);let u=Math.abs(Math.cos(i))*2+Math.abs(Math.sin(i))*4.4,d=Math.abs(Math.sin(i))*2+Math.abs(Math.cos(i))*4.4;return e.addCollider(t-u/2,t+u/2,n,n+1.5,r-d/2,r+d/2,{tag:`car`}),o}function Wl(e,t,n,r,i=8,a=.7){let o=new W,s=new G(new q(a,a*1.15,i,10),e.solid(2764601,{rough:.7}));s.position.y=i/2,o.add(s);for(let t of[.25,i-.25]){let n=new G(new K(a*2.4,.26,a*2.4),e.solid(2304306,{rough:.8}));n.position.y=t,o.add(n)}return o.position.set(t,n,r),o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(o),e.addCollider(t-a,t+a,n,n+i,r-a,r+a,{tag:`pillar`}),o}function Gl(e,t,n,r,i=0){let a=new W,o=new G(new K(2,.1,.5),e.solid(3813172,{rough:.7}));o.position.y=.45,a.add(o);let s=new G(new K(2,.4,.08),e.solid(3352878));s.position.set(0,.66,-.22),a.add(s);for(let t of[-.8,.8]){let n=new G(new K(.08,.45,.45),e.solid(2302246));n.position.set(t,.22,0),a.add(n)}return a.position.set(t,n,r),a.rotation.y=i,a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),a}function Kl(e,t,n,r,i=5,a=4,o=0){let s=new W,c=e.solid(3817544,{metal:.6,rough:.4});for(let e=0;e<Math.floor(a/.22);e++){let t=new G(new K(i,.18,.07),c);t.position.set(0,e*.22,0),s.add(t)}return s.position.set(t,n,r),s.rotation.y=o,e.group.add(s),s}function ql(e,t,n,r,i=2.2){let a=new W,o=new Tr({color:6536624,transparent:!0,opacity:.36,side:2,depthWrite:!1}),s=new G(new ei(i*.86,i,64),o);s.rotation.x=-Math.PI/2,a.add(s);let c=new G(new ei(i*.46,i*.5,48),o);c.rotation.x=-Math.PI/2,c.position.y=.01,a.add(c);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new G(new $r(i*.42,.035),o);n.rotation.x=-Math.PI/2,n.rotation.z=t,n.position.set(Math.cos(t)*i*.66,.012,Math.sin(t)*i*.66),a.add(n)}return a.position.set(t,n+.03,r),e.group.add(a),a}function Jl(e,t,n,r,i=5){let a=new W,o=e.solid(0x9a94a8,{rough:.9}),s=new J({color:2764610,emissive:0x9fb7d8,emissiveIntensity:2.2});for(let e=0;e<i;e++){let t=.15+Math.random()*.36,n=new G(new q(.032,.04,t,6),o),r=e/i*Math.PI*2;n.position.set(Math.cos(r)*.22,t/2,Math.sin(r)*.22),a.add(n);let c=new G(new ti(.02,4,4),s);c.position.set(n.position.x,t+.03,n.position.z),a.add(c)}return a.position.set(t,n,r),a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),e.addLight(t,n+.5,r,0x9fb7d8,2.2,5,{flicker:.5}),a}function Yl(e,t,n,r,i=0){let a=new W;for(let t=0;t<4;t++){let n=new G(new K(.3,.008,.4),e.solid(0xc6c2d2,{rough:.95}));n.position.set((Math.random()-.5)*.04,t*.01,(Math.random()-.5)*.04),n.rotation.y=(Math.random()-.5)*.12,a.add(n)}return a.position.set(t,n,r),a.rotation.y=i,e.group.add(a),a}function Xl(e,t,n,r){let i=new W,a=e.solid(9073736,{metal:.7,rough:.35}),o=new G(new K(1.1,.06,1.6),a);o.position.y=.22,i.add(o);for(let[e,t]of[[-.5,-.7],[.5,-.7],[-.5,.7],[.5,.7]]){let n=new G(new q(.02,.02,1.5,6),a);n.position.set(e,.98,t),i.add(n)}let s=new G(new K(1.1,.04,1.6),a);s.position.y=1.72,i.add(s);for(let t of[-.5,.5]){let n=new G(new ti(.09,8,8),e.solid(1710622));n.position.set(t,.09,-.72),i.add(n)}return i.position.set(t,n,r),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),e.addCollider(t-.6,t+.6,n,n+1.8,r-.85,r+.85,{tag:`cart`}),i}function Zl(e,t,n,r,i=6){let a=new W,o=new G(new K(i,1.1,.8),e.solid(3351596,{rough:.6}));o.position.y=.55,a.add(o);let s=new G(new K(i+.16,.08,1),e.solid(2763571,{rough:.35,metal:.1}));s.position.y=1.14,a.add(s);let c=new G(new K(i-.2,.7,.04),e.solid(4008498,{rough:.5}));c.position.set(0,.6,-.42),a.add(c);for(let t=0;t<3;t++){let n=new G(new K(i/4,.5,.02),e.solid(4862780));n.position.set(-i/3+t*i/3,.62,-.445),a.add(n)}let l=new G(new ti(.075,10,6,0,6.3,0,1.5),e.solid(9073736,{metal:.8,rough:.25}));l.position.set(-1.6,1.22,0),a.add(l);let u=new G(new K(.4,.03,.54),e.solid(4864580,{rough:.7}));return u.position.set(.4,1.19,0),u.rotation.y=.2,a.add(u),a.position.set(t,n,r),a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(a),e.addCollider(t-i/2,t+i/2,n,n+1.2,r-.5,r+.5,{tag:`desk`}),a}var Ql=()=>new J({color:0xc9c5d6,roughness:.95,emissive:2763322,emissiveIntensity:.25});function $l(e,t){let{id:n,x:r,y:i,z:a,label:o=`Document`,docId:s,rotY:c=0,radius:l=2.6,wall:u=!1,emissive:d=4867680}=t,f=new W,p=new G(new $r(.26,.34),Ql());p.rotation.x=u?0:-Math.PI/2,p.rotation.z=u?(Math.random()-.5)*.06:0,p.position.y=u?0:.012,f.add(p);let m=new Tr({color:5920360});for(let e=0;e<4;e++){let t=new G(new $r(.18,.008),m);t.rotation.x=u?0:-Math.PI/2,t.position.set(0,u?.08-e*.05:.014,u?0:.08-e*.045),f.add(t)}let h=new Qi(d,.35,1.2);return h.position.set(0,.25,0),f.add(h),f.position.set(r,i,a),f.rotation.y=c,e.group.add(f),e.addInteract({id:n,kind:`document`,label:o,pos:[r,i+.2,a],radius:l,data:{docId:s},mesh:f,once:!1}),f}function eu(e,t){let{id:n,x:r,y:i,z:a,label:o,item:s,qty:c=1,color:l=6536624,radius:u=2.4,shape:d=`fuse`}=t,f=new W,p;if(d===`fuse`){p=new G(new q(.045,.045,.2,8),new J({color:2765368,emissive:l,emissiveIntensity:.5})),p.rotation.z=Math.PI/2,p.position.y=.045,f.add(p);let t=new G(new q(.05,.05,.04,8),e.solid(9073736,{metal:.8,rough:.3}));t.rotation.z=Math.PI/2,t.position.set(.09,.045,0),f.add(t);let n=t.clone();n.position.x=-.09,f.add(n)}else if(d===`battery`)p=new G(new q(.045,.045,.18,8),new J({color:2761784,emissive:6967196,emissiveIntensity:.5})),p.position.y=.09,f.add(p);else if(d===`card`)p=new G(new K(.22,.012,.32),new J({color:1845808,emissive:l,emissiveIntensity:.35})),p.position.y=.01,f.add(p);else if(d===`medkit`){p=new G(new K(.3,.16,.22),e.solid(3492418,{rough:.6})),p.position.y=.08,f.add(p);let t=new Tr({color:0x9fbfae}),n=new G(new $r(.12,.03),t);n.position.set(0,.09,.112),f.add(n);let r=new G(new $r(.03,.12),t);r.position.set(0,.09,.112),f.add(r)}else if(d===`camera`){p=new G(new K(.22,.14,.1),e.solid(2106926,{metal:.4})),p.position.y=.08,f.add(p);let t=new G(new q(.045,.045,.05,10),e.solid(658964,{metal:.6,rough:.2}));t.rotation.x=Math.PI/2,t.position.set(0,.08,.07),f.add(t)}else p=new G(new K(.2,.12,.26),e.solid(2894390,{rough:.5})),p.position.y=.06,f.add(p);let m=new G(new ei(.16,.22,18),new Tr({color:l,transparent:!0,opacity:.22,side:2,depthWrite:!1}));return m.rotation.x=-Math.PI/2,m.position.y=.005,f.add(m),f.position.set(r,i,a),e.group.add(f),e.addInteract({id:n,kind:`pickup`,label:o,pos:[r,i+.25,a],radius:u,data:{item:s,qty:c},mesh:f,once:!0}),f}function tu(e,t){let{id:n,x:r,y:i,z:a,label:o=`Hide`,radius:s=2.4,kind:c=`locker`}=t;e.addInteract({id:n,kind:`hide`,label:o,pos:[r,i+.9,a],radius:s,data:{hideKind:c}})}function nu(e,t){let{id:n,x:r,y:i,z:a,label:o,system:s=`hotel`,radius:c=2.8}=t;e.addInteract({id:n,kind:`terminal`,label:o,pos:[r,i,a],radius:c,data:{system:s}})}function ru(e,t){let{id:n,x:r,y:i,z:a,floor:o=1}=t;e.addInteract({id:n,kind:`elevator`,label:`Elevator call panel — ${o}F`,pos:[r,i,a],radius:2.6,data:{floor:o}})}function iu(e,t){let{id:n,x:r,y:i,z:a,label:o=`Mirror`,radius:s=2.6}=t;e.addInteract({id:n,kind:`mirror`,label:o,pos:[r,i,a],radius:s,data:{photo:!0,subject:o}})}function au(e,t){let{id:n,x:r,y:i,z:a,label:o=`Carved plate`,index:s=0}=t;e.addInteract({id:n,kind:`glyph`,label:o,pos:[r,i,a],radius:2.5,data:{index:s,photo:!0}})}function ou(e,t){let{id:n,x:r,y:i,z:a,label:o,code:s,openDoor:c=null,flag:l=null,hint:u=``}=t;e.addInteract({id:n,kind:`keypad`,label:o,pos:[r,i,a],radius:2.5,data:{code:s,openDoor:c,flag:l,hint:u}})}function su(e,t){let{id:n,x:r,y:i,z:a,label:o=`Electrical panel`,system:s=`hotel`,flag:c=`powerRestored`}=t;e.addInteract({id:n,kind:`breaker`,label:o,pos:[r,i,a],radius:2.6,data:{system:s,flag:c}})}function cu(e,t){let{id:n,x:r,y:i,z:a,label:o,npcId:s}=t;e.addInteract({id:n,kind:`npc`,label:o,pos:[r,i,a],radius:2.7,data:{npcId:s}})}function lu(e,t){let{id:n,x:r,y:i,z:a,label:o,radius:s=2.8,detail:c=``}=t;e.addInteract({id:n,kind:`photo`,label:o,pos:[r,i,a],radius:s,data:{photo:!0,subject:o,detail:c}})}var Q=4.6,uu=9.2,du=-4.2;function fu(e,t,n,r,i){cl(e,t,n,r,i);let a=Math.abs(Math.cos(i))*2+Math.abs(Math.sin(i))*1.5,o=Math.abs(Math.sin(i))*2+Math.abs(Math.cos(i))*1.5;e.addCollider(t-a/2,t+a/2,n,n+.7,r-o/2,r+o/2,{tag:`bed`})}function pu(e,t,n,r){let i=new W,a=new G(new q(.18,.34,1.15,10),e.solid(3099200,{rough:.95}));a.position.y=.6,i.add(a);let o=new G(new q(.19,.17,.4,10),e.solid(3747903,{rough:.9}));o.position.y=1.35,i.add(o);let s=new G(new ti(.13,12,12),e.solid(0xb9b3c4,{rough:.7}));s.position.y=1.7,i.add(s);let c=new G(new ti(.14,12,12,0,6.3,0,1.4),e.solid(2762288,{rough:.9}));c.position.y=1.74,i.add(c);for(let t of[-1,1]){let n=new G(new q(.04,.035,.62,6),e.solid(0xb9b3c4,{rough:.7}));n.position.set(t*.27,1.24,.02),n.rotation.z=t*.1,i.add(n)}return i.position.set(t,n,r),i.rotation.y=-.4,i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(i),e.animated.push(t=>{i.rotation.y=-.4+Math.sin(e.time*.35)*.06,i.position.y=n+Math.sin(e.time*.8)*.006}),i}function mu(e,t,n,r,i){let a=new W;a.position.set(t,n,r),a.rotation.y=i;for(let t=0;t<12;t++){let n=(t%4-1.5)*.62,r=Math.floor(t/4)*.62-.6,i=new G(new q(.19,.19,.06,14),e.solid(2762032,{rough:.6}));i.rotation.x=Math.PI/2,i.position.set(n,r+1.7,0),a.add(i);let o=new G(new Zr(.16,18),e.solid(0xb9b3c8,{rough:.85}));o.position.set(n,r+1.7,.035),a.add(o);let s=new G(new $r(.012,.12),new Tr({color:1710112}));s.position.set(n,r+1.74,.04),s.rotation.z=t*.6,a.add(s);let c=new G(new $r(.009,.08),new Tr({color:1710112}));c.position.set(n,r+1.72,.041),c.rotation.z=-t*1.3,a.add(c)}return e.group.add(a),a}function hu(e,t){e.setFog(329485,.034),e.engine.hemi.intensity=.22,e.ambient.intensity=.28,e.engine.setExposure(1.02);let n=t.mode===`explore`;e.room({id:`lobby`,name:`LOBBY`,x:-14,z:-10,w:28,d:20,h:6.5,tex:`wallpaperRed`,floorTex:`marble`,ceilingTex:`ceiling`,doors:[{side:`n`,at:0,width:3.2,id:`front`,label:`Front doors — chained from the outside`,locked:!0,double:!0},{side:`s`,at:0,width:3.8,opening:!0,header:2.9}]}),vl(e,0,5.9,0),e.lamp({x:-9,y:4.9,z:-5,w:1.6,d:.4,color:0xcfc6e8,intensity:8,distance:12}),e.lamp({x:9,y:4.9,z:5,w:1.6,d:.4,color:0xcfc6e8,intensity:8,distance:12}),e.lamp({x:9,y:4.9,z:-5,w:1.6,d:.4,color:0xcfc6e8,intensity:7,distance:11}),Zl(e,-5.5,0,2.4,7),hl(e,8.5,0,1.4,Math.PI,{w:2.4}),hl(e,8.5,0,6.2,0,{w:2.4}),ml(e,8.5,0,3.9,1.3,1),gl(e,-12.2,0,8.6,1.1),gl(e,12.2,0,8.6,1.2),gl(e,-12.2,0,-8.4,1),_l(e,11.6,0,.2),Xl(e,4.2,0,7.2),Bl(e,11,0,-7.4),yl(e,-9,2.6,-9.85,0,1.6,1.1,1),yl(e,9,2.6,-9.85,0,1.6,1.1,2),yl(e,-13.85,2.5,-2,Math.PI/2,1.4,1,3),yl(e,13.85,2.5,-2,-Math.PI/2,1.4,1,0);let r=new W;r.add(new G(new K(.7,2,.4),e.solid(3286058,{rough:.55})));let i=new G(new Zr(.22,20),e.solid(0xa8a2b8,{rough:.8}));i.position.set(0,.62,.21),r.add(i);let a=new G(new $r(.015,.16),new Tr({color:1315354}));a.position.set(0,.6,.225),r.add(a);let o=new G(new Zr(.13,14),e.solid(9073736,{metal:.7,rough:.3}));o.position.set(0,-.5,.21),r.add(o),r.position.set(12.4,1,9.2),e.group.add(r),e.addCollider(12,12.8,0,2.1,9,9.5,{tag:`clock`}),e.animated.push(()=>{a.rotation.z=Math.sin(e.time*.2)*.7,o.position.x=Math.sin(e.time*1.1)*.05}),Z(e,0,5.1,-9.83,`THE MERIDIAN`,{w:6,h:1,color:`#c9c3da`,size:78}),Z(e,0,4.35,-9.83,`EST. 1911   ·   NIGHT DIVISION`,{w:4.4,h:.4,color:`#7f879e`,size:34}),Z(e,-5.5,1.62,3.05,`RECEPTION`,{w:2,h:.34,color:`#a48bd0`,size:42,bg:`rgba(8,10,16,.7)`}),Z(e,0,3.1,9.86,`CORRIDOR · ROOMS 201–214`,{w:3.6,h:.4,color:`#8e96aa`,size:36,rotY:Math.PI}),nu(e,{id:`hotelTerminal`,x:-5.5,y:1.4,z:1.75,label:`Reception terminal — hotel operations`,system:`hotel`}),$l(e,{id:`docLedger`,x:-2.6,y:1.19,z:2.3,label:`The guest ledger`,docId:`ledger`,rotY:.1}),eu(e,{id:`pickReceptionBattery`,x:-8.6,y:0,z:2.2,label:`Spare torch battery`,item:`battery`,qty:1,shape:`battery`,color:6967196}),eu(e,{id:`pickReceptionFilm`,x:-3.1,y:1.2,z:1.9,label:`Instant film pack`,item:`film`,qty:2,shape:`card`,color:6536624}),iu(e,{id:`mirrorLobby`,x:13.7,y:2.4,z:5.5}),lu(e,{id:`photoLobby`,x:0,y:2.4,z:-4,label:`The lobby, after hours`,detail:`Every clock in the lobby reads 02:11.`});for(let t=0;t<6;t++){let n=new G(new K(.045,.14,.02),e.solid(9073736,{metal:.8,rough:.3}));n.position.set(-8.4+t*.16,2.15,3.05),e.group.add(n)}Z(e,-7.9,2.45,3.06,`KEYS`,{w:.7,h:.2,color:`#8f8770`,size:40}),e.room({id:`corridor1`,name:`GROUND CORRIDOR`,x:-3,z:10,w:6,d:56,h:4.2,tex:`wallpaper`,floorTex:`carpet`,sides:[`e`,`w`,`s`],doors:[{side:`w`,at:20,width:2.2,id:`restaurantDoor`,label:`Restaurant`},{side:`e`,at:16,width:2,id:`laundryDoor`,label:`Laundry`},{side:`e`,at:30,width:2.2,id:`maintDoor`,label:`Maintenance`},{side:`e`,at:44,width:2.2,id:`storageDoor`,label:`Storage`},{side:`e`,at:54,width:1.7,id:`stairsDoor`,label:`Service stairs — B1`,locked:!n},{side:`s`,at:0,width:2.4,opening:!0,header:2.7}]}),e.addBox({x:0,z:63,w:.6,d:6,y:0,h:.012,tex:`carpetTeal`,color:6974080,collide:!1});for(let t=14;t<=62;t+=8)e.lamp({x:0,y:3.9,z:t,w:1.1,d:.34,color:0xb9b0d4,intensity:5.5,distance:9,flicker:.12});yl(e,-2.85,2.2,26,Math.PI/2,1.1,.8,4),yl(e,2.85,2.2,36,-Math.PI/2,1.1,.8,5),yl(e,-2.85,2.2,48,Math.PI/2,1.1,.8,6),iu(e,{id:`mirrorCorridor`,x:2.78,y:1.9,z:40});let s=Sl(e,2.8,1.05,40,-Math.PI/2,1.1,1.7,`corridorMirror`);e.mirrors=e.mirrors||[],e.mirrors.push(s),Z(e,0,3.4,11.8,`ROOMS 201–214  ·  2F VIA LIFT`,{w:3.6,h:.36,color:`#9aa0b2`,size:34,rotY:Math.PI}),Z(e,-2.86,2.6,20,`RESTAURANT`,{w:1.9,h:.34,color:`#a48bd0`,size:40,rotY:Math.PI/2}),Z(e,2.86,2.6,16,`LAUNDRY`,{w:1.6,h:.3,color:`#86a78b`,size:40,rotY:-Math.PI/2}),Z(e,2.86,2.6,30,`MAINTENANCE`,{w:2,h:.32,color:`#86a78b`,size:38,rotY:-Math.PI/2}),Z(e,2.86,2.6,44,`STORAGE`,{w:1.7,h:.3,color:`#86a78b`,size:40,rotY:-Math.PI/2}),Z(e,2.86,2.6,54,`B1 — STAFF ONLY`,{w:1.8,h:.3,color:`#bf5563`,size:34,rotY:-Math.PI/2}),$l(e,{id:`docNotice`,x:-2.9,y:1.5,z:33,label:`Fire notice`,docId:`hotelHistory`,wall:!0,rotY:Math.PI/2}),lu(e,{id:`photoCorridor`,x:0,y:2,z:46,label:`The corridor stretches`,detail:`The corridor is longer at night than on the plan.`}),e.room({id:`restaurant`,name:`RESTAURANT`,x:-24,z:10,w:21,d:20,h:4.4,tex:`wallpaperRed`,floorTex:`wood`,sides:[`n`,`s`,`w`],doors:[{side:`s`,at:-14,width:2.2,id:`kitchenDoor`,label:`Kitchen`}]}),e.lamp({x:-15,y:4.1,z:16,w:2.4,d:.4,color:0xc4b8e0,intensity:7,distance:11,flicker:.2}),e.lamp({x:-15,y:4.1,z:25,w:2.4,d:.4,color:0xc4b8e0,intensity:6,distance:10,flicker:.35});let c=new G(new K(.9,1.1,9),e.solid(3351594,{rough:.5}));c.position.set(-21.8,.55,19),e.group.add(c),e.addCollider(-22.3,-21.3,0,1.1,14.5,23.5,{tag:`bar`});let l=new G(new K(1.1,.08,9.2),e.solid(2500142,{rough:.3,metal:.2}));l.position.set(-21.8,1.15,19),e.group.add(l);for(let t=0;t<9;t++){let n=new G(new q(.04,.05,.28,6),e.solid([3820100,4862016,3095114][t%3],{rough:.25,metal:.1}));n.position.set(-21.9,1.33,15+t*.9),e.group.add(n)}for(let t=0;t<3;t++)ml(e,-17+t*4.4,0,17,1.3,1.3),pl(e,-17+t*4.4,0,15.8,0),pl(e,-17+t*4.4,0,18.2,Math.PI),ml(e,-17+t*4.4,0,24,1.3,1.3),pl(e,-17+t*4.4,0,22.8,0),pl(e,-17+t*4.4,0,25.2,Math.PI);for(let t of[16.5,20,23.5])pl(e,-20.4,0,t,-Math.PI/2);yl(e,-15,2.5,10.15,0,1.8,1,7),gl(e,-6,0,12.4),gl(e,-6,0,27.6),e.lamp({x:-20.5,y:2.4,z:12.2,w:.4,d:.4,color:0x9fb7d8,intensity:2,distance:4,flicker:.4}),$l(e,{id:`docMenu`,x:-20.2,y:1.16,z:17,label:`Menu, annotated`,docId:`orderSlip`}),eu(e,{id:`pickTapeRestaurant`,x:-18.4,y:.76,z:24,label:`Mini cassette — table 9`,item:`tape`,qty:1,shape:`card`,color:0xa48bd0}),lu(e,{id:`photoRestaurant`,x:-15,y:1.8,z:15,label:`The dining room`,detail:`One table is always set for two, even when the restaurant is closed.`}),tu(e,{id:`hideBar`,x:-21.8,y:0,z:23.4,label:`Crouch behind the bar`,kind:`bar`}),e.addLight(-15,1.2,19,6967196,2,8,{flicker:.2}),e.room({id:`kitchen`,name:`KITCHEN`,x:-24,z:30,w:21,d:14,h:4,tex:`tile`,floorTex:`tile`,sides:[`w`,`s`],doors:[{side:`s`,at:-18,width:1.8,id:`staffDoor`,label:`Staff room`}]}),e.lamp({x:-18,y:3.7,z:34,w:2,d:.4,color:0xa9c4c0,intensity:6,distance:10,flicker:.3}),e.lamp({x:-10,y:3.7,z:40,w:2,d:.4,color:0xa9c4c0,intensity:5,distance:9,flicker:.5});for(let t=0;t<3;t++){let n=new G(new K(5.5,.9,.8),e.solid(5528160,{metal:.5,rough:.35}));n.position.set(-20+t*.2,.45,31.6+t*4.2),e.group.add(n),e.addCollider(-22.7,-17.3,0,.9,31.2+t*4.2,32+t*4.2,{tag:`counter`});let r=new G(new K(5.6,.06,.9),e.solid(6975606,{metal:.7,rough:.2}));r.position.set(-20,.94,31.6+t*4.2),e.group.add(r)}let u=new G(new K(2.4,.95,1.1),e.solid(3817285,{metal:.6,rough:.35}));u.position.set(-5.2,.48,40),e.group.add(u);for(let t=0;t<4;t++){let n=new G(new q(.18,.18,.03,12),e.solid(1448478,{metal:.4}));n.position.set(-6.1+t%2*.8,.97,39.7+Math.floor(t/2)*.6),e.group.add(n)}e.addCollider(-6.5,-3.9,0,1,39.4,40.6,{tag:`stove`});for(let[t,n]of[[-23.4,33],[-23.4,36.6]]){let r=new G(new K(.5,.2,1.4),e.solid(9080984,{metal:.8,rough:.2}));r.position.set(t,1,n),e.group.add(r)}for(let t=0;t<5;t++){let n=new G(new q(.16,.13,.2,10),e.solid(6975606,{metal:.7,rough:.3}));n.position.set(-20+t*.6,1.7,30.7),e.group.add(n)}Cl(e,-22.6,0,42,Math.PI/2,{w:4,h:2,boxes:!0}),tu(e,{id:`hideFreezer`,x:-5,y:0,z:31.6,label:`Step into the walk-in freezer`,kind:`freezer`});let d=new G(new K(2.4,2.6,2.4),e.solid(3359562,{metal:.4,rough:.3,opacity:.9}));d.position.set(-5,1.3,32.2),e.group.add(d),e.addCollider(-6.2,-3.8,0,2.6,31,33.4,{tag:`freezer`}),Z(e,-5,2.75,33.42,`WALK-IN`,{w:1.2,h:.24,color:`#9fb7b2`,size:40}),eu(e,{id:`pickMedkit`,x:-18.6,y:.98,z:33.6,label:`First aid kit`,item:`medkit`,qty:1,shape:`medkit`}),$l(e,{id:`docOrderSlip`,x:-21.2,y:1,z:39.5,label:`Dinner order, never sent`,docId:`orderSlip2`}),lu(e,{id:`photoKitchen`,x:-10,y:1.6,z:38,label:`The kitchen at close`,detail:`Something has been cooking since 1998.`}),e.room({id:`staff`,name:`STAFF ROOM`,x:-24,z:44,w:12,d:12,h:3.4,tex:`wallpaper`,floorTex:`carpetTeal`,sides:[`w`,`e`,`s`]}),e.lamp({x:-18,y:3.1,z:50,w:1.6,d:.4,color:0xa9bfb0,intensity:4.5,distance:8,flicker:.4});for(let t=0;t<4;t++)wl(e,-23.2,0,46+t*1.1,Math.PI/2);ml(e,-18,0,49,1.8,1.2),pl(e,-18,0,47.8,0),pl(e,-18,0,50.2,Math.PI);let f=new G(new q(.16,.13,.3,10),e.solid(2764597,{metal:.5}));f.position.set(-19.2,1.03,49.4),e.group.add(f),$l(e,{id:`docRoster`,x:-17.2,y:.79,z:49,label:`Shift roster`,docId:`roster`}),eu(e,{id:`pickTapeStaff`,x:-21.4,y:1.6,z:47.5,label:`Cassette — night porter`,item:`tape`,qty:1,shape:`card`,color:0xa48bd0}),tu(e,{id:`hideStaffLocker`,x:-22.9,y:0,z:48.2,label:`Hide in the staff locker`,kind:`locker`}),Z(e,-18,2.5,55.85,`STAFF ONLY`,{w:1.8,h:.3,color:`#86a78b`,size:40,rotY:Math.PI}),lu(e,{id:`photoRoster`,x:-18,y:1.6,z:50.2,label:`The roster`,detail:`Your own name is on the roster. You were not hired.`}),e.room({id:`laundry`,name:`LAUNDRY`,x:3,z:10,w:17,d:14,h:3.5,tex:`tile`,floorTex:`concrete`,sides:[`n`,`e`,`s`]}),e.lamp({x:7,y:3.2,z:17,w:1.8,d:.34,color:0xa9c4c0,intensity:4.2,distance:8,flicker:.55}),e.lamp({x:15,y:3.2,z:20,w:1.8,d:.34,color:0xa9c4c0,intensity:3.4,distance:7,flicker:.2});for(let t=0;t<4;t++)Tl(e,5.4+t*1.05,0,11.2,0,t%2==1);for(let t=0;t<3;t++)Tl(e,18.2,0,14+t*1.05,Math.PI/2,t%2==0);e.addCollider(4.6,9.4,0,1,10.6,11.9,{tag:`washers`}),Cl(e,10.4,0,22.6,Math.PI,{w:5,h:2,boxes:!0}),Ml(e,13.2,0,17.6,.4);let p=new G(new K(1.1,.9,.7),e.solid(4870232,{metal:.4}));p.position.set(15.4,.5,13.4),e.group.add(p);let m=new G(new K(.9,.4,.55),e.solid(0x9a94aa,{rough:.95}));m.position.set(15.4,1.1,13.4),e.group.add(m),tu(e,{id:`hideLinenCart`,x:15.4,y:0,z:13.4,label:`Hide under the linen`,kind:`cart`}),eu(e,{id:`pickStaffKey`,x:17.4,y:1.05,z:22.4,label:`Staff pass key`,item:`staffKey`,qty:1,shape:`card`,color:8824715}),eu(e,{id:`pickFuseLaundry`,x:7.2,y:1.2,z:22.4,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),eu(e,{id:`pickBatteryLaundry`,x:18.2,y:.9,z:17.2,label:`Torch battery`,item:`battery`,qty:1,shape:`battery`,color:6967196}),$l(e,{id:`docLaundryLog`,x:11.2,y:1.2,z:22.35,label:`Laundry log`,docId:`laundryLog`}),lu(e,{id:`photoLaundry`,x:6,y:1.6,z:12,label:`The machines`,detail:`One drum is still turning. There is no power.`}),e.room({id:`maint`,name:`MAINTENANCE`,x:3,z:24,w:17,d:14,h:3.5,tex:`concrete`,floorTex:`concrete`,sides:[`n`,`e`,`s`],doors:[{side:`s`,at:16,width:1.6,id:`serviceDoor`,label:`Service passage — storage`}]}),e.lamp({x:8,y:3.2,z:28,w:1.6,d:.34,color:0xa9c4c0,intensity:3.6,distance:8,flicker:.65}),e.lamp({x:15,y:3.2,z:34,w:1.6,d:.34,color:0xa9c4c0,intensity:3,distance:7,flicker:.3}),Dl(e,10,3,25,12,`x`),Dl(e,19.4,2.6,31,9,`z`),fl(e,6.5,0,34,0,{drawers:!0,papers:!0}),Cl(e,18.8,0,31,-Math.PI/2,{w:5,h:2.2,boxes:!0}),kl(e,12,1.1,24.85,Math.PI,3),su(e,{id:`breakerMaint`,x:12,y:1.5,z:25.4,label:`Hotel breaker panel`,system:`hotel`}),nu(e,{id:`securityTerminal`,x:4.4,y:1.2,z:32.6,label:`Security console — camera feeds`,system:`security`}),Rl(e,4.4,0,37.6,0,{w:1.1,h:.6}),$l(e,{id:`docMaintLog`,x:6.6,y:.8,z:33.6,label:`Maintenance log — boiler & lift`,docId:`maintenanceLog`}),eu(e,{id:`pickFuseMaint`,x:6.1,y:.83,z:34.4,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),tu(e,{id:`hideMaintLocker`,x:17.9,y:0,z:36.6,label:`Hide in the tool locker`,kind:`locker`}),wl(e,18,0,36.6,0,{h:2}),lu(e,{id:`photoMaint`,x:12,y:1.8,z:29,label:`The breaker panel`,detail:`Someone has wired the third floor to a circuit that does not exist.`}),e.room({id:`storage`,name:`STORAGE`,x:3,z:38,w:17,d:14,h:3.6,tex:`concrete`,floorTex:`concrete`,sides:[`e`,`s`]}),e.lamp({x:8,y:3.3,z:42,w:1.4,d:.34,color:0xa9c4c0,intensity:2.6,distance:7,flicker:.7}),e.lamp({x:16,y:3.3,z:47,w:1.4,d:.34,color:0xa9c4c0,intensity:2.2,distance:6,flicker:.4});for(let t=0;t<3;t++)Cl(e,5.4,0,41+t*4,0,{w:3.6,h:2.4,boxes:!0});Al(e,12.4,0,44,1.2),Al(e,13.7,0,44.3,.9,.3),Al(e,12.6,1.2,44.05,.9,.2,!1),Al(e,17.2,0,49.4,1,.4),Al(e,12.2,0,49.6,1.1,.1),Al(e,6.2,0,48.6,.8,.6),Al(e,7.1,.8,48.6,.6,.5,!1),eu(e,{id:`pickCamera`,x:12.4,y:1.2,z:44,label:`Instant camera — evidence kit`,item:`camera`,qty:1,shape:`camera`,color:6536624}),eu(e,{id:`pickFuseStorage`,x:5.4,y:1.85,z:45.2,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),$l(e,{id:`docManifest`,x:17.1,y:1,z:49.4,label:`Delivery manifest`,docId:`manifest`}),lu(e,{id:`photoStorage`,x:12,y:1.8,z:45,label:`The luggage`,detail:`Every case belongs to a guest who never checked out.`}),tu(e,{id:`hideStorageCrate`,x:12.2,y:0,z:50.8,label:`Hide behind the crates`,kind:`crates`}),e.room({id:`elev1`,name:`LIFT LOBBY 1F`,x:-2,z:66,w:4,d:4,h:3.4,tex:`marble`,floorTex:`marble`,sides:[`e`,`w`,`s`]}),Ol(e,0,0,70,Math.PI,`1F`),e.lamp({x:0,y:3.1,z:68,w:1.2,d:.3,color:0xbfc0dc,intensity:4,distance:6,flicker:.2}),ru(e,{id:`elevPanel1`,x:1.8,y:1.25,z:67.9,floor:1}),Z(e,0,3,66.16,`LIFT`,{w:.8,h:.26,color:`#8e93a6`,size:44,rotY:Math.PI});let h=new G(new K(.7,.9,.06),e.solid(1974827,{metal:.5}));h.position.set(-1.85,1.4,67.9),e.group.add(h),Z(e,-1.83,1.52,67.96,`FLOORS`,{w:.6,h:.16,color:`#63bdb0`,size:34,rotY:Math.PI/2}),e.room({id:`stairs`,name:`SERVICE STAIRS`,x:3,z:52,w:11,d:18,y:du,h:7.8,tex:`concrete`,floor:!1,ceil:!1,sides:[`n`,`e`,`s`],doors:[{side:`e`,at:68,width:1.8,id:`basementDoor`,label:`Boiler room B1`}]}),e.addCollider(2.86,3.14,du,0,52,70,{tag:`stairwall`}),e.addBox({x:8.5,z:54,w:11,d:4,y:0,h:.24,tex:`concrete`,collide:!0,texX:2,texY:1,name:`landing`}),e.addBox({x:8.5,z:68.5,w:11,d:3,y:du,h:.24,tex:`concrete`,collide:!0,texX:2,texY:1,name:`landing`}),e.stairs({x:3.6,z:56,w:9.8,d:11,y0:0,y1:du,axis:`z`,steps:18,tex:`concrete`}),e.addBox({x:8.5,z:52,w:11,d:.2,y:0,h:3.6,mat:e.solid(2764083),collide:!0,name:`shaftwall`}),e.addBox({x:8.5,z:70,w:11,d:.2,y:du,h:7.4,mat:e.solid(2764083),collide:!0,name:`shaftwall`}),Dl(e,8.5,3.2,60,16,`z`);for(let t=55;t<=68;t+=6){let n=new G(new ti(.09,8,8),new J({color:2303534,emissive:0x9aa8b8,emissiveIntensity:1.1}));n.position.set(12.4,2.7-Math.max(0,(t-56)*.38),t),e.group.add(n),e.addLight(12.4,2.6-Math.max(0,(t-56)*.38),t,9412792,2,6,{flicker:.4})}Z(e,12.4,2.4,54.8,`B1`,{w:.6,h:.4,color:`#bf5563`,size:60,rotY:Math.PI/2}),$l(e,{id:`docBasementNote`,x:5.2,y:.55,z:53.2,label:`Torn note on the landing`,docId:`basementNote`,wall:!0,rotY:0}),lu(e,{id:`photoStairs`,x:8,y:.4,z:60,label:`The service stairs`,detail:`The stairs are wet. It has not rained.`}),e.room({id:`corridor2`,name:`GUEST CORRIDOR 2F`,x:-3,z:10,w:6,d:56,y:Q,h:3.3,tex:`wallpaper`,floorTex:`carpet`,sides:[`n`,`e`,`w`,`s`],doors:[{side:`w`,at:17,width:1.9,id:`room201`,label:`Room 201`},{side:`w`,at:31,width:1.9,id:`room203`,label:`Room 203`},{side:`w`,at:45,width:1.9,id:`room205`,label:`Room 205 — Suite`},{side:`w`,at:59,width:1.9,id:`room214`,label:`Room 214 — no record`,locked:!0,key:`masterKey`},{side:`e`,at:17,width:1.9,id:`room202`,label:`Room 202`},{side:`e`,at:31,width:1.9,id:`room204`,label:`Room 204`},{side:`e`,at:45,width:1.9,id:`room206`,label:`Room 206`},{side:`e`,at:58,width:1.4,id:`serviceRoom`,label:`Housekeeping`,locked:!n,key:`staffKey`},{side:`s`,at:0,width:2.4,opening:!0,header:2.7}]});for(let t=14;t<=62;t+=8)e.lamp({x:0,y:7.6,z:t,w:1.1,d:.34,color:0xb9b0d4,intensity:4.6,distance:8,flicker:t===30?.55:.1});yl(e,-2.84,6.6,24,Math.PI/2,1,.8,8),yl(e,2.84,6.6,36,-Math.PI/2,1,.8,9),yl(e,-2.84,6.6,50,Math.PI/2,1,.8,2);for(let[t,n]of[[17,`201`],[31,`203`],[45,`205`],[59,`214`]])Z(e,-2.86,6.949999999999999,t,n,{w:.7,h:.26,color:n===`214`?`#bf5563`:`#b9b4c6`,size:46,rotY:Math.PI/2});for(let[t,n]of[[17,`202`],[31,`204`],[45,`206`],[58,`HK`]])Z(e,2.86,6.949999999999999,t,n,{w:.7,h:.26,color:`#b9b4c6`,size:46,rotY:-Math.PI/2});let g=new G(new K(.9,1.8,.7),e.solid(3752780,{metal:.4,rough:.4}));g.position.set(2.4,5.5,12),e.group.add(g),e.addCollider(1.9,2.9,Q,6.3999999999999995,11.6,12.4,{tag:`ice`}),Z(e,2.4,6.55,12,`ICE`,{w:.5,h:.18,color:`#a9c4c0`,size:38,rotY:-Math.PI/2});let _=Sl(e,-2.82,5.6,40,Math.PI/2,1,1.7,`corridor2Mirror`);e.mirrors=e.mirrors||[],e.mirrors.push(_),iu(e,{id:`mirrorCorridor2`,x:-2.75,y:6.3,z:40}),tu(e,{id:`hideIce`,x:2.2,y:Q,z:13.2,label:`Press into the ice alcove`,kind:`alcove`}),eu(e,{id:`pickBattery206`,x:1.3,y:5.3999999999999995,z:63.4,label:`Torch battery`,item:`battery`,qty:1,shape:`battery`,color:6967196}),$l(e,{id:`docNotic214`,x:2.93,y:6.05,z:56.4,label:`Housekeeping notice — 214`,docId:`notice214`,wall:!0,rotY:-Math.PI/2}),lu(e,{id:`photoCorridor2`,x:0,y:6.3,z:52,label:`The guest corridor`,detail:`All the doors are closed. Behind one, a radio is playing.`});let v=(t,n,r,i,a,o,s,c)=>{e.room({id:t,name:n,x:r,z:i,w:a,d:o,y:Q,h:3,tex:`wallpaper`,floorTex:`carpet`,sides:s}),e.lamp({x:r+a/2,y:7.3,z:i+o/2,w:1,d:.3,color:0xb9b0d4,intensity:3.8,distance:7,flicker:.15})};v(`r201`,`ROOM 201`,-17,10,14,14,[`n`,`s`,`w`]),fu(e,-14.4,Q,15.5,Math.PI/2),ll(e,-16.2,Q,13.6),ul(e,-13.5,Q,10.5),yl(e,-10,6.5,23.85,Math.PI,1.1,.8,3),_l(e,-4.6,Q,12.6),$l(e,{id:`docGuest201`,x:-16.2,y:5.22,z:13.6,label:`Note under the lamp`,docId:`guestNote201`}),tu(e,{id:`hide201`,x:-16.2,y:Q,z:20.6,label:`Hide in the wardrobe`,kind:`wardrobe`}),dl(e,-16.2,Q,20.6,-Math.PI/2),v(`r202`,`ROOM 202`,3,10,14,14,[`n`,`e`,`s`]),fu(e,14.4,Q,15.5,-Math.PI/2),ll(e,16.2,Q,13.6),ul(e,13.5,Q,10.5),yl(e,10,6.5,23.85,Math.PI,1.1,.8,4),Sl(e,16.85,5.6,16.4,-Math.PI/2,1,1.7,`r202mirror`),eu(e,{id:`pickTape202`,x:16.2,y:5.22,z:13.6,label:`Answering machine tape`,item:`tape`,qty:1,shape:`card`,color:0xa48bd0}),eu(e,{id:`pickFilm202`,x:5.2,y:4.619999999999999,z:17.2,label:`Film pack`,item:`film`,qty:2,shape:`card`,color:6536624}),tu(e,{id:`hide202`,x:16.3,y:Q,z:20.4,label:`Hide in the wardrobe`,kind:`wardrobe`}),dl(e,16.3,Q,20.4,Math.PI/2),v(`r203`,`ROOM 203 — MRS VOSS`,-17,24,14,14,[`w`,`s`]),fu(e,-14.4,Q,29.5,Math.PI/2),ll(e,-16.2,Q,27.6),ul(e,-13.5,Q,24.5),hl(e,-5.8,Q,28.6,-Math.PI/2,{w:1.9}),ml(e,-8.2,Q,31.5,1.2,1.2);let y=Sl(e,-16.85,5.6,34.5,-Math.PI/2,1.1,1.8,`r203mirror`);e.mirrors=e.mirrors||[],e.mirrors.push(y),iu(e,{id:`mirror203`,x:-16.7,y:6.3999999999999995,z:34.5}),pu(e,-9.4,Q,33.2),cu(e,{id:`npcVoss`,x:-9.4,y:5.8,z:33.2,label:`Speak to Mrs Voss`,npcId:`voss`}),$l(e,{id:`docVossLetter`,x:-16.2,y:5.22,z:27.6,label:`Letter, unsent`,docId:`vossLetter`}),eu(e,{id:`pickFilm203`,x:-13.5,y:5.52,z:24.5,label:`Film pack`,item:`film`,qty:2,shape:`card`,color:6536624}),lu(e,{id:`photo203`,x:-13,y:6.199999999999999,z:30,label:`Mrs Voss's room`,detail:`Her reflection does not sit where she sits.`}),v(`r204`,`ROOM 204 — ILYIN PARTY`,3,24,14,14,[`e`,`s`]),fu(e,14.4,Q,29.5,-Math.PI/2),fu(e,7.4,Q,35.4,0),ll(e,16.2,Q,27.6),ul(e,13.5,Q,24.5),Al(e,5.4,Q,26.2,.9,.2),Al(e,8.6,Q,36.2,1,.5),$l(e,{id:`docIlyin`,x:5.4,y:5.5,z:26.2,label:`Postcard, addressed to no one`,docId:`ilyinPostcard`}),lu(e,{id:`photo204`,x:10,y:6.199999999999999,z:30,label:`The Ilyin party's luggage`,detail:`Seven suitcases. Six guests are registered.`}),tu(e,{id:`hide204`,x:16.2,y:Q,z:36.2,label:`Hide behind the trunks`,kind:`crates`}),v(`r205`,`SUITE 205`,-17,38,14,14,[`w`,`s`]),fu(e,-14.4,Q,43.5,Math.PI/2),ll(e,-16.2,Q,41.6),ul(e,-13.5,Q,38.5),hl(e,-16.4,Q,49.8,Math.PI/2,{w:1.9}),fl(e,-8.6,Q,46.4,-Math.PI/2,{papers:!0}),pl(e,-7.4,Q,46.4,Math.PI/2),gl(e,-5.4,Q,48.8),yl(e,-12,6.6,51.85,Math.PI,1.6,1,5);let b=new G(new K(.55,.55,.3),e.solid(3817288,{metal:.6,rough:.35}));b.position.set(-16.4,5.8,43.6),e.group.add(b),ou(e,{id:`safe205`,x:-16.4,y:5.85,z:43.95,label:`In-room safe — 4 digit code`,code:`0812`,flag:`safe205Open`,hint:`The code is written on a card in this suite.`}),$l(e,{id:`docSafeLetter`,x:-8.8,y:5.3999999999999995,z:46.2,label:`Guest services card`,docId:`safeLetter`}),e.addInteract({id:`pickMasterKey`,kind:`pickup`,label:`Master key — floor 2`,pos:[-16.4,5.8,43.6],radius:1.6,data:{item:`masterKey`,qty:1},enabled:!!t.flags.safe205Open}),v(`r206`,`ROOM 206`,3,38,14,14,[`e`,`s`]),fu(e,14.4,Q,43.5,-Math.PI/2),ll(e,16.2,Q,41.6),ul(e,13.5,Q,38.5),Sl(e,16.85,5.6,46.8,-Math.PI/2,1,1.7,`r206mirror`),Ml(e,8.4,Q,46.4,.2),$l(e,{id:`docRoom206`,x:5.4,y:5.22,z:40.2,label:`Housekeeping checklist`,docId:`room206note`}),tu(e,{id:`hide206`,x:16.4,y:Q,z:48.4,label:`Hide in the wardrobe`,kind:`wardrobe`}),dl(e,16.4,Q,48.4,Math.PI/2),lu(e,{id:`photo206`,x:10,y:6.199999999999999,z:44,label:`Suite 206, prepared`,detail:`The bed is made. There is a handprint in the headboard.`}),e.room({id:`hk`,name:`HOUSEKEEPING`,x:3,z:52,w:11,d:12,y:Q,h:3,tex:`wallpaper`,floorTex:`carpetTeal`,sides:[`n`,`e`,`s`]}),e.lamp({x:8,y:7.3,z:58,w:1.4,d:.3,color:0xa9bfb0,intensity:3.2,distance:7,flicker:.5}),Cl(e,5,Q,53.6,0,{w:3,h:2,boxes:!0});let x=new G(new K(1,.9,.6),e.solid(4870232));x.position.set(11.4,5.05,59),e.group.add(x),tu(e,{id:`hideHK`,x:11.4,y:Q,z:59,label:`Hide behind the housekeeping cart`,kind:`cart`}),eu(e,{id:`pickFuseHK`,x:5,y:6.1,z:53.6,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),$l(e,{id:`docLinenInvoice`,x:11.4,y:5.55,z:59,label:`Linen invoice — 214`,docId:`linenInvoice`}),lu(e,{id:`photoHK`,x:8,y:6.199999999999999,z:57,label:`Housekeeping`,detail:`A uniform hangs here, still warm.`}),e.room({id:`r214`,name:`ROOM 214`,x:-17,z:52,w:14,d:12,y:Q,h:3,tex:`wallpaperRed`,floorTex:`carpet`,sides:[`n`,`w`,`s`]}),e.lamp({x:-10,y:7.3,z:58,w:.5,d:.5,color:0xbf9fb0,intensity:2.6,distance:7,flicker:.8}),fu(e,-14.4,Q,57.5,Math.PI/2),ll(e,-16.2,Q,55.8),mu(e,-16.8,4.8999999999999995,58,Math.PI/2);let S=Sl(e,-16.85,5.6,53.8,Math.PI/2,1,1.7,`r214mirror`);e.mirrors=e.mirrors||[],e.mirrors.push(S),iu(e,{id:`mirror214`,x:-16.7,y:6.3999999999999995,z:53.8}),$l(e,{id:`docRoom214`,x:-16.2,y:5.22,z:55.8,label:`Diary of a guest who never arrived`,docId:`room214Diary`}),lu(e,{id:`photo214`,x:-10,y:6.3999999999999995,z:58,label:`The clock wall`,detail:`Twelve clocks. Every one of them is wrong by the same four minutes.`}),e.addLight(-10,6,57,8003114,3,8,{flicker:.5}),e.addInteract({id:`room214Whisper`,kind:`inspect`,label:`Listen at the wall`,pos:[-16.4,6,60.2],radius:2.4,data:{event:`whisper214`}}),e.room({id:`elev2`,name:`LIFT LOBBY 2F`,x:-2,z:66,w:4,d:4,y:Q,h:3.4,tex:`marble`,floorTex:`marble`,sides:[`e`,`w`,`s`]}),Ol(e,0,Q,70,Math.PI,`2F`),e.lamp({x:0,y:7.699999999999999,z:68,w:1.2,d:.3,color:0xbfc0dc,intensity:4,distance:6,flicker:.1}),ru(e,{id:`elevPanel2`,x:1.8,y:5.85,z:67.9,floor:2}),Z(e,0,7.6,66.16,`2F`,{w:.6,h:.26,color:`#8e93a6`,size:44,rotY:Math.PI}),lu(e,{id:`photoLift`,x:0,y:6.1,z:68.2,label:`The lift landing`,detail:`The floor indicator says B1. You are on the second floor.`}),e.room({id:`boiler`,name:`BOILER ROOM B1`,x:3,z:30,w:19,d:22,y:du,h:3.4,tex:`concrete`,floorTex:`concrete`,sides:[`n`,`e`,`s`,`w`],doors:[{side:`s`,at:18,width:2,opening:!0,header:2.4},{side:`w`,at:42,width:1.7,id:`secretDoor`,label:`A seam in the wall`,hidden:!0,locked:!0}]}),e.lamp({x:7,y:-1.2000000000000002,z:36,w:1.2,d:.3,color:0x9fb0a8,intensity:2.6,distance:8,flicker:.6}),e.lamp({x:16,y:-1.2000000000000002,z:46,w:1.2,d:.3,color:0x9fb0a8,intensity:2.2,distance:8,flicker:.4}),El(e,8,du,42),e.addLight(8,-3,44,8003114,4,9,{flicker:.3}),Dl(e,15,-1.2000000000000002,40,18,`z`,{count:3}),Dl(e,10,-1.4000000000000004,32,12,`x`,{count:2}),kl(e,20.2,-3,35,-Math.PI/2,4),su(e,{id:`breakerBasement`,x:20.2,y:-2.6,z:33.6,label:`Basement distribution board`,system:`hotel`}),Al(e,5,du,33,1,.2),Al(e,16.6,du,31.4,.9,.4),Al(e,15.8,du,32,.7,.1),jl(e,19.4,du,39.4,4147790),jl(e,19.4,du,40.6,3818562),fl(e,6,du,30.8,Math.PI,{papers:!0}),eu(e,{id:`pickFuseBasement`,x:6,y:-3.4000000000000004,z:30.8,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),$l(e,{id:`docBoilerNote`,x:19.2,y:-2.8000000000000003,z:32.2,label:`Boiler inspection sheet`,docId:`maintenanceLog2`}),tu(e,{id:`hideBoiler`,x:4.4,y:du,z:39.6,label:`Hide behind the boiler`,kind:`crates`}),e.addInteract({id:`boilerValve`,kind:`valve`,label:`Boiler pressure valve`,pos:[8,-2.9000000000000004,43.3],radius:2.7,data:{flag:`boilerFixed`}}),lu(e,{id:`photoBoiler`,x:8,y:-2.8000000000000003,z:45,label:`The boiler`,detail:`The pressure gauge is all the way past the red. The boiler is cold.`});let C=new J({color:2761776,emissive:6536624,emissiveIntensity:.1});[[8.4,30.2,0],[3.14,36.5,Math.PI/2],[21.86,46.5,-Math.PI/2]].forEach(([t,n,r],i)=>{let a=new G(new q(.3,.3,.06,6),C.clone());a.rotation.z=Math.PI/2,a.rotation.y=r,a.position.set(t,-2.9000000000000004,n),e.group.add(a),au(e,{id:`glyph`+i,x:t,y:-2.9000000000000004,z:n+(i===0?.4:0),label:`Carved plate — ${i+1} of 3`,index:i})}),e.addLight(12,-2,38,4678988,2,9),e.room({id:`b2`,name:`SERVICE TUNNEL`,x:14,z:52,w:8,d:18,y:du,h:3.4,tex:`concrete`,floorTex:`concrete`,sides:[`e`,`s`]}),e.lamp({x:18,y:-1.2000000000000002,z:58,w:1,d:.26,color:0x9fb0a8,intensity:1.8,distance:7,flicker:.8}),Dl(e,17.8,-1.4000000000000004,61,12,`z`),Al(e,20.4,du,56,.9,.3),Al(e,20.4,du,64.6,1,.2),$l(e,{id:`docTunnelNote`,x:15.2,y:-2.7,z:66.2,label:`Note taped to the tunnel wall`,docId:`basementNote2`,wall:!0,rotY:0}),e.room({id:`ward`,name:`THE WARD`,x:-10,z:34,w:13,d:16,y:du,h:3.6,tex:`darkPanel`,floorTex:`dirt`,sides:[`n`,`s`,`w`],ceil:!1}),e.setFog(329485,.034),ql(e,-3.4,du,42,2.4),Jl(e,-8,du,36.5,7),Jl(e,1.4,du,47.5,6),Jl(e,-6,du,48.5,5),Wl(e,-7.4,du,38.4,3.6,.42),Wl(e,.2,du,46.2,3.6,.42);let w=new G(new K(2.2,1,1.2),e.solid(2892848,{rough:.6}));w.position.set(-3.4,-3.7,44.2),e.group.add(w),e.addCollider(-4.5,-2.3,du,-3.1,43.6,44.8,{tag:`altar`});let T=new G(new K(2.5,.1,1.4),e.solid(3813432,{rough:.4}));T.position.set(-3.4,-3.1500000000000004,44.2),e.group.add(T),eu(e,{id:`pickFloor3Key`,x:-3.4,y:-3.1,z:44.2,label:`Third floor key — brass, unlabelled`,item:`floor3Key`,qty:1,shape:`card`,color:0xbf5563}),$l(e,{id:`docWardLedger`,x:-3.4,y:-3.08,z:44,label:`The ward ledger`,docId:`wardLedger`}),lu(e,{id:`photoWard`,x:-3.4,y:-2.6,z:42,label:`The ward`,detail:`A circle cut into the floor, and the names of everyone who checked in.`}),e.addLight(-3.4,-1.8000000000000003,42,6967196,5,12,{flicker:.3}),tu(e,{id:`hideWard`,x:-9,y:du,z:48,label:`Hide in the dark alcove`,kind:`alcove`}),e.room({id:`landing3`,name:`3F LANDING`,x:-3,z:56,w:6,d:10,y:uu,h:3.4,tex:`wallpaperRed`,floorTex:`marble`,sides:[`n`,`e`,`w`,`s`],doors:[{side:`n`,at:0,width:2.2,opening:!0,header:2.5},{side:`s`,at:0,width:2.2,id:`floor3Door`,label:`The Concierge suite`,locked:!0,key:`floor3Key`}]}),e.lamp({x:0,y:12.299999999999999,z:60,w:1,d:.3,color:0xbfa9c8,intensity:2.4,distance:7,flicker:.6}),e.room({id:`elev3`,name:`LIFT LOBBY 3F`,x:-2,z:52,w:4,d:4,y:uu,h:3.4,tex:`marble`,floorTex:`marble`,sides:[`n`,`e`,`w`]}),Ol(e,0,uu,52,0,`3F`),ru(e,{id:`elevPanel3`,x:1.8,y:10.45,z:54.2,floor:3}),Z(e,0,12.2,55.84,`3F — PRIVATE`,{w:1.8,h:.3,color:`#bf5563`,size:38,rotY:Math.PI/2}),e.room({id:`suite3`,name:`THE CONCIERGE`,x:-12,z:66,w:24,d:16,y:uu,h:4.6,tex:`wallpaperRed`,floorTex:`marble`,sides:[`s`,`e`,`w`],ceil:!0}),e.lamp({x:-6,y:13.399999999999999,z:72,w:1.4,d:.3,color:0xbfa9c8,intensity:3.2,distance:8,flicker:.5}),e.lamp({x:6,y:13.399999999999999,z:78,w:1.4,d:.3,color:0xbfa9c8,intensity:2.8,distance:8,flicker:.35}),Wl(e,-9,uu,70,4.6,.5),Wl(e,9,uu,70,4.6,.5),Wl(e,-9,uu,79,4.6,.5),Wl(e,9,uu,79,4.6,.5),fl(e,0,uu,72.4,0,{papers:!0}),pl(e,0,uu,71.2,Math.PI);for(let t=0;t<5;t++){let n=Sl(e,-8+t*4,10.299999999999999,66.16,0,1.4,2.6,`suiteMirror`+t);n.fig.visible=!0,n.fig.material.opacity=.08,e.mirrors=e.mirrors||[],e.mirrors.push(n)}ql(e,0,uu,76.4,3.2),Jl(e,-5,uu,74.5,9),Jl(e,5,uu,74.5,9),e.addLight(0,11.2,76,6967196,6,14,{flicker:.4}),$l(e,{id:`docConfession`,x:0,y:10.02,z:72.2,label:`The Concierge's confession`,docId:`confession`}),e.addInteract({id:`finaleSeal`,kind:`finale`,label:`The ledger of names — seal it`,pos:[-2.2,10.399999999999999,73.2],radius:2.6,data:{choice:`seal`}}),e.addInteract({id:`finaleExpose`,kind:`finale`,label:`The telephone — call the press`,pos:[2.6,10.399999999999999,72.2],radius:2.6,data:{choice:`expose`}}),e.addInteract({id:`finaleLeave`,kind:`finale`,label:`The mirror — step through`,pos:[0,10.399999999999999,78.2],radius:2.6,data:{choice:`leave`}});let E=new G(new K(.24,.12,.3),e.solid(1711652,{rough:.5}));E.position.set(2.6,10.379999999999999,72.2),e.group.add(E);let D=new G(new K(.24,.06,.07),e.solid(2369582));return D.position.set(2.6,10.45,72.2),e.group.add(D),lu(e,{id:`photoSuite`,x:0,y:11.2,z:74,label:`The Concierge's suite`,detail:`Five mirrors. Five reflections. Only one of them is moving.`}),e.entityRoutes={concierge:[{x:0,y:0,z:12},{x:0,y:0,z:34},{x:0,y:0,z:58},{x:-12,y:0,z:20},{x:0,y:0,z:22},{x:-6,y:0,z:4},{x:7,y:0,z:4},{x:12,y:0,z:44}],tenant:[{x:-12,y:Q,z:30},{x:0,y:Q,z:22},{x:10,y:Q,z:41},{x:0,y:Q,z:55},{x:-10,y:Q,z:56},{x:0,y:Q,z:36}],chorus:[],warden:[]},e.cameras=[{id:`lobby`,name:`CAM 01 — LOBBY`,pos:[11.6,4.6,8.4],look:[-3,1.2,0]},{id:`reception`,name:`CAM 02 — RECEPTION`,pos:[-12.4,3,7.6],look:[-5,1.1,2]},{id:`corridor`,name:`CAM 03 — GROUND CORRIDOR`,pos:[0,3.4,12.6],look:[0,1.2,60]},{id:`kitchen`,name:`CAM 04 — KITCHEN`,pos:[-22.8,3.2,31],look:[-10,1,40]},{id:`basement`,name:`CAM 05 — BOILER ROOM`,pos:[4,-1.4000000000000004,31.2],look:[10,-3.2,46]},{id:`floor2`,name:`CAM 06 — 2F CORRIDOR`,pos:[0,7.5,14],look:[0,5.8,58]}],e.markers.elevator=new H(0,0,68),e.setFog(329485,.034),{title:`THE MERIDIAN HOTEL`,subtitle:`PROPERTY 07`,spawn:{x:0,y:.05,z:5.5,yaw:Math.PI},cameras:e.cameras,elevators:{1:{x:0,y:.05,z:68,yaw:0,name:`Lift lobby — 1F`},2:{x:0,y:4.6499999999999995,z:68,yaw:0,name:`Lift lobby — 2F`},3:{x:0,y:9.25,z:54,yaw:Math.PI,name:`Lift lobby — 3F`}},basements:{}}}var gu=-5;function _u(e,t,n,r,i,a,o={}){let s=new W,c=new J({color:924196,metalness:.6,roughness:.18,transparent:!0,opacity:.55}),l=new G(new $r(r,2.5),c);l.position.y=1.35,s.add(l);let u=e.solid(2370357,{metal:.5,rough:.35}),d=new G(new K(r+.2,.12,.14),u);d.position.y=2.66,s.add(d);for(let e of[-1,1]){let t=new G(new K(.12,2.7,.14),u);t.position.set(r/2*e,1.35,0),s.add(t)}let f=new G(new K(.06,2.5,.08),u);return f.position.set(0,1.35,0),s.add(f),s.position.set(t,0,n),s.rotation.y=i,e.group.add(s),s}function vu(e,t,n,r,i,a={}){let o=new W,{w:s=8,h:c=1.2,color:l=`#63bdb0`,bg:u=`rgba(14,32,32,.92)`,rotY:d=0}=a,f=new G(new K(s,c,.18),e.solid(1120800,{metal:.4,rough:.5}));o.add(f);let p=Z(e,0,0,0,i,{w:s*.92,h:c*.72,color:l,bg:u,size:62,emissive:!0,tracking:4});return p.position.z=.1,o.add(p),o.position.set(t,n,r),o.rotation.y=d,e.group.add(o),e.addLight(t,n,r+1,2785140,2.2,6),o}function yu(e,t,n,r=0){let i=new W,a=new G(new K(1.6,1.8,.06),new J({color:2240572,metalness:.4,roughness:.15,transparent:!0,opacity:.3}));a.position.y=1,i.add(a);let o=new G(new K(1.7,.08,.12),e.solid(2764856));o.position.y=1.92,i.add(o);let s=new G(new K(1.6,.24,.7),e.solid(2369584));return s.position.y=.12,i.add(s),i.position.set(t,0,n),i.rotation.y=r,e.group.add(i),i}function bu(e,t){e.setFog(263948,.021),e.engine.hemi.intensity=.3,e.ambient.intensity=.26,e.engine.setExposure(1),t.mode,t.flags.securityArmed,e.room({id:`atrium`,name:`ATRIUM`,x:-24,z:-4,w:48,d:34,h:9,tex:`darkPanel`,floorTex:`shoppingTile`,ceilingTex:`ceiling`,ceil:!1,doors:[{side:`n`,at:0,width:6,id:`mallEntrance`,label:`Boarded entrance`,locked:!0},{side:`s`,at:0,width:16,opening:!0,header:6.4},{side:`w`,at:10,width:5,opening:!0,header:4.4},{side:`w`,at:24,width:5,opening:!0,header:4.4},{side:`e`,at:10,width:5,opening:!0,header:4.4},{side:`e`,at:24,width:5,opening:!0,header:4.4}]});let n=new J({color:661030,emissive:1781582,emissiveIntensity:.7,transparent:!0,opacity:.9}),r=new G(new $r(30,20),n);r.rotation.x=Math.PI/2,r.position.set(0,9.02,13),e.group.add(r);for(let t=0;t<7;t++){let n=new G(new K(.35,9,.35),e.solid(1712168,{metal:.3}));n.position.set(-14+t*4.7,4.5,13),e.group.add(n)}let i=new G(new q(7,13,9,24,1,!0),new Tr({color:2771560,transparent:!0,opacity:.055,side:2,depthWrite:!1}));i.position.set(-2,4.4,13),e.group.add(i),e.addLight(-2,7.4,13,4154248,9,26);for(let[t,n]of[[-18,-1],[18,-1],[-18,27],[18,27],[0,6],[0,23]])e.lamp({x:t,y:8.4,z:n,w:1.8,d:.4,color:0xa9b8cc,intensity:5.5,distance:15,flicker:.12});Vl(e,0,0,12),Hl(e,-13,0,20,0,!0),Hl(e,13,0,20,Math.PI,!1),Gl(e,-7,0,6,0),Gl(e,7,0,6,0),Gl(e,-7,0,26,Math.PI),Gl(e,7,0,26,Math.PI),gl(e,-10,0,2,1.5),gl(e,10,0,2,1.5),gl(e,-19,0,29,1.4),gl(e,19,0,29,1.4),Wl(e,-20,0,14,9,.55),Wl(e,20,0,14,9,.55),Wl(e,-20,0,4,9,.55),Wl(e,20,0,4,9,.55);for(let t=0;t<4;t++){let n=Pl(e,-6+t*4,0,30.4,Math.PI+t*.2,{color:9407136});e.chorusProps=e.chorusProps||[],e.chorusProps.push({obj:n,base:n.position.clone(),kind:`mannequin`})}let a=new W;a.add(new G(new K(3.4,1.1,1.8),e.solid(2764858,{rough:.6})));let o=new G(new K(3.6,.1,2),e.solid(3817804));o.position.y=.6,a.add(o),a.position.set(-8,.45,17),e.group.add(a),e.addCollider(-9.7,-6.3,0,1.1,16.1,17.9,{tag:`kiosk`});let s=new G(new K(.35,.22,.4),e.solid(1711652));s.position.set(-8.8,1.1,17),e.group.add(s),Z(e,0,7,-3.84,`MERIDIAN GALLERIA`,{w:10,h:1.2,color:`#c3c6d8`,size:74,rotY:Math.PI,emissive:!0}),Z(e,0,6,-3.84,`LEVEL 1   ·   WEST / EAST WINGS   ·   FOOD HALL   ·   CINEMA`,{w:12,h:.5,color:`#6f8098`,size:30,rotY:Math.PI}),vu(e,-9,4.6,29.85,`WEST WING`,{w:5,h:.8,color:`#8f7fc0`,rotY:Math.PI}),vu(e,9,4.6,29.85,`EAST WING`,{w:5,h:.8,color:`#63bdb0`,rotY:Math.PI}),vu(e,0,4.9,29.85,`FOOD HALL`,{w:6,h:.9,color:`#a9c4b0`,rotY:Math.PI});for(let[t,n,r]of[[-23.5,14,Math.PI/2],[23.5,14,-Math.PI/2],[0,29.5,Math.PI]])zl(e,t,3.8,n,r);let c=new W;c.add(new G(new K(.12,3.2,1.9),e.solid(1711911)));let l=Z(e,0,0,0,`DIRECTORY`,{w:1.5,h:.3,color:`#96a2b8`,size:38});l.position.set(.08,1.2,0),l.rotation.y=Math.PI/2,c.add(l),c.position.set(6.5,1.6,4),e.group.add(c),e.addCollider(6.3,6.7,0,3.2,3,5,{tag:`directory`}),$l(e,{id:`docMallNews`,x:-7.4,y:1.12,z:16.8,label:`Newspaper, folded`,docId:`mallNews`}),lu(e,{id:`photoAtrium`,x:0,y:2.4,z:14,label:`The atrium`,detail:`The fountain is dry. The water on the floor is not from the fountain.`}),tu(e,{id:`hideKiosk`,x:-8,y:0,z:18.6,label:`Hide behind the kiosk`,kind:`kiosk`}),e.addInteract({id:`atriumWhisper`,kind:`inspect`,label:`Listen to the fountain`,pos:[0,1,14.1],radius:2.6,data:{event:`chorusFountain`}}),e.room({id:`westWing`,name:`WEST WING`,x:-36,z:4,w:12,d:24,h:4.6,tex:`darkPanel`,floorTex:`shoppingTile`,sides:[`n`,`s`,`w`],doors:[{side:`w`,at:7,width:2.4,id:`shopW1`,label:`Halcyon Home`},{side:`w`,at:16,width:2.4,id:`shopW2`,label:`Ninth & Thread`},{side:`w`,at:26,width:2,id:`shopW3`,label:`Unit W3 — sealed`,locked:!0,code:`0203`}]});for(let t of[8,16,24])e.lamp({x:-30,y:4.2,z:t,w:1.4,d:.34,color:0xa9b8cc,intensity:4.2,distance:9,flicker:t===16?.5:.1});vu(e,-30,3.4,4.15,`WEST WING · LEVEL 1`,{w:6,h:.6,color:`#8f7fc0`,bg:`rgba(20,16,32,.9)`}),Gl(e,-30,0,20,Math.PI/2),gl(e,-34,0,6),zl(e,-25.2,3.6,26,-Math.PI/2),lu(e,{id:`photoWestWing`,x:-30,y:1.8,z:12,label:`The west wing`,detail:`Three shopfronts. Only two have doors.`}),e.room({id:`w1`,name:`HALCYON HOME`,x:-48,z:4,w:12,d:7,h:3.8,tex:`wallpaper`,floorTex:`wood`,sides:[`n`,`s`,`w`]}),_u(e,-36.1,7,5.6,-Math.PI/2,`HALCYON`),Z(e,-36.06,2.55,7,`HALCYON HOME`,{w:3.4,h:.5,color:`#a9b8cc`,size:44,rotY:Math.PI/2}),e.lamp({x:-42,y:3.5,z:7.5,w:3.4,d:.4,color:0xb9c4d8,intensity:4,distance:9,flicker:.25}),Cl(e,-47,0,5.4,Math.PI/2,{w:2.4,h:2,boxes:!0}),Cl(e,-47,0,8.4,Math.PI/2,{w:2.4,h:2,boxes:!0}),hl(e,-39,0,9.4,Math.PI,{w:2}),ml(e,-38.6,0,6.4,1.2,1.2),yu(e,-33.9,5,0),$l(e,{id:`docHalcyon`,x:-38.6,y:.79,z:6.4,label:`Stock ledger — Halcyon Home`,docId:`halcyonLedger`}),e.addInteract({id:`inspectW1`,kind:`inspect`,label:`Inspect Halcyon Home`,pos:[-41,1.4,8.4],radius:3.2,data:{event:`inspectStore`,store:`Halcyon Home`}}),tu(e,{id:`hideW1`,x:-39,y:0,z:9.4,label:`Hide behind the sofa`,kind:`couch`}),lu(e,{id:`photoW1`,x:-41,y:1.6,z:7,label:`Halcyon Home`,detail:`Every clock in the store is stopped at the same minute.`}),e.room({id:`w2`,name:`NINTH & THREAD`,x:-48,z:12,w:12,d:8,h:3.8,tex:`wallpaperRed`,floorTex:`wood`,sides:[`n`,`s`,`w`]}),_u(e,-36.1,16,6,-Math.PI/2,`NINTH`),Z(e,-36.06,2.55,16,`NINTH & THREAD`,{w:3.6,h:.5,color:`#c3b6d8`,size:42,rotY:Math.PI/2}),e.lamp({x:-42,y:3.5,z:16,w:3,d:.4,color:0xc0b0cc,intensity:3.2,distance:8,flicker:.55});for(let t=0;t<3;t++){let n=Pl(e,-42+t*2.2,0,17.4,-.4+t*.2,{color:0x9a8f9e,headTilt:.2});e.chorusProps=e.chorusProps||[],e.chorusProps.push({obj:n,base:n.position.clone(),kind:`mannequin`})}Cl(e,-47,0,14.5,Math.PI/2,{w:2,h:2,boxes:!1});let u=new W;for(let t=0;t<3;t++){let n=new G(new q(.02,.02,2.4,6),e.solid(4868690,{metal:.6}));n.rotation.z=Math.PI/2,n.position.set(0,1.6-t*.2,-1+t),u.add(n);for(let n=0;n<5;n++){let r=new G(new K(.3,.7,.04),e.solid([3813440,3689028,4861752][t]));r.position.set(-1+n*.5,1.2-t*.2,-1+t),u.add(r)}}u.position.set(-38.6,0,14),e.group.add(u),e.addCollider(-41,-36.2,0,1.7,13,15),$l(e,{id:`docNinth`,x:-44.6,y:1.62,z:15.2,label:`Fitting room log`,docId:`ninthLog`,wall:!0,rotY:Math.PI/2}),e.addInteract({id:`inspectW2`,kind:`inspect`,label:`Inspect Ninth & Thread`,pos:[-41,1.4,16],radius:3.2,data:{event:`inspectStore`,store:`Ninth & Thread`}}),tu(e,{id:`hideW2`,x:-38,y:0,z:18.4,label:`Hide among the clothes`,kind:`rack`}),lu(e,{id:`photoW2`,x:-42,y:1.6,z:16,label:`Ninth & Thread`,detail:`The mannequins are arranged to face the door you came in.`}),e.room({id:`w3`,name:`UNIT W3`,x:-48,z:21,w:12,d:7,h:3,tex:`darkPanel`,floorTex:`dirt`,sides:[`n`,`s`]}),e.lamp({x:-42,y:2.7,z:24.5,w:.8,d:.3,color:0x9fb0a8,intensity:1.2,distance:6,flicker:.85}),Z(e,-41.8,2.6,21.15,`UNIT W3 — NOT ON PLAN`,{w:2.4,h:.3,color:`#bf5563`,size:32,rotY:0});for(let t=0;t<4;t++)Pl(e,-46+t*2.4,0,26.4,Math.PI-.2,{color:9274516});Yl(e,-44.2,.02,23.2),lu(e,{id:`photoW3`,x:-42,y:1.8,z:24.5,label:`The unit with no door`,detail:`Four mannequins, all facing the back wall. None of them are on the plan.`}),e.addInteract({id:`w3BackWall`,kind:`inspect`,label:`Push the back wall`,pos:[-47.5,1.4,25],radius:2.8,data:{event:`openHiddenUnit`}}),e.room({id:`eastWing`,name:`EAST WING`,x:24,z:4,w:12,d:24,h:4.6,tex:`darkPanel`,floorTex:`shoppingTile`,sides:[`n`,`s`,`e`],doors:[{side:`e`,at:7,width:2.4,id:`shopE1`,label:`Cobalt Optics`},{side:`e`,at:16,width:2.4,id:`shopE2`,label:`Vantage Athletic`},{side:`e`,at:25,width:2.4,id:`arcadeDoor`,label:`The Arcade`}]});for(let t of[8,16,25])e.lamp({x:30,y:4.2,z:t,w:1.4,d:.34,color:0xa9b8cc,intensity:4.2,distance:9,flicker:t===25?.35:.1});vu(e,30,3.4,4.15,`EAST WING · LEVEL 1`,{w:6,h:.6,color:`#63bdb0`,bg:`rgba(12,28,28,.9)`}),Gl(e,30,0,12,-Math.PI/2),Fl(e,34.4,0,6.2,-Math.PI/2),zl(e,25.2,3.6,26,Math.PI/2),lu(e,{id:`photoEastWing`,x:30,y:1.8,z:12,label:`The east wing`,detail:`The arcade is lit. It has been closed for nine years.`}),e.room({id:`e1`,name:`COBALT OPTICS`,x:36,z:4,w:12,d:7,h:3.8,tex:`darkPanel`,floorTex:`shoppingTile`,sides:[`n`,`s`,`e`]}),_u(e,36.1,7,5.6,Math.PI/2,`COBALT`),Z(e,36.06,2.55,7,`COBALT OPTICS`,{w:3.4,h:.5,color:`#63bdb0`,size:44,rotY:-Math.PI/2}),e.lamp({x:42,y:3.5,z:7.5,w:3.4,d:.4,color:0xa9c4c0,intensity:3.6,distance:9,flicker:.4});for(let t=0;t<3;t++){let n=new G(new K(.8,.95,2.2),e.solid(2896960,{metal:.3}));n.position.set(39+t*.9,.48,5.6),e.group.add(n);for(let n=0;n<3;n++){let r=new G(new q(.09,.09,.03,12),e.solid(857120,{metal:.8,rough:.15}));r.position.set(39+t*.9,1,4.9+n*.6),e.group.add(r)}}e.addCollider(38.5,41.8,0,1,4.4,6.8),$l(e,{id:`docCobalt`,x:44.8,y:1.4,z:8.4,label:`Prescription order`,docId:`cobaltOrder`}),tu(e,{id:`hideE1`,x:45.6,y:0,z:5.2,label:`Hide behind the display`,kind:`crates`}),e.addInteract({id:`inspectE1`,kind:`inspect`,label:`Inspect Cobalt Optics`,pos:[42,1.4,7.8],radius:3.2,data:{event:`inspectStore`,store:`Cobalt Optics`}}),lu(e,{id:`photoE1`,x:42,y:1.6,z:7,label:`Cobalt Optics`,detail:`Every pair of glasses has been cleaned. Recently.`}),e.room({id:`e2`,name:`VANTAGE ATHLETIC`,x:36,z:12,w:12,d:8,h:3.8,tex:`wallpaper`,floorTex:`shoppingTile`,sides:[`n`,`s`,`e`]}),_u(e,36.1,16,6,Math.PI/2,`VANTAGE`),Z(e,36.06,2.55,16,`VANTAGE ATHLETIC`,{w:3.8,h:.5,color:`#a9b8cc`,size:40,rotY:-Math.PI/2}),e.lamp({x:42,y:3.5,z:16,w:3.2,d:.4,color:0xb9c4d8,intensity:3,distance:8,flicker:.6});for(let t=0;t<3;t++)Pl(e,41+t*2,0,17.6,Math.PI,{color:9146276});Gl(e,44.4,0,14.4,Math.PI/2),$l(e,{id:`docVantage`,x:44.4,y:.56,z:14.4,label:`Closing checklist`,docId:`vantageLog`}),e.addInteract({id:`inspectE2`,kind:`inspect`,label:`Inspect Vantage Athletic`,pos:[42,1.4,16],radius:3.2,data:{event:`inspectStore`,store:`Vantage Athletic`}}),tu(e,{id:`hideE2`,x:45.8,y:0,z:18.2,label:`Hide under the rail`,kind:`rack`}),eu(e,{id:`pickFuseE2`,x:44.4,y:.8,z:14.4,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),lu(e,{id:`photoE2`,x:42,y:1.6,z:16,label:`Vantage Athletic`,detail:`A shoeprint in the dust leads into the wall.`}),e.room({id:`arcade`,name:`THE ARCADE`,x:36,z:21,w:12,d:12,h:5,tex:`darkPanel`,floorTex:`carpetTeal`,sides:[`n`,`s`,`e`]}),e.addBox({x:36,z:30.5,w:.24,d:5,y:0,h:5,mat:e.solid(1711911),collide:!0,name:`arcadeWall`}),e.lamp({x:40,y:4.6,z:24,w:2,d:.34,color:9400260,intensity:3.2,distance:9,flicker:.6}),e.lamp({x:44,y:4.6,z:29,w:2,d:.34,color:2785140,intensity:2.8,distance:9,flicker:.4});for(let t=0;t<6;t++)Nl(e,38,0,22.6+t*1.4,Math.PI/2,t),t<5&&Nl(e,46,0,22.8+t*1.4,-Math.PI/2,t+1);e.addCollider(37.5,38.5,0,1.8,21.8,30.6),e.addCollider(45.5,46.5,0,1.8,22,30.3),vu(e,41,3.9,21.15,`THE ARCADE`,{w:4.6,h:.7,color:`#a48bd0`,bg:`rgba(24,16,40,.94)`}),vu(e,41,3.2,32.9,`TOKENS SOLD OUT`,{w:4,h:.5,color:`#bf5563`,bg:`rgba(30,12,20,.94)`,rotY:Math.PI});let d=new W;d.add(new G(new K(1.6,2,1.2),e.solid(2764864,{metal:.3})));let f=new G(new K(1.5,1,1.1),new J({color:277e4,transparent:!0,opacity:.25,metalness:.3,roughness:.15}));f.position.y=.4,d.add(f);let p=new G(new Qr(.12,.2,6),e.solid(8028304,{metal:.8}));p.position.y=.7,d.add(p),d.position.set(41.5,1.05,30.6),e.group.add(d),e.addCollider(40.7,42.3,0,2.1,30,31.2),eu(e,{id:`pickFuseArcade`,x:41.6,y:.36,z:30.6,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),$l(e,{id:`docArcade`,x:43.4,y:1.1,z:27.2,label:`Token tray note`,docId:`arcadeNote`}),su(e,{id:`breakerArcade`,x:36.7,y:1.7,z:32.4,label:`Arcade distribution board`,system:`mall`,flag:`arcadePower`}),kl(e,36.4,1.2,32,Math.PI/2,2),lu(e,{id:`photoArcade`,x:41,y:1.8,z:26.6,label:`The arcade`,detail:`Every cabinet is on. Every score belongs to the same three initials.`}),tu(e,{id:`hideArcade`,x:45.2,y:0,z:31.4,label:`Hide behind the cabinets`,kind:`crates`}),e.room({id:`foodCourt`,name:`FOOD HALL`,x:-20,z:30,w:34,d:16,h:6.5,tex:`darkPanel`,floorTex:`shoppingTile`,sides:[`s`,`w`,`e`],doors:[{side:`w`,at:34,width:2.6,id:`cinemaDoor`,label:`Cinema`},{side:`e`,at:35,width:2.2,id:`toServiceDoor`,label:`Service corridor`},{side:`e`,at:42,width:2,id:`toServiceDoor2`,label:`Service corridor — staff`}]}),e.lamp({x:-10,y:6.1,z:36,w:3,d:.4,color:0xa9b8cc,intensity:4.2,distance:12,flicker:.2}),e.lamp({x:4,y:6.1,z:42,w:3,d:.4,color:0xa9b8cc,intensity:3.8,distance:12,flicker:.45});for(let t=0;t<3;t++)Il(e,-12+t*5,0,36,0),Il(e,-12+t*5,0,41.5,0);for(let t=0;t<4;t++){let n=new W,r=new G(new K(5.4,1.2,1.4),e.solid(2895928,{metal:.3,rough:.5}));r.position.y=.6,n.add(r);let i=new G(new K(5.6,.08,1.6),e.solid(3817544,{metal:.5}));i.position.y=1.24,n.add(i);let a=new G(new K(5.6,2.4,.12),e.solid(1711911));a.position.set(0,1.2,-.85),n.add(a),n.position.set(-14+t*7,0,44.6),e.group.add(n),e.addCollider(-16.9+t*7,-11.1+t*7,0,1.3,43.6,45.4,{tag:`stall`});for(let e=0;e<3;e++){let t=new G(new q(.08,.14,.2,8),new J({color:2764856,emissive:6967196,emissiveIntensity:.1}));t.position.set(-1+e,2.3,0),n.add(t)}}Z(e,-14,2.9,44.4,`BURGER · NOODLE · COFFEE · CLOSED`,{w:8,h:.5,color:`#7f879e`,size:30,rotY:0}),vu(e,-3,5.6,30.15,`FOOD HALL`,{w:6,h:.8,color:`#a9c4b0`,bg:`rgba(12,30,26,.9)`}),Fl(e,12.4,0,38,-Math.PI/2),Fl(e,12.4,0,40,-Math.PI/2),gl(e,-18.4,0,32),gl(e,12.4,0,32);for(let t=0;t<4;t++){let n=new G(new q(.22,.22,.02,10),e.solid(4868690,{metal:.4}));n.position.set(-12+t%2*5,.79,36+Math.floor(t/2)*5.5),e.group.add(n)}lu(e,{id:`photoFood`,x:-4,y:1.6,z:38,label:`The food hall`,detail:`One tray is still warm.`}),tu(e,{id:`hideFoodStall`,x:-3,y:0,z:45.6,label:`Hide under the counter`,kind:`stall`}),$l(e,{id:`docFood`,x:-11.8,y:.79,z:41.5,label:`Receipt, 02:11`,docId:`foodReceipt`}),e.addInteract({id:`chorusSpeakers`,kind:`inspect`,label:`The ceiling speakers`,pos:[0,5.4,38],radius:3.2,data:{event:`chorusSpeakers`}}),e.room({id:`cinema`,name:`CINEMA`,x:-36,z:30,w:16,d:20,h:6,tex:`wallpaperRed`,floorTex:`carpetTeal`,sides:[`n`,`w`,`s`]}),e.addBox({x:-20,z:48,w:.24,d:4,y:0,h:6,mat:e.solid(2366502),collide:!0,name:`cinemaWall`}),vu(e,-28,3.6,30.15,`MERIDIAN CINEMA`,{w:8,h:1,color:`#bfa9c8`,bg:`rgba(28,14,24,.94)`}),e.lamp({x:-28,y:5.6,z:33,w:2,d:.4,color:0xc0a8c8,intensity:3,distance:10,flicker:.35});let m=new W;m.add(new G(new K(3.4,1.15,.9),e.solid(3811890,{rough:.5})));let h=new G(new K(3.6,.08,1.1),e.solid(2761258));h.position.y=.6,m.add(h),m.position.set(-30,.55,33.4),e.group.add(m),e.addCollider(-31.7,-28.3,0,1.15,32.9,33.9,{tag:`ticket`}),Z(e,-30,1.75,30.2,`TICKETS`,{w:1.4,h:.3,color:`#a48bd0`,size:40}),e.wallZGaps(38,-36,-20,[{at:-32,width:1.8},{at:-24,width:1.8}],{y:0,h:5,tex:`wallpaperRed`}),e.wallX(-28.2,38,49,{y:0,h:5,tex:`wallpaperRed`});for(let t of[-32,-24])vu(e,t,2.5,38.15,t<-28?`SCREEN A`:`SCREEN B`,{w:2.2,h:.4,color:`#9aa0b2`,bg:`rgba(10,14,20,.9)`});for(let t=0;t<2;t++){let n=t===0?-33.6:-25.4;for(let t=0;t<4;t++)for(let r=0;r<3;r++)Ll(e,n+r*.85,0,40.5+t*1.5,Math.PI);let r=new G(new $r(6.4,3.4),new J({color:659222,emissive:t===0?2375754:2759724,emissiveIntensity:.5}));r.position.set(n+.9,2.6,49),r.rotation.y=Math.PI,e.group.add(r),e.addLight(n+.9,2.2,47,t===0?2771542:3810360,3,8,{flicker:.3})}let g=new G(new K(.2,2.2,1.4),e.solid(2366502));g.position.set(-36.05,1.1,46),e.group.add(g),$l(e,{id:`docProjection`,x:-35.8,y:1.4,z:46,label:`Projectionist log`,docId:`projectionLog`,wall:!0,rotY:Math.PI/2}),su(e,{id:`breakerCinema`,x:-35.8,y:1.2,z:43.4,label:`Cinema distribution board`,system:`mall`,flag:`cinemaPower`}),kl(e,-35.85,.6,43.4,Math.PI/2,2),eu(e,{id:`pickFilmCinema`,x:-30,y:.62,z:33.4,label:`Film canister`,item:`film`,qty:2,shape:`card`,color:6536624}),eu(e,{id:`pickTapeCinema`,x:-32,y:.02,z:44.4,label:`Reel — UNLABELLED`,item:`tape`,qty:1,shape:`card`,color:0xa48bd0}),e.addInteract({id:`inspectCinema`,kind:`inspect`,label:`Inspect the cinema`,pos:[-28,1.4,34],radius:3.4,data:{event:`inspectStore`,store:`Cinema`}}),lu(e,{id:`photoCinema`,x:-32,y:1.8,z:42,label:`Screen A`,detail:`The screen is showing the auditorium you are standing in.`}),tu(e,{id:`hideCinema`,x:-21,y:0,z:46,label:`Hide behind the curtain`,kind:`curtain`}),Sl(e,-35.8,1.1,31.6,Math.PI/2,1.1,1.8,`cinemaMirror`),iu(e,{id:`mirrorCinema`,x:-35.6,y:1.8,z:31.6}),e.room({id:`service`,name:`SERVICE CORRIDOR`,x:14,z:30,w:8,d:16,h:3.2,tex:`concrete`,floorTex:`concrete`,sides:[`n`,`e`,`s`],doors:[{side:`e`,at:37,width:1.6,id:`restroomDoor`,label:`Restrooms`},{side:`s`,at:18,width:1.8,id:`maintMallDoor`,label:`Maintenance`}]}),e.lamp({x:18,y:2.9,z:33,w:1,d:.26,color:0x9fb0a8,intensity:1.8,distance:7,flicker:.6}),Dl(e,21.4,2.6,38,14,`z`),Ml(e,16.2,0,33.4,.1),tu(e,{id:`hideService`,x:20.6,y:0,z:34.4,label:`Hide in the service alcove`,kind:`alcove`}),lu(e,{id:`photoService`,x:18,y:1.6,z:36,label:`The service corridor`,detail:`A staff door, painted shut. Fresh fingerprints on the handle.`}),e.room({id:`restrooms`,name:`RESTROOMS`,x:22,z:32,w:10,d:10,h:3.3,tex:`tile`,floorTex:`tile`,sides:[`n`,`s`,`e`]}),e.lamp({x:27,y:3,z:35,w:1.4,d:.3,color:0xa9c4c0,intensity:2.4,distance:7,flicker:.7});for(let t=0;t<3;t++){let n=new G(new K(.08,2,1.4),e.solid(3096896,{metal:.2}));n.position.set(26+t*1.2,1,38.6),e.group.add(n);let r=new G(new K(.06,1.8,1.3),e.solid(3624008));r.position.set(26+t*1.2,.95,38),e.group.add(r)}e.addCollider(25.6,29.6,0,2,37.7,39.4,{tag:`stalls`});let _=new G(new K(4,.15,.7),e.solid(6975608,{metal:.5}));_.position.set(28,.85,32.6),e.group.add(_);for(let t=0;t<3;t++){let n=new G(new q(.2,.16,.15,12),e.solid(9081496,{metal:.5}));n.position.set(26.8+t*1.2,.9,32.6),e.group.add(n)}iu(e,{id:`mirrorRestroom`,x:28,y:1.7,z:32.2}),Sl(e,28,1.15,32.25,Math.PI,3.6,1.2,`restroomMirror`),e.addLight(27,2.2,34,6967196,2,7,{flicker:.4}),$l(e,{id:`docRestroom`,x:28.4,y:1,z:32.6,label:`Written on the mirror, in steam`,docId:`restroomWords`}),lu(e,{id:`photoRestroom`,x:28,y:1.8,z:33.4,label:`The restroom mirror`,detail:`The reflection is one second behind.`}),tu(e,{id:`hideStall`,x:26.6,y:0,z:38.9,label:`Hide in the stall`,kind:`stall`}),e.room({id:`maintMall`,name:`MALL MAINTENANCE`,x:14,z:46.08,w:16,d:7.92,h:3.2,tex:`concrete`,floorTex:`concrete`,sides:[`n`,`s`,`w`,`e`],doors:[{side:`n`,at:18,width:1.8,id:`maintMallDoor2`,label:`Service corridor`,locked:!1},{side:`e`,at:50,width:1.6,id:`securityDoor`,label:`Security`}]}),e.lamp({x:20,y:2.9,z:49,w:1.2,d:.3,color:0x9fb0a8,intensity:2,distance:8,flicker:.5}),fl(e,17,0,50,Math.PI,{papers:!0}),Cl(e,28.6,0,51.6,-Math.PI/2,{w:3.4,h:2.2,boxes:!0}),kl(e,24,0,46.4,0,4),su(e,{id:`breakerMainMall`,x:24,y:1.4,z:46.9,label:`Main mall distribution board`,system:`mall`,flag:`mainPower`}),jl(e,26,0,48.4),eu(e,{id:`pickBatteryMall`,x:17,y:.8,z:50,label:`Torch battery`,item:`battery`,qty:1,shape:`battery`,color:6967196}),$l(e,{id:`docMallMaint`,x:17,y:.82,z:49.6,label:`Maintenance roster — night shift`,docId:`mallMaintLog`}),tu(e,{id:`hideMallMaint`,x:28.2,y:0,z:52.4,label:`Hide in the supply rack`,kind:`rack`}),lu(e,{id:`photoMallMaint`,x:20,y:1.6,z:49,label:`Mall maintenance`,detail:`A circuit on the board is labelled W3. There is no W3.`}),e.room({id:`security`,name:`SECURITY OFFICE`,x:30.08,z:44,w:9.92,d:10,h:3.4,tex:`darkPanel`,floorTex:`carpetTeal`,sides:[`n`,`s`,`e`,`w`],doors:[{side:`w`,at:50,width:1.6,id:`securityDoor2`,label:`Maintenance`,locked:!1},{side:`e`,at:48,width:1.8,id:`dockDoor`,label:`Loading dock`}]}),e.lamp({x:35,y:3.1,z:48,w:1.8,d:.34,color:0xa9c4c0,intensity:3.2,distance:9,flicker:.45}),fl(e,34,0,50.6,0,{papers:!0}),pl(e,34,0,49.4,Math.PI),Rl(e,38.4,0,46,Math.PI,{w:1.2,h:.7}),Rl(e,38.4,0,50.2,Math.PI,{w:1.2,h:.7}),wl(e,31,0,45,0,{h:2}),nu(e,{id:`mallTerminal`,x:34,y:1.2,z:49.9,label:`Security terminal — mall operations`,system:`mall`}),nu(e,{id:`mallCams`,x:37,y:1.2,z:50.6,label:`Camera console`,system:`security`}),$l(e,{id:`docSecurityLog`,x:34.2,y:.82,z:50.4,label:`Security log — 02:11`,docId:`mallSecurityLog`}),$l(e,{id:`docMissing`,x:32.2,y:1.7,z:44.3,label:`Missing persons board`,docId:`missingReport`,wall:!0,rotY:0}),ou(e,{id:`w3Hatch`,x:38.4,y:1.5,z:44.2,label:`Unit W3 override`,code:`0203`,openDoor:`shopW3`,flag:`w3Open`,hint:`The security log mentions a four-digit override.`}),eu(e,{id:`pickFuseSecurity`,x:31.4,y:1,z:45,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),lu(e,{id:`photoSecurity`,x:35,y:1.6,z:48,label:`The security office`,detail:`Eight camera feeds, three online. One shows a hallway that is not in this building.`}),e.room({id:`dock`,name:`LOADING DOCK`,x:40,z:38,w:18,d:18,h:7,tex:`concrete`,floorTex:`concrete`,sides:[`n`,`s`,`e`],doors:[{side:`s`,at:49,width:2,id:`parkDoor`,label:`Underground parking`}]}),e.addBox({x:40,z:41,w:.24,d:6,y:0,h:7,mat:e.solid(2764083),collide:!0,name:`dockWall`}),e.addBox({x:40,z:55,w:.24,d:2,y:0,h:7,mat:e.solid(2764083),collide:!0,name:`dockWall2`}),e.lamp({x:49,y:6.2,z:42,w:2.2,d:.5,color:0xa9b8cc,intensity:4.2,distance:14,flicker:.3}),e.lamp({x:55,y:6.2,z:51,w:2.2,d:.5,color:0xa9b8cc,intensity:3.2,distance:12,flicker:.6}),Kl(e,49,0,55.9,9,5.4,0),Z(e,49,5.9,55.7,`BAY 2 — OUT OF SERVICE`,{w:4,h:.5,color:`#bf5563`,size:34,rotY:Math.PI}),Al(e,44,0,41,1.4,.2),Al(e,45.6,0,41.2,1,.1),Al(e,44.2,1.4,41.05,1,.3,!1),Al(e,54.4,0,45,1.2,.4),Al(e,55.6,0,45.4,.8,.2),jl(e,42.4,0,52.6),jl(e,43.2,0,53.4,3818562);let v=new W;v.add(new G(new K(1.5,1,2.2),e.solid(4870450,{metal:.3,rough:.6})));let y=new G(new K(.12,2.4,.12),e.solid(2764083,{metal:.6}));y.position.set(0,1.4,1.1),v.add(y);let b=new G(new K(.9,.06,1.2),e.solid(5593698,{metal:.7}));b.position.set(0,.4,1.9),v.add(b),v.position.set(52,.6,51),e.group.add(v),e.addCollider(50.9,53.1,0,2.2,49.5,53,{tag:`forklift`}),Ml(e,46.4,0,48,.5),eu(e,{id:`pickFuseDock`,x:55.4,y:1.24,z:45.2,label:`Ceramic fuse`,item:`fuse`,qty:1,shape:`fuse`,color:6536624}),$l(e,{id:`docDock`,x:44.2,y:1.42,z:41.05,label:`Bill of lading — destination unknown`,docId:`dockManifest`}),lu(e,{id:`photoDock`,x:50,y:1.8,z:47,label:`The loading dock`,detail:`Pallet wrappers move when the air is still.`}),tu(e,{id:`hideDock`,x:57.2,y:0,z:53.4,label:`Hide behind the pallets`,kind:`crates`}),e.room({id:`parkStairs`,name:`PARKING STAIRS`,x:44,z:56,w:10,d:10,y:gu,h:8.2,tex:`concrete`,floor:!1,ceil:!1,sides:[`e`,`w`,`s`],doors:[{side:`s`,at:49,width:1.8,opening:!0,header:2.4}]}),e.addBox({x:45.5,z:56,w:3,d:.2,y:0,h:3.6,mat:e.solid(2764083),collide:!0,name:`stairWall`}),e.addBox({x:52.5,z:56,w:3,d:.2,y:0,h:3.6,mat:e.solid(2764083),collide:!0,name:`stairWall`}),e.addBox({x:49,z:57,w:9,d:2,y:0,h:.24,tex:`concrete`,collide:!0,name:`landing`,texX:2,texY:1}),e.addBox({x:49,z:64.6,w:9,d:2.6,y:gu,h:.24,tex:`concrete`,collide:!0,name:`landing`,texX:2,texY:1}),e.stairs({x:44.6,z:58,w:8.8,d:6.2,y0:0,y1:gu,axis:`z`,steps:14,tex:`concrete`});for(let t=0;t<2;t++){let n=new G(new ti(.08,8,8),new J({color:2106410,emissive:0x9aa8b8,emissiveIntensity:.9}));n.position.set(52.4,2.6-t*3.6,59.4+t*3.4),e.group.add(n),e.addLight(52.4,2.6-t*3.6,59.4+t*3.4,9412792,1.8,6,{flicker:.6})}Z(e,46,.9,58.6,`P   UNDERGROUND PARKING`,{w:3.4,h:.6,color:`#63bdb0`,size:36,rotY:Math.PI}),e.addInteract({id:`parkNoise`,kind:`inspect`,label:`Listen to the garage`,pos:[49,-3.6,65],radius:3,data:{event:`wardenNoise`}}),e.room({id:`parking`,name:`UNDERGROUND PARKING`,x:-14,z:66.06,w:68,d:30,y:gu,h:4.2,tex:`concrete`,floorTex:`asphalt`,sides:[`n`,`e`,`w`,`s`],doors:[{side:`n`,at:49,width:1.8,opening:!0,header:2.4}]}),e.lamp({x:4,y:-1.6,z:72,w:2.4,d:.4,color:0x9fb0b8,intensity:2.2,distance:12,flicker:.7}),e.lamp({x:26,y:-1.6,z:82,w:2.4,d:.4,color:0x9fb0b8,intensity:2,distance:12,flicker:.4}),e.lamp({x:44,y:-1.6,z:90,w:2.4,d:.4,color:0x9fb0b8,intensity:1.8,distance:12,flicker:.8});for(let t=0;t<4;t++)Wl(e,-6+t*16,gu,74,4.2,.65);for(let t=0;t<4;t++)Wl(e,2+t*16,gu,88,4.2,.65);let x=[[-2,72,0,2502716],[16,74,0,3354682],[34,72,0,2767416],[46,78,0,2894900],[6,86,Math.PI,3813432],[24,90,Math.PI,2634298],[42,92,Math.PI,3421240]];for(let[t,n,r,i]of x)Ul(e,t,gu,n,r,i);let S=new W;S.add(new G(new K(2.4,2.4,2),e.solid(2304562,{metal:.2})));let C=new G(new K(2,.8,.05),new J({color:1716280,transparent:!0,opacity:.5,metalness:.4}));C.position.set(0,.7,1.01),S.add(C),S.position.set(-10,-3.8,92),e.group.add(S),e.addCollider(-11.2,-8.8,gu,-2.6,91,93,{tag:`booth`}),Z(e,-10,-2.9,90.96,`PARKING OFFICE`,{w:1.8,h:.28,color:`#8f96a8`,size:30,rotY:Math.PI}),Z(e,49,-2.8,66.18,`P1  ·  LEVEL B1`,{w:2.6,h:.4,color:`#63bdb0`,size:38});let w=new G(new K(4.6,.14,.14),e.solid(9073736,{metal:.5}));w.position.set(-11,-3.9,70),e.group.add(w),$l(e,{id:`docParking`,x:-10,y:-4.2,z:92.4,label:`Barrier log`,docId:`parkingLog`}),eu(e,{id:`pickMedkitDock`,x:2,y:-4.98,z:74,label:`Roadside first aid kit`,item:`medkit`,qty:1,shape:`medkit`}),lu(e,{id:`photoParking`,x:20,y:-3.2,z:80,label:`The parking deck`,detail:`Seven cars. Nobody came in. The barrier log shows one entry at 02:11.`}),tu(e,{id:`hideCar`,x:24,y:gu,z:90,label:`Hide under the car`,kind:`car`}),e.addLight(16,-3.4,78,2785140,2.5,12,{flicker:.4}),e.room({id:`h1`,name:`UNIT W3 PASSAGE`,x:-58,z:22,w:10,d:6,h:2.8,tex:`darkPanel`,floorTex:`dirt`,sides:[`n`,`s`,`e`,`w`],doors:[{side:`e`,at:25,width:1.6,id:`hiddenUnitDoor`,label:`Unit W3 — back wall`,hidden:!0,locked:!0},{side:`w`,at:25,width:1.6,id:`loopDoor`,label:`A door with no handle`,locked:!0}]}),e.addLight(-53,1.8,25,4678988,1.4,7,{flicker:.4}),e.lamp({x:-53,y:2.6,z:25,w:.5,d:.5,color:0x9fb7b2,intensity:1.6,distance:6,flicker:.9}),Z(e,-52,2.45,22.15,`W3`,{w:.7,h:.4,color:`#bf5563`,size:46}),Ml(e,-56,0,25.2,.3);for(let t=0;t<3;t++){let n=new G(new K(1.2,2.2,.12),e.solid(2761008));n.position.set(-57.9,1.1,22.8+t*1.4),e.group.add(n)}e.addInteract({id:`loopListen`,kind:`inspect`,label:`The wallpaper is warm`,pos:[-54,1.5,28.2],radius:2.6,data:{event:`chorusLoop`}}),e.room({id:`h2`,name:`UNIT W3 — SUBLEVEL`,x:-70,z:18,w:12,d:14,h:3.2,tex:`wallpaperRed`,floorTex:`carpet`,sides:[`n`,`s`,`w`]}),e.addBox({x:-58,z:20,w:.24,d:4,y:0,h:3.2,mat:e.solid(2761008),collide:!0,name:`h2wall`}),e.addBox({x:-58,z:30,w:.24,d:4,y:0,h:3.2,mat:e.solid(2761008),collide:!0,name:`h2wall2`}),e.lamp({x:-64,y:3,z:23,w:.6,d:.6,color:0xbf9fb0,intensity:2.2,distance:7,flicker:.7}),ql(e,-63,0,27,2.2),Jl(e,-68,0,21,6),Jl(e,-60,0,29.6,5);let T=new W;T.add(new G(new K(.5,.06,.5),e.solid(2761776)));let E=new G(new K(.5,.9,.06),e.solid(2301481));E.position.set(0,.45,-.24),T.add(E),T.position.set(-68.4,.45,24),e.group.add(T);let D=new G(new K(2,.8,1),e.solid(2892848,{rough:.6}));return D.position.set(-63,.4,24),e.group.add(D),e.addCollider(-64,-62,0,.9,23.5,24.5),$l(e,{id:`docHiddenFile`,x:-63,y:.82,z:24,label:`Project file — MERIDIAN 07`,docId:`hiddenFile`}),$l(e,{id:`docExperiment`,x:-68.4,y:.5,z:24.4,label:`Testimony, unsigned`,docId:`experimentLog`}),lu(e,{id:`photoHidden`,x:-63,y:1.6,z:27,label:`The unit that is not on the plan`,detail:`Carpet, wallpaper, a chair. The room is larger than the building allows.`}),e.addLight(-63,1.6,25,8003114,3,10,{flicker:.3}),tu(e,{id:`hideHidden`,x:-69,y:0,z:30,label:`Hide in the dark corner`,kind:`alcove`}),e.addInteract({id:`hiddenChoice`,kind:`finale`,label:`The sealed ledger — read the last page`,pos:[-60,1.2,24],radius:2.6,data:{choice:`mall-truth`}}),e.entityRoutes={chorus:[],warden:[{x:49,y:gu,z:68},{x:6,y:gu,z:72},{x:20,y:gu,z:80},{x:40,y:gu,z:88},{x:49,y:gu,z:78},{x:49,y:0,z:50},{x:48,y:0,z:42},{x:42,y:0,z:52}],tenant:[{x:28,y:0,z:36},{x:-32,y:0,z:42},{x:0,y:0,z:12},{x:-30,y:0,z:16}],concierge:[]},e.cameras=[{id:`atrium`,name:`CAM 01 — ATRIUM`,pos:[-22.4,6.4,28.2],look:[0,1.2,8]},{id:`west`,name:`CAM 02 — WEST WING`,pos:[-24.6,3.4,6],look:[-36,1.2,22]},{id:`east`,name:`CAM 03 — EAST WING`,pos:[24.6,3.4,6],look:[36,1.2,22]},{id:`food`,name:`CAM 04 — FOOD HALL`,pos:[-18.4,5.4,44.4],look:[6,1,32]},{id:`parking`,name:`CAM 05 — PARKING B1`,pos:[50,-1.7999999999999998,68.4],look:[0,-4,82]},{id:`dock`,name:`CAM 06 — LOADING DOCK`,pos:[56.4,5.6,39.4],look:[44,1,50]},{id:`hidden`,name:`CAM 07 — UNIT W3`,pos:[-56,2.4,23],look:[-66,1,26]},{id:`security`,name:`CAM 08 — SECURITY`,pos:[38.8,3,45.2],look:[32,1.2,50]}],e.chorusProps=e.chorusProps||[],e.setFog(263948,.021),{title:`MERIDIAN GALLERIA`,subtitle:`PROPERTY 07 — RETAIL`,spawn:{x:0,y:.05,z:2,yaw:Math.PI},cameras:e.cameras,elevators:{}}}var xu=class{constructor(e){this.game=e,this.engine=e.engine,this.input=e.input,this.world=e.world,this.state=e.state,this.audio=e.audio,this.pos=new H(0,.05,5),this.vel=new H,this.yaw=Math.PI,this.pitch=0,this.radius=.34,this.height=1.72,this.eye=1.58,this.crouchBlend=0,this.crouching=!1,this.grounded=!0,this.running=!1,this.noise=0,this.bob=0,this.stepTimer=0,this.shake=0,this.shakeDecay=0,this.dead=!1,this.hiding=!1,this.hideReturn=null,this.hideSpot=null,this.torchOn=!0,this.camMode=this.state.settings.camMode||`first`,this.camDistance=3.3,this.surface=`carpet`,this.lastDamaged=-99,this.staminaLock=0,this.noiseTimer=0,this.body=this._buildBody(),this.engine.scene.add(this.body),this.torch=new Xi(0xd9d4ff,0,30,Math.PI/6.5,.55,1.35),this.torch.castShadow=!0,this.torch.shadow.mapSize.set(1024,1024),this.torch.shadow.camera.near=.4,this.torch.shadow.camera.far=26,this.torch.shadow.bias=-.0015,this.torchTarget=new ln,this.engine.scene.add(this.torch),this.engine.scene.add(this.torchTarget),this.torch.target=this.torchTarget,this.handTorch=this._buildHandTorch(),this.engine.camera.add(this.handTorch),this.engine.scene.add(this.engine.camera),this.handTorch.visible=!1}_buildBody(){let e=new W,t=new J({color:1911592,roughness:.9}),n=new J({color:0x9d95a8,roughness:.8}),r=new J({color:1383718,roughness:.95}),i=new G(new q(.22,.25,.78,8),t);i.position.y=1.22,e.add(i);let a=new G(new q(.21,.2,.26,8),r);a.position.y=.82,e.add(a);let o=new G(new ti(.13,10,10),n);o.position.y=1.76,e.add(o);let s=new G(new ti(.135,10,10,0,6.3,0,1.5),new J({color:1709600,roughness:.9}));s.position.y=1.79,e.add(s),this.limbs={arms:[],legs:[]};for(let i of[-1,1]){let a=new W;a.position.set(i*.29,1.52,0);let o=new G(new q(.055,.045,.66,6),t);o.position.y=-.33,a.add(o);let s=new G(new ti(.05,6,6),n);s.position.y=-.68,a.add(s),e.add(a),this.limbs.arms.push(a);let c=new W;c.position.set(i*.11,.72,0);let l=new G(new q(.075,.06,.72,6),r);l.position.y=-.36,c.add(l);let u=new G(new K(.14,.09,.24),new J({color:856085,roughness:.7}));u.position.set(0,-.72,.05),c.add(u),e.add(c),this.limbs.legs.push(c)}let c=new G(new K(.1,.28,.02),new J({color:2785140,emissive:2785140,emissiveIntensity:.25}));return c.position.set(.1,1.16,.2),e.add(c),e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e}_buildHandTorch(){let e=new W,t=new J({color:2896442,roughness:.4,metalness:.6}),n=new G(new q(.035,.028,.26,10),t);n.rotation.x=Math.PI/2,n.position.set(.22,-.2,-.45),e.add(n);let r=new G(new q(.055,.04,.07,10),t);r.rotation.x=Math.PI/2,r.position.set(.22,-.2,-.6),e.add(r);let i=new G(new Zr(.048,12),new Tr({color:0xe8e4ff}));return i.position.set(.22,-.2,-.636),e.add(i),e}spawn(e,t,n,r=Math.PI){this.pos.set(e,t,n),this.vel.set(0,0,0),this.yaw=r,this.pitch=0,this.dead=!1,this.hiding=!1,this.grounded=!0,this.updateCamera(.016,!0)}setCameraMode(e,t=!1){this.camMode=e,this.state.settings.camMode=e,this.body.visible=e===`third`,this.handTorch.visible=!1,t||this.game.toast(e===`third`?`THIRD-PERSON CAMERA`:`FIRST-PERSON CAMERA`,``)}toggleCameraMode(){this.setCameraMode(this.camMode===`third`?`first`:`third`)}get eyeHeight(){return Fc(this.eye,.92,this.crouchBlend)}get forward(){return new H(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get lookDir(){let e=Math.cos(this.pitch);return new H(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e)}toggleTorch(e=null){if(!this.state.inventory.torch)return;let t=e===null?!this.torchOn:e;t!==this.torchOn&&(this.torchOn=t,this.audio.flashlight(),this.game.refreshHud())}update(e){if(this.dead)return;let t=this.state,n=this.input;if(this.hiding){t.stamina=Math.min(100,t.stamina+14*e),t.dread=Math.max(0,t.dread-8*e),this.torchOn=!1,this._updateLight(e),this.updateCamera(e);return}let r=n.look(e);this.yaw-=r.x,this.pitch=Pc(this.pitch-r.y,-1.42,1.42);let i=Pc(n.forward,-1,1),a=Pc(n.strafe,-1,1),o=new H;o.addScaledVector(this.forward,i),o.addScaledVector(new H(Math.cos(this.yaw),0,-Math.sin(this.yaw)),a),o.lengthSq()>1&&o.normalize();let s=o.lengthSq()>.01,c=n.ctrl;c&&!this.crouching&&(this.crouching=!0,this.game.refreshHud()),!c&&this.crouching&&(this.crouching=!1,this.game.refreshHud()),this.crouchBlend=Ic(this.crouchBlend,+!!this.crouching,9,e);let l=t.stamina>2&&this.staminaLock<=0&&!this.crouching&&s;this.running=n.shift&&l,this.running?(t.useStamina(15*e),this.staminaLock=t.stamina<=0?1.8:0):t.stamina=Math.min(100,t.stamina+10*e),this.staminaLock=Math.max(0,this.staminaLock-e);let u=this.crouching?1.55:this.running?5.5:3.15,d=this.grounded?12:3.2,f=o.x*u,p=o.z*u;this.vel.x=Ic(this.vel.x,f,d,e),this.vel.z=Ic(this.vel.z,p,d,e),n.consumePressed(`Space`)&&this.grounded&&!this.crouching&&(this.vel.y=5,this.grounded=!1,this.audio._noise(.08,`lowpass`,300,.03)),this.vel.y-=19.5*e;let m=this.pos.x+this.vel.x*e,h=this.pos.z+this.vel.z*e,g=Fc(this.height,1.2,this.crouchBlend),_=this.world.collideCircle(m,h,this.radius,this.pos.y,g);m=_.x,h=_.z,this.pos.x=m,this.pos.z=h,this.pos.y+=this.vel.y*e;let v=this.world.groundY(this.pos.x,this.pos.z,this.pos.y+.4);v!==null&&this.vel.y<=0&&this.pos.y<=v+.1?(this.pos.y=v,this.vel.y=0,this.grounded=!0):this.vel.y>.2?this.grounded=!1:v===null&&this.pos.y<-12?this.game.onFall():v!==null&&this.pos.y-v>.45&&(this.grounded=!1);let y=Math.hypot(this.vel.x,this.vel.z);this.noise=this.crouching?.05:this.running?1:y>.5?.45:.1,this.grounded&&y>.4?(this.stepTimer-=e*(this.running?2.1:1.35),this.bob+=e*(this.running?11:7),this.stepTimer<=0&&(this.stepTimer=1,this.audio.footstep(this.running,this.surface),this.game.onFootstep(this.pos,this.noise))):this.bob=Ic(this.bob,0,3,e),t.dread=Pc(t.dread+(this.game.threatLevel()*2.4-1.5)*e*.6,0,100),this._updateLight(e),this.updateBody(e,y),this.updateCamera(e),this.torchOn&&(t.battery=Pc(t.battery-.62*e,0,100),t.battery<=0&&(t.battery=0,this.torchOn=!1,this.game.toast(`The torch dies.`,`warn`),this.audio.flashlight())),this.game.setDreadVisual(t.dread),this.audio.setDread(t.dread)}_updateLight(e){let t=this.torchOn&&this.state.battery>0&&!this.dead?this.camMode===`third`?36:46:0;this.torch.intensity=Ic(this.torch.intensity,t,12,e);let n=this.lookDir,r=new H(this.pos.x,this.pos.y+this.eyeHeight-.12,this.pos.z);this.torch.position.copy(r),this.torchTarget.position.copy(r).addScaledVector(n,8),this.handTorch.visible=this.camMode===`first`&&!this.hiding}updateBody(e,t){this.body.position.copy(this.pos),this.body.rotation.y=this.yaw+Math.PI,this.body.visible=this.camMode===`third`&&!this.hiding;let n=Math.sin(this.bob)*Pc(t/4,0,1)*.7;this.limbs.arms[0].rotation.x=n,this.limbs.arms[1].rotation.x=-n,this.limbs.legs[0].rotation.x=-n*.8,this.limbs.legs[1].rotation.x=n*.8,this.body.position.y=this.pos.y+(this.grounded?Math.abs(Math.sin(this.bob))*.02:0)}updateCamera(e,t=!1){let n=this.engine.camera;n.rotation.order=`YXZ`;let r=this.pos.y+this.eyeHeight,i=Math.sin(this.bob*2)*(this.running?.035:.018)*Pc(Math.hypot(this.vel.x,this.vel.z)/3,0,1),a=Math.cos(this.bob)*.012*Pc(Math.hypot(this.vel.x,this.vel.z)/3,0,1);this.shake=Math.max(0,this.shake-e*1.8);let o=this.shake*this.shake,s=(Math.random()-.5)*o*.06,c=(Math.random()-.5)*o*.05;if(this.camMode===`first`||this.hiding){n.position.set(this.pos.x+a+s,r+i+c,this.pos.z),n.rotation.set(this.pitch+c*.4,this.yaw+s*.4,0),t&&n.updateMatrixWorld();return}let l=new H(this.pos.x,r+.1,this.pos.z),u=this.lookDir,d=this.camDistance,f=new H(-u.x,-u.y,-u.z),p=l.clone().addScaledVector(f,d).add(new H(0,.45,0));for(let e=1;e<=8;e++){let t=l.clone().lerp(p,e/8);if(this.world.segmentBlocked(l,t)){d=Math.max(.6,d*((e-1)/8));break}}let m=l.clone().addScaledVector(f,d).add(new H(0,.45*(d/this.camDistance),0));n.position.lerp(m,t?1:Math.min(1,e*14));let h=l.clone().add(new H(0,0,0));n.lookAt(h),n.rotation.z=s*.5}damage(e,t=``){this.dead||this.game.cameraMode||(this.game.state.mode===`relaxed`||this.game.state.mode===`explore`?(this.game.flashDamage(!0),this.game.toast(`The building lets you go.`,``)):(this.state.damage(e),this.lastDamaged=this.state.t,this.shake=1.3,this.audio.hurt(),this.game.flashDamage(!1),this.game.statsDamage(e),this.state.health<=0&&(this.dead=!0,this.game.onDeath(t))))}hideAt(e,t){this.hiding||(this.hideReturn=this.pos.clone(),this.hideSpot=t,this.hiding=!0,this.torchOn=!1,this.pos.copy(e),this.overlay=`hidden`,this.game.toast(`Hold still. Press E to leave.`,``),this.game.setHiding(!0),this.audio._noise(.5,`lowpass`,240,.05))}leaveHide(){this.hiding&&(this.hiding=!1,this.hideReturn&&this.pos.copy(this.hideReturn),this.hideReturn=null,this.game.setHiding(!1),this.game.toast(`You slip back out.`,``))}heal(e){this.state.heal(e)}dispose(){this.engine.scene.remove(this.body),this.engine.scene.remove(this.torch),this.engine.scene.remove(this.torchTarget),this.engine.camera.remove(this.handTorch)}},Su=new H(0,1,0);function Cu(e,t,n){e.rotation.y=Math.atan2(t-e.position.x,n-e.position.z)}function wu(e){let t=new W,n=new J({color:1183512,roughness:.92,metalness:.05}),r=new J({color:7168880,roughness:.75}),i=new G(new q(.3,.46,1.55,10),n);i.position.y=1.12,t.add(i);let a=new G(new K(.78,.18,.34),n);a.position.y=1.82,t.add(a);let o=new G(new q(.07,.09,.16,8),r);o.position.y=1.94,t.add(o);let s=new G(new ti(.18,12,12),r);s.position.y=2.1,t.add(s);let c=new G(new q(.2,.21,.16,12),n);c.position.y=2.24,t.add(c);let l=new G(new q(.33,.33,.03,16),n);l.position.y=2.17,t.add(l);let u=new G(new $r(.3,.24),new J({color:5444124,roughness:.5,emissive:2753801,emissiveIntensity:.9}));u.position.set(0,2.1,.17),t.add(u);let d=new Tr({color:0xbf5563}),f=[];for(let e of[-1,1]){let n=new G(new ti(.018,5,5),d);n.position.set(e*.055,2.13,.19),t.add(n),f.push(n)}for(let e of[-1,1]){let i=new W;i.position.set(e*.4,1.76,0);let a=new G(new q(.055,.045,1.3,6),n);a.position.y=-.62,i.add(a);let o=new G(new ti(.07,6,6),r);o.position.y=-1.28,i.add(o),i.rotation.z=e*.06,t.add(i)}let p=new Qi(8003114,1.4,4.5);return p.position.set(0,1.6,.2),t.add(p),t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e.group.add(t),{group:t,eyes:f,mask:u,glow:p,arms:t.children.filter(e=>e.type===`Group`)}}function Tu(e){let t=new W,n=new J({color:9406360,roughness:.85,transparent:!0,opacity:.9}),r=new J({color:1316897,roughness:.95,transparent:!0,opacity:.94}),i=new G(new q(.16,.26,1.3,8),r);i.position.y=1.1,t.add(i);let a=new G(new ti(.15,12,12),n);a.position.y=1.9,t.add(a);let o=new G(new ti(.165,12,12,0,6.3,0,1.8),new J({color:328968,roughness:.95,transparent:!0,opacity:.96}));o.position.y=1.9,t.add(o);for(let e of[-1,1]){let r=new G(new ti(.016,5,5),new Tr({color:657934}));r.position.set(e*.05,1.94,.14),t.add(r);let i=new G(new q(.035,.025,1,6),n);i.position.set(e*.22,1.28,0),i.rotation.z=e*.08,t.add(i)}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t.visible=!1,e.group.add(t),t}function Eu(e){let t=new W,n=new J({color:2764083,roughness:.55,metalness:.55}),r=new J({color:4012610,roughness:.9}),i=new G(new K(1.1,1.5,.7),n);i.position.y=1.7,t.add(i);let a=new G(new K(1.45,.26,.65),n);a.position.y=2.4,t.add(a);let o=new G(new ti(.24,10,10),r);o.position.y=2.66,t.add(o);let s=new G(new q(.09,.11,.14,8),new J({color:2106410,emissive:8003114,emissiveIntensity:.1}));s.position.set(0,2.7,.2),t.add(s);for(let e of[-1,1]){let r=new G(new q(.12,.1,1.5,6),n);r.position.set(e*.72,1.55,0),r.rotation.z=e*.04,t.add(r);let i=new G(new q(.16,.14,1,6),n);i.position.set(e*.26,.5,0),t.add(i)}let c=new G(new q(.02,.02,1.6,4),new J({color:4869976,metalness:.8,roughness:.4}));c.position.set(.55,1.1,.35),c.rotation.z=.15,t.add(c);let l=new Qi(8003114,2.2,7);return l.position.set(0,2.7,.4),t.add(l),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.group.add(t),{group:t,lamp:s,light:l}}var Du=class{constructor(e){this.game=e,this.list=[],this.echoes=[],this.chapter=e.state.chapter,this.aggression=e.state.mode===`survival`?1.5:1,this.spawned=!1,this.passive=e.state.mode===`explore`||e.state.mode===`relaxed`,this.mirrorTimer=0,this.lastNoise=new H,this.noiseLevel=0,this.pendingGlimpse=0}clear(){for(let e of this.list)e.group?.removeFromParent();for(let e of this.echoes)e.group?.removeFromParent();this.list=[],this.echoes=[],this.spawned=!1}build(){this.clear();let e=this.game.world;if(this.world=e,e){if(this.chapter===`hotel`){let t=wu(e);this.concierge={kind:`concierge`,...t,pos:new H(0,0,40),state:`patrol`,speed:1.1,target:new H(0,0,20),lastSeen:new H,alert:0,stun:0,cooldown:0,phase:Math.random()*10,fear:0},t.group.position.copy(this.concierge.pos),this.list.push(this.concierge);let n=Tu(e);this.tenant={kind:`tenant`,group:n,pos:new H(0,4.6,40),active:!1,stare:0,cooldown:0,opacity:0,alert:0},this.list.push(this.tenant),this.spawned=!0}else if(this.chapter===`mall`){let t=Eu(e);this.warden={kind:`warden`,...t,pos:new H(49,-5,70),state:`patrol`,speed:1.15,target:new H(20,-5,80),route:this.game.world.entityRoutes.warden||[],routeIndex:0,alert:0,cooldown:0,stun:0,step:0},t.group.position.copy(this.warden.pos),this.list.push(this.warden);let n=Tu(e);this.tenant={kind:`tenant`,group:n,pos:new H(-30,0,16),active:!1,stare:0,cooldown:0,opacity:0,alert:0},this.list.push(this.tenant),this.chorus={kind:`chorus`,timer:14,echoTimer:999,level:0},this.spawned=!0}}}get special(){return{chorus:this.chorus,concierge:this.concierge}}setAggression(){this.aggression=this.game.state.mode===`survival`?1.6:1,this.passive=this.game.state.mode===`explore`||this.game.state.mode===`relaxed`}update(e){if(!this.spawned)return;let t=this.game;if(!t.player||t.paused)return;t.player.pos;let n=t.state.phase===`after`||t.state.mode===`survival`,r=0;this.tenant&&this._updateTenant(e,n),this.concierge&&(r=Math.max(r,this._updateConcierge(e,n))),this.warden&&(r=Math.max(r,this._updateWarden(e,n))),this.chorus&&this._updateChorus(e,n);for(let t=this.echoes.length-1;t>=0;t--){let n=this.echoes[t];n.life-=e,n.life<=0?(n.group.removeFromParent(),this.echoes.splice(t,1)):(this._updateEcho(n,e),r=Math.max(r,n.threat||0))}t.state.dread=Pc(t.state.dread+(n?-.15:-.5)*e,0,100),this.passive&&(r*=.25),this.threat=r,t.audio.setIntensity(Pc(r,0,1)),!n&&this.chapter===`hotel`&&this.concierge&&(this.pendingGlimpse+=e,this.pendingGlimpse>22&&(this.pendingGlimpse=0,Math.random()<.55&&this._glimpse()))}_glimpse(){let e=this.concierge;if(!e||!this.game.world)return;let t=this.game.player.pos,n=this._anchors().filter(e=>Math.abs(e.y-t.y)<2&&Lc(e.x,e.z,t.x,t.z)>10&&Lc(e.x,e.z,t.x,t.z)<24);if(!n.length)return;let r=zc(n);e.group.position.set(r.x,r.y,r.z),e.group.visible=!0,this.game.audio.stingQuiet(),this.game.ui?.subtitle(``,`Something moves at the end of the corridor.`,`whisper`),clearTimeout(this._glimpseTimer),this._glimpseTimer=setTimeout(()=>{e&&e.group.position.copy(e.pos)},2600)}_anchors(){return this.game.world,this.chapter===`hotel`?[{x:0,y:0,z:14},{x:0,y:0,z:30},{x:0,y:0,z:48},{x:0,y:0,z:60},{x:-12,y:0,z:20},{x:10,y:0,z:42},{x:0,y:0,z:4},{x:-6,y:0,z:4},{x:0,y:4.6,z:20},{x:0,y:4.6,z:36},{x:0,y:4.6,z:52},{x:-14,y:4.6,z:44},{x:0,y:4.6,z:60},{x:10,y:4.6,z:56},{x:0,y:9.2,z:60},{x:0,y:9.2,z:72},{x:8,y:-4.2,z:40},{x:16,y:-4.2,z:58},{x:-4,y:-4.2,z:42}]:[{x:0,y:0,z:6},{x:0,y:0,z:18},{x:-30,y:0,z:8},{x:-30,y:0,z:22},{x:30,y:0,z:8},{x:30,y:0,z:22},{x:0,y:0,z:38},{x:18,y:0,z:34},{x:42,y:0,z:48},{x:50,y:0,z:50},{x:20,y:-5,z:74},{x:40,y:-5,z:86},{x:0,y:-5,z:78},{x:49,y:-5,z:66}]}_updateConcierge(e,t){let n=this.concierge,r=this.game.player,i=r.pos;n.stun=Math.max(0,n.stun-e),n.cooldown=Math.max(0,n.cooldown-e),n.phase+=e;let a=Lc(n.pos.x,n.pos.z,i.x,i.z),o=Math.abs(n.pos.y-i.y),s=(r.torchOn?17:9.5)*(this.aggression>1?1.25:1),c=o<2.2,l=!1;if(c&&a<s&&t&&!r.hiding){let e=new H(i.x-n.pos.x,0,i.z-n.pos.z).normalize(),t=new H(0,0,1).applyAxisAngle(Su,n.group.rotation.y);e.dot(t)>.15&&this.game.world.lineOfSight(n.pos.clone().setY(n.pos.y+1.8),i.clone().setY(i.y+1.2))&&(l=!0)}t&&c&&!r.hiding&&(r.noise>.8&&a<15||r.noise>.4&&a<7.5)&&(l=!0),l?(n.lastSeen.copy(i),n.alert=Math.min(1.6,n.alert+e*.9),n.alert>.35&&n.state!==`hunt`&&(n.state=`hunt`,this.game.audio.stinger(),this.game.ui?.subtitle(`THE CONCIERGE`,`You should not be here after hours.`,`whisper`),this.game.onEntityThreat?.())):n.alert=Math.max(0,n.alert-e*.22),n.state===`hunt`&&n.alert<=.05&&(n.state=`investigate`,n.investigateTimer=5,n.target.copy(n.lastSeen));let u=1.05;if(n.state===`hunt`?u=3.15*this.aggression:n.state===`investigate`&&(u=1.85),n.stun>0&&(u=0),this.passive&&(u*=.6),n.state===`patrol`&&(n.target.distanceTo(n.pos)<2||!n.target)&&this._pickConciergeTarget(n),n.state===`investigate`&&(n.investigateTimer=(n.investigateTimer??5)-e,n.investigateTimer<=0&&(n.state=`patrol`,this._pickConciergeTarget(n))),n.state===`hunt`&&n.target.copy(n.lastSeen),u>0){let t=n.target.clone().sub(n.pos),r=new H(t.x,0,t.z);if(r.length()>.2){r.normalize(),n.pos.addScaledVector(r,u*e);let t=this._floorYAt(n.target.y);n.pos.y=Ic(n.pos.y,t,3,e),Cu(n.group,n.pos.x+r.x,n.pos.z+r.z),n.group.position.copy(n.pos),n.state===`hunt`&&Math.random()<e*1.2&&this.game.audio._noise(.1,`lowpass`,220,.02)}}return n.group.position.copy(n.pos),n.group.position.y=n.pos.y+Math.sin(n.phase*.9)*.015,n.eyes.forEach((e,t)=>{e.material.color.setHex(n.stun>0?2764856:n.state===`hunt`?0xff7080:0xbf5563)}),n.glow.intensity=n.stun>0?.2:n.state===`hunt`?3.4:1.4,n.group.visible=t||this.game.state.flags.metClerk,a<1.25&&o<1.8&&t&&n.cooldown<=0&&n.stun<=0&&!this.passive&&(r.damage(20,`concierge`),r.state.addDread(24),this.game.statsEncounter(),this.game.audio.stinger(),this.game.ui?.subtitle(`THE CONCIERGE`,`Your key is not valid here.`,`whisper`),n.cooldown=5,n.state=`investigate`,this._teleportConciergeAway(n)),t&&n.state===`hunt`?Pc(1-a/20,0,1):0}_floorYAt(e){let t=[0,4.6,9.2,-4.2],n=0,r=99;for(let i of t){let t=Math.abs(i-e);t<r&&(r=t,n=i)}return n}_pickConciergeTarget(e){let t=this.game.player.pos,n=this._anchors().filter(e=>Math.abs(e.y-t.y)<2.4),r=n.length?n:this._anchors(),i=null,a=-1;for(let e=0;e<6;e++){let e=zc(r),n=Lc(e.x,e.z,t.x,t.z),o=n>6&&n<26?2:n>26?1:.2;o>a&&(i=e,a=o)}i&&e.target.set(i.x,i.y,i.z)}_teleportConciergeAway(e){let t=this.game.player.pos,n=this._anchors().filter(e=>Math.abs(e.y-t.y)<2.4&&Lc(e.x,e.z,t.x,t.z)>9);if(!n.length)return;let r=zc(n);e.pos.set(r.x,r.y,r.z),e.group.position.copy(e.pos),e.target.set(r.x,r.y,r.z)}_updateTenant(e,t){let n=this.tenant,r=this.game.player;if(!n)return;n.cooldown=Math.max(0,n.cooldown-e);let i=t&&!this.passive&&r.torchOn===!1&&!r.hiding&&this.game.state.dread>16,a=Lc(n.pos.x,n.pos.z,r.pos.x,r.pos.z),o=Math.abs(n.pos.y-r.pos.y)<2.2;if(this._updateMirrors(e),i&&!n.active&&n.cooldown<=0&&(!o||a>7)){n.active=!0;let e=this._anchors().filter(e=>Math.abs(e.y-r.pos.y)<2);if(e.length){let t=zc(e.filter(e=>Lc(e.x,e.z,r.pos.x,r.pos.z)>6&&Lc(e.x,e.z,r.pos.x,r.pos.z)<18))||zc(e);n.pos.set(t.x,r.pos.y,t.z)}n.group.position.copy(n.pos),n.group.visible=!0,n.opacity=0,this.game.audio.whisper(Rc(-.6,.6)),this.game.ui?.subtitle(``,`You are being counted.`,`whisper`)}if(!n.active){n.opacity=Math.max(0,n.opacity-e*2),n.group.visible=n.opacity>.01,this._setTenantOpacity(n);return}let s=new H(n.pos.x-r.pos.x,0,n.pos.z-r.pos.z).normalize().dot(r.forward);if(r.torchOn&&a<18&&s>.35){n.active=!1,n.cooldown=10,this.game.audio.stingQuiet(),this.game.ui?.subtitle(``,`The light pushes it back into the wallpaper.`);return}let c=r.pos.clone().addScaledVector(r.forward,-1),l=a>5?c:n.pos,u=new H(l.x-n.pos.x,0,l.z-n.pos.z);u.length()>.8&&(u.normalize(),n.pos.addScaledVector(u,(1.05+this.aggression*.25)*e)),n.pos.y=Ic(n.pos.y,r.pos.y,3,e),n.group.position.copy(n.pos),Cu(n.group,r.pos.x,r.pos.z),n.opacity=Math.min(.92,n.opacity+e*.9),this._setTenantOpacity(n),n.group.visible=!0,n.group.position.y=n.pos.y+Math.sin(performance.now()*.001)*.01,r.lookDir.dot(new H(n.pos.x-r.pos.x,n.pos.y+1.6-(r.pos.y+r.eyeHeight),n.pos.z-r.pos.z).normalize())>.93&&a<16?(n.stare+=e,n.stare>2.4&&(n.stare=0,r.damage(14,`tenant`),r.state.addDread(28),this.game.audio.stinger(),this.game.statsEncounter(),this.game.ui?.subtitle(`THE TENANT`,`You saw me. Now I am allowed to see you.`,`whisper`),n.active=!1,n.cooldown=14,this._setTenantOpacity(n),n.group.visible=!1)):n.stare=Math.max(0,n.stare-e*1.4),a<1.5&&(r.damage(9,`tenant`),r.state.addDread(18),n.active=!1,n.cooldown=12,n.group.visible=!1),n.active&&n.opacity>.5&&this.game.audio.setIntensity(.4)}_setTenantOpacity(e){e.group.traverse(t=>{t.isMesh&&(t.material.__cloned||(t.material=t.material.clone(),t.material.__cloned=!0),t.material.transparent=!0,t.material.opacity=e.opacity)})}_updateMirrors(e){let t=this.game.player,n=this.game.world.mirrors||[];if(this.mirrorTimer-=e,!(this.mirrorTimer>0)){this.mirrorTimer=.2;for(let r of n){let n=Lc(r.group.position.x,r.group.position.z,t.pos.x,t.pos.z),i=n<7&&Math.abs(r.group.position.y-t.pos.y)<2.5,a=Pc(1-n/9,0,1),o=i&&(this.tenant.active||t.torchOn===!1&&this.game.state.dread>30)?a:0;r.fig.material.opacity=Ic(r.fig.material.opacity,o*.72,3,e),r.figFace.material.opacity=Ic(r.figFace.material.opacity,o*.9,3,e)}}}_updateWarden(e,t){let n=this.warden,r=this.game.player;if(!n)return 0;n.cooldown=Math.max(0,n.cooldown-e),n.stun=Math.max(0,n.stun-e);let i=Lc(n.pos.x,n.pos.z,r.pos.x,r.pos.z),a=Math.abs(n.pos.y-r.pos.y)<2.4,o=!1;t&&a&&!r.hiding&&(i<r.noise*22+4&&(o=!0),i<10&&this.game.world.lineOfSight(n.pos.clone().setY(n.pos.y+2.4),r.pos.clone().setY(r.pos.y+1.2))&&(o=!0)),o?(n.alert=Math.min(1.4,n.alert+e),n.state!==`hunt`&&n.alert>.2&&(n.state=`hunt`,this.game.audio.stinger(),this.game.ui?.subtitle(`THE WARDEN`,`A long, low sound. Something is being dragged.`,`whisper`),this.game.onEntityThreat?.())):n.alert=Math.max(0,n.alert-e*.3),n.state===`hunt`&&n.alert<.05&&(n.state=`patrol`),n.speed=n.state===`patrol`?1.15:n.state===`hunt`?2.9*this.aggression:1.4,this.passive&&(n.speed*=.5);let s=this.game.safeZoneAt(r.pos),c=n.state===`hunt`,l;c&&!s?l=r.pos:c&&s?(l=r.pos.clone().addScaledVector(new H(r.pos.x-n.pos.x,0,r.pos.z-n.pos.z).normalize(),-2),n.state=`patrol`,n.alert=0):l=n.target;let u=new H(l.x-n.pos.x,0,l.z-n.pos.z);if(u.length()>1.2){u.normalize();let t=n.speed*e,r=n.pos.clone().addScaledVector(u,t),i=this.game.world.collideCircle(r.x,r.z,.55,n.pos.y,2.6);Lc(i.x,i.z,r.x,r.z)>.5?(n.blocked=(n.blocked||0)+e,n.blocked>1.4&&(n.blocked=0,this._wardenReroute(n))):n.blocked=0,n.pos.x=i.x,n.pos.z=i.z;let a=this.game.world.groundY(n.pos.x,n.pos.z,n.pos.y+.6);a!==null&&(n.pos.y=Ic(n.pos.y,a,7,e)),Cu(n.group,n.pos.x+u.x,n.pos.z+u.z),n.group.position.copy(n.pos),n.step-=e,n.step<=0&&(n.step=c?.42:.85,this.game.audio._tone(44,.3,`sine`,.06,0,30),this.game.audio._noise(.16,`lowpass`,200,.03),this.game.onFootstep(n.pos,1,!0)),n.light.intensity=c?4.2:1.8,n.lamp.material.emissiveIntensity=c?1.4:.15}else if(n.state===`patrol`){n.routeIndex=(n.routeIndex+1)%Math.max(1,n.route.length);let e=n.route[n.routeIndex];e&&n.target.set(e.x,e.y,e.z)}return i<1.7&&Math.abs(n.pos.y-r.pos.y)<2.2&&n.cooldown<=0&&!this.passive&&(r.damage(26,`warden`),r.state.addDread(30),this.game.statsEncounter(),this.game.audio.stinger(),n.cooldown=4,n.state=`patrol`,n.alert=0,n.target.set(n.route[0]?.x??20,n.route[0]?.y??-5,n.route[0]?.z??80),n.routeIndex=0),n.group.visible=t||this.game.state.flags.wardenAwake,c?Pc(1-i/22,0,1):0}_wardenReroute(e){let t=this.game.player.pos,n=(this.game.world.entityRoutes.warden||[]).filter(e=>Math.abs(e.y-t.y)<2&&Lc(e.x,e.z,t.x,t.z)>8);if(!n.length)return;let r=zc(n);e.pos.set(r.x,r.y,r.z),e.group.position.copy(e.pos),this.game.audio.distantThud()}_updateChorus(e,t){let n=this.chorus;(t||this.passive)&&(n.timer-=e,n.timer>0||(n.timer=Rc(16,30)*(this.passive?2.2:1)*(this.game.state.flags.chorusCalm?1.8:1),this.passive&&Bc(.5)||this._chorusEvent()))}_chorusEvent(){let e=this.game,t=e.player.pos,n=zc([`lights`,`props`,`door`,`whisper`,`echo`,`static`,`whisper`]);if(n===`lights`){let n=e.world.lamps.map((e,n)=>({l:e,i:n,d:Lc(e.x,e.z,t.x,t.z)})).filter(e=>e.d<16&&e.l.on).sort((e,t)=>e.d-t.d).slice(0,4);n.length&&(n.forEach(t=>e.world.setLampOn(t.i,!1)),e.audio._noise(.4,`bandpass`,1200,.05),e.audio.doorSlam(),e.ui?.subtitle(``,`The lights go out around you.`,`whisper`),setTimeout(()=>n.forEach(t=>{e.world&&e.world.setLampOn(t.i,!0)}),9e3),e.state.addDread(8))}else if(n===`props`){let n=(e.world.chorusProps||[]).filter(e=>Lc(e.obj.position.x,e.obj.position.z,t.x,t.z)<20);for(let e of n)e.obj.position.x=e.base.x+Rc(-2.2,2.2),e.obj.position.z=e.base.z+Rc(-2.2,2.2),e.obj.rotation.y+=Rc(-1.4,1.4);n.length&&(e.audio.whisper(Rc(-.8,.8)),e.ui?.subtitle(``,`Something has been moved.`,`whisper`),e.state.addDread(10))}else if(n===`door`){let n=e.world.doors.filter(e=>Lc(e.x,e.z,t.x,t.z)<18&&!e.locked);if(n.length){let t=zc(n);e.world.setDoorOpen(t.id,!t.open,!0),e.audio.doorSlam(),e.state.addDread(7)}}else if(n===`whisper`){let t=Rc(-1,1);e.audio.whisper(t),e.ui?.subtitle(`A VOICE IN THE CEILING`,zc([`Stay until closing. Stay until closing.`,`The unit was never built.`,`Count the doors. Count them again.`,`You are the only one still on the floor.`,`She asked for a room with no windows.`]),`whisper`),e.state.addDread(9)}else n===`static`?(e.audio.static(1.2),e.state.addDread(5)):n===`echo`&&this._spawnEcho()}_spawnEcho(){let e=this.game,t=e.player.pos,n=this._anchors().filter(e=>Math.abs(e.y-t.y)<2&&Lc(e.x,e.z,t.x,t.z)>9&&Lc(e.x,e.z,t.x,t.z)<24);if(!n.length)return;let r=zc(n),i=new W,a=new Tr({color:8366240,transparent:!0,opacity:.32,side:2,depthWrite:!1,blending:2}),o=new G(new q(.24,.36,1.75,8,1,!0),a);o.position.y=.9,i.add(o);let s=new G(new ti(.18,10,10),new Tr({color:0x9fc6be,transparent:!0,opacity:.24,depthWrite:!1,blending:2}));s.position.y=1.95,i.add(s);let c=new Qi(2785140,1.2,5);c.position.y=1.4,i.add(c),i.position.set(r.x,r.y,r.z),e.world.group.add(i),this.echoes.push({group:i,pos:new H(r.x,r.y,r.z),life:24,threat:.2,mat:a}),e.audio.stingQuiet(),e.ui?.subtitle(``,`A shape stands where nothing was standing.`,`whisper`)}_updateEcho(e,t){let n=this.game.player,r=new H(n.pos.x-e.pos.x,0,n.pos.z-e.pos.z),i=r.length();n.torchOn&&i<12&&n.lookDir.dot(r.clone().normalize())>.55?(e.life-=t*6,e.mat.opacity=Math.max(0,e.mat.opacity-t*3)):i>1.4?(r.normalize(),e.pos.addScaledVector(r,.95*t),e.pos.y=Ic(e.pos.y,n.pos.y,2,t),e.group.position.copy(e.pos),Cu(e.group,n.pos.x,n.pos.z),e.threat=Pc(1-i/20,0,1)):this.passive||(n.damage(10,`echo`),n.state.addDread(16),this.game.statsEncounter(),this.game.audio.stinger(),e.life=0)}onNoise(e,t){this.lastNoise.copy(e),this.noiseLevel=t,this.concierge&&this.game.state.phase===`after`&&t>.6&&this.concierge.pos.distanceTo(e)<16&&(this.concierge.lastSeen.copy(e),this.concierge.target.copy(e),this.concierge.state===`patrol`&&(this.concierge.state=`investigate`)),this.warden&&t>.5&&this.warden.pos.distanceTo(e)<22&&(this.warden.alert=Math.min(1.3,this.warden.alert+.5),this.warden.state===`patrol`&&(this.warden.state=`hunt`))}photograph(e=!1){let t=!1;for(let e of[this.concierge,this.warden])e&&e.pos.distanceTo(this.game.player.pos)<9&&(e.kind===`concierge`?(e.stun=7,e.state=`investigate`,e.alert=0,this.game.toast(`The flash holds the Concierge in place.`,`evidence`),this.game.audio.stinger(),t=!0):e.kind===`warden`&&(this.game.toast(`The Warden does not care about the flash.`,`warn`),t=!0));for(let e of this.echoes)e.group.position.distanceTo(this.game.player.pos)<14&&(e.life=Math.min(e.life,.1),t=!0);return this.tenant&&this.tenant.active&&(this.tenant.active=!1,this.tenant.cooldown=26,this.tenant.group.visible=!1,this.toastTenant=!0,t=!0,this.game.toast(`The photograph shows an empty room. The Tenant retreats.`,`evidence`)),t}getStatus(){return this.concierge?.state===`hunt`?{text:`THE CONCIERGE SEES YOU`,alert:!0}:this.warden?.state===`hunt`?{text:`THE WARDEN IS LISTENING`,alert:!0}:this.tenant?.active?{text:`DO NOT LOOK AT IT`,alert:!0}:this.echoes.length?{text:`AN ECHO IS CLOSE`,alert:!0}:this.concierge?.state===`investigate`?{text:`SOMETHING IS SEARCHING`,alert:!1}:{text:``,alert:!1}}},Ou=[{text:`Room 202 reports footsteps in the ceiling.`,cost:0,supply:null,rep:-1},{text:`Room 203 requests a second blanket.`,cost:0,supply:`linen`,rep:1},{text:`A guest in 204 says the wardrobe will not stay closed.`,cost:25,supply:null,rep:1},{text:`Room 206 asks for a late checkout.`,cost:0,supply:null,rep:1},{text:`The restaurant reports a table set for a guest who never arrived.`,cost:40,supply:null,rep:0}],ku=[{text:`Motion alarm, West Wing. No visual.`,done:!1},{text:`Escalator 2 stopped without a fault code.`,done:!1},{text:`A cleaner reports a door in the food hall that was not there yesterday.`,done:!1},{text:`Unit W3 meter shows consumption. Unit W3 has no meter.`,done:!1},{text:`PA system plays a page with no one at the microphone.`,done:!1}],Au=class{constructor(e){this.game=e,this.tab=`overview`,this.t=0,this.clockT=0,this.lastResult=``}get state(){return this.game.state}get isHotel(){return this.state.chapter===`hotel`}get d(){return this.isHotel?this.state.hotel:this.state.mall}get enabled(){return this.state.mode!==`survival`}update(e){this.enabled&&(this.d.clock+=e*1.7,this.t+=e,this.t<6||(this.t=0,this.tick()))}log(e,t=!1){let n=this.d.log,r=Hc(this.d.clock);n.unshift([r,e,t]),n.length>40&&(n.length=40)}tick(){if(this.isHotel){let e=this.state.hotel,t=e.rooms.filter(e=>e.state===`occupied`);if(e.funds+=t.length*18,t.length&&Math.random()<.06){let e=zc(t);e.state=`dirty`,e.guest=null,e.request=null,this.log(`Guest checked out of ${e.n}. Room needs servicing.`),this.game.toast(`Room ${e.n} checked out.`,``)}if(Math.random()<.16){let t=zc(Ou);e.requests.push({...t,id:`req`+Math.random().toString(36).slice(2,7),done:!1}),this.log(`New guest request: `+t.text)}e.rooms.some(e=>e.state===`dirty`)&&Math.random()<.12&&(e.reputation=Math.max(0,e.reputation-1)),e.reputation=Math.min(100,e.reputation+ +(Math.random()<.1))}else{let e=this.state.mall;if(e.clock+=1,Math.random()<.14){let t=zc(ku);e.reports.push({...t,id:`rep`+Math.random().toString(36).slice(2,7),done:!1}),this.log(`Incoming report: `+t.text,!0)}e.security.armed&&(e.security.online=Math.min(e.security.cameras,e.security.online+ +(Math.random()<.2))),e.circuits.filter(e=>e.on).length===0&&this.log(`All mall circuits offline. Emergency lighting only.`,!0)}}clockText(){return Hc(this.d.clock)}money(e){return Vc(e)}action(e,t){let n=this.state;if(!this.enabled)return`Management is unavailable in this mode.`;let r=``;if(e===`tab`)return this.tab=t,``;if(e===`cameras`)return this.game.openCameraMonitor(),``;if(this.isHotel){let i=n.hotel;if(e===`checkin`){let e=Number(t),a=i.arrivals[e];if(!a)return``;let o=i.rooms.find(e=>e.state===`ready`&&(e.type===a.type||a.type===`suite`&&e.type===`suite`));if(!o)r=`No ${a.type} room is ready. Clean a room first.`,this.log(r,!0);else{o.state=`occupied`,o.guest=a.name,o.request=a.request,o.nights=a.nights;let t=a.type===`suite`?420:a.type===`double`?260:180;i.funds+=t,i.arrivals.splice(e,1),i.checkedIn=(i.checkedIn||0)+1,i.reputation=Math.min(100,i.reputation+2),r=`${a.name} checked into ${o.n}. ${Vc(t)} collected.`,this.log(r),n.flags.checkedInAll=i.arrivals.length===0,this.game.onManagementEvent(`checkin`,{name:a.name,room:o.n})}}else if(e===`clean`){let e=i.rooms.find(e=>e.n===t);if(!e)return``;if(e.state===`occupied`)return`That room is occupied.`;if(e.state===`ready`)return`That room is already serviced.`;if(i.supplies.linen<=0)return`No clean linen. Order supplies first.`;i.supplies.linen--,e.state=`ready`,e.clean=!0,i.reputation=Math.min(100,i.reputation+2),n.stats.roomsCleaned++,e.n===`206`&&(n.flags.room206Prepared=!0),r=`Room ${e.n} serviced and prepared.`,this.log(r),this.game.onManagementEvent(`clean`,{room:e.n})}else if(e===`request`){let e=i.requests.find(e=>e.id===t);if(!e||e.done)return``;if(e.supply&&i.supplies[e.supply]<1)return`No ${e.supply} in stock.`;if(e.supply&&i.supplies[e.supply]--,e.cost>0){if(i.funds<e.cost)return`Insufficient funds.`;i.funds-=e.cost}e.done=!0,i.reputation=Math.min(100,i.reputation+(e.rep??1)),i.funds+=40,r=`Request handled. Guest satisfaction up.`,this.log(r)}else if(e===`order`){let e={linen:120,food:180,parts:300,coffee:80,batteries:60},n={linen:8,food:10,parts:3,coffee:6,batteries:2},a=e[t];if(!a)return``;if(i.funds<a)return`Insufficient funds.`;i.funds-=a,i.supplies[t]=(i.supplies[t]||0)+n[t],r=`Ordered ${n[t]} ${t} for ${Vc(a)}.`,this.log(r)}else if(e===`repair`){let e=i.maintenance.find(e=>e.id===t);if(!e||e.done)return``;if(i.funds<e.cost)return`Insufficient funds for parts.`;if(e.parts&&i.supplies.parts<e.parts)return`Not enough spare parts in stock.`;i.funds-=e.cost,e.parts&&(i.supplies.parts-=e.parts),e.done=!0,i.reputation=Math.min(100,i.reputation+3),r=`${e.name} repaired.`,this.log(r),e.id===`boiler`&&(n.flags.boilerFixed=!0),e.id===`elevator`&&(n.flags.elevatorFixed=!0),this.game.onManagementEvent(`repair`,{id:e.id})}else if(e===`sweep`){if(i.funds<40)return`Insufficient funds.`;i.funds-=40,i.security.online=Math.min(i.security.cameras,i.security.online+1),r=`Camera sweep complete. One more feed online.`,this.log(r)}}else{let i=n.mall;if(e===`circuit`){let e=i.circuits.find(e=>e.id===t);if(!e)return``;if(e.on)return e.on=!1,r=`${e.name} powered down.`,this.log(r),r;if(n.inventory.fuses<1)return`You need a ceramic fuse to bridge the circuit.`;if(i.funds<80)return`Insufficient funds for the bridge.`;n.inventory.fuses--,i.funds-=80,e.on=!0,r=`${e.name} restored.`,this.log(r),this.game.onManagementEvent(`circuit`,{id:e.id})}else if(e===`inspect`){let e=i.stores.find(e=>e.id===t);if(!e||e.inspected)return``;e.inspected=!0,r=`${e.name} inspection logged. ${e.risk}.`,this.log(r),this.game.registerStoreInspection(e.name)}else if(e===`arm`){if(i.security.armed)return`Security is already armed.`;if(i.funds<200)return`Insufficient funds.`;i.funds-=200,i.security.armed=!0,i.security.online=i.security.cameras,n.flags.securityArmed=!0,r=`Security armed. All feeds online. Safe rooms will hold.`,this.log(r,!1),this.game.onManagementEvent(`arm`,{})}else if(e===`repair`){let e=i.maintenance.find(e=>e.id===t);if(!e||e.done)return``;if(i.funds<e.cost)return`Insufficient funds.`;i.funds-=e.cost,e.done=!0,r=`${e.name} repaired.`,this.log(r),this.game.onManagementEvent(`mallRepair`,{id:e.id})}else if(e===`report`){let e=i.reports.find(e=>e.id===t);if(!e||e.done)return``;e.done=!0,r=`Report acknowledged and filed.`,this.log(r)}else if(e===`sweep`){if(i.funds<60)return`Insufficient funds.`;i.funds-=60,i.security.online=Math.min(i.security.cameras,i.security.online+2),r=`Camera sweep complete. Two more feeds online.`,this.log(r)}}return this.game.refreshHud(),r}html(){return`<div class="mgmt"><div class="mgmt-nav">${(this.isHotel?[[`overview`,`OVERVIEW`],[`rooms`,`ROOMS`],[`guests`,`GUESTS`],[`supplies`,`SUPPLIES`],[`maintenance`,`MAINTENANCE`],[`security`,`SECURITY`],[`log`,`LOG`]]:[[`overview`,`OVERVIEW`],[`power`,`POWER GRID`],[`stores`,`STORES`],[`security`,`SECURITY`],[`maintenance`,`MAINTENANCE`],[`reports`,`REPORTS`],[`log`,`LOG`]]).map(([e,t])=>`<button data-mact="tab" data-arg="${e}" class="${this.tab===e?`active`:``}">${t}</button>`).join(``)}</div><div class="mgmt-content">${this.tabHtml()}</div></div>`}tabHtml(){return this.isHotel?this.hotelTab():this.mallTab()}stat(e,t,n=``){return`<div class="stat"><span>${t}</span><b class="${n}">${e}</b></div>`}logHtml(){let e=this.d.log.slice(0,18);return e.length?`<div class="log">${e.map(([e,t,n])=>`<div class="${n?`warn`:``}"><b>${e}</b> — ${t}</div>`).join(``)}</div>`:`<div class="empty-state">No entries.</div>`}hotelTab(){let e=this.state.hotel,t=this.tab;if(t===`overview`){let t=e.rooms.filter(e=>e.state===`occupied`).length,n=e.rooms.filter(e=>e.state===`dirty`).length,r=e.requests.filter(e=>!e.done).length;return`
        <div class="mgmt-stats">
          ${this.stat(Vc(e.funds),`FUNDS`,`good`)}
          ${this.stat(e.reputation+`%`,`REPUTATION`,e.reputation<55?`bad`:``)}
          ${this.stat(t+`/`+e.rooms.length,`OCCUPIED`)}
          ${this.stat(n,`ROOMS DIRTY`,n>2?`bad`:``)}
          ${this.stat(r,`OPEN REQUESTS`)}
        </div>
        <p class="panel-title">SHIFT ${e.day} · ${Hc(e.clock)} · EVENING OPERATIONS</p>
        <p class="panel-note">Guests are checked in from the arrivals list. Rooms must be serviced before they can be sold. Maintenance requests affect guest satisfaction and, occasionally, things that should not work.</p>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="tab" data-arg="rooms">ROOM STATUS</button>
          <button class="btn small" data-mact="tab" data-arg="guests">ARRIVALS</button>
          <button class="btn small" data-mact="cameras">CAMERA FEEDS</button>
        </div>
        ${this.logHtml()}`}if(t===`rooms`)return`<p class="panel-title">ROOM STATUS</p><table class="data-table"><thead><tr><th>ROOM</th><th>TYPE</th><th>STATUS</th><th>GUEST</th><th></th></tr></thead><tbody>${e.rooms.map(e=>{let t=e.state===`ready`?`ok`:e.state===`dirty`?`warn`:e.state===`occupied`?`work`:`idle`,n=e.state===`dirty`||e.state===`maintenance`;return`<tr><td>${e.n}</td><td>${e.type.toUpperCase()}</td><td><span class="pill ${t}">${e.state.toUpperCase()}</span></td><td>${e.guest||`—`}</td><td>${n?`<button class="btn small" data-mact="clean" data-arg="${e.n}">SERVICE</button>`:``}</td></tr>`}).join(``)}</tbody></table>
        <p class="panel-note" style="margin-top:14px">Servicing a room uses one linen pack. Suite 206 must be prepared before the Voss party arrives.</p>`;if(t===`guests`)return`<p class="panel-title">ARRIVALS</p>
        <table class="data-table"><thead><tr><th>NAME</th><th>ROOM</th><th>STAY</th><th>REQUEST</th><th></th></tr></thead><tbody>${e.arrivals.length?e.arrivals.map((e,t)=>`<tr><td>${e.name}</td><td>${e.type.toUpperCase()}</td><td>${e.nights} NIGHT${e.nights>1?`S`:``}</td><td>${e.request}</td><td><button class="btn small" data-mact="checkin" data-arg="${t}">CHECK IN</button></td></tr>`).join(``):`<tr><td colspan="5" class="empty-state">All arrivals are checked in.</td></tr>`}</tbody></table>
        <p class="panel-title" style="margin-top:22px">GUEST REQUESTS</p>
        <table class="data-table"><thead><tr><th>REQUEST</th><th>COST</th><th>SUPPLY</th><th></th></tr></thead><tbody>${e.requests.filter(e=>!e.done).map(e=>`<tr><td>${e.text}</td><td>${e.cost?Vc(e.cost):`—`}</td><td>${e.supply?e.supply.toUpperCase():`—`}</td><td><button class="btn small" data-mact="request" data-arg="${e.id}">HANDLE</button></td></tr>`).join(``)||`<tr><td colspan="4" class="empty-state">No open requests.</td></tr>`}</tbody></table>`;if(t===`supplies`){let t=e.supplies;return`<p class="panel-title">STOCK</p>
        <div class="mgmt-stats">${this.stat(t.linen,`LINEN`)}${this.stat(t.food,`FOOD`)}${this.stat(t.parts,`PARTS`)}${this.stat(t.coffee,`COFFEE`)}${this.stat(t.batteries,`BATTERIES`)}</div>
        <p class="panel-title">ORDER</p>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="order" data-arg="linen">LINEN ×8 — $120</button>
          <button class="btn small" data-mact="order" data-arg="food">FOOD ×10 — $180</button>
          <button class="btn small" data-mact="order" data-arg="parts">PARTS ×3 — $300</button>
          <button class="btn small" data-mact="order" data-arg="coffee">COFFEE ×6 — $80</button>
          <button class="btn small" data-mact="order" data-arg="batteries">BATTERIES ×2 — $60</button>
        </div>
        <p class="panel-note" style="margin-top:16px">Parts are required for repairs. Batteries are delivered to the front desk, not to you.</p>`}if(t===`maintenance`)return`<p class="panel-title">WORK ORDERS</p><table class="data-table"><thead><tr><th>ITEM</th><th>DETAIL</th><th>COST</th><th>PARTS</th><th></th></tr></thead><tbody>${e.maintenance.map(e=>`<tr><td>${e.name}</td><td>${e.desc}</td><td>${Vc(e.cost)}</td><td>${e.parts} PART</td><td>${e.done?`<span class="pill ok">DONE</span>`:`<button class="btn small" data-mact="repair" data-arg="${e.id}">DISPATCH</button>`}</td></tr>`).join(``)}</tbody></table>
        <p class="panel-note" style="margin-top:14px">The lift relay must be repaired before the second floor can be reached by lift. The boiler can also be purged manually in the basement.</p>`;if(t===`security`){let t=e.security;return`<p class="panel-title">SECURITY STATUS</p>
        <div class="mgmt-stats">${this.stat(t.online+`/`+t.cameras,`CAMERAS ONLINE`,t.online<t.cameras?`bad`:`good`)}${this.stat(t.alarms?`ARMED`:`OPEN`,`ALARM`)}</div>
        <div class="mgmt-actions"><button class="btn small" data-mact="cameras">VIEW FEEDS</button><button class="btn small" data-mact="sweep">CAMERA SWEEP — $40</button></div>
        <p class="panel-note" style="margin-top:16px">Camera feeds show the hotel as it is. Occasionally they show it as it was.</p>`}return this.logHtml()}mallTab(){let e=this.state.mall,t=this.tab;if(t===`overview`){let t=e.circuits.filter(e=>e.on).length,n=e.stores.filter(e=>e.inspected).length;return`<div class="mgmt-stats">
        ${this.stat(Vc(e.funds),`FUNDS`,`good`)}
        ${this.stat(t+`/`+e.circuits.length,`CIRCUITS LIVE`,t<2?`bad`:``)}
        ${this.stat(n+`/`+e.stores.length,`STORES INSPECTED`)}
        ${this.stat(e.security.armed?`ARMED`:`OPEN`,`SECURITY`,e.security.armed?`good`:`bad`)}
        </div>
        <p class="panel-title">PROPERTY 07 · RETAIL · ${Hc(e.clock)}</p>
        <p class="panel-note">The Galleria has been closed since 2009. Power is held on emergency circuits. Store inspections are required before the building can be certified, and the security grid must be armed before anyone stays past midnight.</p>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="tab" data-arg="power">POWER GRID</button>
          <button class="btn small" data-mact="tab" data-arg="stores">STORE INSPECTIONS</button>
          <button class="btn small" data-mact="cameras">CAMERA FEEDS</button>
        </div>
        ${this.logHtml()}`}if(t===`power`){let t=e.circuits.map(e=>`
        <div class="circuit ${e.on?``:`off`}">
          <span class="c-name">${e.name}</span>
          <div class="c-load"><i style="width:${Math.round(e.load*100)}%"></i></div>
          <span class="c-state">${e.on?`LIVE`:`DEAD`}</span>
          <button class="btn small" data-mact="circuit" data-arg="${e.id}">${e.on?`POWER DOWN`:`RESTORE`}</button>
        </div>`).join(``);return`<p class="panel-title">POWER GRID — ${e.circuits.filter(e=>e.on).length}/${e.circuits.length} LIVE</p>${t}
        <p class="panel-note" style="margin-top:14px">Restoring a circuit requires one ceramic fuse and $80. Fuses are found in the units and the loading dock. The grid can also be bridged physically at each distribution board.</p>
        <p class="panel-note">Ceramic fuses in hand: <b>${this.state.inventory.fuses}</b></p>`}if(t===`stores`){let t=e.stores.map(e=>{let t=e.inspected?`ok`:e.state===`sealed`?`idle`:`warn`;return`<tr><td>${e.name}</td><td>${e.unit}</td><td><span class="pill ${t}">${e.inspected?`INSPECTED`:`SEALED`}</span></td><td>${e.risk}</td><td>${e.inspected?``:`<button class="btn small" data-mact="inspect" data-arg="${e.id}">INSPECT</button>`}</td></tr>`}).join(``);return`<p class="panel-title">STORE INSPECTIONS — ${e.stores.filter(e=>e.inspected).length}/${e.stores.length}</p>
        <table class="data-table"><thead><tr><th>UNIT</th><th>NO.</th><th>STATUS</th><th>NOTE</th><th></th></tr></thead><tbody>${t}</tbody></table>
        <p class="panel-note" style="margin-top:14px">A physical inspection inside the unit is also valid. The Galleria's plan lists five units. There is a sixth.</p>`}return t===`security`?`<p class="panel-title">SECURITY GRID</p>
        <div class="mgmt-stats">${this.stat(e.security.online+`/`+e.security.cameras,`FEEDS`,e.security.online<4?`bad`:`good`)}${this.stat(e.security.armed?`ARMED`:`DISARMED`,`GRID`,e.security.armed?`good`:`bad`)}${this.stat(e.security.alarms,`ALARM ZONES`)}</div>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="arm">ARM SECURITY — $200</button>
          <button class="btn small" data-mact="cameras">VIEW FEEDS</button>
          <button class="btn small" data-mact="sweep">CAMERA SWEEP — $60</button>
        </div>
        <p class="panel-note" style="margin-top:16px">When the grid is armed, the security office becomes a safe room. Whatever walks the loading dock will not come inside.</p>`:t===`maintenance`?`<p class="panel-title">FACILITIES</p><table class="data-table"><thead><tr><th>ITEM</th><th>COST</th><th></th></tr></thead><tbody>${e.maintenance.map(e=>`<tr><td>${e.name}</td><td>${Vc(e.cost)}</td><td>${e.done?`<span class="pill ok">DONE</span>`:`<button class="btn small" data-mact="repair" data-arg="${e.id}">DISPATCH</button>`}</td></tr>`).join(``)}</tbody></table>`:t===`reports`?`<p class="panel-title">INCOMING REPORTS</p><table class="data-table"><thead><tr><th>REPORT</th><th></th></tr></thead><tbody>${e.reports.map(e=>`<tr><td>${e.text}</td><td>${e.done?`<span class="pill idle">FILED</span>`:`<button class="btn small" data-mact="report" data-arg="${e.id}">ACKNOWLEDGE</button>`}</td></tr>`).join(``)}</tbody></table>
        <p class="panel-note" style="margin-top:14px">Filing a report does not make it untrue.</p>`:this.logHtml()}},ju={ledger:{title:`The Guest Ledger`,kind:`HOTEL RECORD`,meta:`MERIDIAN HOTEL · RECEPTION · 1998–PRESENT`,text:`The ledger is bound in green leather. The pages are ruled in three columns: name, room, date.

Most entries are ordinary. Businessmen. A wedding party in 1974. A salesman who asked for a room facing the car park.

Then the last page.

    02:11 — CONCIERGE — RM 214 — NO DEPARTURE
    02:11 — VOSS, E. — RM 214 — NO DEPARTURE
    02:11 — ILYIN, M. — RM 214 — NO DEPARTURE
    02:11 — HALLORAN, J. — RM 214 — NO DEPARTURE
    02:11 — [YOUR NAME] — RM 214 — PENDING

The ink on your name is still wet.

A note is clipped to the cover in a hand that shakes:
"Room 214 is not to be sold. Room 214 is not to be cleaned. Room 214 is not to be discussed. If the ledger asks, sign it. It is easier to sign than to refuse."`},hotelHistory:{title:`A Short History of the Meridian`,kind:`PRESS CLIPPING`,meta:`THE EVENING REGISTER · 1998`,text:`THE MERIDIAN HOTEL CELEBRATES 87 YEARS

Built in 1911 by the Meridian Group, the hotel has hosted statesmen, touring orchestras and, briefly, a film crew who refused to name the picture they were making.

Not mentioned in the centenary programme is the east wing fire of February 1998, which closed the third floor. The hotel's then-manager, Mr. Aldous Vane, described the damage as "structural and unremarkable." The fire brigade report describes something else:

"Third floor landing. No accelerant. No source. The wallpaper had been applied over a door. The door was warm."

The third floor has remained closed. Its lift call button is still lit.

The hotel's current night manager has requested that no further enquiries be made.`},roster:{title:`Night Roster`,kind:`STAFF RECORD`,meta:`MERIDIAN HOTEL · WEEK 31`,text:`NIGHT SHIFT — 18:00 to 02:11

DUTY MANAGER ......... vacant
RECEPTION ............ vacant
PORTER ............... T. Halloran
HOUSEKEEPING ......... E. Voss
MAINTENANCE .......... J. Ilyin
SECURITY ............. —

NOTES:
- Three staff have not collected wages since the February closure.
- Do not schedule anyone alone on the third floor.
- If a guest asks for Room 214, say the hotel is full.
- The new duty manager starts tonight. Do not tell them about the ward until they have signed the ledger.

A hand has written across the bottom, in the same ink as the ledger:

WE ARE ALL STILL ON SHIFT.`},maintenanceLog:{title:`Maintenance Log — Boiler & Lift`,kind:`WORK ORDER`,meta:`BASEMENT · LAST ENTRY 02:11`,text:`04/02 — Boiler pressure high. Bled the system. Normal by 23:00.
11/02 — Lift 2 stalls between 2 and 3. Relay replaced. The relay was warm.
18/02 — Boiler pressure high again. The gauge reads 02:11 regardless of pressure.
25/02 — Third-floor call button keeps lighting up. I have disconnected it twice. It relights.
01/03 — Something is using the service stairs at night. Wet footprints, no source. The prints go down. Nothing comes back up.

TO THE NEXT ENGINEER:
Do not repair the boiler while the building is empty. It does not like to be alone. If you must, bring fuses. The board in the basement eats them.

Storage cage code: 4-1-8-2. Do not ask what is in the cage.`},maintenanceLog2:{title:`Boiler Inspection Sheet`,kind:`WORK ORDER`,meta:`B1 · UNDATED`,text:`PRESSURE: beyond red.
TEMPERATURE: cold.
FUEL: none.
FLOW: reverse.

CONCLUSION: The boiler is not producing heat. The building is being heated by something else.

The valve requires two ceramic fuses to complete a purge cycle. Do not stand in the water. Do not follow the sound in the pipes. The pipes do not go where the plan says they go.

— J. Ilyin, Maintenance`},laundryLog:{title:`Laundry Log`,kind:`HOUSEKEEPING`,meta:`LINEN ROOM · WEEK 31`,text:`MON — 42 sheets, 30 towels.
TUE — 40 sheets, 30 towels. One sheet returned with salt in the seam.
WED — 44 sheets. Room 214 requested fresh linen. Room 214 is not on the list.
THU — 38 sheets. The machines ran all night. Nobody loaded them.
FRI — 51 sheets. I have stopped counting the extra. They are always warm.

There is a staff key on the hook by the door. It opens the housekeeping room on the second floor. It also opens a door in the basement that is not on the plan. I have not used it since March.

— E.`},manifest:{title:`Luggage Manifest`,kind:`STORAGE`,meta:`MERIDIAN HOTEL · UNCLAIMED`,text:`ITEM 001 — one leather suitcase, monogram E.V. Contents: letters, a wedding ring, salt.
ITEM 002 — one trunk, brass corners. Contents: 214 photographs of the same corridor.
ITEM 003 — one doctor's bag. Contents: a stethoscope, an empty syringe, a key.
ITEM 004 — one child's suitcase. Contents: a nightdress, folded. A tooth. A note reading "I am still here."
ITEM 005 — one briefcase, Meridian Group. Contents: a plan of the hotel with a room drawn in a place where no room can fit.

All items are to be held until collection. Collection is not expected.`},safeLetter:{title:`Guest Services Card`,kind:`SUITE 205`,meta:`PRINTED CARD`,text:`Welcome to Suite 205.

Your in-room safe is provided for your convenience. The factory code has been changed for your stay.

SAFE CODE: 0 8 1 2

Please note: the hotel does not employ a night porter. If a man in a red mask offers to carry your luggage, decline. If he insists, do not look at his reflection.

We hope you enjoy your stay at the Meridian.`},room206note:{title:`Housekeeping Checklist — 206`,kind:`HOUSEKEEPING`,meta:`SUITE 206`,text:`BED MADE — yes
TOWELS — yes
MINIBAR — yes
MIRRORS — covered (do not uncover)
HEADBOARD — wiped

The handprint on the headboard does not come off. I have tried bleach, then thinner, then the scrubber from the kitchen. It is not on the surface. It is inside the wood.

The suite is ready. I am not going back in.

— E.V.`},guestNote201:{title:`Note Under the Lamp`,kind:`GUEST NOTE`,meta:`ROOM 201`,text:`I have been in this room for two nights and I have not slept.

It starts at 02:11. A tapping, from inside the wall. Three taps, then two, then three. I counted the doors in the corridor: seven. In the morning there are eight.

The man at reception says there is no Room 214. I asked him to check the ledger. He would not open it.

If you are reading this, do not answer the telephone. It is not the front desk. It is the room.`},vossLetter:{title:`Letter, Unsent`,kind:`PERSONAL`,meta:`ROOM 203 · MRS VOSS`,text:`Dear Elias,

I have taken a room at the Meridian. The same room we took in 1998, though the number has changed. They say the third floor is closed. They say you never checked out.

The girl at the desk has your eyes. She does not remember me.

I am going to sit in the lobby until 02:11. If you are still here, you will come down. If you are not, I will sign the ledger and go.

Either way, I am not afraid of the corridor any more. I have counted its doors. There are eight, and one of them is ours.

Yours,
E.`},ilyinPostcard:{title:`Postcard, Addressed to No One`,kind:`PERSONAL`,meta:`ROOM 204`,text:`The picture on the front is the Galleria, the shopping centre across the road. It has been closed for years.

On the back, in a child's handwriting:

"We are in the room with the clocks. There are twelve of them and they all say the same thing. The man in the red mask says we can go home when we have counted every door in the hotel. We have counted four hundred and twelve. We are not tired. We are not hungry. We are not allowed to be."

There is no stamp. There is no address. The card is warm.`},notice214:{title:`Housekeeping Notice — 214`,kind:`MEMO`,meta:`TAPED TO THE 2F CORRIDOR WALL`,text:`TO ALL HOUSEKEEPING STAFF

ROOM 214 IS NOT TO BE SERVICED.

Do not knock. Do not call. Do not leave towels outside the door. If the door is open, close it. If it is locked, leave it locked.

The room does not appear on the floor plan. This is not an error. The room was built after the plan was drawn and before the corridor existed. Do not ask how this is possible. The answer is not architectural.

If you hear a bell from inside, it is not a service bell. It is the room asking for you by name.

— MANAGEMENT`},room214Diary:{title:`Diary of a Guest Who Never Arrived`,kind:`PERSONAL`,meta:`ROOM 214`,text:`DAY ONE
The key was in my hand before I asked for a room.

DAY TWO
The clocks are all wrong by four minutes. I have decided this is the hotel's fault, not mine.

DAY THREE
I found the ledger. My name is in it, in my own hand, dated tomorrow. I have not written it yet.

DAY FOUR
The wallpaper is warm. I put my ear to it and heard a lift arriving. There is no lift on this side of the building.

DAY FIVE
I understand now. The room is not a room. It is a waiting list. Everyone who has ever stayed here is still on it. We are not missing. We are queued.

I am going to sign the ledger properly this time. Then I will wait my turn.`},linenInvoice:{title:`Linen Invoice — 214`,kind:`INVOICE`,meta:`HOUSEKEEPING · CURRENT`,text:`DELIVERY: 12 SHEETS, 12 PILLOWCASES, 4 BLANKETS.
DELIVERED TO: ROOM 214.

Received by: ______________

The signature line is blank, but the paper is creased where a hand has held it. On the reverse, in pencil:

"Stop sending linen. There is no bed. There is only the corridor, and the corridor is always made."`},wardLedger:{title:`The Ward Ledger`,kind:`RESTRICTED`,meta:`BASEMENT · THE WARD`,text:`THE MERIDIAN GROUP — PROPERTY 07
PROGRAMME: LONG STAY
DIRECTOR: A. VANE
STATUS: ACTIVE

The ward is not a room. It is a method of keeping a building occupied after its guests have gone.

Subjects are admitted by signature. The signature is collected at reception, in the ledger, and binds the signatory to the property. The property then has a night shift that never ends.

Recorded admissions: 412.
Recorded departures: 0.
Recorded staff turnover: complete.

Addendum, in a different hand:
"The building does not need us to haunt it. It only needs us to stay. Every guest who checks in leaves a little of themselves at the desk. After enough guests, the desk begins to answer."

The final page is a contract. There is a space for your signature. The ink is fresh.`},confession:{title:`The Concierge's Confession`,kind:`PERSONAL`,meta:`THIRD FLOOR · 02:11`,text:`I was the night manager in 1998. I signed the ledger because it was easier than refusing.

The fire was not a fire. It was the building closing a door it had opened in 1911. The third floor is where the queue begins. The ward is where it ends. Everything between is corridor.

I have carried luggage for eighty-seven years of guests. I have carried some of them further than they asked to go.

If you are reading this, you are the new duty manager. I am sorry. The uniform fits better than you think.

There are three ways to end a shift.

You can seal the ledger. The building will keep what it has, and you will keep nothing.
You can call the press. The building will close, and the queue will move to another property.
Or you can step through the mirror. The building will let you go, because you will no longer be a guest. You will be staff.

Choose with your eyes open. I did not.

— A. VANE, Concierge`},basementNote:{title:`Torn Note on the Landing`,kind:`NOTE`,meta:`SERVICE STAIRS`,text:`IF YOU ARE READING THIS YOU HAVE COME DOWN TOO FAR.

The boiler is not the problem. The boiler is the only thing keeping the water out.

Turn the valve slowly. Do not look at the gauge. If the gauge shows 02:11, stop and leave. If it shows anything else, keep turning.

The ward door opens for three plates. The plates are in the boiler room. I have hidden them where the pipes are warm.

I am sorry about the salt. It was the only thing that worked.`},basementNote2:{title:`Note Taped to the Tunnel Wall`,kind:`NOTE`,meta:`SERVICE TUNNEL B1`,text:`Do not use the service lift. It goes to a floor that is not on the panel.

The tunnel runs under the Galleria. The two properties share a foundation, a boiler, and a night shift. The Galleria closed in 2009. The tunnel has been busy ever since.

If you hear a trolley, stand still. If you hear a bell, run.

— J.I.`},orderSlip:{title:`Menu, Annotated`,kind:`RESTAURANT`,meta:`TABLE 9`,text:`MERIDIAN DINING ROOM
Oxtail, celeriac, black butter.
Trout, fennel, preserved lemon.
A dessert of spun sugar and bitter chocolate.

Someone has crossed out every price and written, in a careful hand, a single line beside the dessert:

"One setting only. The second guest does not eat. The second guest is the reason the table is always set."`},orderSlip2:{title:`Dinner Order, Never Sent`,kind:`KITCHEN`,meta:`TICKET RAIL`,text:`TABLE 9 — TWO COVERS
1 × TROUT
1 × [ILLEGIBLE]
TIME: 02:11

The ticket has been on the rail long enough for the paper to go soft. Under the order, in the kitchen's grease pencil:

"Chef says we are not to cook for the second cover. Chef says the second cover is not eating. Chef has not come in for three weeks."`},mallNews:{title:`Galleria Closure Notice`,kind:`PRESS CLIPPING`,meta:`THE EVENING REGISTER · 2009`,text:`MERIDIAN GALLERIA TO CLOSE AFTER 24 YEARS

The shopping centre will close at the end of the month, citing "a decline in footfall and an unresolved maintenance issue in the west wing."

Staff report that the centre's footfall counters have continued to record between forty and sixty entries per night since the doors were locked. The centre's owner, Meridian Group, has declined to comment.

A security guard who worked the final shift described "a queue at the food hall that never reached the counter." He has not returned calls.

The Galleria shares a service tunnel with the Meridian Hotel. Both properties remain the property of Meridian Group. Both are, according to the group's latest filings, "operational."`},halcyonLedger:{title:`Stock Ledger — Halcyon Home`,kind:`STORE RECORD`,meta:`UNIT W1`,text:`STOCK COUNT — FINAL WEEK

Candles: 84 (delivered: 12)
Salt: 300 kg (delivered: 0)
Clocks: 213 (delivered: 0)
Mirrors: 1 (delivered: 1)

The mirrors line has been altered repeatedly. In the margin:

"We do not stock mirrors. The one in the back is not ours. It was here when we took the unit. It shows the corridor as it was before the Galleria was built. Do not clean it."

The page is dated nine years after the store closed.`},ninthLog:{title:`Fitting Room Log`,kind:`STORE RECORD`,meta:`UNIT W2`,text:`FITTING ROOM 3 — OCCUPIED 02:11–02:11

The log is a simple sheet. Every line reads the same time.

Staff note: "Room 3 has been occupied since we closed. We have stopped knocking. The customer inside has asked, through the door, that we not sell the dress she is trying on. She says she will pay when she is finished.

She has been trying it on for four years. The dress is not in our stock system. The dress is not in any stock system."`},cobaltOrder:{title:`Prescription Order`,kind:`STORE RECORD`,meta:`UNIT E1`,text:`ORDER: 412 pairs, single-vision, dark tint.

PATIENT: multiple. All orders list the same prescription and the same address:

ROOM 214, MERIDIAN HOTEL.

The optician's note: "They come in at night, one at a time, and ask to see the corridor properly. I have never seen any of their faces. I have fitted four hundred pairs of glasses to people who are not there. The frames are always warm when I take them back."

The order has been paid in cash, in advance. The notes are dated 1998.`},vantageLog:{title:`Closing Checklist`,kind:`STORE RECORD`,meta:`UNIT E2`,text:`SHUTTERS — down
TILLS — emptied
MANNEQUINS — turned to face the wall
BACK DOOR — chained
STAFF — accounted for

Under "STAFF — accounted for" someone has written:

"Six staff. Five names on the rota. One of them has been on the rota since before the store opened. She does not take breaks. She does not cast a shadow on the stockroom floor. When we turn the mannequins to the wall, she turns them back."

The checklist is signed by the manager. The manager's name is the sixth name.`},arcadeNote:{title:`Token Tray Note`,kind:`STORE RECORD`,meta:`THE ARCADE`,text:`"The machines do not take tokens any more. They take a name.

Every high score on every cabinet is the same three letters: W3. The machines have been unplugged since 2009. The scores update every night at 02:11.

If you play, do not enter your initials. It is not a high score table. It is a register."

A single token sits in the tray. It is warm.`},foodReceipt:{title:`Receipt, 02:11`,kind:`MALL RECORD`,meta:`FOOD HALL`,text:`MERIDIAN GALLERIA — FOOD HALL
TWO COFFEES
ONE SLICE, UNEATEN
TOTAL: £0.00

The receipt is dated tonight. The food hall has been closed for eleven years. The coffees are still hot.

On the back, in a looping hand:

"We are still open. We are always open. The Galleria does not close. It only changes which door you came in through."`},projectionLog:{title:`Projectionist Log`,kind:`CINEMA RECORD`,meta:`SCREEN A`,text:`REEL 1 — the Meridian lobby, empty. 4 minutes.
REEL 2 — the Galleria atrium, empty. 9 minutes.
REEL 3 — a corridor with eight doors. 02:11.
REEL 4 — the audience. 118 minutes.

Reel 4 is the one we keep showing. It is a recording of the auditorium from the screen's position. Every night there is one more person in the seats.

I have stopped counting. The projector is not connected to anything. It runs.

— P.`},restroomWords:{title:`Written on the Mirror, in Steam`,kind:`MALL RECORD`,meta:`RESTROOMS`,text:`The mirror is fogged in a room with no hot water.

The words appear backwards, as if written from the other side:

YOU ARE ONE SECOND BEHIND

Beneath it, smaller:

WE HAVE BEEN WAITING FOR YOU TO CATCH UP

The steam is warm. The room is not.`},mallSecurityLog:{title:`Security Log — 02:11`,kind:`SECURITY`,meta:`SECURITY OFFICE`,text:`01:58 — West wing motion. No visual.
02:03 — PA page, no operator.
02:11 — Vehicle enters parking B1. Barrier logs entry. No exit.
02:11 — Unit W3 override accepted. W3 is not an active unit.
02:12 — Camera 07 online. Camera 07 is not installed.
02:13 — All feeds show the same corridor.

NOTE: Unit W3 override code is 0203. Do not use it. It opens a unit that the plan does not contain. If you must use it, do not go through the back wall. The back wall is not a wall.

— NIGHT SECURITY`},missingReport:{title:`Missing Persons Board`,kind:`INVESTIGATION`,meta:`SECURITY OFFICE · PINNED`,text:`MISSING — MERIDIAN GALLERIA, 2009

E. VOSS, housekeeping. Last seen 02:11.
J. ILYIN, maintenance. Last seen 02:11.
T. HALLORAN, porter. Last seen 02:11.
M. ILYIN, minor. Last seen 02:11.
A. VANE, manager. Last seen 02:11.
P. OKAFOR, projectionist. Last seen 02:11.

Six photographs. Six names. One time.

A seventh photograph has been pinned to the board with no name. It shows the security office you are standing in, taken from the corner behind you. In the photograph, you are already looking at the board.

The date on the photograph is tomorrow.`},mallMaintLog:{title:`Night Roster — Galleria`,kind:`WORK ORDER`,meta:`MALL MAINTENANCE`,text:`NIGHT SHIFT — 22:00 to 02:11

ELECTRICAL ......... J. ILYIN
SECURITY ........... P. OKAFOR
CLEANING ........... E. VOSS
SUPERVISOR ......... —

The supervisor line is blank. Under it, in pencil:

"We are not sure who has been signing off the shifts. The handwriting is different every week. Last week it was mine."

A second note, taped below:

"The mall shares a boiler with the hotel next door. If the hotel's pressure drops, our lights go out. If our lights go out, do not go to the parking deck. It is not empty down there. It has never been empty down there."`},dockManifest:{title:`Bill of Lading — Destination Unknown`,kind:`MALL RECORD`,meta:`LOADING DOCK`,text:`CARGO: 12 crates. 1 mirror. 300 kg salt.
ORIGIN: MERIDIAN HOTEL, BASEMENT.
DESTINATION: MERIDIAN GALLERIA, UNIT W3.

Received by: ________

The crates are not in the loading dock. The mirror is not in Unit W3. The salt is in the walls — the walls of the service corridor are gritty to the touch, and taste of it.

A note in the margin:

"The mirror was delivered first. It has been here longer than the building. It is not cargo. It is the destination."`},parkingLog:{title:`Barrier Log`,kind:`MALL RECORD`,meta:`PARKING B1`,text:`ENTRY 02:11 — VEHICLE: UNREADABLE — OCCUPANTS: 0
EXIT —

The barrier has been down since 2009. It is down now. The log shows one entry, every night, at the same time.

Tyres marks lead from the barrier to a pillar that has no space behind it. The marks continue through the concrete.

Someone has written on the pillar in chalk:

WE PARK HERE NOW`},hiddenFile:{title:`Project File — MERIDIAN 07`,kind:`RESTRICTED`,meta:`UNIT W3 · SUBLEVEL`,text:`THE MERIDIAN GROUP
PROPERTY 07 — LONG STAY PROGRAMME
CLASSIFICATION: INTERNAL

Objective: to establish a property that remains occupied without occupants.

Method: a signature binds a guest to a room. A room binds a guest to a corridor. A corridor binds a guest to the property. The property is not haunted. The property is staffed.

Findings:
— Guests who sign the ledger do not leave. They continue to check in.
— Staff who sign the ledger become fixtures. The Concierge is the longest-serving fixture.
— The Ward requires salt, mirrors, and a clock set four minutes slow.
— The programme can be suspended by sealing the ledger, or terminated by exposing the property to daylight and press.

Addendum:
"The Galleria was built over the Ward's east wall. It is not a separate property. It is the same room, viewed from the other side. Do not attempt to leave through the Galleria. The Galleria is the inside of the room."

The file is stamped 02:11.`},experimentLog:{title:`Testimony, Unsigned`,kind:`WITNESS STATEMENT`,meta:`UNIT W3 · SUBLEVEL`,text:`"I was night security at the Galleria for six years. I never met my supervisor. I never met the cleaner. I met the building.

It would move the mannequins when I was not looking. Not to frighten me. To arrange the store. It liked the stores to face the corridor. It liked the corridor to be longer than the building.

The thing in the parking deck is not a monster. It is the building's hearing. It walks where the sound is. If you are quiet, it forgets you exist. If you run, it remembers.

The thing in the mirrors is the building's memory. It only appears when you are not looking at your own face. It wants to be seen. That is the trap. Do not give it what it wants.

The third one — the one that moves the mannequins — is the building's hands. It is not hostile. It is tidying. It will tidy you into a corner if you let it.

I signed the ledger in 2009. I am still on shift. I am still tidy."

The statement ends there. The paper is warm.`}},Mu={tape202:{title:`Answering Machine — Room 202`,kind:`AUDIO`,meta:`CASSETTE · 02:11`,text:`[CLICK]

A woman's voice, very close to the microphone:

"You have reached the front desk. We are unable to take your call. Please hold."

[A long silence. A lift bell, distant.]

"If you are calling about Room 214, the room is occupied. If you are calling from Room 214, please return to your room. If you are the duty manager, please stop reading the ledger and come to the third floor."

[CLICK]

The tape continues for another eleven minutes. It is the sound of a corridor, and someone walking away from the telephone, and then walking back.`},tapeRestaurant:{title:`Mini Cassette — Table 9`,kind:`AUDIO`,meta:`RESTAURANT`,text:`[The clink of cutlery. Two chairs. One person breathing.]

WAITER: "Will your guest be joining you?"

GUEST: "She is already here."

WAITER: "I'm sorry, madam. There is no one at the table."

GUEST: "There is always someone at the table. That is the arrangement."

[A chair pulls out. Nothing sits down.]

GUEST: "She says the soup is cold. She says it has been cold since 1998. She says you know why."

[Silence. Then, very quietly, a second voice — not the guest's:]

"Tell the manager the ledger is still open."

[The tape runs out.]`},tapeStaff:{title:`Cassette — Night Porter`,kind:`AUDIO`,meta:`STAFF ROOM`,text:`[A man breathing heavily, close to the microphone.]

"I'm recording this because no one believes the log. The lift went to the third floor tonight. I didn't press it. The doors opened on a corridor with eight doors. I counted them twice.

There's a room at the end. The number is 214. It's not on the second floor. It's on the third. It's on every floor.

There's a man in there. He's wearing my uniform. He's writing in the ledger. He looked up and said, 'You're early.'

I'm not early. I'm the porter. I've been here eleven years."

[The sound of a door closing. Then, from the other side of the door, the same voice, calmly:]

"Room 214 is ready."`},tapeCinema:{title:`Reel — UNLABELLED`,kind:`AUDIO / FILM`,meta:`CINEMA · SCREEN A`,text:`[Projector clatter. The image is described in the log as the auditorium, filmed from the screen.]

A voice on the optical track, calm, as if reading a safety notice:

"Please take your seats. The feature will begin shortly. Please note that the exits have been rearranged for your comfort. Please note that the corridor is longer than it appears. Please note that the management accepts no responsibility for guests who remain after the credits.

The feature is a recording of this auditorium. It has been running since 2009. It will continue until every seat is filled.

If you can hear this, you are in a seat. Please remain in your seat."

[Clatter. The sound of 118 people breathing. Then, one seat at a time, the breathing stops.]`}},Nu=[{a:`ledger`,b:`room214Diary`,title:`THE QUEUE`,text:`Both the ledger and the diary describe Room 214 as a place people are signed into rather than a room they stay in. The ledger lists your name in the same hand as the missing guests. The room is not a room. It is a waiting list — and you have already joined it.`},{a:`wardLedger`,b:`confession`,title:`THE LONG STAY`,text:`The Ward ledger describes a programme that binds guests to the property by signature. Vane's confession confirms he signed it as night manager and never left. The Concierge is not a ghost. He is staff, eighty-seven years into a shift that never ended.`},{a:`hiddenFile`,b:`experimentLog`,title:`THE TWO PROPERTIES`,text:`The project file states the Galleria was built over the Ward's east wall. The security testimony says the mall is "the inside of the room." The hotel and the mall are one property viewed from opposite sides. There is no exit that leaves both behind.`},{a:`mallSecurityLog`,b:`missingReport`,title:`02:11`,text:`Every missing person, every log entry, every clock in both properties agrees on 02:11. The building is not repeating a time. It is holding one.`},{a:`projectionLog`,b:`restroomWords`,title:`ONE SECOND BEHIND`,text:`The cinema projector and the restroom mirror both show the building recording itself. The reflection is delayed. If the mirror is one second behind, then the thing looking back has not caught up with you yet — or you have not caught up with it.`},{a:`notice214`,b:`linenInvoice`,title:`THE ROOM THAT IS SERVICED`,text:`Management forbids servicing 214, yet linen is delivered there every week and signed for. Someone is maintaining the room. The invoice's reverse suggests there is no bed — only corridor. The service is not for the room. It is for the queue.`},{a:`guestNote201`,b:`basementNote2`,title:`THE TUNNEL`,text:`The guest counted eight doors where there were seven; the maintenance note describes a tunnel beneath both properties. The extra door is not extra. It is a door in the tunnel, and the tunnel is the part of the building that moves.`},{a:`halcyonLedger`,b:`dockManifest`,title:`THE MIRROR`,text:`Halcyon Home never stocked mirrors; the loading manifest delivers one to Unit W3. The mirror predates the Galleria and is described as the destination rather than cargo. Whatever the building uses to watch itself, it did not buy it. It inherited it.`}],$=e=>document.getElementById(e),Pu={torch:[`Service torch`,`Rechargeable, 100% charged at shift start. Drains while lit.`],camera:[`Instant camera`,`Press C to photograph evidence. Produces a physical print.`],film:[`Film packs`,`Each photograph uses one pack.`],battery:[`Spare battery`,`Press B or use from inventory to restore torch charge.`],medkit:[`First aid kit`,`Use to restore 45 health.`],fuse:[`Ceramic fuse`,`Bridges a dead circuit or completes a boiler purge.`],staffKey:[`Staff pass key`,`Opens housekeeping and service areas.`],masterKey:[`Master key`,`Opens every guest room on the second floor. Including the one without a record.`],floor3Key:[`Brass key, unlabelled`,`Bears the number 3 stamped into the bow. It is warm.`],tape:[`Audio cassette`,`Play from the journal. The tape runs longer than the label says.`]},Fu=class{constructor(e){this.game=e,this.el={menu:$(`menu`),boot:$(`boot`),hud:$(`hud`),overlay:$(`overlay`),ovBody:$(`ov-body`),ovTitle:$(`ov-title`),ovKicker:$(`ov-kicker`),ovClose:$(`ov-close`),journal:$(`journal`),journalBody:$(`journal-body`),journalTabs:$(`journal-tabs`),prompt:$(`interact-prompt`),crosshair:$(`crosshair`),subtitles:$(`subtitles`),toasts:$(`toasts`),modal:$(`modal`),ending:$(`ending`),touch:$(`touch`),hudObjectives:$(`hud-objectives`),status:$(`hud-status`),danger:$(`hud-danger`),hint:$(`hud-hint`),compassNeedle:document.querySelector(`.compass-needle`),compassLabel:$(`compass-label`),mapCtx:null},this.overlayMode=null,this.journalTab=`objectives`,this.docSelected=null,this.recSelected=null,this.clueSel=[],this.lastCam=0,this.subTimer=0,this.toastCount=0,this._objSig=``,this._bind(),this._buildCamOverlay()}_bind(){document.querySelectorAll(`[data-menu]`).forEach(e=>{e.addEventListener(`click`,()=>{this.game.audio.ensure(),this.game.audio.click();let t=e.dataset.menu;t===`new`?this.game.startGame(`story`,!0):t===`load`?this.showLoads(`load`):t===`modes`?this.showModes():t===`controls`?this.showControls():t===`settings`&&this.showSettings()})}),this.el.ovClose.addEventListener(`click`,()=>this.closeOverlay()),$(`journal-close`).addEventListener(`click`,()=>this.closeJournal()),$(`end-menu`).addEventListener(`click`,()=>this.game.quitToMenu()),$(`end-continue`).addEventListener(`click`,()=>{this.endingContinue&&this.endingContinue()}),this.el.overlay.addEventListener(`click`,e=>{e.target===this.el.overlay&&this.closeOverlay()}),document.getElementById(`journal`).addEventListener(`click`,e=>{e.target.id===`journal`&&this.closeJournal()}),this.el.journalTabs.addEventListener(`click`,e=>{let t=e.target.closest(`[data-jtab]`);t&&(this.journalTab=t.dataset.jtab,this.game.audio.click(),this.renderJournal())}),this.el.journalBody.addEventListener(`click`,e=>{let t=e.target.closest(`[data-docid]`);if(t){this.docSelected=t.dataset.docid,this.game.audio.paper(),this.renderJournal();return}let n=e.target.closest(`[data-recid]`);if(n){this.recSelected=n.dataset.recid,this.game.audio.static(1.4),this.renderJournal();return}let r=e.target.closest(`[data-clueid]`);if(r){let e=r.dataset.clueid;this.clueSel.includes(e)?this.clueSel=this.clueSel.filter(t=>t!==e):this.clueSel.length<2?this.clueSel.push(e):this.clueSel=[this.clueSel[1],e],this.game.audio.click(),this.renderJournal()}else if(e.target.closest(`[data-connect]`)){if(this.clueSel.length===2){let e=this.game.connectClues(this.clueSel[0],this.clueSel[1]);this.game.toast(e?e.title+` — deduction recorded.`:`Those two do not belong together.`,e?`evidence`:`warn`),e&&(this.clueSel=[]),this.renderJournal()}}else if(e.target.closest(`[data-clearsel]`))this.clueSel=[],this.renderJournal();else if(e.target.closest(`[data-usemedkit]`))this.game.useMedkit(),this.renderJournal();else if(e.target.closest(`[data-usebattery]`))this.game.useBattery(),this.renderJournal();else if(e.target.closest(`[data-photo]`)){let t=Number(e.target.closest(`[data-photo]`).dataset.photo);this.game.openPhoto(t)}})}showBoot(e){this.el.boot.classList.toggle(`hidden`,!e)}showMenu(e){this.el.menu.classList.toggle(`hidden`,!e)}showHud(e){this.el.hud.classList.toggle(`hidden`,!e),this.game.input.isTouch&&this.el.touch.classList.toggle(`hidden`,!e)}setLocation(e,t){$(`hud-location`).textContent=e}toast(e,t=``){if(!e)return;let n=document.createElement(`div`);for(n.className=`toast `+t,n.textContent=e,this.el.toasts.appendChild(n),this.toastCount++,setTimeout(()=>n.remove(),3600);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove()}subtitle(e,t,n=``){let r=this.el.subtitles;r.innerHTML=`${e?`<span class="who">${e}</span>`:``}<span class="${n}">${t}</span>`,r.classList.add(`on`),clearTimeout(this.subTimer),this.subTimer=setTimeout(()=>r.classList.remove(`on`),6e3)}setPrompt(e){if(!e){this.el.prompt.classList.remove(`on`),this.el.crosshair.classList.remove(`active`);return}let t=e.label+(e.kind===`door`&&e.data?.doorId,``);this.el.prompt.innerHTML=`<kbd>E</kbd><span>${t}</span>`,this.el.prompt.classList.add(`on`),this.el.crosshair.classList.add(`active`)}setDreadVisual(e){let t=document.body;t.classList.remove(`dread-low`,`dread-mid`,`dread-high`),e>76?t.classList.add(`dread-high`):e>46?t.classList.add(`dread-mid`):e>22&&t.classList.add(`dread-low`),this.el.danger.classList.toggle(`on`,e>55);let n=this.el.danger.querySelector(`i`);n&&(n.style.width=Math.round(e)+`%`)}setHiding(e){document.body.classList.toggle(`hiding`,e)}flashDamage(e=!1){let t=document.querySelector(`.fx-hit`);t.classList.add(`on`),e&&(t.style.opacity=`0.25`),setTimeout(()=>{t.classList.remove(`on`),t.style.opacity=``},260)}flashCamera(){let e=document.querySelector(`.fx-flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`),setTimeout(()=>e.classList.remove(`on`),320)}refreshHud(){let e=this.game.state,t=(e,t)=>{let n=document.querySelector(`#${e} .bar > i`);n&&(n.style.width=Pc(t,0,100)+`%`)};t(`vital-health`,e.health),t(`vital-stamina`,e.stamina),t(`vital-battery`,e.battery),t(`vital-dread`,e.dread),$(`hud-funds`).textContent=Vc(this.game.chapter===`hotel`?e.hotel.funds:e.mall.funds),$(`hud-supplies`).textContent=this.game.chapter===`hotel`?`${e.hotel.supplies.linen} LINEN · ${e.hotel.supplies.parts} PARTS`:`${e.mall.circuits.filter(e=>e.on).length}/${e.mall.circuits.length} CIRCUITS`,$(`hud-evidence`).textContent=e.documents.length+e.recordings.length+e.photos.length,$(`hud-film`).textContent=e.inventory.film,$(`dot-torch`).className=`dot `+(this.game.player?.torchOn?`on`:``),$(`dot-cam`).className=`dot `+(e.inventory.camera?`on`:``),$(`dot-noise`).className=`dot `+(this.game.player?.noise>.6?`warn`:this.game.player?.noise>.3?`on`:``);let n=this.game.state.phase===`after`?`AFTER HOURS`:`EVENING SHIFT`;$(`hud-phase`).textContent=n;let r=this.game.chapter===`hotel`?e.hotel.clock:e.mall.clock;$(`hud-clock`).textContent=Hc(r);let i=e=>!e.chapter||e.chapter===this.game.chapter,a=e.objectives.filter(e=>!e.done&&i(e)).slice(0,4),o=a.map(e=>e.text).join(`|`)+e.objectives.filter(e=>e.done).length;o!==this._objSig&&(this._objSig=o,this.el.hudObjectives.innerHTML=a.length?a.map(e=>`<li>${e.text}</li>`).join(``):`<li style="color:#5c657a">All current objectives complete.</li>`,$(`hud-obj-count`).textContent=e.objectives.filter(e=>!e.done&&i(e)).length);let s=this.game.entities?.getStatus?.();s&&s.text?(this.el.status.textContent=s.text,this.el.status.classList.toggle(`alert`,s.alert)):(this.el.status.textContent=this.game.hudStatus||``,this.el.status.classList.toggle(`alert`,!!this.game.hudStatusAlert));let c=(-this.game.player?.yaw*180/Math.PI%360+360)%360;this.el.compassNeedle&&(this.el.compassNeedle.style.transform=`rotate(${c}deg)`);let l=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`];this.el.compassLabel&&(this.el.compassLabel.textContent=l[Math.round(c/45)%8])}openOverlay(e,{kicker:t=``,title:n=``,body:r=``,wide:i=!1}={}){this.overlayMode=e,this.el.ovKicker.textContent=t,this.el.ovTitle.textContent=n,this.el.ovBody.innerHTML=r,this.el.overlay.querySelector(`.overlay-panel`).style.width=i?`min(1180px, 96vw)`:``,this.el.overlay.classList.remove(`hidden`),this.game.pauseForUI(),this._wireOverlay()}closeOverlay(e=!1){this.el.overlay.classList.add(`hidden`),this.overlayMode=null,e||this.game.resumeFromUI()}_wireOverlay(){let e=this.el.ovBody;e.onclick=e=>{let t=e.target.closest(`button`);if(t){if(this.game.audio.click(),this.overlayMode===`pause`)return this._pauseAction(t.dataset.pause);if(this.overlayMode===`load`||this.overlayMode===`save`)return this._slotAction(t.dataset.slot,t.dataset.do);if(this.overlayMode===`modes`)return this._modeAction(t.dataset.mode);if(this.overlayMode===`elevator`)return this._elevatorAction(t.dataset.floor);if(this.overlayMode===`mgmt`)return this._mgmtAction(t.dataset.mact,t.dataset.arg);if(this.overlayMode===`dialogue`)return this._dialogueAction(t.dataset.choice);if(this.overlayMode===`chapter`)return this._chapterAction(t.dataset.do);this.overlayMode===`settings`&&t.dataset.setting===`reset`&&(this.game.resetSettings(),this.showSettings()),this.overlayMode}}}showPause(){let e=this.game.state,t=e=>!e.chapter||e.chapter===this.game.chapter,n=e.objectives.filter(e=>!e.done&&t(e)).slice(0,5),r=this.game.state.mode===`explore`||this.game.state.mode===`relaxed`?`<div class="mgmt-actions">
           <button class="btn small" data-pause="travel-hotel">TRAVEL — HOTEL</button>
           <button class="btn small" data-pause="travel-mall">TRAVEL — MALL</button>
         </div>`:``,i=this.game.state.mode===`survival`?`<p class="panel-title" style="margin-top:18px">SURVIVAL</p><p class="panel-note">Time remaining: ${this.game.survivalRemaining()} . Evidence banked: ${e.documents.length+e.photos.length}.</p>`:``;this.openOverlay(`pause`,{kicker:`SHIFT PAUSED`,title:`AFTER HOURS`,body:`<div class="pause-grid">
        <div>
          <p class="panel-title">${this.game.chapter===`hotel`?`THE MERIDIAN HOTEL`:`MERIDIAN GALLERIA`}</p>
          <div class="mgmt-stats">
            <div class="stat"><span>FUNDS</span><b>${Vc(this.game.chapter===`hotel`?e.hotel.funds:e.mall.funds)}</b></div>
            <div class="stat"><span>EVIDENCE</span><b>${e.documents.length+e.photos.length+e.recordings.length}</b></div>
            <div class="stat"><span>HEALTH</span><b class="${e.health<40?`bad`:`good`}">${Math.round(e.health)}%</b></div>
          </div>
          <div class="pause-actions">
            <button class="btn" data-pause="resume">RESUME SHIFT</button>
            <button class="btn" data-pause="journal">CASE JOURNAL</button>
            <button class="btn" data-pause="save">SAVE</button>
            <button class="btn" data-pause="load">LOAD</button>
            <button class="btn" data-pause="settings">SETTINGS</button>
            <button class="btn" data-pause="controls">CONTROLS</button>
            <button class="btn danger" data-pause="quit">QUIT TO TITLE</button>
          </div>
          ${r}
          ${i}
        </div>
        <div>
          <p class="panel-title">CURRENT OBJECTIVES</p>
          ${n.length?`<ul class="pause-objectives">${n.map(e=>`<li>${e.text}</li>`).join(``)}</ul>`:`<p class="panel-note">Nothing outstanding. Breathe.</p>`}
          <p class="panel-note" style="margin-top:18px">${this.game.modeNote()}</p>
        </div>
      </div>`})}_pauseAction(e){e&&(e===`resume`?this.closeOverlay():e===`journal`?(this.closeOverlay(!0),this.openJournal()):e===`save`?this.showSaves(`save`):e===`load`?this.showLoads(`load`):e===`settings`?this.showSettings():e===`controls`?this.showControls():e===`quit`?this.game.quitToMenu():e===`travel-hotel`?this.game.travelChapter(`hotel`):e===`travel-mall`&&this.game.travelChapter(`mall`))}showModes(){let e=Object.values(Kc).map(e=>`
      <button class="mode-card ${e.id===`story`?`active`:``} ${e.id===`survival`?`danger`:``}" data-mode="${e.id}">
        <span class="tag">${e.tag}</span>
        <h3>${e.name}</h3>
        <p>${e.desc}</p>
      </button>`).join(``);this.openOverlay(`modes`,{kicker:`SELECT SHIFT`,title:`GAME MODES`,body:`<div class="mode-grid">${e}</div>
        <div class="mgmt-actions" style="margin-top:18px">
          <button class="btn" data-mode="start">BEGIN SHIFT</button>
          <button class="btn ghost" data-mode="close">CANCEL</button>
        </div>`}),this.selectedMode=`story`,this.el.ovBody.querySelectorAll(`[data-mode]`).forEach(e=>{e.dataset.mode!==`start`&&e.dataset.mode!==`close`&&e.addEventListener(`click`,()=>{this.selectedMode=e.dataset.mode,this.el.ovBody.querySelectorAll(`.mode-card`).forEach(t=>t.classList.toggle(`active`,t===e)),this.game.audio.click()})})}_modeAction(e){e&&(e===`close`?this.closeOverlay():e===`start`&&this.game.startGame(this.selectedMode||`story`,!0))}showSave(e){this.showSaves(`save`)}showSaves(e){this.saving=e===`save`;let t=Zc.slots().map(t=>`<div class="slot"><div class="slot-info">${t.empty?`<div class="slot-title">SLOT ${t.slot+1} — EMPTY</div><div class="slot-meta">No shift recorded</div>`:`<div class="slot-title">SLOT ${t.slot+1} — ${t.chapter===`hotel`?`HOTEL`:`MALL`} · ${t.phase===`after`?`AFTER HOURS`:`SHIFT`}</div>
           <div class="slot-meta">${t.mode} · ${Vc(t.funds||0)} · ${t.evidence||0} evidence · ${new Date(t.savedAt).toLocaleString()}</div>`}</div><div class="slot-actions">${e===`save`?`<button class="btn small" data-slot="${t.slot}" data-do="write">${t.empty?`SAVE HERE`:`OVERWRITE`}</button>`:`<button class="btn small" data-slot="${t.slot}" data-do="load" ${t.empty?`disabled`:``}>LOAD</button>
           <button class="btn small ghost" data-slot="${t.slot}" data-do="delete" ${t.empty?`disabled`:``}>DELETE</button>`}</div></div>`).join(``);this.openOverlay(e,{kicker:e===`save`?`RECORD THE SHIFT`:`RESTORE A SHIFT`,title:e===`save`?`SAVE GAME`:`LOAD GAME`,body:`${t}<div class="mgmt-actions" style="margin-top:16px"><button class="btn ghost" data-pause="back">BACK</button></div>`}),e===`load`&&!Zc.hasAny()&&this.el.ovBody.insertAdjacentHTML(`afterbegin`,`<p class="panel-note" style="margin-bottom:14px">No saved shifts on this device.</p>`),this._wireSlotBack()}showLoads(){this.showSaves(`load`)}_wireSlotBack(){let e=this.el.ovBody.querySelector(`[data-pause="back"]`);e&&e.addEventListener(`click`,()=>{this.game.inGame?this.showPause():this.closeOverlay()})}_slotAction(e,t){if(!e)return;let n=Number(e);t===`load`?this.game.loadGame(n)&&(this.el.overlay.classList.add(`hidden`),this.overlayMode=null):t===`write`?this.game.saveGame(n)?(this.toast(`Shift recorded in slot `+(n+1),`evidence`),this.showSaves(`save`)):this.toast(`Save failed — storage may be full.`,`warn`):t===`delete`&&(Zc.remove(n),this.showSaves(this.saving?`save`:`load`),this.toast(`Slot cleared.`))}showSettings(){let e=this.game.state.settings;this.openOverlay(`settings`,{kicker:`SYSTEM`,title:`SETTINGS`,body:`<div class="settings-row"><span>MASTER VOLUME</span><input type="range" min="0" max="1" step="0.05" value="${e.volume}" data-set="volume"></div>
        <div class="settings-row"><span>LOOK SENSITIVITY</span><input type="range" min="0.3" max="2.5" step="0.05" value="${e.sensitivity}" data-set="sensitivity"></div>
        <div class="settings-row"><span>INVERT LOOK Y</span><input type="checkbox" data-set="invertY" ${e.invertY?`checked`:``}></div>
        <div class="settings-row"><span>CAMERA</span><select data-set="camMode"><option value="first" ${e.camMode===`first`?`selected`:``}>FIRST PERSON</option><option value="third" ${e.camMode===`third`?`selected`:``}>THIRD PERSON</option></select></div>
        <div class="settings-row"><span>RENDER QUALITY</span><select data-set="quality"><option value="high" ${e.quality===`high`?`selected`:``}>HIGH</option><option value="low" ${e.quality===`low`?`selected`:``}>LOW</option></select></div>
        <p class="panel-note" style="margin-top:18px">Settings are stored on this device. The game auto-saves at chapter transitions.</p>
        <div class="mgmt-actions" style="margin-top:18px"><button class="btn ghost" data-setting="reset">RESET TO DEFAULTS</button></div>`}),this.el.ovBody.querySelectorAll(`[data-set]`).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.dataset.set,n=e.value;e.type===`checkbox`&&(n=e.checked),e.type===`range`&&(n=Number(n)),t===`volume`&&(n=Number(n)),this.game.applySetting(t,n)}),e.type!==`range`&&e.addEventListener(`change`,()=>{let t=e.dataset.set;this.game.applySetting(t,e.type===`checkbox`?e.checked:e.value)})})}showControls(){this.openOverlay(`controls`,{kicker:`SYSTEM`,title:`CONTROLS`,body:`<div class="pause-grid">
        <div>
          <p class="panel-title">KEYBOARD & MOUSE</p>
          <table class="data-table"><tbody>
            <tr><td>W A S D</td><td>Move</td></tr>
            <tr><td>MOUSE</td><td>Look</td></tr>
            <tr><td>SHIFT</td><td>Run (uses breath)</td></tr>
            <tr><td>CTRL</td><td>Crouch (quieter)</td></tr>
            <tr><td>SPACE</td><td>Jump</td></tr>
            <tr><td>E</td><td>Interact / hide / leave hiding</td></tr>
            <tr><td>F</td><td>Toggle torch</td></tr>
            <tr><td>C</td><td>Photograph evidence</td></tr>
            <tr><td>V</td><td>First / third person</td></tr>
            <tr><td>TAB</td><td>Inventory & journal</td></tr>
            <tr><td>ESC</td><td>Pause</td></tr>
          </tbody></table>
        </div>
        <div>
          <p class="panel-title">MOBILE</p>
          <p class="panel-note">Left stick moves. Drag the right side of the screen to look. The action buttons run, crouch, jump, interact, torch, camera, journal and pause. Landscape is recommended.</p>
          <p class="panel-title" style="margin-top:18px">SURVIVAL NOTES</p>
          <p class="panel-note">Running is loud. Crouching is quiet. Darkness hides you but the Tenant only appears when your torch is off — keep it off only while it is not looking. Cameras flash-stun the Concierge and banish the Tenant. Hiding breaks pursuit.</p>
        </div>
      </div>`})}showElevator(e,t){let n=e.map(e=>{let t=e.available;return`<button class="btn ${t?``:`ghost`}" data-floor="${e.id}" ${t?``:`disabled`}>
        ${e.id}F — ${e.name} ${t?``:`(${e.reason})`}
      </button>`}).join(``);this.openOverlay(`elevator`,{kicker:`LIFT CONTROL`,title:`SELECT FLOOR`,body:`<div class="pause-actions">${n}</div>
        <p class="panel-note" style="margin-top:16px">The panel is warm. Some buttons are lit that should not be.</p>
        <div class="mgmt-actions"><button class="btn ghost" data-floor="close">CLOSE</button></div>`})}_elevatorAction(e){if(!e||e===`close`)return this.closeOverlay();this.game.travelFloor(Number(e))}openManagement(e=`overview`){this.game.management.tab=e,this.openOverlay(`mgmt`,{kicker:`PROPERTY OPERATIONS`,title:this.game.chapter===`hotel`?`HOTEL MANAGEMENT`:`MALL MANAGEMENT`,body:this.game.management.html(),wide:!0})}_mgmtAction(e,t){if(!e)return;if(e===`cameras`){this.closeOverlay(!0),this.game.openCameraMonitor();return}if(e===`tab`){this.game.management.action(`tab`,t),this.el.ovBody.innerHTML=this.game.management.html();return}let n=this.game.management.action(e,t);n&&this.toast(n,n.toLowerCase().includes(`need`)||n.toLowerCase().includes(`insufficient`)||n.toLowerCase().includes(`not`)?`warn`:``),this.el.ovBody.innerHTML=this.game.management.html()}openJournal(){this.game.pauseForUI(),this.el.journal.classList.remove(`hidden`),this.renderJournal()}closeJournal(){this.el.journal.classList.add(`hidden`),this.game.resumeFromUI()}renderJournal(){let e=this.game.state,t=[[`objectives`,`OBJECTIVES`],[`documents`,`DOCUMENTS ${e.documents.length}`],[`recordings`,`RECORDINGS ${e.recordings.length}`],[`photos`,`PHOTOS ${e.photos.length}`],[`clues`,`CLUES ${e.deductions.length}`],[`inventory`,`INVENTORY`],[`map`,`MAP`]];this.el.journalTabs.innerHTML=t.map(([e,t])=>`<button class="j-tab ${this.journalTab===e?`active`:``}" data-jtab="${e}">${t}</button>`).join(``);let n=``;if(this.journalTab===`objectives`){let t=e=>!e.chapter||e.chapter===this.game.chapter,r=e.objectives.filter(e=>e.done&&t(e)),i=e.objectives.filter(e=>!e.done&&t(e));n=`<div class="doc-grid">
        <div>
          <p class="panel-title">OPEN</p>
          ${i.length?i.map(e=>`<div class="doc-item"><span class="di-title">${e.text}</span><span class="di-kind">PENDING</span></div>`).join(``):`<p class="panel-note">Nothing open.</p>`}
          <p class="panel-title" style="margin-top:20px">RECORDED</p>
          ${r.length?r.map(e=>`<div class="doc-item"><span class="di-title" style="text-decoration:line-through;color:#8792ab">${e.text}</span><span class="di-kind">COMPLETE</span></div>`).join(``):`<p class="panel-note">Nothing filed yet.</p>`}
        </div>
        <div>
          <p class="panel-title">CASE NOTES</p>
          <div class="doc-reader">
            <h3>${this.game.chapter===`hotel`?`CASE 07-13 — THE MERIDIAN`:`CASE 07-13 — THE GALLERIA`}</h3>
            <div class="doc-meta">NIGHT DIVISION · DUTY MANAGER</div>
            ${this.game.caseNotes()}
          </div>
        </div>
      </div>`}else if(this.journalTab===`documents`){if(!e.documents.length)n=`<div class="empty-state">No documents recovered. Look for paper: ledgers, notes, work orders, guest records.</div>`;else{let t=this.docSelected&&e.documents.includes(this.docSelected)?this.docSelected:e.documents[0],r=ju[t];n=`<div class="doc-grid"><div class="doc-list">
          ${e.documents.map(e=>{let n=ju[e];return n?`<button class="doc-item ${e===t?`active`:``}" data-docid="${e}"><span class="di-title">${n.title}</span><span class="di-kind">${n.kind}</span></button>`:``}).join(``)}
        </div><div>${r?`<div class="doc-reader"><span class="stamp">EVIDENCE</span><h3>${r.title}</h3><div class="doc-meta">${r.meta||r.kind}</div>${r.text}</div>`:``}</div></div>`}}else if(this.journalTab===`recordings`){if(!e.recordings.length)n=`<div class="empty-state">No recordings. Cassettes and reels can be played here once recovered.</div>`;else{let t=this.recSelected&&e.recordings.includes(this.recSelected)?this.recSelected:e.recordings[0],r=Mu[t];n=`<div class="doc-grid"><div class="doc-list">
          ${e.recordings.map(e=>{let n=Mu[e];return n?`<button class="doc-item ${e===t?`active`:``}" data-recid="${e}"><span class="di-title">${n.title}</span><span class="di-kind">${n.kind}</span></button>`:``}).join(``)}
        </div><div>${r?`<div class="doc-reader"><span class="stamp">PLAYBACK</span><h3>${r.title}</h3><div class="doc-meta">${r.meta}</div>${r.text}</div>`:``}</div></div>`}}else if(this.journalTab===`photos`)n=e.photos.length?`<div class="photo-grid">${e.photos.map((e,t)=>`<div class="photo-card" data-photo="${t}" style="cursor:pointer"><img src="${e.dataUrl}" alt="Evidence photograph"><span>${e.label||`UNTITLED`} · ${e.time||``}</span></div>`).join(``)}</div>`:`<div class="empty-state">No photographs. The instant camera is in the hotel storage room; press C to capture evidence in the field.</div>`;else if(this.journalTab===`clues`){let t=e.documents.filter(e=>Nu.some(t=>t.a===e||t.b===e));n=`<p class="panel-title">CONNECT TWO PIECES OF EVIDENCE</p>
        ${t.length?`<div class="clue-board">${t.map(e=>{let t=ju[e];return`<div class="clue-card ${this.clueSel.includes(e)?`sel`:``}" data-clueid="${e}"><h4>${t?.title||e}</h4><p>${(t?.text||``).slice(0,96)}…</p><span class="ck">${this.clueSel.includes(e)?`SELECTED`:`SELECT`}</span></div>`}).join(``)}</div>`:`<div class="empty-state">Not enough evidence to connect. Recover documents across both properties.</div>`}
        <div class="connect-bar">
          <span class="picked">${this.clueSel.length?this.clueSel.map(e=>ju[e]?.title).join(`  +  `):`Select two cards`}</span>
          <button class="btn small" data-connect ${this.clueSel.length===2?``:`disabled`}>CONNECT</button>
          <button class="btn small ghost" data-clearsel>CLEAR</button>
        </div>
        ${e.deductions.length?`<p class="panel-title" style="margin-top:22px">DEDUCTIONS</p>${e.deductions.map(e=>{let t=Nu.find(t=>t.title===e)||Nu.find(t=>t.a+`|`+t.b===e);return t?`<div class="deduction"><b style="letter-spacing:.14em;font-size:9px;color:#63bdb0">${t.title}</b><br>${t.text}</div>`:``}).join(``)}`:``}`}else if(this.journalTab===`inventory`){let t=e.inventory;n=`<div class="inv-grid">${Object.entries(t).filter(([e,t])=>(typeof t==`boolean`?t:Number(t)>0)&&Pu[e]).map(([e,t])=>{let[n,r]=Pu[e],i=``;return e===`medkit`&&(i=`<button class="btn small" data-usemedkit>USE</button>`),e===`battery`&&(i=`<button class="btn small" data-usebattery>USE</button>`),`<div class="inv-item"><span class="iv-qty">${typeof t==`number`?`×`+t:``}</span><div class="iv-name">${n}</div><div class="iv-desc">${r}</div>${i}</div>`}).join(``)}</div>
      <p class="panel-note" style="margin-top:16px">Fuses in hand: ${t.fuses}. Film: ${t.film}. The camera ${t.camera?`is`:`is not`} in your kit.</p>`}else this.journalTab===`map`&&(n=`<div class="map-wrap"><canvas id="map-canvas" width="900" height="560"></canvas><div class="map-legend">
        <div><i style="background:#6a4f9c"></i>CURRENT FLOOR</div>
        <div><i style="background:#2a7f74"></i>SAFE / EXIT</div>
        <div><i style="background:#bf5563"></i>UNEXPLORED</div>
        <div><i style="background:#d4d6e7"></i>YOU</div>
        <p style="margin-top:14px;line-height:1.7">The plan is approximate. The building has been renovated without documentation.</p>
      </div></div>`);this.el.journalBody.innerHTML=n,this.journalTab===`map`&&this.drawMap(),$(`journal-foot`).textContent=`${this.game.chapter===`hotel`?`MERIDIAN HOTEL`:`MERIDIAN GALLERIA`} — ${e.objectives.filter(e=>e.done).length} COMPLETE — ${e.documents.length+e.recordings.length+e.photos.length} EVIDENCE ITEMS`}drawMap(){let e=$(`map-canvas`);if(!e)return;let t=e.getContext(`2d`),n=e.width,r=e.height;t.fillStyle=`#060a12`,t.fillRect(0,0,n,r);let i=(this.game.world?.rooms||[]).filter(e=>Math.abs(e.y-this.game.player.pos.y)<2.2);if(!i.length)return;let a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e of i)a=Math.min(a,e.x),o=Math.max(o,e.x+e.w),s=Math.min(s,e.z),c=Math.max(c,e.z+e.d);let l=Math.min((n-80)/(o-a),(r-80)/(c-s)),u=40+(n-80-(o-a)*l)/2,d=40+(r-80-(c-s)*l)/2;t.strokeStyle=`rgba(164,139,208,.25)`,t.lineWidth=1;for(let e of i){let n=u+(e.x-a)*l,r=d+(e.z-s)*l;t.fillStyle=`rgba(106,79,156,.16)`,t.fillRect(n,r,e.w*l,e.d*l),t.strokeRect(n,r,e.w*l,e.d*l),t.fillStyle=`rgba(200,200,225,.55)`,t.font=`9px Consolas, monospace`;let i=(e.name||``).split(` `).slice(0,3).join(` `);e.w*l>55&&t.fillText(i,n+4,r+12)}let f=u+(this.game.player.pos.x-a)*l,p=d+(this.game.player.pos.z-s)*l;t.fillStyle=`#d4d6e7`,t.beginPath(),t.arc(f,p,4,0,6.3),t.fill(),t.strokeStyle=`rgba(212,214,231,.5)`,t.beginPath(),t.arc(f,p,9,0,6.3),t.stroke();let m=this.game.player.forward;t.strokeStyle=`#63bdb0`,t.beginPath(),t.moveTo(f,p),t.lineTo(f+m.x*14,p+m.z*14),t.stroke(),t.fillStyle=`rgba(135,146,171,.7)`,t.font=`10px Consolas, monospace`,t.fillText(`LEVEL ${this.game.player.pos.y>8?`3`:this.game.player.pos.y>2?`2`:this.game.player.pos.y<-2?`B1`:`1`}`,16,r-16)}showDocument(e,t=!1){let n=(t?Mu:ju)[e];n&&(this.openOverlay(`document`,{kicker:t?`PLAYBACK`:`EVIDENCE`,title:n.title,body:`<div class="doc-reader" style="max-height:56vh;overflow-y:auto"><span class="stamp">${t?`AUDIO`:`FIELD COPY`}</span><div class="doc-meta">${n.meta||n.kind}</div>${n.text}</div>
        <div class="mgmt-actions" style="margin-top:16px"><button class="btn" data-close>CLOSE</button><button class="btn ghost" data-openjournal>OPEN IN JOURNAL</button></div>`}),this.el.ovBody.querySelector(`[data-close]`).onclick=()=>this.closeOverlay(),this.el.ovBody.querySelector(`[data-openjournal]`).onclick=()=>{this.closeOverlay(!0),this.journalTab=t?`recordings`:`documents`,t?this.recSelected=e:this.docSelected=e,this.openJournal()})}showKeypad({title:e,desc:t,hint:n,onSubmit:r}){this.openOverlay(`keypad`,{kicker:`SECURE ENTRY`,title:e||`ENTER CODE`,body:`<div class="keypad" style="border:none;padding:0;width:100%">
        <p>${t||`Four digit code required.`}</p>
        <div class="keypad-display" id="kp-display">____</div>
        <div class="keypad-grid" id="kp-grid">
          ${[1,2,3,4,5,6,7,8,9].map(e=>`<button data-key="${e}">${e}</button>`).join(``)}
          <button data-key="C">C</button><button data-key="0">0</button><button data-key="E">↵</button>
        </div>
        ${n?`<p class="code-hint">${n}</p>`:``}
        <div class="keypad-actions"><button class="btn ghost" data-close>BACK</button></div>
      </div>`});let i=``,a=$(`kp-display`),o=()=>{a.textContent=(i+`____`).slice(0,4)};o(),$(`kp-grid`).onclick=e=>{let t=e.target.closest(`button`);if(!t)return;this.game.audio.keypad();let n=t.dataset.key;if(n===`C`)i=``,o();else if(n===`E`){let e=r(i);e?.ok?(this.game.audio.keypadOk(),this.closeOverlay(),e.after&&e.after()):(this.game.audio.keypadFail(),a.textContent=`DENIED`,a.style.color=`#bf5563`,setTimeout(()=>{i=``,a.style.color=``,o()},800))}else i.length<4&&(i+=n,o())},$(`kp-display`).parentElement.querySelector(`[data-close]`).onclick=()=>this.closeOverlay()}showDialogue({speaker:e,line:t,choices:n,kicker:r=`CONVERSATION`}){this._choices=n||[],this.openOverlay(`dialogue`,{kicker:r,title:e||``,body:`<div class="dialogue"><div class="line">${t}</div>${n?.length?`<div class="choices">${n.map((e,t)=>`<button data-choice="${t}">${e.text}</button>`).join(``)}</div>`:`<div class="choices"><button data-choice="close">Leave</button></div>`}</div>`})}_dialogueAction(e){if(e===`close`||e===void 0)return this.closeOverlay();let t=this._choices[Number(e)];if(!t)return this.closeOverlay();this.closeOverlay(!0),t.action?.()}showChapterCard({kicker:e,title:t,text:n,button:r=`CONTINUE`,onContinue:i}){this.chapterContinue=i,this.openOverlay(`chapter`,{kicker:e,title:t,body:`<div class="doc-reader" style="min-height:auto">${n}</div>
        <div class="mgmt-actions" style="margin-top:18px"><button class="btn" data-do="continue">${r}</button></div>`})}_chapterAction(e){e===`continue`&&(this.closeOverlay(!0),this.chapterContinue?.())}_buildCamOverlay(){let e=document.createElement(`div`);e.id=`cam-overlay`,e.className=`cam-monitor`,e.style.background=`transparent`,e.style.pointerEvents=`none`,e.innerHTML=`
      <div class="cam-osd">
        <div class="rec blink">● REC</div>
        <div class="cam-corner"><div id="cam-name">CAM 01</div><div id="cam-time">--:--:--</div></div>
        <div class="cam-bottom"><span id="cam-loc">MERIDIAN</span><span>SPD 0.0</span><span id="cam-sig">SIGNAL 084%</span></div>
      </div>
      <div class="cam-scanlines"></div>
      <div class="cam-bar" id="cam-bar" style="position:absolute;bottom:0;left:0;right:0;pointer-events:auto"></div>`,document.getElementById(`ui`).appendChild(e),this.camEl=e}openCameras(){let e=this.game.world?.cameras||[];if(!e.length){this.toast(`No feeds available.`,`warn`);return}this.camIndex=0,this.camEl.classList.add(`on`),document.getElementById(`game`).style.filter=`saturate(.55) contrast(1.15) brightness(.9)`;let t=document.getElementById(`cam-bar`);t.innerHTML=e.map((e,t)=>`<button data-cam="${t}">${e.name}</button>`).join(``)+`<button data-cam="exit" style="margin-left:auto;border-color:#7a1e2a;color:#bf5563">CLOSE FEED</button>`,t.onclick=e=>{let t=e.target.closest(`[data-cam]`);t&&(t.dataset.cam===`exit`?this.closeCameras():(this.camIndex=Number(t.dataset.cam),this.game.audio.static(.2),this.updateCamLabels()))},this.updateCamLabels(),this.game.startCameraMode()}updateCamLabels(){let e=(this.game.world?.cameras||[])[this.camIndex];e&&(document.getElementById(`cam-name`).textContent=e.name,document.getElementById(`cam-loc`).textContent=this.game.chapter===`hotel`?`MERIDIAN HOTEL`:`MERIDIAN GALLERIA`,document.getElementById(`cam-time`).textContent=new Date().toLocaleTimeString(`en-GB`),document.getElementById(`cam-sig`).textContent=`SIGNAL ${60+Math.round(Math.random()*35)}%`,this.camEl.querySelectorAll(`[data-cam]`).forEach(e=>e.classList.toggle(`active`,Number(e.dataset.cam)===this.camIndex)))}closeCameras(){this.camEl.classList.remove(`on`),document.getElementById(`game`).style.filter=``,this.game.endCameraMode()}showEnding({kicker:e,title:t,text:n,stats:r,continueLabel:i,onContinue:a}){$(`end-kicker`).textContent=e||`CASE CLOSED`,$(`end-title`).textContent=t,$(`end-text`).textContent=n,$(`end-stats`).innerHTML=(r||[]).map(([e,t])=>`<div>${e}<b>${t}</b></div>`).join(``);let o=$(`end-continue`);o.textContent=i||`CONTINUE`,o.classList.toggle(`hidden`,!a),this.endingContinue=a,this.el.ending.classList.remove(`hidden`),this.game.pauseForUI()}hideEnding(){this.el.ending.classList.add(`hidden`)}fadeOut(e,t=500){let n=document.getElementById(`fade-layer`);n||(n=document.createElement(`div`),n.id=`fade-layer`,n.style.cssText=`position:fixed;inset:0;background:#02040a;opacity:0;pointer-events:none;z-index:70;transition:opacity .5s ease`,document.body.appendChild(n)),n.style.transitionDuration=t+`ms`,n.style.opacity=`1`,setTimeout(()=>{e?.(),setTimeout(()=>{n.style.opacity=`0`},80)},t+30)}setHint(e){this.el.hint.textContent=e||``}setCrosshair(e){this.el.crosshair.style.display=e?``:`none`}},Iu=`afterhours.settings.v2`,Lu=class{constructor(){this.engine=new Nc(document.getElementById(`game`)),this.input=new Wc(this.engine.canvas),this.settings=this.loadSettings(),this.audio=new Gc(this.settings),this.state=new Yc(`story`),this.state.settings={...this.settings},this.management=new Au(this),this.ui=new Fu(this),this.world=null,this.player=null,this.entities=null,this.chapter=`hotel`,this.chapterInfo=null,this.paused=!0,this.inGame=!1,this.cameraMode=!1,this.gameOver=!1,this.focusEntry=null,this.last=performance.now(),this.uiTimer=0,this.objTimer=0,this.transitioning=!1,this.input.onAction=e=>this.action(e),this.input.onEscape=()=>this.onEscape(),this.input.onLockChange=e=>this.onLockChange(e),this.applySettingsToSystems(),this.bindWindow(),requestAnimationFrame(e=>this.frame(e)),this.boot()}boot(){setTimeout(()=>{this.ui.showBoot(!1),this.ui.showMenu(!0),this.ui.showHud(!1),this.ui.setHint(`CLICK TO LOOK · WASD MOVE · E INTERACT · TAB JOURNAL`)},850)}loadSettings(){let e={sensitivity:1,volume:.8,camMode:`first`,invertY:!1,quality:`high`};try{let t=localStorage.getItem(Iu);if(t)return{...e,...JSON.parse(t)}}catch{}return e}saveSettings(){try{localStorage.setItem(Iu,JSON.stringify(this.settings))}catch{}}applySettingsToSystems(){this.input.sensitivity=this.settings.sensitivity,this.input.invertY=this.settings.invertY,this.audio.setVolume(this.settings.volume),this.engine.setPixelRatio(this.settings.quality===`low`?1:Math.min(window.devicePixelRatio||1,2)),this.engine.renderer.shadowMap.enabled=this.settings.quality===`high`,this.player&&(this.player.torch.castShadow=this.settings.quality===`high`)}applySetting(e,t){this.settings[e]=t,this.state.settings[e]=t,this.saveSettings(),this.applySettingsToSystems(),e===`camMode`&&this.player&&this.player.setCameraMode(t),e===`volume`&&this.audio.setVolume(t)}resetSettings(){this.settings={sensitivity:1,volume:.8,camMode:`first`,invertY:!1,quality:`high`},this.state.settings={...this.settings},this.saveSettings(),this.applySettingsToSystems(),this.ui.toast(`Settings reset.`)}bindWindow(){window.addEventListener(`beforeunload`,()=>{this.inGame&&this.saveGame(0,!0)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.inGame&&!this.paused&&this.pause()})}startGame(e=`story`,t=!1){this.audio.ensure(),this.state.reset(e),this.state.settings={...this.settings},this.state.mode=e,this.state.flags.gameStarted=!0,this.gameOver=!1,this.transitioning=!1,this.inGame=!0,this.paused=!1,this.cameraMode=!1,this.ui.hideEnding(),this.ui.showMenu(!1),this.ui.showHud(!0),this.ui.closeOverlay(!0),this.ui.el.journal.classList.add(`hidden`),this.ui.camEl.classList.remove(`on`),document.getElementById(`game`).style.filter=``,this.chapter=e===`survival`?`mall`:`hotel`,this.state.chapter=this.chapter,this.state.phase=e===`story`?`shift`:`after`,e===`story`?this.state.hotel.clock=1084:e===`survival`&&(this.state.inventory.camera=!0,this.state.inventory.film=6,this.state.inventory.fuses=3,this.state.battery=70,this.survivalTime=300,this.state.flags.wardenAwake=!0,this.state.flags.mallBlackout=!0),this.buildChapter(this.chapter),this.setupObjectives(!0),this.ui.refreshHud(),this.ui.renderJournal(),this.audio.setScene(this.chapter),this.last=performance.now(),e===`story`?this.showHotelIntro():e===`survival`?this.startSurvivalBrief():this.showExploreBrief()}buildChapter(e,t={}){this.disposeChapter(),this.chapter=e,this.state.chapter=e,this.world=new al(this.engine,this.state,e),this.world.game=this,this.chapterInfo=e===`hotel`?hu(this.world,this.state):bu(this.world,this.state),this.world.cameras=this.chapterInfo.cameras||[],this.ui.setLocation(this.chapterInfo.title),this.entities=new Du(this),this.entities.chapter=e,this.entities.build(),this.player=new xu(this);let n=t.spawn||this.chapterInfo.spawn;this.player.setCameraMode(this.state.settings.camMode||`first`,!0),this.player.spawn(n.x,n.y,n.z,n.yaw??Math.PI),this.player.torchOn=!!this.state.inventory.torch,this.player.torch.castShadow=this.settings.quality===`high`,this.management=new Au(this),this.applyWorldState(),this.applyLights(),this.audio.setScene(e),this.refreshHud()}disposeChapter(){this.world?.dispose(),this.player?.dispose(),this.player&&this.engine.scene.remove(this.player.body),this.entities?.clear(),this.world=null,this.player=null,this.entities=null}applyWorldState(){let e=this.state,t=this.world;if(t){if(e.mode!==`story`){for(let e of t.doors){if(e.id===`front`||e.id===`mallEntrance`)continue;e.locked=!1;let n=t.interactables.find(t=>t.id===`door:`+e.id);n&&(n.enabled=!0)}if(t.getDoor(`secretDoor`)){let e=t.interactables.find(e=>e.id===`door:secretDoor`);e&&(e.enabled=!0)}if(t.getDoor(`hiddenUnitDoor`)){let e=t.interactables.find(e=>e.id===`door:hiddenUnitDoor`);e&&(e.enabled=!0)}}if(e.flags.secretPassage){let e=t.getDoor(`secretDoor`);if(e){e.locked=!1,t.setDoorOpen(`secretDoor`,!0,!0);let n=t.interactables.find(e=>e.id===`door:secretDoor`);n&&(n.enabled=!0)}}if(e.flags.room214Open){let e=t.getDoor(`room214`);e&&(e.locked=!1,t.setDoorOpen(`room214`,!0,!0))}if(e.flags.floor3Open){let e=t.getDoor(`floor3Door`);e&&(e.locked=!1)}if(e.flags.w3Open){let e=t.getDoor(`shopW3`);e&&(e.locked=!1)}if(e.flags.foundHidden){let e=t.getDoor(`hiddenUnitDoor`);if(e){e.locked=!1,t.setDoorOpen(`hiddenUnitDoor`,!0,!0);let n=t.interactables.find(e=>e.id===`door:hiddenUnitDoor`);n&&(n.enabled=!0)}}e.flags.safe205Open&&(t.setInteractEnabled(`pickMasterKey`,!0),t.setInteractEnabled(`safe205`,!1));for(let n of e.taken||[])t.removeInteract(n);for(let n of[...t.interactables])n.kind===`document`&&e.documents.includes(n.data.docId)&&t.removeInteract(n.id)}}applyLights(){if(!this.world)return;let e=this.state,t=!1;if(this.chapter===`hotel`)t=e.phase===`after`&&!e.flags.powerRestored&&e.mode===`story`;else{let n=e.mall.circuits.filter(e=>e.on).length;t=(e.flags.mallBlackout||e.phase===`after`)&&n<3&&e.mode===`story`}this.world.lamps.forEach((e,n)=>this.world.setLampOn(n,!t||n%4==0))}startSurvivalBrief(){this.ui.showChapterCard({kicker:`SURVIVAL CHALLENGE`,title:`THE GALLERIA`,text:`The doors have locked behind you. The building has heard you arrive.

Survive until 02:11. Bank evidence where you can. The Warden walks the parking deck; the Chorus rearranges the shops; the Tenant waits in the mirrors. Running is loud. The dark is not safe — it is only quiet.

The clock is already running.`,button:`ENTER THE GALLERIA`,onContinue:()=>{this.paused=!1,this.input.requestLock(),this.last=performance.now()}})}showExploreBrief(){this.ui.showChapterCard({kicker:Kc[this.state.mode].name,title:this.chapterInfo.title,text:this.state.mode===`relaxed`?`The property is closed and no one is hunting you. Walk every floor, read every file, and take your time. The entities are still here, but they will not close the distance. Use the pause menu to travel between the hotel and the mall.`:`Both properties are unlocked. The entities exist, but they will not corner you. Use the pause menu to travel between the hotel and the mall. Every door that is not chained from the outside will open.`,button:`BEGIN`,onContinue:()=>{this.paused=!1,this.input.requestLock(),this.last=performance.now()}})}showHotelIntro(){this.ui.showChapterCard({kicker:`CASE 07-13 · THE MERIDIAN`,title:`18:04 — EVENING SHIFT`,text:`The Meridian Hotel has four rooms occupied and three arrivals pending.

The lift relay is failing. The boiler is running hot. The night ledger is waiting at reception, and the duty manager before you left no forwarding address.

Work the shift. Check in the guests. Prepare the suite. Then find out what stays in the building after the guests have gone.

WASD move · Mouse look · E interact · F torch · Tab journal · Esc pause`,button:`CLOCK IN`,onContinue:()=>{this.paused=!1,this.input.requestLock(),this.last=performance.now()}})}onLockChange(e){e||!this.inGame||this.paused||this.isUIOpen()||this.cameraMode||this.pause()}isUIOpen(){return!!this.ui.overlayMode||!this.ui.el.journal.classList.contains(`hidden`)||!this.ui.el.ending.classList.contains(`hidden`)||this.ui.camEl.classList.contains(`on`)}onEscape(){this.inGame&&(this.cameraMode?this.ui.closeCameras():this.ui.el.ending.classList.contains(`hidden`)&&(this.ui.el.journal.classList.contains(`hidden`)?this.ui.overlayMode?this.ui.closeOverlay():this.paused?this.resume():this.pause():this.ui.closeJournal()))}pause(){this.inGame&&!this.paused&&(this.paused=!0,this.input.releaseLock(),this.ui.showPause())}pauseForUI(){this.paused=!0,this.input.releaseLock()}resumeFromUI(){this.isUIOpen()||(this.paused=!1,this.last=performance.now(),this.input.isTouch||this.input.requestLock())}resume(){this.paused=!1,this.last=performance.now(),this.input.isTouch||this.input.requestLock()}action(e){if(this.inGame){if(e===`inventory`||e===`journal`){if(!this.ui.el.journal.classList.contains(`hidden`)){this.ui.closeJournal();return}if(this.ui.overlayMode||!this.ui.el.ending.classList.contains(`hidden`))return;this.ui.openJournal()}else if(e===`pause`)this.onEscape();else if(!(this.ui.overlayMode||this.isUIOpen())&&!(this.paused||this.gameOver)){if(this.cameraMode)e===`interact`&&this.ui.closeCameras();else if(e===`interact`){if(this.player.hiding){this.player.leaveHide(),this.ui.setPrompt(null);return}this.focusEntry&&this.handleInteraction(this.focusEntry)}else e===`flashlight`?this.player.toggleTorch():e===`camera`?this.takePhoto():e===`camMode`?this.player.toggleCameraMode():e===`jump`?this.input.pressed.add(`Space`):e===`secondary`&&this.player.toggleCameraMode()}}}frame(e){requestAnimationFrame(e=>this.frame(e));let t=Pc((e-this.last)/1e3,0,.05);this.last=e,this.inGame&&!this.paused&&(this.cameraMode?this.updateCameras(t):this.update(t)),this.inGame&&!this.cameraMode&&!this.paused&&(this.uiTimer-=t,this.uiTimer<=0&&(this.uiTimer=.18,this.refreshHud())),this.cameraMode&&this.positionFeedCamera(),this.engine.render(),this.input.endFrame()}update(e){if(!this.player||!this.world)return;let t=this.state;if(t.playTime+=e,this.player.update(e),this.world.update(e,this.player.pos),this.entities?.update(e),this.management.update(e),this.audio.update(e),this.player.hiding)this.ui.setPrompt({label:`Leave hiding`,kind:`hide`}),this.focusEntry=null;else{let e=this.player.pos.clone().setY(this.player.pos.y+this.player.eyeHeight),t=this.player.lookDir,n=this.world.findFocus(e,t);this.focusEntry=n,this.ui.setPrompt(n)}this.objTimer-=e,this.objTimer<=0&&(this.objTimer=.6,this.syncObjectives()),this.chapter===`mall`&&!t.flags.foundHidden&&this.player.pos.x<-58.4&&this.player.pos.z>18&&this.player.pos.z<32&&(t.flags.foundHidden=!0,this.toast(`You have entered a room that is not on the plan.`,`evidence`),this.audio.stinger(),this.state.addDread(14)),t.mode===`survival`&&t.phase===`after`&&(this.survivalTime=Math.max(0,(this.survivalTime??300)-e),this.survivalTime<=0&&!this.gameOver&&this.endGame(`survivor`),this.survivalTime!==void 0&&(this.hudStatus=t.phase===`after`?`02:11 IN ${this.survivalRemaining()}`:``)),this.chapter===`hotel`&&t.phase===`shift`&&(this.hudStatus=`EVENING SERVICE`),t.phase===`after`&&(this.hudStatus=this.hudStatus||`AFTER HOURS`),this.player.grounded&&(t.stamina=Math.min(100,t.stamina+e*2)),this.state.dread=Pc(this.state.dread,0,100),this.ui.setDreadVisual(this.state.dread)}updateCameras(e){this.world?.update(e,this.player.pos),this.entities?.update(e),this.audio.update(e),Math.random()<e*.6&&this.ui.updateCamLabels(),this.hudStatus=`REVIEWING SECURITY FEED`}positionFeedCamera(){let e=this.world?.cameras||[],t=e[this.ui.camIndex]||e[0];if(!t)return;let n=performance.now()*5e-4;this.engine.camera.position.set(t.pos[0]+Math.sin(n)*.02,t.pos[1]+Math.cos(n*1.3)*.015,t.pos[2]),this.engine.camera.lookAt(t.look[0],t.look[1],t.look[2]),this.engine.camera.fov=58,this.engine.camera.updateProjectionMatrix()}refreshHud(){this.ui.refreshHud()}toast(e,t){this.ui.toast(e,t)}setDreadVisual(e){this.ui.setDreadVisual(e)}flashDamage(e){this.ui.flashDamage(e)}setHiding(e){this.ui.setHiding(e)}threatLevel(){return Pc(this.entities?.threat||0,0,1)}onEntityThreat(){}statsDamage(e){this.state.stats.damage+=e}statsEncounter(){this.state.stats.encounters++}registerStoreInspection(e){let t=`store_`+e.replace(/\s+/g,`_`);if(this.state.flags[t])return;this.state.flags[t]=!0,this.state.flags.inspectedStores=(this.state.flags.inspectedStores||0)+1;let n=this.state.mall.stores.find(t=>t.name===e||e.includes(t.name));n&&(n.inspected=!0),this.audio.success(),this.toast(`${e} inspected.`,`evidence`),this.syncObjectives(),this.refreshHud()}onManagementEvent(e,t){e===`checkin`?(this.state.flags.checkedInAll=this.state.hotel.arrivals.length===0,this.audio.success(),this.toast(`${t.name} checked into ${t.room}.`,``)):e===`clean`&&t.room===`206`?this.toast(`Suite 206 is prepared.`,`evidence`):e===`repair`?(t.id===`elevator`&&this.toast(`The lift relay is live. The lift will reach the second floor.`,`evidence`),t.id===`boiler`&&this.toast(`Boiler pressure stabilised remotely.`,`evidence`)):e===`circuit`?(this.updateCircuitFlags(),this.applyLights()):e===`arm`&&this.toast(`Security grid armed. The office will hold.`,`evidence`),this.syncObjectives(),this.refreshHud()}onFootstep(e,t,n=!1){n||this.entities?.onNoise(e,t)}setPrompt(e){this.ui.setPrompt(e)}onFall(){if(!this.player||!this.chapterInfo)return;let e=this.chapterInfo.spawn;this.player.spawn(e.x,e.y,e.z,e.yaw),this.player.damage(12,`fall`),this.toast(`You wake on the ground floor. You do not remember the fall.`,`warn`)}onDeath(e){this.gameOver||(this.gameOver=!0,this.paused=!0,this.input.releaseLock(),this.audio.stinger(),this.state.ending=`dead`,this.ui.closeOverlay(!0),this.ui.showEnding({kicker:`SHIFT ENDED`,title:`THE QUEUE`,text:`The corridor takes your name and files it with the others. There is no body to recover. There is a new line in the ledger, in your handwriting, dated 02:11.\n\nCause: ${e||`the building`}.\n\nThe Meridian always has a night shift. It does not always have a night manager.`,stats:this.endingStats(),continueLabel:null}))}useMedkit(){this.state.inventory.medkit<=0?this.toast(`No first aid kits.`,`warn`):this.state.health>=100?this.toast(`You are not injured.`):(this.state.inventory.medkit--,this.player.heal(45),this.audio.pickup(),this.toast(`Field dressing applied. +45 health.`,`evidence`),this.refreshHud())}useBattery(){this.state.inventory.battery<=0?this.toast(`No spare batteries.`,`warn`):this.state.battery>=100?this.toast(`The torch is already charged.`):(this.state.inventory.battery--,this.state.battery=100,this.audio.pickup(),this.toast(`Torch battery replaced.`,`evidence`),this.refreshHud())}handleInteraction(e){let t=this.state,n=this.world;if(e){if(this.audio.click(),e.kind===`door`){let r=n.getDoor(e.data.doorId);if(!r)return;if(r.id===`loopDoor`){this.loopDoor(r);return}if(r.id===`front`||r.id===`mallEntrance`){this.audio.locked(),this.toast(r.id===`front`?`Chained from the outside. The hotel is not letting anyone out before 02:11.`:`The entrance is boarded from the street. No way out that way.`,`warn`);return}if(r.locked){if(r.key&&(t.inventory[r.key]===!0||t.inventory[r.key]>0)){r.locked=!1,this.toast(`Unlocked.`,`evidence`),r.id===`room214`&&(t.flags.room214Open=!0,this.audio.stinger(),this.ui.subtitle(``,`Room 214 was always here. It simply had no door until now.`,`whisper`)),r.id===`floor3Door`&&(t.flags.floor3Open=!0),r.id===`serviceRoom`&&(t.flags.staffKey=!0),this.audio.keypadOk(),n.setDoorOpen(r.id,!0),this.syncObjectives();return}if(r.code){this.showKeypadForDoor(r);return}this.audio.locked(),this.toast(`Locked. ${r.key?`You need a key.`:`It will not open.`}`,`warn`);return}n.setDoorOpen(r.id,!r.open),r.id===`room214`&&r.open&&(t.flags.room214Open=!0,this.ui.subtitle(``,`The room is smaller than the corridor. It is also larger. Both are true.`,`whisper`))}else if(e.kind===`document`){let r=e.data.docId;t.addDoc(r)?(this.audio.paper(),this.toast(`Evidence recovered: `+(ju[r]?.title||r),`evidence`),t.stats.notes++,r===`ledger`&&(t.flags.ledgerRead=!0),r===`mallSecurityLog`&&(t.flags.securityLogRead=!0),(t.taken=t.taken||[]).push(e.id),n.removeInteract(e.id)):this.audio.paper(),this.ui.showDocument(r),this.syncObjectives(),this.refreshHud()}else if(e.kind===`pickup`)this.applyPickup(e);else if(e.kind===`hide`){let t=e.pos.clone().set(e.pos.x,this.player.pos.y,e.pos.z);this.player.hideAt(t,e.id),this.audio._noise(.3,`lowpass`,280,.04)}else if(e.kind===`terminal`)e.data.system===`security`?this.openCameraMonitor():this.ui.openManagement(`overview`);else if(e.kind===`elevator`)this.openElevatorMenu(e.data.floor);else if(e.kind===`keypad`)this.ui.showKeypad({title:e.label,desc:`Input the four digit code.`,hint:e.data.hint,onSubmit:t=>this.submitCode(e.data,t)});else if(e.kind===`breaker`)this.handleBreaker(e);else if(e.kind===`valve`){if(t.flags.boilerFixed){this.toast(`Pressure is stable. The valve will not move further.`);return}if(t.inventory.fuses<2){this.toast(`The purge needs two ceramic fuses. You have `+t.inventory.fuses+`.`,`warn`),this.audio.keypadFail();return}t.inventory.fuses-=2,t.flags.boilerFixed=!0,this.audio._noise(1.4,`lowpass`,300,.09),this.audio.success(),this.player.shake=.7,this.toast(`The boiler purges. The pressure gauge settles — on 02:11.`,`evidence`),this.ui.subtitle(``,`Somewhere below, water begins to move.`,`whisper`),this.syncObjectives(),this.refreshHud()}else e.kind===`glyph`?this.handleGlyph(e):e.kind===`mirror`?this.entities?.tenant?.active?(this.player.damage(6,`mirror`),this.state.addDread(10),this.ui.subtitle(``,`Your reflection turns its head before you do.`,`whisper`),this.audio.stinger()):(this.ui.subtitle(``,`Your reflection is a half-second late. You have never noticed that before.`,`whisper`),this.state.addDread(4),this.takePhotoIfFocused(e)):e.kind===`npc`?this.talkToVoss():e.kind===`finale`?e.data.choice===`mall-truth`?this.mallFinale():this.hotelFinale(e.data.choice):e.kind===`inspect`?this.handleInspect(e):e.kind===`photo`&&this.takePhotoIfFocused(e)}}applyPickup(e){let t=this.state,{item:n,qty:r=1}=e.data,i=``;if(n===`camera`)t.inventory.camera=!0,i=`Instant camera found. Press C to photograph evidence.`;else if(n===`film`)t.inventory.film+=r,i=`Film packs +${r}.`;else if(n===`battery`)t.inventory.battery+=r,i=`Spare torch battery added to kit.`;else if(n===`fuse`)t.inventory.fuses+=r,i=`Ceramic fuse added to kit.`;else if(n===`medkit`)t.inventory.medkit+=r,i=`First aid kit added to kit.`;else if(n===`staffKey`)t.inventory.staffKey=!0,i=`Staff pass key. Housekeeping and the service areas will open.`;else if(n===`masterKey`)t.inventory.masterKey=!0,i=`Master key. Every room on the second floor, including the one without a record.`;else if(n===`floor3Key`)t.inventory.floor3Key=!0,i=`A brass key stamped 3. It is warm.`;else if(n===`tape`){let n=this.chapter===`mall`?`tapeCinema`:e.id.includes(`202`)?`tape202`:e.id.includes(`Restaurant`)?`tapeRestaurant`:`tapeStaff`;i=t.addRecording(n)?`Recording recovered: `+Mu[n].title:`You already have this recording.`,t.stats.notes++}else t.inventory[n]=(t.inventory[n]||0)+r,i=`${n} acquired.`;t.taken=t.taken||[],t.taken.push(e.id),this.world.removeInteract(e.id),e.mesh&&(e.mesh.visible=!1),this.audio.pickup(),this.toast(i,`evidence`),this.refreshHud(),this.ui.renderJournal?.()}takePhotoIfFocused(e){this.state.inventory.camera?this.state.inventory.film<=0?this.toast(`No film left.`,`warn`):this.takePhoto(e):this.toast(`You have no camera. The evidence kit is in the hotel storage room.`,`warn`)}takePhoto(e=null){let t=this.state;if(!t.inventory.camera){this.toast(`You need the instant camera. Look for it in hotel storage.`,`warn`);return}if(t.inventory.film<=0){this.toast(`The camera is out of film.`,`warn`);return}t.inventory.film--,t.stats.photos++;let n=e||this.focusEntry,r=n?.data?.subject||n?.label||`${this.chapterInfo?.title||`Property`} — ${Hc(this.chapter===`hotel`?t.hotel.clock:t.mall.clock)}`,i=this.capture();i?(t.photos.push({dataUrl:i,label:r,time:Hc(this.chapter===`hotel`?t.hotel.clock:t.mall.clock)}),t.photos.length>12&&t.photos.shift(),this.audio.shutter(),this.ui.flashCamera(),this.ui.toast(`Photograph developed and filed: `+r,`evidence`),this.entities?.photograph()&&(this.state.flags.tookPhoto=!0),this.refreshHud(),this.syncObjectives()):this.toast(`The photograph did not develop.`,`warn`)}capture(){try{this.engine.render();let e=this.engine.renderer.domElement,t=document.createElement(`canvas`),n=Math.round(640*e.height/e.width);return t.width=640,t.height=n,t.getContext(`2d`).drawImage(e,0,0,640,n),t.toDataURL(`image/jpeg`,.4)}catch(e){return console.warn(e),null}}openPhoto(e){let t=this.state.photos[e];t&&this.ui.openOverlay(`photo`,{kicker:`EVIDENCE PHOTOGRAPH`,title:t.label,body:`<img src="${t.dataUrl}" style="width:100%;display:block;border:1px solid rgba(164,139,208,.2)" alt="Evidence photograph"><p class="panel-note" style="margin-top:12px">${t.time} · FILM ARCHIVE</p>`})}handleBreaker(e){let t=this.state;if(e.data.system===`hotel`){if(t.flags.powerRestored){this.toast(`The board is already bridged.`);return}if(t.inventory.fuses<1){this.toast(`The board is dead. You need a ceramic fuse.`,`warn`),this.audio.keypadFail();return}t.inventory.fuses--,t.flags.powerRestored=!0,this.applyLights(),this.audio.elevator(),this.audio.success(),this.toast(`The board closes. Lights return along the corridor — not all of them.`,`evidence`),this.ui.subtitle(``,`The lift answers.`,`whisper`),this.syncObjectives(),this.refreshHud();return}let n={arcadePower:`cinema`,cinemaPower:`cinema`,mainPower:`security`,parkingPower:`parking`}[e.data.flag],r=t.mall.circuits.find(e=>e.id===n);r?.on?this.toast(`This circuit is already live.`):t.inventory.fuses<1?(this.toast(`No fuse. The board stays dark.`,`warn`),this.audio.keypadFail()):(t.inventory.fuses--,r&&(r.on=!0),this.updateCircuitFlags(),this.applyLights(),this.audio.success(),this.toast(`Circuit bridged at the board.`,`evidence`),this.syncObjectives(),this.refreshHud())}updateCircuitFlags(){let e=this.state,t=e.mall.circuits.filter(e=>e.on).length;e.flags.circuitsRestored=t,t>=e.mall.circuits.length&&(e.flags.chorusCalm=!0),t>=3&&(e.flags.mallBlackout=!1)}handleGlyph(e){let t=this.state;if(t.flags.secretPassage){this.toast(`The plate is cold now. The passage is open.`);return}let n=`glyph_`+e.data.index;if(t.flags[n])this.toast(`This plate is already lit.`);else{if(t.flags[n]=!0,t.flags.mirrorAligned=(t.flags.mirrorAligned||0)+1,this.audio._tone(120+e.data.index*60,.6,`sine`,.05,0,260),this.state.addDread(3),t.flags.mirrorAligned>=3){t.flags.secretPassage=!0;let e=this.world.getDoor(`secretDoor`);if(e){e.locked=!1,this.world.setDoorOpen(`secretDoor`,!0);let t=this.world.interactables.find(e=>e.id===`door:secretDoor`);t&&(t.enabled=!0)}this.audio.success(),this.audio.stinger(),this.player.shake=.9,this.toast(`Three plates lit. A seam in the wall gives way.`,`evidence`),this.ui.subtitle(``,`The ward has been waiting for someone to knock.`,`whisper`)}else this.toast(`Carved plate lit (${t.flags.mirrorAligned}/3).`,``);this.syncObjectives()}}loopDoor(e){if(!this.player.torchOn)e.locked=!1,this.world.setDoorOpen(`loopDoor`,!0),this.audio.success(),this.toast(`In the dark, the door has a handle after all.`,`evidence`),this.state.flags.foundHidden=!0,this.ui.subtitle(``,`The corridor lets you through. It was never a corridor.`,`whisper`),this.syncObjectives();else{let e=this.player;this.ui.fadeOut(()=>{e.pos.set(-56.5,e.pos.y,25)},320),this.audio.whisper(.5),this.state.addDread(12),this.ui.subtitle(``,`You are back where you started. The door is still locked.`,`whisper`),this.toast(`The corridor refuses to end while you are looking at it.`,`warn`)}}showKeypadForDoor(e){this.ui.showKeypad({title:e.label,desc:`A four digit code is required.`,hint:e.id===`shopW3`?`The security log references an override.`:``,onSubmit:t=>e.code&&t===e.code?(e.locked=!1,this.world.setDoorOpen(e.id,!0),this.state.flags.w3Open=!0,this.toast(`Override accepted. The unit opens.`,`evidence`),{ok:!0}):{ok:!1}})}submitCode(e,t){if(t!==e.code)return{ok:!1};let n=this.state;if(e.flag&&(n.flags[e.flag]=!0),e.flag===`safe205Open`&&(this.world.setInteractEnabled(`pickMasterKey`,!0),this.world.setInteractEnabled(`safe205`,!1),this.toast(`The safe opens. A master key and a guest card are inside.`,`evidence`),this.audio.success()),e.flag===`w3Open`){let e=this.world.getDoor(`shopW3`);e&&(e.locked=!1,this.world.setDoorOpen(`shopW3`,!0)),this.audio.success(),this.toast(`Unit W3 override accepted.`,`evidence`)}if(e.openDoor){let t=this.world.getDoor(e.openDoor);t&&(t.locked=!1,this.world.setDoorOpen(t.id,!0))}return this.syncObjectives(),this.refreshHud(),{ok:!0}}handleInspect(e){let t=e.data.event;if(t===`inspectStore`)this.registerStoreInspection(e.data.store),this.state.addDread(2);else if(t===`openHiddenUnit`){let e=this.world.getDoor(`hiddenUnitDoor`);if(e){e.locked=!1,this.world.setDoorOpen(`hiddenUnitDoor`,!0);let t=this.world.interactables.find(e=>e.id===`door:hiddenUnitDoor`);t&&(t.enabled=!0)}this.audio.doorSlam(),this.audio.stinger(),this.toast(`The back wall swings inward. Behind it: carpet, wallpaper, and a corridor that should not fit.`,`evidence`),this.state.addDread(10)}else t===`whisper214`?(this.state.flags.heardWhisper=!0,this.state.addDread(10),this.audio.whisper(.2),this.ui.subtitle(``,`A voice behind the wall, counting doors. It has reached four hundred and twelve. It does not stop.`,`whisper`)):t===`chorusFountain`?(this.audio.whisper(-.3),this.ui.subtitle(``,`The fountain is dry. Under the rim, something is dripping in time with your pulse.`,`whisper`),this.state.addDread(5)):t===`chorusSpeakers`?(this.audio.static(1.1),this.ui.subtitle(`A VOICE IN THE CEILING`,`Attention, shoppers. The Galleria is now closed. The Galleria has always been closed. Please continue shopping.`,`whisper`),this.state.addDread(7)):t===`chorusLoop`?(this.audio.whisper(.6),this.ui.subtitle(``,`The wallpaper is warm. Behind it, a corridor is being walked up and down, up and down.`,`whisper`),this.state.addDread(6)):t===`wardenNoise`?(this.audio.distantThud(),this.ui.subtitle(``,`Something heavy turns over in the dark, far below the last car.`,`whisper`),this.state.addDread(6)):(this.ui.subtitle(``,e.label+`. It does not explain itself.`,`whisper`),this.state.addDread(2))}talkToVoss(){let e=this.state;e.flags.metGuest=!0;let t=e.flags.vossAsked?`"You are still here," Mrs Voss says. "Then it has not signed you yet. Sit with me. The clock is wrong, but it is patient."`:`"You are the duty manager." She does not turn around. "I booked this room in 1998. The hotel has been very kind. It has not let me leave."`;this.ui.showDialogue({speaker:`MRS VOSS`,line:t,kicker:`ROOM 203`,choices:[{text:`Ask about the eighth door in the corridor.`,action:()=>{e.flags.vossAsked=!0,this.audio.whisper(.1),this.ui.showDialogue({speaker:`MRS VOSS`,line:`"There are seven doors on the plan. There are eight in the corridor. The eighth is not a room. It is a promise. If you open it, do not sign anything it offers you. It will offer you a pen first. It is always the pen."`,choices:[{text:`Tell her to leave the hotel tonight.`,action:()=>{e.flags.guestRescued=!0,this.toast(`Mrs Voss will leave before 02:11. One name removed from the queue.`,`evidence`),this.audio.success(),this.syncObjectives()}},{text:`Ask what is behind the pen.`},{text:`Leave.`}]})}},{text:`Ask whether she has seen the Concierge.`,action:()=>{this.ui.showDialogue({speaker:`MRS VOSS`,line:`"Every night at 02:11. He carries a suitcase that is always empty. He says he is sorry. I believe him. That is the worst part."`,choices:[{text:`Leave.`}]})}},{text:`Leave her in peace.`}]})}hotelFinale(e){let t={seal:[`Seal the ledger`,`You will sign the last page and close the book. The Meridian will keep its guests. You will keep nothing — not even the shift.`],expose:[`Call the press`,`You will take the ledger, the ward file, and the photographs to the street. The hotel will close. The queue will need a new address.`],leave:[`Step through the mirror`,`You will walk into the reflection and out of the guest list. The building will let you go. It will not let you come back.`]},[n,r]=t[e]||t.seal;this.ui.showDialogue({speaker:`THE CONCIERGE`,line:`He sets down the suitcase. "Every shift ends with a decision. ${r} Choose with your eyes open. I did not."`,kicker:`THE THIRD FLOOR · 02:11`,choices:[{text:n,action:()=>{this.state.choice={...this.state.choice||{},hotel:e},this.state.flags.hotelChoice=e,this.audio.success(),this.toast(`Decision recorded: `+n,`evidence`),this.state.mode===`story`&&(this.syncObjectives(),setTimeout(()=>this.hotelChapterEnd(e),500))}},{text:`Not yet. I need more time.`}]})}hotelChapterEnd(e){this.ui.showChapterCard({kicker:`CHAPTER ONE COMPLETE`,title:`THE MERIDIAN`,text:{seal:`You sign the last page. The ink is warm. The corridor shortens by one door, and the Meridian settles into itself like a building going to sleep.

Somewhere across the road, the lights of the Galleria come on.`,expose:`You take the ledger under your coat and walk out through a fire exit that was not there on the way in. The street is empty. The Galleria across the road is lit, and its doors are open.

Your telephone rings. The number is the Meridian's.`,leave:`You step into the mirror. There is no impact, no cold — only the sensation of being removed from a list. Behind you, the Concierge picks up your name card and files it under STAFF.

You come out in a shopping centre, eleven years closed, with the lights on.`}[e]+`

Your shift at the Galleria begins at 09:20.`,button:`CROSS THE ROAD`,onContinue:()=>this.travelChapter(`mall`)}),this.audio.setScene(`hotel`)}mallFinale(){let e=this.state;this.ui.showDialogue({speaker:`THE LEDGER`,line:`The last page is a contract. The ink is fresh. Every missing guest has signed it, and there is a space at the bottom with your name already written in it.

You can seal it. You can take it to the street. Or you can sign, and become the thing that keeps the property occupied.`,kicker:`UNIT W3 · 02:11`,choices:[{text:`Seal the ledger and let the building sleep.`,action:()=>{e.choice={...e.choice||{},mall:`seal`},e.flags.mallChoice=`seal`,this.endGame(`computed`)}},{text:`Take the file. Expose both properties.`,action:()=>{e.choice={...e.choice||{},mall:`expose`},e.flags.mallChoice=`expose`,this.endGame(`computed`)}},{text:`Sign the last page. Stay on shift.`,action:()=>{e.choice={...e.choice||{},mall:`leave`},e.flags.mallChoice=`leave`,this.endGame(`computed`)}},{text:`Step back. Not yet.`}]})}computeEnding(){let e=this.state.choice?.hotel,t=this.state.choice?.mall;return e===`leave`&&t===`leave`?`through-glass`:e===`expose`||t===`expose`?`record`:e===`seal`&&t===`seal`?`long-night`:`night-shift`}endGame(e){if(this.gameOver)return;e===`computed`&&(e=this.computeEnding()),this.gameOver=!0,this.state.ending=e,this.paused=!0,this.cameraMode=!1,this.input.releaseLock(),this.ui.closeOverlay(!0),this.ui.el.journal.classList.add(`hidden`),this.ui.camEl.classList.remove(`on`),document.getElementById(`game`).style.filter=``,this.audio.setDread(0),this.audio.stinger();let t={"long-night":{kicker:`ENDING 1 OF 4`,title:`THE LONG NIGHT`,text:`You seal both ledgers. The Meridian sleeps. The Galleria sleeps. The queue stays exactly where it is, filed neatly, waiting for a night manager who will never arrive.

You walk out at 02:11. The street is empty. Your name is not in either ledger.

It is also not on any payroll. You go home. You do not dream. In the morning, you cannot remember which property you worked in, only that the corridor had eight doors and you counted them twice.`},record:{kicker:`ENDING 2 OF 4`,title:`THE RECORD`,text:`By noon, the photographs are on the front page: the ward ledger, the clock wall, the project file stamped 02:11. Meridian Group issues a single statement denying the existence of Property 07.

By evening, both buildings are sealed. The queue is not.

You keep the negatives. For a while, the knocking stops. Then it starts again, from inside a filing cabinet, at 02:11. You have exposed the building. You have not emptied it. Somewhere, a new property is being drawn up with your name on the deeds.`},"through-glass":{kicker:`ENDING 3 OF 4`,title:`THROUGH THE GLASS`,text:`You step into the mirror in the Meridian and out of the reflection in Unit W3. The Galleria is warm. The lights are on. The food hall is open, and there is a queue at every counter.

You are not on it. You are behind it.

At 02:11 a new duty manager walks in, holding a ledger and a torch, and asks whether the property is closed. You tell them it is always open. You offer them a pen. It is always the pen.`},"night-shift":{kicker:`ENDING 4 OF 4`,title:`THE NIGHT SHIFT`,text:`You seal one ledger and expose the other. The Meridian closes; the Galleria stays open, held by the paperwork you did not sign. The queue splits between them — some filed, some free, all still waiting.

Meridian Group promotes you. The letter arrives at 02:11. It does not give a property. It gives a corridor.

You take the job. The pay is good. The shift never ends.`},survivor:{kicker:`SURVIVAL CHALLENGE`,title:`STILL ON SHIFT`,text:`02:11 comes and goes, and you are still breathing, still holding evidence, still not on the ledger.

The Warden loses your sound in the dark. The Chorus tidies the shops around the space where you were standing. The Tenant finds an empty mirror.

You have survived one night at the Galleria. The building has survived every night. It can wait.`},dead:{kicker:`SHIFT ENDED`,title:`THE QUEUE`,text:`The corridor takes your name and files it with the others. There is no body to recover. There is a new line in the ledger, in your handwriting, dated 02:11.`}},n=t[e]||t[`night-shift`];this.ui.showEnding({kicker:n.kicker,title:n.title,text:n.text,stats:this.endingStats(),continueLabel:null})}endingStats(){let e=this.state;return[[`EVIDENCE`,e.documents.length+e.recordings.length+e.photos.length],[`DEDUCTIONS`,e.deductions.length],[`ENCOUNTERS`,e.stats.encounters],[`SHIFT TIME`,`${Math.floor(e.playTime/60)}m ${Math.floor(e.playTime%60)}s`]]}syncObjectives(){if(!this.inGame||this.chapterInfo===null)return;let e=this.state,t=e.flags,n=[];e.mode===`story`?this.chapter===`hotel`?n.push({id:`h-in`,text:`Check in the three pending arrivals at reception`,phase:`shift`,done:()=>t.checkedInAll},{id:`h-lift`,text:`Repair the lift relay from the reception terminal`,phase:`shift`,done:()=>t.elevatorFixed},{id:`h-206`,text:`Service and prepare Suite 206 for the estate`,phase:`shift`,done:()=>t.room206Prepared},{id:`h-ledger`,text:`Read the guest ledger at reception`,phase:`both`,done:()=>e.documents.includes(`ledger`)},{id:`h-boiler`,text:`Purge the boiler in the basement — two fuses`,phase:`shift`,done:()=>t.boilerFixed},{id:`h-power`,text:`Restore power at the maintenance breaker`,phase:`after`,done:()=>t.powerRestored},{id:`h-214`,text:`Open Room 214 with a master key from the suite safe`,phase:`after`,done:()=>t.room214Open},{id:`h-secret`,text:`Find the ward: light three carved plates in the boiler room`,phase:`after`,done:()=>t.secretPassage},{id:`h-third`,text:`Take the brass key to the third floor`,phase:`after`,done:()=>t.floor3Open},{id:`h-final`,text:`Decide what happens to the Meridian`,phase:`after`,done:()=>!!t.hotelChoice}):n.push({id:`m-insp`,text:`Inspect three Galleria stores`,phase:`shift`,done:()=>(t.inspectedStores||0)>=3},{id:`m-cine`,text:`Restore the cinema circuit`,phase:`shift`,done:()=>e.mall.circuits.find(e=>e.id===`cinema`)?.on},{id:`m-park`,text:`Restore the parking circuit`,phase:`shift`,done:()=>e.mall.circuits.find(e=>e.id===`parking`)?.on},{id:`m-arm`,text:`Arm the security grid from the security terminal`,phase:`shift`,done:()=>t.securityArmed},{id:`m-log`,text:`Read the security log at the console`,phase:`both`,done:()=>e.documents.includes(`mallSecurityLog`)},{id:`m-w3`,text:`Find the unit that is not on the plan`,phase:`after`,done:()=>t.w3Open},{id:`m-hidden`,text:`Enter the section behind Unit W3`,phase:`after`,done:()=>t.foundHidden},{id:`m-file`,text:`Recover the Meridian project file`,phase:`after`,done:()=>e.documents.includes(`hiddenFile`)},{id:`m-final`,text:`Decide what happens to the Galleria`,phase:`after`,done:()=>!!t.mallChoice}):e.mode===`survival`?n.push({id:`sv-time`,text:`Survive until 02:11`,phase:`after`,done:()=>!1},{id:`sv-ev`,text:`Bank three pieces of evidence`,phase:`after`,done:()=>e.documents.length+e.photos.length>=3}):n.push({id:`ex-1`,text:`Explore the property at your own pace`,phase:`after`,done:()=>!1},{id:`ex-2`,text:`Recover the files that explain 02:11`,phase:`after`,done:()=>e.documents.length>=6});for(let t of n){let n=t.phase===`both`||t.phase===e.phase,r=e.objectives.some(e=>e.id===t.id);n&&!r&&e.addObjective(t.text,t.id,this.chapter),(n||r)&&t.done()&&e.completeObjective(t.id)&&(this.toast(`Objective complete: `+t.text,`evidence`),this.audio.success())}if(e.mode===`story`&&this.chapter===`hotel`&&e.phase===`shift`&&t.checkedInAll&&t.room206Prepared&&t.boilerFixed&&this.afterHoursHotel(),e.mode===`story`&&this.chapter===`mall`&&e.phase===`shift`){let n=e.mall.circuits.filter(e=>e.on).length;(t.inspectedStores||0)>=3&&t.securityArmed&&n>=2&&this.afterHoursMall()}this.refreshHud()}setupObjectives(e=!1){this.syncObjectives(),e&&this.ui.renderJournal()}afterHoursHotel(){if(this.transitioning||this.state.phase===`after`)return;this.transitioning=!0;let e=this.state;e.phase=`after`,e.hotel.clock=131,this.applyLights(),this.audio.thunder(),this.audio.stinger(),this.entities?.setAggression(),this.syncObjectives(),this.ui.showChapterCard({kicker:`19:26 — SHIFT CHANGE`,title:`THE LIGHTS GO OUT`,text:`The lift relay dies. The corridor lights follow it, one bank at a time, until only the emergency strips are left.

The ledger is still open at reception. The front doors will not open. Somewhere above you, on the second floor, a guest is knocking from the inside of a room.

Find a fuse. Bridge the maintenance board. Then go and look at what the hotel has been keeping behind its wallpaper.`,button:`STEP INTO THE CORRIDOR`,onContinue:()=>{this.transitioning=!1,this.paused=!1,this.input.requestLock(),this.last=performance.now()}})}afterHoursMall(){if(this.transitioning||this.state.phase===`after`)return;this.transitioning=!0;let e=this.state;e.phase=`after`,e.mall.clock=131,e.flags.wardenAwake=!0,e.flags.mallBlackout=!0,this.applyLights(),this.audio.thunder(),this.audio.stinger(),this.entities?.setAggression(),this.syncObjectives(),this.ui.showChapterCard({kicker:`02:11 — CLOSING`,title:`THE GALLERIA STAYS OPEN`,text:`Every shutter in the building comes down at once. The PA clicks on, plays four seconds of a page with no operator, and goes quiet.

In the west wing, a unit that is not on the plan has power. In the parking deck, something heavy has started to walk.

Find Unit W3. Do not run unless you have to. And when you find a door with no handle, remember that the corridor only ends when you stop looking at it.`,button:`CONTINUE THE SHIFT`,onContinue:()=>{this.transitioning=!1,this.paused=!1,this.input.requestLock(),this.last=performance.now()}})}openElevatorMenu(e=1){let t=this.state,n=t.flags,r=!(t.phase===`after`&&this.chapter===`hotel`&&!n.powerRestored&&t.mode===`story`),i=[{id:1,name:`LOBBY`,available:!0},{id:2,name:`GUEST ROOMS`,available:r&&(n.elevatorFixed||t.mode!==`story`),reason:r?`RELAY DEAD`:`NO POWER`},{id:3,name:`PRIVATE FLOOR`,available:r&&!!t.inventory.floor3Key,reason:t.inventory.floor3Key?`NO POWER`:`KEY REQUIRED`}];this.ui.showElevator(i,e)}travelFloor(e){let t=this.state;if(e===2&&t.mode===`story`&&!t.flags.elevatorFixed){this.ui.closeOverlay(),this.toast(`The lift relay is dead. Maintenance can repair it from the reception terminal.`,`warn`);return}if(e===3&&!t.inventory.floor3Key){this.ui.closeOverlay(),this.toast(`Third floor requires a key you do not have.`,`warn`);return}if(t.phase===`after`&&t.mode===`story`&&!t.flags.powerRestored){this.ui.closeOverlay(),this.toast(`The lift has no power. Restore the basement board.`,`warn`);return}let n=this.chapterInfo?.elevators?.[e];n?(this.ui.closeOverlay(!0),this.audio.elevator(),this.ui.fadeOut(()=>{this.player.spawn(n.x,n.y,n.z,n.yaw),e===3?(t.flags.floor3Open=!0,this.toast(`Third floor. The corridor smells of warm wallpaper.`,`warn`)):this.toast(n.name,``),this.syncObjectives(),this.audio.door(),this.last=performance.now()},480)):this.ui.closeOverlay()}travelChapter(e){if(!this.inGame)return;let t=this.state.mode===`story`,n=this.state;this.ui.closeOverlay(!0),this.ui.el.journal.classList.add(`hidden`),this.ui.el.ending.classList.add(`hidden`),this.ui.camEl.classList.remove(`on`),this.cameraMode=!1,document.getElementById(`game`).style.filter=``,this.ui.fadeOut(()=>{this.buildChapter(e),this.chapter=e,n.chapter=e,t?(n.phase=`shift`,n.mall.clock=560,n.health=Math.max(n.health,70),n.stamina=100,n.battery=Math.max(n.battery,55),this.applyLights(),this.entities?.setAggression()):n.phase=`after`,this.paused=!1,this.gameOver=!1,this.ui.showHud(!0),this.ui.refreshHud(),this.syncObjectives(),this.last=performance.now(),e===`mall`&&t?this.ui.showChapterCard({kicker:`CASE 07-13 · THE GALLERIA`,title:`09:20 — OPENING INSPECTION`,text:`The Galleria has been closed for seventeen years, but the power is on in the east wing and the escalators are running.

You have one shift to certify the property: inspect three stores, restore the cinema and parking circuits, arm the security grid, and read the night log.

The management terminal is in the security office behind the loading dock. The keys are in the maintenance room.`,button:`BEGIN INSPECTION`,onContinue:()=>{this.paused=!1,this.input.requestLock(),this.last=performance.now()}}):t||this.ui.showChapterCard({kicker:`FREE ROAM`,title:this.chapterInfo.title,text:`Travel between properties from the pause menu. Nothing here will corner you.`,button:`CONTINUE`,onContinue:()=>{this.paused=!1,this.input.requestLock(),this.last=performance.now()}})},600)}openCameraMonitor(){this.world?.cameras?.length?(this.ui.closeOverlay(!0),this.ui.openCameras()):this.toast(`No camera feeds available.`,`warn`)}startCameraMode(){this.cameraMode=!0,this.paused=!1,this.input.releaseLock(),this.audio.static(.5),this.ui.el.hud.classList.add(`hidden`),this.ui.el.touch.classList.add(`hidden`),this.engine.camera.fov=58,this.engine.camera.updateProjectionMatrix(),this.last=performance.now()}endCameraMode(){this.cameraMode=!1,this.ui.el.hud.classList.remove(`hidden`),this.input.isTouch&&this.ui.el.touch.classList.remove(`hidden`),this.engine.camera.fov=72,this.engine.camera.updateProjectionMatrix(),this.paused=!1,this.last=performance.now(),this.input.isTouch||this.input.requestLock()}saveGame(e=1,t=!1){if(!this.player)return!1;let n=this.state;n.settings={...this.settings};let r={state:n.serialize(),mode:n.mode,phase:n.phase,chapter:this.chapter,player:{x:this.player.pos.x,y:this.player.pos.y,z:this.player.pos.z,yaw:this.player.yaw},snapshot:{funds:this.chapter===`hotel`?n.hotel.funds:n.mall.funds,evidence:n.documents.length+n.recordings.length+n.photos.length,playTime:Math.floor(n.playTime/60),objectives:n.objectives.filter(e=>!e.done).map(e=>e.text)}},i=Zc.write(e,r);return i&&(n.stats.saves++,t||this.audio.success()),i}loadGame(e=1){let t=Zc.read(e);if(!t)return!1;try{return this.state.reset(t.state?.mode||`story`),this.state.load(t.state||{}),this.settings={...this.settings,...this.state.settings},this.applySettingsToSystems(),this.inGame=!0,this.gameOver=!1,this.cameraMode=!1,this.paused=!1,this.transitioning=!1,this.ui.hideEnding(),this.ui.showMenu(!1),this.ui.showHud(!0),this.ui.closeOverlay(!0),this.buildChapter(t.chapter||this.state.chapter,{spawn:t.player}),this.state.phase=t.state?.phase||this.state.phase,this.applyLights(),this.entities?.setAggression(),this.setupObjectives(!0),this.ui.refreshHud(),this.ui.renderJournal(),this.audio.setScene(this.chapter),this.last=performance.now(),this.ui.toast(`Shift restored.`,`evidence`),this.input.isTouch||this.input.requestLock(),!0}catch(e){return console.error(`load failed`,e),this.ui.toast(`That save could not be restored.`,`warn`),!1}}quitToMenu(){this.inGame&&this.player&&!this.gameOver&&this.saveGame(0,!0),this.inGame=!1,this.paused=!0,this.gameOver=!1,this.cameraMode=!1,this.transitioning=!1,this.input.releaseLock(),this.ui.closeOverlay(!0),this.ui.el.journal.classList.add(`hidden`),this.ui.el.ending.classList.add(`hidden`),this.ui.camEl.classList.remove(`on`),this.ui.el.hud.classList.add(`hidden`),this.ui.el.touch.classList.add(`hidden`),document.getElementById(`game`).style.filter=``,this.engine.camera.fov=72,this.engine.camera.updateProjectionMatrix(),this.disposeChapter(),this.ui.showMenu(!0),this.audio.setDread(0),this.audio.setIntensity(0)}connectClues(e,t){if(e===t)return null;let n=Nu.find(n=>n.a===e&&n.b===t||n.a===t&&n.b===e);return n?(this.state.deductions.some(e=>e===n.title)||(this.state.deductions.push(n.title),this.state.stats.deductions=(this.state.stats.deductions||0)+1,this.audio.success(),this.state.evidenceCount=this.state.documents.length+this.state.recordings.length+this.state.photos.length),n):null}safeZoneAt(e){return this.chapter!==`mall`||!this.state.flags.securityArmed?!1:e.x>31&&e.x<39&&e.z>45&&e.z<53&&Math.abs(e.y)<3}survivalRemaining(){let e=Math.max(0,Math.ceil(this.survivalTime??300));return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}modeNote(){let e=this.state.mode;return e===`story`?`Story mode. Management and investigation are active. Your choices determine one of four endings.`:e===`survival`?`Survival mode. No management. Survive until 02:11. The Warden hunts sound.`:e===`relaxed`?`Relaxed exploration. No damage. Use pause to travel between properties.`:`Free exploration. Entities are present but will not close the distance. Use pause to travel.`}caseNotes(){let e=this.state.flags,t=this.state;return this.chapter===`hotel`?`<p>The Meridian keeps a ledger of every guest. Management insists Room 214 does not exist, but housekeeping receives invoices for it.</p>
      <p>${t.documents.includes(`ledger`)?`The ledger lists your name in a hand identical to your own, dated 02:11.`:`The ledger at reception has not been read.`}</p>
      <p>${e.boilerFixed?`The boiler has been purged. The pressure gauge is wrong.`:`The boiler in B1 is running hot and must be purged with two fuses.`}</p>
      <p>${e.secretPassage?`The ward behind the boiler room is open. The ledger there describes a "Long Stay" programme.`:`Three carved plates in the boiler room appear to form a lock.`}</p>
      <p>${e.room214Open?`Room 214 is open. Its clocks are all four minutes slow.`:`Room 214 is sealed. A master key is kept in a suite safe on the second floor.`}</p>`:`<p>The Galleria closed in 2009. Its footfall counters have never stopped. It shares a boiler, a tunnel and a night shift with the hotel.</p>
    <p>${e.inspectedStores>=3?`Three stores inspected. None of them stocked what the ledgers claim.`:`Three stores require physical or terminal inspection.`}</p>
    <p>${e.securityArmed?`Security grid armed. The office will hold against the Warden.`:`The security grid is disarmed. The office is not a safe room.`}</p>
    <p>${e.w3Open?`Unit W3 is open. It does not appear on any plan.`:`A unit labelled W3 exists in the security override list. No such unit is on the plan.`}</p>
    <p>${t.documents.includes(`hiddenFile`)?`Project Meridian 07 confirms both properties are one room viewed from opposite sides.`:`The project file is behind the section that is not on the plan.`}</p>`}};window.addEventListener(`DOMContentLoaded`,()=>{window.__game=new Lu});