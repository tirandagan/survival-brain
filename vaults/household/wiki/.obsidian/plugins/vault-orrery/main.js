/*
 * Vault Orrery — bundled by esbuild. Do not edit main.js directly.
 * Engine source: vault-orrery-v2.html  ->  scripts/build-engine.mjs
 */

var jf=Object.defineProperty;var OE=Object.getOwnPropertyDescriptor;var BE=Object.getOwnPropertyNames;var UE=Object.prototype.hasOwnProperty;var zE=(r,e)=>{for(var t in e)jf(r,t,{get:e[t],enumerable:!0})},GE=(r,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of BE(e))!UE.call(r,o)&&o!==t&&jf(r,o,{get:()=>e[o],enumerable:!(i=OE(e,o))||i.enumerable});return r};var VE=r=>GE(jf({},"__esModule",{value:!0}),r);var zA={};zE(zA,{__test:()=>OA,default:()=>uu});module.exports=VE(zA);var Li=require("obsidian");var Po=require("obsidian");var ma=require("obsidian");var jn=[];for(let r=0;r<256;r++)jn[r]=(r<16?"0":"")+r.toString(16);var fh=Math.PI/180,Kf=180/Math.PI;function Bi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[r&255]+jn[r>>8&255]+jn[r>>16&255]+jn[r>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toUpperCase()}function Mi(r,e,t){return Math.max(e,Math.min(t,r))}function Pg(r,e){return(r%e+e)%e}function ph(r,e,t){return(1-t)*r+t*e}function Zf(r){return(r&r-1)===0&&r!==0}function kg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ng(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}var Si=class{constructor(e=0,t=0,i=0,o=1){this._x=e,this._y=t,this._z=i,this._w=o}static slerp(e,t,i,o){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),i.slerpQuaternions(e,t,o)}static slerpFlat(e,t,i,o,s,d,f){let v=i[o+0],g=i[o+1],M=i[o+2],b=i[o+3],_=s[d+0],p=s[d+1],C=s[d+2],R=s[d+3];if(f===0){e[t+0]=v,e[t+1]=g,e[t+2]=M,e[t+3]=b;return}if(f===1){e[t+0]=_,e[t+1]=p,e[t+2]=C,e[t+3]=R;return}if(b!==R||v!==_||g!==p||M!==C){let F=1-f,S=v*_+g*p+M*C+b*R,x=S>=0?1:-1,V=1-S*S;if(V>Number.EPSILON){let q=Math.sqrt(V),k=Math.atan2(q,S*x);F=Math.sin(F*k)/q,f=Math.sin(f*k)/q}let X=f*x;if(v=v*F+_*X,g=g*F+p*X,M=M*F+C*X,b=b*F+R*X,F===1-f){let q=1/Math.sqrt(v*v+g*g+M*M+b*b);v*=q,g*=q,M*=q,b*=q}}e[t]=v,e[t+1]=g,e[t+2]=M,e[t+3]=b}static multiplyQuaternionsFlat(e,t,i,o,s,d){let f=i[o],v=i[o+1],g=i[o+2],M=i[o+3],b=s[d],_=s[d+1],p=s[d+2],C=s[d+3];return e[t]=f*C+M*b+v*p-g*_,e[t+1]=v*C+M*_+g*b-f*p,e[t+2]=g*C+M*p+f*_-v*b,e[t+3]=M*C-f*b-v*_-g*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");let i=e._x,o=e._y,s=e._z,d=e._order,f=Math.cos,v=Math.sin,g=f(i/2),M=f(o/2),b=f(s/2),_=v(i/2),p=v(o/2),C=v(s/2);switch(d){case"XYZ":this._x=_*M*b+g*p*C,this._y=g*p*b-_*M*C,this._z=g*M*C+_*p*b,this._w=g*M*b-_*p*C;break;case"YXZ":this._x=_*M*b+g*p*C,this._y=g*p*b-_*M*C,this._z=g*M*C-_*p*b,this._w=g*M*b+_*p*C;break;case"ZXY":this._x=_*M*b-g*p*C,this._y=g*p*b+_*M*C,this._z=g*M*C+_*p*b,this._w=g*M*b-_*p*C;break;case"ZYX":this._x=_*M*b-g*p*C,this._y=g*p*b+_*M*C,this._z=g*M*C-_*p*b,this._w=g*M*b+_*p*C;break;case"YZX":this._x=_*M*b+g*p*C,this._y=g*p*b+_*M*C,this._z=g*M*C-_*p*b,this._w=g*M*b-_*p*C;break;case"XZY":this._x=_*M*b-g*p*C,this._y=g*p*b-_*M*C,this._z=g*M*C+_*p*b,this._w=g*M*b+_*p*C;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],o=t[4],s=t[8],d=t[1],f=t[5],v=t[9],g=t[2],M=t[6],b=t[10],_=i+f+b;if(_>0){let p=.5/Math.sqrt(_+1);this._w=.25/p,this._x=(M-v)*p,this._y=(s-g)*p,this._z=(d-o)*p}else if(i>f&&i>b){let p=2*Math.sqrt(1+i-f-b);this._w=(M-v)/p,this._x=.25*p,this._y=(o+d)/p,this._z=(s+g)/p}else if(f>b){let p=2*Math.sqrt(1+f-i-b);this._w=(s-g)/p,this._x=(o+d)/p,this._y=.25*p,this._z=(v+M)/p}else{let p=2*Math.sqrt(1+b-i-f);this._w=(d-o)/p,this._x=(s+g)/p,this._y=(v+M)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,o=e._y,s=e._z,d=e._w,f=t._x,v=t._y,g=t._z,M=t._w;return this._x=i*M+d*f+o*g-s*v,this._y=o*M+d*v+s*f-i*g,this._z=s*M+d*g+i*v-o*f,this._w=d*M-i*f-o*v-s*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,o=this._y,s=this._z,d=this._w,f=d*e._w+i*e._x+o*e._y+s*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=d,this._x=i,this._y=o,this._z=s,this;let v=1-f*f;if(v<=Number.EPSILON){let p=1-t;return this._w=p*d+t*this._w,this._x=p*i+t*this._x,this._y=p*o+t*this._y,this._z=p*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let g=Math.sqrt(v),M=Math.atan2(g,f),b=Math.sin((1-t)*M)/g,_=Math.sin(t*M)/g;return this._w=d*b+this._w*_,this._x=i*b+this._x*_,this._y=o*b+this._y*_,this._z=s*b+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,i){this.copy(e).slerp(t,i)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};Si.prototype.isQuaternion=!0;var G=class{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Ig.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ig.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*o,this.y=s[1]*t+s[4]*i+s[7]*o,this.z=s[2]*t+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,s=e.elements,d=1/(s[3]*t+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*o+s[12])*d,this.y=(s[1]*t+s[5]*i+s[9]*o+s[13])*d,this.z=(s[2]*t+s[6]*i+s[10]*o+s[14])*d,this}applyQuaternion(e){let t=this.x,i=this.y,o=this.z,s=e.x,d=e.y,f=e.z,v=e.w,g=v*t+d*o-f*i,M=v*i+f*t-s*o,b=v*o+s*i-d*t,_=-s*t-d*i-f*o;return this.x=g*v+_*-s+M*-f-b*-d,this.y=M*v+_*-d+b*-s-g*-f,this.z=b*v+_*-f+g*-d-M*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o,this.y=s[1]*t+s[5]*i+s[9]*o,this.z=s[2]*t+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,o=e.y,s=e.z,d=t.x,f=t.y,v=t.z;return this.x=o*v-s*f,this.y=s*d-i*v,this.z=i*f-o*d,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jf.copy(this).projectOnVector(e),this.sub(Jf)}reflect(e){return this.sub(Jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,i){return i!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}};G.prototype.isVector3=!0;var Jf=new G,Ig=new Si;var Mt=class r{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,i,o,s,d,f,v,g,M,b,_,p,C,R,F){let S=this.elements;return S[0]=e,S[4]=t,S[8]=i,S[12]=o,S[1]=s,S[5]=d,S[9]=f,S[13]=v,S[2]=g,S[6]=M,S[10]=b,S[14]=_,S[3]=p,S[7]=C,S[11]=R,S[15]=F,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,o=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),d=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*d,t[9]=i[9]*d,t[10]=i[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");let t=this.elements,i=e.x,o=e.y,s=e.z,d=Math.cos(i),f=Math.sin(i),v=Math.cos(o),g=Math.sin(o),M=Math.cos(s),b=Math.sin(s);if(e.order==="XYZ"){let _=d*M,p=d*b,C=f*M,R=f*b;t[0]=v*M,t[4]=-v*b,t[8]=g,t[1]=p+C*g,t[5]=_-R*g,t[9]=-f*v,t[2]=R-_*g,t[6]=C+p*g,t[10]=d*v}else if(e.order==="YXZ"){let _=v*M,p=v*b,C=g*M,R=g*b;t[0]=_+R*f,t[4]=C*f-p,t[8]=d*g,t[1]=d*b,t[5]=d*M,t[9]=-f,t[2]=p*f-C,t[6]=R+_*f,t[10]=d*v}else if(e.order==="ZXY"){let _=v*M,p=v*b,C=g*M,R=g*b;t[0]=_-R*f,t[4]=-d*b,t[8]=C+p*f,t[1]=p+C*f,t[5]=d*M,t[9]=R-_*f,t[2]=-d*g,t[6]=f,t[10]=d*v}else if(e.order==="ZYX"){let _=d*M,p=d*b,C=f*M,R=f*b;t[0]=v*M,t[4]=C*g-p,t[8]=_*g+R,t[1]=v*b,t[5]=R*g+_,t[9]=p*g-C,t[2]=-g,t[6]=f*v,t[10]=d*v}else if(e.order==="YZX"){let _=d*v,p=d*g,C=f*v,R=f*g;t[0]=v*M,t[4]=R-_*b,t[8]=C*b+p,t[1]=b,t[5]=d*M,t[9]=-f*M,t[2]=-g*M,t[6]=p*b+C,t[10]=_-R*b}else if(e.order==="XZY"){let _=d*v,p=d*g,C=f*v,R=f*g;t[0]=v*M,t[4]=-b,t[8]=g*M,t[1]=_*b+R,t[5]=d*M,t[9]=p*b-C,t[2]=C*b-p,t[6]=f*M,t[10]=R*b+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HE,e,WE)}lookAt(e,t,i){let o=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),ta.crossVectors(i,Ui),ta.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),ta.crossVectors(i,Ui)),ta.normalize(),mh.crossVectors(Ui,ta),o[0]=ta.x,o[4]=mh.x,o[8]=Ui.x,o[1]=ta.y,o[5]=mh.y,o[9]=Ui.y,o[2]=ta.z,o[6]=mh.z,o[10]=Ui.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,s=this.elements,d=i[0],f=i[4],v=i[8],g=i[12],M=i[1],b=i[5],_=i[9],p=i[13],C=i[2],R=i[6],F=i[10],S=i[14],x=i[3],V=i[7],X=i[11],q=i[15],k=o[0],Z=o[4],de=o[8],he=o[12],xe=o[1],Y=o[5],ge=o[9],ne=o[13],me=o[2],pe=o[6],N=o[10],Fe=o[14],Ve=o[3],Be=o[7],Ye=o[11],qe=o[15];return s[0]=d*k+f*xe+v*me+g*Ve,s[4]=d*Z+f*Y+v*pe+g*Be,s[8]=d*de+f*ge+v*N+g*Ye,s[12]=d*he+f*ne+v*Fe+g*qe,s[1]=M*k+b*xe+_*me+p*Ve,s[5]=M*Z+b*Y+_*pe+p*Be,s[9]=M*de+b*ge+_*N+p*Ye,s[13]=M*he+b*ne+_*Fe+p*qe,s[2]=C*k+R*xe+F*me+S*Ve,s[6]=C*Z+R*Y+F*pe+S*Be,s[10]=C*de+R*ge+F*N+S*Ye,s[14]=C*he+R*ne+F*Fe+S*qe,s[3]=x*k+V*xe+X*me+q*Ve,s[7]=x*Z+V*Y+X*pe+q*Be,s[11]=x*de+V*ge+X*N+q*Ye,s[15]=x*he+V*ne+X*Fe+q*qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],o=e[8],s=e[12],d=e[1],f=e[5],v=e[9],g=e[13],M=e[2],b=e[6],_=e[10],p=e[14],C=e[3],R=e[7],F=e[11],S=e[15];return C*(+s*v*b-o*g*b-s*f*_+i*g*_+o*f*p-i*v*p)+R*(+t*v*p-t*g*_+s*d*_-o*d*p+o*g*M-s*v*M)+F*(+t*g*b-t*f*p-s*d*b+i*d*p+s*f*M-i*g*M)+S*(-o*f*M-t*v*b+t*f*_+o*d*b-i*d*_+i*v*M)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],d=e[4],f=e[5],v=e[6],g=e[7],M=e[8],b=e[9],_=e[10],p=e[11],C=e[12],R=e[13],F=e[14],S=e[15],x=b*F*g-R*_*g+R*v*p-f*F*p-b*v*S+f*_*S,V=C*_*g-M*F*g-C*v*p+d*F*p+M*v*S-d*_*S,X=M*R*g-C*b*g+C*f*p-d*R*p-M*f*S+d*b*S,q=C*b*v-M*R*v-C*f*_+d*R*_+M*f*F-d*b*F,k=t*x+i*V+o*X+s*q;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/k;return e[0]=x*Z,e[1]=(R*_*s-b*F*s-R*o*p+i*F*p+b*o*S-i*_*S)*Z,e[2]=(f*F*s-R*v*s+R*o*g-i*F*g-f*o*S+i*v*S)*Z,e[3]=(b*v*s-f*_*s-b*o*g+i*_*g+f*o*p-i*v*p)*Z,e[4]=V*Z,e[5]=(M*F*s-C*_*s+C*o*p-t*F*p-M*o*S+t*_*S)*Z,e[6]=(C*v*s-d*F*s-C*o*g+t*F*g+d*o*S-t*v*S)*Z,e[7]=(d*_*s-M*v*s+M*o*g-t*_*g-d*o*p+t*v*p)*Z,e[8]=X*Z,e[9]=(C*b*s-M*R*s-C*i*p+t*R*p+M*i*S-t*b*S)*Z,e[10]=(d*R*s-C*f*s+C*i*g-t*R*g-d*i*S+t*f*S)*Z,e[11]=(M*f*s-d*b*s-M*i*g+t*b*g+d*i*p-t*f*p)*Z,e[12]=q*Z,e[13]=(M*R*o-C*b*o+C*i*_-t*R*_-M*i*F+t*b*F)*Z,e[14]=(C*f*o-d*R*o-C*i*v+t*R*v+d*i*F-t*f*F)*Z,e[15]=(d*b*o-M*f*o+M*i*v-t*b*v-d*i*_+t*f*_)*Z,this}scale(e){let t=this.elements,i=e.x,o=e.y,s=e.z;return t[0]*=i,t[4]*=o,t[8]*=s,t[1]*=i,t[5]*=o,t[9]*=s,t[2]*=i,t[6]*=o,t[10]*=s,t[3]*=i,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),o=Math.sin(t),s=1-i,d=e.x,f=e.y,v=e.z,g=s*d,M=s*f;return this.set(g*d+i,g*f-o*v,g*v+o*f,0,g*f+o*v,M*f+i,M*v-o*d,0,g*v-o*f,M*v+o*d,s*v*v+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i){return this.set(1,t,i,0,e,1,i,0,e,t,1,0,0,0,0,1),this}compose(e,t,i){let o=this.elements,s=t._x,d=t._y,f=t._z,v=t._w,g=s+s,M=d+d,b=f+f,_=s*g,p=s*M,C=s*b,R=d*M,F=d*b,S=f*b,x=v*g,V=v*M,X=v*b,q=i.x,k=i.y,Z=i.z;return o[0]=(1-(R+S))*q,o[1]=(p+X)*q,o[2]=(C-V)*q,o[3]=0,o[4]=(p-X)*k,o[5]=(1-(_+S))*k,o[6]=(F+x)*k,o[7]=0,o[8]=(C+V)*Z,o[9]=(F-x)*Z,o[10]=(1-(_+R))*Z,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){let o=this.elements,s=Bs.set(o[0],o[1],o[2]).length(),d=Bs.set(o[4],o[5],o[6]).length(),f=Bs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],xr.copy(this);let g=1/s,M=1/d,b=1/f;return xr.elements[0]*=g,xr.elements[1]*=g,xr.elements[2]*=g,xr.elements[4]*=M,xr.elements[5]*=M,xr.elements[6]*=M,xr.elements[8]*=b,xr.elements[9]*=b,xr.elements[10]*=b,t.setFromRotationMatrix(xr),i.x=s,i.y=d,i.z=f,this}makePerspective(e,t,i,o,s,d){d===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");let f=this.elements,v=2*s/(t-e),g=2*s/(i-o),M=(t+e)/(t-e),b=(i+o)/(i-o),_=-(d+s)/(d-s),p=-2*d*s/(d-s);return f[0]=v,f[4]=0,f[8]=M,f[12]=0,f[1]=0,f[5]=g,f[9]=b,f[13]=0,f[2]=0,f[6]=0,f[10]=_,f[14]=p,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,i,o,s,d){let f=this.elements,v=1/(t-e),g=1/(i-o),M=1/(d-s),b=(t+e)*v,_=(i+o)*g,p=(d+s)*M;return f[0]=2*v,f[4]=0,f[8]=0,f[12]=-b,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-_,f[2]=0,f[6]=0,f[10]=-2*M,f[14]=-p,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mt.prototype.isMatrix4=!0;var Bs=new G,xr=new Mt,HE=new G(0,0,0),WE=new G(1,1,1),ta=new G,mh=new G,Ui=new G;var Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let o=this._listeners[e];if(o!==void 0){let s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let o=i.slice(0);for(let s=0,d=o.length;s<d;s++)o[s].call(this,e);e.target=null}}};var Og=new Mt,Bg=new Si,bo=class r{constructor(e=0,t=0,i=0,o=r.DefaultOrder){this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._order=o||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,i){let o=e.elements,s=o[0],d=o[4],f=o[8],v=o[1],g=o[5],M=o[9],b=o[2],_=o[6],p=o[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Mi(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-M,p),this._z=Math.atan2(-d,s)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Mi(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(f,p),this._z=Math.atan2(v,g)):(this._y=Math.atan2(-b,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mi(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-b,p),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(v,s));break;case"ZYX":this._y=Math.asin(-Mi(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(_,p),this._z=Math.atan2(v,s)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Mi(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-M,g),this._y=Math.atan2(-b,s)):(this._x=0,this._y=Math.atan2(f,p));break;case"XZY":this._z=Math.asin(-Mi(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(f,s)):(this._x=Math.atan2(-M,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Og.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Og,t,i)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return Bg.setFromEuler(this),this.setFromQuaternion(Bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new G(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};bo.prototype.isEuler=!0;bo.DefaultOrder="XYZ";bo.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];var gh=class{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}};var Rn=class{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,i,o,s,d,f,v,g){let M=this.elements;return M[0]=e,M[1]=o,M[2]=f,M[3]=t,M[4]=s,M[5]=v,M[6]=i,M[7]=d,M[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,s=this.elements,d=i[0],f=i[3],v=i[6],g=i[1],M=i[4],b=i[7],_=i[2],p=i[5],C=i[8],R=o[0],F=o[3],S=o[6],x=o[1],V=o[4],X=o[7],q=o[2],k=o[5],Z=o[8];return s[0]=d*R+f*x+v*q,s[3]=d*F+f*V+v*k,s[6]=d*S+f*X+v*Z,s[1]=g*R+M*x+b*q,s[4]=g*F+M*V+b*k,s[7]=g*S+M*X+b*Z,s[2]=_*R+p*x+C*q,s[5]=_*F+p*V+C*k,s[8]=_*S+p*X+C*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],d=e[4],f=e[5],v=e[6],g=e[7],M=e[8];return t*d*M-t*f*g-i*s*M+i*f*v+o*s*g-o*d*v}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],d=e[4],f=e[5],v=e[6],g=e[7],M=e[8],b=M*d-f*g,_=f*v-M*s,p=g*s-d*v,C=t*b+i*_+o*p;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=b*R,e[1]=(o*g-M*i)*R,e[2]=(f*i-o*d)*R,e[3]=_*R,e[4]=(M*t-o*v)*R,e[5]=(o*s-f*t)*R,e[6]=p*R,e[7]=(i*v-g*t)*R,e[8]=(d*t-i*s)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,s,d,f){let v=Math.cos(s),g=Math.sin(s);return this.set(i*v,i*g,-i*(v*d+g*f)+d+e,-o*g,o*v,-o*(-g*d+v*f)+f+t,0,0,1),this}scale(e,t){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=t,i[4]*=t,i[7]*=t,this}rotate(e){let t=Math.cos(e),i=Math.sin(e),o=this.elements,s=o[0],d=o[3],f=o[6],v=o[1],g=o[4],M=o[7];return o[0]=t*s+i*v,o[3]=t*d+i*g,o[6]=t*f+i*M,o[1]=-i*s+t*v,o[4]=-i*d+t*g,o[7]=-i*f+t*M,this}translate(e,t){let i=this.elements;return i[0]+=e*i[2],i[3]+=e*i[5],i[6]+=e*i[8],i[1]+=t*i[2],i[4]+=t*i[5],i[7]+=t*i[8],this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rn.prototype.isMatrix3=!0;var qE=0,Ug=new G,Us=new Si,_o=new Mt,vh=new G,pc=new G,XE=new G,YE=new Si,zg=new G(1,0,0),Gg=new G(0,1,0),Vg=new G(0,0,1),jE={type:"added"},Hg={type:"removed"},Jt=class r extends Ei{constructor(){super(),Object.defineProperty(this,"id",{value:qE++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DefaultUp.clone();let e=new G,t=new bo,i=new Si,o=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function d(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Rn}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=r.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(zg,e)}rotateY(e){return this.rotateOnAxis(Gg,e)}rotateZ(e){return this.rotateOnAxis(Vg,e)}translateOnAxis(e,t){return Ug.copy(e).applyQuaternion(this.quaternion),this.position.add(Ug.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zg,e)}translateY(e){return this.translateOnAxis(Gg,e)}translateZ(e){return this.translateOnAxis(Vg,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(_o.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vh.copy(e):vh.set(e,t,i);let o=this.parent;this.updateWorldMatrix(!0,!1),pc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_o.lookAt(pc,vh,this.up):_o.lookAt(vh,pc,this.up),this.quaternion.setFromRotationMatrix(_o),o&&(_o.extractRotation(o.matrixWorld),Us.setFromRotationMatrix(_o),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jE)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hg)),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(Hg)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),_o.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_o.multiply(e.parent.matrixWorld)),e.applyMatrix4(_o),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){let d=this.children[i].getObjectByProperty(e,t);if(d!==void 0)return d}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new G),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new Si),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,e,XE),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new G),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,YE,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new G),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let o=this.children;for(let s=0,d=o.length;s<d;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},i.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()));function s(f,v){return f[v.uuid]===void 0&&(f[v.uuid]=v.toJSON(e)),v.uuid}if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let v=f.shapes;if(Array.isArray(v))for(let g=0,M=v.length;g<M;g++){let b=v[g];s(e.shapes,b)}else s(e.shapes,v)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let v=0,g=this.material.length;v<g;v++)f.push(s(e.materials,this.material[v]));o.material=f}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){let v=this.animations[f];o.animations.push(s(e.animations,v))}}if(t){let f=d(e.geometries),v=d(e.materials),g=d(e.textures),M=d(e.images),b=d(e.shapes),_=d(e.skeletons),p=d(e.animations);f.length>0&&(i.geometries=f),v.length>0&&(i.materials=v),g.length>0&&(i.textures=g),M.length>0&&(i.images=M),b.length>0&&(i.shapes=b),_.length>0&&(i.skeletons=_),p.length>0&&(i.animations=p)}return i.object=o,i;function d(f){let v=[];for(let g in f){let M=f[g];delete M.metadata,v.push(M)}return v}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let o=e.children[i];this.add(o.clone())}return this}};Jt.DefaultUp=new G(0,1,0);Jt.DefaultMatrixAutoUpdate=!0;Jt.prototype.isObject3D=!0;var Mo=class extends Jt{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new G),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};Mo.prototype.isCamera=!0;var In=class extends Mo{constructor(e=50,t=1,i=.1,o=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kf*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,o,s,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fh*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,s=-.5*o,d=this.view;if(this.view!==null&&this.view.enabled){let v=d.fullWidth,g=d.fullHeight;s+=d.offsetX*o/v,t-=d.offsetY*i/g,o*=d.width/v,i*=d.height/g}let f=this.filmOffset;f!==0&&(s+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-i,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};In.prototype.isPerspectiveCamera=!0;var Wg=0,Qf=1,qg=2;var xh=1,Xg=2,Ha=3,Wa=0,nn=1,Ir=2,Yg=1;var Or=0,So=1,mc=2,$f=3,ep=4,yh=5,Br=100,jg=101,Kg=102,tp=103,np=104,wh=200,bh=201,Zg=202,Jg=203,zs=204,Gs=205,Qg=206,$g=207,ev=208,tv=209,nv=210,iv=0,rv=1,ov=2,gc=3,av=4,sv=5,lv=6,cv=7,Vs=0,dv=1,hv=2,na=0,uv=1,fv=2,pv=3,mv=4,gv=5,ip=300,Hs=301,vc=302,rp=303,op=304,Ws=306,xc=307,qa=1e3,ui=1001,yc=1002,Cn=1003,ap=1004;var sp=1005;var Kn=1006,vv=1007;var ia=1008;var ra=1009,xv=1010,yv=1011,wc=1012,wv=1013,qs=1014,yr=1015,Eo=1016,bv=1017,_v=1018,Mv=1019,Xs=1020,Sv=1021,oa=1022,Wn=1023,Ev=1024,Av=1025;var bc=1026,_c=1027,Tv=1028,Lv=1029,Rv=1030,Cv=1031,Dv=1032,Fv=1033,lp=33776,cp=33777,dp=33778,hp=33779,up=35840,fp=35841,pp=35842,mp=35843,Pv=36196,gp=37492,vp=37496,kv=37808,Nv=37809,Iv=37810,Ov=37811,Bv=37812,Uv=37813,zv=37814,Gv=37815,Vv=37816,Hv=37817,Wv=37818,qv=37819,Xv=37820,Yv=37821,jv=36492,Kv=37840,Zv=37841,Jv=37842,Qv=37843,$v=37844,ex=37845,tx=37846,nx=37847,ix=37848,rx=37849,ox=37850,ax=37851,sx=37852,lx=37853;var aa=3e3,_h=3001,cx=3007,dx=3002,hx=3003,ux=3004,fx=3005,px=3006,mx=3200,gx=3201,Mh=0,vx=1;var Sh=7680;var xx=519,Mc=35044,yx=35048;var xp="300 es";var Ft=class{constructor(e=0,t=0,i=0,o=1){this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,s=this.w,d=e.elements;return this.x=d[0]*t+d[4]*i+d[8]*o+d[12]*s,this.y=d[1]*t+d[5]*i+d[9]*o+d[13]*s,this.z=d[2]*t+d[6]*i+d[10]*o+d[14]*s,this.w=d[3]*t+d[7]*i+d[11]*o+d[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,s,v=e.elements,g=v[0],M=v[4],b=v[8],_=v[1],p=v[5],C=v[9],R=v[2],F=v[6],S=v[10];if(Math.abs(M-_)<.01&&Math.abs(b-R)<.01&&Math.abs(C-F)<.01){if(Math.abs(M+_)<.1&&Math.abs(b+R)<.1&&Math.abs(C+F)<.1&&Math.abs(g+p+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let V=(g+1)/2,X=(p+1)/2,q=(S+1)/2,k=(M+_)/4,Z=(b+R)/4,de=(C+F)/4;return V>X&&V>q?V<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(V),o=k/i,s=Z/i):X>q?X<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(X),i=k/o,s=de/o):q<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(q),i=Z/s,o=de/s),this.set(i,o,s,t),this}let x=Math.sqrt((F-C)*(F-C)+(b-R)*(b-R)+(_-M)*(_-M));return Math.abs(x)<.001&&(x=1),this.x=(F-C)/x,this.y=(b-R)/x,this.z=(_-M)/x,this.w=Math.acos((g+p+S-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,i){return i!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}};Ft.prototype.isVector4=!0;var je=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,i){return i!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),o=Math.sin(t),s=this.x-e.x,d=this.y-e.y;return this.x=s*i-d*o+e.x,this.y=s*o+d*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}};je.prototype.isVector2=!0;var wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Eh={h:0,s:0,l:0};function yp(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function wp(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bp(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ot=class{constructor(e,t,i){return t===void 0&&i===void 0?this.set(e):this.setRGB(e,t,i)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,i){return this.r=e,this.g=t,this.b=i,this}setHSL(e,t,i){if(e=Pg(e,1),t=Mi(t,0,1),i=Mi(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=yp(s,o,e+1/3),this.g=yp(s,o,e),this.b=yp(s,o,e-1/3)}return this}setStyle(e){function t(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let o,s=i[1],d=i[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return this.r=Math.min(255,parseInt(o[1],10))/255,this.g=Math.min(255,parseInt(o[2],10))/255,this.b=Math.min(255,parseInt(o[3],10))/255,t(o[4]),this;if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return this.r=Math.min(100,parseInt(o[1],10))/100,this.g=Math.min(100,parseInt(o[2],10))/100,this.b=Math.min(100,parseInt(o[3],10))/100,t(o[4]),this;break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d)){let f=parseFloat(o[1])/360,v=parseInt(o[2],10)/100,g=parseInt(o[3],10)/100;return t(o[4]),this.setHSL(f,v,g)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=i[1],s=o.length;if(s===3)return this.r=parseInt(o.charAt(0)+o.charAt(0),16)/255,this.g=parseInt(o.charAt(1)+o.charAt(1),16)/255,this.b=parseInt(o.charAt(2)+o.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(o.charAt(0)+o.charAt(1),16)/255,this.g=parseInt(o.charAt(2)+o.charAt(3),16)/255,this.b=parseInt(o.charAt(4)+o.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){let t=wx[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){let i=t>0?1/t:1;return this.r=Math.pow(e.r,i),this.g=Math.pow(e.g,i),this.b=Math.pow(e.b,i),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=wp(e.r),this.g=wp(e.g),this.b=wp(e.b),this}copyLinearToSRGB(e){return this.r=bp(e.r),this.g=bp(e.g),this.b=bp(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});let t=this.r,i=this.g,o=this.b,s=Math.max(t,i,o),d=Math.min(t,i,o),f,v,g=(d+s)/2;if(d===s)f=0,v=0;else{let M=s-d;switch(v=g<=.5?M/(s+d):M/(2-s-d),s){case t:f=(i-o)/M+(i<o?6:0);break;case i:f=(o-t)/M+2;break;case o:f=(t-i)/M+4;break}f/=6}return e.h=f,e.s=v,e.l=g,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,i){return this.getHSL(wr),wr.h+=e,wr.s+=t,wr.l+=i,this.setHSL(wr.h,wr.s,wr.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Eh);let i=ph(wr.h,Eh.h,t),o=ph(wr.s,Eh.s,t),s=ph(wr.l,Eh.l,t);return this.setHSL(i,o,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}};ot.NAMES=wx;ot.prototype.isColor=!0;ot.prototype.r=1;ot.prototype.g=1;ot.prototype.b=1;var rn=new G,Ah=new je,xn=class{constructor(e,t,i){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i===!0,this.usage=Mc,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",o),d=new ot),t[i++]=d.r,t[i++]=d.g,t[i++]=d.b}return this}copyVector2sArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",o),d=new je),t[i++]=d.x,t[i++]=d.y}return this}copyVector3sArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",o),d=new G),t[i++]=d.x,t[i++]=d.y,t[i++]=d.z}return this}copyVector4sArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",o),d=new Ft),t[i++]=d.x,t[i++]=d.y,t[i++]=d.z,t[i++]=d.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ah.fromBufferAttribute(this,t),Ah.applyMatrix3(e),this.setXY(t,Ah.x,Ah.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.x=this.getX(t),rn.y=this.getY(t),rn.z=this.getZ(t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.x=this.getX(t),rn.y=this.getY(t),rn.z=this.getZ(t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.x=this.getX(t),rn.y=this.getY(t),rn.z=this.getZ(t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mc&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}};xn.prototype.isBufferAttribute=!0;var Ys=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var js=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},_p=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};_p.prototype.isFloat16BufferAttribute=!0;var Ut=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var br=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,i=1/0,o=1/0,s=-1/0,d=-1/0,f=-1/0;for(let v=0,g=e.length;v<g;v+=3){let M=e[v],b=e[v+1],_=e[v+2];M<t&&(t=M),b<i&&(i=b),_<o&&(o=_),M>s&&(s=M),b>d&&(d=b),_>f&&(f=_)}return this.min.set(t,i,o),this.max.set(s,d,f),this}setFromBufferAttribute(e){let t=1/0,i=1/0,o=1/0,s=-1/0,d=-1/0,f=-1/0;for(let v=0,g=e.count;v<g;v++){let M=e.getX(v),b=e.getY(v),_=e.getZ(v);M<t&&(t=M),b<i&&(i=b),_<o&&(o=_),M>s&&(s=M),b>d&&(d=b),_>f&&(f=_)}return this.min.set(t,i,o),this.max.set(s,d,f),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Sc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new G),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new G),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);let t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Mp.copy(t.boundingBox),Mp.applyMatrix4(e.matrixWorld),this.union(Mp));let i=e.children;for(let o=0,s=i.length;o<s;o++)this.expandByObject(i[o]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new G),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Sc),Sc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ec),Th.subVectors(this.max,Ec),Ks.subVectors(e.a,Ec),Zs.subVectors(e.b,Ec),Js.subVectors(e.c,Ec),sa.subVectors(Zs,Ks),la.subVectors(Js,Zs),Xa.subVectors(Ks,Js);let t=[0,-sa.z,sa.y,0,-la.z,la.y,0,-Xa.z,Xa.y,sa.z,0,-sa.x,la.z,0,-la.x,Xa.z,0,-Xa.x,-sa.y,sa.x,0,-la.y,la.x,0,-Xa.y,Xa.x,0];return!Sp(t,Ks,Zs,Js,Th)||(t=[1,0,0,0,1,0,0,0,1],!Sp(t,Ks,Zs,Js,Th))?!1:(Lh.crossVectors(sa,la),t=[Lh.x,Lh.y,Lh.z],Sp(t,Ks,Zs,Js,Th))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new G),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Sc.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Sc).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ao[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ao[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ao[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ao[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ao[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ao[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ao[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ao[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ao),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};br.prototype.isBox3=!0;var Ao=[new G,new G,new G,new G,new G,new G,new G,new G],Sc=new G,Mp=new br,Ks=new G,Zs=new G,Js=new G,sa=new G,la=new G,Xa=new G,Ec=new G,Th=new G,Lh=new G,Ya=new G;function Sp(r,e,t,i,o){for(let s=0,d=r.length-3;s<=d;s+=3){Ya.fromArray(r,s);let f=o.x*Math.abs(Ya.x)+o.y*Math.abs(Ya.y)+o.z*Math.abs(Ya.z),v=e.dot(Ya),g=t.dot(Ya),M=i.dot(Ya);if(Math.max(-Math.max(v,g,M),Math.min(v,g,M))>f)return!1}return!0}var KE=new br,bx=new G,Ep=new G,Ap=new G,Ai=class{constructor(e=new G,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):KE.setFromPoints(e).getCenter(i);let o=0;for(let s=0,d=e.length;s<d;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new G),t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new br),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Ap.subVectors(e,this.center);let t=Ap.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.add(Ap.multiplyScalar(o/i)),this.radius+=o}return this}union(e){return Ep.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(bx.copy(e.center).add(Ep)),this.expandByPoint(bx.copy(e.center).sub(Ep)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};function Rh(r){if(r.length===0)return-1/0;let e=r[0];for(let t=1,i=r.length;t<i;++t)r[t]>e&&(e=r[t]);return e}var ZE=0,Ur=new Mt,Tp=new Jt,Qs=new G,zi=new br,Ac=new br,qn=new G,Yt=class r extends Ei{constructor(){super(),Object.defineProperty(this,"id",{value:ZE++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)>65535?js:Ys)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Rn().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return Ur.makeRotationX(e),this.applyMatrix4(Ur),this}rotateY(e){return Ur.makeRotationY(e),this.applyMatrix4(Ur),this}rotateZ(e){return Ur.makeRotationZ(e),this.applyMatrix4(Ur),this}translate(e,t,i){return Ur.makeTranslation(e,t,i),this.applyMatrix4(Ur),this}scale(e,t,i){return Ur.makeScale(e,t,i),this.applyMatrix4(Ur),this}lookAt(e){return Tp.lookAt(e),Tp.updateMatrix(),this.applyMatrix4(Tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=[];for(let i=0,o=e.length;i<o;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){let s=t[i];zi.setFromBufferAttribute(s),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,zi.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(e),t)for(let s=0,d=t.length;s<d;s++){let f=t[s];Ac.setFromBufferAttribute(f),this.morphTargetsRelative?(qn.addVectors(zi.min,Ac.min),zi.expandByPoint(qn),qn.addVectors(zi.max,Ac.max),zi.expandByPoint(qn)):(zi.expandByPoint(Ac.min),zi.expandByPoint(Ac.max))}zi.getCenter(i);let o=0;for(let s=0,d=e.count;s<d;s++)qn.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(qn));if(t)for(let s=0,d=t.length;s<d;s++){let f=t[s],v=this.morphTargetsRelative;for(let g=0,M=f.count;g<M;g++)qn.fromBufferAttribute(f,g),v&&(Qs.fromBufferAttribute(e,g),qn.add(Qs)),o=Math.max(o,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,o=t.position.array,s=t.normal.array,d=t.uv.array,f=o.length/3;t.tangent===void 0&&this.setAttribute("tangent",new xn(new Float32Array(4*f),4));let v=t.tangent.array,g=[],M=[];for(let xe=0;xe<f;xe++)g[xe]=new G,M[xe]=new G;let b=new G,_=new G,p=new G,C=new je,R=new je,F=new je,S=new G,x=new G;function V(xe,Y,ge){b.fromArray(o,xe*3),_.fromArray(o,Y*3),p.fromArray(o,ge*3),C.fromArray(d,xe*2),R.fromArray(d,Y*2),F.fromArray(d,ge*2),_.sub(b),p.sub(b),R.sub(C),F.sub(C);let ne=1/(R.x*F.y-F.x*R.y);isFinite(ne)&&(S.copy(_).multiplyScalar(F.y).addScaledVector(p,-R.y).multiplyScalar(ne),x.copy(p).multiplyScalar(R.x).addScaledVector(_,-F.x).multiplyScalar(ne),g[xe].add(S),g[Y].add(S),g[ge].add(S),M[xe].add(x),M[Y].add(x),M[ge].add(x))}let X=this.groups;X.length===0&&(X=[{start:0,count:i.length}]);for(let xe=0,Y=X.length;xe<Y;++xe){let ge=X[xe],ne=ge.start,me=ge.count;for(let pe=ne,N=ne+me;pe<N;pe+=3)V(i[pe+0],i[pe+1],i[pe+2])}let q=new G,k=new G,Z=new G,de=new G;function he(xe){Z.fromArray(s,xe*3),de.copy(Z);let Y=g[xe];q.copy(Y),q.sub(Z.multiplyScalar(Z.dot(Y))).normalize(),k.crossVectors(de,Y);let ne=k.dot(M[xe])<0?-1:1;v[xe*4]=q.x,v[xe*4+1]=q.y,v[xe*4+2]=q.z,v[xe*4+3]=ne}for(let xe=0,Y=X.length;xe<Y;++xe){let ge=X[xe],ne=ge.start,me=ge.count;for(let pe=ne,N=ne+me;pe<N;pe+=3)he(i[pe+0]),he(i[pe+1]),he(i[pe+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,p=i.count;_<p;_++)i.setXYZ(_,0,0,0);let o=new G,s=new G,d=new G,f=new G,v=new G,g=new G,M=new G,b=new G;if(e)for(let _=0,p=e.count;_<p;_+=3){let C=e.getX(_+0),R=e.getX(_+1),F=e.getX(_+2);o.fromBufferAttribute(t,C),s.fromBufferAttribute(t,R),d.fromBufferAttribute(t,F),M.subVectors(d,s),b.subVectors(o,s),M.cross(b),f.fromBufferAttribute(i,C),v.fromBufferAttribute(i,R),g.fromBufferAttribute(i,F),f.add(M),v.add(M),g.add(M),i.setXYZ(C,f.x,f.y,f.z),i.setXYZ(R,v.x,v.y,v.z),i.setXYZ(F,g.x,g.y,g.z)}else for(let _=0,p=t.count;_<p;_+=3)o.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),d.fromBufferAttribute(t,_+2),M.subVectors(d,s),b.subVectors(o,s),M.cross(b),i.setXYZ(_+0,M.x,M.y,M.z),i.setXYZ(_+1,M.x,M.y,M.z),i.setXYZ(_+2,M.x,M.y,M.z);this.normalizeNormals(),i.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));let i=this.attributes;for(let o in i){if(e.attributes[o]===void 0)continue;let d=i[o].array,f=e.attributes[o],v=f.array,g=f.itemSize*t,M=Math.min(v.length,d.length-g);for(let b=0,_=g;b<M;b++,_++)d[_]=v[b]}return this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(f,v){let g=f.array,M=f.itemSize,b=f.normalized,_=new g.constructor(v.length*M),p=0,C=0;for(let R=0,F=v.length;R<F;R++){p=v[R]*M;for(let S=0;S<M;S++)_[C++]=g[p++]}return new xn(_,M,b)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,o=this.attributes;for(let f in o){let v=o[f],g=e(v,i);t.setAttribute(f,g)}let s=this.morphAttributes;for(let f in s){let v=[],g=s[f];for(let M=0,b=g.length;M<b;M++){let _=g[M],p=e(_,i);v.push(p)}t.morphAttributes[f]=v}t.morphTargetsRelative=this.morphTargetsRelative;let d=this.groups;for(let f=0,v=d.length;f<v;f++){let g=d[f];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let v=this.parameters;for(let g in v)v[g]!==void 0&&(e[g]=v[g]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let v in i){let g=i[v];e.data.attributes[v]=g.toJSON(e.data)}let o={},s=!1;for(let v in this.morphAttributes){let g=this.morphAttributes[v],M=[];for(let b=0,_=g.length;b<_;b++){let p=g[b];M.push(p.toJSON(e.data))}M.length>0&&(o[v]=M,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new r().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let o=e.attributes;for(let g in o){let M=o[g];this.setAttribute(g,M.clone(t))}let s=e.morphAttributes;for(let g in s){let M=[],b=s[g];for(let _=0,p=b.length;_<p;_++)M.push(b[_].clone(t));this.morphAttributes[g]=M}this.morphTargetsRelative=e.morphTargetsRelative;let d=e.groups;for(let g=0,M=d.length;g<M;g++){let b=d[g];this.addGroup(b.start,b.count,b.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let v=e.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.prototype.isBufferGeometry=!0;var Tc=class extends xn{constructor(e,t,i,o){typeof i=="number"&&(o=i,i=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,i),this.meshPerAttribute=o||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};Tc.prototype.isInstancedBufferAttribute=!0;var Lc=class extends Yt{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){let e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};Lc.prototype.isInstancedBufferGeometry=!0;var Ch=class extends Yt{constructor(e=1,t=8,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);let s=[],d=[],f=[],v=[],g=new G,M=new je;d.push(0,0,0),f.push(0,0,1),v.push(.5,.5);for(let b=0,_=3;b<=t;b++,_+=3){let p=i+b/t*o;g.x=e*Math.cos(p),g.y=e*Math.sin(p),d.push(g.x,g.y,g.z),f.push(0,0,1),M.x=(d[_]/e+1)/2,M.y=(d[_+1]/e+1)/2,v.push(M.x,M.y)}for(let b=1;b<=t;b++)s.push(b,b+1,0);this.setIndex(s),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(v,2))}};var $s=class extends Yt{constructor(e,t,i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};let s=[],d=[];f(o),g(i),M(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(d,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function f(x){let V=new G,X=new G,q=new G;for(let k=0;k<t.length;k+=3)p(t[k+0],V),p(t[k+1],X),p(t[k+2],q),v(V,X,q,x)}function v(x,V,X,q){let k=q+1,Z=[];for(let de=0;de<=k;de++){Z[de]=[];let he=x.clone().lerp(X,de/k),xe=V.clone().lerp(X,de/k),Y=k-de;for(let ge=0;ge<=Y;ge++)ge===0&&de===k?Z[de][ge]=he:Z[de][ge]=he.clone().lerp(xe,ge/Y)}for(let de=0;de<k;de++)for(let he=0;he<2*(k-de)-1;he++){let xe=Math.floor(he/2);he%2===0?(_(Z[de][xe+1]),_(Z[de+1][xe]),_(Z[de][xe])):(_(Z[de][xe+1]),_(Z[de+1][xe+1]),_(Z[de+1][xe]))}}function g(x){let V=new G;for(let X=0;X<s.length;X+=3)V.x=s[X+0],V.y=s[X+1],V.z=s[X+2],V.normalize().multiplyScalar(x),s[X+0]=V.x,s[X+1]=V.y,s[X+2]=V.z}function M(){let x=new G;for(let V=0;V<s.length;V+=3){x.x=s[V+0],x.y=s[V+1],x.z=s[V+2];let X=F(x)/2/Math.PI+.5,q=S(x)/Math.PI+.5;d.push(X,1-q)}C(),b()}function b(){for(let x=0;x<d.length;x+=6){let V=d[x+0],X=d[x+2],q=d[x+4],k=Math.max(V,X,q),Z=Math.min(V,X,q);k>.9&&Z<.1&&(V<.2&&(d[x+0]+=1),X<.2&&(d[x+2]+=1),q<.2&&(d[x+4]+=1))}}function _(x){s.push(x.x,x.y,x.z)}function p(x,V){let X=x*3;V.x=e[X+0],V.y=e[X+1],V.z=e[X+2]}function C(){let x=new G,V=new G,X=new G,q=new G,k=new je,Z=new je,de=new je;for(let he=0,xe=0;he<s.length;he+=9,xe+=6){x.set(s[he+0],s[he+1],s[he+2]),V.set(s[he+3],s[he+4],s[he+5]),X.set(s[he+6],s[he+7],s[he+8]),k.set(d[xe+0],d[xe+1]),Z.set(d[xe+2],d[xe+3]),de.set(d[xe+4],d[xe+5]),q.copy(x).add(V).add(X).divideScalar(3);let Y=F(q);R(k,xe+0,x,Y),R(Z,xe+2,V,Y),R(de,xe+4,X,Y)}}function R(x,V,X,q){q<0&&x.x===1&&(d[V]=x.x-1),X.x===0&&X.z===0&&(d[V]=q/2/Math.PI+.5)}function F(x){return Math.atan2(x.z,-x.x)}function S(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}};var Dh=class extends $s{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}};var el=class extends Yt{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};let s=e/2,d=t/2,f=Math.floor(i),v=Math.floor(o),g=f+1,M=v+1,b=e/f,_=t/v,p=[],C=[],R=[],F=[];for(let S=0;S<M;S++){let x=S*_-d;for(let V=0;V<g;V++){let X=V*b-s;C.push(X,-x,0),R.push(0,0,1),F.push(V/f),F.push(1-S/v)}}for(let S=0;S<v;S++)for(let x=0;x<f;x++){let V=x+g*S,X=x+g*(S+1),q=x+1+g*(S+1),k=x+1+g*S;p.push(V,X,k),p.push(X,q,k)}this.setIndex(p),this.setAttribute("position",new Ut(C,3)),this.setAttribute("normal",new Ut(R,3)),this.setAttribute("uv",new Ut(F,2))}};var Fh=class extends Yt{constructor(e=.5,t=1,i=8,o=1,s=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:d},i=Math.max(3,i),o=Math.max(1,o);let f=[],v=[],g=[],M=[],b=e,_=(t-e)/o,p=new G,C=new je;for(let R=0;R<=o;R++){for(let F=0;F<=i;F++){let S=s+F/i*d;p.x=b*Math.cos(S),p.y=b*Math.sin(S),v.push(p.x,p.y,p.z),g.push(0,0,1),C.x=(p.x/t+1)/2,C.y=(p.y/t+1)/2,M.push(C.x,C.y)}b+=_}for(let R=0;R<o;R++){let F=R*(i+1);for(let S=0;S<i;S++){let x=S+F,V=x,X=x+i+1,q=x+i+2,k=x+1;f.push(V,X,k),f.push(X,q,k)}}this.setIndex(f),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(M,2))}};var Ph=class extends Yt{constructor(e=1,t=8,i=6,o=0,s=Math.PI*2,d=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:s,thetaStart:d,thetaLength:f},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let v=Math.min(d+f,Math.PI),g=0,M=[],b=new G,_=new G,p=[],C=[],R=[],F=[];for(let S=0;S<=i;S++){let x=[],V=S/i,X=0;S==0&&d==0?X=.5/t:S==i&&v==Math.PI&&(X=-.5/t);for(let q=0;q<=t;q++){let k=q/t;b.x=-e*Math.cos(o+k*s)*Math.sin(d+V*f),b.y=e*Math.cos(d+V*f),b.z=e*Math.sin(o+k*s)*Math.sin(d+V*f),C.push(b.x,b.y,b.z),_.copy(b).normalize(),R.push(_.x,_.y,_.z),F.push(k+X,1-V),x.push(g++)}M.push(x)}for(let S=0;S<i;S++)for(let x=0;x<t;x++){let V=M[S][x+1],X=M[S][x],q=M[S+1][x],k=M[S+1][x+1];(S!==0||d>0)&&p.push(V,X,k),(S!==i-1||v<Math.PI)&&p.push(X,q,k)}this.setIndex(p),this.setAttribute("position",new Ut(C,3)),this.setAttribute("normal",new Ut(R,3)),this.setAttribute("uv",new Ut(F,2))}};var kh=class extends $s{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],o=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,o,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}};var To=class extends Jt{constructor(e,t=1){super(),this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};To.prototype.isLight=!0;var Rc=class extends To{constructor(e,t){super(e,t),this.type="AmbientLight"}};Rc.prototype.isAmbientLight=!0;var Lp=new G,JE=new G,QE=new Rn,Ti=class{constructor(e=new G(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let o=Lp.subVectors(i,t).cross(JE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new G),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new G);let i=e.delta(Lp),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(i).multiplyScalar(s).add(e.start)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new G),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||QE.getNormalMatrix(e),o=this.coplanarPoint(Lp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};Ti.prototype.isPlane=!0;var tl=new Ai,Nh=new G,zr=class{constructor(e=new Ti,t=new Ti,i=new Ti,o=new Ti,s=new Ti,d=new Ti){this.planes=[e,t,i,o,s,d]}set(e,t,i,o,s,d){let f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(i),f[3].copy(o),f[4].copy(s),f[5].copy(d),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e){let t=this.planes,i=e.elements,o=i[0],s=i[1],d=i[2],f=i[3],v=i[4],g=i[5],M=i[6],b=i[7],_=i[8],p=i[9],C=i[10],R=i[11],F=i[12],S=i[13],x=i[14],V=i[15];return t[0].setComponents(f-o,b-v,R-_,V-F).normalize(),t[1].setComponents(f+o,b+v,R+_,V+F).normalize(),t[2].setComponents(f+s,b+g,R+p,V+S).normalize(),t[3].setComponents(f-s,b-g,R-p,V-S).normalize(),t[4].setComponents(f-d,b-M,R-C,V-x).normalize(),t[5].setComponents(f+d,b+M,R+C,V+x).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476,tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let o=t[i];if(Nh.x=o.normal.x>0?e.max.x:e.min.x,Nh.y=o.normal.y>0?e.max.y:e.min.y,Nh.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _x=new Mt,Mx=new G,Sx=new G,nl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mx),Sx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sx),t.updateMatrixWorld(),_x.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_x),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(t.projectionMatrix),i.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cc=class extends Mo{constructor(e=-1,t=1,i=1,o=-1,s=.1,d=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=s,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,s,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2,s=i-e,d=i+e,f=o+t,v=o-t;if(this.view!==null&&this.view.enabled){let g=(this.right-this.left)/this.view.fullWidth/this.zoom,M=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=g*this.view.offsetX,d=s+g*this.view.width,f-=M*this.view.offsetY,v=f-M*this.view.height}this.projectionMatrix.makeOrthographic(s,d,f,v,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};Cc.prototype.isOrthographicCamera=!0;var Dc=class extends nl{constructor(){super(new Cc(-5,5,5,-5,.5,500))}};Dc.prototype.isDirectionalLightShadow=!0;var Fc=class extends To{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Jt.DefaultUp),this.updateMatrix(),this.target=new Jt,this.shadow=new Dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};Fc.prototype.isDirectionalLight=!0;var Ex=new Mt,Pc=new G,Rp=new G,kc=class extends nl{constructor(){super(new In(90,1,.5,500)),this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,o=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Pc.setFromMatrixPosition(e.matrixWorld),i.position.copy(Pc),Rp.copy(i.position),Rp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rp),i.updateMatrixWorld(),o.makeTranslation(-Pc.x,-Pc.y,-Pc.z),Ex.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ex)}};kc.prototype.isPointLightShadow=!0;var Nc=class extends To{constructor(e,t,i=0,o=1){super(e,t),this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};Nc.prototype.isPointLight=!0;var $E=0;function On(){Object.defineProperty(this,"id",{value:$E++}),this.uuid=Bi(),this.name="",this.type="Material",this.fog=!0,this.blending=So,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=zs,this.blendDst=Gs,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=gc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sh,this.stencilZFail=Sh,this.stencilZPass=Sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}On.prototype=Object.assign(Object.create(Ei.prototype),{constructor:On,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(r){if(r!==void 0)for(let e in r){let t=r[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===Yg;continue}let i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}},toJSON:function(r){let e=r===void 0||typeof r=="string";e&&(r={textures:{},images:{}});let t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(r).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(r).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(r).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(r).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(r).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(r).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(r).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(r).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(r).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(r).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(r).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(r).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(r).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(r).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(r).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(r).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(r).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(t.blending=this.blending),this.side!==Wa&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function i(o){let s=[];for(let d in o){let f=o[d];delete f.metadata,s.push(f)}return s}if(e){let o=i(r.textures),s=i(r.images);o.length>0&&(t.textures=o),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(r){this.name=r.name,this.fog=r.fog,this.blending=r.blending,this.side=r.side,this.vertexColors=r.vertexColors,this.opacity=r.opacity,this.transparent=r.transparent,this.blendSrc=r.blendSrc,this.blendDst=r.blendDst,this.blendEquation=r.blendEquation,this.blendSrcAlpha=r.blendSrcAlpha,this.blendDstAlpha=r.blendDstAlpha,this.blendEquationAlpha=r.blendEquationAlpha,this.depthFunc=r.depthFunc,this.depthTest=r.depthTest,this.depthWrite=r.depthWrite,this.stencilWriteMask=r.stencilWriteMask,this.stencilFunc=r.stencilFunc,this.stencilRef=r.stencilRef,this.stencilFuncMask=r.stencilFuncMask,this.stencilFail=r.stencilFail,this.stencilZFail=r.stencilZFail,this.stencilZPass=r.stencilZPass,this.stencilWrite=r.stencilWrite;let e=r.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let o=0;o!==i;++o)t[o]=e[o].clone()}return this.clippingPlanes=t,this.clipIntersection=r.clipIntersection,this.clipShadows=r.clipShadows,this.shadowSide=r.shadowSide,this.colorWrite=r.colorWrite,this.precision=r.precision,this.polygonOffset=r.polygonOffset,this.polygonOffsetFactor=r.polygonOffsetFactor,this.polygonOffsetUnits=r.polygonOffsetUnits,this.dithering=r.dithering,this.alphaTest=r.alphaTest,this.alphaToCoverage=r.alphaToCoverage,this.premultipliedAlpha=r.premultipliedAlpha,this.visible=r.visible,this.toneMapped=r.toneMapped,this.userData=JSON.parse(JSON.stringify(r.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(On.prototype,"needsUpdate",{set:function(r){r===!0&&this.version++}});var ja=class extends On{constructor(e){super(),this.type="LineBasicMaterial",this.color=new ot(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}};ja.prototype.isLineBasicMaterial=!0;var Ka=class extends On{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}};Ka.prototype.isMeshBasicMaterial=!0;var Ic=class extends On{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};Ic.prototype.isMeshPhongMaterial=!0;function Lo(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let o=r[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function Zn(r){let e={};for(let t=0;t<r.length;t++){let i=Lo(r[t]);for(let o in i)e[o]=i[o]}return e}var Ax={clone:Lo,merge:Zn};var Tx=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Lx=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Ji=class extends On{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Tx,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let d=this.uniforms[o].value;d&&d.isTexture?t.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[o]={type:"m4",value:d.toArray()}:t.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let i={};for(let o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};Ji.prototype.isShaderMaterial=!0;var Za=class extends On{constructor(e){super(),this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}};Za.prototype.isSpriteMaterial=!0;var Gr=class extends Jt{constructor(){super(),this.type="Group"}};Gr.prototype.isGroup=!0;var Ro=new G,Cp=new G,Ih=new G,ca=new G,Dp=new G,Oh=new G,Fp=new G,da=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new G),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ro)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new G),t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(i).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ro.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ro.copy(this.direction).multiplyScalar(t).add(this.origin),Ro.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Cp.copy(e).add(t).multiplyScalar(.5),Ih.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(Cp);let s=e.distanceTo(t)*.5,d=-this.direction.dot(Ih),f=ca.dot(this.direction),v=-ca.dot(Ih),g=ca.lengthSq(),M=Math.abs(1-d*d),b,_,p,C;if(M>0)if(b=d*v-f,_=d*f-v,C=s*M,b>=0)if(_>=-C)if(_<=C){let R=1/M;b*=R,_*=R,p=b*(b+d*_+2*f)+_*(d*b+_+2*v)+g}else _=s,b=Math.max(0,-(d*_+f)),p=-b*b+_*(_+2*v)+g;else _=-s,b=Math.max(0,-(d*_+f)),p=-b*b+_*(_+2*v)+g;else _<=-C?(b=Math.max(0,-(-d*s+f)),_=b>0?-s:Math.min(Math.max(-s,-v),s),p=-b*b+_*(_+2*v)+g):_<=C?(b=0,_=Math.min(Math.max(-s,-v),s),p=_*(_+2*v)+g):(b=Math.max(0,-(d*s+f)),_=b>0?s:Math.min(Math.max(-s,-v),s),p=-b*b+_*(_+2*v)+g);else _=d>0?-s:s,b=Math.max(0,-(d*_+f)),p=-b*b+_*(_+2*v)+g;return i&&i.copy(this.direction).multiplyScalar(b).add(this.origin),o&&o.copy(Ih).multiplyScalar(_).add(Cp),p}intersectSphere(e,t){Ro.subVectors(e.center,this.origin);let i=Ro.dot(this.direction),o=Ro.dot(Ro)-i*i,s=e.radius*e.radius;if(o>s)return null;let d=Math.sqrt(s-o),f=i-d,v=i+d;return f<0&&v<0?null:f<0?this.at(v,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,s,d,f,v,g=1/this.direction.x,M=1/this.direction.y,b=1/this.direction.z,_=this.origin;return g>=0?(i=(e.min.x-_.x)*g,o=(e.max.x-_.x)*g):(i=(e.max.x-_.x)*g,o=(e.min.x-_.x)*g),M>=0?(s=(e.min.y-_.y)*M,d=(e.max.y-_.y)*M):(s=(e.max.y-_.y)*M,d=(e.min.y-_.y)*M),i>d||s>o||((s>i||i!==i)&&(i=s),(d<o||o!==o)&&(o=d),b>=0?(f=(e.min.z-_.z)*b,v=(e.max.z-_.z)*b):(f=(e.max.z-_.z)*b,v=(e.min.z-_.z)*b),i>v||f>o)||((f>i||i!==i)&&(i=f),(v<o||o!==o)&&(o=v),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Ro)!==null}intersectTriangle(e,t,i,o,s){Dp.subVectors(t,e),Oh.subVectors(i,e),Fp.crossVectors(Dp,Oh);let d=this.direction.dot(Fp),f;if(d>0){if(o)return null;f=1}else if(d<0)f=-1,d=-d;else return null;ca.subVectors(this.origin,e);let v=f*this.direction.dot(Oh.crossVectors(ca,Oh));if(v<0)return null;let g=f*this.direction.dot(Dp.cross(ca));if(g<0||v+g>d)return null;let M=-f*ca.dot(Fp);return M<0?null:this.at(M/d,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var _r=new G,Co=new G,Pp=new G,Do=new G,il=new G,rl=new G,Rx=new G,kp=new G,Np=new G,Ip=new G,ha=class r{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),o=new G),o.subVectors(i,t),_r.subVectors(e,t),o.cross(_r);let s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,i,o,s){_r.subVectors(o,t),Co.subVectors(i,t),Pp.subVectors(e,t);let d=_r.dot(_r),f=_r.dot(Co),v=_r.dot(Pp),g=Co.dot(Co),M=Co.dot(Pp),b=d*g-f*f;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new G),b===0)return s.set(-2,-1,-1);let _=1/b,p=(g*v-f*M)*_,C=(d*M-f*v)*_;return s.set(1-p-C,C,p)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,Do),Do.x>=0&&Do.y>=0&&Do.x+Do.y<=1}static getUV(e,t,i,o,s,d,f,v){return this.getBarycoord(e,t,i,o,Do),v.set(0,0),v.addScaledVector(s,Do.x),v.addScaledVector(d,Do.y),v.addScaledVector(f,Do.z),v}static isFrontFacing(e,t,i,o){return _r.subVectors(i,t),Co.subVectors(e,t),_r.cross(Co).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _r.subVectors(this.c,this.b),Co.subVectors(this.a,this.b),_r.cross(Co).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new G),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new Ti),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,o,s){return r.getUV(e,this.a,this.b,this.c,t,i,o,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new G);let i=this.a,o=this.b,s=this.c,d,f;il.subVectors(o,i),rl.subVectors(s,i),kp.subVectors(e,i);let v=il.dot(kp),g=rl.dot(kp);if(v<=0&&g<=0)return t.copy(i);Np.subVectors(e,o);let M=il.dot(Np),b=rl.dot(Np);if(M>=0&&b<=M)return t.copy(o);let _=v*b-M*g;if(_<=0&&v>=0&&M<=0)return d=v/(v-M),t.copy(i).addScaledVector(il,d);Ip.subVectors(e,s);let p=il.dot(Ip),C=rl.dot(Ip);if(C>=0&&p<=C)return t.copy(s);let R=p*g-v*C;if(R<=0&&g>=0&&C<=0)return f=g/(g-C),t.copy(i).addScaledVector(rl,f);let F=M*C-p*b;if(F<=0&&b-M>=0&&p-C>=0)return Rx.subVectors(s,o),f=(b-M)/(b-M+(p-C)),t.copy(o).addScaledVector(Rx,f);let S=1/(F+R+_);return d=R*S,f=_*S,t.copy(i).addScaledVector(il,d).addScaledVector(rl,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Cx=new Mt,ol=new da,Op=new Ai,ua=new G,fa=new G,pa=new G,Bp=new G,Up=new G,zp=new G,Bh=new G,Uh=new G,zh=new G,Gh=new je,Vh=new je,Hh=new je,Gp=new G,Wh=new G,fi=class extends Jt{constructor(e=new Yt,t=new Ka){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,d=o.length;s<d;s++){let f=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){let i=this.geometry,o=this.material,s=this.matrixWorld;if(o===void 0||(i.boundingSphere===null&&i.computeBoundingSphere(),Op.copy(i.boundingSphere),Op.applyMatrix4(s),e.ray.intersectsSphere(Op)===!1)||(Cx.copy(s).invert(),ol.copy(e.ray).applyMatrix4(Cx),i.boundingBox!==null&&ol.intersectsBox(i.boundingBox)===!1))return;let d;if(i.isBufferGeometry){let f=i.index,v=i.attributes.position,g=i.morphAttributes.position,M=i.morphTargetsRelative,b=i.attributes.uv,_=i.attributes.uv2,p=i.groups,C=i.drawRange;if(f!==null)if(Array.isArray(o))for(let R=0,F=p.length;R<F;R++){let S=p[R],x=o[S.materialIndex],V=Math.max(S.start,C.start),X=Math.min(S.start+S.count,C.start+C.count);for(let q=V,k=X;q<k;q+=3){let Z=f.getX(q),de=f.getX(q+1),he=f.getX(q+2);d=qh(this,x,e,ol,v,g,M,b,_,Z,de,he),d&&(d.faceIndex=Math.floor(q/3),d.face.materialIndex=S.materialIndex,t.push(d))}}else{let R=Math.max(0,C.start),F=Math.min(f.count,C.start+C.count);for(let S=R,x=F;S<x;S+=3){let V=f.getX(S),X=f.getX(S+1),q=f.getX(S+2);d=qh(this,o,e,ol,v,g,M,b,_,V,X,q),d&&(d.faceIndex=Math.floor(S/3),t.push(d))}}else if(v!==void 0)if(Array.isArray(o))for(let R=0,F=p.length;R<F;R++){let S=p[R],x=o[S.materialIndex],V=Math.max(S.start,C.start),X=Math.min(S.start+S.count,C.start+C.count);for(let q=V,k=X;q<k;q+=3){let Z=q,de=q+1,he=q+2;d=qh(this,x,e,ol,v,g,M,b,_,Z,de,he),d&&(d.faceIndex=Math.floor(q/3),d.face.materialIndex=S.materialIndex,t.push(d))}}else{let R=Math.max(0,C.start),F=Math.min(v.count,C.start+C.count);for(let S=R,x=F;S<x;S+=3){let V=S,X=S+1,q=S+2;d=qh(this,o,e,ol,v,g,M,b,_,V,X,q),d&&(d.faceIndex=Math.floor(S/3),t.push(d))}}}else i.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}};fi.prototype.isMesh=!0;function e2(r,e,t,i,o,s,d,f){let v;if(e.side===nn?v=i.intersectTriangle(d,s,o,!0,f):v=i.intersectTriangle(o,s,d,e.side!==Ir,f),v===null)return null;Wh.copy(f),Wh.applyMatrix4(r.matrixWorld);let g=t.ray.origin.distanceTo(Wh);return g<t.near||g>t.far?null:{distance:g,point:Wh.clone(),object:r}}function qh(r,e,t,i,o,s,d,f,v,g,M,b){ua.fromBufferAttribute(o,g),fa.fromBufferAttribute(o,M),pa.fromBufferAttribute(o,b);let _=r.morphTargetInfluences;if(e.morphTargets&&s&&_){Bh.set(0,0,0),Uh.set(0,0,0),zh.set(0,0,0);for(let C=0,R=s.length;C<R;C++){let F=_[C],S=s[C];F!==0&&(Bp.fromBufferAttribute(S,g),Up.fromBufferAttribute(S,M),zp.fromBufferAttribute(S,b),d?(Bh.addScaledVector(Bp,F),Uh.addScaledVector(Up,F),zh.addScaledVector(zp,F)):(Bh.addScaledVector(Bp.sub(ua),F),Uh.addScaledVector(Up.sub(fa),F),zh.addScaledVector(zp.sub(pa),F)))}ua.add(Bh),fa.add(Uh),pa.add(zh)}r.isSkinnedMesh&&e.skinning&&(r.boneTransform(g,ua),r.boneTransform(M,fa),r.boneTransform(b,pa));let p=e2(r,e,t,i,ua,fa,pa,Gp);if(p){f&&(Gh.fromBufferAttribute(f,g),Vh.fromBufferAttribute(f,M),Hh.fromBufferAttribute(f,b),p.uv=ha.getUV(Gp,ua,fa,pa,Gh,Vh,Hh,new je)),v&&(Gh.fromBufferAttribute(v,g),Vh.fromBufferAttribute(v,M),Hh.fromBufferAttribute(v,b),p.uv2=ha.getUV(Gp,ua,fa,pa,Gh,Vh,Hh,new je));let C={a:g,b:M,c:b,normal:new G,materialIndex:0};ha.getNormal(ua,fa,pa,C.normal),p.face=C}return p}var Dx=new Mt,Fx=new Mt,Xh=[],Oc=new fi,Bc=class extends fi{constructor(e,t,i){super(e,t),this.instanceMatrix=new xn(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,o=this.count;if(Oc.geometry=this.geometry,Oc.material=this.material,Oc.material!==void 0)for(let s=0;s<o;s++){this.getMatrixAt(s,Dx),Fx.multiplyMatrices(i,Dx),Oc.matrixWorld=Fx,Oc.raycast(e,Xh);for(let d=0,f=Xh.length;d<f;d++){let v=Xh[d];v.instanceId=s,v.object=this,t.push(v)}Xh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};Bc.prototype.isInstancedMesh=!0;var Px=new G,kx=new G,Nx=new Mt,Vp=new da,Yh=new Ai,Fo=class extends Jt{constructor(e=new Yt,t=new ja){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,i=[0];for(let o=1,s=t.count;o<s;o++)Px.fromBufferAttribute(t,o-1),kx.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Px.distanceTo(kx);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){let i=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yh.copy(i.boundingSphere),Yh.applyMatrix4(o),Yh.radius+=s,e.ray.intersectsSphere(Yh)===!1)return;Nx.copy(o).invert(),Vp.copy(e.ray).applyMatrix4(Nx);let f=s/((this.scale.x+this.scale.y+this.scale.z)/3),v=f*f,g=new G,M=new G,b=new G,_=new G,p=this.isLineSegments?2:1;if(i.isBufferGeometry){let C=i.index,F=i.attributes.position;if(C!==null){let S=Math.max(0,d.start),x=Math.min(C.count,d.start+d.count);for(let V=S,X=x-1;V<X;V+=p){let q=C.getX(V),k=C.getX(V+1);if(g.fromBufferAttribute(F,q),M.fromBufferAttribute(F,k),Vp.distanceSqToSegment(g,M,_,b)>v)continue;_.applyMatrix4(this.matrixWorld);let de=e.ray.origin.distanceTo(_);de<e.near||de>e.far||t.push({distance:de,point:b.clone().applyMatrix4(this.matrixWorld),index:V,face:null,faceIndex:null,object:this})}}else{let S=Math.max(0,d.start),x=Math.min(F.count,d.start+d.count);for(let V=S,X=x-1;V<X;V+=p){if(g.fromBufferAttribute(F,V),M.fromBufferAttribute(F,V+1),Vp.distanceSqToSegment(g,M,_,b)>v)continue;_.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(_);k<e.near||k>e.far||t.push({distance:k,point:b.clone().applyMatrix4(this.matrixWorld),index:V,face:null,faceIndex:null,object:this})}}}else i.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,d=o.length;s<d;s++){let f=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};Fo.prototype.isLine=!0;var Uc=class extends Fo{constructor(e,t){super(e,t),this.type="LineLoop"}};Uc.prototype.isLineLoop=!0;var Ix=new G,Ox=new G,zc=class extends Fo{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,i=[];for(let o=0,s=t.count;o<s;o+=2)Ix.fromBufferAttribute(t,o),Ox.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Ix.distanceTo(Ox);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}};zc.prototype.isLineSegments=!0;var Gc=class extends On{constructor(e){super(),this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}};Gc.prototype.isPointsMaterial=!0;var Bx=new Mt,Hp=new da,jh=new Ai,Kh=new G,Vc=class extends Jt{constructor(e=new Yt,t=new Gc){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jh.copy(i.boundingSphere),jh.applyMatrix4(o),jh.radius+=s,e.ray.intersectsSphere(jh)===!1)return;Bx.copy(o).invert(),Hp.copy(e.ray).applyMatrix4(Bx);let f=s/((this.scale.x+this.scale.y+this.scale.z)/3),v=f*f;if(i.isBufferGeometry){let g=i.index,b=i.attributes.position;if(g!==null){let _=Math.max(0,d.start),p=Math.min(g.count,d.start+d.count);for(let C=_,R=p;C<R;C++){let F=g.getX(C);Kh.fromBufferAttribute(b,F),Ux(Kh,F,v,o,e,t,this)}}else{let _=Math.max(0,d.start),p=Math.min(b.count,d.start+d.count);for(let C=_,R=p;C<R;C++)Kh.fromBufferAttribute(b,C),Ux(Kh,C,v,o,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,d=o.length;s<d;s++){let f=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};Vc.prototype.isPoints=!0;function Ux(r,e,t,i,o,s,d){let f=Hp.distanceSqToPoint(r);if(f<t){let v=new G;Hp.closestPointToPoint(r,v),v.applyMatrix4(i);let g=o.ray.origin.distanceTo(v);if(g<o.near||g>o.far)return;s.push({distance:g,distanceToRay:Math.sqrt(f),point:v,index:e,face:null,object:d})}}var Hc=class r{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mc,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Bi(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let o=0,s=this.stride;o<s;o++)this.array[e+o]=t.array[i+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new r(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};Hc.prototype.isInterleavedBuffer=!0;var An=new G,al=class r{constructor(e,t,i,o){this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=o===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.x=this.getX(t),An.y=this.getY(t),An.z=this.getZ(t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.x=this.getX(t),An.y=this.getY(t),An.z=this.getZ(t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.x=this.getX(t),An.y=this.getY(t),An.z=this.getZ(t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,o){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let o=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let o=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};al.prototype.isInterleavedBufferAttribute=!0;var sl,Wc=new G,ll=new G,cl=new G,dl=new je,qc=new je,Vx=new Mt,Zh=new G,Xc=new G,Jh=new G,zx=new je,Wp=new je,Gx=new je,Yc=class extends Jt{constructor(e){if(super(),this.type="Sprite",sl===void 0){sl=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hc(t,5);sl.setIndex([0,1,2,0,2,3]),sl.setAttribute("position",new al(i,3,0,!1)),sl.setAttribute("uv",new al(i,2,3,!1))}this.geometry=sl,this.material=e!==void 0?e:new Za,this.center=new je(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ll.setFromMatrixScale(this.matrixWorld),Vx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ll.multiplyScalar(-cl.z);let i=this.material.rotation,o,s;i!==0&&(s=Math.cos(i),o=Math.sin(i));let d=this.center;Qh(Zh.set(-.5,-.5,0),cl,d,ll,o,s),Qh(Xc.set(.5,-.5,0),cl,d,ll,o,s),Qh(Jh.set(.5,.5,0),cl,d,ll,o,s),zx.set(0,0),Wp.set(1,0),Gx.set(1,1);let f=e.ray.intersectTriangle(Zh,Xc,Jh,!1,Wc);if(f===null&&(Qh(Xc.set(-.5,.5,0),cl,d,ll,o,s),Wp.set(0,1),f=e.ray.intersectTriangle(Zh,Jh,Xc,!1,Wc),f===null))return;let v=e.ray.origin.distanceTo(Wc);v<e.near||v>e.far||t.push({distance:v,point:Wc.clone(),uv:ha.getUV(Wc,Zh,Xc,Jh,zx,Wp,Gx,new je),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Yc.prototype.isSprite=!0;function Qh(r,e,t,i,o,s){dl.subVectors(r,t).addScalar(.5).multiply(i),o!==void 0?(qc.x=s*dl.x-o*dl.y,qc.y=o*dl.x+s*dl.y):qc.copy(dl),r.copy(e),r.x+=qc.x,r.y+=qc.y,r.applyMatrix4(Vx)}var hl,$h=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hl===void 0&&(hl=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),hl.width=e.width,hl.height=e.height;let i=hl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}};var t2=0,Bn=class r extends Ei{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=ui,o=ui,s=Kn,d=ia,f=Wn,v=ra,g=1,M=aa){super(),Object.defineProperty(this,"id",{value:t2++}),this.uuid=Bi(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=d,this.anisotropy=g,this.format=f,this.internalFormat=null,this.type=v,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=M,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){let o=this.image;if(o.uuid===void 0&&(o.uuid=Bi()),!t&&e.images[o.uuid]===void 0){let s;if(Array.isArray(o)){s=[];for(let d=0,f=o.length;d<f;d++)o[d].isDataTexture?s.push(qp(o[d].image)):s.push(qp(o[d]))}else s=qp(o);e.images[o.uuid]={uuid:o.uuid,url:s}}i.image=o.uuid}return t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qa:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qa:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}};Bn.DEFAULT_IMAGE=void 0;Bn.DEFAULT_MAPPING=ip;Bn.prototype.isTexture=!0;function qp(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?$h.getDataURL(r):r.data?{data:Array.prototype.slice.call(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jc=class extends Bn{constructor(e,t,i,o,s,d,f,v,g,M,b,_){super(null,d,f,v,g,M,o,s,b,_),this.image={data:e||null,width:t||1,height:i||1},this.magFilter=g!==void 0?g:Cn,this.minFilter=M!==void 0?M:Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};jc.prototype.isDataTexture=!0;function eu(){let r=null,e=!1,t=null,i=null;function o(s,d){t(s,d),i=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Hx(r,e){let t=e.isWebGL2,i=new WeakMap;function o(g,M){let b=g.array,_=g.usage,p=r.createBuffer();r.bindBuffer(M,p),r.bufferData(M,b,_),g.onUploadCallback();let C=r.FLOAT;return b instanceof Float32Array?C=r.FLOAT:b instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):b instanceof Uint16Array?g.isFloat16BufferAttribute?t?C=r.HALF_FLOAT:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):C=r.UNSIGNED_SHORT:b instanceof Int16Array?C=r.SHORT:b instanceof Uint32Array?C=r.UNSIGNED_INT:b instanceof Int32Array?C=r.INT:b instanceof Int8Array?C=r.BYTE:b instanceof Uint8Array&&(C=r.UNSIGNED_BYTE),{buffer:p,type:C,bytesPerElement:b.BYTES_PER_ELEMENT,version:g.version}}function s(g,M,b){let _=M.array,p=M.updateRange;r.bindBuffer(b,g),p.count===-1?r.bufferSubData(b,0,_):(t?r.bufferSubData(b,p.offset*_.BYTES_PER_ELEMENT,_,p.offset,p.count):r.bufferSubData(b,p.offset*_.BYTES_PER_ELEMENT,_.subarray(p.offset,p.offset+p.count)),p.count=-1)}function d(g){return g.isInterleavedBufferAttribute&&(g=g.data),i.get(g)}function f(g){g.isInterleavedBufferAttribute&&(g=g.data);let M=i.get(g);M&&(r.deleteBuffer(M.buffer),i.delete(g))}function v(g,M){if(g.isGLBufferAttribute){let _=i.get(g);(!_||_.version<g.version)&&i.set(g,{buffer:g.buffer,type:g.type,bytesPerElement:g.elementSize,version:g.version});return}g.isInterleavedBufferAttribute&&(g=g.data);let b=i.get(g);b===void 0?i.set(g,o(g,M)):b.version<g.version&&(s(b.buffer,g,M),b.version=g.version)}return{get:d,remove:f,update:v}}var ul=class extends Yt{constructor(e=1,t=1,i=1,o=1,s=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:s,depthSegments:d};let f=this;o=Math.floor(o),s=Math.floor(s),d=Math.floor(d);let v=[],g=[],M=[],b=[],_=0,p=0;C("z","y","x",-1,-1,i,t,e,d,s,0),C("z","y","x",1,-1,i,t,-e,d,s,1),C("x","z","y",1,1,e,i,t,o,d,2),C("x","z","y",1,-1,e,i,-t,o,d,3),C("x","y","z",1,-1,e,t,i,o,s,4),C("x","y","z",-1,-1,e,t,-i,o,s,5),this.setIndex(v),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(M,3)),this.setAttribute("uv",new Ut(b,2));function C(R,F,S,x,V,X,q,k,Z,de,he){let xe=X/Z,Y=q/de,ge=X/2,ne=q/2,me=k/2,pe=Z+1,N=de+1,Fe=0,Ve=0,Be=new G;for(let Ye=0;Ye<N;Ye++){let qe=Ye*Y-ne;for(let gt=0;gt<pe;gt++){let Je=gt*xe-ge;Be[R]=Je*x,Be[F]=qe*V,Be[S]=me,g.push(Be.x,Be.y,Be.z),Be[R]=0,Be[F]=0,Be[S]=k>0?1:-1,M.push(Be.x,Be.y,Be.z),b.push(gt/Z),b.push(1-Ye/de),Fe+=1}}for(let Ye=0;Ye<de;Ye++)for(let qe=0;qe<Z;qe++){let gt=_+qe+pe*Ye,Je=_+qe+pe*(Ye+1),te=_+(qe+1)+pe*(Ye+1),Qt=_+(qe+1)+pe*Ye;v.push(gt,Je,Qt),v.push(Je,te,Qt),Ve+=6}f.addGroup(p,Ve,he),p+=Ve,_+=Fe}}};var Wx=`
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif
`;var qx=`
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif
`;var Xx=`
#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif
`;var Yx=`
#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif
`;var jx=`
#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif
`;var Kx=`
vec3 transformed = vec3( position );
`;var Zx=`
vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif
`;var Jx=`
vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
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
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif
`;var Qx=`
#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif
`;var $x=`
#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
`;var ey=`
#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif
`;var ty=`
#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif
`;var ny=`
#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif
`;var iy=`
#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif
`;var ry=`
#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif
`;var oy=`
#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif
`;var ay=`
#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
`;var sy=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
`;var ly=`
#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
`;var cy=`
vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif
`;var dy=`
#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif
`;var hy=`
#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif
`;var uy=`
#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif
`;var fy=`
#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif
`;var py=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var my=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}
`;var gy=`
#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif
`;var vy=`
#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var xy=`
#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif
`;var yy=`
#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif
`;var wy=`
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
`;var by=`
#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif
`;var _y=`
#ifdef USE_FOG
	varying float fogDepth;
#endif
`;var My=`
#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`;var Sy=`
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif
`;var Ey=`
#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}
`;var Ay=`
#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif
`;var Ty=`
#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif
`;var Ly=`
vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif
`;var Ry=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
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
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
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
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif
`;var Cy=`
#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif
`;var Dy=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Fy=`
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)
`;var Py=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var ky=`
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)
`;var Ny=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif
`;var Iy=`
struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
`;var Oy=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif
`;var By=`
#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif
`;var Uy=`
#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif
`;var zy=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif
`;var Gy=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif
`;var Vy=`
#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif
`;var Hy=`
#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif
`;var Wy=`
#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif
`;var qy=`
#ifdef USE_MAP
	uniform sampler2D map;
#endif
`;var Xy=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif
`;var Yy=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif
`;var jy=`
float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif
`;var Ky=`
#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif
`;var Zy=`
#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif
`;var Jy=`
#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif
`;var Qy=`
#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif
`;var $y=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;
`;var ew=`
#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif
`;var tw=`
#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif
`;var nw=`
#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif
`;var iw=`
#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif
`;var rw=`
#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
`;var ow=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}
`;var aw=`
#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif
`;var sw=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;var lw=`
#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif
`;var cw=`
#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif
`;var dw=`
float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif
`;var hw=`
#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif
`;var uw=`
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif
`;var fw=`
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif
`;var pw=`
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
`;var mw=`
float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}
`;var gw=`
#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif
`;var vw=`
#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif
`;var xw=`
#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif
`;var yw=`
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
`;var ww=`
float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif
`;var bw=`
#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif
`;var _w=`
#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
`;var Mw=`
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Sw=`
#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif
`;var Ew=`
#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif
`;var Aw=`
#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif
`;var Tw=`
#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif
`;var Lw=`
#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif
`;var Rw=`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif
`;var Cw=`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif
`;var Dw=`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif
`;var Fw=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif
`;var Pw=`
uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}
`;var kw=`
varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}
`;var Nw=`
#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}
`;var Iw=`
varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}
`;var Ow=`
#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}
`;var Bw=`
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
`;var Uw=`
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}
`;var zw=`
#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
`;var Gw=`
uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}
`;var Vw=`
varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}
`;var Hw=`
uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}
`;var Ww=`
uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}
`;var qw=`
uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var Xw=`
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}
`;var Yw=`
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var jw=`
#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}
`;var Kw=`
#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var Zw=`
#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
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
`;var Jw=`
#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var Qw=`
#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
`;var $w=`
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var eb=`
#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
`;var tb=`
#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var nb=`
#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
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
`;var ib=`
#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}
`;var rb=`
#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}
`;var ob=`
uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}
`;var ab=`
uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
`;var sb=`
uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`;var lb=`
#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}
`;var cb=`
uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`;var db=`
uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
`;var St={alphamap_fragment:Wx,alphamap_pars_fragment:qx,alphatest_fragment:Xx,aomap_fragment:Yx,aomap_pars_fragment:jx,begin_vertex:Kx,beginnormal_vertex:Zx,bsdfs:Jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ty,clipping_planes_vertex:ny,color_fragment:iy,color_pars_fragment:ry,color_pars_vertex:oy,color_vertex:ay,common:sy,cube_uv_reflection_fragment:ly,defaultnormal_vertex:cy,displacementmap_pars_vertex:dy,displacementmap_vertex:hy,emissivemap_fragment:uy,emissivemap_pars_fragment:fy,encodings_fragment:py,encodings_pars_fragment:my,envmap_fragment:gy,envmap_common_pars_fragment:vy,envmap_pars_fragment:xy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Cy,envmap_vertex:wy,fog_vertex:by,fog_pars_vertex:_y,fog_fragment:My,fog_pars_fragment:Sy,gradientmap_pars_fragment:Ey,lightmap_fragment:Ay,lightmap_pars_fragment:Ty,lights_lambert_vertex:Ly,lights_pars_begin:Ry,lights_toon_fragment:Dy,lights_toon_pars_fragment:Fy,lights_phong_fragment:Py,lights_phong_pars_fragment:ky,lights_physical_fragment:Ny,lights_physical_pars_fragment:Iy,lights_fragment_begin:Oy,lights_fragment_maps:By,lights_fragment_end:Uy,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:Gy,logdepthbuf_pars_vertex:Vy,logdepthbuf_vertex:Hy,map_fragment:Wy,map_pars_fragment:qy,map_particle_fragment:Xy,map_particle_pars_fragment:Yy,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Ky,morphnormal_vertex:Zy,morphtarget_pars_vertex:Jy,morphtarget_vertex:Qy,normal_fragment_begin:$y,normal_fragment_maps:ew,normalmap_pars_fragment:tw,clearcoat_normal_fragment_begin:nw,clearcoat_normal_fragment_maps:iw,clearcoat_pars_fragment:rw,packing:ow,premultiplied_alpha_fragment:aw,project_vertex:sw,dithering_fragment:lw,dithering_pars_fragment:cw,roughnessmap_fragment:dw,roughnessmap_pars_fragment:hw,shadowmap_pars_fragment:uw,shadowmap_pars_vertex:fw,shadowmap_vertex:pw,shadowmask_pars_fragment:mw,skinbase_vertex:gw,skinning_pars_vertex:vw,skinning_vertex:xw,skinnormal_vertex:yw,specularmap_fragment:ww,specularmap_pars_fragment:bw,tonemapping_fragment:_w,tonemapping_pars_fragment:Mw,transmissionmap_fragment:Sw,transmissionmap_pars_fragment:Ew,uv_pars_fragment:Aw,uv_pars_vertex:Tw,uv_vertex:Lw,uv2_pars_fragment:Rw,uv2_pars_vertex:Cw,uv2_vertex:Dw,worldpos_vertex:Fw,background_frag:Pw,background_vert:kw,cube_frag:Nw,cube_vert:Iw,depth_frag:Ow,depth_vert:Bw,distanceRGBA_frag:Uw,distanceRGBA_vert:zw,equirect_frag:Gw,equirect_vert:Vw,linedashed_frag:Hw,linedashed_vert:Ww,meshbasic_frag:qw,meshbasic_vert:Xw,meshlambert_frag:Yw,meshlambert_vert:jw,meshmatcap_frag:Kw,meshmatcap_vert:Zw,meshtoon_frag:Jw,meshtoon_vert:Qw,meshphong_frag:$w,meshphong_vert:eb,meshphysical_frag:tb,meshphysical_vert:nb,normal_frag:ib,normal_vert:rb,points_frag:ob,points_vert:ab,shadow_frag:sb,shadow_vert:lb,sprite_frag:cb,sprite_vert:db};var ze={common:{diffuse:{value:new ot(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new Rn},uv2Transform:{value:new Rn},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Rn}},sprite:{diffuse:{value:new ot(15658734)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Rn}}};var Qi={basic:{uniforms:Zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.fog,ze.lights,{emissive:{value:new ot(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Zn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Zn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ot(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Zn([ze.points,ze.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Zn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Zn([ze.common,ze.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:St.normal_vert,fragmentShader:St.normal_frag},sprite:{uniforms:Zn([ze.sprite,ze.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Rn},t2D:{value:null}},vertexShader:St.background_vert,fragmentShader:St.background_frag},cube:{uniforms:Zn([ze.envmap,{opacity:{value:1}}]),vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Zn([ze.common,ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Zn([ze.lights,ze.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Qi.physical={uniforms:Zn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new je(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new ot(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};function hb(r,e,t,i,o){let s=new ot(0),d=0,f,v,g=null,M=0,b=null;function _(C,R,F,S){let x=R.isScene===!0?R.background:null;x&&x.isTexture&&(x=e.get(x));let V=r.xr,X=V.getSession&&V.getSession();X&&X.environmentBlendMode==="additive"&&(x=null),x===null?p(s,d):x&&x.isColor&&(p(x,1),S=!0),(r.autoClear||S)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ws)?(v===void 0&&(v=new fi(new ul(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:Lo(Qi.cube.uniforms),vertexShader:Qi.cube.vertexShader,fragmentShader:Qi.cube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(q,k,Z){this.matrixWorld.copyPosition(Z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(v)),v.material.uniforms.envMap.value=x,v.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x._needsFlipEnvMap?-1:1,(g!==x||M!==x.version||b!==r.toneMapping)&&(v.material.needsUpdate=!0,g=x,M=x.version,b=r.toneMapping),C.unshift(v,v.geometry,v.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new fi(new el(2,2),new Ji({name:"BackgroundMaterial",uniforms:Lo(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=x,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||M!==x.version||b!==r.toneMapping)&&(f.material.needsUpdate=!0,g=x,M=x.version,b=r.toneMapping),C.unshift(f,f.geometry,f.material,0,0,null))}function p(C,R){t.buffers.color.setClear(C.r,C.g,C.b,R,o)}return{getClearColor:function(){return s},setClearColor:function(C,R=1){s.set(C),d=R,p(s,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,p(s,d)},render:_}}function ub(r,e,t,i){let o=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),d=i.isWebGL2||s!==null,f={},v=R(null),g=v;function M(ne,me,pe,N,Fe){let Ve=!1;if(d){let Be=C(N,pe,me);g!==Be&&(g=Be,_(g.object)),Ve=F(N,Fe),Ve&&S(N,Fe)}else{let Be=me.wireframe===!0;(g.geometry!==N.id||g.program!==pe.id||g.wireframe!==Be)&&(g.geometry=N.id,g.program=pe.id,g.wireframe=Be,Ve=!0)}ne.isInstancedMesh===!0&&(Ve=!0),Fe!==null&&t.update(Fe,r.ELEMENT_ARRAY_BUFFER),Ve&&(Z(ne,me,pe,N),Fe!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Fe).buffer))}function b(){return i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function _(ne){return i.isWebGL2?r.bindVertexArray(ne):s.bindVertexArrayOES(ne)}function p(ne){return i.isWebGL2?r.deleteVertexArray(ne):s.deleteVertexArrayOES(ne)}function C(ne,me,pe){let N=pe.wireframe===!0,Fe=f[ne.id];Fe===void 0&&(Fe={},f[ne.id]=Fe);let Ve=Fe[me.id];Ve===void 0&&(Ve={},Fe[me.id]=Ve);let Be=Ve[N];return Be===void 0&&(Be=R(b()),Ve[N]=Be),Be}function R(ne){let me=[],pe=[],N=[];for(let Fe=0;Fe<o;Fe++)me[Fe]=0,pe[Fe]=0,N[Fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:me,enabledAttributes:pe,attributeDivisors:N,object:ne,attributes:{},index:null}}function F(ne,me){let pe=g.attributes,N=ne.attributes,Fe=0;for(let Ve in N){let Be=pe[Ve],Ye=N[Ve];if(Be===void 0||Be.attribute!==Ye||Be.data!==Ye.data)return!0;Fe++}return g.attributesNum!==Fe||g.index!==me}function S(ne,me){let pe={},N=ne.attributes,Fe=0;for(let Ve in N){let Be=N[Ve],Ye={};Ye.attribute=Be,Be.data&&(Ye.data=Be.data),pe[Ve]=Ye,Fe++}g.attributes=pe,g.attributesNum=Fe,g.index=me}function x(){let ne=g.newAttributes;for(let me=0,pe=ne.length;me<pe;me++)ne[me]=0}function V(ne){X(ne,0)}function X(ne,me){let pe=g.newAttributes,N=g.enabledAttributes,Fe=g.attributeDivisors;pe[ne]=1,N[ne]===0&&(r.enableVertexAttribArray(ne),N[ne]=1),Fe[ne]!==me&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](ne,me),Fe[ne]=me)}function q(){let ne=g.newAttributes,me=g.enabledAttributes;for(let pe=0,N=me.length;pe<N;pe++)me[pe]!==ne[pe]&&(r.disableVertexAttribArray(pe),me[pe]=0)}function k(ne,me,pe,N,Fe,Ve){i.isWebGL2===!0&&(pe===r.INT||pe===r.UNSIGNED_INT)?r.vertexAttribIPointer(ne,me,pe,Fe,Ve):r.vertexAttribPointer(ne,me,pe,N,Fe,Ve)}function Z(ne,me,pe,N){if(i.isWebGL2===!1&&(ne.isInstancedMesh||N.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let Fe=N.attributes,Ve=pe.getAttributes(),Be=me.defaultAttributeValues;for(let Ye in Ve){let qe=Ve[Ye];if(qe>=0){let gt=Fe[Ye];if(gt!==void 0){let Je=gt.normalized,te=gt.itemSize,Qt=t.get(gt);if(Qt===void 0)continue;let yt=Qt.buffer,Ct=Qt.type,lt=Qt.bytesPerElement;if(gt.isInterleavedBufferAttribute){let wt=gt.data,vt=wt.stride,jt=gt.offset;wt&&wt.isInstancedInterleavedBuffer?(X(qe,wt.meshPerAttribute),N._maxInstanceCount===void 0&&(N._maxInstanceCount=wt.meshPerAttribute*wt.count)):V(qe),r.bindBuffer(r.ARRAY_BUFFER,yt),k(qe,te,Ct,Je,vt*lt,jt*lt)}else gt.isInstancedBufferAttribute?(X(qe,gt.meshPerAttribute),N._maxInstanceCount===void 0&&(N._maxInstanceCount=gt.meshPerAttribute*gt.count)):V(qe),r.bindBuffer(r.ARRAY_BUFFER,yt),k(qe,te,Ct,Je,0,0)}else if(Ye==="instanceMatrix"){let Je=t.get(ne.instanceMatrix);if(Je===void 0)continue;let te=Je.buffer,Qt=Je.type;X(qe+0,1),X(qe+1,1),X(qe+2,1),X(qe+3,1),r.bindBuffer(r.ARRAY_BUFFER,te),r.vertexAttribPointer(qe+0,4,Qt,!1,64,0),r.vertexAttribPointer(qe+1,4,Qt,!1,64,16),r.vertexAttribPointer(qe+2,4,Qt,!1,64,32),r.vertexAttribPointer(qe+3,4,Qt,!1,64,48)}else if(Ye==="instanceColor"){let Je=t.get(ne.instanceColor);if(Je===void 0)continue;let te=Je.buffer,Qt=Je.type;X(qe,1),r.bindBuffer(r.ARRAY_BUFFER,te),r.vertexAttribPointer(qe,3,Qt,!1,12,0)}else if(Be!==void 0){let Je=Be[Ye];if(Je!==void 0)switch(Je.length){case 2:r.vertexAttrib2fv(qe,Je);break;case 3:r.vertexAttrib3fv(qe,Je);break;case 4:r.vertexAttrib4fv(qe,Je);break;default:r.vertexAttrib1fv(qe,Je)}}}}q()}function de(){Y();for(let ne in f){let me=f[ne];for(let pe in me){let N=me[pe];for(let Fe in N)p(N[Fe].object),delete N[Fe];delete me[pe]}delete f[ne]}}function he(ne){if(f[ne.id]===void 0)return;let me=f[ne.id];for(let pe in me){let N=me[pe];for(let Fe in N)p(N[Fe].object),delete N[Fe];delete me[pe]}delete f[ne.id]}function xe(ne){for(let me in f){let pe=f[me];if(pe[ne.id]===void 0)continue;let N=pe[ne.id];for(let Fe in N)p(N[Fe].object),delete N[Fe];delete pe[ne.id]}}function Y(){ge(),g!==v&&(g=v,_(g.object))}function ge(){v.geometry=null,v.program=null,v.wireframe=!1}return{setup:M,reset:Y,resetDefaultState:ge,dispose:de,releaseStatesOfGeometry:he,releaseStatesOfProgram:xe,initAttributes:x,enableAttribute:V,disableUnusedAttributes:q}}function fb(r,e,t,i){let o=i.isWebGL2,s;function d(g){s=g}function f(g,M){r.drawArrays(s,g,M),t.update(M,s,1)}function v(g,M,b){if(b===0)return;let _,p;if(o)_=r,p="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[p](s,g,M,b),t.update(M,s,b)}this.setMode=d,this.render=f,this.renderInstances=v}function pb(r,e,t){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(k){if(k==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=typeof WebGL2RenderingContext!="undefined"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext!="undefined"&&r instanceof WebGL2ComputeRenderingContext,f=t.precision!==void 0?t.precision:"highp",v=s(f);v!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);let g=t.logarithmicDepthBuffer===!0,M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),C=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),F=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=b>0,V=d||e.has("OES_texture_float"),X=x&&V,q=d?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:d,getMaxAnisotropy:o,getMaxPrecision:s,precision:f,logarithmicDepthBuffer:g,maxTextures:M,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:p,maxAttributes:C,maxVertexUniforms:R,maxVaryings:F,maxFragmentUniforms:S,vertexTextures:x,floatFragmentTextures:V,floatVertexTextures:X,maxSamples:q}}function mb(r){let e=this,t=null,i=0,o=!1,s=!1,d=new Ti,f=new Rn,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(b,_,p){let C=b.length!==0||_||i!==0||o;return o=_,t=M(b,p,0),i=b.length,C},this.beginShadows=function(){s=!0,M(null)},this.endShadows=function(){s=!1,g()},this.setState=function(b,_,p){let C=b.clippingPlanes,R=b.clipIntersection,F=b.clipShadows,S=r.get(b);if(!o||C===null||C.length===0||s&&!F)s?M(null):g();else{let x=s?0:i,V=x*4,X=S.clippingState||null;v.value=X,X=M(C,_,V,p);for(let q=0;q!==V;++q)X[q]=t[q];S.clippingState=X,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=x}};function g(){v.value!==t&&(v.value=t,v.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function M(b,_,p,C){let R=b!==null?b.length:0,F=null;if(R!==0){if(F=v.value,C!==!0||F===null){let S=p+R*4,x=_.matrixWorldInverse;f.getNormalMatrix(x),(F===null||F.length<S)&&(F=new Float32Array(S));for(let V=0,X=p;V!==R;++V,X+=4)d.copy(b[V]).applyMatrix4(x,f),d.normal.toArray(F,X),F[X+3]=d.constant}v.value=F,v.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,F}}var Mr=class extends Ei{constructor(e,t,i){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),i=i||{},this.texture=new Bn(void 0,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Kn,this.depthBuffer=i.depthBuffer!==void 0?i.depthBuffer:!0,this.stencilBuffer=i.stencilBuffer!==void 0?i.stencilBuffer:!1,this.depthTexture=i.depthTexture!==void 0?i.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};Mr.prototype.isWebGLRenderTarget=!0;var fl=90,pl=1,tu=class extends Jt{constructor(e,t,i){if(super(),this.type="CubeCamera",i.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=i;let o=new In(fl,pl,e,t);o.layers=this.layers,o.up.set(0,-1,0),o.lookAt(new G(1,0,0)),this.add(o);let s=new In(fl,pl,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new G(-1,0,0)),this.add(s);let d=new In(fl,pl,e,t);d.layers=this.layers,d.up.set(0,0,1),d.lookAt(new G(0,1,0)),this.add(d);let f=new In(fl,pl,e,t);f.layers=this.layers,f.up.set(0,0,-1),f.lookAt(new G(0,-1,0)),this.add(f);let v=new In(fl,pl,e,t);v.layers=this.layers,v.up.set(0,-1,0),v.lookAt(new G(0,0,1)),this.add(v);let g=new In(fl,pl,e,t);g.layers=this.layers,g.up.set(0,-1,0),g.lookAt(new G(0,0,-1)),this.add(g)}update(e,t){this.parent===null&&this.updateMatrixWorld();let i=this.renderTarget,[o,s,d,f,v,g]=this.children,M=e.xr.enabled,b=e.getRenderTarget();e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0),e.render(t,o),e.setRenderTarget(i,1),e.render(t,s),e.setRenderTarget(i,2),e.render(t,d),e.setRenderTarget(i,3),e.render(t,f),e.setRenderTarget(i,4),e.render(t,v),i.texture.generateMipmaps=_,e.setRenderTarget(i,5),e.render(t,g),e.setRenderTarget(b),e.xr.enabled=M}};var Ja=class extends Bn{constructor(e,t,i,o,s,d,f,v,g,M){e=e!==void 0?e:[],t=t!==void 0?t:Hs,f=f!==void 0?f:oa,super(e,t,i,o,s,d,f,v,g,M),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};Ja.prototype.isCubeTexture=!0;var Kc=class extends Mr{constructor(e,t,i){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=i),super(e,e,t),t=t||{},this.texture=new Ja(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Wn,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ul(5,5,5),s=new Ji({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:Or});s.uniforms.tEquirect.value=t;let d=new fi(o,s),f=t.minFilter;return t.minFilter===ia&&(t.minFilter=Kn),new tu(1,10,this).update(e,d),t.minFilter=f,d.geometry.dispose(),d.material.dispose(),this}clear(e,t,i,o){let s=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,i,o);e.setRenderTarget(s)}};Kc.prototype.isWebGLCubeRenderTarget=!0;function gb(r){let e=new WeakMap;function t(d,f){return f===rp?d.mapping=Hs:f===op&&(d.mapping=vc),d}function i(d){if(d&&d.isTexture){let f=d.mapping;if(f===rp||f===op)if(e.has(d)){let v=e.get(d).texture;return t(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let g=r.getRenderTarget(),M=new Kc(v.height/2);return M.fromEquirectangularTexture(r,d),e.set(d,M),r.setRenderTarget(g),d.addEventListener("dispose",o),t(M.texture,d.mapping)}else return null}}return d}function o(d){let f=d.target;f.removeEventListener("dispose",o);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function vb(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(i){let o=t(i);return o===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function xb(r,e,t,i){let o={},s=new WeakMap;function d(b){let _=b.target;_.index!==null&&e.remove(_.index);for(let C in _.attributes)e.remove(_.attributes[C]);_.removeEventListener("dispose",d),delete o[_.id];let p=s.get(_);p&&(e.remove(p),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function f(b,_){return o[_.id]===!0||(_.addEventListener("dispose",d),o[_.id]=!0,t.memory.geometries++),_}function v(b){let _=b.attributes;for(let C in _)e.update(_[C],r.ARRAY_BUFFER);let p=b.morphAttributes;for(let C in p){let R=p[C];for(let F=0,S=R.length;F<S;F++)e.update(R[F],r.ARRAY_BUFFER)}}function g(b){let _=[],p=b.index,C=b.attributes.position,R=0;if(p!==null){let x=p.array;R=p.version;for(let V=0,X=x.length;V<X;V+=3){let q=x[V+0],k=x[V+1],Z=x[V+2];_.push(q,k,k,Z,Z,q)}}else{let x=C.array;R=C.version;for(let V=0,X=x.length/3-1;V<X;V+=3){let q=V+0,k=V+1,Z=V+2;_.push(q,k,k,Z,Z,q)}}let F=new(Rh(_)>65535?js:Ys)(_,1);F.version=R;let S=s.get(b);S&&e.remove(S),s.set(b,F)}function M(b){let _=s.get(b);if(_){let p=b.index;p!==null&&_.version<p.version&&g(b)}else g(b);return s.get(b)}return{get:f,update:v,getWireframeAttribute:M}}function yb(r,e,t,i){let o=i.isWebGL2,s;function d(_){s=_}let f,v;function g(_){f=_.type,v=_.bytesPerElement}function M(_,p){r.drawElements(s,p,f,_*v),t.update(p,s,1)}function b(_,p,C){if(C===0)return;let R,F;if(o)R=r,F="drawElementsInstanced";else if(R=e.get("ANGLE_instanced_arrays"),F="drawElementsInstancedANGLE",R===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}R[F](s,p,f,_*v,C),t.update(p,s,C)}this.setMode=d,this.setIndex=g,this.render=M,this.renderInstances=b}function wb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,f){switch(t.calls++,d){case r.TRIANGLES:t.triangles+=f*(s/3);break;case r.LINES:t.lines+=f*(s/2);break;case r.LINE_STRIP:t.lines+=f*(s-1);break;case r.LINE_LOOP:t.lines+=f*s;break;case r.POINTS:t.points+=f*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function n2(r,e){return r[0]-e[0]}function i2(r,e){return Math.abs(e[1])-Math.abs(r[1])}function bb(r){let e={},t=new Float32Array(8),i=[];for(let s=0;s<8;s++)i[s]=[s,0];function o(s,d,f,v){let g=s.morphTargetInfluences,M=g===void 0?0:g.length,b=e[d.id];if(b===void 0){b=[];for(let F=0;F<M;F++)b[F]=[F,0];e[d.id]=b}for(let F=0;F<M;F++){let S=b[F];S[0]=F,S[1]=g[F]}b.sort(i2);for(let F=0;F<8;F++)F<M&&b[F][1]?(i[F][0]=b[F][0],i[F][1]=b[F][1]):(i[F][0]=Number.MAX_SAFE_INTEGER,i[F][1]=0);i.sort(n2);let _=f.morphTargets&&d.morphAttributes.position,p=f.morphNormals&&d.morphAttributes.normal,C=0;for(let F=0;F<8;F++){let S=i[F],x=S[0],V=S[1];x!==Number.MAX_SAFE_INTEGER&&V?(_&&d.getAttribute("morphTarget"+F)!==_[x]&&d.setAttribute("morphTarget"+F,_[x]),p&&d.getAttribute("morphNormal"+F)!==p[x]&&d.setAttribute("morphNormal"+F,p[x]),t[F]=V,C+=V):(_&&d.hasAttribute("morphTarget"+F)===!0&&d.deleteAttribute("morphTarget"+F),p&&d.hasAttribute("morphNormal"+F)===!0&&d.deleteAttribute("morphNormal"+F),t[F]=0)}let R=d.morphTargetsRelative?1:1-C;v.getUniforms().setValue(r,"morphTargetBaseInfluence",R),v.getUniforms().setValue(r,"morphTargetInfluences",t)}return{update:o}}function _b(r,e,t,i){let o=new WeakMap;function s(v){let g=i.render.frame,M=v.geometry,b=e.get(v,M);return o.get(b)!==g&&(e.update(b),o.set(b,g)),v.isInstancedMesh&&(v.hasEventListener("dispose",f)===!1&&v.addEventListener("dispose",f),t.update(v.instanceMatrix,r.ARRAY_BUFFER),v.instanceColor!==null&&t.update(v.instanceColor,r.ARRAY_BUFFER)),b}function d(){o=new WeakMap}function f(v){let g=v.target;g.removeEventListener("dispose",f),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:s,dispose:d}}var Zc=class extends Bn{constructor(e=null,t=1,i=1,o=1){super(null),this.image={data:e,width:t,height:i,depth:o},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};Zc.prototype.isDataTexture2DArray=!0;var Jc=class extends Bn{constructor(e=null,t=1,i=1,o=1){super(null),this.image={data:e,width:t,height:i,depth:o},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};Jc.prototype.isDataTexture3D=!0;var Rb=new Bn,r2=new Zc,o2=new Jc,Cb=new Ja,Mb=[],Sb=[],Eb=new Float32Array(16),Ab=new Float32Array(9),Tb=new Float32Array(4);function ml(r,e,t){let i=r[0];if(i<=0||i>0)return r;let o=e*t,s=Mb[o];if(s===void 0&&(s=new Float32Array(o),Mb[o]=s),e!==0){i.toArray(s,0);for(let d=1,f=0;d!==e;++d)f+=t,r[d].toArray(s,f)}return s}function pi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ti(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Db(r,e){let t=Sb[e];t===void 0&&(t=new Int32Array(e),Sb[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function a2(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function s2(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;r.uniform2fv(this.addr,e),ti(t,e)}}function l2(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pi(t,e))return;r.uniform3fv(this.addr,e),ti(t,e)}}function c2(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;r.uniform4fv(this.addr,e),ti(t,e)}}function d2(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(pi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ti(t,e)}else{if(pi(t,i))return;Tb.set(i),r.uniformMatrix2fv(this.addr,!1,Tb),ti(t,i)}}function h2(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(pi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ti(t,e)}else{if(pi(t,i))return;Ab.set(i),r.uniformMatrix3fv(this.addr,!1,Ab),ti(t,i)}}function u2(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(pi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ti(t,e)}else{if(pi(t,i))return;Eb.set(i),r.uniformMatrix4fv(this.addr,!1,Eb),ti(t,i)}}function f2(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function p2(r,e){let t=this.cache;pi(t,e)||(r.uniform2iv(this.addr,e),ti(t,e))}function m2(r,e){let t=this.cache;pi(t,e)||(r.uniform3iv(this.addr,e),ti(t,e))}function g2(r,e){let t=this.cache;pi(t,e)||(r.uniform4iv(this.addr,e),ti(t,e))}function v2(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function x2(r,e){let t=this.cache;pi(t,e)||(r.uniform2uiv(this.addr,e),ti(t,e))}function y2(r,e){let t=this.cache;pi(t,e)||(r.uniform3uiv(this.addr,e),ti(t,e))}function w2(r,e){let t=this.cache;pi(t,e)||(r.uniform4uiv(this.addr,e),ti(t,e))}function b2(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.safeSetTexture2D(e||Rb,o)}function _2(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||o2,o)}function M2(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.safeSetTextureCube(e||Cb,o)}function S2(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||r2,o)}function E2(r){switch(r){case 5126:return a2;case 35664:return s2;case 35665:return l2;case 35666:return c2;case 35674:return d2;case 35675:return h2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return v2;case 36294:return x2;case 36295:return y2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}function A2(r,e){r.uniform1fv(this.addr,e)}function T2(r,e){let t=ml(e,this.size,2);r.uniform2fv(this.addr,t)}function L2(r,e){let t=ml(e,this.size,3);r.uniform3fv(this.addr,t)}function R2(r,e){let t=ml(e,this.size,4);r.uniform4fv(this.addr,t)}function C2(r,e){let t=ml(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function D2(r,e){let t=ml(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function F2(r,e){let t=ml(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function P2(r,e){r.uniform1iv(this.addr,e)}function k2(r,e){r.uniform2iv(this.addr,e)}function N2(r,e){r.uniform3iv(this.addr,e)}function I2(r,e){r.uniform4iv(this.addr,e)}function O2(r,e){r.uniform1uiv(this.addr,e)}function B2(r,e){r.uniform2uiv(this.addr,e)}function U2(r,e){r.uniform3uiv(this.addr,e)}function z2(r,e){r.uniform4uiv(this.addr,e)}function G2(r,e,t){let i=e.length,o=Db(t,i);r.uniform1iv(this.addr,o);for(let s=0;s!==i;++s)t.safeSetTexture2D(e[s]||Rb,o[s])}function V2(r,e,t){let i=e.length,o=Db(t,i);r.uniform1iv(this.addr,o);for(let s=0;s!==i;++s)t.safeSetTextureCube(e[s]||Cb,o[s])}function H2(r){switch(r){case 5126:return A2;case 35664:return T2;case 35665:return L2;case 35666:return R2;case 35674:return C2;case 35675:return D2;case 35676:return F2;case 5124:case 35670:return P2;case 35667:case 35671:return k2;case 35668:case 35672:return N2;case 35669:case 35673:return I2;case 5125:return O2;case 36294:return B2;case 36295:return U2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35680:case 36300:case 36308:case 36293:return V2}}function W2(r,e,t){this.id=r,this.addr=t,this.cache=[],this.setValue=E2(e.type)}function Fb(r,e,t){this.id=r,this.addr=t,this.cache=[],this.size=e.size,this.setValue=H2(e.type)}Fb.prototype.updateCache=function(r){let e=this.cache;r instanceof Float32Array&&e.length!==r.length&&(this.cache=new Float32Array(r.length)),ti(e,r)};function Pb(r){this.id=r,this.seq=[],this.map={}}Pb.prototype.setValue=function(r,e,t){let i=this.seq;for(let o=0,s=i.length;o!==s;++o){let d=i[o];d.setValue(r,e[d.id],t)}};var Xp=/(\w+)(\])?(\[|\.)?/g;function Lb(r,e){r.seq.push(e),r.map[e.id]=e}function q2(r,e,t){let i=r.name,o=i.length;for(Xp.lastIndex=0;;){let s=Xp.exec(i),d=Xp.lastIndex,f=s[1],v=s[2]==="]",g=s[3];if(v&&(f=f|0),g===void 0||g==="["&&d+2===o){Lb(t,g===void 0?new W2(f,r,e):new Fb(f,r,e));break}else{let b=t.map[f];b===void 0&&(b=new Pb(f),Lb(t,b)),t=b}}}function Vr(r,e){this.seq=[],this.map={};let t=r.getProgramParameter(e,r.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let o=r.getActiveUniform(e,i),s=r.getUniformLocation(e,o.name);q2(o,s,this)}}Vr.prototype.setValue=function(r,e,t,i){let o=this.map[e];o!==void 0&&o.setValue(r,t,i)};Vr.prototype.setOptional=function(r,e,t){let i=e[t];i!==void 0&&this.setValue(r,t,i)};Vr.upload=function(r,e,t,i){for(let o=0,s=e.length;o!==s;++o){let d=e[o],f=t[d.id];f.needsUpdate!==!1&&d.setValue(r,f.value,i)}};Vr.seqWithValue=function(r,e){let t=[];for(let i=0,o=r.length;i!==o;++i){let s=r[i];s.id in e&&t.push(s)}return t};function Yp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var X2=0;function Y2(r){let e=r.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Ub(r){switch(r){case aa:return["Linear","( value )"];case _h:return["sRGB","( value )"];case dx:return["RGBE","( value )"];case ux:return["RGBM","( value, 7.0 )"];case fx:return["RGBM","( value, 16.0 )"];case px:return["RGBD","( value, 256.0 )"];case cx:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case hx:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function kb(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(i&&o==="")return"";let s=r.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+o+Y2(s)}function Qc(r,e){let t=Ub(e);return"vec4 "+r+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function j2(r,e){let t=Ub(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function K2(r,e){let t;switch(e){case uv:t="Linear";break;case fv:t="Reinhard";break;case pv:t="OptimizedCineon";break;case mv:t="ACESFilmic";break;case gv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Z2(r){return[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($c).join(`
`)}function J2(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Q2(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){let d=r.getActiveAttrib(e,o).name;t[d]=r.getAttribLocation(e,d)}return t}function $c(r){return r!==""}function Nb(r,e){return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ib(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jp(r){return r.replace($2,eA)}function eA(r,e){let t=St[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return jp(t)}var tA=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,nA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ob(r){return r.replace(nA,zb).replace(tA,iA)}function iA(r,e,t,i){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),zb(r,e,t,i)}function zb(r,e,t,i){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Bb(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Xg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ha&&(e="SHADOWMAP_TYPE_VSM"),e}function oA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Hs:case vc:e="ENVMAP_TYPE_CUBE";break;case Ws:case xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case vc:case xc:e="ENVMAP_MODE_REFRACTION";break}return e}function sA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Vs:e="ENVMAP_BLENDING_MULTIPLY";break;case dv:e="ENVMAP_BLENDING_MIX";break;case hv:e="ENVMAP_BLENDING_ADD";break}return e}function Gb(r,e,t,i){let o=r.getContext(),s=t.defines,d=t.vertexShader,f=t.fragmentShader,v=rA(t),g=oA(t),M=aA(t),b=sA(t),_=r.gammaFactor>0?r.gammaFactor:1,p=t.isWebGL2?"":Z2(t),C=J2(s),R=o.createProgram(),F,S,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=[C].filter($c).join(`
`),F.length>0&&(F+=`
`),S=[p,C].filter($c).join(`
`),S.length>0&&(S+=`
`)):(F=[Bb(t),"#define SHADER_NAME "+t.shaderName,C,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+_,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($c).join(`
`),S=[p,Bb(t),"#define SHADER_NAME "+t.shaderName,C,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+M:"",t.envMap?"#define "+b:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==na?"#define TONE_MAPPING":"",t.toneMapping!==na?St.tonemapping_pars_fragment:"",t.toneMapping!==na?K2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",St.encodings_pars_fragment,t.map?Qc("mapTexelToLinear",t.mapEncoding):"",t.matcap?Qc("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?Qc("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?Qc("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?Qc("lightMapTexelToLinear",t.lightMapEncoding):"",j2("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($c).join(`
`)),d=jp(d),d=Nb(d,t),d=Ib(d,t),f=jp(f),f=Nb(f,t),f=Ib(f,t),d=Ob(d),f=Ob(f),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,F=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,S=["#define varying in",t.glslVersion===xp?"":"out highp vec4 pc_fragColor;",t.glslVersion===xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let V=x+F+d,X=x+S+f,q=Yp(o,o.VERTEX_SHADER,V),k=Yp(o,o.FRAGMENT_SHADER,X);if(o.attachShader(R,q),o.attachShader(R,k),t.index0AttributeName!==void 0?o.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(R,0,"position"),o.linkProgram(R),r.debug.checkShaderErrors){let he=o.getProgramInfoLog(R).trim(),xe=o.getShaderInfoLog(q).trim(),Y=o.getShaderInfoLog(k).trim(),ge=!0,ne=!0;if(o.getProgramParameter(R,o.LINK_STATUS)===!1){ge=!1;let me=kb(o,q,"vertex"),pe=kb(o,k,"fragment");console.error("THREE.WebGLProgram: shader error: ",o.getError(),"gl.VALIDATE_STATUS",o.getProgramParameter(R,o.VALIDATE_STATUS),"gl.getProgramInfoLog",he,me,pe)}else he!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",he):(xe===""||Y==="")&&(ne=!1);ne&&(this.diagnostics={runnable:ge,programLog:he,vertexShader:{log:xe,prefix:F},fragmentShader:{log:Y,prefix:S}})}o.deleteShader(q),o.deleteShader(k);let Z;this.getUniforms=function(){return Z===void 0&&(Z=new Vr(o,R)),Z};let de;return this.getAttributes=function(){return de===void 0&&(de=Q2(o,R)),de},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(R),this.program=void 0},this.name=t.shaderName,this.id=X2++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=q,this.fragmentShader=k,this}function Vb(r,e,t,i,o,s){let d=[],f=i.isWebGL2,v=i.logarithmicDepthBuffer,g=i.floatVertexTextures,M=i.maxVertexUniforms,b=i.vertexTextures,_=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},C=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function R(k){let de=k.skeleton.bones;if(g)return 1024;{let xe=Math.floor((M-20)/4),Y=Math.min(xe,de.length);return Y<de.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+de.length+" bones. This GPU supports "+Y+"."),0):Y}}function F(k){let Z;return k&&k.isTexture?Z=k.encoding:k&&k.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),Z=k.texture.encoding):Z=aa,Z}function S(k,Z,de,he,xe){let Y=he.fog,ge=k.isMeshStandardMaterial?he.environment:null,ne=e.get(k.envMap||ge),me=p[k.type],pe=xe.isSkinnedMesh?R(xe):0;k.precision!==null&&(_=i.getMaxPrecision(k.precision),_!==k.precision&&console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",_,"instead."));let N,Fe;if(me){let Ye=Qi[me];N=Ye.vertexShader,Fe=Ye.fragmentShader}else N=k.vertexShader,Fe=k.fragmentShader;let Ve=r.getRenderTarget();return{isWebGL2:f,shaderID:me,shaderName:k.type,vertexShader:N,fragmentShader:Fe,defines:k.defines,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:_,instancing:xe.isInstancedMesh===!0,instancingColor:xe.isInstancedMesh===!0&&xe.instanceColor!==null,supportsVertexTextures:b,outputEncoding:Ve!==null?F(Ve.texture):r.outputEncoding,map:!!k.map,mapEncoding:F(k.map),matcap:!!k.matcap,matcapEncoding:F(k.matcap),envMap:!!ne,envMapMode:ne&&ne.mapping,envMapEncoding:F(ne),envMapCubeUV:!!ne&&(ne.mapping===Ws||ne.mapping===xc),lightMap:!!k.lightMap,lightMapEncoding:F(k.lightMap),aoMap:!!k.aoMap,emissiveMap:!!k.emissiveMap,emissiveMapEncoding:F(k.emissiveMap),bumpMap:!!k.bumpMap,normalMap:!!k.normalMap,objectSpaceNormalMap:k.normalMapType===vx,tangentSpaceNormalMap:k.normalMapType===Mh,clearcoatMap:!!k.clearcoatMap,clearcoatRoughnessMap:!!k.clearcoatRoughnessMap,clearcoatNormalMap:!!k.clearcoatNormalMap,displacementMap:!!k.displacementMap,roughnessMap:!!k.roughnessMap,metalnessMap:!!k.metalnessMap,specularMap:!!k.specularMap,alphaMap:!!k.alphaMap,gradientMap:!!k.gradientMap,sheen:!!k.sheen,transmissionMap:!!k.transmissionMap,combine:k.combine,vertexTangents:k.normalMap&&k.vertexTangents,vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&xe.geometry&&xe.geometry.attributes.color&&xe.geometry.attributes.color.itemSize===4,vertexUvs:!!k.map||!!k.bumpMap||!!k.normalMap||!!k.specularMap||!!k.alphaMap||!!k.emissiveMap||!!k.roughnessMap||!!k.metalnessMap||!!k.clearcoatMap||!!k.clearcoatRoughnessMap||!!k.clearcoatNormalMap||!!k.displacementMap||!!k.transmissionMap,uvsVertexOnly:!(k.map||k.bumpMap||k.normalMap||k.specularMap||k.alphaMap||k.emissiveMap||k.roughnessMap||k.metalnessMap||k.clearcoatNormalMap||k.transmissionMap)&&!!k.displacementMap,fog:!!Y,useFog:k.fog,fogExp2:Y&&Y.isFogExp2,flatShading:!!k.flatShading,sizeAttenuation:k.sizeAttenuation,logarithmicDepthBuffer:v,skinning:k.skinning&&pe>0,maxBones:pe,useVertexTexture:g,morphTargets:k.morphTargets,morphNormals:k.morphNormals,numDirLights:Z.directional.length,numPointLights:Z.point.length,numSpotLights:Z.spot.length,numRectAreaLights:Z.rectArea.length,numHemiLights:Z.hemi.length,numDirLightShadows:Z.directionalShadowMap.length,numPointLightShadows:Z.pointShadowMap.length,numSpotLightShadows:Z.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:k.dithering,shadowMapEnabled:r.shadowMap.enabled&&de.length>0,shadowMapType:r.shadowMap.type,toneMapping:k.toneMapped?r.toneMapping:na,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:k.premultipliedAlpha,alphaTest:k.alphaTest,doubleSided:k.side===Ir,flipSided:k.side===nn,depthPacking:k.depthPacking!==void 0?k.depthPacking:!1,index0AttributeName:k.index0AttributeName,extensionDerivatives:k.extensions&&k.extensions.derivatives,extensionFragDepth:k.extensions&&k.extensions.fragDepth,extensionDrawBuffers:k.extensions&&k.extensions.drawBuffers,extensionShaderTextureLOD:k.extensions&&k.extensions.shaderTextureLOD,rendererExtensionFragDepth:f||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||t.has("EXT_shader_texture_lod"),customProgramCacheKey:k.customProgramCacheKey()}}function x(k){let Z=[];if(k.shaderID?Z.push(k.shaderID):(Z.push(k.fragmentShader),Z.push(k.vertexShader)),k.defines!==void 0)for(let de in k.defines)Z.push(de),Z.push(k.defines[de]);if(k.isRawShaderMaterial===!1){for(let de=0;de<C.length;de++)Z.push(k[C[de]]);Z.push(r.outputEncoding),Z.push(r.gammaFactor)}return Z.push(k.customProgramCacheKey),Z.join()}function V(k){let Z=p[k.type],de;if(Z){let he=Qi[Z];de=Ax.clone(he.uniforms)}else de=k.uniforms;return de}function X(k,Z){let de;for(let he=0,xe=d.length;he<xe;he++){let Y=d[he];if(Y.cacheKey===Z){de=Y,++de.usedTimes;break}}return de===void 0&&(de=new Gb(r,Z,k,o),d.push(de)),de}function q(k){if(--k.usedTimes===0){let Z=d.indexOf(k);d[Z]=d[d.length-1],d.pop(),k.destroy()}}return{getParameters:S,getProgramCacheKey:x,getUniforms:V,acquireProgram:X,releaseProgram:q,programs:d}}function Hb(){let r=new WeakMap;function e(s){let d=r.get(s);return d===void 0&&(d={},r.set(s,d)),d}function t(s){r.delete(s)}function i(s,d,f){r.get(s)[d]=f}function o(){r=new WeakMap}return{get:e,remove:t,update:i,dispose:o}}function lA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.program!==e.program?r.program.id-e.program.id:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function cA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Wb(r){let e=[],t=0,i=[],o=[],s={id:-1};function d(){t=0,i.length=0,o.length=0}function f(_,p,C,R,F,S){let x=e[t],V=r.get(C);return x===void 0?(x={id:_.id,object:_,geometry:p,material:C,program:V.program||s,groupOrder:R,renderOrder:_.renderOrder,z:F,group:S},e[t]=x):(x.id=_.id,x.object=_,x.geometry=p,x.material=C,x.program=V.program||s,x.groupOrder=R,x.renderOrder=_.renderOrder,x.z=F,x.group=S),t++,x}function v(_,p,C,R,F,S){let x=f(_,p,C,R,F,S);(C.transparent===!0?o:i).push(x)}function g(_,p,C,R,F,S){let x=f(_,p,C,R,F,S);(C.transparent===!0?o:i).unshift(x)}function M(_,p){i.length>1&&i.sort(_||lA),o.length>1&&o.sort(p||cA)}function b(){for(let _=t,p=e.length;_<p;_++){let C=e[_];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.program=null,C.group=null}}return{opaque:i,transparent:o,init:d,push:v,unshift:g,finish:b,sort:M}}function qb(r){let e=new WeakMap;function t(o,s){let d;return e.has(o)===!1?(d=new Wb(r),e.set(o,[d])):s>=e.get(o).length?(d=new Wb(r),e.get(o).push(d)):d=e.get(o)[s],d}function i(){e=new WeakMap}return{get:t,dispose:i}}function dA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new ot};break;case"SpotLight":t={position:new G,direction:new G,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function hA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var uA=0;function fA(r,e){return(e.castShadow?1:0)-(r.castShadow?1:0)}function Xb(r,e){let t=new dA,i=hA(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let M=0;M<9;M++)o.probe.push(new G);let s=new G,d=new Mt,f=new Mt;function v(M){let b=0,_=0,p=0;for(let Z=0;Z<9;Z++)o.probe[Z].set(0,0,0);let C=0,R=0,F=0,S=0,x=0,V=0,X=0,q=0;M.sort(fA);for(let Z=0,de=M.length;Z<de;Z++){let he=M[Z],xe=he.color,Y=he.intensity,ge=he.distance,ne=he.shadow&&he.shadow.map?he.shadow.map.texture:null;if(he.isAmbientLight)b+=xe.r*Y,_+=xe.g*Y,p+=xe.b*Y;else if(he.isLightProbe)for(let me=0;me<9;me++)o.probe[me].addScaledVector(he.sh.coefficients[me],Y);else if(he.isDirectionalLight){let me=t.get(he);if(me.color.copy(he.color).multiplyScalar(he.intensity),he.castShadow){let pe=he.shadow,N=i.get(he);N.shadowBias=pe.bias,N.shadowNormalBias=pe.normalBias,N.shadowRadius=pe.radius,N.shadowMapSize=pe.mapSize,o.directionalShadow[C]=N,o.directionalShadowMap[C]=ne,o.directionalShadowMatrix[C]=he.shadow.matrix,V++}o.directional[C]=me,C++}else if(he.isSpotLight){let me=t.get(he);if(me.position.setFromMatrixPosition(he.matrixWorld),me.color.copy(xe).multiplyScalar(Y),me.distance=ge,me.coneCos=Math.cos(he.angle),me.penumbraCos=Math.cos(he.angle*(1-he.penumbra)),me.decay=he.decay,he.castShadow){let pe=he.shadow,N=i.get(he);N.shadowBias=pe.bias,N.shadowNormalBias=pe.normalBias,N.shadowRadius=pe.radius,N.shadowMapSize=pe.mapSize,o.spotShadow[F]=N,o.spotShadowMap[F]=ne,o.spotShadowMatrix[F]=he.shadow.matrix,q++}o.spot[F]=me,F++}else if(he.isRectAreaLight){let me=t.get(he);me.color.copy(xe).multiplyScalar(Y),me.halfWidth.set(he.width*.5,0,0),me.halfHeight.set(0,he.height*.5,0),o.rectArea[S]=me,S++}else if(he.isPointLight){let me=t.get(he);if(me.color.copy(he.color).multiplyScalar(he.intensity),me.distance=he.distance,me.decay=he.decay,he.castShadow){let pe=he.shadow,N=i.get(he);N.shadowBias=pe.bias,N.shadowNormalBias=pe.normalBias,N.shadowRadius=pe.radius,N.shadowMapSize=pe.mapSize,N.shadowCameraNear=pe.camera.near,N.shadowCameraFar=pe.camera.far,o.pointShadow[R]=N,o.pointShadowMap[R]=ne,o.pointShadowMatrix[R]=he.shadow.matrix,X++}o.point[R]=me,R++}else if(he.isHemisphereLight){let me=t.get(he);me.skyColor.copy(he.color).multiplyScalar(Y),me.groundColor.copy(he.groundColor).multiplyScalar(Y),o.hemi[x]=me,x++}}S>0&&(e.isWebGL2?(o.rectAreaLTC1=ze.LTC_FLOAT_1,o.rectAreaLTC2=ze.LTC_FLOAT_2):r.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=ze.LTC_FLOAT_1,o.rectAreaLTC2=ze.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=ze.LTC_HALF_1,o.rectAreaLTC2=ze.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=b,o.ambient[1]=_,o.ambient[2]=p;let k=o.hash;(k.directionalLength!==C||k.pointLength!==R||k.spotLength!==F||k.rectAreaLength!==S||k.hemiLength!==x||k.numDirectionalShadows!==V||k.numPointShadows!==X||k.numSpotShadows!==q)&&(o.directional.length=C,o.spot.length=F,o.rectArea.length=S,o.point.length=R,o.hemi.length=x,o.directionalShadow.length=V,o.directionalShadowMap.length=V,o.pointShadow.length=X,o.pointShadowMap.length=X,o.spotShadow.length=q,o.spotShadowMap.length=q,o.directionalShadowMatrix.length=V,o.pointShadowMatrix.length=X,o.spotShadowMatrix.length=q,k.directionalLength=C,k.pointLength=R,k.spotLength=F,k.rectAreaLength=S,k.hemiLength=x,k.numDirectionalShadows=V,k.numPointShadows=X,k.numSpotShadows=q,o.version=uA++)}function g(M,b){let _=0,p=0,C=0,R=0,F=0,S=b.matrixWorldInverse;for(let x=0,V=M.length;x<V;x++){let X=M[x];if(X.isDirectionalLight){let q=o.directional[_];q.direction.setFromMatrixPosition(X.matrixWorld),s.setFromMatrixPosition(X.target.matrixWorld),q.direction.sub(s),q.direction.transformDirection(S),_++}else if(X.isSpotLight){let q=o.spot[C];q.position.setFromMatrixPosition(X.matrixWorld),q.position.applyMatrix4(S),q.direction.setFromMatrixPosition(X.matrixWorld),s.setFromMatrixPosition(X.target.matrixWorld),q.direction.sub(s),q.direction.transformDirection(S),C++}else if(X.isRectAreaLight){let q=o.rectArea[R];q.position.setFromMatrixPosition(X.matrixWorld),q.position.applyMatrix4(S),f.identity(),d.copy(X.matrixWorld),d.premultiply(S),f.extractRotation(d),q.halfWidth.set(X.width*.5,0,0),q.halfHeight.set(0,X.height*.5,0),q.halfWidth.applyMatrix4(f),q.halfHeight.applyMatrix4(f),R++}else if(X.isPointLight){let q=o.point[p];q.position.setFromMatrixPosition(X.matrixWorld),q.position.applyMatrix4(S),p++}else if(X.isHemisphereLight){let q=o.hemi[F];q.direction.setFromMatrixPosition(X.matrixWorld),q.direction.transformDirection(S),q.direction.normalize(),F++}}}return{setup:v,setupView:g,state:o}}function Yb(r,e){let t=new Xb(r,e),i=[],o=[];function s(){i.length=0,o.length=0}function d(b){i.push(b)}function f(b){o.push(b)}function v(){t.setup(i)}function g(b){t.setupView(i,b)}return{init:s,state:{lightsArray:i,shadowsArray:o,lights:t},setupLights:v,setupLightsView:g,pushLight:d,pushShadow:f}}function jb(r,e){let t=new WeakMap;function i(s,d=0){let f;return t.has(s)===!1?(f=new Yb(r,e),t.set(s,[f])):d>=t.get(s).length?(f=new Yb(r,e),t.get(s).push(f)):f=t.get(s)[d],f}function o(){t=new WeakMap}return{get:i,dispose:o}}var ed=class extends On{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=mx,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};ed.prototype.isMeshDepthMaterial=!0;var td=class extends On{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new G,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};td.prototype.isMeshDistanceMaterial=!0;var Kb=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}
`;var Zb=`
void main() {
	gl_Position = vec4( position, 1.0 );
}
`;function Jb(r,e,t){let i=new zr,o=new je,s=new je,d=new Ft,f=[],v=[],g={},M=t.maxTextureSize,b={0:nn,1:Wa,2:Ir},_=new Ji({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Zb,fragmentShader:Kb}),p=_.clone();p.defines.HORIZONTAL_PASS=1;let C=new Yt;C.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new fi(C,_),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh,this.render=function(k,Z,de){if(F.enabled===!1||F.autoUpdate===!1&&F.needsUpdate===!1||k.length===0)return;let he=r.getRenderTarget(),xe=r.getActiveCubeFace(),Y=r.getActiveMipmapLevel(),ge=r.state;ge.setBlending(Or),ge.buffers.color.setClear(1,1,1,1),ge.buffers.depth.setTest(!0),ge.setScissorTest(!1);for(let ne=0,me=k.length;ne<me;ne++){let pe=k[ne],N=pe.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;o.copy(N.mapSize);let Fe=N.getFrameExtents();if(o.multiply(Fe),s.copy(N.mapSize),(o.x>M||o.y>M)&&(o.x>M&&(s.x=Math.floor(M/Fe.x),o.x=s.x*Fe.x,N.mapSize.x=s.x),o.y>M&&(s.y=Math.floor(M/Fe.y),o.y=s.y*Fe.y,N.mapSize.y=s.y)),N.map===null&&!N.isPointLightShadow&&this.type===Ha){let Be={minFilter:Kn,magFilter:Kn,format:Wn};N.map=new Mr(o.x,o.y,Be),N.map.texture.name=pe.name+".shadowMap",N.mapPass=new Mr(o.x,o.y,Be),N.camera.updateProjectionMatrix()}if(N.map===null){let Be={minFilter:Cn,magFilter:Cn,format:Wn};N.map=new Mr(o.x,o.y,Be),N.map.texture.name=pe.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let Ve=N.getViewportCount();for(let Be=0;Be<Ve;Be++){let Ye=N.getViewport(Be);d.set(s.x*Ye.x,s.y*Ye.y,s.x*Ye.z,s.y*Ye.w),ge.viewport(d),N.updateMatrices(pe,Be),i=N.getFrustum(),q(Z,de,N.camera,pe,this.type)}!N.isPointLightShadow&&this.type===Ha&&S(N,de),N.needsUpdate=!1}F.needsUpdate=!1,r.setRenderTarget(he,xe,Y)};function S(k,Z){let de=e.update(R);_.uniforms.shadow_pass.value=k.map.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,r.setRenderTarget(k.mapPass),r.clear(),r.renderBufferDirect(Z,null,de,_,R,null),p.uniforms.shadow_pass.value=k.mapPass.texture,p.uniforms.resolution.value=k.mapSize,p.uniforms.radius.value=k.radius,r.setRenderTarget(k.map),r.clear(),r.renderBufferDirect(Z,null,de,p,R,null)}function x(k,Z,de){let he=k<<0|Z<<1|de<<2,xe=f[he];return xe===void 0&&(xe=new ed({depthPacking:gx,morphTargets:k,skinning:Z}),f[he]=xe),xe}function V(k,Z,de){let he=k<<0|Z<<1|de<<2,xe=v[he];return xe===void 0&&(xe=new td({morphTargets:k,skinning:Z}),v[he]=xe),xe}function X(k,Z,de,he,xe,Y,ge){let ne=null,me=x,pe=k.customDepthMaterial;if(he.isPointLight===!0&&(me=V,pe=k.customDistanceMaterial),pe===void 0){let N=!1;de.morphTargets===!0&&(N=Z.morphAttributes&&Z.morphAttributes.position&&Z.morphAttributes.position.length>0);let Fe=!1;k.isSkinnedMesh===!0&&(de.skinning===!0?Fe=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",k));let Ve=k.isInstancedMesh===!0;ne=me(N,Fe,Ve)}else ne=pe;if(r.localClippingEnabled&&de.clipShadows===!0&&de.clippingPlanes.length!==0){let N=ne.uuid,Fe=de.uuid,Ve=g[N];Ve===void 0&&(Ve={},g[N]=Ve);let Be=Ve[Fe];Be===void 0&&(Be=ne.clone(),Ve[Fe]=Be),ne=Be}return ne.visible=de.visible,ne.wireframe=de.wireframe,ge===Ha?ne.side=de.shadowSide!==null?de.shadowSide:de.side:ne.side=de.shadowSide!==null?de.shadowSide:b[de.side],ne.clipShadows=de.clipShadows,ne.clippingPlanes=de.clippingPlanes,ne.clipIntersection=de.clipIntersection,ne.wireframeLinewidth=de.wireframeLinewidth,ne.linewidth=de.linewidth,he.isPointLight===!0&&ne.isMeshDistanceMaterial===!0&&(ne.referencePosition.setFromMatrixPosition(he.matrixWorld),ne.nearDistance=xe,ne.farDistance=Y),ne}function q(k,Z,de,he,xe){if(k.visible===!1)return;if(k.layers.test(Z.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&xe===Ha)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,k.matrixWorld);let ne=e.update(k),me=k.material;if(Array.isArray(me)){let pe=ne.groups;for(let N=0,Fe=pe.length;N<Fe;N++){let Ve=pe[N],Be=me[Ve.materialIndex];if(Be&&Be.visible){let Ye=X(k,ne,Be,he,de.near,de.far,xe);r.renderBufferDirect(de,null,ne,Ye,k,Ve)}}}else if(me.visible){let pe=X(k,ne,me,he,de.near,de.far,xe);r.renderBufferDirect(de,null,ne,pe,k,null)}}let ge=k.children;for(let ne=0,me=ge.length;ne<me;ne++)q(ge[ne],Z,de,he,xe)}}function Qb(r,e,t){let i=t.isWebGL2;function o(){let Q=!1,Ue=new Ft,He=null,rt=new Ft(0,0,0,0);return{setMask:function(Le){He!==Le&&!Q&&(r.colorMask(Le,Le,Le,Le),He=Le)},setLocked:function(Le){Q=Le},setClear:function(Le,dt,Wt,pn,ri){ri===!0&&(Le*=pn,dt*=pn,Wt*=pn),Ue.set(Le,dt,Wt,pn),rt.equals(Ue)===!1&&(r.clearColor(Le,dt,Wt,pn),rt.copy(Ue))},reset:function(){Q=!1,He=null,rt.set(-1,0,0,0)}}}function s(){let Q=!1,Ue=null,He=null,rt=null;return{setTest:function(Le){Le?gt(r.DEPTH_TEST):Je(r.DEPTH_TEST)},setMask:function(Le){Ue!==Le&&!Q&&(r.depthMask(Le),Ue=Le)},setFunc:function(Le){if(He!==Le){if(Le)switch(Le){case iv:r.depthFunc(r.NEVER);break;case rv:r.depthFunc(r.ALWAYS);break;case ov:r.depthFunc(r.LESS);break;case gc:r.depthFunc(r.LEQUAL);break;case av:r.depthFunc(r.EQUAL);break;case sv:r.depthFunc(r.GEQUAL);break;case lv:r.depthFunc(r.GREATER);break;case cv:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}else r.depthFunc(r.LEQUAL);He=Le}},setLocked:function(Le){Q=Le},setClear:function(Le){rt!==Le&&(r.clearDepth(Le),rt=Le)},reset:function(){Q=!1,Ue=null,He=null,rt=null}}}function d(){let Q=!1,Ue=null,He=null,rt=null,Le=null,dt=null,Wt=null,pn=null,ri=null;return{setTest:function(ht){Q||(ht?gt(r.STENCIL_TEST):Je(r.STENCIL_TEST))},setMask:function(ht){Ue!==ht&&!Q&&(r.stencilMask(ht),Ue=ht)},setFunc:function(ht,en,Kt){(He!==ht||rt!==en||Le!==Kt)&&(r.stencilFunc(ht,en,Kt),He=ht,rt=en,Le=Kt)},setOp:function(ht,en,Kt){(dt!==ht||Wt!==en||pn!==Kt)&&(r.stencilOp(ht,en,Kt),dt=ht,Wt=en,pn=Kt)},setLocked:function(ht){Q=ht},setClear:function(ht){ri!==ht&&(r.clearStencil(ht),ri=ht)},reset:function(){Q=!1,Ue=null,He=null,rt=null,Le=null,dt=null,Wt=null,pn=null,ri=null}}}let f=new o,v=new s,g=new d,M={},b=null,_={},p=null,C=!1,R=null,F=null,S=null,x=null,V=null,X=null,q=null,k=!1,Z=null,de=null,he=null,xe=null,Y=null,ge=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,me=0,pe=r.getParameter(r.VERSION);pe.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(pe)[1]),ne=me>=1):pe.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),ne=me>=2);let N=null,Fe={},Ve=new Ft(0,0,r.canvas.width,r.canvas.height),Be=new Ft(0,0,r.canvas.width,r.canvas.height);function Ye(Q,Ue,He){let rt=new Uint8Array(4),Le=r.createTexture();r.bindTexture(Q,Le),r.texParameteri(Q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let dt=0;dt<He;dt++)r.texImage2D(Ue+dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,rt);return Le}let qe={};qe[r.TEXTURE_2D]=Ye(r.TEXTURE_2D,r.TEXTURE_2D,1),qe[r.TEXTURE_CUBE_MAP]=Ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),f.setClear(0,0,0,1),v.setClear(1),g.setClear(0),gt(r.DEPTH_TEST),v.setFunc(gc),jt(!1),Dn(Qf),gt(r.CULL_FACE),wt(Or);function gt(Q){M[Q]!==!0&&(r.enable(Q),M[Q]=!0)}function Je(Q){M[Q]!==!1&&(r.disable(Q),M[Q]=!1)}function te(Q){Q!==b&&(r.bindFramebuffer(r.FRAMEBUFFER,Q),b=Q)}function Qt(Q,Ue){Ue===null&&b!==null&&(Ue=b),_[Q]!==Ue&&(r.bindFramebuffer(Q,Ue),_[Q]=Ue,i&&(Q===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Ue),Q===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Ue)))}function yt(Q){return p!==Q?(r.useProgram(Q),p=Q,!0):!1}let Ct={[Br]:r.FUNC_ADD,[jg]:r.FUNC_SUBTRACT,[Kg]:r.FUNC_REVERSE_SUBTRACT};if(i)Ct[tp]=r.MIN,Ct[np]=r.MAX;else{let Q=e.get("EXT_blend_minmax");Q!==null&&(Ct[tp]=Q.MIN_EXT,Ct[np]=Q.MAX_EXT)}let lt={[wh]:r.ZERO,[bh]:r.ONE,[Zg]:r.SRC_COLOR,[zs]:r.SRC_ALPHA,[nv]:r.SRC_ALPHA_SATURATE,[ev]:r.DST_COLOR,[Qg]:r.DST_ALPHA,[Jg]:r.ONE_MINUS_SRC_COLOR,[Gs]:r.ONE_MINUS_SRC_ALPHA,[tv]:r.ONE_MINUS_DST_COLOR,[$g]:r.ONE_MINUS_DST_ALPHA};function wt(Q,Ue,He,rt,Le,dt,Wt,pn){if(Q===Or){C===!0&&(Je(r.BLEND),C=!1);return}if(C===!1&&(gt(r.BLEND),C=!0),Q!==yh){if(Q!==R||pn!==k){if((F!==Br||V!==Br)&&(r.blendEquation(r.FUNC_ADD),F=Br,V=Br),pn)switch(Q){case So:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mc:r.blendFunc(r.ONE,r.ONE);break;case $f:r.blendFuncSeparate(r.ZERO,r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ONE_MINUS_SRC_ALPHA);break;case ep:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case So:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case $f:r.blendFunc(r.ZERO,r.ONE_MINUS_SRC_COLOR);break;case ep:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}S=null,x=null,X=null,q=null,R=Q,k=pn}return}Le=Le||Ue,dt=dt||He,Wt=Wt||rt,(Ue!==F||Le!==V)&&(r.blendEquationSeparate(Ct[Ue],Ct[Le]),F=Ue,V=Le),(He!==S||rt!==x||dt!==X||Wt!==q)&&(r.blendFuncSeparate(lt[He],lt[rt],lt[dt],lt[Wt]),S=He,x=rt,X=dt,q=Wt),R=Q,k=null}function vt(Q,Ue){Q.side===Ir?Je(r.CULL_FACE):gt(r.CULL_FACE);let He=Q.side===nn;Ue&&(He=!He),jt(He),Q.blending===So&&Q.transparent===!1?wt(Or):wt(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.premultipliedAlpha),v.setFunc(Q.depthFunc),v.setTest(Q.depthTest),v.setMask(Q.depthWrite),f.setMask(Q.colorWrite);let rt=Q.stencilWrite;g.setTest(rt),rt&&(g.setMask(Q.stencilWriteMask),g.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),g.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ni(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?gt(r.SAMPLE_ALPHA_TO_COVERAGE):Je(r.SAMPLE_ALPHA_TO_COVERAGE)}function jt(Q){Z!==Q&&(Q?r.frontFace(r.CW):r.frontFace(r.CCW),Z=Q)}function Dn(Q){Q!==Wg?(gt(r.CULL_FACE),Q!==de&&(Q===Qf?r.cullFace(r.BACK):Q===qg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Je(r.CULL_FACE),de=Q}function mi(Q){Q!==he&&(ne&&r.lineWidth(Q),he=Q)}function ni(Q,Ue,He){Q?(gt(r.POLYGON_OFFSET_FILL),(xe!==Ue||Y!==He)&&(r.polygonOffset(Ue,He),xe=Ue,Y=He)):Je(r.POLYGON_OFFSET_FILL)}function Gt(Q){Q?gt(r.SCISSOR_TEST):Je(r.SCISSOR_TEST)}function ii(Q){Q===void 0&&(Q=r.TEXTURE0+ge-1),N!==Q&&(r.activeTexture(Q),N=Q)}function K(Q,Ue){N===null&&ii();let He=Fe[N];He===void 0&&(He={type:void 0,texture:void 0},Fe[N]=He),(He.type!==Q||He.texture!==Ue)&&(r.bindTexture(Q,Ue||qe[Q]),He.type=Q,He.texture=Ue)}function U(){let Q=Fe[N];Q!==void 0&&Q.type!==void 0&&(r.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Ie(){try{r.compressedTexImage2D.apply(r,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function De(){try{r.texImage2D.apply(r,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function tt(){try{r.texImage3D.apply(r,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function it(Q){Ve.equals(Q)===!1&&(r.scissor(Q.x,Q.y,Q.z,Q.w),Ve.copy(Q))}function Vt(Q){Be.equals(Q)===!1&&(r.viewport(Q.x,Q.y,Q.z,Q.w),Be.copy(Q))}function At(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),M={},N=null,Fe={},b=null,_={},p=null,C=!1,R=null,F=null,S=null,x=null,V=null,X=null,q=null,k=!1,Z=null,de=null,he=null,xe=null,Y=null,Ve.set(0,0,r.canvas.width,r.canvas.height),Be.set(0,0,r.canvas.width,r.canvas.height),f.reset(),v.reset(),g.reset()}return{buffers:{color:f,depth:v,stencil:g},enable:gt,disable:Je,bindFramebuffer:Qt,bindXRFramebuffer:te,useProgram:yt,setBlending:wt,setMaterial:vt,setFlipSided:jt,setCullFace:Dn,setLineWidth:mi,setPolygonOffset:ni,setScissorTest:Gt,activeTexture:ii,bindTexture:K,unbindTexture:U,compressedTexImage2D:Ie,texImage2D:De,texImage3D:tt,scissor:it,viewport:Vt,reset:At}}function $b(r,e,t,i,o,s,d){let f=o.isWebGL2,v=o.maxTextures,g=o.maxCubemapSize,M=o.maxTextureSize,b=o.maxSamples,_=new WeakMap,p,C=!1;try{C=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(K){}function R(K,U){return C?new OffscreenCanvas(K,U):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function F(K,U,Ie,De){let tt=1;if((K.width>De||K.height>De)&&(tt=De/Math.max(K.width,K.height)),tt<1||U===!0)if(typeof HTMLImageElement!="undefined"&&K instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&K instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&K instanceof ImageBitmap){let it=U?Ng:Math.floor,Vt=it(tt*K.width),At=it(tt*K.height);p===void 0&&(p=R(Vt,At));let Q=Ie?R(Vt,At):p;return Q.width=Vt,Q.height=At,Q.getContext("2d").drawImage(K,0,0,Vt,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Vt+"x"+At+")."),Q}else return"data"in K&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),K;return K}function S(K){return Zf(K.width)&&Zf(K.height)}function x(K){return f?!1:K.wrapS!==ui||K.wrapT!==ui||K.minFilter!==Cn&&K.minFilter!==Kn}function V(K,U){return K.generateMipmaps&&U&&K.minFilter!==Cn&&K.minFilter!==Kn}function X(K,U,Ie,De){r.generateMipmap(K);let tt=i.get(U);tt.__maxMipLevel=Math.log2(Math.max(Ie,De))}function q(K,U,Ie){if(f===!1)return U;if(K!==null){if(r[K]!==void 0)return r[K];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+K+"'")}let De=U;return U===r.RED&&(Ie===r.FLOAT&&(De=r.R32F),Ie===r.HALF_FLOAT&&(De=r.R16F),Ie===r.UNSIGNED_BYTE&&(De=r.R8)),U===r.RGB&&(Ie===r.FLOAT&&(De=r.RGB32F),Ie===r.HALF_FLOAT&&(De=r.RGB16F),Ie===r.UNSIGNED_BYTE&&(De=r.RGB8)),U===r.RGBA&&(Ie===r.FLOAT&&(De=r.RGBA32F),Ie===r.HALF_FLOAT&&(De=r.RGBA16F),Ie===r.UNSIGNED_BYTE&&(De=r.RGBA8)),(De===r.R16F||De===r.R32F||De===r.RGBA16F||De===r.RGBA32F)&&e.get("EXT_color_buffer_float"),De}function k(K){return K===Cn||K===ap||K===sp?r.NEAREST:r.LINEAR}function Z(K){let U=K.target;U.removeEventListener("dispose",Z),he(U),U.isVideoTexture&&_.delete(U),d.memory.textures--}function de(K){let U=K.target;U.removeEventListener("dispose",de),xe(U),d.memory.textures--}function he(K){let U=i.get(K);U.__webglInit!==void 0&&(r.deleteTexture(U.__webglTexture),i.remove(K))}function xe(K){let U=K.texture,Ie=i.get(K),De=i.get(U);if(K){if(De.__webglTexture!==void 0&&r.deleteTexture(De.__webglTexture),K.depthTexture&&K.depthTexture.dispose(),K.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++)r.deleteFramebuffer(Ie.__webglFramebuffer[tt]),Ie.__webglDepthbuffer&&r.deleteRenderbuffer(Ie.__webglDepthbuffer[tt]);else r.deleteFramebuffer(Ie.__webglFramebuffer),Ie.__webglDepthbuffer&&r.deleteRenderbuffer(Ie.__webglDepthbuffer),Ie.__webglMultisampledFramebuffer&&r.deleteFramebuffer(Ie.__webglMultisampledFramebuffer),Ie.__webglColorRenderbuffer&&r.deleteRenderbuffer(Ie.__webglColorRenderbuffer),Ie.__webglDepthRenderbuffer&&r.deleteRenderbuffer(Ie.__webglDepthRenderbuffer);i.remove(U),i.remove(K)}}let Y=0;function ge(){Y=0}function ne(){let K=Y;return K>=v&&console.warn("THREE.WebGLTextures: Trying to use "+K+" texture units while this GPU supports only "+v),Y+=1,K}function me(K,U){let Ie=i.get(K);if(K.isVideoTexture&&Dn(K),K.version>0&&Ie.__version!==K.version){let De=K.image;if(De===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(De.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Ie,K,U);return}}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_2D,Ie.__webglTexture)}function pe(K,U){let Ie=i.get(K);if(K.version>0&&Ie.__version!==K.version){gt(Ie,K,U);return}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_2D_ARRAY,Ie.__webglTexture)}function N(K,U){let Ie=i.get(K);if(K.version>0&&Ie.__version!==K.version){gt(Ie,K,U);return}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_3D,Ie.__webglTexture)}function Fe(K,U){let Ie=i.get(K);if(K.version>0&&Ie.__version!==K.version){Je(Ie,K,U);return}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_CUBE_MAP,Ie.__webglTexture)}let Ve={[qa]:r.REPEAT,[ui]:r.CLAMP_TO_EDGE,[yc]:r.MIRRORED_REPEAT},Be={[Cn]:r.NEAREST,[ap]:r.NEAREST_MIPMAP_NEAREST,[sp]:r.NEAREST_MIPMAP_LINEAR,[Kn]:r.LINEAR,[vv]:r.LINEAR_MIPMAP_NEAREST,[ia]:r.LINEAR_MIPMAP_LINEAR};function Ye(K,U,Ie){if(Ie?(r.texParameteri(K,r.TEXTURE_WRAP_S,Ve[U.wrapS]),r.texParameteri(K,r.TEXTURE_WRAP_T,Ve[U.wrapT]),(K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY)&&r.texParameteri(K,r.TEXTURE_WRAP_R,Ve[U.wrapR]),r.texParameteri(K,r.TEXTURE_MAG_FILTER,Be[U.magFilter]),r.texParameteri(K,r.TEXTURE_MIN_FILTER,Be[U.minFilter])):(r.texParameteri(K,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(K,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY)&&r.texParameteri(K,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(U.wrapS!==ui||U.wrapT!==ui)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(K,r.TEXTURE_MAG_FILTER,k(U.magFilter)),r.texParameteri(K,r.TEXTURE_MIN_FILTER,k(U.minFilter)),U.minFilter!==Cn&&U.minFilter!==Kn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let De=e.get("EXT_texture_filter_anisotropic");if(U.type===yr&&e.has("OES_texture_float_linear")===!1||f===!1&&U.type===Eo&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||i.get(U).__currentAnisotropy)&&(r.texParameterf(K,De.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,o.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy)}}function qe(K,U){K.__webglInit===void 0&&(K.__webglInit=!0,U.addEventListener("dispose",Z),K.__webglTexture=r.createTexture(),d.memory.textures++)}function gt(K,U,Ie){let De=r.TEXTURE_2D;U.isDataTexture2DArray&&(De=r.TEXTURE_2D_ARRAY),U.isDataTexture3D&&(De=r.TEXTURE_3D),qe(K,U),t.activeTexture(r.TEXTURE0+Ie),t.bindTexture(De,K.__webglTexture),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE);let tt=x(U)&&S(U.image)===!1,it=F(U.image,tt,!1,M),Vt=S(it)||f,At=s.convert(U.format),Q=s.convert(U.type),Ue=q(U.internalFormat,At,Q);Ye(De,U,Vt);let He,rt=U.mipmaps;if(U.isDepthTexture)Ue=r.DEPTH_COMPONENT,f?U.type===yr?Ue=r.DEPTH_COMPONENT32F:U.type===qs?Ue=r.DEPTH_COMPONENT24:U.type===Xs?Ue=r.DEPTH24_STENCIL8:Ue=r.DEPTH_COMPONENT16:U.type===yr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===bc&&Ue===r.DEPTH_COMPONENT&&U.type!==wc&&U.type!==qs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=wc,Q=s.convert(U.type)),U.format===_c&&Ue===r.DEPTH_COMPONENT&&(Ue=r.DEPTH_STENCIL,U.type!==Xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Xs,Q=s.convert(U.type))),t.texImage2D(r.TEXTURE_2D,0,Ue,it.width,it.height,0,At,Q,null);else if(U.isDataTexture)if(rt.length>0&&Vt){for(let Le=0,dt=rt.length;Le<dt;Le++)He=rt[Le],t.texImage2D(r.TEXTURE_2D,Le,Ue,He.width,He.height,0,At,Q,He.data);U.generateMipmaps=!1,K.__maxMipLevel=rt.length-1}else t.texImage2D(r.TEXTURE_2D,0,Ue,it.width,it.height,0,At,Q,it.data),K.__maxMipLevel=0;else if(U.isCompressedTexture){for(let Le=0,dt=rt.length;Le<dt;Le++)He=rt[Le],U.format!==Wn&&U.format!==oa?At!==null?t.compressedTexImage2D(r.TEXTURE_2D,Le,Ue,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(r.TEXTURE_2D,Le,Ue,He.width,He.height,0,At,Q,He.data);K.__maxMipLevel=rt.length-1}else if(U.isDataTexture2DArray)t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,it.width,it.height,it.depth,0,At,Q,it.data),K.__maxMipLevel=0;else if(U.isDataTexture3D)t.texImage3D(r.TEXTURE_3D,0,Ue,it.width,it.height,it.depth,0,At,Q,it.data),K.__maxMipLevel=0;else if(rt.length>0&&Vt){for(let Le=0,dt=rt.length;Le<dt;Le++)He=rt[Le],t.texImage2D(r.TEXTURE_2D,Le,Ue,At,Q,He);U.generateMipmaps=!1,K.__maxMipLevel=rt.length-1}else t.texImage2D(r.TEXTURE_2D,0,Ue,At,Q,it),K.__maxMipLevel=0;V(U,Vt)&&X(De,U,it.width,it.height),K.__version=U.version,U.onUpdate&&U.onUpdate(U)}function Je(K,U,Ie){if(U.image.length!==6)return;qe(K,U),t.activeTexture(r.TEXTURE0+Ie),t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE);let De=U&&(U.isCompressedTexture||U.image[0].isCompressedTexture),tt=U.image[0]&&U.image[0].isDataTexture,it=[];for(let Le=0;Le<6;Le++)!De&&!tt?it[Le]=F(U.image[Le],!1,!0,g):it[Le]=tt?U.image[Le].image:U.image[Le];let Vt=it[0],At=S(Vt)||f,Q=s.convert(U.format),Ue=s.convert(U.type),He=q(U.internalFormat,Q,Ue);Ye(r.TEXTURE_CUBE_MAP,U,At);let rt;if(De){for(let Le=0;Le<6;Le++){rt=it[Le].mipmaps;for(let dt=0;dt<rt.length;dt++){let Wt=rt[dt];U.format!==Wn&&U.format!==oa?Q!==null?t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,dt,He,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,dt,He,Wt.width,Wt.height,0,Q,Ue,Wt.data)}}K.__maxMipLevel=rt.length-1}else{rt=U.mipmaps;for(let Le=0;Le<6;Le++)if(tt){t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,He,it[Le].width,it[Le].height,0,Q,Ue,it[Le].data);for(let dt=0;dt<rt.length;dt++){let pn=rt[dt].image[Le].image;t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,dt+1,He,pn.width,pn.height,0,Q,Ue,pn.data)}}else{t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,He,Q,Ue,it[Le]);for(let dt=0;dt<rt.length;dt++){let Wt=rt[dt];t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,dt+1,He,Q,Ue,Wt.image[Le])}}K.__maxMipLevel=rt.length}V(U,At)&&X(r.TEXTURE_CUBE_MAP,U,Vt.width,Vt.height),K.__version=U.version,U.onUpdate&&U.onUpdate(U)}function te(K,U,Ie,De){let tt=U.texture,it=s.convert(tt.format),Vt=s.convert(tt.type),At=q(tt.internalFormat,it,Vt);De===r.TEXTURE_3D||De===r.TEXTURE_2D_ARRAY?t.texImage3D(De,0,At,U.width,U.height,U.depth,0,it,Vt,null):t.texImage2D(De,0,At,U.width,U.height,0,it,Vt,null),t.bindFramebuffer(r.FRAMEBUFFER,K),r.framebufferTexture2D(r.FRAMEBUFFER,Ie,De,i.get(tt).__webglTexture,0),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qt(K,U,Ie){if(r.bindRenderbuffer(r.RENDERBUFFER,K),U.depthBuffer&&!U.stencilBuffer){let De=r.DEPTH_COMPONENT16;if(Ie){let tt=U.depthTexture;tt&&tt.isDepthTexture&&(tt.type===yr?De=r.DEPTH_COMPONENT32F:tt.type===qs&&(De=r.DEPTH_COMPONENT24));let it=jt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,De,U.width,U.height)}else r.renderbufferStorage(r.RENDERBUFFER,De,U.width,U.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,K)}else if(U.depthBuffer&&U.stencilBuffer){if(Ie){let De=jt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,r.DEPTH24_STENCIL8,U.width,U.height)}else r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,U.width,U.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,K)}else{let De=U.texture,tt=s.convert(De.format),it=s.convert(De.type),Vt=q(De.internalFormat,tt,it);if(Ie){let At=jt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,At,Vt,U.width,U.height)}else r.renderbufferStorage(r.RENDERBUFFER,Vt,U.width,U.height)}r.bindRenderbuffer(r.RENDERBUFFER,null)}function yt(K,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,K),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),me(U.depthTexture,0);let De=i.get(U.depthTexture).__webglTexture;if(U.depthTexture.format===bc)r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,De,0);else if(U.depthTexture.format===_c)r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,De,0);else throw new Error("Unknown depthTexture format")}function Ct(K){let U=i.get(K),Ie=K.isWebGLCubeRenderTarget===!0;if(K.depthTexture){if(Ie)throw new Error("target.depthTexture not supported in Cube render targets");yt(U.__webglFramebuffer,K)}else if(Ie){U.__webglDepthbuffer=[];for(let De=0;De<6;De++)t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer[De]),U.__webglDepthbuffer[De]=r.createRenderbuffer(),Qt(U.__webglDepthbuffer[De],K,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=r.createRenderbuffer(),Qt(U.__webglDepthbuffer,K,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(K){let U=K.texture,Ie=i.get(K),De=i.get(U);K.addEventListener("dispose",de),De.__webglTexture=r.createTexture(),De.__version=U.version,d.memory.textures++;let tt=K.isWebGLCubeRenderTarget===!0,it=K.isWebGLMultisampleRenderTarget===!0,Vt=U.isDataTexture3D||U.isDataTexture2DArray,At=S(K)||f;if(f&&U.format===oa&&(U.type===yr||U.type===Eo)&&(U.format=Wn,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),tt){Ie.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)Ie.__webglFramebuffer[Q]=r.createFramebuffer()}else if(Ie.__webglFramebuffer=r.createFramebuffer(),it)if(f){Ie.__webglMultisampledFramebuffer=r.createFramebuffer(),Ie.__webglColorRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Ie.__webglColorRenderbuffer);let Q=s.convert(U.format),Ue=s.convert(U.type),He=q(U.internalFormat,Q,Ue),rt=jt(K);r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,He,K.width,K.height),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer),r.bindRenderbuffer(r.RENDERBUFFER,null),K.depthBuffer&&(Ie.__webglDepthRenderbuffer=r.createRenderbuffer(),Qt(Ie.__webglDepthRenderbuffer,K,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(tt){t.bindTexture(r.TEXTURE_CUBE_MAP,De.__webglTexture),Ye(r.TEXTURE_CUBE_MAP,U,At);for(let Q=0;Q<6;Q++)te(Ie.__webglFramebuffer[Q],K,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q);V(U,At)&&X(r.TEXTURE_CUBE_MAP,U,K.width,K.height),t.bindTexture(r.TEXTURE_CUBE_MAP,null)}else{let Q=r.TEXTURE_2D;Vt&&(f?Q=U.isDataTexture3D?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(Q,De.__webglTexture),Ye(Q,U,At),te(Ie.__webglFramebuffer,K,r.COLOR_ATTACHMENT0,Q),V(U,At)&&X(r.TEXTURE_2D,U,K.width,K.height),t.bindTexture(r.TEXTURE_2D,null)}K.depthBuffer&&Ct(K)}function wt(K){let U=K.texture,Ie=S(K)||f;if(V(U,Ie)){let De=K.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,tt=i.get(U).__webglTexture;t.bindTexture(De,tt),X(De,U,K.width,K.height),t.bindTexture(De,null)}}function vt(K){if(K.isWebGLMultisampleRenderTarget)if(f){let U=K.width,Ie=K.height,De=r.COLOR_BUFFER_BIT;K.depthBuffer&&(De|=r.DEPTH_BUFFER_BIT),K.stencilBuffer&&(De|=r.STENCIL_BUFFER_BIT);let tt=i.get(K);t.bindFramebuffer(r.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglFramebuffer),r.blitFramebuffer(0,0,U,Ie,0,0,U,Ie,De,r.NEAREST),t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function jt(K){return f&&K.isWebGLMultisampleRenderTarget?Math.min(b,K.samples):0}function Dn(K){let U=d.render.frame;_.get(K)!==U&&(_.set(K,U),K.update())}let mi=!1,ni=!1;function Gt(K,U){K&&K.isWebGLRenderTarget&&(mi===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),mi=!0),K=K.texture),me(K,U)}function ii(K,U){K&&K.isWebGLCubeRenderTarget&&(ni===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),ni=!0),K=K.texture),Fe(K,U)}this.allocateTextureUnit=ne,this.resetTextureUnits=ge,this.setTexture2D=me,this.setTexture2DArray=pe,this.setTexture3D=N,this.setTextureCube=Fe,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=vt,this.safeSetTexture2D=Gt,this.safeSetTextureCube=ii}function e1(r,e,t){let i=t.isWebGL2;function o(s){let d;if(s===ra)return r.UNSIGNED_BYTE;if(s===bv)return r.UNSIGNED_SHORT_4_4_4_4;if(s===_v)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Mv)return r.UNSIGNED_SHORT_5_6_5;if(s===xv)return r.BYTE;if(s===yv)return r.SHORT;if(s===wc)return r.UNSIGNED_SHORT;if(s===wv)return r.INT;if(s===qs)return r.UNSIGNED_INT;if(s===yr)return r.FLOAT;if(s===Eo)return i?r.HALF_FLOAT:(d=e.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(s===Sv)return r.ALPHA;if(s===oa)return r.RGB;if(s===Wn)return r.RGBA;if(s===Ev)return r.LUMINANCE;if(s===Av)return r.LUMINANCE_ALPHA;if(s===bc)return r.DEPTH_COMPONENT;if(s===_c)return r.DEPTH_STENCIL;if(s===Tv)return r.RED;if(s===Lv)return r.RED_INTEGER;if(s===Rv)return r.RG;if(s===Cv)return r.RG_INTEGER;if(s===Dv)return r.RGB_INTEGER;if(s===Fv)return r.RGBA_INTEGER;if(s===lp||s===cp||s===dp||s===hp)if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(s===lp)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===cp)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===dp)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hp)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===up||s===fp||s===pp||s===mp)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(s===up)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===fp)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===pp)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===mp)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pv)return d=e.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===gp||s===vp)&&(d=e.get("WEBGL_compressed_texture_etc"),d!==null)){if(s===gp)return d.COMPRESSED_RGB8_ETC2;if(s===vp)return d.COMPRESSED_RGBA8_ETC2_EAC}if(s===kv||s===Nv||s===Iv||s===Ov||s===Bv||s===Uv||s===zv||s===Gv||s===Vv||s===Hv||s===Wv||s===qv||s===Xv||s===Yv||s===Kv||s===Zv||s===Jv||s===Qv||s===$v||s===ex||s===tx||s===nx||s===ix||s===rx||s===ox||s===ax||s===sx||s===lx)return d=e.get("WEBGL_compressed_texture_astc"),d!==null?s:null;if(s===jv)return d=e.get("EXT_texture_compression_bptc"),d!==null?s:null;if(s===Xs)return i?r.UNSIGNED_INT_24_8:(d=e.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:o}}var nd=class extends In{constructor(e=[]){super(),this.cameras=e}};nd.prototype.isArrayCamera=!0;var pA={type:"move"},gl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,s=null,d=null,f=this._targetRay,v=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(f!==null&&(o=t.getPose(e.targetRaySpace,i),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(pA))),g&&e.hand){d=!0;for(let R of e.hand.values()){let F=t.getJointPose(R,i);if(g.joints[R.jointName]===void 0){let x=new Gr;x.matrixAutoUpdate=!1,x.visible=!1,g.joints[R.jointName]=x,g.add(x)}let S=g.joints[R.jointName];F!==null&&(S.matrix.fromArray(F.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.jointRadius=F.radius),S.visible=F!==null}let M=g.joints["index-finger-tip"],b=g.joints["thumb-tip"],_=M.position.distanceTo(b.position),p=.02,C=.005;g.inputState.pinching&&_>p+C?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=p-C&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else v!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(v.matrix.fromArray(s.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),s.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(s.linearVelocity)):v.hasLinearVelocity=!1,s.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(s.angularVelocity)):v.hasAngularVelocity=!1));return f!==null&&(f.visible=o!==null),v!==null&&(v.visible=s!==null),g!==null&&(g.visible=d!==null),this}};var nu=class extends Ei{constructor(e,t){super();let i=this,o=e.state,s=null,d=1,f=null,v="local-floor",g=null,M=[],b=new Map,_=new In;_.layers.enable(1),_.viewport=new Ft;let p=new In;p.layers.enable(2),p.viewport=new Ft;let C=[_,p],R=new nd;R.layers.enable(1),R.layers.enable(2);let F=null,S=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(ge){let ne=M[ge];return ne===void 0&&(ne=new gl,M[ge]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(ge){let ne=M[ge];return ne===void 0&&(ne=new gl,M[ge]=ne),ne.getGripSpace()},this.getHand=function(ge){let ne=M[ge];return ne===void 0&&(ne=new gl,M[ge]=ne),ne.getHandSpace()};function x(ge){let ne=b.get(ge.inputSource);ne&&ne.dispatchEvent({type:ge.type,data:ge.inputSource})}function V(){b.forEach(function(ge,ne){ge.disconnect(ne)}),b.clear(),F=null,S=null,o.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),Y.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ge){d=ge,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ge){v=ge,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f},this.getSession=function(){return s},this.setSession=async function(ge){if(s=ge,s!==null){s.addEventListener("select",x),s.addEventListener("selectstart",x),s.addEventListener("selectend",x),s.addEventListener("squeeze",x),s.addEventListener("squeezestart",x),s.addEventListener("squeezeend",x),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X);let ne=t.getContextAttributes();ne.xrCompatible!==!0&&await t.makeXRCompatible();let me={antialias:ne.antialias,alpha:ne.alpha,depth:ne.depth,stencil:ne.stencil,framebufferScaleFactor:d},pe=new XRWebGLLayer(s,t,me);s.updateRenderState({baseLayer:pe}),f=await s.requestReferenceSpace(v),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}};function X(ge){let ne=s.inputSources;for(let me=0;me<M.length;me++)b.set(ne[me],M[me]);for(let me=0;me<ge.removed.length;me++){let pe=ge.removed[me],N=b.get(pe);N&&(N.dispatchEvent({type:"disconnected",data:pe}),b.delete(pe))}for(let me=0;me<ge.added.length;me++){let pe=ge.added[me],N=b.get(pe);N&&N.dispatchEvent({type:"connected",data:pe})}}let q=new G,k=new G;function Z(ge,ne,me){q.setFromMatrixPosition(ne.matrixWorld),k.setFromMatrixPosition(me.matrixWorld);let pe=q.distanceTo(k),N=ne.projectionMatrix.elements,Fe=me.projectionMatrix.elements,Ve=N[14]/(N[10]-1),Be=N[14]/(N[10]+1),Ye=(N[9]+1)/N[5],qe=(N[9]-1)/N[5],gt=(N[8]-1)/N[0],Je=(Fe[8]+1)/Fe[0],te=Ve*gt,Qt=Ve*Je,yt=pe/(-gt+Je),Ct=yt*-gt;ne.matrixWorld.decompose(ge.position,ge.quaternion,ge.scale),ge.translateX(Ct),ge.translateZ(yt),ge.matrixWorld.compose(ge.position,ge.quaternion,ge.scale),ge.matrixWorldInverse.copy(ge.matrixWorld).invert();let lt=Ve+yt,wt=Be+yt,vt=te-Ct,jt=Qt+(pe-Ct),Dn=Ye*Be/wt*lt,mi=qe*Be/wt*lt;ge.projectionMatrix.makePerspective(vt,jt,Dn,mi,lt,wt)}function de(ge,ne){ne===null?ge.matrixWorld.copy(ge.matrix):ge.matrixWorld.multiplyMatrices(ne.matrixWorld,ge.matrix),ge.matrixWorldInverse.copy(ge.matrixWorld).invert()}this.getCamera=function(ge){R.near=p.near=_.near=ge.near,R.far=p.far=_.far=ge.far,(F!==R.near||S!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,S=R.far);let ne=ge.parent,me=R.cameras;de(R,ne);for(let N=0;N<me.length;N++)de(me[N],ne);ge.matrixWorld.copy(R.matrixWorld),ge.matrix.copy(R.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale);let pe=ge.children;for(let N=0,Fe=pe.length;N<Fe;N++)pe[N].updateMatrixWorld(!0);return me.length===2?Z(R,_,p):R.projectionMatrix.copy(_.projectionMatrix),R};let he=null;function xe(ge,ne){if(g=ne.getViewerPose(f),g!==null){let pe=g.views,N=s.renderState.baseLayer;o.bindXRFramebuffer(N.framebuffer);let Fe=!1;pe.length!==R.cameras.length&&(R.cameras.length=0,Fe=!0);for(let Ve=0;Ve<pe.length;Ve++){let Be=pe[Ve],Ye=N.getViewport(Be),qe=C[Ve];qe.matrix.fromArray(Be.transform.matrix),qe.projectionMatrix.fromArray(Be.projectionMatrix),qe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ve===0&&R.matrix.copy(qe.matrix),Fe===!0&&R.cameras.push(qe)}}let me=s.inputSources;for(let pe=0;pe<M.length;pe++){let N=M[pe],Fe=me[pe];N.update(Fe,ne,f)}he&&he(ge,ne)}let Y=new eu;Y.setAnimationLoop(xe),this.setAnimationLoop=function(ge){he=ge},this.dispose=function(){}}};function t1(r){function e(S,x){S.fogColor.value.copy(x.color),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function t(S,x,V,X){x.isMeshBasicMaterial?i(S,x):x.isMeshLambertMaterial?(i(S,x),v(S,x)):x.isMeshToonMaterial?(i(S,x),M(S,x)):x.isMeshPhongMaterial?(i(S,x),g(S,x)):x.isMeshStandardMaterial?(i(S,x),x.isMeshPhysicalMaterial?_(S,x):b(S,x)):x.isMeshMatcapMaterial?(i(S,x),p(S,x)):x.isMeshDepthMaterial?(i(S,x),C(S,x)):x.isMeshDistanceMaterial?(i(S,x),R(S,x)):x.isMeshNormalMaterial?(i(S,x),F(S,x)):x.isLineBasicMaterial?(o(S,x),x.isLineDashedMaterial&&s(S,x)):x.isPointsMaterial?d(S,x,V,X):x.isSpriteMaterial?f(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function i(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map),x.alphaMap&&(S.alphaMap.value=x.alphaMap),x.specularMap&&(S.specularMap.value=x.specularMap);let V=r.get(x).envMap;if(V){S.envMap.value=V,S.flipEnvMap.value=V.isCubeTexture&&V._needsFlipEnvMap?-1:1,S.reflectivity.value=x.reflectivity,S.refractionRatio.value=x.refractionRatio;let k=r.get(V).__maxMipLevel;k!==void 0&&(S.maxMipLevel.value=k)}x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity);let X;x.map?X=x.map:x.specularMap?X=x.specularMap:x.displacementMap?X=x.displacementMap:x.normalMap?X=x.normalMap:x.bumpMap?X=x.bumpMap:x.roughnessMap?X=x.roughnessMap:x.metalnessMap?X=x.metalnessMap:x.alphaMap?X=x.alphaMap:x.emissiveMap?X=x.emissiveMap:x.clearcoatMap?X=x.clearcoatMap:x.clearcoatNormalMap?X=x.clearcoatNormalMap:x.clearcoatRoughnessMap&&(X=x.clearcoatRoughnessMap),X!==void 0&&(X.isWebGLRenderTarget&&(X=X.texture),X.matrixAutoUpdate===!0&&X.updateMatrix(),S.uvTransform.value.copy(X.matrix));let q;x.aoMap?q=x.aoMap:x.lightMap&&(q=x.lightMap),q!==void 0&&(q.isWebGLRenderTarget&&(q=q.texture),q.matrixAutoUpdate===!0&&q.updateMatrix(),S.uv2Transform.value.copy(q.matrix))}function o(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity}function s(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function d(S,x,V,X){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*V,S.scale.value=X*.5,x.map&&(S.map.value=x.map),x.alphaMap&&(S.alphaMap.value=x.alphaMap);let q;x.map?q=x.map:x.alphaMap&&(q=x.alphaMap),q!==void 0&&(q.matrixAutoUpdate===!0&&q.updateMatrix(),S.uvTransform.value.copy(q.matrix))}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map),x.alphaMap&&(S.alphaMap.value=x.alphaMap);let V;x.map?V=x.map:x.alphaMap&&(V=x.alphaMap),V!==void 0&&(V.matrixAutoUpdate===!0&&V.updateMatrix(),S.uvTransform.value.copy(V.matrix))}function v(S,x){x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap),x.bumpMap&&(S.bumpMap.value=x.bumpMap,S.bumpScale.value=x.bumpScale,x.side===nn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,S.normalScale.value.copy(x.normalScale),x.side===nn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias)}function M(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap),x.bumpMap&&(S.bumpMap.value=x.bumpMap,S.bumpScale.value=x.bumpScale,x.side===nn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,S.normalScale.value.copy(x.normalScale),x.side===nn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias)}function b(S,x){S.roughness.value=x.roughness,S.metalness.value=x.metalness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap),x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap),x.bumpMap&&(S.bumpMap.value=x.bumpMap,S.bumpScale.value=x.bumpScale,x.side===nn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,S.normalScale.value.copy(x.normalScale),x.side===nn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),r.get(x).envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function _(S,x){b(S,x),S.reflectivity.value=x.reflectivity,S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.sheen&&S.sheen.value.copy(x.sheen),x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap),x.clearcoatNormalMap&&(S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),S.clearcoatNormalMap.value=x.clearcoatNormalMap,x.side===nn&&S.clearcoatNormalScale.value.negate()),S.transmission.value=x.transmission,x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap)}function p(S,x){x.matcap&&(S.matcap.value=x.matcap),x.bumpMap&&(S.bumpMap.value=x.bumpMap,S.bumpScale.value=x.bumpScale,x.side===nn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,S.normalScale.value.copy(x.normalScale),x.side===nn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias)}function C(S,x){x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias)}function R(S,x){x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),S.referencePosition.value.copy(x.referencePosition),S.nearDistance.value=x.nearDistance,S.farDistance.value=x.farDistance}function F(S,x){x.bumpMap&&(S.bumpMap.value=x.bumpMap,S.bumpScale.value=x.bumpScale,x.side===nn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,S.normalScale.value.copy(x.normalScale),x.side===nn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function mA(){let r=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return r.style.display="block",r}function n1(r){r=r||{};let e=r.canvas!==void 0?r.canvas:mA(),t=r.context!==void 0?r.context:null,i=r.alpha!==void 0?r.alpha:!1,o=r.depth!==void 0?r.depth:!0,s=r.stencil!==void 0?r.stencil:!0,d=r.antialias!==void 0?r.antialias:!1,f=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,v=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,g=r.powerPreference!==void 0?r.powerPreference:"default",M=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,b=null,_=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=aa,this.physicallyCorrectLights=!1,this.toneMapping=na,this.toneMappingExposure=1;let R=this,F=!1,S=0,x=0,V=null,X=-1,q=null,k=new Ft,Z=new Ft,de=null,he=e.width,xe=e.height,Y=1,ge=null,ne=null,me=new Ft(0,0,he,xe),pe=new Ft(0,0,he,xe),N=!1,Fe=new zr,Ve=!1,Be=!1,Ye=new Mt,qe=new G,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Je(){return V===null?Y:1}let te=t;function Qt(I,ce){for(let ue=0;ue<I.length;ue++){let re=I[ue],Ge=e.getContext(re,ce);if(Ge!==null)return Ge}return null}try{let I={alpha:i,depth:o,stencil:s,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:v,powerPreference:g,failIfMajorPerformanceCaveat:M};if(e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Wt,!1),te===null){let ce=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&ce.shift(),te=Qt(ce,I),te===null)throw Qt(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let yt,Ct,lt,wt,vt,jt,Dn,mi,ni,Gt,ii,K,U,Ie,De,tt,it,Vt,At,Q,Ue,He;function rt(){yt=new vb(te),Ct=new pb(te,yt,r),yt.init(Ct),Ue=new e1(te,yt,Ct),lt=new Qb(te,yt,Ct),wt=new wb(te),vt=new Hb,jt=new $b(te,yt,lt,vt,Ct,Ue,wt),Dn=new gb(R),mi=new Hx(te,Ct),He=new ub(te,yt,mi,Ct),ni=new xb(te,mi,wt,He),Gt=new _b(te,ni,mi,wt),Vt=new bb(te),De=new mb(vt),ii=new Vb(R,Dn,yt,Ct,He,De),K=new t1(vt),U=new qb(vt),Ie=new jb(yt,Ct),it=new hb(R,Dn,lt,Gt,f),tt=new Jb(R,Gt,Ct),At=new fb(te,yt,wt,Ct),Q=new yb(te,yt,wt,Ct),wt.programs=ii.programs,R.capabilities=Ct,R.extensions=yt,R.properties=vt,R.renderLists=U,R.shadowMap=tt,R.state=lt,R.info=wt}rt();let Le=new nu(R,te);this.xr=Le,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let I=yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(I){I!==void 0&&(Y=I,this.setSize(he,xe,!1))},this.getSize=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),I=new je),I.set(he,xe)},this.setSize=function(I,ce,ue){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}he=I,xe=ce,e.width=Math.floor(I*Y),e.height=Math.floor(ce*Y),ue!==!1&&(e.style.width=I+"px",e.style.height=ce+"px"),this.setViewport(0,0,I,ce)},this.getDrawingBufferSize=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),I=new je),I.set(he*Y,xe*Y).floor()},this.setDrawingBufferSize=function(I,ce,ue){he=I,xe=ce,Y=ue,e.width=Math.floor(I*ue),e.height=Math.floor(ce*ue),this.setViewport(0,0,I,ce)},this.getCurrentViewport=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),I=new Ft),I.copy(k)},this.getViewport=function(I){return I.copy(me)},this.setViewport=function(I,ce,ue,re){I.isVector4?me.set(I.x,I.y,I.z,I.w):me.set(I,ce,ue,re),lt.viewport(k.copy(me).multiplyScalar(Y).floor())},this.getScissor=function(I){return I.copy(pe)},this.setScissor=function(I,ce,ue,re){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,ce,ue,re),lt.scissor(Z.copy(pe).multiplyScalar(Y).floor())},this.getScissorTest=function(){return N},this.setScissorTest=function(I){lt.setScissorTest(N=I)},this.setOpaqueSort=function(I){ge=I},this.setTransparentSort=function(I){ne=I},this.getClearColor=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),I=new ot),I.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(I,ce,ue){let re=0;(I===void 0||I)&&(re|=te.COLOR_BUFFER_BIT),(ce===void 0||ce)&&(re|=te.DEPTH_BUFFER_BIT),(ue===void 0||ue)&&(re|=te.STENCIL_BUFFER_BIT),te.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),U.dispose(),Ie.dispose(),vt.dispose(),Dn.dispose(),Gt.dispose(),He.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",yl),Le.removeEventListener("sessionend",ts),Sr.stop()};function dt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=wt.autoReset,ce=tt.enabled,ue=tt.autoUpdate,re=tt.needsUpdate,Ge=tt.type;rt(),wt.autoReset=I,tt.enabled=ce,tt.autoUpdate=ue,tt.needsUpdate=re,tt.type=Ge}function pn(I){let ce=I.target;ce.removeEventListener("dispose",pn),ri(ce)}function ri(I){ht(I),vt.remove(I)}function ht(I){let ce=vt.get(I).programs;ce!==void 0&&ce.forEach(function(ue){ii.releaseProgram(ue)})}function en(I,ce){I.render(function(ue){R.renderBufferImmediate(ue,ce)})}this.renderBufferImmediate=function(I,ce){He.initAttributes();let ue=vt.get(I);I.hasPositions&&!ue.position&&(ue.position=te.createBuffer()),I.hasNormals&&!ue.normal&&(ue.normal=te.createBuffer()),I.hasUvs&&!ue.uv&&(ue.uv=te.createBuffer()),I.hasColors&&!ue.color&&(ue.color=te.createBuffer());let re=ce.getAttributes();I.hasPositions&&(te.bindBuffer(te.ARRAY_BUFFER,ue.position),te.bufferData(te.ARRAY_BUFFER,I.positionArray,te.DYNAMIC_DRAW),He.enableAttribute(re.position),te.vertexAttribPointer(re.position,3,te.FLOAT,!1,0,0)),I.hasNormals&&(te.bindBuffer(te.ARRAY_BUFFER,ue.normal),te.bufferData(te.ARRAY_BUFFER,I.normalArray,te.DYNAMIC_DRAW),He.enableAttribute(re.normal),te.vertexAttribPointer(re.normal,3,te.FLOAT,!1,0,0)),I.hasUvs&&(te.bindBuffer(te.ARRAY_BUFFER,ue.uv),te.bufferData(te.ARRAY_BUFFER,I.uvArray,te.DYNAMIC_DRAW),He.enableAttribute(re.uv),te.vertexAttribPointer(re.uv,2,te.FLOAT,!1,0,0)),I.hasColors&&(te.bindBuffer(te.ARRAY_BUFFER,ue.color),te.bufferData(te.ARRAY_BUFFER,I.colorArray,te.DYNAMIC_DRAW),He.enableAttribute(re.color),te.vertexAttribPointer(re.color,3,te.FLOAT,!1,0,0)),He.disableUnusedAttributes(),te.drawArrays(te.TRIANGLES,0,I.count),I.count=0},this.renderBufferDirect=function(I,ce,ue,re,Ge,Dt){ce===null&&(ce=gt);let be=Ge.isMesh&&Ge.matrixWorld.determinant()<0,Xe=ns(I,ce,re,Ge);lt.setMaterial(re,be);let H=ue.index,Ne=ue.attributes.position;if(H===null){if(Ne===void 0||Ne.count===0)return}else if(H.count===0)return;let Tt=1;re.wireframe===!0&&(H=ni.getWireframeAttribute(ue),Tt=2),(re.morphTargets||re.morphNormals)&&Vt.update(Ge,ue,re,Xe),He.setup(Ge,re,Xe,ue,H);let Qe,Pt=At;H!==null&&(Qe=mi.get(H),Pt=Q,Pt.setIndex(Qe));let Xn=H!==null?H.count:Ne.count,hn=ue.drawRange.start*Tt,at=ue.drawRange.count*Tt,on=Dt!==null?Dt.start*Tt:0,qr=Dt!==null?Dt.count*Tt:1/0,se=Math.max(hn,on),et=Math.min(Xn,hn+at,on+qr)-1,Tn=Math.max(0,et-se+1);if(Tn!==0){if(Ge.isMesh)re.wireframe===!0?(lt.setLineWidth(re.wireframeLinewidth*Je()),Pt.setMode(te.LINES)):Pt.setMode(te.TRIANGLES);else if(Ge.isLine){let ct=re.linewidth;ct===void 0&&(ct=1),lt.setLineWidth(ct*Je()),Ge.isLineSegments?Pt.setMode(te.LINES):Ge.isLineLoop?Pt.setMode(te.LINE_LOOP):Pt.setMode(te.LINE_STRIP)}else Ge.isPoints?Pt.setMode(te.POINTS):Ge.isSprite&&Pt.setMode(te.TRIANGLES);if(Ge.isInstancedMesh)Pt.renderInstances(se,Tn,Ge.count);else if(ue.isInstancedBufferGeometry){let ct=Math.min(ue.instanceCount,ue._maxInstanceCount);Pt.renderInstances(se,Tn,ct)}else Pt.render(se,Tn)}},this.compile=function(I,ce){_=Ie.get(I),_.init(),I.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ce.layers)&&(_.pushLight(ue),ue.castShadow&&_.pushShadow(ue))}),_.setupLights(),I.traverse(function(ue){let re=ue.material;if(re)if(Array.isArray(re))for(let Ge=0;Ge<re.length;Ge++){let Dt=re[Ge];No(Dt,I,ue)}else No(re,I,ue)})};let Kt=null;function es(I){Kt&&Kt(I)}function yl(){Sr.stop()}function ts(){Sr.start()}let Sr=new eu;Sr.setAnimationLoop(es),typeof window!="undefined"&&Sr.setContext(window),this.setAnimationLoop=function(I){Kt=I,Le.setAnimationLoop(I),I===null?Sr.stop():Sr.start()},Le.addEventListener("sessionstart",yl),Le.addEventListener("sessionend",ts),this.render=function(I,ce){let ue,re;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),ue=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),re=arguments[3]),ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;I.autoUpdate===!0&&I.updateMatrixWorld(),ce.parent===null&&ce.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(ce=Le.getCamera(ce)),I.isScene===!0&&I.onBeforeRender(R,I,ce,ue||V),_=Ie.get(I,C.length),_.init(),C.push(_),Ye.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),Fe.setFromProjectionMatrix(Ye),Be=this.localClippingEnabled,Ve=De.init(this.clippingPlanes,Be,ce),b=U.get(I,p.length),b.init(),p.push(b),wl(I,ce,0,R.sortObjects),b.finish(),R.sortObjects===!0&&b.sort(ge,ne),Ve===!0&&De.beginShadows();let Ge=_.state.shadowsArray;tt.render(Ge,I,ce),_.setupLights(),_.setupLightsView(ce),Ve===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),ue!==void 0&&this.setRenderTarget(ue),it.render(b,I,ce,re);let Dt=b.opaque,be=b.transparent;Dt.length>0&&Ri(Dt,I,ce),be.length>0&&Ri(be,I,ce),V!==null&&(jt.updateRenderTargetMipmap(V),jt.updateMultisampleRenderTarget(V)),I.isScene===!0&&I.onAfterRender(R,I,ce),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1),He.resetDefaultState(),X=-1,q=null,C.pop(),C.length>0?_=C[C.length-1]:_=null,p.pop(),p.length>0?b=p[p.length-1]:b=null};function wl(I,ce,ue,re){if(I.visible===!1)return;if(I.layers.test(ce.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ce);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Fe.intersectsSprite(I)){re&&qe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ye);let be=Gt.update(I),Xe=I.material;Xe.visible&&b.push(I,be,Xe,ue,qe.z,null)}}else if(I.isImmediateRenderObject)re&&qe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ye),b.push(I,null,I.material,ue,qe.z,null);else if((I.isMesh||I.isLine||I.isPoints)&&(I.isSkinnedMesh&&I.skeleton.frame!==wt.render.frame&&(I.skeleton.update(),I.skeleton.frame=wt.render.frame),!I.frustumCulled||Fe.intersectsObject(I))){re&&qe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ye);let be=Gt.update(I),Xe=I.material;if(Array.isArray(Xe)){let H=be.groups;for(let Ne=0,Tt=H.length;Ne<Tt;Ne++){let Qe=H[Ne],Pt=Xe[Qe.materialIndex];Pt&&Pt.visible&&b.push(I,be,Pt,ue,qe.z,Qe)}}else Xe.visible&&b.push(I,be,Xe,ue,qe.z,null)}}let Dt=I.children;for(let be=0,Xe=Dt.length;be<Xe;be++)wl(Dt[be],ce,ue,re)}function Ri(I,ce,ue){let re=ce.isScene===!0?ce.overrideMaterial:null;for(let Ge=0,Dt=I.length;Ge<Dt;Ge++){let be=I[Ge],Xe=be.object,H=be.geometry,Ne=re===null?be.material:re,Tt=be.group;if(ue.isArrayCamera){let Qe=ue.cameras;for(let Pt=0,Xn=Qe.length;Pt<Xn;Pt++){let hn=Qe[Pt];Xe.layers.test(hn.layers)&&(lt.viewport(k.copy(hn.viewport)),_.setupLightsView(hn),ko(Xe,ce,hn,H,Ne,Tt))}}else ko(Xe,ce,ue,H,Ne,Tt)}}function ko(I,ce,ue,re,Ge,Dt){if(I.onBeforeRender(R,ce,ue,re,Ge,Dt),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),I.isImmediateRenderObject){let be=ns(ue,ce,Ge,I);lt.setMaterial(Ge),He.reset(),en(I,be)}else R.renderBufferDirect(ue,ce,re,Ge,I,Dt);I.onAfterRender(R,ce,ue,re,Ge,Dt)}function No(I,ce,ue){ce.isScene!==!0&&(ce=gt);let re=vt.get(I),Ge=_.state.lights,Dt=_.state.shadowsArray,be=Ge.state.version,Xe=ii.getParameters(I,Ge.state,Dt,ce,ue),H=ii.getProgramCacheKey(Xe),Ne=re.programs;re.environment=I.isMeshStandardMaterial?ce.environment:null,re.fog=ce.fog,re.envMap=Dn.get(I.envMap||re.environment),Ne===void 0&&(I.addEventListener("dispose",pn),Ne=new Map,re.programs=Ne);let Tt=Ne.get(H);if(Tt!==void 0){if(re.currentProgram===Tt&&re.lightsStateVersion===be)return Wr(I,Xe),Tt}else Xe.uniforms=ii.getUniforms(I),I.onBuild(Xe,R),I.onBeforeCompile(Xe,R),Tt=ii.acquireProgram(Xe,H),Ne.set(H,Tt),re.uniforms=Xe.uniforms;let Qe=re.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Qe.clippingPlanes=De.uniform),Wr(I,Xe),re.needsLights=z(I),re.lightsStateVersion=be,re.needsLights&&(Qe.ambientLightColor.value=Ge.state.ambient,Qe.lightProbe.value=Ge.state.probe,Qe.directionalLights.value=Ge.state.directional,Qe.directionalLightShadows.value=Ge.state.directionalShadow,Qe.spotLights.value=Ge.state.spot,Qe.spotLightShadows.value=Ge.state.spotShadow,Qe.rectAreaLights.value=Ge.state.rectArea,Qe.ltc_1.value=Ge.state.rectAreaLTC1,Qe.ltc_2.value=Ge.state.rectAreaLTC2,Qe.pointLights.value=Ge.state.point,Qe.pointLightShadows.value=Ge.state.pointShadow,Qe.hemisphereLights.value=Ge.state.hemi,Qe.directionalShadowMap.value=Ge.state.directionalShadowMap,Qe.directionalShadowMatrix.value=Ge.state.directionalShadowMatrix,Qe.spotShadowMap.value=Ge.state.spotShadowMap,Qe.spotShadowMatrix.value=Ge.state.spotShadowMatrix,Qe.pointShadowMap.value=Ge.state.pointShadowMap,Qe.pointShadowMatrix.value=Ge.state.pointShadowMatrix);let Pt=Tt.getUniforms(),Xn=Vr.seqWithValue(Pt.seq,Qe);return re.currentProgram=Tt,re.uniformsList=Xn,Tt}function Wr(I,ce){let ue=vt.get(I);ue.outputEncoding=ce.outputEncoding,ue.instancing=ce.instancing,ue.numClippingPlanes=ce.numClippingPlanes,ue.numIntersection=ce.numClipIntersection,ue.vertexAlphas=ce.vertexAlphas}function ns(I,ce,ue,re){ce.isScene!==!0&&(ce=gt),jt.resetTextureUnits();let Ge=ce.fog,Dt=ue.isMeshStandardMaterial?ce.environment:null,be=V===null?R.outputEncoding:V.texture.encoding,Xe=Dn.get(ue.envMap||Dt),H=ue.vertexColors===!0&&re.geometry&&re.geometry.attributes.color&&re.geometry.attributes.color.itemSize===4,Ne=vt.get(ue),Tt=_.state.lights;if(Ve===!0&&(Be===!0||I!==q)){let se=I===q&&ue.id===X;De.setState(ue,I,se)}let Qe=!1;ue.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Tt.state.version||Ne.outputEncoding!==be||re.isInstancedMesh&&Ne.instancing===!1||!re.isInstancedMesh&&Ne.instancing===!0||Ne.envMap!==Xe||ue.fog&&Ne.fog!==Ge||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==De.numPlanes||Ne.numIntersection!==De.numIntersection)||Ne.vertexAlphas!==H)&&(Qe=!0):(Qe=!0,Ne.__version=ue.version);let Pt=Ne.currentProgram;Qe===!0&&(Pt=No(ue,ce,re));let Xn=!1,hn=!1,at=!1,on=Pt.getUniforms(),qr=Ne.uniforms;if(lt.useProgram(Pt.program)&&(Xn=!0,hn=!0,at=!0),ue.id!==X&&(X=ue.id,hn=!0),Xn||q!==I){if(on.setValue(te,"projectionMatrix",I.projectionMatrix),Ct.logarithmicDepthBuffer&&on.setValue(te,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),q!==I&&(q=I,hn=!0,at=!0),ue.isShaderMaterial||ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshStandardMaterial||ue.envMap){let se=on.map.cameraPosition;se!==void 0&&se.setValue(te,qe.setFromMatrixPosition(I.matrixWorld))}(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&on.setValue(te,"isOrthographic",I.isOrthographicCamera===!0),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial||ue.isShadowMaterial||ue.skinning)&&on.setValue(te,"viewMatrix",I.matrixWorldInverse)}if(ue.skinning){on.setOptional(te,re,"bindMatrix"),on.setOptional(te,re,"bindMatrixInverse");let se=re.skeleton;if(se){let et=se.bones;if(Ct.floatVertexTextures){if(se.boneTexture===null){let Tn=Math.sqrt(et.length*4);Tn=kg(Tn),Tn=Math.max(Tn,4);let ct=new Float32Array(Tn*Tn*4);ct.set(se.boneMatrices);let fu=new jc(ct,Tn,Tn,Wn,yr);se.boneMatrices=ct,se.boneTexture=fu,se.boneTextureSize=Tn}on.setValue(te,"boneTexture",se.boneTexture,jt),on.setValue(te,"boneTextureSize",se.boneTextureSize)}else on.setOptional(te,se,"boneMatrices")}}return(hn||Ne.receiveShadow!==re.receiveShadow)&&(Ne.receiveShadow=re.receiveShadow,on.setValue(te,"receiveShadow",re.receiveShadow)),hn&&(on.setValue(te,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&oi(qr,at),Ge&&ue.fog&&K.refreshFogUniforms(qr,Ge),K.refreshMaterialUniforms(qr,ue,Y,xe),Vr.upload(te,Ne.uniformsList,qr,jt)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Vr.upload(te,Ne.uniformsList,qr,jt),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&on.setValue(te,"center",re.center),on.setValue(te,"modelViewMatrix",re.modelViewMatrix),on.setValue(te,"normalMatrix",re.normalMatrix),on.setValue(te,"modelMatrix",re.matrixWorld),Pt}function oi(I,ce){I.ambientLightColor.needsUpdate=ce,I.lightProbe.needsUpdate=ce,I.directionalLights.needsUpdate=ce,I.directionalLightShadows.needsUpdate=ce,I.pointLights.needsUpdate=ce,I.pointLightShadows.needsUpdate=ce,I.spotLights.needsUpdate=ce,I.spotLightShadows.needsUpdate=ce,I.rectAreaLights.needsUpdate=ce,I.hemisphereLights.needsUpdate=ce}function z(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return V},this.setRenderTarget=function(I,ce=0,ue=0){V=I,S=ce,x=ue,I&&vt.get(I).__webglFramebuffer===void 0&&jt.setupRenderTarget(I);let re=null,Ge=!1,Dt=!1;if(I){let be=I.texture;(be.isDataTexture3D||be.isDataTexture2DArray)&&(Dt=!0);let Xe=vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(re=Xe[ce],Ge=!0):I.isWebGLMultisampleRenderTarget?re=vt.get(I).__webglMultisampledFramebuffer:re=Xe,k.copy(I.viewport),Z.copy(I.scissor),de=I.scissorTest}else k.copy(me).multiplyScalar(Y).floor(),Z.copy(pe).multiplyScalar(Y).floor(),de=N;if(lt.bindFramebuffer(te.FRAMEBUFFER,re),lt.viewport(k),lt.scissor(Z),lt.setScissorTest(de),Ge){let be=vt.get(I.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be.__webglTexture,ue)}else if(Dt){let be=vt.get(I.texture),Xe=ce||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,be.__webglTexture,ue||0,Xe)}},this.readRenderTargetPixels=function(I,ce,ue,re,Ge,Dt,be){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Xe=Xe[be]),Xe){lt.bindFramebuffer(te.FRAMEBUFFER,Xe);try{let H=I.texture,Ne=H.format,Tt=H.type;if(Ne!==Wn&&Ue.convert(Ne)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qe=Tt===Eo&&(yt.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&yt.has("EXT_color_buffer_float"));if(Tt!==ra&&Ue.convert(Tt)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Tt===yr&&(Ct.isWebGL2||yt.has("OES_texture_float")||yt.has("WEBGL_color_buffer_float")))&&!Qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te.checkFramebufferStatus(te.FRAMEBUFFER)===te.FRAMEBUFFER_COMPLETE?ce>=0&&ce<=I.width-re&&ue>=0&&ue<=I.height-Ge&&te.readPixels(ce,ue,re,Ge,Ue.convert(Ne),Ue.convert(Tt),Dt):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{let H=V!==null?vt.get(V).__webglFramebuffer:null;lt.bindFramebuffer(te.FRAMEBUFFER,H)}}},this.copyFramebufferToTexture=function(I,ce,ue=0){let re=Math.pow(2,-ue),Ge=Math.floor(ce.image.width*re),Dt=Math.floor(ce.image.height*re),be=Ue.convert(ce.format);jt.setTexture2D(ce,0),te.copyTexImage2D(te.TEXTURE_2D,ue,be,I.x,I.y,Ge,Dt,0),lt.unbindTexture()},this.copyTextureToTexture=function(I,ce,ue,re=0){let Ge=ce.image.width,Dt=ce.image.height,be=Ue.convert(ue.format),Xe=Ue.convert(ue.type);jt.setTexture2D(ue,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ue.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ue.unpackAlignment),ce.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,re,I.x,I.y,Ge,Dt,be,Xe,ce.image.data):ce.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,re,I.x,I.y,ce.mipmaps[0].width,ce.mipmaps[0].height,be,ce.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,re,I.x,I.y,be,Xe,ce.image),re===0&&ue.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(I,ce,ue,re,Ge=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let{width:Dt,height:be,data:Xe}=ue.image,H=Ue.convert(re.format),Ne=Ue.convert(re.type),Tt;if(re.isDataTexture3D)jt.setTexture3D(re,0),Tt=te.TEXTURE_3D;else if(re.isDataTexture2DArray)jt.setTexture2DArray(re,0),Tt=te.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,re.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,re.unpackAlignment);let Qe=te.getParameter(te.UNPACK_ROW_LENGTH),Pt=te.getParameter(te.UNPACK_IMAGE_HEIGHT),Xn=te.getParameter(te.UNPACK_SKIP_PIXELS),hn=te.getParameter(te.UNPACK_SKIP_ROWS),at=te.getParameter(te.UNPACK_SKIP_IMAGES);te.pixelStorei(te.UNPACK_ROW_LENGTH,Dt),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,be),te.pixelStorei(te.UNPACK_SKIP_PIXELS,I.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,I.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,I.min.z),te.texSubImage3D(Tt,Ge,ce.x,ce.y,ce.z,I.max.x-I.min.x+1,I.max.y-I.min.y+1,I.max.z-I.min.z+1,H,Ne,Xe),te.pixelStorei(te.UNPACK_ROW_LENGTH,Qe),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Pt),te.pixelStorei(te.UNPACK_SKIP_PIXELS,Xn),te.pixelStorei(te.UNPACK_SKIP_ROWS,hn),te.pixelStorei(te.UNPACK_SKIP_IMAGES,at),Ge===0&&re.generateMipmaps&&te.generateMipmap(Tt),lt.unbindTexture()},this.initTexture=function(I){jt.setTexture2D(I,0),lt.unbindTexture()},this.resetState=function(){S=0,x=0,V=null,lt.reset(),He.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var id=class r{constructor(e,t=25e-5){this.name="",this.color=new ot(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}};id.prototype.isFogExp2=!0;var rd=class extends Jt{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}};rd.prototype.isScene=!0;var od=class extends Bn{constructor(e,t,i,o,s,d,f,v,g){super(e,t,i,o,s,d,f,v,g),this.needsUpdate=!0}};od.prototype.isCanvasTexture=!0;var E={AddEquation:Br,AdditiveBlending:mc,AmbientLight:Rc,BackSide:nn,BufferAttribute:xn,BufferGeometry:Yt,Camera:Mo,CanvasTexture:od,CircleGeometry:Ch,Color:ot,CustomBlending:yh,DirectionalLight:Fc,DoubleSide:Ir,DynamicDrawUsage:yx,Euler:bo,FogExp2:id,Frustum:zr,Group:Gr,HalfFloatType:Eo,IcosahedronGeometry:Dh,InstancedBufferAttribute:Tc,InstancedBufferGeometry:Lc,InstancedMesh:Bc,Line:Fo,LineBasicMaterial:ja,LineLoop:Uc,LineSegments:zc,LinearFilter:Kn,LinearMipmapLinearFilter:ia,Matrix4:Mt,Mesh:fi,MeshBasicMaterial:Ka,MeshPhongMaterial:Ic,NearestFilter:Cn,NoBlending:Or,NormalBlending:So,OneFactor:bh,OneMinusSrcAlphaFactor:Gs,PerspectiveCamera:In,PlaneGeometry:el,PointLight:Nc,Points:Vc,Quaternion:Si,RGBAFormat:Wn,RepeatWrapping:qa,RingGeometry:Fh,Scene:rd,ShaderMaterial:Ji,Sphere:Ai,SphereGeometry:Ph,Sprite:Yc,SpriteMaterial:Za,SrcAlphaFactor:zs,TetrahedronGeometry:kh,UnsignedByteType:ra,Vector2:je,Vector3:G,Vector4:Ft,WebGLRenderTarget:Mr,WebGLRenderer:n1,ZeroFactor:wh,sRGBEncoding:_h},i1=`<canvas id="gl"></canvas>

<div id="hud">

  <!-- the scale bar, sized by writeHUD to a round number of units -->
  <div id="sbar"><i></i><span id="sbar-t">\u2014</span></div>

  <!-- The rail. Every pane that used to hold a corner of the frame opens from
       here instead, so the cosmos is the whole picture until a tool is asked
       for. The glyphs are the ones the buttons already used. See DOCK. -->
  <div class="glass" id="dock">
    <b id="dkgrip" data-i18n-title="dock.grip"></b>
    <!-- data-icon names the host's icon for each button, first choice first;
         a host that has an icon set swaps the glyph for it (see HOST.icon),
         and the page on its own keeps the glyph. -->
    <u id="dk-search" data-icon="search" data-i18n-title="dock.search">&#x2315;</u>
    <u id="dk-idp" data-icon="gauge" data-i18n-title="dock.idp">&#x25CE;</u>
    <u id="dk-leg" data-icon="sparkles" data-i18n-title="dock.leg">&#x2726;</u>
    <u id="dk-ctl" data-icon="sliders-horizontal" data-i18n-title="dock.ctl">&#x2699;&#xFE0E;</u>
    <u id="dk-keys" data-icon="circle-help help-circle" data-i18n-title="dock.keys">?</u>
    <i></i>
    <u id="dk-gen" data-icon="history" data-i18n-title="dock.gen">&#x25CC;</u>
    <u id="dk-card" data-icon="camera" data-i18n-title="dock.card">&#x25CF;</u>
  </div>

  <div class="pane glass" id="idp">
    <div class="ttl"><b>VAULT ORRERY</b><i class="fx" id="instog" data-i18n-title="hud.inst.t">[ \u22EF ]</i></div>
    <div class="bd">
      <div class="big" id="vault-name">EMPTY SPACE</div>
      <div class="sub" data-i18n="hud.sub">\uD3F4\uB354\uB294 \uD56D\uC131 \xB7 \uB178\uD2B8\uB294 \uD589\uC131</div>
      <div class="row"><span>NODES</span><span id="s-nodes">0</span></div>
      <div class="row"><span>EDGES</span><span id="s-edges">0</span></div>
      <div class="row"><span>SYSTEMS</span><span id="s-sys">0</span></div>
      <!-- Collected since the host metadata went in and never shown until now.
           Clickable, because a count of dead links is a job rather than a
           statistic: it filters the cosmos down to the notes carrying them. -->
      <div class="row brk" id="r-broken" title=""><span data-i18n="hud.broken">\uB04A\uC5B4\uC9C4 \uB9C1\uD06C</span><span id="s-broken">0</span></div>
      <div class="row"><span>SPAN</span><span id="s-span">\u2014</span></div>
      <!-- which link types are drawn, cycled with L. It used to sit in the
           gesture panel, which is gone; it is vault state, not hand state. -->
      <div class="row"><span>LINK LAYER</span><span id="g-layer">ALL</span></div>
      <!-- the three link types now differ in stroke as well as in colour, and
           a convention nobody is told is not a convention. Tinted to the
           EDGE_TINT entries they stand for, so the key and the cosmos cannot
           drift apart without it being visible here. -->
      <div class="row lk">
        <span style="color:#53d8ff">\u2501\u2501 WIKI</span>
        <span style="color:#ff9d3c">\u2501 \u2501 SRC</span>
      </div>
      <!-- The camera's readings. Instrument data rather than vault data: worth
           having when you are measuring, noise when you are reading, so they
           sit behind the [ \u22EF ] in the title bar. The values are still written
           every frame \u2014 render diagnostics reads them from here. -->
      <div id="inst">
      <div class="row"><span>RANGE</span><span id="s-dist">\u2014</span></div>
      <!-- what one pixel is worth at the range the camera is focused on; the
           bar at the bottom of the frame is the same number drawn -->
      <div class="row"><span>SCALE</span><span id="s-scale">\u2014</span></div>
      <div class="row"><span>FPS</span><span id="s-fps" title="click for frame budget">\u2014</span></div>
      <div class="bar"><i style="width:100%"></i></div>
      </div>
      <!-- opened by clicking FPS; see the PERF block for what fills it -->
      <div id="perf">
        <div class="hd">FRAME BUDGET \xB7 MS</div>
        <div class="row"><span>SIM</span><span id="p-sim">\u2014</span></div>
        <div class="row"><span>PICK</span><span id="p-pick">\u2014</span></div>
        <div class="row"><span>BODIES</span><span id="p-inst">\u2014</span></div>
        <div class="row"><span>LINKS</span><span id="p-link">\u2014</span></div>
        <div class="row"><span>TRAILS</span><span id="p-trlms">\u2014</span></div>
        <div class="row"><span>SPRITES</span><span id="p-spr">\u2014</span></div>
        <div class="row"><span>SUBMIT</span><span id="p-draw">\u2014</span></div>
        <div class="row"><span>CPU TOTAL</span><span id="p-tot">\u2014</span></div>
        <div class="hd" style="margin-top:5px">GEOMETRY</div>
        <div class="row"><span>LINK PTS</span><span id="p-lv">\u2014</span></div>
        <div class="row"><span>OFF SCREEN</span><span id="p-cull">\u2014</span></div>
        <div class="row"><span>TRAILS</span><span id="p-trl">\u2014</span></div>
        <div class="row"><span>DRAW CALLS</span><span id="p-dc">\u2014</span></div>
      </div>
    </div>
  </div>

  <div class="pane glass foldable" id="leg">
    <div class="ttl"><b>STAR SYSTEMS</b>
      <span class="tr"><i class="fx" id="legsort">#</i><i id="l-cnt">0</i><i class="fx" id="legfold">[ \u2212 ]</i></span>
    </div>
    <div class="bd" id="legbody"></div>
  </div>

  <div class="pane glass" id="ctl">
    <div class="ttl" id="ctltl"><b>ORRERY CONTROL</b><span id="ctlfold">[ \u2212 ]</span></div>
    <div class="bd">
      <!-- Both shelves are filled by the CONTROL DECK block from the KNOBS
           table, not written out here. Thirty-odd sliders spelt in markup is
           thirty chances for an id to disagree with the code that reads it,
           and \u2014 the reason it changed \u2014 which shelf a knob sits on is the
           reader's to decide and cannot be a fact about the document. -->
      <div id="ctlknobs">
        <!-- Above the knobs because it is the knobs: eight of them at once. -->
        <div id="qrow" data-i18n-title="q.t"><b>QUALITY</b>
          <div class="langsel qsel" id="qsel">
            <u data-q="cinematic">CINEMA</u><u data-q="balanced">BALANCED</u><u data-q="fast">FAST</u>
          </div>
        </div>
        <div id="ctlgrid"></div>
        <div id="advtog">\u25B8 ADVANCED</div>
        <div id="ctladv"></div>
      </div>
      <div class="sep"></div>
      <div class="vs">
        <div class="langsel" id="langsel">
          <u data-l="ko">\uD55C</u><u data-l="en">EN</u><u data-l="ja">\u65E5</u><u data-l="zh">\u4E2D</u>
        </div>
        <div class="mini" id="b-load" data-i18n="btn.load">\u25A3 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30</div>
        <div class="mini am" id="b-clear" style="display:none" data-i18n="btn.clear">\u2715 \uBCFC\uD2B8 \uBE44\uC6B0\uAE30</div>
        <div class="mini" id="b-gen" data-i18n="btn.gen" data-i18n-title="btn.gen.t">\u25CC \uD56D\uC131\uACC4 \uC0DD\uC131</div>
        <div class="mini" id="b-post" data-i18n="btn.post" data-i18n-title="btn.post.t">\u2913 \uD3EC\uC2A4\uD130</div>
        <div class="mini" id="b-snd" data-i18n="btn.snd" data-i18n-title="btn.snd.t">\u266A \uC0AC\uC6B4\uB4DC</div>
        <div class="mini" id="b-rst" data-i18n="btn.rst">\u21BA \uC124\uC815 \uCD08\uAE30\uD654</div>
      </div>
    </div>
  </div>

  <div class="pane glass foldable" id="keys">
    <div class="ttl"><b>SHORTCUTS</b>
      <span class="tr"><i class="fx" id="keyshelp" data-i18n-title="guide.open">[ ? ]</i><i class="fx" id="keysfold">[ \u2212 ]</i></span>
    </div>
    <div class="bd" style="padding:7px 10px">
      <div class="row" id="k-open" style="display:none"><span>OPEN NOTE</span><span>O \xB7 CTRL-CLICK</span></div>
      <div class="row"><span>COMMAND</span><span>/ \xB7 CTRL-K</span></div>
      <div class="row"><span>MIND MAP</span><span>M \xB7 DBL-CLICK</span></div>
      <div class="row"><span>GENESIS</span><span>G</span></div>
      <div class="row"><span>RIPPLE \xB7 POSTER</span><span>SPACE \xB7 P</span></div>
      <div class="row"><span>PHOTO CARD</span><span>C</span></div>
      <div class="row"><span>LINK LAYER</span><span>L</span></div>
      <div class="row"><span>REFERENCE PLANE</span><span>X</span></div>
      <div class="row"><span>RESET \xB7 HIDE HUD</span><span>R \xB7 H</span></div>
      <div class="row"><span>GUIDE</span><span>?</span></div>
      <div class="row"><span>DRAG / WHEEL</span><span>ORBIT \xB7 ZOOM</span></div>
      <div class="row"><span>RIGHT-DRAG</span><span>PAN</span></div>
      <div class="row"><span>SHIFT+DRAG</span><span>MOVE NODE</span></div>
    </div>
  </div>

  <div class="pane glass" id="insp">
    <div class="ttl"><b>NODE INSPECTOR</b><span id="i-kind">\u2014</span></div>
    <div class="bd">
      <div id="i-empty" data-i18n="insp.empty">\uB300\uC0C1\uC744 \uC9C0\uC815\uD558\uC2ED\uC2DC\uC624<br><span style="opacity:.6">\uB178\uB4DC\uB97C \uD074\uB9AD</span></div>
      <div id="i-real" style="display:none">
        <div id="i-name"></div>
        <div id="i-path"></div>
        <!-- What you can do with the note comes straight after which note it
             is. At the foot of the panel the buttons were below every link the
             note has, which on a well-linked note is off the bottom of the
             pane \u2014 the actions went missing exactly on the notes that matter. -->
        <div id="i-acts">
        <div class="mini host vio" id="i-open" style="display:none" data-i18n="insp.open">\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30 [O]</div>
        <div class="mini am" id="i-go" data-i18n="insp.go">\u25CE \uC774\uB3D9\uD558\uAE30</div>
        <div class="mini" id="i-mm" data-i18n="insp.mm">\u25C8 \uB9C8\uC778\uB4DC\uB9F5 \uC5F4\uAE30 [M]</div>
        <div class="mini" id="i-ripple" data-i18n="insp.ripple">\u25C9 \uC5EC\uAE30\uC11C \uD30C\uBB38 \uC77C\uC73C\uD0A4\uAE30 [SPACE]</div>
        <div class="mini" id="i-route" data-i18n="insp.route">\u25C7 \uC5EC\uAE30\uC11C \uACBD\uB85C \uCC3E\uAE30</div>
        <div class="mini" id="i-core" data-i18n="insp.core">\u2605 \uC774 \uB178\uD2B8\uB97C \uC911\uC2EC \uD56D\uC131\uC73C\uB85C</div>
        </div>
        <div class="cbox">
          <div><u id="c-pl">0</u><s data-i18n="cnt.links">\uC5F0\uACB0 \uD589\uC131</s></div>
          <div><u id="c-mo">0</u><s data-i18n="cnt.moons">\uC9C1\uC18D \uC704\uC131</s></div>
          <div><u id="c-mo2">0</u><s data-i18n="cnt.far">\uC5F0\uACB0 \uC704\uC131</s></div>
        </div>
        <!-- the note's own front-matter properties; see propsOf -->
        <div id="i-props"></div>
        <div id="i-tags"></div>
        <div id="i-x"></div>
        <div id="i-links"></div>
        <!-- the orbit this body is actually on \u2014 see orbitReadout() -->
        <div class="cbox orb" id="i-orb">
          <div><u id="o-a">\u2014</u><s data-i18n="orb.a">\uC7A5\uBC18\uACBD</s></div>
          <div><u id="o-e">\u2014</u><s data-i18n="orb.e">\uC774\uC2EC\uB960</s></div>
          <div><u id="o-p">\u2014</u><s data-i18n="orb.p">\uACF5\uC804 \uC8FC\uAE30</s></div>
          <div><u id="o-i">\u2014</u><s data-i18n="orb.i">\uADA4\uB3C4 \uACBD\uC0AC</s></div>
        </div>
      </div>
    </div>
  </div>

  <div class="pane glass" id="gen">
    <div class="ttl"><b data-i18n="gen.ttl">GENESIS \xB7 \uD56D\uC131\uACC4 \uC0DD\uC131</b><span id="gen-date">\u2014</span><span class="fx" id="gen-x" data-i18n-title="gen.close.t">[ \u2715 ]</span></div>
    <div class="bd">
      <div id="genstage"><u id="gen-ph">VOID</u><s id="gen-desc" data-i18n="gen.p0">\uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4</s></div>
      <div id="genrow">
        <u id="gen-play" data-i18n-title="gen.play.t">\u25B6</u>
        <u id="gen-rst" data-i18n-title="gen.rst.t">\u21BA</u>
        <input type="range" id="gen-r" min="0" max="1000" step="1" value="0">
        <u id="gen-spd" data-i18n-title="gen.spd.t">1\xD7</u>
        <s id="gen-cnt">0</s>
      </div>
      <div id="genmarks"></div>
    </div>
  </div>

</div>


<div id="tgt"></div>

<!-- The photo card: a 9:16 frame over the cosmos, the stats chosen beside
     it. The canvas itself is moved into the frame's middle while this is up,
     so what is on screen is the picture that is saved. See PHOTO CARD. -->
<div id="card">
  <div id="card-frame">
    <canvas id="card-bands"></canvas>
    <div id="card-cd"></div>
    <div id="card-recbar"><i id="card-bar"></i><span id="card-t"></span></div>
  </div>
  <div class="glass" id="card-pnl">
    <div class="ttl"><b data-i18n="card.ttl">\uD3EC\uD1A0\uCE74\uB4DC</b>
      <span class="tr"><i id="card-n">0 / 6</i><i class="fx" id="card-x" data-i18n-title="dock.close">&#x2715;</i></span>
    </div>
    <div class="bd">
      <div class="shsel" id="card-shape" data-i18n-title="card.shape.t">
        <u data-s="9:16">9:16</u><u data-s="4:5">4:5</u><u data-s="1:1">1:1</u><u data-s="16:9">16:9</u>
      </div>
      <div id="card-hint" data-i18n="card.hint"></div>
      <div id="card-opts"></div>
      <div id="card-acts">
        <div class="mini" id="card-png" data-i18n="card.png">\u2913 \uC774\uBBF8\uC9C0</div>
        <div class="mini am" id="card-mp4" data-i18n="card.mp4">\u25CF 15\uCD08 \uB179\uD654</div>
      </div>
      <!-- YEAR IN ORBIT: a year-end special, gone after January. See WRAP. -->
      <div class="mini vio" id="card-wrap" data-i18n="card.wrap">\u2726 \uD55C \uD574 \uC6B0\uC8FC \uC601\uC0C1</div>
      <div id="card-wrap-d" data-i18n="card.wrap.d"></div>
    </div>
  </div>
</div>

<div class="glass" id="srch">
  <input id="sin" data-i18n-ph="search.ph" placeholder="\uB178\uD2B8 \uAC80\uC0C9 \u2026" autocomplete="off" spellcheck="false">
  <span id="sx" data-i18n-title="search.close.t" title="\uB2EB\uAE30 [Esc]">\u2715</span>
  <div id="sres"></div>
</div>

<div id="mind">
  <div class="glass" id="mindbox">
    <div class="ttl">
      <b style="flex:0 0 auto">MIND MAP</b>
      <div id="mmnav">
        <div id="mmback" data-i18n="mm.back">\u2190 \uB4A4\uB85C</div>
        <div id="mmcrumbs"></div>
      </div>
      <s id="mm-close" data-i18n="mm.close">\uB2EB\uAE30 [ ESC ]</s>
    </div>
    <div id="mindbody">
      <div id="mmside">
        <div class="mmsec">
          <div id="mm-kind">\u2014</div>
          <div id="mm-name"></div>
          <div id="mm-path"></div>
        </div>
        <div class="mmsec">
          <h4 data-i18n="mm.sec.conn">\uC5F0\uACB0</h4>
          <div class="cbox" style="margin-bottom:0">
            <div><u id="m-pl">0</u><s data-i18n="cnt.links">\uC5F0\uACB0 \uD589\uC131</s></div>
            <div><u id="m-mo">0</u><s data-i18n="cnt.moons">\uC9C1\uC18D \uC704\uC131</s></div>
            <div><u id="m-mo2">0</u><s data-i18n="cnt.far">\uC5F0\uACB0 \uC704\uC131</s></div>
          </div>
        </div>
        <div class="mmsec" id="mm-tagsec">
          <h4 data-i18n="mm.sec.tags">\uD0DC\uADF8</h4>
          <div id="mm-tags" style="display:flex;flex-wrap:wrap;gap:4px"></div>
        </div>
        <div class="mmsec">
          <h4 data-i18n="mm.sec.excerpt">\uBC1C\uCDCC</h4>
          <div id="mm-x"></div>
        </div>
        <div class="mmsec">
          <h4 data-i18n="mm.sec.links">\uB9C1\uD06C</h4>
          <div id="mm-links"></div>
        </div>
        <div class="mmsec act">
          <div class="mini host vio" id="mm-open" style="display:none" data-i18n="mm.open">\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30</div>
          <div class="mini am" id="mm-go" data-i18n="mm.go">\u25CE \uC774 \uB178\uB4DC\uB85C \uC774\uB3D9</div>
          <div class="mini" id="mm-center" data-i18n="mm.center">\u25C8 \uC774 \uB178\uB4DC\uB97C \uC911\uC2EC\uC73C\uB85C</div>
        </div>
      </div>
    </div>
    <div id="mmfoot">
      <div id="mmview">
        <u id="mm-hop" data-i18n="mm.hop" data-i18n-title="mm.hop.t">\u25CC 2\uD649</u>
        <i id="mmkeys" data-i18n="mm.keys"></i>
      </div>
      <div id="mmlegend">
        <b><u style="background:#5cd8ff"></u><i data-i18n="leg.wiki" style="font-style:normal">\uC704\uD0A4\uB9C1\uD06C</i></b>
        <b><u style="background:repeating-linear-gradient(90deg,#ff9d3c 0 4px,transparent 4px 7px)"></u><i data-i18n="leg.src" style="font-style:normal">\uCD9C\uCC98</i></b>
        <b id="mmleg2" style="display:none"><u style="background:rgba(150,210,255,.4)"></u><i data-i18n="mm.hop2" style="font-style:normal">2\uD649</i></b>
      </div>
      <div id="mmhint" data-i18n="mm.hint">\uD074\uB9AD = \uC120\uD0DD \xB7 \uB354\uBE14\uD074\uB9AD = \uC911\uC2EC \uC774\uB3D9<br>\uB04C\uAE30 = \uC2DC\uC810 \uD68C\uC804 \xB7 \uD720 = \uD655\uB300</div>
    </div>
  </div>
</div>

<div id="hint">
  <u>EMPTY SPACE</u>
  <b data-i18n="hint.body">\uC544\uC9C1 \uBCFC\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD3F4\uB354\uB97C \uC774 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uAC70\uB098 \uC544\uB798 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694.</b>
  <em id="hint-btn" data-i18n="btn.load">\u25A3 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30</em>
</div>

<div id="intro">
  <div class="glass" id="introcard">
    <!-- The title stays English with every other pane's: it is what this card
         is identified by, and see the I18N block on why chrome does not move. -->
    <div class="ttl"><b>FIRST FLIGHT</b><span class="fx" id="introx">[ \u2715 ]</span></div>
    <div class="bd">
      <p id="introlede" data-i18n="intro.lede">\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131\uC785\uB2C8\uB2E4. \uC544\uB798 \uB137\uC774\uBA74 \uCDA9\uBD84\uD788 \uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>
      <div class="introrow"><u data-i18n="intro.k1">\uB04C\uAE30 \xB7 \uD720</u><b data-i18n="intro.d1">\uB458\uB7EC\uBCF4\uAE30 \u2014 \uADA4\uB3C4 \uD68C\uC804\uACFC \uD655\uB300</b></div>
      <!-- Right-drag gets its own line because Obsidian's own graph pans on a
           plain drag: a reader coming from there tries that first, gets a
           turn instead, and concludes there is no pan at all. -->
      <div class="introrow"><u data-i18n="intro.k7">\uC624\uB978\uCABD \uB04C\uAE30</u><b data-i18n="intro.d7">\uD654\uBA74 \uC62E\uAE30\uAE30 \u2014 \uBCF4\uB294 \uACF3\uC744 \uC606\uC73C\uB85C \uBC00\uAE30</b></div>
      <!-- Click before M: the mind map is something you do to a note, so the
           card first has to say how a note is picked. G is on the card because
           it is the one thing here nothing else does, and a reader who never
           presses it has not seen the orrery. / is one [ ? ] away. -->
      <div class="introrow"><u data-i18n="intro.k5">\uD074\uB9AD</u><b data-i18n="intro.d5">\uB178\uD2B8 \uC77D\uAE30 \u2014 \uC18D\uC131\xB7\uB9C1\uD06C\xB7\uBC1C\uCDCC\uAC00 \uC624\uB978\uCABD\uC5D0 \uB739\uB2C8\uB2E4</b></div>
      <div class="introrow"><u data-i18n="intro.k3">M \xB7 \uB354\uBE14\uD074\uB9AD</u><b data-i18n="intro.d3">\uB178\uD2B8 \uD558\uB098\uC758 \uC774\uC6C3\uC744 \uB9C8\uC778\uB4DC\uB9F5\uC73C\uB85C \uD3BC\uCE58\uAE30</b></div>
      <div class="introrow"><u>G</u><b data-i18n="intro.d6">\uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB300\uB85C \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uAE30</b></div>
      <div class="introrow" id="introopen" style="display:none"><u>O</u><b data-i18n="intro.d4">\uACE0\uB978 \uB178\uD2B8\uB97C \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30</b></div>
      <p id="introfoot" data-i18n="intro.foot">\uB098\uBA38\uC9C0\uB294 \uC67C\uCABD \uC544\uB798 SHORTCUTS \uBAA9\uB85D\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. [ ? ] \uB97C \uB204\uB974\uBA74 \uC774 \uC548\uB0B4\uAC00 \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4.</p>
      <div id="introbtns">
        <div class="btn" id="introgen" data-i18n="intro.gen">\u25CC \uC81C\uB124\uC2DC\uC2A4 \uBCF4\uAE30</div>
        <div class="btn alt" id="introgo" data-i18n="intro.go">\u25B6 \uB458\uB7EC\uBCF4\uAE30</div>
      </div>
    </div>
  </div>
</div>

<div id="guide">
  <div class="glass" id="guidecard">
    <!-- Titles stay English with the rest of the HUD chrome; see the I18N
         block on why the panes do not move and the prose does. -->
    <div class="ttl"><b>GUIDE</b><span class="fx" id="guidex">[ \u2715 ]</span></div>
    <div class="bd">
      <p id="guidelede" data-i18n="guide.lede">\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131, \uC778\uC6A9\uB41C \uCD9C\uCC98\uB294 \uC704\uC131\uC785\uB2C8\uB2E4. \uC544\uB798\uB294 \uD654\uBA74\uC774 \uD560 \uC218 \uC788\uB294 \uC77C \uC804\uBD80\uC785\uB2C8\uB2E4.</p>
      <div id="guidebody"></div>
      <p id="guidefoot"></p>
    </div>
  </div>
</div>

<div id="toast"></div>

<input type="file" id="fpick" webkitdirectory directory multiple
       accept=".md,.markdown,.txt" style="display:none">
<input type="file" id="fpick2" webkitdirectory directory multiple
       accept=".md,.markdown,.txt" style="display:none">

<div id="drop"><u>VAULT DROP<b data-i18n="drop.body">\uD3F4\uB354\uB098 \uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uB193\uC73C\uBA74 \uADF8 \uBCFC\uD2B8\uB85C \uC6B0\uC8FC\uB97C \uB9CC\uB4ED\uB2C8\uB2E4</b></u></div>

<div id="load">
  <div id="loadmsg">READING VAULT</div>
  <div id="loadbar"><i></i></div>
  <div id="loadsub"></div>
</div>

<div id="boot">
  <h1>VAULT ORRERY</h1>
  <h2 data-i18n="boot.tag">\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131 \u2014 \uBCFC\uD2B8\uAC00 \uC790\uB77C\uC628 \uACFC\uC815\uC744 \uB2E4\uC2DC \uBD05\uB2C8\uB2E4</h2>
  <div id="blog"></div>
  <div class="langsel" id="blangsel">
    <u data-l="ko">\uD55C\uAD6D\uC5B4</u><u data-l="en">English</u><u data-l="ja">\u65E5\u672C\u8A9E</u><u data-l="zh">\u4E2D\u6587</u>
  </div>
  <div id="bpick" data-i18n="boot.pick">\uBCFC\uD2B8 \uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uBA74 \uADF8 \uADDC\uBAA8\uC5D0 \uB9DE\uB294 \uD589\uC131\uACC4\uAC00 \uB9CC\uB4E4\uC5B4\uC9D1\uB2C8\uB2E4.</div>
  <div id="bbtns">
    <div class="btn" id="b-folder" data-i18n="boot.upload">\u25A3 \uD30C\uC77C \uC5C5\uB85C\uB4DC \uD558\uAE30</div>
    <div class="btn alt" id="b-go" data-i18n="boot.start">\u25B6 \uC2DC\uC791\uD558\uAE30</div>
  </div>
  <div id="bnote" data-i18n="boot.note">
    \uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uC9C0 \uC54A\uACE0 \uC2DC\uC791\uD558\uBA74 \uBE48 \uC6B0\uC8FC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4 \u2014 \uC5B8\uC81C\uB4E0 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uC73C\uBA74 \uB429\uB2C8\uB2E4.
  </div>
</div>

<!-- Loaded from disk, never from a CDN: Obsidian's community plugin policy
     forbids fetching remote code at runtime. See THIRD-PARTY-NOTICES.md for
     what belongs in vendor/. -->`;function r1(r,e,t){let i=t||null,o=()=>r.clientWidth||1,s=()=>r.clientHeight||1;function d(n){let a=r.getBoundingClientRect();return(n.clientX-a.left)/(a.width||1)*2-1}function f(n){let a=r.getBoundingClientRect();return-((n.clientY-a.top)/(a.height||1))*2+1}let v=[];function g(n,a,l){window.addEventListener(n,a,l),v.push(()=>window.removeEventListener(n,a,l))}function M(n,a,l){document.addEventListener(n,a,l),v.push(()=>document.removeEventListener(n,a,l))}function b(n,a,l){window.removeEventListener(n,a,l)}let _=e&&typeof e.get=="function"?e:(()=>{let n=new Map;return{get:a=>n.has(a)?n.get(a):null,set:(a,l)=>{n.set(a,String(l))}}})(),p=n=>r.querySelector("#"+n),C=Math.PI*2,R=(n,a,l)=>n<a?a:n>l?l:n,F=(n,a,l)=>n+(a-n)*l,S={on:!!(typeof i!="undefined"&&i&&i.float||/[?&]float=1\b/.test(location.search)),fit:typeof i!="undefined"&&i&&+i.fit>0?+i.fit:.6,linkGain:2.6,linkWidth:1.5,linkRest:.35},x={on:S.on||!!(typeof i!="undefined"&&i&&i.mini||/[?&]mini=1\b/.test(location.search)),step:S.on?1e3/30:1e3/20},V={last:0,touch:performance.now(),idleMs:2e4,idleStep:1e3/30,on:!1,share:.2,maxStep:1e3/8,awayMs:2e3,cost:0};function X(){V.touch=performance.now()}x.on&&r.classList.add("mini"),S.on&&r.classList.add("float");let q={open:new Set,pin:new Set},k=["idp","leg","ctl","keys"],Z=null,de=null,he=null,xe=0,Y={on:!1,frame:null,hole:null,shot:!1,rec:null,cd:0,sel:[],vals:null,bands:null,out:null,wrap:!1,wrapRate:void 0},ge=n=>String(n).replace(/[&<>]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[a]),ne=["ko","en","ja","zh"],me={"btn.load":["\u25A3 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30","\u25A3 OPEN VAULT","\u25A3 \u30DC\u30EB\u30C8\u3092\u958B\u304F","\u25A3 \u6253\u5F00\u4ED3\u5E93"],"btn.clear":["\u2715 \uBCFC\uD2B8 \uBE44\uC6B0\uAE30","\u2715 CLEAR VAULT","\u2715 \u30DC\u30EB\u30C8\u3092\u7A7A\u306B","\u2715 \u6E05\u7A7A\u4ED3\u5E93"],"btn.gen":["\u25CC \uD56D\uC131\uACC4 \uC0DD\uC131","\u25CC GENESIS","\u25CC \u661F\u7CFB\u751F\u6210","\u25CC \u661F\u7CFB\u751F\u6210"],"btn.gen.t":["\uBB34\uC5D0\uC11C \uD56D\uC131\uACC4\uAE4C\uC9C0 \u2014 \uC9C0\uC2DD\uCCB4\uACC4\uAC00 \uB9CC\uB4E4\uC5B4\uC9C0\uB294 \uACFC\uC815 [G]","From void to star system \u2014 the knowledge base being made [G]","\u7121\u304B\u3089\u661F\u7CFB\u307E\u3067 \u2014 \u77E5\u8B58\u4F53\u7CFB\u304C\u5F62\u3065\u304F\u3089\u308C\u308B\u904E\u7A0B [G]","\u4ECE\u865A\u65E0\u5230\u661F\u7CFB \u2014 \u77E5\u8BC6\u4F53\u7CFB\u7684\u5F62\u6210\u8FC7\u7A0B [G]"],"btn.post":["\u2913 \uD3EC\uC2A4\uD130","\u2913 POSTER","\u2913 \u30DD\u30B9\u30BF\u30FC","\u2913 \u6D77\u62A5"],"btn.post.t":["HUD \uC5C6\uC774 \uACE0\uD574\uC0C1\uB3C4 PNG \uC800\uC7A5 [P]","Save a high-resolution PNG with no HUD [P]","HUD\u306A\u3057\u3067\u9AD8\u89E3\u50CF\u5EA6PNG\u3092\u4FDD\u5B58 [P]","\u4FDD\u5B58\u65E0HUD\u7684\u9AD8\u5206\u8FA8\u7387PNG [P]"],"btn.snd":["\u266A \uC0AC\uC6B4\uB4DC","\u266A SOUND","\u266A \u30B5\u30A6\u30F3\u30C9","\u266A \u58F0\u97F3"],"btn.snd.t":["\uC570\uBE44\uC5B8\uD2B8 \uC0AC\uC6B4\uB4DC \uCF1C\uAE30 / \uB044\uAE30 [U]","Ambient sound on / off [U]","\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u30B5\u30A6\u30F3\u30C9 \u30AA\u30F3 / \u30AA\u30D5 [U]","\u73AF\u5883\u97F3\u6548 \u5F00 / \u5173 [U]"],"btn.rst":["\u21BA \uC124\uC815 \uCD08\uAE30\uD654","\u21BA RESET","\u21BA \u8A2D\u5B9A\u30EA\u30BB\u30C3\u30C8","\u21BA \u91CD\u7F6E\u8BBE\u7F6E"],"boot.l1":["\uB80C\uB354 \uD30C\uC774\uD504\uB77C\uC778 \uCD08\uAE30\uD654","render pipeline","\u30EC\u30F3\u30C0\u30FC\u30D1\u30A4\u30D7\u30E9\u30A4\u30F3\u521D\u671F\u5316","\u6E32\u67D3\u7BA1\u7EBF\u521D\u59CB\u5316"],"boot.l2":["\uC2EC\uC6B0\uC8FC \uBC30\uACBD \uC0DD\uC131","deep-space backdrop","\u6DF1\u5B87\u5B99\u80CC\u666F\u306E\u751F\u6210","\u6DF1\u7A7A\u80CC\u666F\u751F\u6210"],"boot.l3":["\uD56D\uC131\uACC4 \uADA4\uB3C4 \uC5D4\uC9C4 \uB300\uAE30","orbital engine","\u661F\u7CFB\u8ECC\u9053\u30A8\u30F3\u30B8\u30F3\u5F85\u6A5F","\u661F\u7CFB\u8F68\u9053\u5F15\u64CE\u5F85\u673A"],"boot.l4":["\uC870\uBA85 \xB7 \uADF8\uB808\uC774\uB4DC","light and grade","\u7167\u660E \xB7 \u30B0\u30EC\u30FC\u30C9","\u5149\u7167 \xB7 \u8C03\u8272"],"boot.l5":["\uBCFC\uD2B8 \uC778\uB371\uC2A4","vault index","\u30DC\u30EB\u30C8\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9","\u4ED3\u5E93\u7D22\u5F15"],"boot.wait":["\uB300\uAE30 \uC911","WAITING","\u5F85\u6A5F\u4E2D","\u7B49\u5F85\u4E2D"],"boot.pick":["\uBCFC\uD2B8 \uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uBA74 \uADF8 \uADDC\uBAA8\uC5D0 \uB9DE\uB294 \uD589\uC131\uACC4\uAC00 \uB9CC\uB4E4\uC5B4\uC9D1\uB2C8\uB2E4.","Point this at a vault folder and a star system is built to its scale.","\u30DC\u30EB\u30C8\u30D5\u30A9\u30EB\u30C0\u3092\u6307\u5B9A\u3059\u308B\u3068\u3001\u305D\u306E\u898F\u6A21\u306B\u5408\u3063\u305F\u60D1\u661F\u7CFB\u304C\u4F5C\u3089\u308C\u307E\u3059\u3002","\u6307\u5B9A\u4ED3\u5E93\u6587\u4EF6\u5939\u540E\uFF0C\u4F1A\u751F\u6210\u4E0E\u5176\u89C4\u6A21\u76F8\u79F0\u7684\u884C\u661F\u7CFB\u3002"],"boot.upload":["\u25A3 \uB0B4 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30","\u25A3 OPEN MY VAULT FOLDER","\u25A3 \u81EA\u5206\u306E\u30DC\u30EB\u30C8\u3092\u958B\u304F","\u25A3 \u6253\u5F00\u6211\u7684\u4ED3\u5E93\u6587\u4EF6\u5939"],"boot.start":["\u25B6 \uC2DC\uC791\uD558\uAE30","\u25B6 START","\u25B6 \u30B9\u30BF\u30FC\u30C8","\u25B6 \u5F00\u59CB"],"boot.note":["\uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uC9C0 \uC54A\uACE0 \uC2DC\uC791\uD558\uBA74 \uBE48 \uC6B0\uC8FC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4 \u2014 \uC5B8\uC81C\uB4E0 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uC73C\uBA74 \uB429\uB2C8\uB2E4.<br>\uC870\uC791\uC740 \uC804\uBD80 \uB9C8\uC6B0\uC2A4\uC640 \uD0A4\uBCF4\uB4DC\uB85C \uAC00\uB2A5\uD569\uB2C8\uB2E4.<br>\uD30C\uC77C\uC740 \uBE0C\uB77C\uC6B0\uC800 \uC548\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uB418\uBA70 \uC5B4\uB514\uC5D0\uB3C4 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Start without a folder and you begin in empty space \u2014 drop one on the window whenever you like.<br>Everything is reachable with the mouse and keyboard.<br>Files are processed inside the browser and are never sent anywhere.","\u30D5\u30A9\u30EB\u30C0\u3092\u6307\u5B9A\u305B\u305A\u306B\u59CB\u3081\u308B\u3068\u3001\u7A7A\u306E\u5B87\u5B99\u304B\u3089\u51FA\u767A\u3057\u307E\u3059 \u2014 \u3044\u3064\u3067\u3082\u30A6\u30A3\u30F3\u30C9\u30A6\u306B\u30C9\u30ED\u30C3\u30D7\u3067\u304D\u307E\u3059\u3002<br>\u64CD\u4F5C\u306F\u3059\u3079\u3066\u30DE\u30A6\u30B9\u3068\u30AD\u30FC\u30DC\u30FC\u30C9\u3067\u53EF\u80FD\u3067\u3059\u3002<br>\u30D5\u30A1\u30A4\u30EB\u306F\u30D6\u30E9\u30A6\u30B6\u5185\u3067\u306E\u307F\u51E6\u7406\u3055\u308C\u3001\u3069\u3053\u306B\u3082\u9001\u4FE1\u3055\u308C\u307E\u305B\u3093\u3002","\u4E0D\u6307\u5B9A\u6587\u4EF6\u5939\u76F4\u63A5\u5F00\u59CB\uFF0C\u5C06\u4ECE\u7A7A\u767D\u5B87\u5B99\u51FA\u53D1 \u2014 \u968F\u65F6\u53EF\u4EE5\u628A\u6587\u4EF6\u5939\u62D6\u5230\u7A97\u53E3\u4E0A\u3002<br>\u6240\u6709\u64CD\u4F5C\u90FD\u80FD\u7528\u9F20\u6807\u548C\u952E\u76D8\u5B8C\u6210\u3002<br>\u6587\u4EF6\u4EC5\u5728\u6D4F\u89C8\u5668\u5185\u5904\u7406\uFF0C\u4E0D\u4F1A\u53D1\u9001\u5230\u4EFB\u4F55\u5730\u65B9\u3002"],"boot.staged":["\u2713 {name} \xB7 \uB178\uD2B8 {n}\uAC1C \uC900\uBE44\uB428","\u2713 {name} \xB7 {n} notes ready","\u2713 {name} \xB7 \u30CE\u30FC\u30C8 {n} \u4EF6 \u6E96\u5099\u5B8C\u4E86","\u2713 {name} \xB7 \u5DF2\u51C6\u5907 {n} \u7BC7\u7B14\u8BB0"],"boot.nofold":["\uC120\uD0DD\uB41C \uD3F4\uB354","the selected folder","\u9078\u629E\u3055\u308C\u305F\u30D5\u30A9\u30EB\u30C0","\u6240\u9009\u6587\u4EF6\u5939"],"boot.nomd":["\uADF8 \uD3F4\uB354\uC5D0\uC11C \uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.","No markdown files in that folder.","\u305D\u306E\u30D5\u30A9\u30EB\u30C0\u306B\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u30D5\u30A1\u30A4\u30EB\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002","\u5728\u8BE5\u6587\u4EF6\u5939\u4E2D\u672A\u627E\u5230 Markdown \u6587\u4EF6\u3002"],"hud.sub":["\uD3F4\uB354\uB294 \uD56D\uC131 \xB7 \uB178\uD2B8\uB294 \uD589\uC131","FOLDERS ARE STARS \xB7 NOTES ORBIT","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F \xB7 \u30CE\u30FC\u30C8\u306F\u60D1\u661F","\u6587\u4EF6\u5939\u662F\u6052\u661F \xB7 \u7B14\u8BB0\u662F\u884C\u661F"],"hud.inst.t":["\uCE74\uBA54\uB77C \uACC4\uAE30 \u2014 \uAC70\uB9AC, \uCD95\uCC99, \uD504\uB808\uC784","Camera readings \u2014 range, scale, frame rate","\u30AB\u30E1\u30E9\u8A08\u5668 \u2014 \u8DDD\u96E2\u30FB\u7E2E\u5C3A\u30FB\u30D5\u30EC\u30FC\u30E0","\u76F8\u673A\u8BFB\u6570 \u2014 \u8DDD\u79BB\u3001\u6BD4\u4F8B\u3001\u5E27\u7387"],"boot.tag":["\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131 \u2014 \uBCFC\uD2B8\uAC00 \uC790\uB77C\uC628 \uACFC\uC815\uC744 \uB2E4\uC2DC \uBD05\uB2C8\uB2E4","Folders are stars, notes orbit them \u2014 and the vault replays how it grew","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F\u3001\u30CE\u30FC\u30C8\u306F\u60D1\u661F \u2014 \u30DC\u30EB\u30C8\u304C\u80B2\u3063\u305F\u9806\u306B\u518D\u751F\u3057\u307E\u3059","\u6587\u4EF6\u5939\u662F\u6052\u661F\uFF0C\u7B14\u8BB0\u73AF\u7ED5\u5176\u8FD0\u884C \u2014 \u5E76\u91CD\u653E\u4ED3\u5E93\u7684\u6210\u957F\u8FC7\u7A0B"],"insp.empty":['\uD589\uC131\uC744 \uD074\uB9AD\uD558\uBA74 \uB178\uD2B8\uB97C \uC77D\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4<br><span style="opacity:.6">\uB354\uBE14\uD074\uB9AD \u2014 \uB9C8\uC778\uB4DC\uB9F5 \xB7 / \u2014 \uAC80\uC0C9</span>','Click a planet to read its note<br><span style="opacity:.6">Double-click \u2014 mind map \xB7 / \u2014 search</span>','\u60D1\u661F\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u30CE\u30FC\u30C8\u3092\u8AAD\u3081\u307E\u3059<br><span style="opacity:.6">\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF \u2014 \u30DE\u30A4\u30F3\u30C9\u30DE\u30C3\u30D7 \xB7 / \u2014 \u691C\u7D22</span>','\u70B9\u51FB\u884C\u661F\u5373\u53EF\u9605\u8BFB\u7B14\u8BB0<br><span style="opacity:.6">\u53CC\u51FB \u2014 \u601D\u7EF4\u5BFC\u56FE \xB7 / \u2014 \u641C\u7D22</span>'],"cnt.links":["\uC5F0\uACB0 \uD589\uC131","LINKED","\u63A5\u7D9A\u60D1\u661F","\u8FDE\u63A5\u884C\u661F"],"cnt.moons":["\uC9C1\uC18D \uC704\uC131","MOONS","\u76F4\u5C5E\u885B\u661F","\u76F4\u5C5E\u536B\u661F"],"cnt.far":["\uC5F0\uACB0 \uC704\uC131","FAR MOONS","\u63A5\u7D9A\u885B\u661F","\u8FDE\u63A5\u536B\u661F"],"insp.go":["\u25CE \uC774\uB3D9\uD558\uAE30","\u25CE TRAVEL","\u25CE \u79FB\u52D5\u3059\u308B","\u25CE \u524D\u5F80"],"insp.mm":["\u25C8 \uB9C8\uC778\uB4DC\uB9F5 [M]","\u25C8 MIND MAP [M]","\u25C8 \u30DE\u30A4\u30F3\u30C9\u30DE\u30C3\u30D7 [M]","\u25C8 \u601D\u7EF4\u5BFC\u56FE [M]"],"insp.core":["\u2605 \uC911\uC2EC \uD56D\uC131\uC73C\uB85C","\u2605 MAKE IT THE HUB","\u2605 \u4E2D\u5FC3\u6052\u661F\u306B\u3059\u308B","\u2605 \u8BBE\u4E3A\u4E2D\u5FC3\u6052\u661F"],"insp.core.on":["\u2606 \uC911\uC2EC \uD574\uC81C (\uC790\uB3D9)","\u2606 RELEASE HUB (AUTO)","\u2606 \u4E2D\u5FC3\u6052\u661F\u3092\u89E3\u9664 (\u81EA\u52D5)","\u2606 \u89E3\u9664\u4E2D\u5FC3\u6052\u661F (\u81EA\u52A8)"],"core.set":["{n} \xB7 \uC774\uC81C \uC774 \uD56D\uC131\uACC4\uC758 \uC911\uC2EC\uC785\uB2C8\uB2E4","{n} is the centre now","{n} \xB7 \u3053\u306E\u661F\u7CFB\u306E\u4E2D\u5FC3\u306B\u306A\u308A\u307E\u3057\u305F","{n} \xB7 \u73B0\u5728\u662F\u8FD9\u4E2A\u661F\u7CFB\u7684\u4E2D\u5FC3"],"core.auto":["\uC911\uC2EC \uD56D\uC131\uC744 \uC790\uB3D9\uC73C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4","The centre is chosen automatically again","\u4E2D\u5FC3\u6052\u661F\u3092\u81EA\u52D5\u9078\u629E\u306B\u623B\u3057\u307E\u3057\u305F","\u5DF2\u6062\u590D\u81EA\u52A8\u9009\u62E9\u4E2D\u5FC3\u6052\u661F"],"insp.ripple":["\u25C9 \uD30C\uBB38 [SPACE]","\u25C9 RIPPLE [SPACE]","\u25C9 \u6CE2\u7D0B [SPACE]","\u25C9 \u6D9F\u6F2A [SPACE]"],"insp.route":["\u25C7 \uACBD\uB85C \uCC3E\uAE30","\u25C7 ROUTE FROM HERE","\u25C7 \u3053\u3053\u304B\u3089\u7D4C\u8DEF","\u25C7 \u67E5\u627E\u8DEF\u5F84"],"insp.route.p":["\u25C7 \uB2E4\uB978 \uB05D \uACE0\uB974\uAE30","\u25C7 PICK THE OTHER END","\u25C7 \u3082\u3046\u4E00\u65B9\u306E\u7AEF\u3092\u9078\u629E","\u25C7 \u8BF7\u9009\u62E9\u53E6\u4E00\u7AEF"],"insp.route.c":["\u25C7 \uACBD\uB85C \uC9C0\uC6B0\uAE30","\u25C7 CLEAR THE ROUTE","\u25C7 \u7D4C\u8DEF\u3092\u6D88\u3059","\u25C7 \u6E05\u9664\u8DEF\u5F84"],"route.pick":["\uB2E4\uB978 \uCABD \uB05D\uC774 \uB420 \uB178\uD2B8\uB97C \uACE0\uB974\uC2ED\uC2DC\uC624","Pick the note at the other end","\u3082\u3046\u4E00\u65B9\u306E\u7AEF\u306E\u30CE\u30FC\u30C8\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044","\u8BF7\u9009\u62E9\u53E6\u4E00\u7AEF\u7684\u7B14\u8BB0"],"route.hops":["{n}\uD649","{n} hops","{n} \u30DB\u30C3\u30D7","{n} \u8DF3"],"route.none":["\uB450 \uB178\uD2B8\uB294 \uC774\uC5B4\uC838 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4","These two are not connected","\u3053\u306E2\u3064\u306F\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u305B\u3093","\u8FD9\u4E24\u7BC7\u7B14\u8BB0\u6CA1\u6709\u8FDE\u63A5"],"route.clear":["\uACBD\uB85C\uB97C \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4","Route cleared","\u7D4C\u8DEF\u3092\u6D88\u3057\u307E\u3057\u305F","\u5DF2\u6E05\u9664\u8DEF\u5F84"],"insp.nobody":["(\uBCF8\uBB38 \uC5C6\uC74C)","(no body text)","\uFF08\u672C\u6587\u306A\u3057\uFF09","\uFF08\u65E0\u6B63\u6587\uFF09"],"insp.broken":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C","BROKEN","\u30EA\u30F3\u30AF\u5207\u308C","\u65AD\u5F00\u7684\u94FE\u63A5"],"hud.broken":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C","BROKEN","\u30EA\u30F3\u30AF\u5207\u308C","\u65AD\u5F00\u7684\u94FE\u63A5"],"hud.off":["HUD \uC228\uAE40 \xB7 H \uB85C \uB2E4\uC2DC \uD45C\uC2DC","HUD hidden \xB7 H brings it back","HUD \u975E\u8868\u793A \xB7 H \u3067\u623B\u308B","HUD \u5DF2\u9690\u85CF \xB7 \u6309 H \u6062\u590D"],"broken.on":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C\uAC00 \uC788\uB294 \uB178\uD2B8\uB9CC","Only notes with broken links","\u30EA\u30F3\u30AF\u5207\u308C\u306E\u3042\u308B\u30CE\u30FC\u30C8\u306E\u307F","\u4EC5\u663E\u793A\u6709\u65AD\u5F00\u94FE\u63A5\u7684\u7B14\u8BB0"],"broken.off":["\uD544\uD130 \uD574\uC81C","Filter cleared","\u30D5\u30A3\u30EB\u30BF\u30FC\u89E3\u9664","\u5DF2\u6E05\u9664\u7B5B\u9009"],"broken.none":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4","No broken links in this vault","\u30EA\u30F3\u30AF\u5207\u308C\u306F\u3042\u308A\u307E\u305B\u3093","\u6B64\u4ED3\u5E93\u6CA1\u6709\u65AD\u5F00\u7684\u94FE\u63A5"],"orb.a":["\uC7A5\uBC18\uACBD","SEMI-MAJOR","\u8ECC\u9053\u9577\u534A\u5F84","\u534A\u957F\u8F74"],"orb.e":["\uC774\uC2EC\uB960","ECCENTRICITY","\u96E2\u5FC3\u7387","\u504F\u5FC3\u7387"],"orb.p":["\uACF5\uC804 \uC8FC\uAE30","PERIOD","\u516C\u8EE2\u5468\u671F","\u516C\u8F6C\u5468\u671F"],"orb.i":["\uADA4\uB3C4 \uACBD\uC0AC","INCLINATION","\u8ECC\u9053\u50BE\u659C","\u8F68\u9053\u503E\u89D2"],"insp.touched":["\uC218\uC815 {t}","touched {t}","\u66F4\u65B0 {t}","\u4FEE\u6539 {t}"],"ago.today":["\uC624\uB298","today","\u4ECA\u65E5","\u4ECA\u5929"],"ago.d":["{n}\uC77C \uC804","{n}d ago","{n}\u65E5\u524D","{n}\u5929\u524D"],"ago.w":["{n}\uC8FC \uC804","{n}w ago","{n}\u9031\u524D","{n}\u5468\u524D"],"ago.mo":["{n}\uAC1C\uC6D4 \uC804","{n}mo ago","{n}\u304B\u6708\u524D","{n}\u4E2A\u6708\u524D"],"ago.y":["{n}\uB144 \uC804","{n}y ago","{n}\u5E74\u524D","{n}\u5E74\u524D"],"insp.open":["\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30 [O]","\u2197 OPEN IN OBSIDIAN [O]","\u2197 Obsidian\u3067\u958B\u304F [O]","\u2197 \u5728 Obsidian \u4E2D\u6253\u5F00 [O]"],"mm.open":["\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30","\u2197 OPEN IN OBSIDIAN","\u2197 Obsidian\u3067\u958B\u304F","\u2197 \u5728 Obsidian \u4E2D\u6253\u5F00"],"open.none":["\uBA3C\uC800 \uB178\uD2B8\uB97C \uC120\uD0DD\uD558\uC2ED\uC2DC\uC624","Select a note first","\u5148\u306B\u30CE\u30FC\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044","\u8BF7\u5148\u9009\u62E9\u4E00\u7BC7\u7B14\u8BB0"],"open.fail":["\uADF8 \uB178\uD2B8\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4","Could not open that note","\u305D\u306E\u30CE\u30FC\u30C8\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F","\u65E0\u6CD5\u6253\u5F00\u8BE5\u7B14\u8BB0"],"sync.done":["\uBCFC\uD2B8 \uAC31\uC2E0 \xB7 \uB178\uD2B8 {n}\uAC1C","Vault updated \xB7 {n} notes","\u30DC\u30EB\u30C8\u66F4\u65B0 \xB7 \u30CE\u30FC\u30C8 {n} \u4EF6","\u4ED3\u5E93\u5DF2\u66F4\u65B0 \xB7 {n} \u7BC7\u7B14\u8BB0"],"ev.nova":["\u2726 {n} \u2014 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4","\u2726 {n} \u2014 gone","\u2726 {n} \u2014 \u6D88\u3048\u307E\u3057\u305F","\u2726 {n} \u2014 \u5DF2\u6D88\u5931"],"ev.comet":["\u2604 {n} \uC5D0 \uD61C\uC131\uC774 \uB2FF\uC558\uC2B5\uB2C8\uB2E4","\u2604 comet down on {n}","\u2604 \u5F57\u661F\u304C {n} \u306B\u5230\u9054","\u2604 \u5F57\u661F\u62B5\u8FBE {n}"],"cls.giant":["\uAC00\uC2A4 \uAC70\uC131","GAS GIANT","\u30AC\u30B9\u60D1\u661F","\u6C14\u6001\u5DE8\u884C\u661F"],"cls.terr":["\uC9C0\uAD6C\uD615 \uD589\uC131","TERRESTRIAL","\u5730\u7403\u578B\u60D1\u661F","\u7C7B\u5730\u884C\u661F"],"cls.rock":["\uC554\uC11D \uCC9C\uCCB4","ROCK","\u5CA9\u77F3\u5929\u4F53","\u5CA9\u8D28\u5929\u4F53"],"cls.ringed":["\uACE0\uB9AC","RINGED","\u74B0\u3042\u308A","\u6709\u73AF"],"cls.star":["{s}\uD615 \uBCC4 \xB7 {t} K","{s}-type star \xB7 {t} K","{s}\u578B\u661F \xB7 {t} K","{s}\u578B\u6052\u661F \xB7 {t} K"],"guide.sky":["\uD61C\uC131\uC740 \uBC29\uAE08 \uC190\uB304 \uB178\uD2B8\uC5D0 \uB0B4\uB824\uC549\uACE0, \uCD08\uC2E0\uC131\uC740 \uBCF4\uB294 \uB3D9\uC548 \uC0AD\uC81C\uB41C \uB178\uD2B8\uC785\uB2C8\uB2E4.","A comet lands on the note you just touched; a supernova is a note deleted while you were watching.","\u5F57\u661F\u306F\u4ECA\u89E6\u308C\u305F\u30CE\u30FC\u30C8\u306B\u964D\u308A\u7ACB\u3061\u3001\u8D85\u65B0\u661F\u306F\u898B\u3066\u3044\u308B\u9593\u306B\u524A\u9664\u3055\u308C\u305F\u30CE\u30FC\u30C8\u3067\u3059\u3002","\u5F57\u661F\u964D\u843D\u5728\u4F60\u521A\u89E6\u78B0\u7684\u7B14\u8BB0\u4E0A\uFF0C\u8D85\u65B0\u661F\u662F\u4F60\u89C2\u770B\u65F6\u88AB\u5220\u9664\u7684\u7B14\u8BB0\u3002"],"go.travel":["","\u25CE GO TO {n}","\u25CE {n} \u3078\u79FB\u52D5","\u25CE \u524D\u5F80 {n}"],"gen.close.t":["\uC0DD\uC131 \uC885\uB8CC [G]","Leave Genesis [G]","\u751F\u6210\u3092\u7D42\u4E86 [G]","\u7ED3\u675F\u751F\u6210 [G]"],"gen.ttl":["GENESIS \xB7 \uD56D\uC131\uACC4 \uC0DD\uC131","GENESIS \xB7 STAR SYSTEM","GENESIS \xB7 \u661F\u7CFB\u751F\u6210","GENESIS \xB7 \u661F\u7CFB\u751F\u6210"],"gen.play.t":["\uC7AC\uC0DD / \uC815\uC9C0","Play / pause","\u518D\u751F / \u505C\u6B62","\u64AD\u653E / \u6682\u505C"],"gen.rst.t":["\uCC98\uC74C(\uBB34)\uC73C\uB85C","Back to the void","\u6700\u521D\uFF08\u7121\uFF09\u3078","\u56DE\u5230\u8D77\u70B9\uFF08\u865A\u65E0\uFF09"],"gen.spd.t":["\uC7AC\uC0DD \uC18D\uB3C4","Playback speed","\u518D\u751F\u901F\u5EA6","\u64AD\u653E\u901F\u5EA6"],"gen.p0":["\uBB34 \u2014 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4","Void \u2014 nothing yet","\u7121 \u2014 \u307E\u3060\u4F55\u3082\u3042\u308A\u307E\u305B\u3093","\u865A\u65E0 \u2014 \u5C1A\u4E14\u7A7A\u65E0\u4E00\u7269"],"gen.p1":["\uC810\uD654 \u2014 \uC911\uC2EC \uAC1C\uB150\uC774 \uBD88\uC744 \uCF2D\uB2C8\uB2E4","Ignition \u2014 the central concept lights up","\u70B9\u706B \u2014 \u4E2D\u5FC3\u6982\u5FF5\u304C\u706F\u308A\u307E\u3059","\u70B9\u706B \u2014 \u4E2D\u5FC3\u6982\u5FF5\u4EAE\u8D77"],"gen.p2":["\uC751\uCD95 \u2014 \uD3F4\uB354\uAC00 \uD56D\uC131\uC73C\uB85C \uBB49\uCE69\uB2C8\uB2E4","Condensation \u2014 folders gather into stars","\u51DD\u7E2E \u2014 \u30D5\u30A9\u30EB\u30C0\u304C\u6052\u661F\u306B\u96C6\u307E\u308A\u307E\u3059","\u51DD\u805A \u2014 \u6587\u4EF6\u5939\u805A\u6210\u6052\u661F"],"gen.p3":["\uAC15\uCC29 \u2014 \uB178\uD2B8\uAC00 \uADA4\uB3C4\uB97C \uC7A1\uC2B5\uB2C8\uB2E4","Accretion \u2014 notes settle into orbit","\u964D\u7740 \u2014 \u30CE\u30FC\u30C8\u304C\u8ECC\u9053\u306B\u4E57\u308A\u307E\u3059","\u5438\u79EF \u2014 \u7B14\u8BB0\u8FDB\u5165\u8F68\u9053"],"gen.p4":["\uD3EC\uD68D \u2014 \uC6D0\uBB38\uC774 \uC704\uC131\uC774 \uB429\uB2C8\uB2E4","Capture \u2014 source material becomes moons","\u6355\u7372 \u2014 \u539F\u6587\u304C\u885B\u661F\u306B\u306A\u308A\u307E\u3059","\u6355\u83B7 \u2014 \u539F\u59CB\u6750\u6599\u5316\u4F5C\u536B\u661F"],"gen.p5":["\uC5F0\uACB0 \u2014 \uB9C1\uD06C\uAC00 \uC810\uD654\uD558\uBA70 \uC9C0\uC2DD\uCCB4\uACC4\uAC00 \uB429\uB2C8\uB2E4","Network \u2014 links ignite into a knowledge base","\u63A5\u7D9A \u2014 \u30EA\u30F3\u30AF\u304C\u70B9\u706B\u3057\u77E5\u8B58\u4F53\u7CFB\u306B\u306A\u308A\u307E\u3059","\u8FDE\u63A5 \u2014 \u94FE\u63A5\u70B9\u4EAE\uFF0C\u6210\u4E3A\u77E5\u8BC6\u4F53\u7CFB"],"gen.p6":["\uD604\uC7AC \u2014 \uC9C0\uAE08\uC758 \uD56D\uC131\uACC4","Present \u2014 the system as it stands","\u73FE\u5728 \u2014 \u4ECA\u306E\u661F\u7CFB","\u5F53\u4E0B \u2014 \u6B64\u523B\u7684\u661F\u7CFB"],"gen.play":["\uBB34\uC5D0\uC11C \uD56D\uC131\uACC4\uB85C \u2014 \uD615\uC131 \uC7AC\uC0DD","From void to star system \u2014 replaying the formation","\u7121\u304B\u3089\u661F\u7CFB\u3078 \u2014 \u5F62\u6210\u3092\u518D\u751F","\u4ECE\u865A\u65E0\u5230\u661F\u7CFB \u2014 \u91CD\u653E\u5F62\u6210\u8FC7\u7A0B"],"gen.done":["\uD56D\uC131\uACC4 \uC644\uC131","STAR SYSTEM COMPLETE","\u661F\u7CFB\u5B8C\u6210","\u661F\u7CFB\u5F62\u6210\u5B8C\u6BD5"],"gen.undated":["\uBB34\uC5F0\uB3C4","UNDATED","\u5E74\u4E0D\u660E","\u65E0\u65E5\u671F"],"gen.sys":["\uACC4 {n}","{n} SYS","\u7CFB {n}","\u7CFB {n}"],"mm.back":["\u2190 \uB4A4\uB85C","\u2190 BACK","\u2190 \u623B\u308B","\u2190 \u8FD4\u56DE"],"mm.close":["\uB2EB\uAE30 [ ESC ]","CLOSE [ ESC ]","\u9589\u3058\u308B [ ESC ]","\u5173\u95ED [ ESC ]"],"mm.hop":["\u25CC 2\uD649","\u25CC 2 HOPS","\u25CC 2\u30DB\u30C3\u30D7","\u25CC 2\u8DF3"],"mm.keys":["\u2190 \u2192 \uC774\uC6C3 \xB7 ENTER \uC911\uC2EC\uC73C\uB85C \xB7 \u232B \uB4A4\uB85C \xB7 2 \uB450 \uD649 \xB7 F \uD654\uBA74 \uB9DE\uCDA4 \xB7 G \uC774\uB3D9 \xB7 ESC \uB2EB\uAE30","\u2190 \u2192 STEP \xB7 ENTER CENTRE \xB7 \u232B BACK \xB7 2 HOPS \xB7 F FRAME \xB7 G GO TO \xB7 ESC CLOSE","\u2190 \u2192 \u96A3\u3078 \xB7 ENTER \u4E2D\u5FC3\u306B \xB7 \u232B \u623B\u308B \xB7 2 \u30DB\u30C3\u30D7 \xB7 F \u5168\u4F53 \xB7 G \u79FB\u52D5 \xB7 ESC \u9589\u3058\u308B","\u2190 \u2192 \u90BB\u5C45 \xB7 ENTER \u5C45\u4E2D \xB7 \u232B \u8FD4\u56DE \xB7 2 \u4E24\u8DF3 \xB7 F \u9002\u914D \xB7 G \u524D\u5F80 \xB7 ESC \u5173\u95ED"],"mm.hop2":["2\uD649","2 HOPS","2\u30DB\u30C3\u30D7","2\u8DF3"],"mm.hop.t":["\uC774\uC6C3\uC758 \uC774\uC6C3\uAE4C\uC9C0 \uD55C \uACB9 \uB354 [2]","One more ring \u2014 neighbours of neighbours [2]","\u96A3\u306E\u96A3\u307E\u3067\u3082\u3046\u4E00\u5C64 [2]","\u518D\u52A0\u4E00\u5C42 \u2014 \u90BB\u5C45\u7684\u90BB\u5C45 [2]"],"leg.wiki":["\uC704\uD0A4\uB9C1\uD06C","WIKILINK","\u30A6\u30A3\u30AD\u30EA\u30F3\u30AF","\u7EF4\u57FA\u94FE\u63A5"],"leg.src":["\uCD9C\uCC98","SOURCE","\u51FA\u5178","\u6765\u6E90"],"leg.sort.n":["\uB178\uD2B8 \uC218 \uC21C\uC11C \xB7 \uB204\uB974\uBA74 \uACBD\uB85C \uC21C\uC11C","Sorted by size \xB7 click for path order","\u30CE\u30FC\u30C8\u6570\u9806 \xB7 \u30AF\u30EA\u30C3\u30AF\u3067\u30D1\u30B9\u9806","\u6309\u7B14\u8BB0\u6570\u6392\u5E8F \xB7 \u70B9\u51FB\u6539\u4E3A\u6309\u8DEF\u5F84"],"leg.sort.p":["\uACBD\uB85C \uC21C\uC11C \xB7 \uB204\uB974\uBA74 \uB178\uD2B8 \uC218 \uC21C\uC11C","Sorted by path \xB7 click for size order","\u30D1\u30B9\u9806 \xB7 \u30AF\u30EA\u30C3\u30AF\u3067\u30CE\u30FC\u30C8\u6570\u9806","\u6309\u8DEF\u5F84\u6392\u5E8F \xB7 \u70B9\u51FB\u6539\u4E3A\u6309\u7B14\u8BB0\u6570"],"leg.grp":["\uB204\uB974\uBA74 \uD558\uC704 \uD3F4\uB354\uAE4C\uC9C0 \uD55C\uAEBC\uBC88\uC5D0 \uCF1C\uACE0 \uB054","Click to switch this folder and its subfolders together","\u30AF\u30EA\u30C3\u30AF\u3067\u30B5\u30D6\u30D5\u30A9\u30EB\u30C0\u30FC\u3054\u3068\u5207\u308A\u66FF\u3048","\u70B9\u51FB\u53EF\u8FDE\u540C\u5B50\u6587\u4EF6\u5939\u4E00\u8D77\u5F00\u5173"],"mm.hint":["\uD074\uB9AD = \uC120\uD0DD \xB7 \uB354\uBE14\uD074\uB9AD = \uC911\uC2EC \uC774\uB3D9<br>\uB04C\uAE30 = \uC2DC\uC810 \uD68C\uC804 \xB7 \uD720 = \uD655\uB300","CLICK = SELECT \xB7 DOUBLE-CLICK = RECENTRE<br>DRAG = ORBIT THE VIEW \xB7 WHEEL = ZOOM","\u30AF\u30EA\u30C3\u30AF = \u9078\u629E \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF = \u4E2D\u5FC3\u79FB\u52D5<br>\u30C9\u30E9\u30C3\u30B0 = \u8996\u70B9\u56DE\u8EE2 \xB7 \u30DB\u30A4\u30FC\u30EB = \u62E1\u5927","\u5355\u51FB = \u9009\u62E9 \xB7 \u53CC\u51FB = \u79FB\u52A8\u4E2D\u5FC3<br>\u62D6\u52A8 = \u65CB\u8F6C\u89C6\u89D2 \xB7 \u6EDA\u8F6E = \u7F29\u653E"],"mm.trunc":["\uC5F0\uACB0 {t}\uAC1C \uC911 \uC0C1\uC704 {n}\uAC1C","TOP {n} OF {t} LINKS","\u63A5\u7D9A {t} \u4EF6\u4E2D \u4E0A\u4F4D {n} \u4EF6","{t} \u6761\u8FDE\u63A5\u4E2D\u7684\u524D {n} \u6761"],"mm.trunc2":["2\uD649 {t}\uAC1C \uC911 \uC0C1\uC704 {n}\uAC1C","TOP {n} OF {t} SECOND-HOP","2\u30DB\u30C3\u30D7 {t} \u4EF6\u4E2D \u4E0A\u4F4D {n} \u4EF6","{t} \u4E2A\u4E8C\u8DF3\u4E2D\u7684\u524D {n} \u4E2A"],"mm.hintfull":["\uD074\uB9AD = \uC120\uD0DD \xB7 \uB354\uBE14\uD074\uB9AD = \uC911\uC2EC \uC774\uB3D9 \xB7 \uB04C\uAE30 = \uC2DC\uC810 \uD68C\uC804<br><b>\u2190 \u2192</b> \uC120\uD0DD \xB7 <b>ENTER</b> \uC911\uC2EC \xB7 <b>F</b> \uB9DE\uCDA4 \xB7 <b>2</b> 2\uD649","CLICK = SELECT \xB7 DOUBLE-CLICK = RECENTRE \xB7 DRAG = ORBIT<br><b>\u2190 \u2192</b> SELECT \xB7 <b>ENTER</b> CENTRE \xB7 <b>F</b> FIT \xB7 <b>2</b> 2 HOPS","\u30AF\u30EA\u30C3\u30AF = \u9078\u629E \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF = \u4E2D\u5FC3\u79FB\u52D5 \xB7 \u30C9\u30E9\u30C3\u30B0 = \u8996\u70B9\u56DE\u8EE2<br><b>\u2190 \u2192</b> \u9078\u629E \xB7 <b>ENTER</b> \u4E2D\u5FC3 \xB7 <b>F</b> \u30D5\u30A3\u30C3\u30C8 \xB7 <b>2</b> 2\u30DB\u30C3\u30D7","\u5355\u51FB = \u9009\u62E9 \xB7 \u53CC\u51FB = \u79FB\u52A8\u4E2D\u5FC3 \xB7 \u62D6\u52A8 = \u65CB\u8F6C\u89C6\u89D2<br><b>\u2190 \u2192</b> \u9009\u62E9 \xB7 <b>ENTER</b> \u5C45\u4E2D \xB7 <b>F</b> \u9002\u5E94 \xB7 <b>2</b> \u4E8C\u8DF3"],"mm.hintopen":["<b>CTRL+ENTER</b> \uB178\uD2B8 \uC5F4\uAE30","<b>CTRL+ENTER</b> OPEN NOTE","<b>CTRL+ENTER</b> \u30CE\u30FC\u30C8\u3092\u958B\u304F","<b>CTRL+ENTER</b> \u6253\u5F00\u7B14\u8BB0"],"mm.sec.conn":["\uC5F0\uACB0","CONNECTIONS","\u63A5\u7D9A","\u8FDE\u63A5"],"mm.sec.tags":["\uD0DC\uADF8","TAGS","\u30BF\u30B0","\u6807\u7B7E"],"mm.sec.excerpt":["\uBC1C\uCDCC","EXCERPT","\u629C\u7C8B","\u6458\u5F55"],"mm.sec.links":["\uB9C1\uD06C","LINKS","\u30EA\u30F3\u30AF","\u94FE\u63A5"],"mm.go":["\u25CE \uC774 \uB178\uB4DC\uB85C \uC774\uB3D9","\u25CE GO TO THIS NODE","\u25CE \u3053\u306E\u30CE\u30FC\u30C9\u3078\u79FB\u52D5","\u25CE \u524D\u5F80\u6B64\u8282\u70B9"],"mm.center":["\u25C8 \uC774 \uB178\uB4DC\uB97C \uC911\uC2EC\uC73C\uB85C","\u25C8 CENTRE ON THIS NODE","\u25C8 \u3053\u306E\u30CE\u30FC\u30C9\u3092\u4E2D\u5FC3\u306B","\u25C8 \u4EE5\u6B64\u8282\u70B9\u4E3A\u4E2D\u5FC3"],"mm.isroot":["\uC911\uC2EC","CENTRE","\u4E2D\u5FC3","\u4E2D\u5FC3"],"mm.nobody":["\uBCF8\uBB38\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.","No body text.","\u672C\u6587\u304C\u3042\u308A\u307E\u305B\u3093\u3002","\u6CA1\u6709\u6B63\u6587\u3002"],"hint.body":["\uC544\uC9C1 \uBCFC\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD3F4\uB354\uB97C \uC774 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uAC70\uB098 \uC544\uB798 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694.","No vault yet. Drop a folder on this window, or use the button below.","\u307E\u3060\u30DC\u30EB\u30C8\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u30D5\u30A9\u30EB\u30C0\u3092\u3053\u306E\u30A6\u30A3\u30F3\u30C9\u30A6\u306B\u30C9\u30ED\u30C3\u30D7\u3059\u308B\u304B\u3001\u4E0B\u306E\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u8FD8\u6CA1\u6709\u4ED3\u5E93\u3002\u628A\u6587\u4EF6\u5939\u62D6\u5230\u8FD9\u4E2A\u7A97\u53E3\uFF0C\u6216\u70B9\u51FB\u4E0B\u9762\u7684\u6309\u94AE\u3002"],"drop.body":["\uD3F4\uB354\uB098 \uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uB193\uC73C\uBA74 \uADF8 \uBCFC\uD2B8\uB85C \uC6B0\uC8FC\uB97C \uB9CC\uB4ED\uB2C8\uB2E4","Drop a folder or markdown files and a cosmos is built from that vault","\u30D5\u30A9\u30EB\u30C0\u3084\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u30D5\u30A1\u30A4\u30EB\u3092\u7F6E\u304F\u3068\u3001\u305D\u306E\u30DC\u30EB\u30C8\u304B\u3089\u5B87\u5B99\u3092\u4F5C\u308A\u307E\u3059","\u653E\u4E0B\u6587\u4EF6\u5939\u6216 Markdown \u6587\u4EF6\uFF0C\u5C31\u7528\u90A3\u4E2A\u4ED3\u5E93\u9020\u4E00\u4E2A\u5B87\u5B99"],"search.close.t":["\uB2EB\uAE30 [Esc]","Close [Esc]","\u9589\u3058\u308B [Esc]","\u5173\u95ED [Esc]"],"search.ph":["\uB178\uD2B8 \xB7 \uC124\uC815 \xB7 \uAE30\uB2A5 \uAC80\uC0C9 \u2026","Search notes, settings, actions \u2026","\u30CE\u30FC\u30C8\u30FB\u8A2D\u5B9A\u30FB\u6A5F\u80FD\u3092\u691C\u7D22 \u2026","\u641C\u7D22\u7B14\u8BB0 \xB7 \u8BBE\u7F6E \xB7 \u529F\u80FD \u2026"],"insp.more":["+ {n}\uAC1C \uB354 \uBCF4\uAE30","+ {n} more","+ \u4ED6 {n} \u4EF6","+ \u8FD8\u6709 {n} \u9879"],"find.knob":["\uC124\uC815","SETTING","\u8A2D\u5B9A","\u8BBE\u7F6E"],"guide.quality":["\uCEE8\uD2B8\uB864 \uB9E8 \uC704\uC758 CINEMA \xB7 BALANCED \xB7 FAST. \uBE5B \uD6A8\uACFC \uC5EC\uB35F \uAC1C\uB97C \uD55C \uBC88\uC5D0 \uB9DE\uCDA5\uB2C8\uB2E4. \uD070 \uBCFC\uD2B8\uAC00 \uB290\uB9AC\uBA74 FAST\uBD80\uD130 \uB204\uB974\uC2ED\uC2DC\uC624.","CINEMA \xB7 BALANCED \xB7 FAST at the head of the controls. Sets the eight light effects at once; if a big vault is slow, FAST is the first thing to press.","\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u6700\u4E0A\u90E8\u306E CINEMA \xB7 BALANCED \xB7 FAST\u3002\u5149\u306E\u52B9\u679C8\u3064\u3092\u4E00\u5EA6\u306B\u8A2D\u5B9A\u3057\u307E\u3059\u3002\u5927\u304D\u306A\u30DC\u30EB\u30C8\u304C\u91CD\u3044\u3068\u304D\u306F\u307E\u305A FAST \u3092\u3002","\u63A7\u5236\u9762\u677F\u9876\u90E8\u7684 CINEMA \xB7 BALANCED \xB7 FAST\u3002\u4E00\u6B21\u8BBE\u7F6E\u516B\u9879\u5149\u6548\uFF1B\u5927\u4ED3\u5E93\u5361\u987F\u65F6\u5148\u6309 FAST\u3002"],"q.t":["\uD654\uC9C8 \u2014 \uBE5B \uD6A8\uACFC \uC5EC\uB35F \uAC1C\uB97C \uD55C \uBC88\uC5D0 \uB9DE\uCDA5\uB2C8\uB2E4. \uC2AC\uB77C\uC774\uB354\uB97C \uC9C1\uC811 \uC6C0\uC9C1\uC774\uBA74 \uC120\uD0DD\uC774 \uD480\uB9BD\uB2C8\uB2E4.","Quality \u2014 sets the eight light effects at once. Moving one of them by hand leaves the preset.","\u753B\u8CEA \u2014 \u5149\u306E\u52B9\u679C8\u3064\u3092\u4E00\u5EA6\u306B\u8A2D\u5B9A\u3057\u307E\u3059\u3002\u500B\u5225\u306B\u52D5\u304B\u3059\u3068\u30D7\u30EA\u30BB\u30C3\u30C8\u304B\u3089\u5916\u308C\u307E\u3059\u3002","\u753B\u8D28 \u2014 \u4E00\u6B21\u8BBE\u7F6E\u516B\u9879\u5149\u6548\u3002\u624B\u52A8\u8C03\u6574\u4EFB\u610F\u4E00\u9879\u5373\u8131\u79BB\u9884\u8BBE\u3002"],"q.cinematic":["\uD654\uC9C8: \uC2DC\uB124\uB9C8\uD2F1","QUALITY \xB7 CINEMATIC","\u753B\u8CEA: \u30B7\u30CD\u30DE\u30C6\u30A3\u30C3\u30AF","\u753B\u8D28\uFF1A\u7535\u5F71"],"q.balanced":["\uD654\uC9C8: \uADE0\uD615","QUALITY \xB7 BALANCED","\u753B\u8CEA: \u30D0\u30E9\u30F3\u30B9","\u753B\u8D28\uFF1A\u5747\u8861"],"q.fast":["\uD654\uC9C8: \uBE60\uB974\uAC8C","QUALITY \xB7 FAST","\u753B\u8CEA: \u9AD8\u901F","\u753B\u8D28\uFF1A\u6D41\u7545"],"q.auto":["\uD070 \uBCFC\uD2B8\uB77C \uBE5B \uD6A8\uACFC\uB97C \uC904\uC600\uC2B5\uB2C8\uB2E4 \u2014 \uCEE8\uD2B8\uB864\uC758 CINEMA\uB85C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4","A big vault, so the light effects are turned down \u2014 CINEMA in the controls brings them back","\u5927\u304D\u306A\u30DC\u30EB\u30C8\u306A\u306E\u3067\u5149\u306E\u52B9\u679C\u3092\u4E0B\u3052\u307E\u3057\u305F \u2014 \u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u306E CINEMA \u3067\u623B\u305B\u307E\u3059","\u4ED3\u5E93\u8F83\u5927\uFF0C\u5DF2\u964D\u4F4E\u5149\u6548 \u2014 \u53EF\u5728\u63A7\u5236\u9762\u677F\u70B9 CINEMA \u6062\u590D"],"find.act":["\uAE30\uB2A5","ACTION","\u6A5F\u80FD","\u529F\u80FD"],"load.notes":["{n}\uAC1C \uB178\uD2B8","{n} notes","\u30CE\u30FC\u30C8 {n} \u4EF6","{n} \u7BC7\u7B14\u8BB0"],"load.graph":["\uB9C1\uD06C \xB7 \uD0DC\uADF8 \uADF8\uB798\uD504 \uAD6C\uC131","Building the link and tag graph","\u30EA\u30F3\u30AF \xB7 \u30BF\u30B0\u306E\u30B0\u30E9\u30D5\u3092\u69CB\u6210","\u6784\u5EFA\u94FE\u63A5\u4E0E\u6807\u7B7E\u56FE\u8C31"],"load.orbit":["\uADA4\uB3C4 \uACC4\uC0B0","Computing orbits","\u8ECC\u9053\u3092\u8A08\u7B97","\u8BA1\u7B97\u8F68\u9053"],"load.nomd":["\uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4","No markdown files found","\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u30D5\u30A1\u30A4\u30EB\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093","\u672A\u627E\u5230 Markdown \u6587\u4EF6"],"load.failed":["\uBCFC\uD2B8 \uD574\uC11D \uC2E4\uD328","Could not parse the vault","\u30DC\u30EB\u30C8\u306E\u89E3\u6790\u306B\u5931\u6557","\u4ED3\u5E93\u89E3\u6790\u5931\u8D25"],"load.empty":["\uC77D\uC744 \uB178\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4","No notes to read","\u8AAD\u3081\u308B\u30CE\u30FC\u30C8\u304C\u3042\u308A\u307E\u305B\u3093","\u6CA1\u6709\u53EF\u8BFB\u7684\u7B14\u8BB0"],"load.render":["\uB80C\uB354 \uC2E4\uD328 \u2014 \uBE48 \uC6B0\uC8FC\uB85C \uBCF5\uADC0","Render failed \u2014 back to empty space","\u30EC\u30F3\u30C0\u30FC\u5931\u6557 \u2014 \u7A7A\u306E\u5B87\u5B99\u306B\u623B\u308A\u307E\u3059","\u6E32\u67D3\u5931\u8D25 \u2014 \u8FD4\u56DE\u7A7A\u767D\u5B87\u5B99"],"gl.lost":["\uADF8\uB798\uD53D \uCEE8\uD14D\uC2A4\uD2B8\uB97C \uC783\uC5C8\uC2B5\uB2C8\uB2E4 \u2014 \uBCF5\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911","Lost the graphics context \u2014 waiting for the browser to give it back","\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u5931\u3044\u307E\u3057\u305F \u2014 \u5FA9\u5E30\u3092\u5F85\u3063\u3066\u3044\u307E\u3059","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931 \u2014 \u6B63\u5728\u7B49\u5F85\u6062\u590D"],"gl.restored":["\uADF8\uB798\uD53D \uCEE8\uD14D\uC2A4\uD2B8 \uBCF5\uAD6C\uB428","Graphics context restored","\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5FA9\u5E30\u3057\u307E\u3057\u305F","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6062\u590D"],"vault.empty":["\uBE48 \uC6B0\uC8FC","EMPTY SPACE","\u7A7A\u306E\u5B87\u5B99","\u7A7A\u767D\u5B87\u5B99"],"cat.rawYear":["{y} \uC6D0\uBB38","{y} SOURCES","{y} \u539F\u6587","{y} \u539F\u59CB\u6750\u6599"],"cat.rawUndated":["\uBB34\uC5F0\uB3C4 \uC6D0\uBB38","UNDATED SOURCES","\u5E74\u4E0D\u660E\u306E\u539F\u6587","\u65E0\u65E5\u671F\u539F\u59CB\u6750\u6599"],"cat.hub":["\uD5C8\uBE0C","HUB","\u30CF\u30D6","\u67A2\u7EBD"],"need.vault":["\uBA3C\uC800 \uBCFC\uD2B8\uB97C \uBD88\uB7EC\uC624\uC138\uC694","Load a vault first","\u307E\u305A\u30DC\u30EB\u30C8\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044","\u8BF7\u5148\u8F7D\u5165\u4ED3\u5E93"],"need.node":["\uBA3C\uC800 \uB178\uB4DC\uB97C \uC120\uD0DD\uD558\uC138\uC694","Select a node first","\u307E\u305A\u30CE\u30FC\u30C9\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044","\u8BF7\u5148\u9009\u62E9\u8282\u70B9"],ripple:["\uD30C\uBB38 \xB7 {n}","RIPPLE \xB7 {n}","\u6CE2\u7D0B \xB7 {n}","\u6D9F\u6F2A \xB7 {n}"],"poster.fail":["\uD3EC\uC2A4\uD130 \uC800\uC7A5 \uC2E4\uD328","Poster export failed","\u30DD\u30B9\u30BF\u30FC\u306E\u4FDD\u5B58\u306B\u5931\u6557","\u6D77\u62A5\u4FDD\u5B58\u5931\u8D25"],"poster.ok":["\uD3EC\uC2A4\uD130 \uC800\uC7A5 \xB7 {w}\xD7{h}","POSTER SAVED \xB7 {w}\xD7{h}","\u30DD\u30B9\u30BF\u30FC\u4FDD\u5B58 \xB7 {w}\xD7{h}","\u6D77\u62A5\u5DF2\u4FDD\u5B58 \xB7 {w}\xD7{h}"],"dock.search":["\uAC80\uC0C9 \xB7 \uB178\uD2B8\uC640 \uC870\uC808\uAE30 [ / ]","SEARCH \xB7 notes and controls [ / ]","\u691C\u7D22 \xB7 \u30CE\u30FC\u30C8\u3068\u3064\u307E\u307F [ / ]","\u641C\u7D22 \xB7 \u7B14\u8BB0\u4E0E\u63A7\u4EF6 [ / ]"],"dock.idp":["\uBCFC\uD2B8 \xB7 \uB178\uB4DC \xB7 \uB9C1\uD06C \xB7 \uB04A\uC5B4\uC9C4 \uB9C1\uD06C","VAULT \xB7 nodes, links, broken links","\u30DC\u30EB\u30C8 \xB7 \u30CE\u30FC\u30C9\u30FB\u30EA\u30F3\u30AF\u30FB\u5207\u308C\u305F\u30EA\u30F3\u30AF","\u4ED3\u5E93 \xB7 \u8282\u70B9\u3001\u94FE\u63A5\u3001\u65AD\u94FE"],"dock.leg":["\uD56D\uC131\uACC4 \xB7 \uD3F4\uB354\uB9C8\uB2E4 \uCF1C\uACE0 \uB044\uAE30","STAR SYSTEMS \xB7 show or hide each folder","\u6052\u661F\u7CFB \xB7 \u30D5\u30A9\u30EB\u30C0\u3054\u3068\u306B\u8868\u793A\u3092\u5207\u66FF","\u661F\u7CFB \xB7 \u6309\u6587\u4EF6\u5939\u663E\u793A\u6216\u9690\u85CF"],"dock.ctl":["\uC870\uC808\uAE30 \xB7 \uD488\uC9C8 \xB7 \uBE5B \xB7 \uADA4\uB3C4","CONTROLS \xB7 quality, light, orbits","\u3064\u307E\u307F \xB7 \u753B\u8CEA\u30FB\u5149\u30FB\u8ECC\u9053","\u63A7\u4EF6 \xB7 \u753B\u8D28\u3001\u5149\u6548\u3001\u8F68\u9053"],"dock.keys":["\uB2E8\uCD95\uD0A4 \xB7 \uADF8\uB9AC\uACE0 \uC804\uCCB4 \uC548\uB0B4","SHORTCUTS \xB7 and the full guide","\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8 \xB7 \u3068\u5168\u4F53\u30AC\u30A4\u30C9","\u5FEB\u6377\u952E \xB7 \u4EE5\u53CA\u5B8C\u6574\u6307\u5357"],"dock.gen":["\uC81C\uB124\uC2DC\uC2A4 \xB7 \uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB300\uB85C [ G ]","GENESIS \xB7 replay how the vault grew [ G ]","\u30B8\u30A7\u30CD\u30B7\u30B9 \xB7 \u30DC\u30EB\u30C8\u304C\u3067\u304D\u305F\u9806\u306B\u518D\u751F [ G ]","\u521B\u4E16 \xB7 \u6309\u4ED3\u5E93\u5F62\u6210\u7684\u987A\u5E8F\u56DE\u653E [ G ]"],"dock.grip":["\uB04C\uC5B4\uC11C \uC62E\uAE30\uAE30 \xB7 \uB354\uBE14\uD074\uB9AD\uD558\uBA74 \uC81C\uC790\uB9AC\uB85C","DRAG TO MOVE \xB7 double-click to put it back","\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5 \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u5143\u306E\u4F4D\u7F6E\u3078","\u62D6\u52A8\u4EE5\u79FB\u52A8 \xB7 \u53CC\u51FB\u653E\u56DE\u539F\u5904"],"dock.reset":["\uBA54\uB274\uB97C \uC81C\uC790\uB9AC\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4","Rail put back at the left edge","\u30E1\u30CB\u30E5\u30FC\u3092\u5143\u306E\u4F4D\u7F6E\u306B\u623B\u3057\u307E\u3057\u305F","\u83DC\u5355\u5DF2\u653E\u56DE\u539F\u5904"],"dock.pin":["\uACE0\uC815 \xB7 \uB2E4\uB978 \uC11C\uB78D\uC744 \uC5F4\uC5B4\uB3C4 \uB2EB\uD788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4","PIN \xB7 stays open beside the next drawer","\u56FA\u5B9A \xB7 \u4ED6\u306E\u5F15\u304D\u51FA\u3057\u3092\u958B\u3044\u3066\u3082\u9589\u3058\u307E\u305B\u3093","\u56FA\u5B9A \xB7 \u6253\u5F00\u5176\u4ED6\u62BD\u5C49\u65F6\u4E5F\u4E0D\u4F1A\u5173\u95ED"],"dock.close":["\uB2EB\uAE30 [ Esc ]","CLOSE [ Esc ]","\u9589\u3058\u308B [ Esc ]","\u5173\u95ED [ Esc ]"],"dock.card":["\uD3EC\uD1A0\uCE74\uB4DC \xB7 \uC774\uBBF8\uC9C0\uC640 15\uCD08 \uC601\uC0C1 \xB7 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9 [ C ]","PHOTO CARD \xB7 an image or a 15-second clip \xB7 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9 [ C ]","\u30D5\u30A9\u30C8\u30AB\u30FC\u30C9 \xB7 9:16 \u306E\u753B\u50CF\u306815\u79D2\u306E\u52D5\u753B [ C ]","\u7167\u7247\u5361 \xB7 9:16 \u56FE\u7247\u4E0E 15 \u79D2\u89C6\u9891 [ C ]"],"card.ttl":["\uD3EC\uD1A0\uCE74\uB4DC","PHOTO CARD","\u30D5\u30A9\u30C8\u30AB\u30FC\u30C9","\u7167\u7247\u5361"],"card.shape.t":["\uBE44\uC728 \xB7 9:16 \uC2A4\uD1A0\uB9AC \xB7 4:5 \uD53C\uB4DC \xB7 1:1 \uC815\uBC29\uD615 \xB7 16:9 \uAC00\uB85C","SHAPE \xB7 9:16 story \xB7 4:5 feed \xB7 1:1 square \xB7 16:9 wide","\u6BD4\u7387 \xB7 9:16 \u30B9\u30C8\u30FC\u30EA\u30FC \xB7 4:5 \u30D5\u30A3\u30FC\u30C9 \xB7 1:1 \u6B63\u65B9\u5F62 \xB7 16:9 \u6A2A\u9577","\u6BD4\u4F8B \xB7 9:16 \u6545\u4E8B \xB7 4:5 \u4FE1\u606F\u6D41 \xB7 1:1 \u65B9\u5F62 \xB7 16:9 \u6A2A\u7248"],"card.hint":["\uD504\uB808\uC784 \uC548\uC5D0\uC11C \uB3CC\uB9AC\uACE0 \uD655\uB300\uD558\uC138\uC694. \uBCF4\uC774\uB294 \uADF8\uB300\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4. \uB179\uD654\uB294 \uB204\uB978 \uB4A4 15\uCD08 \uB3D9\uC548\uC758 \uC870\uC791\uC744 \uB2F4\uC2B5\uB2C8\uB2E4.","Turn and zoom inside the frame \u2014 it is saved exactly as you see it. A recording keeps whatever you do for the fifteen seconds after you press it.","\u30D5\u30EC\u30FC\u30E0\u306E\u4E2D\u3067\u56DE\u3057\u3066\u62E1\u5927\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u898B\u305F\u307E\u307E\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u9332\u753B\u306F\u62BC\u3057\u3066\u304B\u308915\u79D2\u9593\u306E\u64CD\u4F5C\u3092\u305D\u306E\u307E\u307E\u6B8B\u3057\u307E\u3059\u3002","\u5728\u6846\u5185\u65CB\u8F6C\u3001\u7F29\u653E\u2014\u2014\u6240\u89C1\u5373\u6240\u5B58\u3002\u5F55\u5236\u4F1A\u8BB0\u4E0B\u6309\u4E0B\u540E 15 \u79D2\u5185\u7684\u6240\u6709\u64CD\u4F5C\u3002"],"card.g.basic":["\uAE30\uBCF8 \uADDC\uBAA8","SCALE","\u57FA\u672C\u306E\u898F\u6A21","\u57FA\u672C\u89C4\u6A21"],"card.g.best":["\uCD5C\uACE0 \uAE30\uB85D","RECORDS","\u8A18\u9332","\u4E4B\u6700"],"card.g.act":["\uD65C\uB3D9 \uAE30\uB85D","ACTIVITY","\u6D3B\u52D5","\u6D3B\u52A8"],"card.g.fun":["\uC7AC\uBBF8 \uC218\uCE58","JUST FOR FUN","\u304A\u307E\u3051","\u8DA3\u5473"],"card.png":["\u2913 \uC774\uBBF8\uC9C0","\u2913 IMAGE","\u2913 \u753B\u50CF","\u2913 \u56FE\u7247"],"card.mp4":["\u25CF 15\uCD08 \uB179\uD654","\u25CF RECORD 15s","\u25CF 15\u79D2\u9332\u753B","\u25CF \u5F55\u5236 15 \u79D2"],"card.stop":["Esc \xB7 \uC9C0\uAE08 \uBA48\uCD94\uACE0 \uC800\uC7A5","Esc \xB7 stop and save now","Esc \xB7 \u4ECA\u3059\u3050\u6B62\u3081\u3066\u4FDD\u5B58","Esc \xB7 \u7ACB\u5373\u505C\u6B62\u5E76\u4FDD\u5B58"],"card.full":["\uC218\uCE58\uB294 6\uAC1C\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4","Six stats at most","\u6570\u5024\u306F6\u3064\u307E\u3067\u3067\u3059","\u6700\u591A\u653E\u5165\u516D\u9879\u6570\u636E"],"card.saved":["\uCE74\uB4DC \uC800\uC7A5 \xB7 {f}","CARD SAVED \xB7 {f}","\u30AB\u30FC\u30C9\u4FDD\u5B58 \xB7 {f}","\u7167\u7247\u5361\u5DF2\u4FDD\u5B58 \xB7 {f}"],"card.webm":["\uCE74\uB4DC \uC800\uC7A5 \xB7 {f} \u2014 \uC774 \uD658\uACBD\uC740 MP4 \uB179\uD654\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 WebM\uC73C\uB85C \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4","CARD SAVED \xB7 {f} \u2014 this setup cannot record MP4, so it is WebM","\u30AB\u30FC\u30C9\u4FDD\u5B58 \xB7 {f} \u2014 \u3053\u306E\u74B0\u5883\u306F MP4 \u9332\u753B\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u305F\u3081 WebM \u3067\u4FDD\u5B58\u3057\u307E\u3057\u305F","\u7167\u7247\u5361\u5DF2\u4FDD\u5B58 \xB7 {f} \u2014 \u6B64\u73AF\u5883\u4E0D\u652F\u6301\u5F55\u5236 MP4\uFF0C\u5DF2\u5B58\u4E3A WebM"],"card.fail":["\uCE74\uB4DC \uC800\uC7A5 \uC2E4\uD328","Card export failed","\u30AB\u30FC\u30C9\u306E\u4FDD\u5B58\u306B\u5931\u6557","\u7167\u7247\u5361\u4FDD\u5B58\u5931\u8D25"],"card.norec":["\uC774 \uD658\uACBD\uC5D0\uC11C\uB294 \uB179\uD654\uB97C \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","Recording is not available here","\u3053\u306E\u74B0\u5883\u3067\u306F\u9332\u753B\u3067\u304D\u307E\u305B\u3093","\u6B64\u73AF\u5883\u65E0\u6CD5\u5F55\u5236"],"card.mark":["MADE WITH VAULT ORRERY \xB7 OBSIDIAN","MADE WITH VAULT ORRERY \xB7 OBSIDIAN","MADE WITH VAULT ORRERY \xB7 OBSIDIAN","MADE WITH VAULT ORRERY \xB7 OBSIDIAN"],"cs.age":["\uBCFC\uD2B8 \uB098\uC774","VAULT AGE","\u30DC\u30EB\u30C8\u306E\u5E74\u9F62","\u4ED3\u5E93\u5E74\u9F84"],"cs.notes":["\uD589\uC131 \xB7 \uB178\uD2B8","PLANETS \xB7 NOTES","\u60D1\u661F \xB7 \u30CE\u30FC\u30C8","\u884C\u661F \xB7 \u7B14\u8BB0"],"cs.links":["\uB9C1\uD06C","LINKS","\u30EA\u30F3\u30AF","\u94FE\u63A5"],"cs.systems":["\uD56D\uC131\uACC4 \xB7 \uD3F4\uB354","STAR SYSTEMS","\u6052\u661F\u7CFB \xB7 \u30D5\u30A9\u30EB\u30C0","\u661F\u7CFB \xB7 \u6587\u4EF6\u5939"],"cs.bigsys":["\uAC00\uC7A5 \uD070 \uD56D\uC131\uACC4","BIGGEST SYSTEM","\u6700\u5927\u306E\u6052\u661F\u7CFB","\u6700\u5927\u7684\u661F\u7CFB"],"cs.cited":["\uAC00\uC7A5 \uB9CE\uC774 \uC778\uC6A9\uB41C \uB178\uD2B8","MOST CITED","\u6700\u3082\u5F15\u7528\u3055\u308C\u305F\u30CE\u30FC\u30C8","\u88AB\u5F15\u7528\u6700\u591A"],"cs.longest":["\uAC00\uC7A5 \uAE34 \uB178\uD2B8","LONGEST NOTE","\u6700\u3082\u9577\u3044\u30CE\u30FC\u30C8","\u6700\u957F\u7684\u7B14\u8BB0"],"cs.year":["\uC62C\uD574 \uC4F4 \uB178\uD2B8","NOTES THIS YEAR","\u4ECA\u5E74\u306E\u30CE\u30FC\u30C8","\u4ECA\u5E74\u7684\u7B14\u8BB0"],"cs.words":["\uCD1D \uB2E8\uC5B4","WORDS","\u7DCF\u5358\u8A9E\u6570","\u603B\u8BCD\u6570"],"cs.month":["\uAC00\uC7A5 \uB9CE\uC774 \uC4F4 \uB2EC","BUSIEST MONTH","\u6700\u3082\u66F8\u3044\u305F\u6708","\u5199\u5F97\u6700\u591A\u7684\u6708\u4EFD"],"cs.streak":["\uCD5C\uC7A5 \uC5F0\uC18D \uC791\uC131","LONGEST STREAK","\u6700\u9577\u9023\u7D9A","\u6700\u957F\u8FDE\u7EED"],"cs.ly":["\uB9C1\uD06C\uB97C \uD55C \uC904\uB85C \uC774\uC73C\uBA74","LINKS END TO END","\u30EA\u30F3\u30AF\u3092\u4E00\u5217\u306B\u3064\u306A\u3050\u3068","\u94FE\u63A5\u9996\u5C3E\u76F8\u8FDE"],"cs.rogue":["\uB5A0\uB3CC\uC774 \uD589\uC131 \xB7 \uB9C1\uD06C \uC5C6\uC74C","ROGUE PLANETS","\u306F\u3050\u308C\u60D1\u661F \xB7 \u30EA\u30F3\u30AF\u306A\u3057","\u6D41\u6D6A\u884C\u661F \xB7 \u65E0\u94FE\u63A5"],"cs.const":["\uBCFC\uD2B8 \uBCC4\uC790\uB9AC","CONSTELLATION","\u30DC\u30EB\u30C8\u306E\u661F\u5EA7","\u4ED3\u5E93\u661F\u5EA7"],"card.g.yr":["\uC5F0\uAC10","YEAR IN ORBIT","\u5E74\u9451","\u5E74\u9274"],"card.wrap":["\u2726 \uD55C \uD574 \uC6B0\uC8FC \uC601\uC0C1","\u2726 YEAR IN ORBIT CLIP","\u2726 \u4E00\u5E74\u306E\u5B87\u5B99\u30E0\u30FC\u30D3\u30FC","\u2726 \u5E74\u5EA6\u661F\u7A7A\u89C6\u9891"],"card.wrap.d":["\uD55C \uD574 \uB3D9\uC548\uC758 \uC22B\uC790\uB97C \uB123\uACE0, \uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB97C 15\uCD08 \uC548\uC5D0 \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uBA70 \uB179\uD654\uD569\uB2C8\uB2E4. 1\uC6D4\uAE4C\uC9C0\uB9CC \uC788\uB294 \uAE30\uB2A5\uC785\uB2C8\uB2E4.","Puts the year's numbers on the card and records the vault forming, from nothing to today, in fifteen seconds. Here until the end of January.","\u4E00\u5E74\u306E\u6570\u5024\u3092\u5165\u308C\u3001\u30DC\u30EB\u30C8\u304C\u3067\u304D\u3066\u3044\u304F\u69D8\u5B50\u309215\u79D2\u3067\u518D\u751F\u3057\u306A\u304C\u3089\u9332\u753B\u3057\u307E\u3059\u30021\u6708\u672B\u307E\u3067\u306E\u6A5F\u80FD\u3067\u3059\u3002","\u653E\u5165\u8FD9\u4E00\u5E74\u7684\u6570\u636E\uFF0C\u5E76\u5728 15 \u79D2\u5185\u91CD\u64AD\u4ED3\u5E93\u7684\u5F62\u6210\u8FC7\u7A0B\u5E76\u5F55\u5236\u3002\u4EC5\u5728\u4E00\u6708\u5E95\u524D\u63D0\u4F9B\u3002"],"card.wrap.sub":["\uC6B0\uC8FC \uC5F0\uAC10","YEAR IN ORBIT","\u5B87\u5B99\u5E74\u9451","\u661F\u7A7A\u5E74\u9274"],"card.wrap.none":["\uADF8 \uD574 \uB0A0\uC9DC\uAC00 \uC788\uB294 \uB178\uD2B8\uAC00 \uC5C6\uC5B4 \uC5F0\uAC10 \uC22B\uC790\uB97C \uB9CC\uB4E4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","No notes are dated in that year, so there are no year numbers to show","\u305D\u306E\u5E74\u306E\u65E5\u4ED8\u304C\u3042\u308B\u30CE\u30FC\u30C8\u304C\u306A\u3044\u305F\u3081\u3001\u5E74\u9451\u306E\u6570\u5024\u3092\u4F5C\u308C\u307E\u305B\u3093","\u90A3\u4E00\u5E74\u6CA1\u6709\u5E26\u65E5\u671F\u7684\u7B14\u8BB0\uFF0C\u65E0\u6CD5\u751F\u6210\u5E74\u9274\u6570\u636E"],"cs.yNotes":["\uC0C8\uB85C \uC4F4 \uB178\uD2B8","NEW NOTES","\u65B0\u3057\u3044\u30CE\u30FC\u30C8","\u65B0\u589E\u7B14\u8BB0"],"cs.yWords":["\uC0C8\uB85C \uC4F4 \uB2E8\uC5B4","WORDS WRITTEN","\u66F8\u3044\u305F\u5358\u8A9E","\u5199\u4E0B\u7684\u5B57\u6570"],"cs.yMonth":["\uAC00\uC7A5 \uBC14\uBE74\uB358 \uB2EC","BUSIEST MONTH","\u4E00\u756A\u66F8\u3044\u305F\u6708","\u6700\u5FD9\u7684\u6708\u4EFD"],"cs.yStreak":["\uC5F0\uC18D \uC791\uC131 \uCD5C\uC7A5","LONGEST RUN","\u6700\u9577\u306E\u9023\u7D9A","\u6700\u957F\u8FDE\u7EED"],"cs.ySys":["\uAC00\uC7A5 \uB9CE\uC774 \uC790\uB780 \uD56D\uC131\uACC4","FASTEST-GROWING SYSTEM","\u4E00\u756A\u80B2\u3063\u305F\u6052\u661F\u7CFB","\u6210\u957F\u6700\u5FEB\u7684\u661F\u7CFB"],"cu.days":["{n}\uC77C","{n} DAYS","{n}\u65E5","{n} \u5929"],"cu.notes":["\uB178\uD2B8 {n}","{n} NOTES","{n} \u30CE\u30FC\u30C8","{n} \u7BC7"],"cu.words":["{n}\uB2E8\uC5B4","{n} WORDS","{n} \u8A9E","{n} \u8BCD"],"cu.ly":["{n} \uAD11\uB144","{n} LY","{n} \u5149\u5E74","{n} \u5149\u5E74"],"cu.cites":["\uC778\uC6A9 {n}","CITED {n}","\u5F15\u7528 {n}","\u88AB\u5F15 {n}"],"guide.card":["\uD3EC\uD1A0\uCE74\uB4DC. \uD504\uB808\uC784 \uC548 \uC6B0\uC8FC\uC640 \uACE0\uB978 \uC218\uCE58\uB97C \uC774\uBBF8\uC9C0 \uD55C \uC7A5\uC774\uB098 15\uCD08 \uC601\uC0C1\uC73C\uB85C \uC800\uC7A5\uD569\uB2C8\uB2E4. \uBE44\uC728\uC740 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9.","A photo card: the cosmos inside the frame and the stats you pick, as one image or a fifteen-second clip, at 9:16, 4:5, 1:1 or 16:9.","\u30D5\u30A9\u30C8\u30AB\u30FC\u30C9\u3002\u30D5\u30EC\u30FC\u30E0\u5185\u306E\u5B87\u5B99\u3068\u9078\u3093\u3060\u6570\u5024\u3092\u3001\u753B\u50CF\u4E00\u679A\u304B15\u79D2\u306E\u52D5\u753B\u3067\u4FDD\u5B58\u3057\u307E\u3059\u3002\u6BD4\u7387\u306F 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9\u3002","\u7167\u7247\u5361\uFF1A\u6846\u5185\u7684\u661F\u56FE\u4E0E\u6240\u9009\u6570\u636E\uFF0C\u4FDD\u5B58\u4E3A\u4E00\u5F20\u56FE\u7247\u6216 15 \u79D2\u89C6\u9891\u3002\u6BD4\u4F8B\u53EF\u9009 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9\u3002"],"audio.no":["\uC624\uB514\uC624\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","Audio is unavailable","\u30AA\u30FC\u30C7\u30A3\u30AA\u3092\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093","\u97F3\u9891\u4E0D\u53EF\u7528"],"audio.on":["\uC570\uBE44\uC5B8\uD2B8 \uC0AC\uC6B4\uB4DC ON","AMBIENT SOUND ON","\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u30B5\u30A6\u30F3\u30C9 ON","\u73AF\u5883\u97F3\u6548 \u5F00"],"audio.off":["\uC570\uBE44\uC5B8\uD2B8 \uC0AC\uC6B4\uB4DC OFF","AMBIENT SOUND OFF","\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u30B5\u30A6\u30F3\u30C9 OFF","\u73AF\u5883\u97F3\u6548 \u5173"],"pin.hint":["\uC870\uC808\uAE30 \uC704\uC5D0 \uCEE4\uC11C\uB97C \uC62C\uB9AC\uBA74 \u25C7 \uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4 \u2014 \uB204\uB974\uBA74 \uC704 \uAE30\uBCF8 \uBC14\uC640 \uC774 \uC11C\uB78D \uC0AC\uC774\uB97C \uC624\uAC11\uB2C8\uB2E4.","Hover a control and a \u25C7 appears \u2014 click it to move that control between the bar above and this drawer.","\u3064\u307E\u307F\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u5408\u308F\u305B\u308B\u3068 \u25C7 \u304C\u73FE\u308C\u307E\u3059 \u2014 \u62BC\u3059\u3068\u4E0A\u306E\u30D0\u30FC\u3068\u3053\u306E\u5F15\u304D\u51FA\u3057\u306E\u9593\u3092\u79FB\u52D5\u3057\u307E\u3059\u3002","\u5C06\u5149\u6807\u79FB\u5230\u63A7\u5236\u9879\u4E0A\u4F1A\u51FA\u73B0 \u25C7 \u2014 \u70B9\u51FB\u53EF\u5728\u4E0A\u65B9\u57FA\u672C\u680F\u4E0E\u6B64\u62BD\u5C49\u4E4B\u95F4\u79FB\u52A8\u3002"],"pin.on":["{n} \xB7 \uAE30\uBCF8 \uBC14\uC5D0 \uACE0\uC815","{n} \xB7 pinned to the bar","{n} \xB7 \u30D0\u30FC\u306B\u56FA\u5B9A","{n} \xB7 \u5DF2\u56FA\u5B9A\u5230\u57FA\u672C\u680F"],"pin.off":["{n} \xB7 \uC11C\uB78D\uC73C\uB85C \uB0B4\uB9BC","{n} \xB7 moved to the drawer","{n} \xB7 \u5F15\u304D\u51FA\u3057\u3078","{n} \xB7 \u5DF2\u79FB\u5165\u62BD\u5C49"],"grp.cosmos":["\uC6B4\uB3D9","MOTION","\u904B\u52D5","\u8FD0\u52A8"],"deck.reset":["\uC81C\uC5B4\uD310 \uC704\uCE58\uB97C \uC790\uB3D9\uC73C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4","Deck placement handed back to the layout","\u30D1\u30CD\u30EB\u4F4D\u7F6E\u3092\u81EA\u52D5\u306B\u623B\u3057\u307E\u3057\u305F","\u5DF2\u6062\u590D\u9762\u677F\u7684\u81EA\u52A8\u5E03\u5C40"],"ctl.find":["\uCEE8\uD2B8\uB864 \uCC3E\uAE30","FIND A CONTROL","\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u691C\u7D22","\u67E5\u627E\u63A7\u4EF6"],"ctl.none":["\uD574\uB2F9\uD558\uB294 \uCEE8\uD2B8\uB864\uC774 \uC5C6\uC2B5\uB2C8\uB2E4","Nothing by that name","\u8A72\u5F53\u3059\u308B\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u304C\u3042\u308A\u307E\u305B\u3093","\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u7684\u63A7\u4EF6"],"grid.on":["\uAE30\uC900 \uD3C9\uBA74 \uCF1C\uC9D0","REFERENCE PLANE ON","\u57FA\u6E96\u5E73\u9762 \u30AA\u30F3","\u57FA\u51C6\u5E73\u9762 \u5F00"],"grid.off":["\uAE30\uC900 \uD3C9\uBA74 \uAEBC\uC9D0","REFERENCE PLANE OFF","\u57FA\u6E96\u5E73\u9762 \u30AA\u30D5","\u57FA\u51C6\u5E73\u9762 \u5173"],"grp.bodies":["\uCC9C\uCCB4","BODIES","\u5929\u4F53","\u5929\u4F53"],"grp.light":["\uBE5B","LIGHT","\u5149","\u5149"],"snd.on":["\u266A \uC18C\uB9AC \uCF1C\uAE30","\u266A TURN SOUND ON","\u266A \u30B5\u30A6\u30F3\u30C9\u3092\u30AA\u30F3","\u266A \u6253\u5F00\u58F0\u97F3"],"snd.off":["\u266A \uC18C\uB9AC \uB044\uAE30","\u266A TURN SOUND OFF","\u266A \u30B5\u30A6\u30F3\u30C9\u3092\u30AA\u30D5","\u266A \u5173\u95ED\u58F0\u97F3"],"snd.mood":["\uBB34\uB4DC \xB7 \uB204\uB974\uBA74 \uBCFC\uD2B8\uAC00 \uD55C \uC18C\uC808 \uC5F0\uC8FC\uD569\uB2C8\uB2E4","MOOD \xB7 tap one and the vault plays a phrase in it","\u30E0\u30FC\u30C9 \xB7 \u62BC\u3059\u3068\u30DC\u30EB\u30C8\u304C\u4E00\u7BC0\u3092\u594F\u3067\u307E\u3059","\u60C5\u7EEA \xB7 \u70B9\u4E00\u4E0B\uFF0C\u4ED3\u5E93\u5C31\u7528\u5B83\u594F\u4E00\u5C0F\u6BB5"],"snd.m0":["\uACE0\uC694","CALM","\u9759\u3051\u3055","\u5B81\u9759"],"snd.m1":["\uBC24","NIGHT","\u591C","\u591C"],"snd.m2":["\uAFC8","DREAM","\u5922","\u68A6"],"snd.m3":["\uD45C\uB958","DRIFT","\u6F02\u6D41","\u6F02\u6D41"],"snd.m4":["\uAD11\uD65C","VAST","\u5E83\u304C\u308A","\u8FBD\u9614"],"snd.box":["\u266B \uC624\uB974\uACE8","\u266B MUSIC BOX","\u266B \u30AA\u30EB\u30B4\u30FC\u30EB","\u266B \u516B\u97F3\u76D2"],"snd.box.t":["\uD589\uC131\uC774 \uC790\uAE30 \uD56D\uC131\uACFC \uB098 \uC0AC\uC774\uB97C \uC9C0\uB0A0 \uB54C\uB9C8\uB2E4 \uADF8 \uB178\uD2B8\uC758 \uC74C\uC774 \uC6B8\uB9BD\uB2C8\uB2E4. \uADA4\uB3C4\uAC00 \uBE68\uB77C\uC9C0\uBA74 \uB178\uB798\uB3C4 \uBE68\uB77C\uC9D1\uB2C8\uB2E4.","Each planet sounds its note as it passes between its star and you. Speed the orbits up and the tune speeds up.","\u60D1\u661F\u304C\u81EA\u5206\u306E\u6052\u661F\u3068\u3042\u306A\u305F\u306E\u9593\u3092\u901A\u308B\u305F\u3073\u306B\u3001\u305D\u306E\u30CE\u30FC\u30C8\u306E\u97F3\u304C\u9CF4\u308A\u307E\u3059\u3002\u8ECC\u9053\u304C\u901F\u3044\u307B\u3069\u66F2\u3082\u901F\u304F\u306A\u308A\u307E\u3059\u3002","\u6BCF\u9897\u884C\u661F\u4ECE\u5B83\u7684\u6052\u661F\u548C\u4F60\u4E4B\u95F4\u7ECF\u8FC7\u65F6\uFF0C\u90FD\u4F1A\u594F\u51FA\u5B83\u90A3\u6761\u7B14\u8BB0\u7684\u97F3\u3002\u8F68\u9053\u8D8A\u5FEB\uFF0C\u66F2\u5B50\u8D8A\u5FEB\u3002"],"snd.box.on":["\uC624\uB974\uACE8 \uCF1C\uC9D0 \xB7 \uD589\uC131\uC774 \uC9C0\uB0A0 \uB54C \uC6B8\uB9BD\uB2C8\uB2E4","MUSIC BOX ON \xB7 planets sound as they pass","\u30AA\u30EB\u30B4\u30FC\u30EB \u30AA\u30F3 \xB7 \u60D1\u661F\u304C\u901A\u308B\u3068\u9CF4\u308A\u307E\u3059","\u516B\u97F3\u76D2 \u5F00 \xB7 \u884C\u661F\u7ECF\u8FC7\u65F6\u53D1\u58F0"],"snd.box.off":["\uC624\uB974\uACE8 \uAEBC\uC9D0","MUSIC BOX OFF","\u30AA\u30EB\u30B4\u30FC\u30EB \u30AA\u30D5","\u516B\u97F3\u76D2 \u5173"],"grp.sound":["\uC18C\uB9AC","SOUND","\u30B5\u30A6\u30F3\u30C9","\u58F0\u97F3"],"grp.widgets":["\uC704\uC82F","WIDGETS","\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8","\u5C0F\u90E8\u4EF6"],"wgt.mini":["\uC0AC\uC774\uB4DC\uBC14 \uBBF8\uB2C8 \uC624\uB7EC\uB9AC","SIDEBAR MINI ORRERY","\u30B5\u30A4\u30C9\u30D0\u30FC\u306E\u30DF\u30CB \u30AA\u30FC\u30E9\u30EA\u30FC","\u4FA7\u8FB9\u680F\u8FF7\u4F60\u661F\u4EEA"],"wgt.mini.t":["\uC624\uB978\uCABD \uC0AC\uC774\uB4DC\uBC14\uC5D0 \uC791\uC740 \uC6B0\uC8FC\uB97C \uB744\uC6CC \uB461\uB2C8\uB2E4","A small cosmos kept in the right sidebar","\u53F3\u30B5\u30A4\u30C9\u30D0\u30FC\u306B\u5C0F\u3055\u306A\u5B87\u5B99\u3092\u7F6E\u304D\u307E\u3059","\u5728\u53F3\u4FA7\u8FB9\u680F\u653E\u4E00\u4E2A\u5C0F\u5B87\u5B99"],"wgt.float":["\uD50C\uB85C\uD305 \uC624\uB7EC\uB9AC","FLOATING ORRERY","\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0 \u30AA\u30FC\u30E9\u30EA\u30FC","\u60AC\u6D6E\u661F\u4EEA"],"wgt.float.t":["\uBC30\uACBD \uC5C6\uC774 \uC791\uC5C5 \uACF5\uAC04 \uC704\uC5D0 \uB5A0 \uC788\uC2B5\uB2C8\uB2E4. \uC6B0\uD074\uB9AD\uD558\uBA74 \uC124\uC815\uC774 \uC5F4\uB9BD\uB2C8\uB2E4","Hangs over the workspace with no sky. Right-click it for its settings","\u80CC\u666F\u306A\u3057\u3067\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u306E\u4E0A\u306B\u6D6E\u304B\u3073\u307E\u3059\u3002\u53F3\u30AF\u30EA\u30C3\u30AF\u3067\u8A2D\u5B9A\u304C\u958B\u304D\u307E\u3059","\u65E0\u80CC\u666F\u60AC\u6D6E\u5728\u5DE5\u4F5C\u533A\u4E0A\u65B9\u3002\u53F3\u952E\u6253\u5F00\u8BBE\u7F6E"],"wgt.frame":["\uD50C\uB85C\uD305 \uAC70\uB9AC","FLOATING FRAME","\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0\u306E\u8DDD\u96E2","\u60AC\u6D6E\u8DDD\u79BB"],"wgt.f.close":["\uAC00\uAE4C\uC774","CLOSE","\u8FD1\u304F","\u8FD1"],"wgt.f.medium":["\uC911\uAC04","MEDIUM","\u4E2D\u9593","\u4E2D"],"wgt.f.whole":["\uC804\uCCB4","WHOLE","\u5168\u4F53","\u5168\u90E8"],"wgt.on":["\uCF1C\uC9D0","ON","\u30AA\u30F3","\u5F00"],"wgt.off":["\uAEBC\uC9D0","OFF","\u30AA\u30D5","\u5173"],"vendor.missing":["three.js\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC774 \uC571\uC740 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC6D0\uACA9\uC5D0\uC11C \uBC1B\uC544\uC624\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4 \u2014 <b>vendor/three.min.js</b> \uC5D0 \uC9C1\uC811 \uB123\uC5B4 \uC8FC\uC138\uC694. \uC790\uC138\uD55C \uB0B4\uC6A9\uC740 THIRD-PARTY-NOTICES.md \uB97C \uBCF4\uC138\uC694.","three.js was not found. This app never fetches libraries remotely \u2014 place it at <b>vendor/three.min.js</b>. See THIRD-PARTY-NOTICES.md.","three.js \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u3053\u306E\u30A2\u30D7\u30EA\u306F\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u9060\u9694\u304B\u3089\u53D6\u5F97\u3057\u307E\u305B\u3093 \u2014 <b>vendor/three.min.js</b> \u306B\u914D\u7F6E\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u8A73\u7D30\u306F THIRD-PARTY-NOTICES.md \u3092\u3054\u89A7\u304F\u3060\u3055\u3044\u3002","\u672A\u627E\u5230 three.js\u3002\u672C\u5E94\u7528\u4E0D\u4F1A\u8FDC\u7A0B\u83B7\u53D6\u5E93\u6587\u4EF6 \u2014 \u8BF7\u5C06\u5176\u653E\u5728 <b>vendor/three.min.js</b>\u3002\u8BE6\u60C5\u8BF7\u89C1 THIRD-PARTY-NOTICES.md\u3002"],"cap.label":["\uCD5C\uB300 \uB178\uB4DC","MAX NODES","\u6700\u5927\u30CE\u30FC\u30C9\u6570","\u6700\u5927\u8282\u70B9\u6570"],"cap.off":["\uC81C\uD55C \uC5C6\uC74C","NO LIMIT","\u5236\u9650\u306A\u3057","\u65E0\u9650\u5236"],"cap.hit":["\uB178\uD2B8 {total}\uAC1C \uC911 {n}\uAC1C\uB9CC \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4 \xB7 \uCD5C\uB300 \uB178\uB4DC \uC124\uC815\uC5D0\uC11C \uC870\uC815\uD558\uC138\uC694","Loaded {n} of {total} notes \xB7 raise the MAX NODES limit to see more","{total} \u4EF6\u4E2D {n} \u4EF6\u306E\u307F\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F \xB7 \u6700\u5927\u30CE\u30FC\u30C9\u6570\u306E\u8A2D\u5B9A\u3067\u5909\u66F4\u3067\u304D\u307E\u3059","\u4EC5\u8F7D\u5165 {total} \u7BC7\u4E2D\u7684 {n} \u7BC7 \xB7 \u53EF\u5728\u6700\u5927\u8282\u70B9\u6570\u8BBE\u7F6E\u4E2D\u8C03\u6574"],"excl.some":["\uC81C\uC678 \uC124\uC815\uC73C\uB85C {n}\uAC1C \uC81C\uC678\uB428","{n} excluded by your filters","\u9664\u5916\u8A2D\u5B9A\u306B\u3088\u308A {n} \u4EF6\u3092\u9664\u5916","\u6839\u636E\u6392\u9664\u8BBE\u7F6E\u5DF2\u6392\u9664 {n} \u9879"],"excl.all":["\uC81C\uC678 \uC124\uC815\uC774 \uBAA8\uB4E0 \uB178\uD2B8\uB97C \uAC78\uB7EC\uB0C8\uC2B5\uB2C8\uB2E4","Your exclusion filters removed every note","\u9664\u5916\u8A2D\u5B9A\u306B\u3088\u308A\u3059\u3079\u3066\u306E\u30CE\u30FC\u30C8\u304C\u9664\u304B\u308C\u307E\u3057\u305F","\u6392\u9664\u8BBE\u7F6E\u8FC7\u6EE4\u6389\u4E86\u5168\u90E8\u7B14\u8BB0"],"intro.lede":["\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131\uC785\uB2C8\uB2E4. \uC774\uAC83\uB9CC \uC54C\uBA74 \uCDA9\uBD84\uD788 \uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Folders are stars, notes are planets. This much is enough to fly.","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F\u3001\u30CE\u30FC\u30C8\u306F\u60D1\u661F\u3067\u3059\u3002\u3053\u308C\u3060\u3051\u3067\u5341\u5206\u306B\u98DB\u3079\u307E\u3059\u3002","\u6587\u4EF6\u5939\u662F\u6052\u661F\uFF0C\u7B14\u8BB0\u662F\u884C\u661F\u3002\u638C\u63E1\u8FD9\u4E9B\u5373\u53EF\u8D77\u98DE\u3002"],"intro.k5":["\uD074\uB9AD","CLICK","\u30AF\u30EA\u30C3\u30AF","\u5355\u51FB"],"intro.d5":["\uB178\uD2B8 \uC77D\uAE30 \u2014 \uC18D\uC131\xB7\uB9C1\uD06C\xB7\uBC1C\uCDCC\uAC00 \uC624\uB978\uCABD\uC5D0 \uB739\uB2C8\uB2E4","Read a note \u2014 its properties, links and excerpt appear on the right","\u30CE\u30FC\u30C8\u3092\u8AAD\u3080 \u2014 \u30D7\u30ED\u30D1\u30C6\u30A3\u30FB\u30EA\u30F3\u30AF\u30FB\u629C\u7C8B\u304C\u53F3\u306B\u51FA\u307E\u3059","\u9605\u8BFB\u7B14\u8BB0 \u2014 \u5C5E\u6027\u3001\u94FE\u63A5\u548C\u6458\u5F55\u663E\u793A\u5728\u53F3\u4FA7"],"intro.k3":["M \xB7 \uB354\uBE14\uD074\uB9AD","M \xB7 DBL-CLICK","M \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF","M \xB7 \u53CC\u51FB"],"intro.d6":["\uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB300\uB85C \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uAE30","Replay the vault forming, in the order you wrote it","\u30DC\u30EB\u30C8\u304C\u3067\u304D\u305F\u9806\u306B\u518D\u751F\u3059\u308B","\u6309\u5199\u4F5C\u987A\u5E8F\u91CD\u653E\u4ED3\u5E93\u7684\u5F62\u6210"],"intro.gen":["\u25CC \uC81C\uB124\uC2DC\uC2A4 \uBCF4\uAE30","\u25CC WATCH GENESIS","\u25CC \u30B8\u30A7\u30CD\u30B7\u30B9\u3092\u898B\u308B","\u25CC \u89C2\u770B\u521B\u4E16"],"intro.k1":["\uB04C\uAE30 \xB7 \uD720","DRAG \xB7 WHEEL","\u30C9\u30E9\u30C3\u30B0 \xB7 \u30DB\u30A4\u30FC\u30EB","\u62D6\u52A8 \xB7 \u6EDA\u8F6E"],"intro.d1":["\uB458\uB7EC\uBCF4\uAE30 \u2014 \uADA4\uB3C4 \uD68C\uC804\uACFC \uD655\uB300","Look around \u2014 orbit and zoom","\u898B\u56DE\u3059 \u2014 \u8ECC\u9053\u56DE\u8EE2\u3068\u30BA\u30FC\u30E0","\u73AF\u89C6 \u2014 \u8F68\u9053\u65CB\u8F6C\u4E0E\u7F29\u653E"],"intro.k7":["\uC624\uB978\uCABD \uB04C\uAE30","RIGHT-DRAG","\u53F3\u30C9\u30E9\u30C3\u30B0","\u53F3\u952E\u62D6\u52A8"],"intro.d7":["\uD654\uBA74 \uC62E\uAE30\uAE30 \u2014 \uBCF4\uB294 \uACF3\uC744 \uC606\uC73C\uB85C \uBC00\uAE30","Pan \u2014 slide the view sideways","\u30D1\u30F3 \u2014 \u898B\u3066\u3044\u308B\u5834\u6240\u3092\u6A2A\u306B\u305A\u3089\u3059","\u5E73\u79FB \u2014 \u628A\u89C6\u91CE\u63A8\u5411\u4E00\u4FA7"],"intro.d2":["\uB178\uD2B8 \uC774\uB984\uC73C\uB85C \uCC3E\uC544\uAC00\uAE30","Find a note by name","\u30CE\u30FC\u30C8\u540D\u3067\u63A2\u3057\u3066\u79FB\u52D5","\u6309\u7B14\u8BB0\u540D\u79F0\u67E5\u627E"],"intro.d3":["\uB178\uD2B8 \uD558\uB098\uC758 \uC774\uC6C3\uC744 \uB9C8\uC778\uB4DC\uB9F5\uC73C\uB85C \uD3BC\uCE58\uAE30","Open one note's neighbourhood as a mind map","\u30CE\u30FC\u30C8\u4E00\u3064\u306E\u96A3\u4EBA\u3092\u30DE\u30A4\u30F3\u30C9\u30DE\u30C3\u30D7\u3067\u958B\u304F","\u628A\u4E00\u7BC7\u7B14\u8BB0\u7684\u90BB\u5C45\u5C55\u5F00\u4E3A\u601D\u7EF4\u5BFC\u56FE"],"intro.d4":["\uACE0\uB978 \uB178\uD2B8\uB97C \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30","Open the selected note in Obsidian","\u9078\u3093\u3060\u30CE\u30FC\u30C8\u3092Obsidian\u3067\u958B\u304F","\u5728 Obsidian \u4E2D\u6253\u5F00\u6240\u9009\u7B14\u8BB0"],"intro.foot":["\uB098\uBA38\uC9C0\uB294 \uC67C\uCABD \uB808\uC77C\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. ? \uB97C \uB204\uB974\uBA74 \uB2E8\uCD95\uD0A4 \uBAA9\uB85D\uC774, \uADF8 \uC81C\uBAA9\uC904\uC758 [ ? ] \uB97C \uB204\uB974\uBA74 \uD558\uB098\uD558\uB098 \uC124\uBA85\uC774 \uBD99\uC740 \uC804\uCCB4 \uC548\uB0B4\uAC00 \uC5F4\uB9BD\uB2C8\uB2E4.","The rest are on the rail at the left. Its ? opens the shortcut list, and the [ ? ] in that list's title bar opens the full guide, with a line on each of them.","\u6B8B\u308A\u306F\u5DE6\u306E\u30EC\u30FC\u30EB\u306B\u3042\u308A\u307E\u3059\u3002? \u3067\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u4E00\u89A7\u304C\u3001\u305D\u306E\u898B\u51FA\u3057\u306E [ ? ] \u3067\u4E00\u3064\u305A\u3064\u8AAC\u660E\u306E\u3064\u3044\u305F\u5168\u4F53\u30AC\u30A4\u30C9\u304C\u958B\u304D\u307E\u3059\u3002","\u5176\u4F59\u5185\u5BB9\u5728\u5DE6\u4FA7\u7684\u7AD6\u680F\u91CC\u3002\u70B9 ? \u6253\u5F00\u5FEB\u6377\u952E\u5217\u8868\uFF0C\u518D\u70B9\u5B83\u6807\u9898\u680F\u7684 [ ? ] \u4F1A\u6253\u5F00\u9010\u6761\u8BF4\u660E\u7684\u5B8C\u6574\u6307\u5357\u3002"],"intro.go":["\u25B6 \uB458\uB7EC\uBCF4\uAE30","\u25B6 START LOOKING","\u25B6 \u898B\u3066\u307E\u308F\u308B","\u25B6 \u5F00\u59CB\u6D4F\u89C8"],"intro.reopen":["\uCCAB \uBE44\uD589 \uC548\uB0B4 \uB2E4\uC2DC \uBCF4\uAE30","Show the first-flight guide again","\u306F\u3058\u3081\u3066\u306E\u98DB\u884C\u306E\u6848\u5185\u3092\u518D\u8868\u793A","\u91CD\u65B0\u663E\u793A\u9996\u6B21\u98DE\u884C\u6307\u5F15"],"guide.open":["\uC804\uCCB4 \uC548\uB0B4 \uC5F4\uAE30","Open the guide","\u30AC\u30A4\u30C9\u3092\u958B\u304F","\u6253\u5F00\u6307\u5357"],"guide.lede":["\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131, \uC778\uC6A9\uB41C \uCD9C\uCC98\uB294 \uC704\uC131\uC785\uB2C8\uB2E4. \uC544\uB798\uAC00 \uC774 \uD654\uBA74\uC774 \uD560 \uC218 \uC788\uB294 \uC77C \uC804\uBD80\uC785\uB2C8\uB2E4.","Folders are stars, notes are planets, cited sources are moons. Below is everything this screen can do.","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F\u3001\u30CE\u30FC\u30C8\u306F\u60D1\u661F\u3001\u5F15\u7528\u3055\u308C\u305F\u51FA\u5178\u306F\u885B\u661F\u3067\u3059\u3002\u4EE5\u4E0B\u304C\u3053\u306E\u753B\u9762\u306B\u3067\u304D\u308B\u3053\u3068\u306E\u3059\u3079\u3066\u3067\u3059\u3002","\u6587\u4EF6\u5939\u662F\u6052\u661F\uFF0C\u7B14\u8BB0\u662F\u884C\u661F\uFF0C\u88AB\u5F15\u7528\u7684\u6765\u6E90\u662F\u536B\u661F\u3002\u4EE5\u4E0B\u662F\u8FD9\u4E2A\u753B\u9762\u80FD\u505A\u7684\u5168\u90E8\u4E8B\u60C5\u3002"],"guide.s.move":["\uC6C0\uC9C1\uC774\uAE30","MOVING","\u79FB\u52D5","\u79FB\u52A8"],"guide.s.find":["\uCC3E\uAE30","FINDING","\u63A2\u3059","\u67E5\u627E"],"guide.s.read":["\uADF8\uB9BC \uC77D\uAE30","READING THE PICTURE","\u56F3\u3092\u8AAD\u3080","\u8BFB\u56FE"],"guide.s.mode":["\uBAA8\uB4DC","MODES","\u30E2\u30FC\u30C9","\u6A21\u5F0F"],"guide.s.rest":["\uB098\uBA38\uC9C0","THE REST","\u305D\u306E\u4ED6","\u5176\u4ED6"],"guide.look":["\uBCFC\uD2B8 \uD55C\uAC00\uC6B4\uB370\uB97C \uCD95\uC73C\uB85C \uC2DC\uC810\uC774 \uB3CC\uACE0, \uD720\uC740 \uADF8 \uCD95\uC744 \uD5A5\uD574 \uB2E4\uAC00\uAC11\uB2C8\uB2E4.","The view turns about the middle of the vault, and the wheel moves in toward it.","\u8996\u70B9\u306F\u30DC\u30EB\u30C8\u306E\u4E2D\u5FC3\u3092\u8EF8\u306B\u56DE\u308A\u3001\u30DB\u30A4\u30FC\u30EB\u306F\u305D\u306E\u8EF8\u3078\u5BC4\u3063\u3066\u3044\u304D\u307E\u3059\u3002","\u89C6\u89D2\u7ED5\u4ED3\u5E93\u4E2D\u5FC3\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u671D\u90A3\u4E2A\u4E2D\u5FC3\u63A8\u8FD1\u3002"],"guide.pan":["\uADF8 \uCD95 \uC790\uCCB4\uB97C \uC62E\uAE41\uB2C8\uB2E4. \uD56D\uC131 \uD558\uB098\uB97C \uD654\uBA74 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uB450\uACE0 \uC2F6\uC744 \uB54C.","Moves that centre. For putting one star in the middle of the frame.","\u305D\u306E\u4E2D\u5FC3\u305D\u306E\u3082\u306E\u3092\u52D5\u304B\u3057\u307E\u3059\u3002\u6052\u661F\u3072\u3068\u3064\u3092\u753B\u9762\u4E2D\u592E\u306B\u7F6E\u304D\u305F\u3044\u3068\u304D\u306B\u3002","\u79FB\u52A8\u90A3\u4E2A\u4E2D\u5FC3\u3002\u60F3\u628A\u67D0\u9897\u6052\u661F\u6446\u5728\u753B\u9762\u6B63\u4E2D\u65F6\u7528\u5B83\u3002"],"guide.drag":["\uCC9C\uCCB4 \uD558\uB098\uB97C \uB04C\uC5B4\uB0C5\uB2C8\uB2E4. \uB193\uC73C\uBA74 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uAC00\uACE0, \uB3CC\uC544\uAC00\uB294 \uD798\uC740 NODE GRAVITY\uAC00 \uC815\uD569\uB2C8\uB2E4.","Pulls one body out of place. It springs back when you let go, and NODE GRAVITY decides how hard.","\u5929\u4F53\u3092\u4E00\u3064\u5F15\u304D\u51FA\u3057\u307E\u3059\u3002\u96E2\u3059\u3068\u5143\u306B\u623B\u308A\u3001\u305D\u306E\u5F37\u3055\u306F NODE GRAVITY \u304C\u6C7A\u3081\u307E\u3059\u3002","\u628A\u67D0\u4E2A\u5929\u4F53\u62C9\u51FA\u539F\u4F4D\u3002\u677E\u624B\u540E\u4F1A\u5F39\u56DE\uFF0C\u56DE\u5F39\u7684\u529B\u5EA6\u7531 NODE GRAVITY \u51B3\u5B9A\u3002"],"guide.reset":["\uC2DC\uC810\uC744 \uCC98\uC74C \uC790\uB9AC\uB85C \uB418\uB3CC\uB9BD\uB2C8\uB2E4. \uC120\uD0DD\uACFC \uBAA8\uB4DC\uB294 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Puts the camera back where it started. Leaves the selection and the modes alone.","\u8996\u70B9\u3092\u6700\u521D\u306E\u4F4D\u7F6E\u306B\u623B\u3057\u307E\u3059\u3002\u9078\u629E\u3068\u30E2\u30FC\u30C9\u306B\u306F\u89E6\u308C\u307E\u305B\u3093\u3002","\u628A\u89C6\u89D2\u6062\u590D\u5230\u521D\u59CB\u4F4D\u7F6E\u3002\u4E0D\u6539\u52A8\u9009\u62E9\u4E0E\u6A21\u5F0F\u3002"],"guide.search":["\uB178\uD2B8\uC640 \uC870\uC808\uAE30\uC640 \uB3D9\uC791\uC774 \uD55C \uC0C1\uC790\uC5D0 \uB4E4\uC5B4\uC635\uB2C8\uB2E4. \uB178\uD2B8\uB294 \uC774\uB984\xB7\uACBD\uB85C\xB7\uD0DC\uADF8\xB7\uC18D\uC131 \uC5B4\uB290 \uCABD\uC73C\uB85C\uB3C4 \uAC78\uB9BD\uB2C8\uB2E4.","Notes, controls and actions in one box. A note matches on its name, its path, its tags or its properties.","\u30CE\u30FC\u30C8\u3082\u3064\u307E\u307F\u3082\u52D5\u4F5C\u3082\u4E00\u3064\u306E\u7BB1\u306B\u5165\u308A\u307E\u3059\u3002\u30CE\u30FC\u30C8\u306F\u540D\u524D\u30FB\u30D1\u30B9\u30FB\u30BF\u30B0\u30FB\u30D7\u30ED\u30D1\u30C6\u30A3\u306E\u3069\u308C\u3067\u3082\u5F15\u3063\u304B\u304B\u308A\u307E\u3059\u3002","\u7B14\u8BB0\u3001\u63A7\u4EF6\u4E0E\u52A8\u4F5C\u90FD\u5728\u540C\u4E00\u4E2A\u6846\u91CC\u3002\u7B14\u8BB0\u53EF\u6309\u540D\u79F0\u3001\u8DEF\u5F84\u3001\u6807\u7B7E\u6216\u5C5E\u6027\u547D\u4E2D\u3002"],"guide.note":["\uACE0\uB978 \uB178\uD2B8\uB97C \uC624\uB7EC\uB9AC \uC606\uC5D0 \uC5FD\uB2C8\uB2E4. \uC6B0\uC8FC\uB294 \uADF8 \uC790\uB9AC\uC5D0 \uADF8\uB300\uB85C \uB0A8\uC2B5\uB2C8\uB2E4.","Opens the selected note beside the orrery. The cosmos stays exactly where it was.","\u9078\u3093\u3060\u30CE\u30FC\u30C8\u3092\u30AA\u30FC\u30E9\u30EA\u30FC\u306E\u96A3\u306B\u958B\u304D\u307E\u3059\u3002\u5B87\u5B99\u306F\u305D\u306E\u307E\u307E\u6B8B\u308A\u307E\u3059\u3002","\u5728\u661F\u4EEA\u65C1\u8FB9\u6253\u5F00\u6240\u9009\u7B14\u8BB0\uFF0C\u661F\u56FE\u4ECD\u7559\u5728\u539F\u5904\u3002"],"guide.broken":["\uC67C\uCABD \uC704 BROKEN \uC22B\uC790\uB97C \uB204\uB974\uBA74 \uB04A\uC5B4\uC9C4 \uB9C1\uD06C\uB97C \uAC00\uC9C4 \uB178\uD2B8\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4. \uBB34\uC5C7\uC744 \uD5A5\uD588\uB294\uC9C0\uB294 \uC778\uC2A4\uD399\uD130\uAC00 \uC774\uB984\uC73C\uB85C \uC54C\uB824\uC90D\uB2C8\uB2E4.","Click the BROKEN count, upper left, to keep only the notes carrying dead links. The inspector names what each one was reaching for.","\u5DE6\u4E0A\u306E BROKEN \u306E\u6570\u3092\u62BC\u3059\u3068\u3001\u5207\u308C\u305F\u30EA\u30F3\u30AF\u3092\u6301\u3064\u30CE\u30FC\u30C8\u3060\u3051\u304C\u6B8B\u308A\u307E\u3059\u3002\u4F55\u3092\u6307\u3057\u3066\u3044\u305F\u304B\u306F\u30A4\u30F3\u30B9\u30DA\u30AF\u30BF\u304C\u540D\u524D\u3067\u793A\u3057\u307E\u3059\u3002","\u70B9\u51FB\u5DE6\u4E0A\u89D2\u7684 BROKEN \u6570\u5B57\uFF0C\u53EA\u4FDD\u7559\u5E26\u6709\u5931\u6548\u94FE\u63A5\u7684\u7B14\u8BB0\u3002\u6307\u5411\u7684\u76EE\u6807\u7531\u68C0\u67E5\u5668\u6309\u540D\u79F0\u5217\u51FA\u3002"],"guide.route":["\uC778\uC2A4\uD399\uD130\uC758 \uBC84\uD2BC\uC785\uB2C8\uB2E4. \uD55C\uCABD\uC5D0\uC11C \uB204\uB974\uACE0 \uB2E4\uB978 \uCABD\uC744 \uACE0\uB974\uBA74 \uB450 \uB178\uD2B8 \uC0AC\uC774 \uCD5C\uB2E8 \uACBD\uB85C\uAC00 \uCF1C\uC9C0\uACE0, \uB098\uBA38\uC9C0 \uBCFC\uD2B8\uB294 \uD754\uC801\uC73C\uB85C \uB0B4\uB824\uAC11\uB2C8\uB2E4.","The inspector button. Press it on one note, pick the other, and the shortest way between them lights up with the rest of the vault held down to a trace.","\u30A4\u30F3\u30B9\u30DA\u30AF\u30BF\u306E\u30DC\u30BF\u30F3\u3067\u3059\u3002\u7247\u65B9\u3067\u62BC\u3057\u3066\u3082\u3046\u7247\u65B9\u3092\u9078\u3076\u3068\u3001\u4E8C\u3064\u306E\u30CE\u30FC\u30C8\u306E\u6700\u77ED\u7D4C\u8DEF\u304C\u706F\u308A\u3001\u6B8B\u308A\u306F\u75D5\u8DE1\u307E\u3067\u843D\u3061\u307E\u3059\u3002","\u68C0\u67E5\u5668\u4E0A\u7684\u6309\u94AE\u3002\u5728\u4E00\u7AEF\u6309\u4E0B\uFF0C\u518D\u9009\u53E6\u4E00\u7AEF\uFF0C\u4E24\u7BC7\u7B14\u8BB0\u4E4B\u95F4\u7684\u6700\u77ED\u8DEF\u5F84\u4F1A\u4EAE\u8D77\uFF0C\u5176\u4F59\u90E8\u5206\u5219\u538B\u6697\u6210\u75D5\u8FF9\u3002"],"guide.layer":["ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF \uB97C \uB3D5\uB2C8\uB2E4. BRIDGE\uB294 \uC790\uAE30 \uD3F4\uB354\uB97C \uBC97\uC5B4\uB098\uB294 \uB9C1\uD06C\uB9CC \uB0A8\uAE30\uB294 \uCE35\uC774\uACE0, \uB0A8\uB294 \uAC83\uC774 \uACE7 \uC2DC\uC2A4\uD15C \uC0AC\uC774\uC758 \uC655\uB798\uC785\uB2C8\uB2E4.","Cycles ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF. BRIDGE keeps only the links that leave their own folder, and what is left is the traffic between systems.","ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF \u3092\u9806\u306B\u5207\u308A\u66FF\u3048\u307E\u3059\u3002BRIDGE \u306F\u81EA\u5206\u306E\u30D5\u30A9\u30EB\u30C0\u3092\u51FA\u308B\u30EA\u30F3\u30AF\u3060\u3051\u3092\u6B8B\u3059\u5C64\u3067\u3001\u6B8B\u308B\u3082\u306E\u304C\u30B7\u30B9\u30C6\u30E0\u9593\u306E\u5F80\u6765\u3067\u3059\u3002","\u4F9D\u6B21\u5207\u6362 ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF\u3002BRIDGE \u53EA\u4FDD\u7559\u8DE8\u51FA\u81EA\u8EAB\u6587\u4EF6\u5939\u7684\u94FE\u63A5\uFF0C\u5269\u4E0B\u7684\u6B63\u662F\u5404\u661F\u7CFB\u4E4B\u95F4\u7684\u5F80\u6765\u3002"],"guide.grid":["\uCC9C\uCCB4\uB4E4\uC774 \uB193\uC778 \uBC14\uB85C \uADF8 \uD3C9\uBA74\uC5D0 \uAE30\uC900\uBA74\uC744 \uAE5D\uB2C8\uB2E4. \uBB34\uC5C7\uC774 \uC704\uC5D0 \uC788\uACE0 \uBB34\uC5C7\uC774 \uC544\uB798\uC778\uC9C0 \uC77D\uC73C\uB824\uBA74 \uBC14\uB2E5\uC774 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4.","Lays a reference plane on the plane the bodies are arranged in. Reading what is above and what is below takes a floor.","\u5929\u4F53\u304C\u4E26\u3093\u3067\u3044\u308B\u305D\u306E\u5E73\u9762\u306B\u57FA\u6E96\u9762\u3092\u6577\u304D\u307E\u3059\u3002\u4F55\u304C\u4E0A\u3067\u4F55\u304C\u4E0B\u304B\u3092\u8AAD\u3080\u306B\u306F\u5E8A\u304C\u8981\u308A\u307E\u3059\u3002","\u5728\u5929\u4F53\u6240\u5728\u7684\u90A3\u4E2A\u5E73\u9762\u4E0A\u94FA\u4E00\u5C42\u57FA\u51C6\u9762\u3002\u8981\u8BFB\u51FA\u9AD8\u4F4E\uFF0C\u5148\u5F97\u6709\u4E2A\u5730\u9762\u3002"],"guide.ripple":["\uACE0\uB978 \uB178\uD2B8\uC5D0\uC11C \uB9C1\uD06C\uB97C \uB530\uB77C \uD30C\uBB38\uC774 \uBC88\uC9D1\uB2C8\uB2E4. \uBA87 \uD649 \uB9CC\uC5D0 \uC5B4\uB514\uAE4C\uC9C0 \uB2FF\uB294\uC9C0\uAC00 \uBCF4\uC785\uB2C8\uB2E4.","A wave runs out from the selected note along its links, so you can see how far it reaches and in how many hops.","\u9078\u3093\u3060\u30CE\u30FC\u30C8\u304B\u3089\u30EA\u30F3\u30AF\u3092\u4F1D\u3063\u3066\u6CE2\u7D0B\u304C\u5E83\u304C\u308A\u307E\u3059\u3002\u4F55\u30DB\u30C3\u30D7\u3067\u3069\u3053\u307E\u3067\u5C4A\u304F\u304B\u304C\u898B\u3048\u307E\u3059\u3002","\u6D9F\u6F2A\u4ECE\u6240\u9009\u7B14\u8BB0\u6CBF\u7740\u94FE\u63A5\u6269\u6563\uFF0C\u80FD\u770B\u51FA\u5B83\u7ECF\u8FC7\u51E0\u8DF3\u3001\u80FD\u4F20\u5230\u591A\u8FDC\u3002"],"guide.mind":["\uB178\uD2B8 \uD558\uB098\uC758 \uC774\uC6C3\uC744 \uB450 \uD649\uAE4C\uC9C0 \uC81C\uC790\uB9AC\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4. \uC6B0\uC8FC\uAC00 \uADF8 \uB178\uD2B8\uB97C \uC911\uC2EC\uC73C\uB85C \uB2E4\uC2DC \uBC30\uC5F4\uB429\uB2C8\uB2E4.","One note and its neighbourhood, two hops out, laid out in place \u2014 the cosmos rearranges itself around it.","\u30CE\u30FC\u30C8\u4E00\u3064\u306E\u96A3\u4EBA\u3092\u4E8C\u30DB\u30C3\u30D7\u307E\u3067\u305D\u306E\u5834\u306B\u5E83\u3052\u307E\u3059\u3002\u5B87\u5B99\u304C\u305D\u306E\u30CE\u30FC\u30C8\u3092\u4E2D\u5FC3\u306B\u4E26\u3073\u76F4\u3057\u307E\u3059\u3002","\u628A\u4E00\u7BC7\u7B14\u8BB0\u7684\u90BB\u5C45\u5C55\u5F00\u4E24\u8DF3\uFF0C\u5C31\u5730\u94FA\u5F00\u2014\u2014\u661F\u56FE\u4F1A\u56F4\u7ED5\u5B83\u91CD\u65B0\u6392\u5217\u3002"],"guide.gen":["\uBCFC\uD2B8\uB97C \uBB34(\u7121)\uAE4C\uC9C0 \uB418\uAC10\uC558\uB2E4\uAC00 \uC624\uB298\uAE4C\uC9C0 \uB2E4\uC2DC \uB9CC\uB4ED\uB2C8\uB2E4. \uC644\uC131\uB41C \uADF8\uB798\uD504\uC758 \uC560\uB2C8\uBA54\uC774\uC158\uC774 \uC544\uB2C8\uB77C \uB178\uD2B8\uAC00 \uC2E4\uC81C\uB85C \uC4F0\uC778 \uC21C\uC11C\uC774\uACE0, \uB208\uAE08\uC744 \uC9C1\uC811 \uB04C \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Rewinds the vault to nothing and builds it forward to today. Not an animation of the finished graph \u2014 the order the notes were actually written, with a scrubber on it.","\u30DC\u30EB\u30C8\u3092\u7121\u307E\u3067\u5DFB\u304D\u623B\u3057\u3001\u4ECA\u65E5\u307E\u3067\u4F5C\u308A\u76F4\u3057\u307E\u3059\u3002\u5B8C\u6210\u3057\u305F\u30B0\u30E9\u30D5\u306E\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3\u3067\u306F\u306A\u304F\u3001\u30CE\u30FC\u30C8\u304C\u5B9F\u969B\u306B\u66F8\u304B\u308C\u305F\u9806\u5E8F\u3067\u3001\u76EE\u76DB\u308A\u3092\u81EA\u5206\u3067\u52D5\u304B\u305B\u307E\u3059\u3002","\u628A\u4ED3\u5E93\u5012\u56DE\u865A\u65E0\uFF0C\u518D\u4E00\u8DEF\u5EFA\u5230\u4ECA\u5929\u3002\u8FD9\u4E0D\u662F\u6210\u54C1\u56FE\u7684\u52A8\u753B\uFF0C\u800C\u662F\u7B14\u8BB0\u771F\u6B63\u88AB\u5199\u4E0B\u7684\u987A\u5E8F\uFF0C\u5E76\u4E14\u53EF\u4EE5\u624B\u52A8\u62D6\u52A8\u8FDB\u5EA6\u3002"],"guide.poster":["HUD \uC5C6\uB294 \uACE0\uD574\uC0C1\uB3C4 PNG \uD55C \uC7A5. \uD654\uBA74\uC758 \uBCF5\uC81C\uAC00 \uC544\uB2C8\uB77C \uD654\uBA74\uBCF4\uB2E4 \uD06C\uAC8C \uADF8\uB824\uC9D1\uB2C8\uB2E4.","One high-resolution PNG of the cosmos with no HUD on it \u2014 drawn larger than the screen, not copied from it.","HUD \u306E\u306A\u3044\u9AD8\u89E3\u50CF\u5EA6 PNG \u3092\u4E00\u679A\u3002\u753B\u9762\u306E\u8907\u88FD\u3067\u306F\u306A\u304F\u3001\u753B\u9762\u3088\u308A\u5927\u304D\u304F\u63CF\u304B\u308C\u307E\u3059\u3002","\u4E00\u5F20\u4E0D\u542B HUD \u7684\u9AD8\u5206\u8FA8\u7387 PNG\u2014\u2014\u6BD4\u5C4F\u5E55\u66F4\u5927\uFF0C\u800C\u4E0D\u662F\u5C4F\u5E55\u7684\u590D\u5236\u3002"],"guide.sound":["\uB178\uD2B8\uB9C8\uB2E4 \uC790\uAE30 \uC74C\uB192\uC774\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uC5B4\uBCF4\uAE30 \uC804\uC5D0\uB294 \uC6B8\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Every note has a pitch of its own. Silent until you ask for it.","\u30CE\u30FC\u30C8\u306B\u306F\u305D\u308C\u305E\u308C\u306E\u97F3\u9AD8\u304C\u3042\u308A\u307E\u3059\u3002\u6C42\u3081\u308B\u307E\u3067\u306F\u9CF4\u308A\u307E\u305B\u3093\u3002","\u6BCF\u7BC7\u7B14\u8BB0\u90FD\u6709\u81EA\u5DF1\u7684\u97F3\u9AD8\u3002\u4F60\u4E0D\u5F00\u53E3\uFF0C\u5B83\u5C31\u4E0D\u54CD\u3002"],"guide.hud":["\uD328\uB110\uC744 \uC804\uBD80 \uAC10\uCDA5\uB2C8\uB2E4. \uC6B0\uC8FC\uB294 \uB4A4\uC5D0\uC11C \uADF8\uB300\uB85C \uB3D5\uB2C8\uB2E4.","Hides every panel. The cosmos keeps turning behind it.","\u30D1\u30CD\u30EB\u3092\u3059\u3079\u3066\u96A0\u3057\u307E\u3059\u3002\u5B87\u5B99\u306F\u305D\u306E\u307E\u307E\u56DE\u308A\u7D9A\u3051\u307E\u3059\u3002","\u9690\u85CF\u5168\u90E8\u9762\u677F\u3002\u661F\u56FE\u7167\u65E7\u8FD0\u8F6C\u3002"],"guide.help":["\uC774 \uC548\uB0B4\uC785\uB2C8\uB2E4. \uC67C\uCABD \uB808\uC77C ? \uB97C \uB20C\uB7EC \uC5EC\uB294 SHORTCUTS \uC81C\uBAA9\uC904\uC758 [ ? ] \uB3C4 \uAC19\uC740 \uAC83\uC744 \uC5FD\uB2C8\uB2E4.","This card. So does the [ ? ] in the title bar of SHORTCUTS, which the ? on the left rail opens.","\u3053\u306E\u6848\u5185\u3067\u3059\u3002\u5DE6\u306E\u30EC\u30FC\u30EB\u306E ? \u3067\u958B\u304F SHORTCUTS \u306E\u898B\u51FA\u3057\u306B\u3042\u308B [ ? ] \u3082\u540C\u3058\u3082\u306E\u3092\u958B\u304D\u307E\u3059\u3002","\u5C31\u662F\u8FD9\u5F20\u5361\u7247\u3002\u5DE6\u4FA7\u7AD6\u680F ? \u6253\u5F00\u7684 SHORTCUTS \u6807\u9898\u680F\u91CC\u7684 [ ? ] \u6253\u5F00\u7684\u4E5F\u662F\u5B83\u3002"],"guide.foot":["\uC870\uC808\uAE30\uB294 \uC67C\uCABD \uB808\uC77C\uC758 \u2699 \uC11C\uB78D \uC548\uC5D0 \uC788\uACE0, \uAC80\uC0C9 \uC0C1\uC790\uC5D0\uC11C \uC774\uB984\uC73C\uB85C \uBC14\uB85C \uBD80\uB97C \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4. \xB7 ","Every control lives in the \u2699 drawer on the left rail, and the search box will call one up by name. \xB7 ","\u3064\u307E\u307F\u306F\u5DE6\u306E\u30EC\u30FC\u30EB\u306E \u2699 \u306E\u5F15\u304D\u51FA\u3057\u306E\u4E2D\u306B\u3042\u308A\u3001\u691C\u7D22\u30DC\u30C3\u30AF\u30B9\u304B\u3089\u540D\u524D\u3067\u547C\u3073\u51FA\u3059\u3053\u3068\u3082\u3067\u304D\u307E\u3059\u3002 \xB7 ","\u6240\u6709\u63A7\u4EF6\u90FD\u5728\u5DE6\u4FA7\u7AD6\u680F \u2699 \u7684\u62BD\u5C49\u91CC\uFF0C\u4E5F\u53EF\u4EE5\u5728\u641C\u7D22\u6846\u4E2D\u6309\u540D\u79F0\u76F4\u63A5\u8C03\u51FA\u3002 \xB7 "],"kd.spd":["\uADA4\uB3C4 \uC2DC\uACC4\uC758 \uC18D\uB3C4. 0\uC774\uBA74 \uD558\uB298 \uC804\uCCB4\uAC00 \uBA48\uCDA5\uB2C8\uB2E4 \u2014 \uD61C\uC131\uB3C4, \uBCC4\uC758 \uD45C\uBA74\uB3C4.","The orbital clock. At zero the whole sky stops, the comet and the star's own face with it.","\u8ECC\u9053\u6642\u8A08\u306E\u901F\u3055\u30020 \u3067\u7A7A\u5168\u4F53\u304C\u6B62\u307E\u308A\u307E\u3059 \u2014 \u5F57\u661F\u3082\u661F\u306E\u8868\u9762\u3082\u3002","\u8F68\u9053\u65F6\u949F\u7684\u5FEB\u6162\u3002\u5F52\u96F6\u65F6\u6574\u7247\u5929\u7A7A\u9759\u6B62\u2014\u2014\u5F57\u661F\u4E0E\u6052\u661F\u8868\u9762\u4E5F\u4E00\u6837\u3002"],"kd.bri":["\uBAA8\uB4E0 \uCC9C\uCCB4\uC758 \uD6C4\uAD11\uC744 \uD55C\uAEBC\uBC88\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4. \uC885\uB958\uBCC4 \uBC30\uBD84\uC740 BODIES \uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.","Raises every body's halo at once. The balance between the kinds is under BODIES.","\u3059\u3079\u3066\u306E\u5929\u4F53\u306E\u5149\u8F2A\u3092\u4E00\u5EA6\u306B\u4E0A\u3052\u307E\u3059\u3002\u7A2E\u985E\u3054\u3068\u306E\u914D\u5206\u306F BODIES \u306B\u3042\u308A\u307E\u3059\u3002","\u4E00\u6B21\u62AC\u5347\u6240\u6709\u5929\u4F53\u7684\u5149\u6655\u3002\u5404\u7C7B\u4E4B\u95F4\u7684\u914D\u6BD4\u5728 BODIES \u91CC\u3002"],"kd.lnk":["\uB9C1\uD06C\uAC00 \uB0B4\uB294 \uBE5B\uC758 \uC591. \uAD75\uAE30\uB294 LINE WIDTH\uAC00 \uB530\uB85C \uB9E1\uC2B5\uB2C8\uB2E4.","How much light a link gives off. How thick it is drawn is LINE WIDTH's job.","\u30EA\u30F3\u30AF\u304C\u653E\u3064\u5149\u306E\u91CF\u3002\u592A\u3055\u306F LINE WIDTH \u304C\u5225\u306B\u53D7\u3051\u6301\u3061\u307E\u3059\u3002","\u94FE\u63A5\u53D1\u51FA\u7684\u5149\u91CF\u3002\u7C97\u7EC6\u7531 LINE WIDTH \u5355\u72EC\u8D1F\u8D23\u3002"],"kd.gap":["\uD56D\uC131\uACC4 \uC0AC\uC774\uC758 \uAC04\uACA9. \uBCFC\uD2B8\uAC00 \uB113\uC5B4\uC9C8 \uBFD0, \uBB34\uC5C7\uC774 \uC5B4\uB514\uC5D0 \uC788\uB294\uC9C0\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4.","The room between systems. The vault opens out; what sits where does not change.","\u6052\u661F\u7CFB\u306E\u3042\u3044\u3060\u306E\u9593\u9694\u3002\u30DC\u30EB\u30C8\u304C\u5E83\u304C\u308B\u3060\u3051\u3067\u3001\u4F55\u304C\u3069\u3053\u306B\u3042\u308B\u304B\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002","\u5404\u661F\u7CFB\u4E4B\u95F4\u7684\u95F4\u8DDD\u3002\u4ED3\u5E93\u53EA\u662F\u53D8\u5BBD\uFF0C\u4EC0\u4E48\u5728\u54EA\u91CC\u5E76\u4E0D\u6539\u53D8\u3002"],"kd.maxNodes":["\uADF8\uB9B4 \uB178\uD2B8 \uC218\uC758 \uCC9C\uC7A5. \uAEBC\uC9C4 \uCC44\uB85C \uB098\uAC11\uB2C8\uB2E4 \u2014 \uBCFC\uD2B8 \uC808\uBC18\uC744 \uC870\uC6A9\uD788 \uBC84\uB9AC\uB290\uB2C8 \uCCAB 1\uBD84\uC774 \uB290\uB9B0 \uD3B8\uC774 \uB0AB\uC2B5\uB2C8\uB2E4.","A ceiling on how many notes are drawn. Ships off: a slow first minute beats silently dropping half a vault.","\u63CF\u304F\u30CE\u30FC\u30C8\u6570\u306E\u4E0A\u9650\u3002\u65E2\u5B9A\u306F\u30AA\u30D5 \u2014 \u30DC\u30EB\u30C8\u306E\u534A\u5206\u3092\u9ED9\u3063\u3066\u6368\u3066\u308B\u3088\u308A\u3001\u6700\u521D\u306E\u4E00\u5206\u304C\u9045\u3044\u307B\u3046\u304C\u307E\u3057\u3067\u3059\u3002","\u7ED8\u5236\u7B14\u8BB0\u6570\u91CF\u7684\u4E0A\u9650\u3002\u9ED8\u8BA4\u5173\u95ED\uFF1A\u5B81\u53EF\u7B2C\u4E00\u5206\u949F\u6162\uFF0C\u4E5F\u4E0D\u8981\u6084\u6084\u4E22\u6389\u534A\u4E2A\u4ED3\u5E93\u3002"],"kd.arc":["\uB9C1\uD06C\uAC00 \uADA4\uB3C4\uBA74 \uC704\uB85C \uC5BC\uB9C8\uB098 \uC19F\uB294\uC9C0. 0\uC774\uBA74 \uD3C9\uBA74 \uC548\uC5D0 \uB215\uC2B5\uB2C8\uB2E4.","How high a link stands out of the plane the bodies orbit in. At zero it lies flat inside it.","\u30EA\u30F3\u30AF\u304C\u8ECC\u9053\u9762\u304B\u3089\u3069\u308C\u3060\u3051\u7ACB\u3061\u4E0A\u304C\u308B\u304B\u30020 \u3067\u305D\u306E\u9762\u306B\u5BDD\u307E\u3059\u3002","\u94FE\u63A5\u4ECE\u8F68\u9053\u5E73\u9762\u4E0A\u62F1\u8D77\u591A\u9AD8\u3002\u5F52\u96F6\u65F6\u5C31\u5E73\u8EBA\u5728\u9762\u5185\u3002"],"kd.ten":["\uB9C1\uD06C\uC5D0 \uACE1\uB960\uC774 \uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0. 1\uC774\uBA74 \uD33D\uD33D\uD558\uACE0 0\uC774\uBA74 \uB298\uC5B4\uC9D1\uB2C8\uB2E4.","How much curve a link has at all. Taut at one, slack at zero.","\u30EA\u30F3\u30AF\u306B\u3069\u308C\u3060\u3051\u66F2\u7387\u304C\u3042\u308B\u304B\u30021 \u3067\u5F35\u308A\u30010 \u3067\u305F\u308B\u307F\u307E\u3059\u3002","\u94FE\u63A5\u7A76\u7ADF\u6709\u591A\u5C11\u5F27\u5EA6\u3002\u4E3A\u4E00\u5219\u7EF7\u7D27\uFF0C\u4E3A\u96F6\u5219\u677E\u5782\u3002"],"kd.bnd":["\uB9C1\uD06C\uC758 \uC591 \uB05D\uC744 \uAC01\uC790\uC758 \uD56D\uC131 \uCABD\uC73C\uB85C \uB2F9\uAE41\uB2C8\uB2E4. \uAC19\uC740 \uAE38\uC744 \uAC00\uB294 \uB9C1\uD06C\uB4E4\uC774 \uD55C \uAC00\uB2E5\uC73C\uB85C \uB54B\uC785\uB2C8\uB2E4.","Draws each end of a link toward its own star, so links going the same way braid into one strand.","\u30EA\u30F3\u30AF\u306E\u4E21\u7AEF\u3092\u305D\u308C\u305E\u308C\u306E\u6052\u661F\u3078\u5BC4\u305B\u307E\u3059\u3002\u540C\u3058\u9053\u3092\u884C\u304F\u30EA\u30F3\u30AF\u304C\u4E00\u672C\u306B\u7DE8\u307E\u308C\u307E\u3059\u3002","\u628A\u94FE\u63A5\u4E24\u7AEF\u5404\u81EA\u62C9\u5411\u81EA\u5DF1\u7684\u6052\u661F\uFF0C\u540C\u8DEF\u7684\u94FE\u63A5\u4FBF\u7F16\u6210\u4E00\u80A1\u3002"],"kd.lwd":["\uB9C1\uD06C\uC640 \uADA4\uB3C4 \uC790\uAD6D\uACFC \uD61C\uC131 \uAF2C\uB9AC\uC758 \uAD75\uAE30. \uD53D\uC140\uC774 \uB2E8\uC704\uC785\uB2C8\uB2E4.","How thick the links, the wakes and the comet's tails are drawn, counted in pixels.","\u30EA\u30F3\u30AF\u3068\u8ECC\u9053\u306E\u8DE1\u3068\u5F57\u661F\u306E\u5C3E\u306E\u592A\u3055\u3002\u5358\u4F4D\u306F\u30D4\u30AF\u30BB\u30EB\u3067\u3059\u3002","\u94FE\u63A5\u3001\u8F68\u8FF9\u4E0E\u5F57\u5C3E\u7684\u7C97\u7EC6\uFF0C\u4EE5\u50CF\u7D20\u4E3A\u5355\u4F4D\u3002"],"kd.spr":["\uD55C \uD56D\uC131\uACC4 \uC548\uC5D0\uC11C \uADA4\uB3C4\uAC00 \uC5BC\uB9C8\uB098 \uBC8C\uC5B4\uC9C0\uB294\uC9C0. \uACC4 \uC0AC\uC774\uC758 \uAC04\uACA9\uC740 ORBIT GAP\uC785\uB2C8\uB2E4.","How far apart the orbits inside one system sit. The room between systems is ORBIT GAP.","\u4E00\u3064\u306E\u6052\u661F\u7CFB\u306E\u4E2D\u3067\u8ECC\u9053\u304C\u3069\u308C\u3060\u3051\u958B\u304F\u304B\u3002\u7CFB\u306E\u3042\u3044\u3060\u306F ORBIT GAP \u3067\u3059\u3002","\u540C\u4E00\u661F\u7CFB\u5185\u5404\u6761\u8F68\u9053\u4E4B\u95F4\u7684\u758F\u5BC6\u3002\u661F\u7CFB\u4E4B\u95F4\u7684\u95F4\u8DDD\u662F ORBIT GAP\u3002"],"kd.sph":["\uB0A9\uC791\uD55C \uC6D0\uBC18\uC744 \uAD6C\uB85C \uC5FD\uB2C8\uB2E4. 1\uC774\uBA74 \uC6D0\uBC18, 0\uC774\uBA74 \uAECD\uC9C8.","Opens the flat disc into a sphere. A disc at one, a shell at zero.","\u5E73\u3089\u306A\u5186\u76E4\u3092\u7403\u3078\u958B\u304D\u307E\u3059\u30021 \u3067\u5186\u76E4\u30010 \u3067\u6BBB\u3002","\u628A\u6241\u5E73\u7684\u5706\u76D8\u5C55\u5F00\u6210\u7403\u3002\u4E3A\u4E00\u662F\u76D8\uFF0C\u4E3A\u96F6\u662F\u58F3\u3002"],"kd.str":["\uBC24\uD558\uB298\uC774 \uC5BC\uB9C8\uB098 \uC5B4\uB450\uC6B4\uAC00. \uC62C\uB9AC\uBA74 \uBC1D\uC740 \uBCC4\uBD80\uD130 \uD558\uB098\uC529 \uB298\uACE0, \uC740\uD558\uC218\uC640 \uC131\uC6B4\uC774 \uCC28\uB840\uB85C \uB5A0\uC624\uB985\uB2C8\uB2E4. OFF\uBA74 \uBCFC\uD2B8\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4.","How dark the sky is. Turn it up and the bright stars come first, then fainter ones between them, then the Milky Way and the gas. OFF is the vault alone.","\u591C\u7A7A\u306E\u6697\u3055\u3002\u4E0A\u3052\u308B\u3068\u660E\u308B\u3044\u661F\u304B\u3089\u4E00\u3064\u305A\u3064\u5897\u3048\u3001\u5929\u306E\u5DDD\u3068\u661F\u96F2\u304C\u9806\u306B\u6D6E\u304B\u3073\u307E\u3059\u3002OFF \u306A\u3089\u30DC\u30EB\u30C8\u3060\u3051\u304C\u6B8B\u308A\u307E\u3059\u3002","\u591C\u7A7A\u6709\u591A\u6697\u3002\u8C03\u9AD8\u540E\u4EAE\u661F\u5148\u51FA\u73B0\uFF0C\u6697\u661F\u5728\u5176\u95F4\u6E10\u6E10\u586B\u6EE1\uFF0C\u968F\u540E\u662F\u94F6\u6CB3\u548C\u661F\u4E91\u3002OFF \u65F6\u53EA\u5269\u4ED3\u5E93\u3002"],"kd.zod":["\uD56D\uC131\uACC4 \uD3C9\uBA74\uC5D0 \uAE54\uB9B0 \uBA3C\uC9C0\uAC00 \uC911\uC2EC \uBCC4\uBE5B\uC744 \uBC1B\uC544 \uB0B4\uB294 \uBE5B. \uBCFC\uD2B8\uAC00 \uC5B4\uB290 \uBA74\uC5D0 \uB193\uC600\uB294\uC9C0\uB97C \uB9D0\uD569\uB2C8\uB2E4.","The dust lying in the system's own plane, lit by the star in the middle of it \u2014 it says which plane the vault is laid out on.","\u6052\u661F\u7CFB\u306E\u9762\u306B\u6A2A\u305F\u308F\u308B\u5875\u304C\u3001\u4E2D\u5FC3\u306E\u661F\u306E\u5149\u3092\u53D7\u3051\u3066\u8FD4\u3059\u5149\u3002\u30DC\u30EB\u30C8\u304C\u3069\u306E\u9762\u306B\u7F6E\u304B\u308C\u3066\u3044\u308B\u304B\u3092\u793A\u3057\u307E\u3059\u3002","\u94FA\u5728\u661F\u7CFB\u5E73\u9762\u4E0A\u7684\u5C18\u57C3\uFF0C\u53D7\u4E2D\u5FC3\u661F\u5149\u7167\u4EAE\u2014\u2014\u5B83\u8BF4\u660E\u4ED3\u5E93\u94FA\u5728\u54EA\u4E00\u4E2A\u5E73\u9762\u4E0A\u3002"],"kd.szSun":["\uD5C8\uBE0C \uD56D\uC131\uC758 \uBC18\uC9C0\uB984. \uCF54\uB85C\uB098\uB3C4 \uC7A0\uAE08 \uC6D0\uBFD4\uB3C4 \uC774 \uAC12\uC744 \uB530\uB77C\uAC11\uB2C8\uB2E4.","The hub star's radius. The corona and the lock cone both follow it.","\u30CF\u30D6\u6052\u661F\u306E\u534A\u5F84\u3002\u30B3\u30ED\u30CA\u3082\u30ED\u30C3\u30AF\u5186\u9310\u3082\u3053\u308C\u306B\u5F93\u3044\u307E\u3059\u3002","\u67A2\u7EBD\u6052\u661F\u7684\u534A\u5F84\u3002\u65E5\u5195\u4E0E\u9501\u5B9A\u9525\u90FD\u968F\u5B83\u800C\u53D8\u3002"],"kd.szSys":["\uD3F4\uB354 \uD56D\uC131\uC774 \uC5BC\uB9C8\uB098 \uD06C\uAC8C \uADF8\uB824\uC9C0\uB294\uC9C0.","How large the folder stars are drawn.","\u30D5\u30A9\u30EB\u30C0\u6052\u661F\u3092\u3069\u308C\u3060\u3051\u5927\u304D\u304F\u63CF\u304F\u304B\u3002","\u6587\u4EF6\u5939\u6052\u661F\u753B\u5F97\u591A\u5927\u3002"],"kd.szPl":["\uB178\uD2B8\uC758 \uD06C\uAE30. \uD06C\uAE30 \uC790\uCCB4\uB294 \uC778\uC6A9\uB41C \uD69F\uC218\uB97C \uB73B\uD558\uBBC0\uB85C, \uC774 \uB178\uBE0C\uB294 \uB73B\uC774 \uC544\uB2C8\uB77C \uBC30\uC728\uC744 \uC6C0\uC9C1\uC785\uB2C8\uB2E4.","How large the notes are. Size itself means how often a note is cited, so this moves the scale and not the meaning.","\u30CE\u30FC\u30C8\u306E\u5927\u304D\u3055\u3002\u5927\u304D\u3055\u81EA\u4F53\u306F\u5F15\u7528\u3055\u308C\u305F\u56DE\u6570\u3092\u610F\u5473\u3059\u308B\u306E\u3067\u3001\u3053\u308C\u306F\u610F\u5473\u3067\u306F\u306A\u304F\u500D\u7387\u3092\u52D5\u304B\u3057\u307E\u3059\u3002","\u7B14\u8BB0\u7684\u5927\u5C0F\u3002\u5927\u5C0F\u672C\u8EAB\u8868\u793A\u88AB\u5F15\u7528\u7684\u6B21\u6570\uFF0C\u6240\u4EE5\u8FD9\u4E2A\u65CB\u94AE\u6539\u53D8\u7684\u662F\u6BD4\u4F8B\u800C\u975E\u542B\u4E49\u3002"],"kd.szMn":["\uC778\uC6A9\uB41C \uCD9C\uCC98\uAC00 \uC5BC\uB9C8\uB098 \uD06C\uAC8C \uADF8\uB824\uC9C0\uB294\uC9C0.","How large the cited sources are drawn.","\u5F15\u7528\u3055\u308C\u305F\u51FA\u5178\u3092\u3069\u308C\u3060\u3051\u5927\u304D\u304F\u63CF\u304F\u304B\u3002","\u88AB\u5F15\u7528\u7684\u6765\u6E90\u753B\u5F97\u591A\u5927\u3002"],"kd.briSun":["\uD5C8\uBE0C\uC758 \uBC1D\uAE30 \u2014 \uADF8\uB9AC\uACE0 \uD5C8\uBE0C\uAC00 \uBE44\uCD94\uB294 \uBAA8\uB4E0 \uAC83\uC758 \uBC1D\uAE30. \uC774 \uBCC4\uC774 \uBCFC\uD2B8\uC758 \uAD11\uC6D0\uC774\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4.","The hub's brightness, and therefore everything it lights: this star is the vault's light source.","\u30CF\u30D6\u306E\u660E\u308B\u3055 \u2014 \u305D\u3057\u3066\u30CF\u30D6\u304C\u7167\u3089\u3059\u3059\u3079\u3066\u306E\u660E\u308B\u3055\u3002\u3053\u306E\u661F\u304C\u30DC\u30EB\u30C8\u306E\u5149\u6E90\u3060\u304B\u3089\u3067\u3059\u3002","\u67A2\u7EBD\u7684\u4EAE\u5EA6\u2014\u2014\u4EE5\u53CA\u5B83\u6240\u7167\u4EAE\u7684\u4E00\u5207\u7684\u4EAE\u5EA6\uFF0C\u56E0\u4E3A\u8FD9\u9897\u661F\u5C31\u662F\u4ED3\u5E93\u7684\u5149\u6E90\u3002"],"kd.briSys":["\uD3F4\uB354 \uD56D\uC131\uC758 \uD6C4\uAD11.","The folder stars' halo.","\u30D5\u30A9\u30EB\u30C0\u6052\u661F\u306E\u5149\u8F2A\u3002","\u6587\u4EF6\u5939\u6052\u661F\u7684\u5149\u6655\u3002"],"kd.briPl":["\uB178\uD2B8\uC758 \uD6C4\uAD11.","The notes' halo.","\u30CE\u30FC\u30C8\u306E\u5149\u8F2A\u3002","\u7B14\u8BB0\u7684\u5149\u6655\u3002"],"kd.briMn":["\uC704\uC131\uC758 \uD6C4\uAD11.","The moons' halo.","\u885B\u661F\u306E\u5149\u8F2A\u3002","\u536B\u661F\u7684\u5149\u6655\u3002"],"kd.blm":["\uBC1D\uC740 \uAC83 \uC8FC\uC704\uB85C \uBC88\uC9C0\uB294 \uBE5B. \uBC88\uC9D0\uC774 \uC5C6\uB294 \uBC1D\uC740 \uC810\uC740 \uBC1D\uAC8C \uC77D\uD788\uC9C0 \uC54A\uACE0 \uADF8\uC800 \uD770 \uD53D\uC140\uC774 \uB429\uB2C8\uB2E4.","The spill around bright things. A bright point without spill does not read as bright \u2014 it reads as a pale pixel.","\u660E\u308B\u3044\u3082\u306E\u306E\u5468\u308A\u306B\u6EF2\u3080\u5149\u3002\u6EF2\u307F\u306E\u306A\u3044\u8F1D\u70B9\u306F\u660E\u308B\u304F\u306F\u8AAD\u3081\u305A\u3001\u305F\u3060\u306E\u767D\u3044\u753B\u7D20\u306B\u306A\u308A\u307E\u3059\u3002","\u660E\u4EAE\u4E4B\u7269\u5468\u56F4\u7684\u6EA2\u5149\u3002\u6CA1\u6709\u6EA2\u5149\u7684\u4EAE\u70B9\u8BFB\u4E0D\u51FA\u4EAE\u5EA6\uFF0C\u53EA\u662F\u4E00\u4E2A\u767D\u50CF\u7D20\u3002"],"kd.ray":["\uBCC4\uC5D0\uC11C \uBED7\uC5B4 \uB098\uC624\uB294 \uBE5B\uC904\uAE30. \uAC00\uAE4C\uC774 \uB2E4\uAC00\uAC00\uBA74 \uC2A4\uC2A4\uB85C \uBB3C\uB7EC\uB098\uACE0 \uC6D0\uBC18\uC774 \uB300\uC2E0 \uB9D0\uD569\uB2C8\uB2E4.","Shafts thrown out from the star. They stand back as you approach and let the disc speak for itself.","\u661F\u304B\u3089\u4F38\u3073\u308B\u5149\u6761\u3002\u8FD1\u3065\u304F\u3068\u81EA\u3089\u9000\u304D\u3001\u5186\u76E4\u81EA\u8EAB\u306B\u8A9E\u3089\u305B\u307E\u3059\u3002","\u4ECE\u6052\u661F\u5C04\u51FA\u7684\u5149\u67F1\u3002\u9760\u8FD1\u65F6\u5B83\u81EA\u884C\u9000\u573A\uFF0C\u8BA9\u661F\u76D8\u81EA\u5DF1\u8BF4\u8BDD\u3002"],"kd.glare":["\uBCC4\uC774 \uC810\uC774 \uB418\uC5C8\uC744 \uB54C \uB300\uC2E0 \uB098\uD0C0\uB098\uB294 \uC0B0\uB780 \uBB34\uB9AC. \uC808\uBC18\uC744 \uB118\uAE30\uBA74 \uACF5\uAE30\uAC00 \uC5BC\uC74C\uC774 \uB418\uACE0 \uBB34\uB9AC\uC5D0 \uAD6C\uC870\uAC00 \uC0DD\uAE41\uB2C8\uB2E4.","The scattering halo that takes over once the disc stops being a disc. Past halfway the air becomes ice and the halo gains structure.","\u661F\u304C\u70B9\u306B\u306A\u3063\u305F\u3068\u304D\u4EE3\u308F\u308A\u306B\u73FE\u308C\u308B\u6563\u4E71\u306E\u6688\u3002\u534A\u3070\u3092\u8D8A\u3048\u308B\u3068\u7A7A\u6C17\u306F\u6C37\u306B\u306A\u308A\u3001\u6688\u306B\u69CB\u9020\u304C\u751F\u307E\u308C\u307E\u3059\u3002","\u5F53\u661F\u76D8\u4E0D\u518D\u662F\u76D8\u65F6\u63A5\u7BA1\u753B\u9762\u7684\u6563\u5C04\u6655\u3002\u8FC7\u534A\u4E4B\u540E\u7A7A\u6C14\u5316\u4E3A\u51B0\uFF0C\u6655\u4FBF\u6709\u4E86\u7ED3\u6784\u3002"],"kd.flr":["\uB80C\uC988\uAC00 \uBE5B\uC5D0 \uD558\uB294 \uC77C: \uD654\uBA74 \uC911\uC2EC\uC744 \uC9C0\uB098\uB294 \uACE0\uC2A4\uD2B8, \uD5E4\uC77C\uB85C, \uAC00\uB85C \uC2A4\uD2B8\uB9AD, \uBC88\uC9D0\uC758 \uC0C9\uBD84\uC0B0, \uC55E \uC720\uB9AC\uC758 \uC5BC\uB8E9.","What the glass does with a source: ghosts through the centre of the frame, the halo, the horizontal streak, colour separating on the spill, and the smudges on the front element.","\u30EC\u30F3\u30BA\u304C\u5149\u306B\u3059\u308B\u3053\u3068\uFF1A\u753B\u9762\u4E2D\u5FC3\u3092\u901A\u308B\u30B4\u30FC\u30B9\u30C8\u3001\u30CF\u30ED\u30FC\u3001\u6A2A\u65B9\u5411\u306E\u30B9\u30C8\u30EA\u30FC\u30AF\u3001\u306B\u3058\u307F\u306E\u8272\u5206\u6563\u3001\u524D\u7389\u306E\u6C5A\u308C\u3002","\u955C\u5934\u5BF9\u5149\u505A\u7684\u4E8B\uFF1A\u7A7F\u8FC7\u753B\u9762\u4E2D\u5FC3\u7684\u9B3C\u5F71\u3001\u5149\u6655\u3001\u6A2A\u5411\u62C9\u4E1D\u3001\u6EA2\u5149\u7684\u8272\u6563\u3001\u524D\u955C\u7247\u7684\u6C61\u8FF9\u3002"],"kd.vei":["\uD654\uBA74 \uC804\uCCB4\uC5D0 \uC587\uAC8C \uAE54\uB9AC\uB294 \uB300\uAE30.","A thin air laid over the whole frame.","\u753B\u9762\u5168\u4F53\u306B\u8584\u304F\u6577\u304B\u308C\u308B\u5927\u6C17\u3002","\u94FA\u5728\u6574\u5E45\u753B\u9762\u4E0A\u7684\u4E00\u5C42\u8584\u8584\u5927\u6C14\u3002"],"kd.cur":["\uBC1D\uC740 \uCABD\uC744 \uB20C\uB7EC \uC8FC\uB294 \uC5B4\uAE68. \uC13C\uC11C\uC5D0\uB294 \uC788\uACE0 8\uBE44\uD2B8\uC5D0\uB294 \uC5C6\uB294 \uAC83\uC785\uB2C8\uB2E4.","The shoulder that holds the highlights back \u2014 the thing a sensor has and eight bits do not.","\u660E\u90E8\u3092\u6291\u3048\u308B\u80A9\u306E\u7279\u6027\u3002\u30BB\u30F3\u30B5\u30FC\u306B\u306F\u3042\u308A\u30018\u30D3\u30C3\u30C8\u306B\u306F\u306A\u3044\u3082\u306E\u3067\u3059\u3002","\u538B\u4F4F\u9AD8\u5149\u7684\u90A3\u9053\u80A9\u90E8\u2014\u2014\u4F20\u611F\u5668\u6709\u800C\u516B\u4F4D\u6CA1\u6709\u7684\u4E1C\u897F\u3002"],"kd.sVol":["\uC804\uCCB4 \uC74C\uB7C9.","The level of everything.","\u5168\u4F53\u306E\u97F3\u91CF\u3002","\u5168\u90E8\u58F0\u97F3\u7684\u97F3\u91CF\u3002"],"kd.sScale":["\uB178\uD2B8\uAC00 \uACE0\uB97C \uC218 \uC788\uB294 \uC5F4 \uAC1C\uC758 \uC74C. \uADF8\uC911 \uC5B4\uB290 \uC74C\uC774 \uB418\uB294\uC9C0\uB294 \uB178\uD2B8 \uC790\uC2E0\uC774 \uC815\uD569\uB2C8\uB2E4.","The ten notes a note may land on. Which one it lands on is the note's own business.","\u30CE\u30FC\u30C8\u304C\u9078\u3079\u308B\u5341\u306E\u97F3\u3002\u305D\u306E\u3069\u308C\u306B\u306A\u308B\u304B\u306F\u30CE\u30FC\u30C8\u81EA\u8EAB\u304C\u6C7A\u3081\u307E\u3059\u3002","\u4E00\u7BC7\u7B14\u8BB0\u53EF\u4EE5\u843D\u5728\u7684\u5341\u4E2A\u97F3\u3002\u843D\u5728\u54EA\u4E00\u4E2A\u7531\u7B14\u8BB0\u81EA\u5DF1\u51B3\u5B9A\u3002"],"kd.sDrone":["\uC544\uBB34 \uC77C\uB3C4 \uC77C\uC5B4\uB098\uC9C0 \uC54A\uC744 \uB54C \uAE54\uB824 \uC788\uB294 \uC800\uC74C. \uAEBC\uC9C4 \uCC44\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4.","The low hum under everything when nothing is happening. It starts off.","\u4F55\u3082\u8D77\u304D\u3066\u3044\u306A\u3044\u3068\u304D\u306B\u4E0B\u306B\u6D41\u308C\u308B\u4F4E\u3044\u97F3\u3002\u65E2\u5B9A\u3067\u306F\u30AA\u30D5\u3067\u3059\u3002","\u4EC0\u4E48\u90FD\u6CA1\u53D1\u751F\u65F6\u57AB\u5728\u5E95\u4E0B\u7684\u4F4E\u9E23\u3002\u9ED8\u8BA4\u5173\u95ED\u3002"],"kd.sRip":["\uD30C\uBB38\uC774 \uB178\uD2B8\uC5D0 \uB2FF\uB294 \uC21C\uAC04 \uADF8 \uB178\uD2B8\uAC00 \uB0B4\uB294 \uC18C\uB9AC\uC758 \uD06C\uAE30.","How loud a note sounds at the moment the wave reaches it.","\u6CE2\u7D0B\u304C\u30CE\u30FC\u30C8\u306B\u5C4A\u3044\u305F\u77AC\u9593\u3001\u305D\u306E\u30CE\u30FC\u30C8\u304C\u9CF4\u308B\u5927\u304D\u3055\u3002","\u6D9F\u6F2A\u62B5\u8FBE\u4E00\u7BC7\u7B14\u8BB0\u65F6\uFF0C\u5B83\u54CD\u8D77\u7684\u97F3\u91CF\u3002"]},pe=null;try{let n=_.get("orrery2.lang");ne.indexOf(n)>=0&&(pe=n)}catch(n){}if(!pe){let n=(navigator.language||"").toLowerCase();pe=/^ko/.test(n)?"ko":/^ja/.test(n)?"ja":/^zh/.test(n)?"zh":"en"}function N(n,a){let l=me[n],c=l?l[ne.indexOf(pe)]||l[0]:n;return a&&(c=c.replace(/\{(\w+)\}/g,(u,m)=>m in a?a[m]:u)),c}function Fe(){document.documentElement.lang=pe,r.querySelectorAll("[data-i18n]").forEach(n=>{n.innerHTML=N(n.dataset.i18n)}),r.querySelectorAll("[data-i18n-title]").forEach(n=>{n.title=N(n.dataset.i18nTitle)}),r.querySelectorAll("[data-i18n-ph]").forEach(n=>{n.placeholder=N(n.dataset.i18nPh)}),r.querySelectorAll(".langsel u").forEach(n=>n.classList.toggle("on",n.dataset.l===pe)),Zl()}function Ve(n){if(!(ne.indexOf(n)<0||n===pe)){pe=n;try{_.set("orrery2.lang",n)}catch(a){}Fe(),wE()}}r.querySelectorAll(".langsel u").forEach(n=>{n.onclick=()=>Ve(n.dataset.l)}),Fe();function Be(n){let a=String(n).trim().slice(-1).charCodeAt(0);if(!(a>=44032&&a<=55203))return"\uB85C";let l=(a-44032)%28;return l===0||l===8?"\uB85C":"\uC73C\uB85C"}function Ye(n){return pe==="ko"?"\u25CE "+n+Be(n)+" \uC774\uB3D9":N("go.travel",{n})}let qe=!1;function gt(n){if(qe=!!n,!qe)return;let a=p("boot");a.classList.add("gone"),a.style.display="none",["b-load","hint","b-clear"].forEach(l=>{p(l).style.display="none"})}let Je={open:null,hover:null,icon:null,widgets:null};function te(n){Je.open=n&&typeof n.open=="function"?n.open:null,Je.hover=n&&typeof n.hover=="function"?n.hover:null,Je.icon=n&&typeof n.icon=="function"?n.icon:null,Je.widgets=n&&n.widgets&&typeof n.widgets.get=="function"&&typeof n.widgets.set=="function"?n.widgets:null,$d.size&&($o(),Ki()),Ct(),Qt()}function Qt(){Je.icon&&r.querySelectorAll("#dock u[data-icon]").forEach(n=>{if(n.classList.contains("ico"))return;let a=n.textContent;n.textContent="";let l=!1;try{l=!!Je.icon(n,String(n.dataset.icon).split(/\s+/))}catch(c){console.error("vault-orrery: host icon",c),l=!1}l&&n.querySelector("svg")?n.classList.add("ico"):n.textContent=a})}function yt(){return!!Je.open}function Ct(){let n=yt();["i-open","mm-open","k-open","introopen"].forEach(a=>{let l=p(a);l&&(l.style.display=n?"":"none")})}function lt(n){let a=be&&be[n];return a?a.fp||a.p:""}function wt(n,a){if(!yt())return!1;if(n<0||n>=H)return re(N("open.none")),!1;let l=!!(a&&(a.ctrlKey||a.metaKey));try{Je.open(lt(n),{newLeaf:l,newWindow:l&&!!(a&&a.shiftKey)})}catch(c){return console.error("vault-orrery: host could not open note",c),re(N("open.fail")),!1}return!0}let vt=null;function jt(){vt={exact:new Map,lower:new Map};for(let n=0;n<H;n++){let a=be[n];[a.fp,a.p].forEach(l=>{if(!l)return;vt.exact.has(l)||vt.exact.set(l,n);let c=l.toLowerCase();vt.lower.has(c)||vt.lower.set(c,n)})}}function Dn(n){if(!n||!H)return-1;vt||jt();let a=String(n).replace(/\\/g,"/").replace(/^\.?\//,"");if(vt.exact.has(a))return vt.exact.get(a);let l=a.toLowerCase();if(vt.lower.has(l))return vt.lower.get(l);let c=a.indexOf("/");if(c>0){let u=a.slice(c+1).toLowerCase();if(vt.lower.has(u))return vt.lower.get(u)}return-1}function mi(n,a){let l=Dn(n);return l<0?!1:(a&&a.select===!0?Vn(l):mt?$.has.has(l)?Vn(l):oo(l):a&&a.fly===!0?N_(l):Fd(l,!0),!0)}let ni="",Gt=-1;function ii(n){let a=Gt;ni=n?String(n).replace(/\\/g,"/"):"",Gt=ni?Dn(ni):-1,x.on&&Gt>=0&&Gt<H&&Gt!==a&&(oe.follow=-1,oe.tgtD.set(se[Gt*3],se[Gt*3+1],se[Gt*3+2]))}if(typeof E=="undefined")throw r.querySelector("#boot").innerHTML='<h1>VAULT ORRERY</h1><h2>MISSING DEPENDENCY</h2><div id="bpick" class="ok" style="max-width:560px;line-height:1.9">'+N("vendor.missing")+"</div>",new Error("three.js not found at vendor/three.min.js");let K={meta:{vault:"",files:0,edges:0,wiki:0,raw:0,broken:0,years:[]},cats:[],nodes:[],edges:[]},U=K,Ie=p("blog");function De(n,a){let l=N(n),c="\u2026".repeat(Math.max(2,30-Array.from(l).length));return"<b>\u203A</b> "+l+" "+c+" <em>"+a+"</em>"}let tt=[De("boot.l1","OK"),De("boot.l2","OK"),De("boot.l3","OK"),De("boot.l4","READY"),De("boot.l5",N("boot.wait"))],it=0,Vt=setInterval(()=>{if(it>=tt.length){clearInterval(Vt);return}Ie.innerHTML+=tt[it++]+"<br>"},190),At=3,Q=1e4,Ue=2.5,He=1.5,rt=.95,Le=1700,dt=320,Wt=1,pn=2.4,ri=[{n:"PENTATONIC",s:[0,2,4,7,9,12,14,16,19,21]},{n:"MINOR",s:[0,2,3,5,7,8,10,12,14,15]},{n:"LYDIAN",s:[0,2,4,6,7,9,11,12,14,16]},{n:"WHOLE TONE",s:[0,2,4,6,8,10,12,14,16,18]},{n:"OPEN FIFTHS",s:[0,7,12,19,24,26,31,36,38,43]}],ht=n=>n.toFixed(2)+"\xD7",en=(n,a)=>n<.02?"OFF":a,Kt=[{k:"spd",g:"cosmos",label:"ORBIT SPEED",min:0,max:400,sc:100,def:.1,pin:1,fmt:ht},{k:"bri",g:"cosmos",label:"NODE GLOW",min:10,max:260,sc:100,def:1.11,pin:1,fmt:ht},{k:"lnk",g:"cosmos",label:"LINK GLOW",min:0,max:At*100,sc:100,def:.3,pin:1,fmt:n=>en(n,ht(n))},{k:"gap",g:"cosmos",label:"ORBIT GAP",min:50,max:1200,sc:100,def:5,pin:1,fmt:ht},{k:"maxNodes",g:"cosmos",label:"MAX NODES",min:500,max:Q+500,step:500,sc:1,def:0,pin:1,i18n:"cap.label",get:()=>z.maxNodes>0?z.maxNodes:Q+500,set:n=>{z.maxNodes=n>Q?0:n},fmt:()=>z.maxNodes>0?String(z.maxNodes):N("cap.off")},{k:"arc",g:"cosmos",label:"ARC HEIGHT",min:0,max:Ue*100,sc:100,def:.6,fmt:n=>n<.02?"FLAT":ht(n)},{k:"ten",g:"cosmos",label:"LINK TENSION",min:0,max:100,sc:100,def:.7,fmt:n=>n.toFixed(2)},{k:"bnd",g:"cosmos",label:"LINK ROUTING",min:0,max:100,sc:100,def:.75,fmt:n=>en(n,n.toFixed(2))},{k:"lwd",g:"cosmos",label:"LINE WIDTH",min:15,max:400,sc:100,def:.6,fmt:n=>n.toFixed(1)+" px"},{k:"spr",g:"cosmos",label:"ORBIT SPREAD",min:30,max:800,sc:100,def:3.2,fmt:ht},{k:"sph",g:"cosmos",label:"ORBIT SHELL",min:0,max:100,sc:100,def:1,fmt:n=>n<.005?"DISC":n>.995?"SPHERE":n.toFixed(2)},{k:"szSun",g:"bodies",label:"SUN SIZE",min:30,max:300,sc:100,def:1.72,fmt:ht,apply:Ra},{k:"szSys",g:"bodies",label:"SYSTEM SIZE",min:30,max:400,sc:100,def:.98,fmt:ht,apply:Ra},{k:"szPl",g:"bodies",label:"PLANET SIZE",min:30,max:300,sc:100,def:.96,fmt:ht,apply:Ra},{k:"szMn",g:"bodies",label:"MOON SIZE",min:30,max:300,sc:100,def:.57,fmt:ht,apply:Ra},{k:"briSun",g:"bodies",label:"SUN GLOW",min:15,max:300,sc:100,def:.15,fmt:ht},{k:"briSys",g:"bodies",label:"SYSTEM GLOW",min:0,max:300,sc:100,def:.3,fmt:n=>en(n,ht(n))},{k:"briPl",g:"bodies",label:"PLANET GLOW",min:0,max:800,sc:100,def:.4,fmt:n=>en(n,ht(n))},{k:"briMn",g:"bodies",label:"MOON GLOW",min:0,max:800,sc:100,def:5.08,fmt:n=>en(n,ht(n))},{k:"str",g:"cosmos",label:"STARFIELD",min:0,max:200,sc:100,def:.6,pin:1,fmt:n=>en(n,ht(n)),apply:kf},{k:"zod",g:"cosmos",label:"ZODIACAL LIGHT",min:0,max:300,sc:100,def:2,fmt:n=>en(n,ht(n))},{k:"blm",g:"light",label:"BLOOM",min:0,max:He*100,sc:100,def:.55,fmt:n=>en(n,ht(n))},{k:"ray",g:"light",label:"SUN RAYS",min:0,max:150,sc:100,def:.53,fmt:n=>en(n,ht(n))},{k:"glare",g:"light",label:"SUN HALO",min:0,max:300,sc:100,def:.5,fmt:n=>en(n,ht(n))},{k:"flr",g:"light",label:"LENS FLARE",min:0,max:200,sc:100,def:.55,fmt:n=>en(n,ht(n))},{k:"vei",g:"light",label:"SKY VEIL",min:0,max:120,sc:100,def:0,fmt:n=>en(n,ht(n)),apply:Nu},{k:"cur",g:"light",label:"FILM CURVE",min:0,max:100,sc:100,def:.38,fmt:n=>en(n,ht(n))},{k:"sVol",g:"sound",label:"MASTER",min:0,max:150,sc:100,def:.55,fmt:n=>en(n,Math.round(n*100)+"%"),apply:df},{k:"sScale",g:"sound",label:"SCALE",min:0,max:ri.length-1,sc:1,def:0,fmt:n=>ri[R(n|0,0,ri.length-1)].n},{k:"sDrone",g:"sound",label:"AMBIENT",min:0,max:200,sc:100,def:.35,fmt:n=>en(n,ht(n)),apply:df},{k:"sRip",g:"sound",label:"RIPPLE",min:0,max:150,sc:100,def:.5,fmt:n=>en(n,ht(n))}],es=["blm","ray","flr","glare","cur","zod","str","vei"],yl={cinematic:null,balanced:{blm:.3,ray:.25,flr:.2,glare:.25,zod:1},fast:{blm:0,ray:0,flr:0,glare:0,cur:0,zod:0,str:0,vei:0}};function ts(n,a){let l=yl[n];return l&&l[a]!==void 0?l[a]:Ri[a].def}function Sr(){for(let n in yl)if(es.every(a=>Math.abs(z[a]-ts(n,a))<.006))return n;return""}function wl(n,a){let l=new Set;es.forEach(c=>{z[c]=ts(n,c)}),es.forEach(c=>{let u=Ri[c].apply;if(!(!u||l.has(u))){l.add(u);try{u()}catch(m){console.error("vault-orrery: quality "+c,m)}}}),Ki(),ce(),a||re(N("q."+n))}let Ri={};Kt.forEach(n=>{Ri[n.k]=n});let ko=[["cosmos","grp.cosmos"],["bodies","grp.bodies"],["light","grp.light"],["sound","grp.sound"],["widgets","grp.widgets"]],No=Kt.filter(n=>n.pin).map(n=>n.k),Wr={mmHop:!1,snd:!1,coreNote:"",grid:!1,tab:"cosmos",deckAt:null,litV1:1,adv:!1,legFold:!1,keysFold:!1,pin:No,dock:[],card:null,cardShape:"9:16",legOff:[],legSort:"n"};Kt.forEach(n=>{Wr[n.k]=n.def});let ns={spl:.26,len:.3,grn:.14,aex:.5,sTune:0,sRoom:7.5,sEcho:.36,sEchoT:.62,grv:1.5,trl:1,tlt:0,det:1,frs:14};Object.assign(Wr,ns);let oi={};try{oi=JSON.parse(_.get("orrery2.set")||"{}")||{}}catch(n){}let z=Object.assign({},Wr,{pin:No.slice()},oi,ns);Kt.forEach(n=>{if(n.get)return;let a=+z[n.k];z[n.k]=Number.isFinite(a)?R(a,n.min/n.sc,n.max/n.sc):n.def}),z.maxNodes=Number.isFinite(+z.maxNodes)?R(+z.maxNodes,0,Q):Wr.maxNodes,!oi.litV1&&!(+oi.blm||+oi.cur||+oi.spl||+oi.len||+oi.grn)&&["blm","cur"].forEach(n=>{z[n]=Ri[n].def}),z.litV1=1,!oi.skyV2&&"str"in oi&&+oi.str==0&&(z.str=Ri.str.def),z.skyV2=1,[["lnk",.42],["str",1.2],["lnk",.2],["gap",2.81],["str",.4],["zod",1],["sDrone",0],["briSys",.59],["vei",.2],["bnd",.62]].forEach(([n,a])=>{n in oi&&Math.abs(+oi[n]-a)<.005&&(z[n]=Ri[n].def)}),typeof z.coreNote!="string"&&(z.coreNote=""),z.sBox=!!z.sBox,(!z.railAt||!Number.isFinite(+z.railAt.fx)||!Number.isFinite(+z.railAt.fy))&&(z.railAt=null),z.deckAt&&!(Number.isFinite(+z.deckAt.x)&&Number.isFinite(+z.deckAt.y)&&+z.deckAt.w>0)&&(z.deckAt=null),z.pin=Array.isArray(z.pin)?Kt.filter(n=>z.pin.indexOf(n.k)>=0).map(n=>n.k):No.slice(),z.dock=Array.isArray(z.dock)?z.dock.filter(n=>k.indexOf(n)>=0):[],z.dock.forEach(n=>{q.pin.add(n),q.open.add(n)}),x.on&&(S.on||es.forEach(n=>{z[n]=ts("balanced",n)}),z.qAuto=1,z.snd=!1),I();function I(){S.on&&(z.str=0,z.vei=0,z.grn=0,z.snd=!1)}function ce(){if(!x.on)try{_.set("orrery2.set",JSON.stringify(z))}catch(n){}}let ue=0;function re(n,a){let l=p("toast");l.textContent=n,l.classList.add("on"),ue=performance.now()+(a||1300)}let Ge=Math.PI*(3-Math.sqrt(5));function Dt(n){let a=0;for(let l=0;l<n.length;l++)n.charCodeAt(l)===47&&a++;return a}let be,Xe,H,Ne,Tt,Qe,Pt,Xn,hn,at,on,qr,se,et,Tn,ct,fu,xt,sn,Yn,ld,Ci,yn,cd,Di,is,Xr,wa,em=0,bl=!1,Un,dd,_l,ai,Jn,un,Yr,pu,Io,er=[],Fi,Ml,hd=!1,mu,tm,Oo,Pi,gi,tr,ba,jr,_a,pt,Bo,Ma,Sa,Ea,ud,fd,pd,md,Vi,gd,mn,nr,Sl,Uo,zo,Aa,vd,Ta,Go,Vo,vi,xd,Qn,wn,nm,im,El,rm,yd,om=0,gu,vu,Ho,rs,am,wd,y1=0,sm=0,Al,os,xu,Tl,yu,Ll,bd,ir,Rl,Er,_d,rr,si,Cl,as,La,zn,xi=[],Md=[],ss=null,Dl=null,or,qt=null,lm={pos:new E.Vector3(0,0,0)},Fl={r0:1010,dr:430,a0:1.2,da:.108},ls={gap:1,rg:1,step:34,cats:[]},ki=1,Wo=0,Hi=1;function w1(n){let a=60;for(let l=0;l<ls.cats.length;l++){let c=ls.cats[l],u=c.a+c.b*n;u>a&&(a=u)}return Math.max((a*2.3+40)*.92,150)}function b1(n){let a=z.gap;if(ki===a&&Wo===0)return;let l=Math.min(.05,n);Wo+=(a-ki)*42*l-Wo*8.6*l,ki+=Wo*l,Math.abs(a-ki)<5e-4&&Math.abs(Wo)<.003&&(ki=a,Wo=0),Hi=w1(ki)/(ls.rg||1),_u()}let _1=26e-5,M1=6e3,cm=4e4,wu=cm,bu=24e3,Pl=bu;function _u(){let n=Math.max(600,(Ci||1600)*Hi);bt.fog.density=_1*Math.min(1,M1/n,bu/Pl);let a=Math.max(cm,n*3+2e4,Pl*2);Math.abs(a-wu)>wu*.02&&(wu=a,ke.far=a,ke.updateProjectionMatrix())}function Ra(){if(Ne&&Ne.forEach(n=>{if(n.R===void 0)return;let a=n.tier===0?z.szSys:1;if(n.sR=n.R*a,n.gz0!==void 0&&Pi){let l=Pi.geometry.attributes.aSize;l&&n.si!==void 0&&(l.array[n.si]=n.gz0*a,l.needsUpdate=!0)}}),!(!H||!Tn||!et)){for(let n=0;n<H;n++){let a=xt[n]?xt[n].kind:"wiki";et[n]=Tn[n]*(a==="core"?z.szSun:a==="moon"?z.szMn:z.szPl)}for(let n=0;n<H;n++){let a=xt[n];if(a&&a.kind==="wiki"&&a.inner0){let l=a.inner0*z.szSys;a.r0=a.r00+(l-a.inner0),a.inner=l}}for(let n=0;n<H;n++){let a=xt[n];a&&a.kind==="moon"&&a.pr&&(a.r=a.r0=a.pr*z.szPl*(3.4+a.mk*1.15))}if(zo&&Uo)for(let n=0;n<H;n++){let a=xt[n].kind;zo[n]=et[n]*(a==="core"?16:a==="wiki"?9:7.5),Uo[n]=zo[n]}mt&&YM()}}let kl=9;function S1(n,a){if(!(n>.8))return 2;let l=1+Math.ceil(1.5*Math.sqrt(n));return l<2?2:l>a?a:l}let Ar=320,Tr=4,kt=new Float32Array(32*3),Sd=300,Ca=9,E1=.16,dm=[new E.Color(5495039),new E.Color(16751932)],cs=[{name:"ALL",mask:[1,1]},{name:"WIKI",mask:[1,0]},{name:"SOURCE",mask:[0,1]},{name:"BRIDGE",mask:[1,1],cross:1},{name:"OFF",mask:[0,0]}],ds=0,Te={on:!1,play:!1,u:0,rate:1,lo:0,hi:0,dated:0,playSec:42,grow:.022,flash:.05,stage:-1,marksFor:null},qo=[{u0:0,code:"VOID",k:"gen.p0"},{u0:.045,code:"IGNITION",k:"gen.p1"},{u0:.13,code:"CONDENSATION",k:"gen.p2"},{u0:.3,code:"ACCRETION",k:"gen.p3"},{u0:.6,code:"CAPTURE",k:"gen.p4"},{u0:.855,code:"NETWORK",k:"gen.p5"},{u0:.985,code:"PRESENT",k:"gen.p6"}],Mu=.1,hm=.93;function ar(n,a,l){return new E.Color().setHSL(n/360,a,l)}let um=152,A1=300;function T1(n){let a=[];if(n<=0)return a;let l=(u,m)=>m?l(m,u%m):u,c=Math.max(1,Math.round(n*.382));for(;c>1&&l(c,n)!==1;)c--;for(let u=0;u<n;u++){let m=u*c%n,h=n===1?.29:m/(n-1);a.push(ar(um+(A1-um)*h,.88-m%3*.09,.62+(m%2?.07:-.05)))}return a}function Su(n){let a=(L,A,D,O)=>{let j=(L-A)*(L<A?1/D:1/O);return Math.exp(-.5*j*j)},l=0,c=0,u=0;for(let L=360;L<=830;L+=5){let A=L*1e-9,D=374183e-21/(Math.pow(A,5)*(Math.exp(.014388/(A*n))-1));l+=D*(1.056*a(L,599.8,37.9,31)+.362*a(L,442,16,26.7)-.065*a(L,501.1,20.4,26.2)),c+=D*(.821*a(L,568.8,46.9,40.5)+.286*a(L,530.9,16.3,31.1)),u+=D*(1.217*a(L,437,11.8,36)+.681*a(L,459,26,13.8))}let m=Math.max(0,3.2406*l-1.5372*c-.4986*u),h=Math.max(0,-.9689*l+1.8758*c+.0415*u),y=Math.max(0,.0557*l-.204*c+1.057*u),w=Math.max(m,h,y)||1,T=L=>(L/=w)<=.0031308?12.92*L:1.055*Math.pow(L,1/2.4)-.055;return[T(m),T(h),T(y)]}function Da(n){let[a,l,c]=Su(n),u=m=>m<=.04045?m/12.92:Math.pow((m+.055)/1.055,2.4);return[u(a),u(l),u(c)]}let Ed=[15200,8200,6600,5772,4400,3550].map(Su);function fm(){if(H){if(mn&&mn.instanceColor){for(let n=0;n<H;n++)mn.setColorAt(n,pm.setRGB(ct[n*3],ct[n*3+1],ct[n*3+2]));mn.instanceColor.needsUpdate=!0}if(Ta&&Aa){for(let n=0;n<H*3;n++)Aa[n]=ct[n];Ta.geometry.attributes.aColor.needsUpdate=!0}zn&&zn.instanceColor&&(xi.forEach((n,a)=>zn.setColorAt(a,pm.setRGB(F(ct[n*3],1,.3),F(ct[n*3+1],1,.3),F(ct[n*3+2],1,.3)))),zn.instanceColor.needsUpdate=!0)}}function L1(n){let a=Math.floor((Date.now()-n)/864e5);return a<=0?N("ago.today"):a<7?N("ago.d",{n:a}):a<31?N("ago.w",{n:Math.floor(a/7)}):a<365?N("ago.mo",{n:Math.floor(a/30)}):N("ago.y",{n:Math.floor(a/365)})}let R1=3e4;function Eu(){let n=Date.now();if(em=n,!H||!wa)return;let a=z.frs||0;if(a<.5){wa.fill(0);return}let l=a*864e5;for(let c=0;c<H;c++){let u=Xr[c];if(!u){wa[c]=0;continue}let m=n-u;wa[c]=m<=0?1:m>=l?0:1-m/l}}function GA(){return bl}let pm=new E.Color;function mm(n,a){let l=R(n,0,1)*(Ed.length-1),c=Math.min(Ed.length-2,Math.floor(l)),u=l-c,m=Ed[c],h=Ed[c+1];return(a||new E.Color).setRGB(F(m[0],h[0],u),F(m[1],h[1],u),F(m[2],h[2],u))}function C1(){let n=Math.random();return n<.62?n/.62*.52:.52+Math.pow((n-.62)/.38,1.6)*.48}let gm={2022:ar(18,.85,.52),2023:ar(30,.88,.55),2024:ar(41,.92,.57),2025:ar(50,.9,.6),2026:ar(58,.85,.64),0:ar(258,.45,.58)},Au=ar(45,1,.72),Fa=new Set,Nl=-1;function D1(n){if(!Fa.size||z.grv<.02)return;let a=Math.min(n,1/40);Fa.forEach(l=>{if(l===Nl)return;let c=(6+pu[l]*3)*z.grv,u=.7*Math.sqrt(c),m=!0;for(let h=0;h<3;h++){let y=l*3+h;Yr[y]+=(-c*un[y]-u*Yr[y])*a,un[y]+=Yr[y]*a,(Math.abs(un[y])>.06||Math.abs(Yr[y])>.06)&&(m=!1)}m&&(un[l*3]=un[l*3+1]=un[l*3+2]=0,Yr[l*3]=Yr[l*3+1]=Yr[l*3+2]=0,Fa.delete(l))})}let F1=/(^|\/)(index|readme|home|moc|인덱스|목차)\.md$/i;function Tu(n){let a=n.length;if(!a)return-1;if(z.coreNote){let m=n.findIndex(h=>h.p===z.coreNote);if(m>=0)return m}let l=m=>(m.inb|0)*40+(m.w|0)-Dt(m.p)*500,c=-1;for(let m=0;m<a;m++)F1.test(n[m].p)&&(c<0||l(n[m])>l(n[c]))&&(c=m);if(c>=0)return c;let u=0;for(let m=1;m<a;m++)(n[m].inb|0)>(n[u].inb|0)&&(u=m);return u}function vm(n){U=n,be=n.nodes,Xe=n.edges,H=be.length,cd=new Array(H);for(let P=0;P<H;P++){let J=be[P];cd[P]=(J.n+" "+J.p+" "+(J.t||[]).join(" ")+" "+(J.pr||[]).map(fe=>fe[0]+" "+fe[1]).join(" ")).toLowerCase()}Ne=n.cats.filter(P=>P.dom!=="root"),Tt={},Ne.forEach((P,J)=>{Tt[P.key]=J});let a=T1(Ne.reduce((P,J)=>P+(J.dom==="wiki"?1:0),0)),l=0,c=new Set(Array.isArray(z.legOff)?z.legOff:[]);Ne.forEach(P=>{if(P.dom==="wiki")P.color=a[l],P.tier=0,l++;else{let J=parseInt(P.key.split(":")[1],10)||0;P.color=gm[J]||gm[0],P.tier=1,P.year=J}P.on=!c.has(P.key)}),Qe=Ne.filter(P=>P.tier===0),Pt=Ne.filter(P=>P.tier===1).sort((P,J)=>(P.year||9999)-(J.year||9999)),Xn=new Array(H).fill(-1),hn=Array.from({length:H},()=>[]),Xe.forEach(([P,J,fe])=>{fe===1&&Xn[P]<0&&(Xn[P]=J,hn[J].push(P))}),yn=Array.from({length:H},()=>new Set),Xe.forEach(([P,J])=>{P!==J&&(yn[P].add(J),yn[J].add(P))}),at=Tu(be);let u={};for(let P=0;P<H;P++)P===at||be[P].k==="raw"||(u[be[P].c]=(u[be[P].c]||0)+1);let m=34;Qe.forEach(P=>{P.R=5.5+Math.sqrt(P.n)*1.7,P.planets=u[P.key]||0,P.orbRings=Math.max(1,Math.ceil(P.planets/6)),P.reach=P.R*3.2+P.orbRings*m*z.gap+16,P.reachA=P.R*3.2+16,P.reachB=P.orbRings*m});let y=(Qe.length?Math.max.apply(null,Qe.map(P=>P.reach)):60)*2.3+40,w=Math.max(y*.92,150);ls={gap:z.gap,rg:w,step:m,cats:Qe.map(P=>({a:P.R*3.2+16,b:P.orbRings*m}))},ki=z.gap,Wo=0,Hi=1;let T=0,L=0,A=w;for(;T<Qe.length;){let P=w*(L+1),J=Math.max(1,Math.floor(C*P/y)),fe=Math.min(J,Qe.length-T);for(let _e=0;_e<fe;_e++){let Ce=Qe[T+_e],ie=_e/fe*C+L*.7+.3,Re=Math.sin(ie*2+L*1.3)*Math.min(30,P*.022);Ce.pos=new E.Vector3(Math.cos(ie)*P,Re,Math.sin(ie)*P),Ce.ringNo=L,Ce.ringR=P}T+=fe,A=P,L++}er=[];for(let P=0;P<L;P++)er.push(w*(P+1));let D=[];for(let P=0;P<H;P++)be[P].k==="raw"&&Xn[P]<0&&D.push(P);let O=D.filter(P=>be[P].y).sort((P,J)=>(be[P].d||"").localeCompare(be[J].d||"")),j=D.filter(P=>!be[P].y),W=A+w*.85;Fl={r0:W,dr:W*.4,a0:1.2,da:C*3.5/Math.max(24,O.length)},Ci=W+w*.9,on={},qr=O,function(){let J=Math.max(1,O.length),fe=Math.max(3,w*.03);O.forEach((_e,Ce)=>{let ie=Ce/J;on[_e]={kind:"spiral",anchor:lm,r:Fl.r0-ie*Fl.dr+(Ce*17%11-5)*fe,ph:Fl.a0+Ce*Fl.da,sp:55e-6,inc:.04+(Ce*13%9-4)*.009,y:(Ce*29%17-8)*fe*.55}}),j.forEach((_e,Ce)=>{let ie=(Ce+.5)/Math.max(1,j.length);on[_e]={kind:"shell",anchor:lm,r:Ci+(Ce*23%13-6)*fe*2,ph:Ce*Ge,sp:24e-6,inc:Math.acos(1-2*ie)*.58,y:0}}),Pt.forEach(_e=>{let Ce=(_e.year?O:j).filter(we=>be[we].c===_e.key),ie=Ce.length?on[Ce[Math.floor(Ce.length/2)]]:null,Re=ie?ie.r:Ci,ye=ie?ie.ph:0;_e.pos=new E.Vector3(Math.cos(ye)*Re,(ie?ie.y:0)+34,Math.sin(ye)*Re),_e.R=3.4+Math.sqrt(_e.n)*.5})}();let B=w||400;Ne.forEach(P=>{let J=P.pos||new E.Vector3;P.oR=Math.hypot(J.x,J.z),P.oA0=Math.atan2(J.z,J.x),P.oY=J.y,P.oSp=P.tier===1?P.year?55e-6:24e-6:48e-6*Math.pow(B/Math.max(1,P.oR),1.5)}),se=new Float32Array(H*3),et=new Float32Array(H),Fi=new Float64Array(H),Ml=new Float32Array(H),hd=!1,ct=new Float32Array(H*3),xt=new Array(H),sn=new Array(H),Yn=new Float32Array(H).fill(1);let ee={};for(let P=0;P<H;P++){let J=be[P],fe=Ne[Tt[J.c]]||Qe[0]||Ne[0]||{color:Au,R:6,on:!0,reach:60,orbRings:1};sn[P]=fe;let _e=fe.color,Ce,ie;if(P===at)Ce=34+Math.min(16,Math.log(1+J.inb)*4.5),ie={kind:"core",anchor:null,r:0,y:0,sp:0,ph:0,inc:0},Au.toArray(ct,P*3);else if(J.k!=="raw"){let Re=(ee[fe.key]=(ee[fe.key]||0)+1)-1,ye=Math.floor(Re/6),we=Re%6,Ee=(fe.R||6)*3.2,Pe=((fe.reach||Ee+40)-Ee)/Math.max(1,fe.orbRings||1);Ce=2.6+Math.log(1+J.inb)*1.55+Math.log(1+J.w/120)*.7;let We=Ee+.5*Pe,Ze=Ee+(ye+.5)*Pe,le=fs(fe.key+"#ecc"+ye),Me=Ee+(ye+.5)*Pe+we%2*Pe*.16;ie={kind:"wiki",anchor:fe,r:Me,ph:we/6*C+ye*.62,sp:22e-5*Math.pow(We/Ze,1.5),ecc:Math.min(.03+(le&1023)/1024*.13,.38*Pe/Math.max(1,Me)),aop:(le>>>10&1023)/1024*C,inc:Math.max(.012,.11-ye*.016),y:(we%3-1)*4,inner:Ee,step0:Pe,gapA:Pe-m*z.gap,inner0:Ee,r00:Ee+(ye+.5)*Pe+we%2*Pe*.16},_e.toArray(ct,P*3)}else if(Xn[P]>=0){let Re=Xn[P],ye=hn[Re],we=ye.indexOf(P);Ce=1.05+Math.log(1+J.w/90)*.42;let Ee=2.6+Math.log(1+be[Re].inb)*1.55+Math.log(1+be[Re].w/120)*.7,Pe=fs(J.p+"#ecc"),We=Ee*3.4+we%4*Ee*1.15;ie={kind:"moon",anchorNode:Re,ecc:Math.min(.02+(Pe&1023)/1024*.12,.38*Ee*1.15/Math.max(1,We)),aop:(Pe>>>10&1023)/1024*C,pr:Ee,mk:we%4,r:Ee*3.4+we%4*Ee*1.15,ph:we/Math.max(3,ye.length)*C,sp:.0016*Math.pow(3.4/(3.4+we%4*1.15),1.5),inc:-(((fs(be[Re].p+"#r")&255)/255-.5)*.62)+((Pe>>>20&63)/64-.5)*.055,y:0},_e.clone().lerp(new E.Color(16773328),.18).toArray(ct,P*3)}else Ce=1.5+Math.log(1+J.w/90)*.5,ie=on[P],_e.toArray(ct,P*3);et[P]=Ce,ie.r0=ie.r,Fi[P]=ie.ph||0,xt[P]=ie}{let P=new Map;for(let fe=0;fe<H;fe++){let _e=xt[fe];if(!_e||_e.kind==="core")continue;let Ce=_e.kind==="moon"?"m"+_e.anchorNode:_e.kind==="wiki"?"w"+(_e.anchor&&_e.anchor.key):"a",ie=P.get(Ce)||0;P.set(Ce,ie+1),_e.sK=ie}let J=new Map;P.forEach((fe,_e)=>J.set(_e,fe));for(let fe=0;fe<H;fe++){let _e=xt[fe];if(!_e||_e.kind==="core")continue;let Ce=_e.kind==="moon"?"m"+_e.anchorNode:_e.kind==="wiki"?"w"+(_e.anchor&&_e.anchor.key):"a";_e.sN=J.get(Ce)||1,bS(_e,_e.sK)}}Tn=et.slice(),un=new Float32Array(H*3),Yr=new Float32Array(H*3),pu=new Float32Array(H);for(let P=0;P<H;P++){let J=xt[P];pu[P]=J.kind==="core"?26:J.kind==="moon"?2.4+et[J.anchorNode]*1.9:J.kind==="wiki"?2+(sn[P].R||6)*.9:1}Di=new Float64Array(H),is=new Uint8Array(H);let ae=P=>{let J=/(\d{4})-(\d{2})-(\d{2})/.exec(P||"");return J?Date.UTC(+J[1],+J[2]-1,+J[3]):0};for(let P=0;P<H;P++)Di[P]=ae(be[P].d);for(let P=0;P<H;P++){if(Di[P])continue;let J=0,fe=_e=>{let Ce=Di[_e];Ce&&(!J||Ce<J)&&(J=Ce)};(hn[P]||[]).forEach(fe),!J&&yn[P]&&yn[P].forEach(fe),Di[P]=J}Te.lo=1/0,Te.hi=-1/0;for(let P=0;P<H;P++)Di[P]&&(Di[P]<Te.lo&&(Te.lo=Di[P]),Di[P]>Te.hi&&(Te.hi=Di[P]));isFinite(Te.lo)||(Te.lo=0,Te.hi=0),Te.dated=0;for(let P=0;P<H;P++)Di[P]&&Te.dated++;Xr=new Float64Array(H),wa=new Float32Array(H),bl=!1;for(let P=0;P<H;P++)Xr[P]=+be[P].mt||0,Xr[P]&&(bl=!0);Eu(),fu=ct.slice(),Te.u=0,Te.play=!1,Te.stage=-1,Te.marksFor=null,Un=new Float32Array(H),ai=new Float32Array(H).fill(1),Jn=new Float32Array(H);{let P=Math.max(1,Te.hi-Te.lo),J=new Float64Array(H);for(let ie=0;ie<H;ie++)J[ie]=Di[ie]||Te.lo+(H>1?ie/(H-1):0)*P;_l=[];for(let ie=0;ie<H;ie++)ie!==at&&_l.push(ie);_l.sort((ie,Re)=>J[ie]-J[Re]||ie-Re);let fe=_l.length,_e=hm-Mu;_l.forEach((ie,Re)=>{let ye=fe>1?Re/(fe-1):0,we=(J[ie]-Te.lo)/P;Un[ie]=Mu+_e*(ye*.66+we*.34)}),at>=0&&at<H&&(Un[at]=.052),Ne.forEach(ie=>{ie.genT=1});for(let ie=0;ie<H;ie++){if(ie===at)continue;let Re=sn[ie];Re&&Un[ie]<Re.genT&&(Re.genT=Un[ie])}Ne.forEach(ie=>{ie.genT=ie.genT>=1?Mu:Math.max(.078,ie.genT-.014)});for(let ie=0;ie<H;ie++){if(ie===at)continue;xt[ie].kind==="wiki"&&sn[ie]&&(Un[ie]=Math.max(Un[ie],sn[ie].genT+.006))}for(let ie=0;ie<H;ie++){let Re=xt[ie];Re.kind==="moon"&&(Un[ie]=Math.max(Un[ie],Un[Re.anchorNode]+.009))}for(let ie=0;ie<H;ie++)Un[ie]=Math.min(Un[ie],hm);let Ce=Xe.length;dd=new Float32Array(Math.max(1,Ce));for(let ie=0;ie<Ce;ie++){let Re=Xe[ie][0],ye=Xe[ie][1],we=Math.max(Un[Re]||0,Un[ye]||0);dd[ie]=Math.min(.995,we+(.965-we)*.34+ie%11*.0016)}}Fa.clear(),Nl=-1}function xm(n){let a=yn[n]?yn[n].size:0,l=hn[n]?hn[n].length:0,c=0;return yn[n]&&yn[n].forEach(u=>{c+=hn[u].length}),{links:a,moons:l,far:c}}let gn=p("gl"),Lt=new E.WebGLRenderer({canvas:gn,antialias:!0,alpha:S.on,powerPreference:"high-performance"});Lt.setPixelRatio(x.on&&!S.on?1:Math.min(devicePixelRatio,2)),Lt.setClearColor(S.on?0:132106,S.on?0:1),Lt.outputEncoding=E.sRGBEncoding,Lt.info.autoReset=!1;let ve={ok:!1,rt:null,a:null,a2:null,a3:null,b:null,c:null,bright:null,blur:null,comp:null,ray:null,quad:null,cam:null,scene:null,w:0,h:0},P1=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,k1=`
uniform sampler2D tSrc; uniform float uThresh; uniform float uKnee;
varying vec2 vUv;
void main(){
  vec3 c = min(texture2D(tSrc, vUv).rgb, vec3(3.0));
  float l = max(c.r, max(c.g, c.b));
  float k = smoothstep(uThresh, uThresh + uKnee, l);
  /* ---- only the part that is over, not the whole pixel ----
     The mask alone was the bug that kept this switched off by default, and
     it took turning it on over a real vault to see it. "c * k" passes the
     *entire* pixel once it crosses, so a mid-grey region that gets over the
     line contributes all of itself \u2014 and the sky is full of exactly that:
     the galaxy's band, a nebula complex, the dust disk, four thousand
     starfield points. None of them is bright, all of them are over, and
     three chained blurs spread their sum across the whole frame. What came
     out was empty space lifted to grey \u2014 the one thing this picture cannot
     have, and worse the further the effect was turned up.

     What a lens actually spills is the light in excess of what the sensor
     could hold, so subtract the threshold rather than gate on it. A pixel
     just over the line now contributes almost nothing and a star's core
     still contributes most of itself, which is the difference between
     veiling glare and a grey wash. The knee stays on top of it, doing the
     job it was always for: no visible edge where the two regimes meet. */
  float over = max(l - uThresh, 0.0);
  gl_FragColor = vec4(c * (k * over / max(l, 1e-4)), 1.0);
}`,N1=`
uniform sampler2D tSrc; uniform vec2 uDir;
varying vec2 vUv;
void main(){
  vec3 s = texture2D(tSrc, vUv).rgb * 0.2270270270;
  s += texture2D(tSrc, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
  s += texture2D(tSrc, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
  s += texture2D(tSrc, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
  s += texture2D(tSrc, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
  gl_FragColor = vec4(s, 1.0);
}`,I1=`
uniform sampler2D tSrc; uniform vec2 uSun; uniform float uDecay, uWeight;
varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  /* not named "step": that is a built-in, and a variable shadowing one is
     legal GLSL that some drivers still refuse to compile */
  vec2 dlt = (uv - uSun) * 0.0355;
  float ill = 1.0;
  vec3 s = vec3(0.0);
  for (int i = 0; i < 24; i++) {
    uv -= dlt;
    s += texture2D(tSrc, clamp(uv, 0.0, 1.0)).rgb * ill;
    ill *= uDecay;
  }
  /* the far side of the frame is not lit by a source at the near side */
  float fall = clamp(1.0 - length(vUv - uSun) * 0.62, 0.0, 1.0);
  gl_FragColor = vec4(s * uWeight * fall * fall, 1.0);
}`,O1=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
/* uAlpha: the floating orrery's frame carries coverage in its alpha, and an
   edge filter that smooths the colour along a silhouette and leaves the
   coverage stepped would put a jagged dark rim round every planet over the
   page. So the four taps are read whole and blended whole; off the float
   the alpha is written back as one, as it always was. Same reads, same
   arithmetic on the colour. */
uniform float uAlpha;
void main(){
  vec2 px = 1.0 / uRes;
  vec4 m4 = texture2D(tSrc, vUv);
  vec3 rgbM = m4.rgb;
  float lM  = luma(rgbM);
  float lNW = luma(texture2D(tSrc, vUv + vec2(-1.0, -1.0) * px).rgb);
  float lNE = luma(texture2D(tSrc, vUv + vec2( 1.0, -1.0) * px).rgb);
  float lSW = luma(texture2D(tSrc, vUv + vec2(-1.0,  1.0) * px).rgb);
  float lSE = luma(texture2D(tSrc, vUv + vec2( 1.0,  1.0) * px).rgb);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  float keepA = uAlpha > 0.5 ? 0.0 : 1.0;
  if (lMax - lMin < max(0.0312, lMax * 0.125)) { gl_FragColor = vec4(rgbM, max(m4.a, keepA)); return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcp, -8.0, 8.0) * px;
  vec4 rgbA = 0.5 * (texture2D(tSrc, vUv + dir * (1.0 / 3.0 - 0.5))
                   + texture2D(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)));
  vec4 rgbB = rgbA * 0.5 + 0.25 * (texture2D(tSrc, vUv + dir * -0.5)
                                 + texture2D(tSrc, vUv + dir *  0.5));
  float lB = luma(rgbB.rgb);
  vec4 o = (lB < lMin || lB > lMax) ? rgbA : rgbB;
  gl_FragColor = vec4(o.rgb, max(o.a, keepA));
}`,B1=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
vec3 chroma(vec2 uv, vec2 dir, float amt) {
  return vec3(texture2D(tSrc, uv + dir * amt).r,
              texture2D(tSrc, uv).g,
              texture2D(tSrc, uv - dir * amt).b);
}
void main(){
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 uv = 1.0 - vUv;
  vec2 toC = (0.5 - uv);
  vec2 dir = normalize(toC * asp + 1e-5);
  vec3 acc = vec3(0.0);
  vec2 g = uv;
  const float spacing = 0.30;
  /* Every ghost lies on the line through the middle of the frame, so a
     source *at* the middle has all four of them stacked on top of itself \u2014
     and what they sample is the widest bloom stage, which a bright disc has
     saturated into the shape of the blur's own square kernel. The sun framed
     dead centre, which is how the vault opens, wore a rounded white square.
     A real lens's ghosts of an on-axis source are lost in the source anyway,
     so they fade out over the middle of the frame and are untouched past
     it. */
  float centre = smoothstep(0.04, 0.30, length(toC * asp));
  vec3 tints[4];
  tints[0] = vec3(0.55, 0.85, 1.00);
  tints[1] = vec3(0.70, 1.00, 0.75);
  tints[2] = vec3(1.00, 0.75, 0.55);
  tints[3] = vec3(0.80, 0.65, 1.00);
  for (int i = 0; i < 4; i++) {
    g = uv + toC * spacing * float(i);
    float w = pow(max(0.0, 1.0 - length((0.5 - g) * asp) / 0.75), 5.0);
    acc += chroma(g, dir, 0.004 + 0.003 * float(i)) * w * centre * tints[i] * (0.9 - 0.15 * float(i));
  }
  /* the halo: the source seen at a fixed angle off the axis, brightest
     where the ring crosses the frame's own middle distance */
  vec2 hv = dir * 0.36 / asp;
  vec2 hp = uv + hv;
  float hw = pow(max(0.0, 1.0 - abs(length((0.5 - hp) * asp) - 0.36) / 0.09), 3.0);
  acc += chroma(hp, dir, 0.010) * hw * vec3(0.75, 0.85, 1.0) * 0.9;
  gl_FragColor = vec4(acc, 1.0);
}`,U1=`
uniform sampler2D tSrc; uniform vec2 uDir; uniform vec3 uTint;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  float wsum = 0.0;
  for (int i = -8; i <= 8; i++) {
    float w = 1.0 - abs(float(i)) / 9.0;
    s += texture2D(tSrc, vUv + uDir * float(i)).rgb * w;
    wsum += w;
  }
  gl_FragColor = vec4(s / wsum * uTint, 1.0);
}`,z1=`
uniform sampler2D tScene; uniform sampler2D tRay;
uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3;
uniform sampler2D tFlare; uniform sampler2D tAnam; uniform sampler2D tNoise;
uniform float uAmt, uRay, uFlare;
uniform float uCurve, uSplit, uLens, uGrain, uTime, uExpo, uAlpha;
uniform vec2 uRes;
varying vec2 vUv;
void main(){
  vec2 d = vUv - 0.5;
  /* ---- the lens, and why half of it is up here ----
     A real lens cannot bring three wavelengths to the same ring of glass, so
     the corners of every photograph have colour separating in them and the
     centre does not. The separation is cubic in radius rather than linear:
     it is nothing at all across the middle half of the frame and then
     arrives quickly, which is what keeps it reading as glass rather than as
     a broken decoder.

     It samples the *scene*, before the bloom is added, because that is where
     a lens sits \u2014 light goes through the glass and then into the sensor, and
     the glow is something the sensor does. Doing it at the end would put the
     fringe on the bloom's own edges, which are already soft and have no
     edges to fringe. The other half of the lens \u2014 the vignette \u2014 is at the
     bottom for the same reason in reverse: falloff is the aperture cutting
     light, so it takes everything with it. */
  vec3 c;
  if (uLens > 0.001) {
    vec2 off = d * dot(d, d) * uLens * 0.0035;
    c = vec3(texture2D(tScene, vUv + off).r,
             texture2D(tScene, vUv).g,
             texture2D(tScene, vUv - off).b);
  } else c = texture2D(tScene, vUv).rgb;
  /* ---- three widths, added ----
     The chain used to keep only its last and widest stage, and a chain of
     gaussians is a gaussian: a soft round mound with nothing outside it.
     That is not what a lens does. Veiling glare is a power law \u2014 the same
     one the star's own glare sprite is drawn from, because it is the same
     physics \u2014 and a power law has a bright centre *and* a tail that carries
     a long way, which is exactly what a single gaussian of any width cannot
     have at once. Widen it and the core goes soft; tighten it and the light
     stops at the object.

     A sum of gaussians of increasing width is the standard way to build one,
     and the chain was already computing them: it just threw the first two
     away. Keeping all three costs two render targets and nothing in passes.
     The weights sum to one, so the total light added is what it always was
     and only its distribution has moved \u2014 a hot centre, a soft middle, and a
     spill that reaches across the frame. */
  /* The widest stage separates by colour toward the corners: the spill
     that travelled furthest through the glass is the spill the glass has
     dispersed most, red outside and blue inside, which is what the rim of
     a real glare looks like. The tight stages stay put. */
  vec2 rd = d * 0.018 * uFlare;
  vec3 b3 = vec3(texture2D(tB3, vUv + rd).r, texture2D(tB3, vUv).g, texture2D(tB3, vUv - rd).b);
  vec3 spill = texture2D(tB1, vUv).rgb * 0.34
             + texture2D(tB2, vUv).rgb * 0.30
             + b3 * 0.36;
  /* the front element is not clean. Two octaves of the sky's own noise,
     multiplied, so the smudges are sparse and sharp-edged, and they catch
     the spill and nothing else: a dark frame stays dark. */
  float dirt = texture2D(tNoise, vUv * vec2(2.6, 1.5) + 0.13).r
             * texture2D(tNoise, vUv * vec2(0.9, 0.6) + 0.71).g;
  dirt = smoothstep(0.30, 0.62, dirt);
  c += spill * uAmt * (1.0 + dirt * uFlare * 2.6);
  c += texture2D(tRay,   vUv).rgb * uRay;
  c += (texture2D(tFlare, vUv).rgb + texture2D(tAnam, vUv).rgb) * uFlare;
  /* ---- the exposure ----
     Everything that reached the sensor, scaled by how long the shutter was
     open. Before the curve, because the curve is the sensor's shoulder and
     the shoulder is what a longer exposure runs into; after the glow and
     the shafts, because they are light too and a camera cannot open up on
     the scene without opening up on the glare. One for a frame with a
     source in it \u2014 see exposureStep. */
  c *= uExpo;
  /* ---- the curve ----
     Everything above is additive, and additive light in an eight-bit buffer
     ends at 1.0 whether it arrived there gently or at four times over. That
     hard stop is the single thing that made this read as rendered: a star
     core, a dense knot of links and the sun's own disc all clip to the same
     flat white, and a flat white patch is paint, not light. A sensor has a
     shoulder instead \u2014 the brighter it gets the less each further photon
     moves it, so highlights keep their shape all the way up.

     Below the knee nothing happens at all. That is the point of doing it
     this way rather than with one of the filmic curves that lift the blacks
     as well: the dark here is not a lack of exposure, it is empty space, and
     a curve that greys it out is describing a room with the lights off.
     The shoulder is exponential, which is the one shape that meets the
     straight part with the same slope \u2014 so there is no visible seam at the
     knee for something drifting across it to pop through.

     It cannot reach 1.0, only approach it, so the clip is gone rather than
     moved: no amount of light coming in produces a flat patch going out. */
  if (uCurve > 0.001) {
    /* ---- the film ----
       The shoulder used to be an exponential above a knee, which kept the
       dark untouched and folded the top. It is the ACES fitted curve now
       (Narkowicz 2015), the response the film industry standardised on
       because it is the closest short formula to how a print reacts:
       a toe that keeps black black, a straight middle, and a shoulder that
       takes four times over-exposure to a highlight with shape. It is
       applied to the half-float signal, which is what it was made for, and
       the knob is still how far toward it the picture goes. */
    const float A = 2.51, B = 0.03, C = 2.43, D = 0.59, E = 0.14;
    vec3 x = c * 0.92;
    vec3 film = clamp((x * (A * x + B)) / (x * (C * x + D) + E), 0.0, 1.0);
    c = mix(c, film, uCurve);
    vec3 k = vec3(0.72);
    vec3 over = max(c - k, 0.0);
    /* min(c, k) and not k. Below the knee "over" is zero, so the shoulder
       term is zero and the whole expression is whatever the straight part
       says \u2014 which has to be the pixel itself, and was the knee. Every value
       under 0.72 came out *at* 0.72 and was then mixed back toward itself by
       uCurve, so empty space at rgb(3,5,12) left this at rgb(72,73,77): the
       curve that was written to leave the blacks alone was lifting them, and
       the further it was turned up the greyer the sky got.

       It never showed because the knob shipped at zero. Turning the grade on
       by default is what found it, which is the argument for shipping the
       look you mean people to see rather than the one that cannot be wrong.

       Both halves have slope one where they meet \u2014 d/dc of min(c,k) is 1
       below and 0 above, and the shoulder's is 0 below and 1 at the knee \u2014
       so the join is still seamless, which is the property the exponential
       was chosen for. */
    vec3 rolled = min(c, k) + (1.0 - k) * (1.0 - exp(-over / (1.0 - k)));
    c = mix(c, rolled, uCurve);
  }
  /* ---- the ceiling ----
     The scene buffer is half float now, so light arrives here above 1.0,
     and the curve at less than full strength leaves some of that through.
     A second shoulder, high and always on: nothing under 0.86 is touched,
     and nothing coming in produces a flat patch going out \u2014 a core at four
     lands under a core at two, which is the point of having the bits. The
     same exponential as the curve, so the join has slope one. */
  {
    vec3 k2 = vec3(0.86);
    vec3 ov = max(c - k2, 0.0);
    c = min(c, k2) + (1.0 - k2) * (1.0 - exp(-ov / (1.0 - k2)));
  }
  /* ---- the split ----
     Shadows cold, highlights warm. Every emulsion ever made does this and
     every colourist since has kept doing it, because the eye reads warm-near
     and cool-far without being told \u2014 it is the same inference it makes
     about a fire in a blue dusk, and it separates two things at the same
     distance on the screen into two distances in the head.

     A multiply rather than a mix toward a colour, so it cannot add light to
     something that has none. Empty space has luminance zero, gets a tint of
     one times zero, and stays exactly as black as it was. */
  if (uSplit > 0.001) {
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 tint = mix(vec3(0.90, 0.97, 1.10), vec3(1.09, 1.01, 0.90),
                    smoothstep(0.05, 0.62, lum));
    c *= mix(vec3(1.0), tint, uSplit);
  }
  /* ---- the lens, part two: the falloff ----
     Quadratic and quartic together rather than either alone. The quadratic
     term is the gentle darkening across the whole frame that nobody notices
     and everybody feels; the quartic only arrives in the corners, which is
     where a real aperture actually runs out of glass. One term on its own is
     either a barely-there wash or a black ring. */
  if (uLens > 0.001) {
    float r2 = dot(d, d);
    c *= 1.0 - uLens * (r2 * 0.34 + r2 * r2 * 0.55);
  }
  /* ---- the grain ----
     A floor of noise, and it is here to stop banding rather than to be seen.
     A dark gradient across eight bits is a staircase of flat steps, and the
     steps are exactly what the eye is best at finding; a little noise makes
     the boundary between two levels a dithered edge instead of a line, and
     the picture reads as having more levels than it has.

     Strongest in the shadows and gone by the highlights \u2014 which is both
     where the banding is and, as it happens, where film's own grain shows.
     Signed and centred on zero, so it dithers rather than fogs: the average
     of the noise is nothing added, which keeps empty space empty.

     Scaled by the pixel grid rather than by the uv, so the grain is the same
     size on a small window and a large one instead of being stretched into
     blotches, and moved by the clock so it is film rather than a dirty
     sensor \u2014 a static pattern reads as something wrong with the screen. */
  if (uGrain > 0.001) {
    float n = fract(sin(dot(vUv * uRes + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c += (n - 0.5) * uGrain * 0.048 * (1.0 - smoothstep(0.0, 0.60, lum));
  }
  /* ---- floating: how much of this pixel is cosmos ----
     Everything above is light over black, so on a transparent canvas the
     colour is already premultiplied and only the coverage is missing. Two
     answers, and the larger wins. A solid body says so itself: the scene
     pass leaves alpha at one where a planet or the sun's disc was drawn and
     at zero everywhere else (see floatAlphaStep), so a planet's night side
     hides the page behind it the way a real one would. Light says so by
     how bright it is: a glow at a quarter is a quarter of the way to
     covering what is under it, which composited reads exactly as light
     laid over the page, and the bloom's spill, the shafts and the ghosts
     are that kind of thing. Off the float this is the one it always was. */
  if (uAlpha > 0.5) {
    c = clamp(c, 0.0, 1.0);
    float a = max(texture2D(tScene, vUv).a, max(c.r, max(c.g, c.b)));
    gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
  } else gl_FragColor = vec4(c, 1.0);
}`,G1=`
uniform sampler2D tSrc; uniform vec2 uCell;
varying vec2 vUv;
void main(){
  vec2 o = floor(vUv / uCell) * uCell;
  float s = 0.0, m = 0.0;
  for (int y = 0; y < 8; y++)
    for (int x = 0; x < 8; x++) {
      vec2 uv = o + uCell * (vec2(float(x), float(y)) + 0.5) / 8.0;
      vec3 c = texture2D(tSrc, uv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      s += l; m = max(m, l);
    }
  gl_FragColor = vec4(m, s / 64.0, 0.0, 1.0);
}`,Ni={gain:1,target:1,buf:new Uint8Array(16*16*4),at:0,lastT:0};function V1(n){let a=z.aex;if(a<=.02||!ve.probe){Ni.gain=Ni.target=1;return}let l=Math.min(.1,(n-(Ni.lastT||n))*.001);if(Ni.lastT=n,!(Ni.at++&3)){ve.probe.uniforms.tSrc.value=ve.rt.texture,Kr(ve.probe,ve.pr),Lt.readRenderTargetPixels(ve.pr,0,0,16,16,Ni.buf);let c=0;for(let m=0;m<256;m++)Ni.buf[m*4]>c&&(c=Ni.buf[m*4]);let u=c/255;Ni.target=R(.62/Math.max(u,.01),1,1+2.4*a)}Ni.gain=F(Ni.gain,Ni.target,1-Math.exp(-l/.9))}function H1(){if(ve.scene)return;let n=a=>new E.ShaderMaterial({vertexShader:P1,fragmentShader:a,depthTest:!1,depthWrite:!1,uniforms:{}});ve.bright=n(k1),ve.bright.uniforms={tSrc:{value:null},uThresh:{value:.48},uKnee:{value:.4}},ve.blur=n(N1),ve.blur.uniforms={tSrc:{value:null},uDir:{value:new E.Vector2}},ve.ray=n(I1),ve.ray.uniforms={tSrc:{value:null},uSun:{value:new E.Vector2(.5,.5)},uDecay:{value:.945},uWeight:{value:.052}},ve.comp=n(z1),ve.comp.uniforms={tScene:{value:null},tRay:{value:null},tB1:{value:null},tB2:{value:null},tB3:{value:null},tFlare:{value:null},tAnam:{value:null},tNoise:{value:null},uAmt:{value:.6},uRay:{value:0},uFlare:{value:0},uCurve:{value:0},uSplit:{value:0},uLens:{value:0},uGrain:{value:0},uTime:{value:0},uExpo:{value:1},uAlpha:{value:S.on?1:0},uRes:{value:new E.Vector2(1,1)}},ve.flare=n(B1),ve.flare.uniforms={tSrc:{value:null},uRes:{value:new E.Vector2(1,1)}},ve.anam=n(U1),ve.anam.uniforms={tSrc:{value:null},uDir:{value:new E.Vector2},uTint:{value:new E.Vector3(.45,.68,1).multiplyScalar(.5)}},ve.fxaa=n(O1),ve.fxaa.uniforms={tSrc:{value:null},uRes:{value:new E.Vector2(1,1)},uAlpha:{value:S.on?1:0}},ve.probe=n(G1),ve.probe.uniforms={tSrc:{value:null},uCell:{value:new E.Vector2(1/16,1/16)}},ve.pr=new E.WebGLRenderTarget(16,16,{minFilter:E.NearestFilter,magFilter:E.NearestFilter,format:E.RGBAFormat,depthBuffer:!1,stencilBuffer:!1}),ve.quad=new E.Mesh(new E.PlaneGeometry(2,2),ve.bright),ve.quad.frustumCulled=!1,ve.scene=new E.Scene,ve.scene.add(ve.quad),ve.cam=new E.Camera}function ym(n,a){if(H1(),ve.w===n&&ve.h===a&&ve.rt)return;[ve.rt,ve.a,ve.a2,ve.a3,ve.b,ve.c,ve.f,ve.g,ve.out].forEach(m=>{m&&m.dispose()}),ve.hdr=!!(Lt.capabilities&&Lt.capabilities.isWebGL2);let l={minFilter:E.LinearFilter,magFilter:E.LinearFilter,format:E.RGBAFormat,depthBuffer:!0,stencilBuffer:!1,type:ve.hdr?E.HalfFloatType:E.UnsignedByteType};ve.rt=new E.WebGLRenderTarget(n,a,l),ve.rt.texture.encoding=E.sRGBEncoding;let c=Math.max(1,n>>1),u=Math.max(1,a>>1);ve.a=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.a2=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.a3=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.b=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.c=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.f=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.g=new E.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),ve.out=new E.WebGLRenderTarget(n,a,{minFilter:E.LinearFilter,magFilter:E.LinearFilter,format:E.RGBAFormat,depthBuffer:!1,stencilBuffer:!1}),ve.w=n,ve.h=a,ve.ok=!0,[ve.a,ve.a2,ve.a3,ve.b,ve.c,ve.f,ve.g].forEach(m=>{Lt.setRenderTarget(m),Lt.clear()}),Lt.setRenderTarget(null)}function Kr(n,a){ve.quad.material=n,Lt.setRenderTarget(a),Lt.clear(),Lt.render(ve.scene,ve.cam)}let Lu=new E.Vector3;function W1(){return!H||!pt||!pt.visible||(Lu.copy(pt.position).project(ke),Lu.z>1)?null:Lu}let wm=new WeakSet;function bm(n){if(!n||wm.has(n)||(wm.add(n),n.blending===E.NoBlending)||n.blending===E.NormalBlending&&!n.transparent)return;let a=!!n.premultipliedAlpha;if(n.blending===E.AdditiveBlending)n.blendEquation=E.AddEquation,n.blendSrc=a?E.OneFactor:E.SrcAlphaFactor,n.blendDst=E.OneFactor;else if(n.blending===E.NormalBlending)n.blendEquation=E.AddEquation,n.blendSrc=a?E.OneFactor:E.SrcAlphaFactor,n.blendDst=E.OneMinusSrcAlphaFactor;else if(n.blending!==E.CustomBlending)return;n.blending=E.CustomBlending,n.blendEquationAlpha=E.AddEquation,n.blendSrcAlpha=E.ZeroFactor,n.blendDstAlpha=E.OneFactor,n.needsUpdate=!0}function q1(){bt.traverse(n=>{let a=n.material;a&&(Array.isArray(a)?a.forEach(bm):bm(a))})}function Ru(){Lt.info.reset(),S.on&&q1();let n=z.blm,a=z.ray>.02?W1():null,l=0;if(a){let y=R(1.9-Math.max(Math.abs(a.x),Math.abs(a.y)),0,1),w=R(ke.position.distanceTo(pt.position)/((et[at]||17)*34)-.12,0,1);l=z.ray*y*w*w}let c=Math.max(z.cur,z.spl,z.len,z.grn,z.aex);if(n<=.02&&l<=.02&&c<=.02||!ve.ok)return Lt.setRenderTarget(null),Lt.render(bt,ke),!1;Lt.setRenderTarget(ve.rt),Lt.clear(),Lt.render(bt,ke),V1(performance.now());let u=n>.02||l>.02;if(u){ve.bright.uniforms.tSrc.value=ve.rt.texture,Kr(ve.bright,ve.a);let y=ve.a.width,w=ve.a.height,T=[1,3,7],L=[ve.a,ve.a2,ve.a3],A=ve.a;for(let D=0;D<T.length;D++){let O=T[D];ve.blur.uniforms.tSrc.value=A.texture,ve.blur.uniforms.uDir.value.set(O/y,0),Kr(ve.blur,ve.b),ve.blur.uniforms.tSrc.value=ve.b.texture,ve.blur.uniforms.uDir.value.set(0,O/w),Kr(ve.blur,L[D]),A=L[D]}}let m=u&&z.flr>.02?z.flr:0;if(m>0){let y=ve.a.width,w=ve.a.height;ve.flare.uniforms.tSrc.value=ve.a3.texture,ve.flare.uniforms.uRes.value.set(y,w),Kr(ve.flare,ve.f),ve.anam.uniforms.tSrc.value=ve.a.texture,ve.anam.uniforms.uDir.value.set(2.2/y,0),Kr(ve.anam,ve.b),ve.anam.uniforms.tSrc.value=ve.b.texture,ve.anam.uniforms.uDir.value.set(7/y,0),Kr(ve.anam,ve.g)}l>.02&&(ve.ray.uniforms.tSrc.value=ve.a3.texture,ve.ray.uniforms.uSun.value.set(a.x*.5+.5,a.y*.5+.5),Kr(ve.ray,ve.c));let h=ve.comp.uniforms;return h.tScene.value=ve.rt.texture,h.tB1.value=ve.a.texture,h.tB2.value=ve.a2.texture,h.tB3.value=ve.a3.texture,h.tRay.value=ve.c.texture,h.uAmt.value=u?n:0,h.uRay.value=l>.02?l:0,h.tFlare.value=ve.f.texture,h.tAnam.value=ve.g.texture,h.tNoise.value=ku(),h.uFlare.value=m,h.uCurve.value=z.cur,h.uSplit.value=z.spl,h.uLens.value=z.len,h.uGrain.value=z.grn,h.uExpo.value=Ni.gain,h.uTime.value=performance.now()*.001%100,h.uRes.value.set(ve.w||1,ve.h||1),Kr(ve.comp,ve.out),ve.fxaa.uniforms.tSrc.value=ve.out.texture,ve.fxaa.uniforms.uRes.value.set(ve.w||1,ve.h||1),ve.quad.material=ve.fxaa,Lt.setRenderTarget(null),Lt.render(ve.scene,ve.cam),!0}let bt=new E.Scene;bt.fog=new E.FogExp2(S.on?0:132106,26e-5);let ke=new E.PerspectiveCamera(52,1,.6,4e4),X1=`
attribute float aSide;
attribute vec3 aColor;
varying vec3 vCol;
varying float vS;
varying float vZ;
void main(){
  vCol = aColor; vS = aSide;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vZ = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,_m=2.2,Y1=`
uniform float uOpacity, uFogD;
varying vec3 vCol;
varying float vS;
varying float vZ;
void main(){
  /* distance across the ribbon in units of the half-width that was asked
     for, so s = 1.0 is the edge of the line the knob describes and the strip
     itself runs out at s = RIB_PAD */
  float s = abs(vS) * ${_m.toFixed(3)};
  /* flat-topped, and through half at s = 1: a sixth power is square enough
     to read as a line with an edge rather than as a smear with a middle */
  float core  = 1.0 / (1.0 + pow(s, 6.0));
  float glare = exp(-s * s * 0.55);
  float a = (core * ${.4181.toFixed(4)} + glare * ${.2832.toFixed(4)}) * uOpacity;
  /* the pad is there for the glare to fall off inside, not to be shaded to
     the last thousandth: past this the fragment costs more than it shows */
  if (a < 0.0015) discard;
  float f = clamp(1.0 - exp(-uFogD * uFogD * vZ * vZ), 0.0, 1.0);
  gl_FragColor = vec4(vCol * a * (1.0 - f), 1.0);
}`,Il=[];function Cu(n){let a=new E.ShaderMaterial({uniforms:{uOpacity:{value:n},uFogD:{value:0}},vertexShader:X1,fragmentShader:Y1,transparent:!0,depthWrite:!1,blending:E.AdditiveBlending,side:E.DoubleSide});return Il.push(a),a}function j1(){let n=bt.fog?bt.fog.density:0;for(let a=0;a<Il.length;a++)Il[a].uniforms.uFogD.value=n}function Du(n,a){let l=n*a*2,c=new Float32Array(l*3),u=new Float32Array(l*3),m=new Float32Array(l);for(let L=0;L<l;L++)m[L]=L&1?1:-1;let h=l>65535?Uint32Array:Uint16Array,y=new h(n*(a-1)*6),w=0;for(let L=0;L<n;L++){let A=L*a*2;for(let D=0;D<a-1;D++){let O=A+D*2;y[w++]=O,y[w++]=O+1,y[w++]=O+2,y[w++]=O+1,y[w++]=O+3,y[w++]=O+2}}let T=new E.BufferGeometry;return T.setAttribute("position",new E.BufferAttribute(c,3)),T.setAttribute("aColor",new E.BufferAttribute(u,3)),T.setAttribute("aSide",new E.BufferAttribute(m,1)),T.setIndex(new E.BufferAttribute(y,1)),{geo:T,pos:c,col:u,verts:l,perStrip:a*2,idxPerStrip:(a-1)*6}}function Ad(n,a,l,c,u,m,h,y,w,T,L,A,D,O,j,W){let B=y*A-w*L,ee=w*T-h*A,ae=h*L-y*T,P=Math.sqrt(B*B+ee*ee+ae*ae),J=D*_m;if(P>1e-9){let _e=J/P;B*=_e,ee*=_e,ae*=_e}else B=J,ee=0,ae=0;let fe=l*3;n[fe]=c-B,n[fe+1]=u-ee,n[fe+2]=m-ae,a[fe]=O,a[fe+1]=j,a[fe+2]=W,n[fe+3]=c+B,n[fe+4]=u+ee,n[fe+5]=m+ae,a[fe+3]=O,a[fe+4]=j,a[fe+5]=W}let K1=()=>z.lwd/Wr.lwd,Z1=new E.AmbientLight(4219007,.13);bt.add(Z1);let Td=new E.PointLight(16767392,.55,0,1.6);Td.position.set(0,0,0),bt.add(Td);let Fu=new E.DirectionalLight(7851263,.12);Fu.position.set(1,.6,.4),bt.add(Fu);let Mm=new E.DirectionalLight(2375775,.06);Mm.position.set(-.6,-.8,-.3),bt.add(Mm);let J1=1.55;function Sm(n,a){n.vertexShader=(a?`attribute vec4 aStar; attribute vec4 aStarCol; attribute vec4 aOcc; attribute float aOccS; attribute vec4 aRingS;
`:`uniform vec4 uStar; uniform vec4 uStarCol; uniform vec4 uOcc; uniform float uOccS; uniform vec4 uRingS;
`)+`varying vec4 vStar; varying vec4 vStarCol; varying vec4 vOcc; varying float vOccS;
varying vec4 vRingS; varying vec3 vCen;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(a?`  vStar = vec4((viewMatrix * modelMatrix * vec4(aStar.xyz, 1.0)).xyz, aStar.w);
  vStarCol = aStarCol;
  vOcc = vec4((viewMatrix * modelMatrix * vec4(aOcc.xyz, 1.0)).xyz, aOcc.w);
  vOccS = aOccS;
  vRingS = vec4(normalize(mat3(viewMatrix) * mat3(modelMatrix) * aRingS.xyz), aRingS.w);
  vCen = (modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;`:`  vStar = vec4((viewMatrix * vec4(uStar.xyz, 1.0)).xyz, uStar.w);
  vStarCol = uStarCol;
  vOcc = vec4((viewMatrix * vec4(uOcc.xyz, 1.0)).xyz, uOcc.w);
  vOccS = uOccS;
  vRingS = vec4(normalize(mat3(viewMatrix) * uRingS.xyz), uRingS.w);
  vCen = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;`)),n.fragmentShader=`varying vec4 vStar; varying vec4 vStarCol; varying vec4 vOcc; varying float vOccS;
varying vec4 vRingS; varying vec3 vCen;
vec3 sDir; float sInt; vec3 sTint;
float rBand(float x, float a, float b){
  return smoothstep(a - 0.010, a + 0.010, x) * (1.0 - smoothstep(b - 0.010, b + 0.010, x));
}
float ringTrans(float x){
  if (x < 0.99 || x > 1.84) return 1.0;
  float o = 0.10 * rBand(x, 1.000, 1.232)
          + 0.78 * rBand(x, 1.232, 1.574)
          + 0.08 * rBand(x, 1.574, 1.634)
          + 0.39 * rBand(x, 1.634, 1.830);
  return 1.0 - clamp(o, 0.0, 0.86);
}
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
  {
    vec3 lv = vStar.xyz - geometry.position;
    float ld2 = dot(lv, lv);
    sDir = lv * inversesqrt(max(ld2, 1e-6));
    float s2 = max(vStar.w * vStar.w, 1e-3);
    sInt = `+J1.toFixed(2)+` / (1.0 + ld2 / s2);
    sTint = vec3(1.0);
    if (vRingS.w > 0.0) {
      float dn = dot(sDir, vRingS.xyz);
      if (abs(dn) > 1e-4) {
        vec3 rel = geometry.position - vCen;
        float tt = -dot(rel, vRingS.xyz) / dn;
        if (tt > 0.0) sInt *= ringTrans(length(rel + sDir * tt) / vRingS.w);
      }
    }
    if (vOcc.w > 0.0) {
      vec3 oc = vOcc.xyz - geometry.position;
      float ot = dot(oc, sDir);
      if (ot > 0.0) {
        float od = length(oc - sDir * ot);
        float oD = max(length(vStar.xyz - vOcc.xyz), 1e-3);
        float ru = max(vOcc.w - ot * (vOccS - vOcc.w) / oD, 0.0);
        float rp = max(vOcc.w + ot * (vOccS + vOcc.w) / oD, ru + 1e-4);
        float ec = smoothstep(ru, rp, od);
        sInt *= mix(0.055, 1.0, ec);
        sTint = mix(vec3(1.0, 0.33, 0.11), vec3(1.0), ec);
      }
    }
    IncidentLight sl;
    sl.direction = sDir;
    sl.color = vStarCol.rgb * sTint * sInt;
    if (mRock > 0.5) {
      float mu0 = max(dot(geometry.normal, sDir), 0.0);
      float muv = max(dot(geometry.normal, geometry.viewDir), 0.0);
      sl.color *= clamp(2.0 / max(mu0 + muv, 0.30), 0.0, 2.4);
    }
    sl.visible = true;
    RE_Direct(sl, geometry, material, reflectedLight);
  }`),n.fragmentShader=n.fragmentShader.replace("#include <output_fragment>",`  {
    vec3 nn = normalize(normal);
    vec3 vv = normalize(vViewPosition);
    float fr = pow(1.0 - max(dot(nn, vv), 0.0), 3.0);
    float mul = dot(nn, sDir);
    float day = smoothstep(-0.30, 0.45, mul);
    const vec3 BR = vec3(0.176, 0.410, 1.000);
    float mass = max(1.0, min(1.0 / max(mul + 0.14, 0.05), 10.0));
    vec3 tr = exp(-BR * (mass - 1.0) * 0.42);
    float cth = clamp(dot(-sDir, vv), -1.0, 1.0);
    float phR = 0.75 * (1.0 + cth * cth);
    float den = 1.5776 - 1.52 * cth;
    float phM = min(0.06 * 0.4224 / max(den * sqrt(max(den, 1e-4)), 0.01), 2.2);
    vec3 air = BR * phR * 0.62 + vec3(0.86, 0.90, 1.0) * phM;
    air = (air * tr + diffuseColor.rgb * 0.22) * sTint;
    outgoingLight += air * fr * day * sInt * vStarCol.a * 1.5;
  }
#include <output_fragment>`)}let Pu,Ol,Q1=new E.Color(16767392);function Ld(n,a,l,c){if(mt&&$.has.has(n)){c[0]=$.anchor.x,c[1]=$.anchor.y,c[2]=$.anchor.z,c[3]=Jl[0]*z.szPl;return}let u=Pu[n];u?(c[0]=u.pos.x,c[1]=u.pos.y,c[2]=u.pos.z,c[3]=Ol[n]*a):at>=0?(c[0]=se[at*3],c[1]=se[at*3+1],c[2]=se[at*3+2],c[3]=Ol[n]*l):(c[0]=c[1]=c[2]=0,c[3]=Ol[n]*l)}let $1=`
attribute float aSize; attribute vec3 aColor; attribute float aAlpha;
attribute float aPhase;
varying vec3 vC; varying float vA; varying float vF;
uniform float uScale; uniform float uTime; uniform float uTwinkle;
uniform float uFlare; uniform float uBright; uniform float uMinPx;
void main(){
  float tw = 1.0 + uTwinkle * 0.42 * sin(uTime * 1.35 + aPhase * 63.0);
  vC = aColor;
  vA = aAlpha * tw * uBright;
  vF = uFlare;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  float sz = aSize * (1.0 + uTwinkle * 0.10 * sin(uTime * 0.95 + aPhase * 41.0));
  /* ---- the floor ----
     A sprite scales with range, and past a few thousand units every planet
     in the vault had scaled to under a pixel and gone. The opening frame was
     ten folder stars and nothing else \u2014 a vault of four hundred notes
     reading as a vault of ten. A star in a photograph is never smaller than
     the seeing lets it be, whatever its distance, and the same floor here
     keeps every note a point of light from as far as the camera goes. Zero
     for the sky, which is meant to fall away. */
  float px = sz * (uScale / max(1.0, -mv.z));
  gl_PointSize = max(px, uMinPx);
  gl_Position = projectionMatrix * mv;
}`,e_=`
varying vec3 vC; varying float vA; varying float vF;

float sinc2(float u){
  if (u < 1e-3) return 1.0;
  float s = sin(u);
  return (s * s) / (u * u);
}
/* The same pattern with its own decay divided back out: one at the centre,
   zero at every null, one at every secondary peak. Which is the fringes on
   their own, and the fringes on their own are what a spike needs \u2014 see the
   note in main(). */
float fringe(float u){ return sinc2(u) * max(1.0, u * u); }
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  float a = 0.0;
  if (r <= 1.0) a = pow(1.0 - r, 2.4) + pow(1.0 - r, 9.0) * 0.85;
  vec3 sp = vec3(0.0);
  if (vF > 0.001) {
    float ax = abs(d.x) * 2.0, ay = abs(d.y) * 2.0;
    /* A spike is not a wedge.

       It is the Fraunhofer pattern of a straight edge \u2014 one vane of the
       spider holding the secondary in place \u2014 and that pattern is sinc
       squared: a bright centre, then a run of secondary maxima falling off
       as the inverse square of their order. Which is why a real spike is
       *beaded* rather than ruled, and it is what every long exposure of a
       bright star shows that a linear taper cannot.

       Drawn as fringes on an envelope rather than as the raw law, and that
       split is the honest description of what a photograph is. Sinc
       squared falls off so fast that by a fifth of the way along the arm
       it is at a tenth \u2014 put it on screen literally and the spike is a
       stub. It does not look like a stub in any photograph because the arm
       is grossly overexposed for most of its length: the law is far above
       the sensor ceiling out to where it finally is not, so the 1/u\xB2 decay
       reads as a slow taper and what you actually see is the interference.
       So the taper carries the decay and fringe() carries the pattern,
       which is sinc squared with its own envelope divided back out.

       And the fringes are chromatic. Their spacing goes as the wavelength,
       so at any distance along an arm the red maxima sit further out than
       the blue, and the arm breaks into colour toward its tip. Three
       scales, one per channel, at 680 : 550 : 440 nm \u2014 the same three the
       atmospheres are scattered at, for the same reason: that is where the
       eye keeps its three answers. */
    float uh = ax * 15.0, uv = ay * 15.0;
    vec3 fh = vec3(fringe(uh * 0.809), fringe(uh), fringe(uh * 1.250));
    vec3 fv = vec3(fringe(uv * 0.809), fringe(uv), fringe(uv * 1.250));
    float eh = max(0.0, 1.0 - ax * 1.15) * max(0.0, 1.0 - ay * 11.0);
    float ev = max(0.0, 1.0 - ay * 1.15) * max(0.0, 1.0 - ax * 11.0);
    sp = ((0.52 + 0.48 * fh) * eh + (0.52 + 0.48 * fv) * ev) * vF * 0.44;
  }
  /* The spike carries its own colour now, so the fragment can no longer be
     one colour and one alpha. Summed per channel and then split back into
     the pair additive blending multiplies together again, which leaves the
     result identical for anything that has no spike on it. */
  vec3 sum = vC * ((1.0 + a * 1.1) * a + sp);
  float t = max(sum.r, max(sum.g, sum.b));
  if (t < 0.0025) discard;
  gl_FragColor = vec4(sum / t, t * vA);
}`,Lr=[],hs=[];function sr(n,a,l,c){let u=new E.ShaderMaterial({uniforms:{uScale:{value:n},uTime:{value:0},uTwinkle:{value:a||0},uFlare:{value:l||0},uBright:{value:1},uMinPx:{value:0}},vertexShader:$1,fragmentShader:e_,transparent:!0,depthWrite:!1,blending:E.AdditiveBlending});return u.userData.twinkle=a||0,Lr.push(u),c&&hs.push(u),u}function Bl(n){if(!n)return;bt.remove(n),n.geometry&&n.geometry.dispose();let a=n.material;if(a){let l=Lr.indexOf(a);l>=0&&Lr.splice(l,1),l=hs.indexOf(a),l>=0&&hs.splice(l,1),a.dispose()}}function Ul(n,a){let l=new Float32Array(a);for(let c=0;c<a;c++)l[c]=Math.random();n.setAttribute("aPhase",new E.BufferAttribute(l,1))}function Pa(n,a,l){let c=new Float32Array(n*3),u=new Float32Array(n),m=new Float32Array(n*3),h=new Float32Array(n);for(let T=0;T<n;T++)a(T,c,u,m,h);let y=new E.BufferGeometry;y.setAttribute("position",new E.BufferAttribute(c,3)),y.setAttribute("aSize",new E.BufferAttribute(u,1)),y.setAttribute("aColor",new E.BufferAttribute(m,3)),y.setAttribute("aAlpha",new E.BufferAttribute(h,1)),Ul(y,n);let w=new E.Points(y,l);return w.frustumCulled=!1,bt.add(w),w}let zl=14e3,lr=null,Zr=null,Jr=null,ka=null,t_=null,li=null,Na=null,Qr=null,Gn=null,$n=null,Fn=null,cr=null,n_=`
attribute vec3 aColor; attribute float aMag;
varying vec3 vC; varying float vA; varying float vHalo; varying float vCore;
uniform float uBright; uniform float uLimit; uniform float uPR; uniform float uGlare;
uniform vec3 uSunDir;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float b = 1.0 - aMag;                       // 1 = the brightest in the sky
  float shown = 1.0 - smoothstep(uLimit - 0.10, uLimit, aMag);
  float near = 1.0 - dot(normalize(mv.xyz), uSunDir);
  float glare = mix(1.0, smoothstep(0.0015, 0.035, near), uGlare);
  /* the composite's toe holds a dim additive point well under where it
     lands in linear light, so the field is exposed for it here: a faint
     star has to arrive bright to survive it as faint */
  vA = uBright * shown * glare * (0.20 + 0.80 * pow(b, 1.8)) * 6.5;
  vC = aColor;
  /* Brightness is carried by intensity, and size only a little. A faint
     star and a bright one are the same point of light on a photograph; the
     bright one is brighter, and only the very brightest spread \u2014 into a
     soft glow round the point, the scatter in the optics, which is what a
     bright star looks like when nothing is drawn on top of it. */
  float core = 0.95 + 1.25 * pow(b, 3.0) + 1.6 * pow(b, 12.0);
  vHalo = smoothstep(0.80, 0.99, b);
  float px = core * (1.0 + 3.5 * vHalo);
  vCore = core / px;                          // the point's share of the sprite
  gl_PointSize = max(1.0, px * uPR);
  gl_Position = projectionMatrix * mv;
}`,i_=`
varying vec3 vC; varying float vA; varying float vHalo; varying float vCore;
void main(){
  vec2 d = (gl_PointCoord - 0.5) * 2.0;
  float r2 = dot(d, d);
  if (r2 > 1.0) discard;
  /* the point, at the size the vertex stage asked for, and a wide faint
     scatter round it on the few that have one \u2014 falling to zero at the
     sprite's edge so there is no disc to find */
  float q = r2 / max(vCore * vCore, 1e-4);
  float i = exp(-q * 4.2);
  i += vHalo * 0.10 * exp(-r2 * 4.5) * (1.0 - r2);
  i *= vA;
  if (i < 0.003) discard;
  gl_FragColor = vec4(vC * i, i);
}`,Rd=new E.ShaderMaterial({uniforms:{uBright:{value:0},uLimit:{value:0},uPR:{value:1},uGlare:{value:.9},uSunDir:{value:new E.Vector3(0,0,-1)}},vertexShader:n_,fragmentShader:i_,transparent:!0,depthWrite:!1,blending:E.AdditiveBlending}),r_=new E.Color(1,1,1);function o_(){let a=new Float32Array(33e3),l=new Float32Array(11e3*3),c=new Float32Array(11e3),u=new E.Vector3(1,0,0);u.addScaledVector(wi,-u.dot(wi)).normalize();let m=new E.Vector3().crossVectors(wi,u),h=new E.Vector3,y=new E.Vector3,w=(B,ee,ae)=>ae.copy(u).multiplyScalar(Math.cos(B)*Math.cos(ee)).addScaledVector(m,Math.sin(B)*Math.cos(ee)).addScaledVector(wi,Math.sin(ee)),T=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.41,L=[];for(let B=0;B<6;B++)L.push({c:w(Math.random()*C,T()*.1,new E.Vector3),w:.006+Math.random()*.016,n:24+(Math.random()*30|0)});let A=0,D=L[0].n,O=new E.Color;for(let B=0;B<11e3;B++){let ee=Math.log(1+Math.random()*999)/Math.log(1e3),ae=C1();if(A<L.length){let P=L[A];y.set(T(),T(),T()).multiplyScalar(P.w),h.copy(P.c).add(y).normalize(),ee*=.78,ae=.62+Math.random()*.38,--D===0&&++A<L.length&&(D=L[A].n)}else if(Math.random()<.42)w(Math.random()*C,T()*.17,h);else{let P=Math.random()*C,J=Math.acos(2*Math.random()-1);h.set(Math.sin(J)*Math.cos(P),Math.cos(J),Math.sin(J)*Math.sin(P))}h.multiplyScalar(zl*.8),a[B*3]=h.x,a[B*3+1]=h.y,a[B*3+2]=h.z,c[B]=ee,mm(ae,O),O.lerp(r_,.42).toArray(l,B*3)}let j=new E.BufferGeometry;j.setAttribute("position",new E.BufferAttribute(a,3)),j.setAttribute("aColor",new E.BufferAttribute(l,3)),j.setAttribute("aMag",new E.BufferAttribute(c,1));let W=new E.Points(j,Rd);W.frustumCulled=!1,W.renderOrder=-10,W.onBeforeRender=B=>{Rd.uniforms.uPR.value=B.getPixelRatio()},bt.add(W),ka=W}t_=null;let yi={stars:0,limit:0,band:0,dome:0,gas:0,dust:0,motes:0},dr=(n,a,l)=>{let c=R((n-a)/(l-a),0,1);return c*c*(3-2*c)};function a_(n){return{stars:n<=0?0:.55+.45*Math.min(n,1.6)*dr(n,0,.12),limit:n<=0?0:.58+.42*dr(n,0,1.4),band:.85*dr(n,.25,1.3)+.25*dr(n,1.3,2),dome:.45*dr(n,.35,1.5)+.2*dr(n,1.5,2),gas:.045*dr(n,.6,1.5)+.04*dr(n,1.5,2),dust:.35*dr(n,.5,1.5)+.15*dr(n,1.5,2),motes:.5*dr(n,.1,1)}}let Ia=.42,us=1.1,wi=new E.Vector3(-Math.cos(Ia)*Math.sin(us),Math.cos(Ia)*Math.cos(us),Math.sin(Ia)),s_=2.1,Em=[[.1,-.02,.15,2.1],[.47,.04,.11,1.3],[-.52,-.03,.12,.85],[1.4,.02,.21,1.05],[-1.31,-.05,.16,.7]];o_(),Na=Pa(9e3,(n,a,l,c,u)=>{let m=Math.random()*C,h=m-s_;h>Math.PI&&(h-=C),h<-Math.PI&&(h+=C);let y=Math.abs(h),w=.3*(.44+.9*Math.exp(-(y*y)/(2*1.05*1.05))),T=(Math.random()+Math.random()+Math.random()-1.5)*w,L=zl*(.72+Math.random()*.26),A=Math.cos(m)*Math.cos(T)*L,D=Math.sin(T)*L,O=Math.sin(m)*Math.cos(T)*L,j=D*Math.cos(Ia)-O*Math.sin(Ia),W=D*Math.sin(Ia)+O*Math.cos(Ia),B=A*Math.cos(us)-j*Math.sin(us),ee=A*Math.sin(us)+j*Math.cos(us);a[n*3]=B,a[n*3+1]=ee,a[n*3+2]=W,l[n]=(2+Math.random()*8)*2.4;let ae=1+2.2*Math.exp(-(y*y)/(2*.85*.85)),P=1;for(let Ce=0;Ce<Em.length;Ce++){let ie=Em[Ce],Re=h-ie[0],ye=T-ie[1];P+=ie[3]*Math.exp(-(Re*Re)/(2*ie[2]*ie[2])-ye*ye/(2*.11*.11))}P*=.88+.24*Math.sin(m*23.7+2.3)*Math.cos(m*13.3-.9);let J=Math.sin(m*1.7+.6)*.048+Math.sin(m*3.9)*.018,fe=Math.exp(-Math.pow(Math.max(0,Math.abs(h-.7)-.7)/.42,2)),_e=Math.exp(-Math.pow((T-J)/(.062*(.7+1.3*w/.3)),2))*(.62+.3*Math.sin(m*2.6+1.1))*fe;u[n]=(.022+Math.random()*.052)*ae*P*Math.max(.12,1-_e),mm(.3+Math.random()*.45+.22*Math.exp(-(y*y)/(2*.9*.9))).toArray(c,n*3)},sr(700,0,0,!0));function Am(n){Bl(Qr);let a=Math.max(900,n*1.25);Qr=Pa(14e3,(l,c,u,m,h)=>{let y=Math.pow(Math.random(),.62),w=a*.05+y*a,T=Math.random(),L=(T<.33?0:T<.66?2:T<.83?1:3)*(C/4),A=a*.2,D=Math.random()*2-1,O=L+Math.log(Math.max(w,A)/A)/.2126+D*(.25+.8/(1+w*(11/a))),j=D>.14&&D<.58,W=D<-.1&&Math.random()<.22;c[l*3]=Math.cos(O)*w+(Math.random()-.5)*a*.026,c[l*3+1]=(Math.random()-.5)*(a*.015+w*.045),c[l*3+2]=Math.sin(O)*w+(Math.random()-.5)*a*.026,u[l]=(W?1.4+Math.random()*2.4:.8+Math.random()*2.4)*2.2,h[l]=(.02+Math.random()*.07)*(j?.22:1)*(W?1.5:1),W?ar(212+Math.random()*22,.46,.6).toArray(m,l*3):ar(26+Math.random()*18,.22+Math.random()*.18,.46+Math.random()*.18).toArray(m,l*3)},sr(700,0,0,!0)),Qr.name="dust"}function ku(){if(Jr)return Jr;let n=256,a=(L,A)=>{let D=new Float32Array(A*A),O=L>>>0;for(let j=0;j<A*A;j++)O=Math.imul(O,1664525)+1013904223>>>0,D[j]=O/4294967296;return D},l=L=>L*L*(3-2*L),c=(L,A)=>{let D=a(L,A),O=new Float32Array(n*n),j=n/A;for(let W=0;W<n;W++)for(let B=0;B<n;B++){let ee=B/j,ae=W/j,P=Math.floor(ee),J=Math.floor(ae),fe=l(ee-P),_e=l(ae-J),Ce=P%A,ie=(P+1)%A,Re=J%A,ye=(J+1)%A,we=D[Re*A+Ce],Ee=D[Re*A+ie],Pe=D[ye*A+Ce],We=D[ye*A+ie];O[W*n+B]=(we*(1-fe)+Ee*fe)*(1-_e)+(Pe*(1-fe)+We*fe)*_e}return O},u=(L,A)=>{let D=new Float32Array(n*n),O=.5,j=0;for(let W=0;W<A;W++,O*=.5){let B=c(L+W*7919,4<<W);for(let ee=0;ee<n*n;ee++)D[ee]+=B[ee]*O;j+=O}for(let W=0;W<n*n;W++)D[W]/=j;return D},m=[u(11,5),u(23,5),c(37,8),u(41,3)],h=document.createElement("canvas");h.width=h.height=n;let y=h.getContext("2d"),w=y.createImageData(n,n),T=w.data;for(let L=0;L<n*n;L++)for(let A=0;A<4;A++)T[L*4+A]=Math.max(0,Math.min(255,Math.round(m[A][L]*255)));return y.putImageData(w,0,0),Jr=new E.CanvasTexture(h),Jr.wrapS=Jr.wrapT=E.RepeatWrapping,Jr.minFilter=E.LinearFilter,Jr.magFilter=E.LinearFilter,Jr.generateMipmaps=!1,Jr}let Tm=`
uniform sampler2D uNoise;
float n3(vec3 p) {
  float z = floor(p.z), f = fract(p.z);
  f = f * f * (3.0 - 2.0 * f);
  vec2 o1 = texture2D(uNoise, vec2(z * 0.0137, z * 0.0291)).bb * 7.31;
  vec2 o2 = texture2D(uNoise, vec2((z + 1.0) * 0.0137, (z + 1.0) * 0.0291)).bb * 7.31;
  float a = texture2D(uNoise, p.xy * 0.25 + o1).r;
  float b = texture2D(uNoise, p.xy * 0.25 + o2).r;
  return mix(a, b, f);
}
float n3b(vec3 p) {
  float z = floor(p.z), f = fract(p.z);
  f = f * f * (3.0 - 2.0 * f);
  vec2 o1 = texture2D(uNoise, vec2(z * 0.0171, z * 0.0113)).bb * 5.17;
  vec2 o2 = texture2D(uNoise, vec2((z + 1.0) * 0.0171, (z + 1.0) * 0.0113)).bb * 5.17;
  float a = texture2D(uNoise, p.xy * 0.25 + o1).g;
  float b = texture2D(uNoise, p.xy * 0.25 + o2).g;
  return mix(a, b, f);
}`,l_=`
attribute vec3 iCenter; attribute vec3 iE1; attribute vec3 iAxes; attribute vec4 iSeed;
varying vec3 vPos; varying vec3 vC; varying vec3 vA1; varying vec3 vA2; varying vec3 vA3;
varying vec3 vS; varying vec4 vSeed;
void main(){
  mat3 mv3 = mat3(modelViewMatrix);
  float sc = length(mv3[0]);
  vec3 c = (modelViewMatrix * vec4(iCenter, 1.0)).xyz;
  vec3 e1 = normalize(mv3 * iE1);
  vec3 e3 = normalize(mv3 * vec3(0.0, 1.0, 0.0));
  vec3 e2 = normalize(cross(e3, e1));
  vS = iAxes * sc;
  float R = max(vS.x, max(vS.y, vS.z)) * 1.06;
  /* A cloud the eye is inside is faded to nothing in the fragment, and its
     quad would cover the whole frame \u2014 sixteen full-screen marches for
     sixteen invisible clouds is what made the boot screen take seconds a
     frame. Collapse the quad here instead, at the same threshold the fade
     reaches zero. */
  vec3 b = vec3(dot(c, e1) / vS.x, dot(c, e2) / vS.y, dot(c, e3) / vS.z);
  if (length(b) < 0.92) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  /* a billboard big enough to hold the ellipsoid from any angle */
  vec3 p = c + vec3(position.xy * R, 0.0);
  vPos = p; vC = c; vA1 = e1; vA2 = e2; vA3 = e3; vSeed = iSeed;
  gl_Position = projectionMatrix * vec4(p, 1.0);
}`,c_=`
precision highp float;
uniform float uBright; uniform float uTime;
uniform vec3 uSunV; uniform vec3 uSunCol; uniform float uSunR;
varying vec3 vPos; varying vec3 vC; varying vec3 vA1; varying vec3 vA2; varying vec3 vA3;
varying vec3 vS; varying vec4 vSeed;
${Tm}
void main(){
  vec3 d = normalize(vPos);
  /* the ellipsoid, as a unit sphere in its own frame: q = M (p - C) */
  vec3 a = vec3(dot(d, vA1) / vS.x, dot(d, vA2) / vS.y, dot(d, vA3) / vS.z);
  vec3 b = vec3(dot(vC, vA1) / vS.x, dot(vC, vA2) / vS.y, dot(vC, vA3) / vS.z);
  float A = dot(a, a), B = dot(a, b), Cc = dot(b, b) - 1.0;
  float disc = B * B - A * Cc;
  if (disc <= 0.0) discard;
  float sq = sqrt(disc);
  float t0 = max((B - sq) / A, 0.0), t1 = (B + sq) / A;
  if (t1 <= t0) discard;
  const int STEPS = 8;
  float dl = (t1 - t0) / float(STEPS);
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float t = t0 + dl * jit;
  float sMax = max(vS.x, max(vS.y, vS.z));
  float drift = uTime * 0.004;
  /* The gas the eye is in is not seen: it is spread across the whole sky
     and thin in every direction, and drawing it is drawing a tint over the
     frame. A cloud fades as the camera comes within half a radius of its
     surface and is gone by the time the camera is inside, so what is seen
     is always the gas beyond \u2014 which is what a nebula looks like from a
     planet inside one. */
  float inside = smoothstep(0.9, 1.9, length(b));
  /* the warp field once per ray, at the middle: it is the slow term and
     does not need re-reading eight times */
  vec3 qm = a * (t0 + t1) * 0.5 - b;
  float wm = n3b(qm * vec3(1.9, 2.4, 2.4) + vec3(vSeed.w * 4.0, vSeed.x, vSeed.w * 1.3) + drift) - 0.5;
  float ph = vSeed.x, emis = vSeed.y, lit = vSeed.z, seed = vSeed.w;
  vec3 L = vec3(0.0);
  float T = 1.0;
  for (int i = 0; i < STEPS; i++) {
    vec3 q = a * t - b;
    float r2 = dot(q, q);
    if (r2 < 1.0) {
      /* the envelope, and the gas inside it: a base field warped by a
         second one, and a ridged term on top so the density runs in strands
         rather than lumps \u2014 the same three filaments per cloud the sprites
         carried, made out of the field instead of placed by hand */
      float env = 1.0 - r2;
      env *= env;
      vec3 sp = q * vec3(4.2, 5.4, 5.4) + vec3(seed * 9.0, ph, seed * 3.0);
      float n = n3(sp + wm * 1.3);
      float ridge = 1.0 - abs(n * 2.0 - 1.0);
      ridge *= ridge * ridge;
      float dens = env * max(0.0, 0.42 * n + 0.80 * ridge - 0.40) * 2.0;
      if (dens > 0.0) {
        float r = sqrt(r2);
        /* the ionisation front: teal inside it, red outside, the crossing
           a few tenths of the cloud; a reflection cloud is blue all through */
        float iz = smoothstep(0.12, 0.46, r);
        vec3 emCol = mix(vec3(0.20, 0.62, 0.58), vec3(0.66, 0.11, 0.15), iz);
        vec3 col = mix(vec3(0.28, 0.47, 0.64), emCol, emis);
        /* the gas near the star is lit by it \u2014 reflection, which is the
           star's own colour, falling off with the square of the distance
           and never quite reaching zero */
        float sd = distance(d * t, uSunV);
        float lit = uSunR * uSunR / (uSunR * uSunR + sd * sd);
        col += uSunCol * lit * 1.8;
        float step_ = dens * dl / sMax;
        L += T * col * step_ * 2.4;
        T *= exp(-step_ * 0.85);
      }
    }
    t += dl;
  }
  float gain = uBright * lit * inside * 1.0;
  vec3 rgb = L * gain;
  /* absorption held short of black, and scaled with the knob so turning
     the sky down takes the lanes with the light */
  float alpha = (1.0 - T) * 0.16 * inside * clamp(uBright * 1.4, 0.0, 1.0);
  gl_FragColor = vec4(rgb, alpha);
}`;function d_(){return new E.ShaderMaterial({uniforms:{uNoise:{value:ku()},uBright:{value:1},uTime:{value:0},uSunV:{value:new E.Vector3(0,0,-1e9)},uSunCol:{value:new E.Color(1,.85,.6)},uSunR:{value:900}},vertexShader:l_,fragmentShader:c_,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:E.CustomBlending,blendSrc:E.OneFactor,blendDst:E.OneMinusSrcAlphaFactor,blendSrcAlpha:E.OneFactor,blendDstAlpha:E.OneMinusSrcAlphaFactor})}let h_=`
varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,u_=`
precision highp float;
uniform float uBright; uniform vec3 uN; uniform vec3 uX; uniform vec3 uY;
uniform vec4 uGal[6]; uniform vec4 uGalU[6];
varying vec3 vDir;
${Tm}
void main(){
  vec3 d = normalize(vDir);
  float b = dot(d, uN);                       // sine of galactic latitude
  float x = dot(d, uX), y = dot(d, uY);
  float lon = atan(y, x);
  /* the band: a gaussian in latitude, narrower toward the anticentre, and
     lumpy along its length */
  float wid = 0.13 + 0.07 * (0.5 + 0.5 * x);
  float band = exp(-b * b / (2.0 * wid * wid)) + 0.25 * exp(-b * b / (2.0 * 0.32 * 0.32));
  float lump = n3(vec3(lon * 2.2, b * 9.0, 1.7));
  float lump2 = n3b(vec3(lon * 5.0, b * 18.0, 4.1));
  band *= 0.45 + 0.55 * lump + 0.25 * lump2;
  /* the bulge toward the centre */
  float bulge = pow(max(x, 0.0), 6.0) * exp(-b * b / (2.0 * 0.20 * 0.20)) * 0.55;
  /* the rift: one side only, wandering, and it takes the light away */
  float rw = 0.038 + 0.030 * n3(vec3(lon * 3.0, 2.3, 8.8));
  float rift = exp(-pow((b - 0.015 * (lump2 - 0.5) * 2.0) / rw, 2.0)) * smoothstep(-0.2, 0.6, y);
  float light = (band + bulge) * (1.0 - 0.55 * rift);
  vec3 col = vec3(0.58, 0.54, 0.50) * light * 0.34;
  /* a few galaxies: an elliptical gaussian on each one's tangent plane, a
     warm core in a cool disc */
  for (int i = 0; i < 6; i++) {
    vec3 g = uGal[i].xyz; float s = uGal[i].w;
    float dd = dot(d, g);
    if (dd > 0.9) {
      vec3 off = d - g * dd;
      vec3 u = uGalU[i].xyz; vec3 v = cross(g, u);
      float px = dot(off, u) / s, py = dot(off, v) / (s * uGalU[i].w);
      float r2 = px * px + py * py;
      float disc = exp(-r2 * 2.6);
      float core = exp(-r2 * 26.0);
      col += vec3(0.50, 0.58, 0.82) * disc * 0.22 + vec3(1.0, 0.86, 0.66) * core * 0.55;
    }
  }
  gl_FragColor = vec4(col * uBright * 1.4, 1.0);
}`;function f_(){Bl(lr);let n=[],a=[];for(let m=0;m<6;m++){let h=new E.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();h.addScaledVector(wi,-h.dot(wi)*.6).normalize();let y=new E.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);y.addScaledVector(h,-y.dot(h)).normalize(),n.push(new E.Vector4(h.x,h.y,h.z,.01+Math.random()*.016)),a.push(new E.Vector4(y.x,y.y,y.z,.28+Math.random()*.55))}let l=new E.Vector3(0,1,0);Math.abs(wi.y)>.9&&l.set(1,0,0),l.addScaledVector(wi,-l.dot(wi)).normalize();let c=new E.Vector3().crossVectors(wi,l).normalize(),u=new E.ShaderMaterial({uniforms:{uNoise:{value:ku()},uBright:{value:1},uN:{value:wi.clone()},uX:{value:l},uY:{value:c},uGal:{value:n},uGalU:{value:a}},vertexShader:h_,fragmentShader:u_,side:E.BackSide,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:E.AdditiveBlending});lr=new E.Mesh(new E.SphereGeometry(zl*1.08,48,24),u),lr.frustumCulled=!1,lr.renderOrder=-20,bt.add(lr)}let p_=`
attribute float aSize; attribute float aPhase;
uniform vec3 uCam; uniform float uTime; uniform float uBox;
varying float vA;
void main(){
  vec3 drift = vec3(sin(aPhase * 6.28 + uTime * 0.11), cos(aPhase * 4.1 + uTime * 0.07), sin(aPhase * 2.7 - uTime * 0.09)) * 4.0;
  vec3 p = mod(position + drift - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float z = -mv.z;
  float px = aSize * 220.0 / max(1.0, z);
  gl_PointSize = clamp(px, 0.7, 3.2);
  /* fade at the near plane and at the far wall of the box, so nothing pops */
  vA = smoothstep(1.5, 18.0, z) * smoothstep(uBox * 0.55, uBox * 0.22, length(p - uCam)) * clamp(px / 1.6, 0.35, 1.0);
  gl_Position = projectionMatrix * mv;
}`,m_=`
uniform float uBright;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  if (r > 1.0) discard;
  float a = (1.0 - r * r) * vA * uBright;
  gl_FragColor = vec4(vec3(0.72, 0.80, 0.92) * a, a);
}`;function g_(){Bl(Zr);let n=720,a=340,l=new Float32Array(n*3),c=new Float32Array(n),u=new Float32Array(n);for(let y=0;y<n;y++)l[y*3]=(Math.random()-.5)*a,l[y*3+1]=(Math.random()-.5)*a,l[y*3+2]=(Math.random()-.5)*a,c[y]=.6+Math.random()*1.6,u[y]=Math.random();let m=new E.BufferGeometry;m.setAttribute("position",new E.BufferAttribute(l,3)),m.setAttribute("aSize",new E.BufferAttribute(c,1)),m.setAttribute("aPhase",new E.BufferAttribute(u,1));let h=new E.ShaderMaterial({uniforms:{uCam:{value:new E.Vector3},uTime:{value:0},uBox:{value:a},uBright:{value:.5}},vertexShader:p_,fragmentShader:m_,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:E.AdditiveBlending});Zr=new E.Points(m,h),Zr.frustumCulled=!1,Zr.renderOrder=6,bt.add(Zr)}function Lm(n){Bl(li);let a=Math.max(900,n*1.15),l=16,c=90,u=[];for(let A=0;A<l;A++){let D=Math.random()*C,O=a*.2+Math.pow(Math.random(),.75)*a,j=Math.random()*C;u.push({x:Math.cos(D)*O,y:(Math.random()-.5)*a*.34,z:Math.sin(D)*O,w:a*(.08+Math.random()*.16),h:a*(.08+Math.random()*.1),e1x:Math.cos(j),e1z:Math.sin(j),e2x:-Math.sin(j),e2z:Math.cos(j),el:1.35+Math.random()*1.15,ph:Math.random()*C,emission:Math.random()<.72,lit:.55+Math.random()*.75})}let m=new E.InstancedBufferGeometry,h=new E.PlaneGeometry(2,2);m.setAttribute("position",h.getAttribute("position")),m.setAttribute("uv",h.getAttribute("uv")),m.setIndex(h.getIndex());let y=new Float32Array(l*3),w=new Float32Array(l*3),T=new Float32Array(l*3),L=new Float32Array(l*4);u.forEach((A,D)=>{y[D*3]=A.x,y[D*3+1]=A.y,y[D*3+2]=A.z,w[D*3]=A.e1x,w[D*3+1]=0,w[D*3+2]=A.e1z,T[D*3]=A.w*A.el*.85,T[D*3+1]=A.w*.95,T[D*3+2]=A.h*1.15,L[D*4]=A.ph,L[D*4+1]=A.emission?1:0,L[D*4+2]=A.lit,L[D*4+3]=Math.random()}),m.setAttribute("iCenter",new E.InstancedBufferAttribute(y,3)),m.setAttribute("iE1",new E.InstancedBufferAttribute(w,3)),m.setAttribute("iAxes",new E.InstancedBufferAttribute(T,3)),m.setAttribute("iSeed",new E.InstancedBufferAttribute(L,4)),m.instanceCount=l,li=new E.Mesh(m,d_()),li.frustumCulled=!1,li.renderOrder=-2,bt.add(li)}let Rm=186,v_=352,x_=`
varying vec3 vC; varying float vA; varying float vF;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r2 = dot(d, d) * 4.0;
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.0) * (1.0 - r2) * vA;
  a += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 512.0;
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vC, a);
}`;function y_(){let n=sr(700,0,0,!1);return n.fragmentShader=x_,n.needsUpdate=!0,n}function w_(){Bl(cr);let n=9,a=170,l=[],c=.3+Math.random()*.45;for(let m=0;m<n;m++){let h;if(m<n-2){let D=.1+Math.random()*.45,O=new E.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);O.addScaledVector(wi,-O.dot(wi)).normalize(),h=wi.clone().multiplyScalar(Math.cos(D)).addScaledVector(O,Math.sin(D)).normalize()}else h=new E.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();let y=new E.Vector3(0,1,0);Math.abs(h.y)>.9&&y.set(1,0,0);let w=new E.Vector3().crossVectors(h,y).normalize(),T=new E.Vector3().crossVectors(h,w).normalize(),L=[],A=Math.random()<.55?Math.random()<.35?2:1:0;for(let D=0;D<A;D++)L.push({at:.18+Math.random()*.64,w:.045+Math.random()*.075,d:.45+Math.random()*.42});l.push({e1:w,e2:T,e3:new E.Vector3().crossVectors(w,T),a0:Math.random()*C,span:1.1+Math.random()*1.9,hue:Rm+(v_-Rm)*R(c+(Math.random()-.5)*.3,0,1),dh:(Math.random()-.5)*26,skew:.55+Math.random()*1.3,wf:[1.6+Math.random()*2.2,4.1+Math.random()*3.5],wp:[Math.random()*C,Math.random()*C],lanes:L,lit:.55+Math.random()*.9,thick:.055+Math.random()*.1})}let u=new E.Vector3;cr=Pa(n*a,(m,h,y,w,T)=>{let L=l[m/a|0],A=m%a/a,D=L.a0+(A-.5)*L.span,O=(Math.random()+Math.random()+Math.random()-1.5)*.8,j=zl*(.86+Math.random()*.1);u.copy(L.e1).multiplyScalar(Math.cos(D)).addScaledVector(L.e2,Math.sin(D)).addScaledVector(L.e3,O*L.thick).normalize().multiplyScalar(j),h[m*3]=u.x,h[m*3+1]=u.y,h[m*3+2]=u.z;let W=Math.sin(Math.pow(A,L.skew)*Math.PI),B=Math.exp(-O*O*.9),ee=1;for(let J=0;J<L.lanes.length;J++){let fe=L.lanes[J],_e=(A-fe.at)/fe.w;ee*=1-fe.d*Math.exp(-_e*_e)}y[m]=(1500+Math.random()*900)*(.55+B*.75)*(zl/14e3);let ae=.62+.24*Math.sin(A*L.wf[0]*Math.PI+L.wp[0])+.14*Math.sin(A*L.wf[1]*Math.PI+L.wp[1]);T[m]=.17*(.9+Math.random()*.2)*ae*L.lit*W*ee*(.25+B);let P=1+(1-ee)*.55;ar((L.hue+L.dh*(A-.5)+360)%360,(.15+Math.random()*.13)*P,.38+Math.random()*.14).toArray(w,m*3)},y_()),cr.name="veil",cr.renderOrder=-1,Nu()}function Nu(){cr&&cr.material.uniforms&&(cr.material.uniforms.uBright.value=z.vei)}Am(1600),Lm(1600),w_(),f_(),g_();function fs(n){let a=2166136261;for(let l=0;l<n.length;l++)a^=n.charCodeAt(l),a=Math.imul(a,16777619)>>>0;return a>>>0}let b_=n=>n*n*(3-2*n),Cd=n=>n&&n.lkey?N(n.lkey,n.larg):n?n.label:"\u2014",__=`
/* A hash with no transcendental in it. The crater field below evaluates this
   up to thirty times per fragment, and a sin() there is the difference
   between a moon that costs nothing and a moon that costs the frame. */
float wH(vec3 p){
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
/* One hash, three uses. Three separate ones read better and cost three times
   as much inside a loop that is already the most expensive thing here; the
   components are correlated and nothing in the picture can tell. */
vec3 wH3(vec3 p){ float h = wH(p); return fract(vec3(h, h * 13.71, h * 57.29)); }
float wNoise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wH(i),              wH(i + vec3(1,0,0)), f.x),
                 mix(wH(i + vec3(0,1,0)), wH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(wH(i + vec3(0,0,1)), wH(i + vec3(1,0,1)), f.x),
                 mix(wH(i + vec3(0,1,1)), wH(i + vec3(1,1,1)), f.x), f.y), f.z);
}
/* Three octaves and two, rather than one function with a count. Every one of
   these is eight hashes, and every one of them is paid on every fragment of
   every body in the vault \u2014 the first draft asked for four octaves four
   times over on one branch and took a laptop's integrated GPU from fifty
   frames a second to one. Fractal detail is worth exactly as many octaves as
   are visible and not one more. */
float wFbm3(vec3 p){
  float s = 0.0, a = 0.5;
  for (int k = 0; k < 3; k++){ s += a * wNoise(p); p *= 2.07; a *= 0.5; }
  return s * 1.143;
}
float wFbm2(vec3 p){
  float s = wNoise(p) * 0.5 + wNoise(p * 2.07) * 0.25;
  return s * 1.333;
}
float mGlow;       // what this world emits on its own \u2014 see the aurora
float mH;          // the surface's own height, for the relief below
float mWater;      // how much of this fragment is open sea \u2014 see the glint
float mRock;       // 1 on an airless surface \u2014 see the opposition surge
uniform float uDetail;   // SURFACE DETAIL: how far below a pixel to bother
vec3  mTint;       // the folder colour, kept for the light to find
`,Cm={value:1};function Dm(n,a){n.uniforms.uDetail=Cm;let l=a?"attribute vec4 aSurf;":"uniform vec4 aSurf;";n.vertexShader=l+`
varying vec4 vSurf;
varying vec3 vObj;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vSurf = aSurf;
  vObj = normalize(position);`),n.fragmentShader=`varying vec4 vSurf;
varying vec3 vObj;
`+__+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {
    vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
    float dhx = dFdx(mH), dhy = dFdy(mH);
    if (abs(dhx) + abs(dhy) > 1e-7) {
      vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
      float det = dot(dpx, r1);
      vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
      normal = normalize(abs(det) * normal - grad * 0.55);
    }
  }`),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
  {
    vec3 nd = normalize(vObj);
    float sd = vSurf.x;
    vec3 alb;
    mGlow = 0.0; mWater = 0.0; mRock = 0.0;
    /* ---- how much of this world one pixel covers ----
       Taken before anything branches, because a derivative asked for inside
       divergent control flow is undefined \u2014 the rasteriser answers it by
       differencing neighbouring fragments, and neighbours that took the
       other branch have no answer to give.

       On a body filling the screen this is a few thousandths; on one four
       pixels across it is a half. It is the honest measure of how much of
       what is computed below could possibly be seen, and the two expensive
       things here \u2014 the crater field and the third octave of every fractal \u2014
       are skipped once it says they would land inside a pixel. SURFACE
       DETAIL scales the threshold, for a machine that would rather have the
       frame than the grain. */
    float pxo = length(fwidth(nd)) / max(uDetail, 0.05);
    bool fine = pxo < 0.035;
    if (vSurf.w < 0.5) {
      /* ---------------------------------------------------- a giant -------
         Zonal bands, which are not stripes painted on a ball: a giant's
         atmosphere is organised by its own rotation. Coriolis turns
         convection into east-west jets, and what the eye reads is the
         alternation between them \u2014 zones, where gas is rising and the
         ammonia deck sits high and bright, and belts, where it is sinking
         and you are seeing deeper, warmer and darker. Jupiter carries about
         eight of each per hemisphere and Saturn's are the same structure
         under a haze that softens them.

         The jets meander rather than ruling straight lines, so the latitude
         the band pattern is read at is displaced by a turbulence field
         first. That one displacement is also what puts the curls and
         festoons on the boundary between a belt and the zone beside it \u2014
         which is exactly where the shear between two opposed jets is, and
         exactly where every photograph shows them. */
      float turb = wFbm3(nd * 2.6 + sd * 31.0);
      /* Gas has no relief: a cloud deck is not a landscape, and there is
         nothing on a giant for a shadow to fall across. Flat, so the
         derivative below is zero and the normal is left alone. */
      mH = 0.0;
      float lat2 = nd.y + (turb - 0.5) * 0.17;
      /* the bands are not evenly spaced in latitude: they are widest at the
         equator and crowd together toward the poles, because the jets are
         set by the depth of the convecting shell against the local spin and
         both of those change with latitude. The cubic term is that crowding
         and nothing more principled than the right shape for it. */
      float bz = (lat2 + 0.42 * lat2 * lat2 * lat2) * (7.0 + vSurf.y * 5.0);
      float band = sin(bz * 3.0 + vSurf.y * 6.28) * 0.46
                 + sin(bz * 5.1 + 1.7) * 0.33
                 + sin(bz * 9.7 + 3.9) * 0.21;
      float belt = smoothstep(-0.24, 0.24, band);
      alb = mix(vec3(0.44, 0.29, 0.20), vec3(0.90, 0.83, 0.67), belt);
      /* the poles are colder, hazier and bluer \u2014 a hood, not a cap: there is
         no surface up there for ice to sit on */
      alb = mix(alb, vec3(0.38, 0.42, 0.50), smoothstep(0.70, 0.99, abs(nd.y)));
      /* fine shear drawn out along the jets rather than across them */
      if (fine) alb *= 0.88 + 0.24 * wNoise(nd * vec3(9.0, 34.0, 9.0) + sd * 13.0);
      /* One long-lived oval on the bodies whose seed asks for one. A vortex
         caught between two opposed jets is stable for the same reason it is
         there at all: the shear that would tear it apart is what spins it.
         Jupiter's has been turning since somebody first drew it. */
      if (vSurf.y > 0.52) {
        float lonf = atan(nd.z, nd.x) - sd * 6.2831853;
        lonf = atan(sin(lonf), cos(lonf));
        float sq = length(vec2(lonf * 0.40, (nd.y + 0.30 - vSurf.y * 0.34) * 1.9));
        alb = mix(alb, vec3(0.70, 0.33, 0.21), (1.0 - smoothstep(0.05, 0.14, sq)) * 0.85);
      }
      /* Aurorae, and only here. A giant has a magnetic field big enough to
         put a permanent oval of them round each pole, and they are the one
         thing on a world that is visible on the night side because it is not
         reflected light at all \u2014 it is the atmosphere itself emitting where
         the field lines come down. Which is the job the machined shell's lit
         strips were doing, done by something that is actually there. */
      /* On the magnetic axis, which is not the spin axis. Jupiter's is
         about ten degrees off and displaced from the centre besides, so its
         auroral ovals are visibly off-centre \u2014 one of them reaches further
         from the pole than the other. Saturn is the odd one out at under a
         degree, and being the exception is what makes it worth saying that
         the rule is a tilt. Seeded, so a body's ovals are where they are
         every time the vault is opened. */
      float mt = 0.10 + vSurf.y * 0.16;
      float ma = sd * 6.2831853;
      vec3 mag = vec3(sin(mt) * cos(ma), cos(mt), sin(mt) * sin(ma));
      float md = abs(dot(nd, mag));
      float pole = smoothstep(0.86, 0.94, md) * (1.0 - smoothstep(0.94, 0.985, md));
      mGlow = pole * (0.40 + 0.90 * turb);
    } else if (vSurf.w < 1.5) {
      /* ---------------------------------------------------- a world -------
         Land, sea and ice. The split is one threshold on a fractal height
         field, which is the standard way of saying "this surface has been
         eroded" \u2014 and it is why the coastlines come out crenulated at every
         scale rather than smooth at one of them. A coast is a fractal, and
         that is not a figure of speech about it. */
      float hgt = wFbm3(nd * 1.7 + sd * 47.0);
      vec3 sea = mix(vec3(0.018, 0.050, 0.125), vec3(0.045, 0.135, 0.255),
                     smoothstep(0.28, 0.47, hgt));
      float det = wNoise(nd * 6.0 + sd * 3.0);
      vec3 land = mix(vec3(0.19, 0.25, 0.13), vec3(0.42, 0.35, 0.22), det);
      land = mix(land, vec3(0.54, 0.49, 0.36), smoothstep(0.60, 0.76, hgt));
      float shore = smoothstep(0.465, 0.515, hgt);
      alb = mix(sea, land, shore);
      /* Ice where it is cold, which is the poles *and* the high ground, and
         the line between them wanders \u2014 because what it follows is a
         temperature contour over terrain and not a parallel. */
      /* Land has relief and water does not, which is the whole of why a
         coastline reads: the sea is a level surface by definition and the
         ground behind it is not. Squared above the shoreline so the
         mountains are where the land is highest rather than everywhere. */
      float above = max(hgt - 0.49, 0.0);
      mH = above * above * 2.6 + det * 0.05;
      float cold = abs(nd.y) + (hgt - 0.5) * 0.34 + (det - 0.5) * 0.20;
      float ice = smoothstep(0.66, 0.83, cold);
      alb = mix(alb, vec3(0.82, 0.86, 0.90), ice);
      /* and weather over the lot of it. A world with air has cloud on
         somewhere near two thirds of it at any moment, and cloud is most of
         what makes its albedo the 0.31 it is. */
      float cld = smoothstep(0.48, 0.67, wFbm2(nd * 2.9 + sd * 71.0)) * 0.78;
      alb = mix(alb, vec3(0.90, 0.92, 0.95), cld);
      /* Where there is open sea to catch the star: not under cloud, not
         under ice, and not on land. A specular highlight off water is the
         one thing on a world that is genuinely mirror-like, and it is the
         reason every photograph of an ocean from orbit has a blazing patch
         in it exactly opposite the sun. */
      mWater = (1.0 - shore) * (1.0 - ice) * (1.0 - cld);
    } else {
      /* ----------------------------------------------------- a rock -------
         Craters, and the sizes of them come out of a power law. The
         size-frequency distribution of impact craters is the most-measured
         thing about any airless surface \u2014 many small, few large, a straight
         line on a log-log plot \u2014 so the radius drawn for each cell of the
         field is a power of a uniform rather than a uniform. What that
         produces is a handful of basins with fine pitting between them,
         which is what an airless surface looks like; an even field of
         equal circles is what it never looks like.

         Nearest in units of its *own* radius rather than in distance, so a
         large crater further off still wins over a small one nearby. That is
         what "the big one is on top of the small ones" means, and getting it
         the other way round gives a surface where nothing ever overlaps. */
      vec3 cp = nd * (2.4 + vSurf.z * 0.34);
      vec3 ci = floor(cp), cf = fract(cp);
      vec3 half8 = step(vec3(0.5), cf);
      /* Two above the largest crater radius means every distance test comes
         out as no crater, which is the right answer once a crater is smaller
         than the pixel that would have to show it. The maria below are not
         skipped: those are the size of the body and are the last thing to
         go. What is dropped is never the shape of the world, only detail
         finer than the picture can hold \u2014 a rule the generated worlds this
         replaced could not keep, which is why they were taken out. */
      float q = 2.0;
      if (fine) {
        for (int x = 0; x < 2; x++)
        for (int y = 0; y < 2; y++)
        for (int z = 0; z < 2; z++) {
          vec3 g = vec3(float(x), float(y), float(z)) - 1.0 + half8;
          vec3 o = wH3(ci + g + sd * 27.0);
          float u = o.x * o.y;
          float R = 0.13 + 0.37 * u * u;
          q = min(q, length(g + o - cf) / R);
        }
      }
      /* the bowl is shadowed and the rim is fresh material thrown up out of
         it, so one is darker than the ground and the other brighter */
      float bowl = 1.0 - smoothstep(0.0, 0.92, q);
      float rim  = smoothstep(0.78, 0.97, q) * (1.0 - smoothstep(0.97, 1.14, q));
      /* ---- and the shape of it ----
         A crater drawn as a change of colour is a stain. What the eye
         actually recognises is the shading on a bowl and the shadow under a
         rim, so the profile below is a height and the normal is bent by it:
         a floor well under the plain, a wall climbing to a rim raised above
         it, and the ejecta blanket falling away outside. That is the
         measured profile of a simple crater, and it is why a terminator
         crossing a cratered surface is the most legible thing in astronomy.
         The fine term is regolith \u2014 the metre of broken rock every airless
         surface is buried under, because nothing has ever swept it away. */
      float grain = fine ? wNoise(nd * 11.0 + sd * 5.0) : 0.5;
      mH = fine ? (1.0 - bowl) * 0.72 + rim * 0.55 + grain * 0.06 : 0.0;
      alb = vec3(0.128) * (0.80 + 0.40 * grain);
      alb *= 1.0 - bowl * 0.42;
      /* a fresh rim is excavated rock that has not been darkened by four
         billion years of space weathering yet, and it is genuinely brighter
         than the plain \u2014 Copernicus and its rays against the mare */
      alb += vec3(0.085) * rim;
      /* and the maria: low ground flooded long ago and darker than the
         highlands around it, which is the other half of every bare surface
         anyone has ever looked at */
      alb *= 1.0 - smoothstep(0.54, 0.63, wFbm3(nd * 1.6 + sd * 61.0)) * 0.45;
      mRock = 1.0;
    }
    /* The folder colour is what the legend promises, and a world still has
       to say which system it belongs to. It rides as a tint over the world's
       own albedo rather than as the paint \u2014 a third of the way, which is
       enough to tell two systems apart at a glance and not enough to turn a
       giant's belts into a monochrome. The rest of the folder's identity is
       carried where it always was: in the halo, and in the lit gradient
       below. */
    /* ---- and the folder's colour is not applied here ----
       Which looks like an omission and is the opposite of one. A body's
       folder colour already arrives as the colour of the *light*: the star
       that lights it is its own folder's star and carries that folder's hue
       \u2014 see starLit, and the note there about a planet's day side matching
       the thing lighting it. Tinting the albedo as well would count one fact
       twice, and multiplying an albedo by a saturated cyan does not tint it
       anyway: it deletes the red channel, which takes a giant's cream and
       brown to grey-green and a rock's grey to navy.

       So the division is the one every photograph makes. What a surface owns
       is its albedo. What a system owns is its light. */
    mTint = diffuseColor.rgb;
    diffuseColor.rgb = alb;
  }`),n.fragmentShader=n.fragmentShader.replace("#include <output_fragment>",`  {
    vec3 nn2 = normalize(normal);
    float dp = dot(nn2, sDir);
    float day = smoothstep(-0.45, 0.85, dp);
    float lit = day * day * sInt * vStarCol.a;
    outgoingLight += mix(mTint, vStarCol.rgb, 0.34) * sTint * lit * 0.17;
    float edge = pow(1.0 - max(dot(nn2, normalize(vViewPosition)), 0.0), 4.0);
    outgoingLight += mix(mTint, vec3(1.0), 0.45) * edge * smoothstep(-0.15, 0.6, dp)
                     * sInt * vStarCol.a * 0.85;
    if (mWater > 0.01) {
      vec3 hv = normalize(sDir + normalize(vViewPosition));
      float sp = pow(max(dot(nn2, hv), 0.0), 120.0);
      outgoingLight += vStarCol.rgb * sTint * sp * mWater * sInt * vStarCol.a * 1.35;
    }
    if (mRock > 0.5) {
      float ph = dot(sDir, normalize(vViewPosition));
      outgoingLight *= 1.0 + 0.95 * exp(-(1.0 - ph) * 55.0);
    }
  }
  outgoingLight += mix(vec3(0.42, 0.52, 1.0), vec3(1.0, 0.42, 0.62), 0.22)
                   * mGlow * 0.85;
#include <output_fragment>`)}let Fm=[.068,.006,0],ps=null,ms=null,bi=null,Dd=null;function M_(){bi=new Float32Array(Math.max(1,H)*4),Dd=new Uint8Array(Math.max(1,H));for(let n=0;n<H;n++){let a=fs((be[n]?be[n].p:"")+"#r"),l=xt&&xt[n]&&xt[n].kind==="moon"?1:0;Dd[n]=l;let c=l?.2:1;bi[n*4]=((a&255)/255-.5)*.62*c,bi[n*4+1]=((a>>>8&255)/255-.5)*.42*c,bi[n*4+2]=(a>>>16&1023)/1024*6.2831853,bi[n*4+3]=48e-6*Math.pow(Math.max(.5,et[n]||3)/4,.38)}}let Pm=new E.Euler;function km(n,a){if(!bi||n<0||n>=H)return a.set(0,0,0,1),a;let l=Dd&&Dd[n]?bi[n*4+2]+(Fi?Fi[n]:0):bi[n*4+2]+tn*bi[n*4+3];return Pm.set(bi[n*4],l,bi[n*4+1]),a.setFromEuler(Pm)}function Nm(n,a,l){let c=be[n]||{},u=fs((c.p||"")+"#m");a[l]=(u&4095)/4096,a[l+1]=(u>>>12&1023)/1024;let m=Math.log(1+(c.inb|0))*1.55+Math.log(1+(c.w||0)/120)*.7;a[l+2]=5+Math.min(9,Math.round(m*1.4))+(u>>>22&3);let h=xt&&xt[n]?xt[n].kind:"wiki";a[l+3]=h==="moon"||h==="spiral"||h==="shell"?2:m>=3.6?0:1}let gs=`
#ifdef USE_INSTANCING
attribute float aSeed;
attribute vec3 aCore;
attribute vec3 aEdge;
attribute float aAlpha;
#endif
uniform vec3 uCore; uniform vec3 uEdge;
varying vec3 vN; varying vec3 vE; varying vec3 vQ;
/* the raw object position, which the chromosphere and the prominences read:
   they compile against this same vertex shader and want the sphere's own
   coordinate rather than the seeded one the photosphere samples at */
varying vec3 vP;
varying vec3 vCore; varying vec3 vEdge;
varying float vSeed; varying float vA;
void main(){
  vP = position;
  vec3 p = normalize(position);
#ifdef USE_INSTANCING
  vSeed = aSeed; vCore = aCore; vEdge = aEdge; vA = aAlpha;
#else
  vSeed = 0.0; vCore = uCore; vEdge = uEdge; vA = 1.0;
#endif
  /* about the spin axis, so what changes between two stars is which side of
     itself each is showing and not where its equator is */
  float ca = cos(vSeed * 6.2831853), sa = sin(vSeed * 6.2831853);
  vQ = vec3(p.x * ca - p.z * sa, p.y, p.x * sa + p.z * ca);
#ifdef USE_INSTANCING
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  /* the instance carries the rotation, so the outward direction has to go
     through it before the normal matrix \u2014 and the scale is uniform on every
     one of these, which is what lets the same mat3 serve for both */
  vN = normalize(normalMatrix * mat3(instanceMatrix) * p);
#else
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  /* the geometry is a sphere about its own origin, so the outward direction
     is the position \u2014 no dependence on whatever normals the subdivision left */
  vN = normalize(normalMatrix * p);
#endif
  vE = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,Iu=`
float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i),                 hash(i + vec3(1,0,0)), f.x),
                 mix(hash(i + vec3(0,1,0)),    hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)),    hash(i + vec3(1,0,1)), f.x),
                 mix(hash(i + vec3(0,1,1)),    hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++){ s += a * noise(p); p *= 2.03; a *= 0.5; }
  return s;
}
/* the star turns, and the things that belong to the star turn with it: the
   spots, the streamers, the loops. Granulation does not \u2014 it boils in place.

   And it does not turn as one piece. A star is a gas, so there is nothing to
   make one latitude keep step with another, and the Sun's equator goes round
   in 24.5 days while its poles take 34. The law is measured and fitted:

     Omega(phi) = A + B sin\xB2phi + C sin\u2074phi

   with A = 14.713, B = -2.396, C = -1.787 degrees a day (Snodgrass and
   Ulrich, 1990). Divided through by A that is the factor below, one at the
   equator and 0.716 at the pole.

   This is not a detail. Differential rotation is *why* a star has spots at
   all: it drags the frozen-in magnetic field round faster at the equator
   than at the poles, winding a poloidal field into a toroidal one turn by
   turn until the tubes are strong enough to become buoyant and break the
   surface, which is what a sunspot is. Drawing spots on a rigidly rotating
   ball is drawing the effect without the cause \u2014 and it also looks wrong,
   because the one thing a long timelapse of the Sun shows is the high
   latitudes falling behind. */
float omega(float y){
  float s2 = y * y;
  return 1.0 - 0.1629 * s2 - 0.1215 * s2 * s2;
}
vec3 spin(vec3 q, float a){
  float c = cos(a), s = sin(a);
  return vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c);
}
vec3 spinDiff(vec3 q, float a){ return spin(q, a * omega(q.y)); }`,Ou=`
uniform float uTime;
/* ---- how brightly this star burns, which is not the same as how opaque ----
   SYSTEM GLOW used to arrive as the disc's alpha, and a star turned down that
   way does not get dimmer: it gets see-through, and the nebula behind it
   comes up through the photosphere. What alpha is for here is the legend \u2014
   a system switched off has to be able to take its star with it \u2014 and what
   brightness is for is brightness. */
uniform float uBright;
/* fed by the vertex shader from a uniform on the hub and from an instanced
   attribute on every folder star \u2014 see SUN_V */
varying vec3 vCore; varying vec3 vEdge;
varying float vSeed; varying float vA;
varying vec3 vN; varying vec3 vE; varying vec3 vQ;
float sT;
${Iu}
void main(){
  /* 137 is only a number with no factors in common with anything below:
     what it has to do is put two stars at different points of their own
     cycles rather than at the same one. */
  sT = uTime + vSeed * 137.0;
  vec3 uCore = vCore, uEdge = vEdge;
  /* mu, the cosine between the surface and the line of sight: 1 in the middle
     of the disc, 0 at the limb */
  float mu = clamp(dot(normalize(vN), normalize(vE)), 0.0, 1.0);
  /* The linear law, I(mu) = 1 - u(1 - mu), which is what limb darkening is
     actually measured and tabulated as; u is near 0.6 for our own sun in
     visible light and is pushed to 0.80 here because this disc is a few
     hundred pixels across rather than half a degree of sky.

     A power law was tried first \u2014 pow(mu, 0.55) \u2014 and it is the wrong shape.
     mu is not the radius: it is sqrt(1 - r\xB2), so it stays above 0.85 across
     the whole inner half of the disc and then falls off a cliff. Any function
     of mu that is gentle near 1 therefore puts the entire visible gradient
     into the last few per cent of the radius, and the disc reads flat with a
     thin dark ring \u2014 which is exactly what it did. Linear in mu spends the
     gradient across the face, where it can be seen. */
  float ld = 1.0 - 0.80 * (1.0 - mu);

  /* Granulation, drawn as the *lanes* and not as the cells.

     Convection on a star is a honeycomb: rising gas fills almost the whole
     surface and it is bright, and the thin network of cooler gas sinking back
     down between the cells is dark. So the face is mostly light with a dark
     web on it \u2014 and taking the noise field directly gives the opposite
     impression, broad bright blobs next to broad dark blobs of the same size,
     which reads as a bruised moon. That is what the first attempt looked like.

     A level set of a noise field \u2014 the places where it passes through its own
     middle \u2014 is a set of thin closed curves, and a field of them is exactly
     that honeycomb, for one noise call. Granulation also turns over in place
     rather than being carried round, so the sample point drifts through the
     field instead of the sphere spinning under it.

     The width of the level set and how dark it goes are the two numbers that
     decide whether this is granulation or brain coral: a wide, high-contrast
     lane is a vein, and the first pass at these had both. Thin and shallow. */
  /* already unit, already turned to this star's own longitude */
  vec3 q = vQ;
  /* Domain warp, which is the difference between a honeycomb and granulation.
     A level set of an unwarped noise field gives cells that are all the same
     size and all the same roundness, and a regular tiling on a star is as
     much of a tell as the wireframes were. Displacing the sample point by a
     slower copy of the same field stretches the cells along the flow, so they
     come out uneven, elongated near the lanes they are draining into, and
     never twice alike.

     The amplitude is small and the warp field is nearly as fine as the thing
     it is warping, and both numbers had to come down to get there. A warp
     that is broad and strong does not distort cells, it *transports* them:
     the level set stops closing into a honeycomb and turns into long
     meandering veins across the whole face \u2014 marble, which is the same
     failure as the brain coral by another route. Warping by a shade under a
     cell's own width is the most that still reads as a cell. */
  vec3 w = vec3(noise(q * 9.0 + vec3(0.0, sT * 0.031, 0.0)),
                noise(q * 9.0 + vec3(19.3, 0.0, sT * 0.026)),
                noise(q * 9.0 + vec3(0.0, 7.7, sT * 0.023))) - 0.5;
  vec3 qg = q + w * 0.075;
  /* Frequency is the difference between granulation and a net. Seventeen
     cells across the sphere is about ten across the disc, and ten cells the
     width of a fingernail apiece are not granules \u2014 they are a pattern, and
     the eye reads a pattern as decoration on a ball rather than as the ball's
     own material. The real ratio is nearer a thousand granules across the
     disc; the two scales here go as fine as the noise can be sampled per
     fragment without sparkling, which lands the primary web at a size the eye
     reads as texture and not as motif. */
  float g1 = noise(qg * 34.0 + vec3(0.0, sT * 0.055, 0.0));
  float g2 = noise(qg * 74.0 - vec3(sT * 0.080, 0.0, sT * 0.050));
  /* Supergranulation: the same honeycomb three times the size and a fifth of
     the contrast. The photosphere has both, on scales an order apart, and one
     scale alone is what makes a procedural surface read as a texture \u2014 the
     eye finds the repeat because there is only one thing to find. */
  float g0 = noise(qg * 6.2 + vec3(sT * 0.013, 0.0, 0.0));
  float lane  = 1.0 - smoothstep(0.0, 0.11, abs(g1 - 0.5));
  /* The finest scale is dropped along the limb rather than drawn there. At a
     grazing angle a whole cell falls inside one fragment, and sampling a
     high-frequency field per pixel across that is not detail, it is a band of
     sparkle that crawls as the camera moves \u2014 the classic shimmer, and the
     more so under bloom. Fading it out with mu costs nothing that can be
     seen: the limb is where the darkening owns the picture anyway. */
  float fine  = (1.0 - smoothstep(0.0, 0.15, abs(g2 - 0.5)))
              * smoothstep(0.0, 0.28, mu);
  float super = 1.0 - smoothstep(0.0, 0.27, abs(g0 - 0.5));
  /* a slow unevenness across the whole face, so the web is not a uniform
     texture laid over a uniform ball */
  float broad = noise(q * 3.4 + vec3(sT * 0.020, 0.0, sT * 0.030));
  float cell = 1.03 - 0.19 * lane - 0.06 * fine - 0.045 * super
                    + 0.10 * (broad - 0.5);

  /* ---- sunspots ----
     The one feature of the sun a person can name without being an astronomer,
     and the disc had none. They are not scattered at random: they belong to
     two bands either side of the equator \u2014 the poles never have them and the
     equator itself rarely does \u2014 and each is a dark umbra inside a lighter,
     visibly *fibrous* penumbra. The penumbra is what makes a spot read as a
     hole in a boiling surface rather than as a smudge on a ball, so it gets
     its own high-frequency break-up. A slow rotation carries them, which is
     also the only cue on screen that the star is turning at all. */
  vec3 qr = spinDiff(q, sT * 0.021);
  float lat  = abs(qr.y);
  /* ---- the butterfly ----
     The two bands are not fixed. A cycle opens with spots appearing around
     thirty degrees either side of the equator and closes with the last of
     them at eight, and there are most of them halfway through \u2014 plot
     latitude against time for a century and the result is a row of wings,
     which is what the diagram has been called since Maunder drew it in
     1904. Both halves of that are here: the band walks down toward the
     equator over the cycle, and the number of spots rises and falls with
     it, to almost nothing at minimum.

     The clock is compressed, and it has to be said plainly. This star
     already turns in about half an hour rather than in twenty-seven days,
     so every period on it is a compression; the cycle is compressed harder
     still, to some fourteen rotations rather than a hundred and forty
     eight, because a butterfly that took three days of real time to open
     would be a constant nobody could ever catch moving. */
  float cyc  = fract(sT * 0.00024);
  float c0   = mix(0.52, 0.14, cyc);
  float amp  = 0.06 + 0.94 * pow(sin(cyc * 3.14159265), 1.4);
  float bl   = (lat - c0) / 0.155;
  float band = exp(-bl * bl) * amp;
  float grp  = fbm(qr * 2.7 + vec3(0.0, sT * 0.004, 0.0));
  float pen  = smoothstep(0.545, 0.640, grp) * band;
  float umb  = smoothstep(0.605, 0.665, grp) * band;
  pen *= 0.72 + 0.42 * noise(qr * 44.0);

  /* ---- faculae ----
     Bright patches that show only near the limb \u2014 they lie in the magnetic
     network, in the lanes, and they are visible there and not in the middle
     of the disc because at a shallow angle you are seeing down the side of a
     hot wall. Which means the same term that darkens the edge has something
     brightening it, and that quarrel across the limb is a good part of why a
     photograph of the sun does not look like an airbrushed ball. */
  float fac = lane * (1.0 - smoothstep(0.05, 0.62, mu)) * (1.0 - clamp(pen, 0.0, 1.0));

  /* The colour follows the *angle*, not the brightness. Mixing by the lit
     value instead made every dark lane in the middle of the disc go amber, as
     though the cool gas were somewhere other than where it is: the limb is
     cooler because you are seeing a shallower layer there, and a lane is
     dimmer because the gas in it is sinking. Two different facts, and only one
     of them is about temperature. */
  vec3 tint = mix(uEdge, uCore, pow(mu, 0.85));
  /* a spot is cooler gas, so it goes the way the limb goes and then further:
     down the same amber into rust. Tinting rather than only darkening is what
     stops it looking like a grey sticker. */
  tint = mix(tint, tint * vec3(0.94, 0.60, 0.34), clamp(pen, 0.0, 1.0));

  /* The middle of the disc is meant to clip and the rest of it is not. A star
     should saturate somewhere \u2014 that is what makes it read as a source rather
     than as a lit ball \u2014 but at 1.16, with the old flat falloff, it saturated
     everywhere and every term above was computed and thrown away by the
     clamp.

     1.14 rather than 1.22, now that there is something to lose. The extra
     stop bought nothing but a wider white hole in the middle, and it took the
     granulation, the faculae and the near edge of every spot with it \u2014 the
     terms are all multiplicative, so anything past the clamp is not "bright",
     it is simply not drawn. The disc still saturates; it just does it over
     the inner quarter instead of the inner half. */
  float v = ld * cell * 1.14;
  /* An umbra is about a fifth of the photosphere's brightness, and the floor
     here says so rather than letting the two terms drive it to black: a spot
     that reaches zero is a hole punched in the star, and the thing that makes
     one look real is that you can still see it is made of the same gas. */
  v *= clamp(1.0 - 0.55 * pen - 0.30 * umb, 0.15, 1.0);
  v += fac * 0.30;
  /* a system switched off in the legend has to be able to take its star
     with it, and an opaque disc cannot be dimmed */
  if (vA < 0.003) discard;
  gl_FragColor = vec4(pow(clamp(tint * v * uBright, 0.0, 1.0), vec3(0.4545)), vA);
}`,Im=`
uniform vec3 uCol; uniform float uAmt; uniform float uTime;
varying vec3 vN; varying vec3 vE; varying vec3 vP;
${Iu}
void main(){
  vec3 q = normalize(vP);
  float f = 1.0 - abs(dot(normalize(vN), normalize(vE)));
  /* Spicules. The chromosphere is not a layer, it is a forest \u2014 hundreds of
     thousands of jets standing off the limb, each a few hundred kilometres
     across and each lasting minutes. Drawn as an even ring it comes out as a
     pencil line round the disc, which is the one shape it never has. Breaking
     the alpha with a fast, fine field turns that line into a fringe, and the
     motion is quick because a spicule's whole life is quick. */
  float sp = 0.70 + 0.54 * noise(q * 42.0 + vec3(0.0, uTime * 0.34, 0.0));
  float a = pow(f, 3.4) * uAmt * sp;
  if (a < 0.002) discard;
  gl_FragColor = vec4(pow(uCol * (0.55 + f * 0.75), vec3(0.4545)), a);
}`,S_=`
uniform vec3 uCol; uniform float uAmt; uniform float uTime;
varying vec3 vN; varying vec3 vE; varying vec3 vP;
${Iu}
void main(){
  float f = 1.0 - abs(dot(normalize(vN), normalize(vE)));
  float ring = smoothstep(0.66, 0.99, f);
  if (ring < 0.003) discard;
  /* the same shear the spots ride, because a prominence is held out along
     the same field the shear is winding up \u2014 the two would drift apart
     within one rotation if only one of them knew about it */
  vec3 qr = spinDiff(normalize(vP), uTime * 0.021);
  float m = fbm(qr * 3.3 + vec3(0.0, uTime * 0.010, 0.0));
  float loop = smoothstep(0.600, 0.760, m);
  /* fibrous along its length, the way a loop is a bundle of threads */
  loop *= 0.50 + 0.80 * noise(qr * 26.0 + vec3(uTime * 0.09, 0.0, 0.0));
  float a = ring * loop * uAmt;
  if (a < 0.003) discard;
  gl_FragColor = vec4(pow(uCol * (0.90 + ring * 0.90), vec3(0.4545)), a);
}`;(function(){let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d"),u=.255,m=we=>.0532*Math.pow(we,-2.5)+1.425*Math.pow(we,-7)+2.565*Math.pow(we,-17),h=.32,y=Math.pow(m(1),h),w=Math.pow(m(1/u),h),T=[[9,.7,.42],[13,2.3,.3],[17,4.1,.2],[23,1.2,.13]],L=c.createImageData(256,256),A=L.data;for(let we=0;we<256;we++){let Ee=(we+.5)/256*2-1;for(let Pe=0;Pe<256;Pe++){let We=(Pe+.5)/256*2-1,Ze=Math.sqrt(We*We+Ee*Ee),le=(we*256+Pe)*4;if(Ze>=1){A[le+3]=0;continue}let Me=Math.max(1,Ze/u),Ae=(Math.pow(m(Me),h)-w)/(y-w);if(!(Ae>0)){A[le+3]=0;continue}let Oe=Math.atan2(Ee,We),nt=0;for(let Ht=0;Ht<T.length;Ht++){let zt=Math.cos(Oe*T[Ht][0]+T[Ht][1]);nt+=T[Ht][2]*(zt>0?zt*zt*zt*zt*zt*zt:0)}let $e=Math.min(1,Math.max(0,(Me-1.04)/.85));Ae*=1+$e*(nt*1.9-.42);let st=Math.min(1,Math.max(0,(Ze-.84)/.16));Ae*=1-st*st*(3-2*st);let ut=Math.round(Math.min(1,Math.max(0,Ae))*242);if(!ut){A[le+3]=0;continue}let It=Math.min(1,(Me-1)/1.6);A[le]=255,A[le+1]=Math.round(246+It*6),A[le+2]=Math.round(228+It*26),A[le+3]=ut}}c.putImageData(L,0,0);let D=new E.CanvasTexture(l);D.minFilter=E.LinearFilter,Gn=new E.Sprite(new E.SpriteMaterial({map:D,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:E.AdditiveBlending,opacity:.85})),Gn.scale.setScalar(260),Gn.renderOrder=2,Gn.visible=!1,bt.add(Gn);let O=512,j=document.createElement("canvas");j.width=j.height=O;let W=j.getContext("2d"),B=W.createImageData(O,O),ee=B.data,ae=O/2,P=10/(14*14*14)+5/(14*14)+.0025,J=10/(.9*.9*.9)+5/(.9*.9)+.0025-P;for(let we=0;we<O;we++)for(let Ee=0;Ee<O;Ee++){let Pe=(Ee-ae)/ae,We=(we-ae)/ae,Ze=Math.sqrt(Pe*Pe+We*We),le=0;if(Ze<1){let Ae=Math.max(.315,Ze*14);le=(($e=>10/($e*$e*$e)+5/($e*$e)+.0025)(Ae)-P)/J,le=le>0?Math.pow(le,.42):0,le+=.03*Math.exp(-Math.pow((Ze-.46)*7,2));let nt=Math.min(1,Math.max(0,(Ze-.8)/.2));le*=1-nt*nt*(3-2*nt)}let Me=(we*O+Ee)*4;ee[Me]=255,ee[Me+1]=240-Math.min(88,Ze*92),ee[Me+2]=214-Math.min(150,Ze*168),ee[Me+3]=Math.max(0,Math.min(255,le*255))|0}W.putImageData(B,0,0);let fe=new E.CanvasTexture(j);fe.minFilter=E.LinearFilter,Fn=new E.Sprite(new E.SpriteMaterial({map:fe,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:E.AdditiveBlending,opacity:0})),Fn.scale.setScalar(600),Fn.renderOrder=4,Fn.visible=!1,bt.add(Fn);let _e=256,Ce=document.createElement("canvas");Ce.width=Ce.height=_e*2;let ie=Ce.getContext("2d");ie.translate(_e,_e);let Re=46;for(let we=0;we<Re;we++){let Ee=we/Re*C,Pe=(Math.sin(we*2.31)+Math.sin(we*.73)+Math.sin(we*5.7)*.4)/2.4,We=_e*(.34+.62*Math.pow(Math.abs(Pe),.85)),Ze=.01+.02*Math.abs(Math.sin(we*1.7)),le=ie.createLinearGradient(0,0,Math.cos(Ee)*We,Math.sin(Ee)*We);le.addColorStop(0,"rgba(255,240,205,0.42)"),le.addColorStop(.22,"rgba(255,206,138,0.16)"),le.addColorStop(.6,"rgba(255,164,86,0.045)"),le.addColorStop(1,"rgba(255,140,60,0)"),ie.fillStyle=le,ie.beginPath(),ie.moveTo(0,0),ie.lineTo(Math.cos(Ee-Ze)*We,Math.sin(Ee-Ze)*We),ie.lineTo(Math.cos(Ee)*We*1.04,Math.sin(Ee)*We*1.04),ie.lineTo(Math.cos(Ee+Ze)*We,Math.sin(Ee+Ze)*We),ie.closePath(),ie.fill()}let ye=new E.CanvasTexture(Ce);ye.minFilter=E.LinearFilter,$n=new E.Sprite(new E.SpriteMaterial({map:ye,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:E.AdditiveBlending,opacity:.6})),$n.scale.setScalar(420),$n.renderOrder=2,$n.visible=!1,bt.add($n)})();let vs=null;function E_(){if(vs)return vs;let n=256,a=document.createElement("canvas");a.width=a.height=n;let l=a.getContext("2d"),c=l.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return[[0,0],[.543,0],[.547,.16],[.6,.2],[.67,.24],[.676,.72],[.72,.95],[.775,.86],[.82,.97],[.856,.88],[.862,.1],[.886,.08],[.894,.66],[.94,.61],[.973,.56],[.9765,.06],[.98,.58],[.997,.44],[1,0]].forEach(([m,h])=>c.addColorStop(m,`rgba(255,255,255,${h})`)),l.fillStyle=c,l.fillRect(0,0,n,n),vs=new E.CanvasTexture(a),vs.minFilter=E.LinearFilter,vs}function Bu(n,a){let l=new E.MeshBasicMaterial(Object.assign({color:16777215,transparent:!0,opacity:1},n));return l.onBeforeCompile=c=>{c.vertexShader=`attribute float aAlpha;
varying float vStarA;
`+(a?`varying float vFres;
`:"")+c.vertexShader.replace("void main() {",`void main() {
	vStarA = aAlpha;`),a&&(c.vertexShader=c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
	vec3 sNrm = normal;
#ifdef USE_INSTANCING
	sNrm = mat3( instanceMatrix ) * sNrm;
#endif
	vFres = 1.0 - abs( dot( normalize( normalMatrix * sNrm ),
	                       normalize( -mvPosition.xyz ) ) );`)),c.fragmentShader=`varying float vStarA;
`+(a?`varying float vFres;
`:"")+c.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec4 diffuseColor = vec4( diffuse, opacity * vStarA );
	if ( diffuseColor.a < 0.002 ) discard;`+(a?`
	float sHot = pow( 1.0 - vFres, 0.55 );
	diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), sHot );
	diffuseColor.rgb *= 1.0 + sHot * sHot * 1.9;`:""))},l.customProgramCacheKey=()=>a?"starHot":"starAlpha",l}let bn=null;function A_(){if(bn)return bn;let n=768,a=n/2,l=.4,c=l*(46/22),u=document.createElement("canvas");u.width=u.height=n;let m=u.getContext("2d"),h=m.createImageData(n,n),y=h.data,w=new Float32Array(n*n*3),T=1e-6,L=(ae,P)=>Math.exp(-(ae*ae)/(2*P*P)),A=ae=>ae<0?0:ae>1?1:ae,D=(ae,P)=>Math.max(.34,.78+.46*(.54*Math.sin(ae*1+P)+.29*Math.sin(ae*2.3+P*1.7+1.1)+.17*Math.sin(ae*4.1-P*.9+2.7))),O=(ae,P)=>.7+.3*D(ae,P),j=(ae,P)=>.84+.22*Math.sin(ae*17+P*41)+.13*Math.sin(ae*31-P*23+2),W=[0,0,0],B=(ae,P)=>{if(ae=A(ae),W[0]=1,W[1]=.4+.6*A((ae-.02)/.38),W[2]=.14+.86*A((ae-.1)/.48),P){let J=A((ae-.66)/.34);W[0]-=.74*J,W[1]-=.24*J}return W};for(let ae=0;ae<n;ae++){let P=(ae-a)/a;for(let J=0;J<n;J++){let fe=(J-a)/a,_e=Math.sqrt(fe*fe+P*P);if(_e>=1)continue;let Ce=(ae*n+J)*3,ie=0,Re=0,ye=0,we=(Ae,Oe)=>{ie+=Ae*Oe[0],Re+=Ae*Oe[1],ye+=Ae*Oe[2]},Ee=Math.atan2(P,fe),Pe=_e>1e-4?-P/_e:0,We=D(Ee,0),Ze=j(Ee,_e),le=_e-l;{let Ae=.0155*(.8+.38*D(Ee,2.2)),Oe=L(le,Ae)*(le<0?.34:1);le>0&&(Oe+=.17*Math.exp(-le/.14)),Oe*=.46*We*Ze,Oe>.002&&we(Oe,B((le+.016)/.052,!1))}{let Ae=L(le,.019)*Math.pow(A(Pe),5)*.6*We;Ae>.002&&we(Ae,B((le+.02)/.062,!1));let Oe=L(le,.025)*Math.pow(A(-Pe),6)*.28*We;Oe>.002&&we(Oe,B((le+.024)/.07,!1))}{let Ae=Math.min(Math.abs(Ee),Math.abs(Math.abs(Ee)-Math.PI)),Oe=Math.abs(Ee)<Math.PI*.5,nt=D(Oe?.6:3.4,1.3),$e=L(Ae,.145)*L(le,.028)*.84*nt;if($e>.002&&we($e,B((le+.02)/.075,!1)),le>0){let st=.4*L(Ae,.082)*Math.exp(-le/.115)*nt;st>.002&&we(st,B(.72+.28*A(le/.2),!0))}}{let Ae=.024+.032*Math.abs(P),Oe=L(fe,Ae)*Math.max(0,1-Math.abs(P)/.94);Oe=Oe*Oe*.92*O(P*3,4.1),Oe>.002&&we(Oe,[1,.93,.77])}{let Ae=L(P,.012)*Math.max(0,1-Math.abs(fe)/.99)*.3*O(fe*2.6,5.7);Ae>.002&&we(Ae,[.93,.97,1])}{let Ae=_e-c,Oe=L(Ae,.024)*(Ae<0?.4:1)*.2*D(Ee,3.9)*Ze;Oe>.002&&we(Oe,B((Ae+.022)/.068,!1))}{let Ae=Math.hypot(fe,P+c+.55)-.55,Oe=L(Ae,.016)*Math.pow(A(Pe),2.4)*L(fe,.22)*.66*D(1.9,6.3);Oe>.002&&we(Oe,B(A(.5-Ae/.042),!0))}if(ie+Re+ye<1e-4)continue;w[Ce]=ie,w[Ce+1]=Re,w[Ce+2]=ye;let Me=Math.max(ie,Math.max(Re,ye));Me>T&&(T=Me)}}for(let ae=0;ae<n;ae++){let P=(ae-a)/a;for(let J=0;J<n;J++){let fe=(J-a)/a,_e=Math.sqrt(fe*fe+P*P),Ce=(ae*n+J)*3,ie=(ae*n+J)*4,Re=w[Ce],ye=w[Ce+1],we=w[Ce+2],Ee=Math.max(Re,Math.max(ye,we));if(Ee<1e-4)continue;let Pe=Ee/T,We=A((_e-.86)/.14);if(Pe*=1-We*We*(3-2*We),Pe<.0016)continue;let Ze=1/Ee;y[ie]=Math.min(255,Re*Ze*255)|0,y[ie+1]=Math.min(255,ye*Ze*255)|0,y[ie+2]=Math.min(255,we*Ze*255)|0,y[ie+3]=Math.max(0,Math.min(255,Pe*255))|0}}m.putImageData(h,0,0);let ee=new E.CanvasTexture(u);return ee.minFilter=E.LinearFilter,bn=new E.Sprite(new E.SpriteMaterial({map:ee,transparent:!0,depthWrite:!1,depthTest:!1,blending:E.AdditiveBlending,opacity:0})),bn.scale.setScalar(600),bn.renderOrder=5,bn.visible=!1,bt.add(bn),bn}function Om(){if(qt=new E.Group,bt.add(qt),mu=new E.Group,qt.add(mu),tm=[],Ne.length){let h=Ne.length,y=new E.IcosahedronGeometry(1,4),w=new E.IcosahedronGeometry(1.42,2),T=new E.RingGeometry(2.2,2.235,128),L=new E.RingGeometry(2.86,2.882,128),A=new Float32Array(h),D=new Float32Array(h*3),O=new Float32Array(h*3);ud=new Float32Array(h).fill(1),fd=new Float32Array(h).fill(1),pd=new Float32Array(h).fill(1),md=new Float32Array(h).fill(1),y.setAttribute("aAlpha",new E.InstancedBufferAttribute(ud,1)),y.setAttribute("aSeed",new E.InstancedBufferAttribute(A,1)),y.setAttribute("aCore",new E.InstancedBufferAttribute(D,3)),y.setAttribute("aEdge",new E.InstancedBufferAttribute(O,3)),w.setAttribute("aAlpha",new E.InstancedBufferAttribute(fd,1)),T.setAttribute("aAlpha",new E.InstancedBufferAttribute(pd,1)),L.setAttribute("aAlpha",new E.InstancedBufferAttribute(md,1)),ms=new E.ShaderMaterial({vertexShader:gs,fragmentShader:Ou,uniforms:{uTime:{value:0},uBright:{value:1},uCore:{value:new E.Color(1,1,1)},uEdge:{value:new E.Color(1,1,1)}},transparent:!0,depthWrite:!0}),Bo=new E.InstancedMesh(y,ms,h),Ma=new E.InstancedMesh(w,Bu({side:E.BackSide,blending:E.AdditiveBlending,depthWrite:!1}),h),Sa=new E.InstancedMesh(T,Bu({side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1}),h),Ea=new E.InstancedMesh(L,Bu({side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1}),h),[Bo,Ma,Sa,Ea].forEach(W=>{W.instanceMatrix.setUsage(E.DynamicDrawUsage),W.frustumCulled=!1,mu.add(W)});let j=1;Ne.forEach(W=>{(W.n|0)>j&&(j=W.n|0)}),Ne.forEach((W,B)=>{W.si=B,W.sR=W.R||(W.tier===0?8:5),W.sx=0,W.sy=0,W.rz=Math.random()*C,W.rx=Math.PI/2-(W.tier?.1:.36);let ee=Math.log(1+(W.n|0))/Math.log(1+j),ae=3400+ee*ee*3600;W.temp=ae,A[B]=(fs(W.key||String(B))&4095)/4096;let P=Da(ae),J=Da(ae*.762);D[B*3]=P[0],D[B*3+1]=P[1],D[B*3+2]=P[2],O[B*3]=J[0],O[B*3+1]=J[1],O[B*3+2]=J[2];let fe=Su(ae);W.starCol=new E.Color(fe[0],fe[1],fe[2]),Ma.setColorAt(B,W.color),Sa.setColorAt(B,W.color),Ea.setColorAt(B,W.color),W.op0={core:1,shell:.055,ring:.115,ring2:.055,glow:W.tier===0?1.05:.58},W.vis=1,tm.push(W)}),[Bo,Ma,Sa,Ea].forEach(W=>{W.instanceColor&&(W.instanceColor.needsUpdate=!0)})}Oo=null,tr=new E.Mesh(new E.IcosahedronGeometry((Ci||1200)+120,3),new E.MeshBasicMaterial({color:4216427,wireframe:!0,transparent:!0,opacity:.016,blending:E.AdditiveBlending,depthWrite:!1,side:E.DoubleSide})),tr.scale.y=.68,tr.visible=H>0,qt.add(tr),jr=function(){if(!H||!er.length)return null;let y=er[er.length-1]*1.35,w=128,T=12,L=[],A=[],D=[.3,.62,.85],O=(ee,ae,P,J,fe,_e)=>{L.push(ee,0,ae,P,0,J),A.push(D[0]*fe,D[1]*fe,D[2]*fe,D[0]*_e,D[1]*_e,D[2]*_e)},j=er.slice();j.push(y),j.forEach((ee,ae)=>{let P=ae===j.length-1?.11:.2;for(let J=0;J<w;J++){let fe=J/w*C,_e=(J+1)/w*C;O(Math.cos(fe)*ee,Math.sin(fe)*ee,Math.cos(_e)*ee,Math.sin(_e)*ee,P,P)}});for(let ee=0;ee<T;ee++){let ae=ee/T*C,P=Math.cos(ae),J=Math.sin(ae),fe=er[0]*.28;O(P*fe,J*fe,P*y,J*y,.2,.02)}for(let ee=0;ee<36;ee++){let ae=ee/36*C,P=Math.cos(ae),J=Math.sin(ae),fe=ee%9===0?y*.045:y*.018;O(P*y,J*y,P*(y+fe),J*(y+fe),.24,.05)}let W=new E.BufferGeometry;W.setAttribute("position",new E.BufferAttribute(new Float32Array(L),3)),W.setAttribute("color",new E.BufferAttribute(new Float32Array(A),3));let B=new E.LineSegments(W,new E.LineBasicMaterial({vertexColors:!0,transparent:!0,opacity:.85,blending:E.AdditiveBlending,depthWrite:!1}));return B.frustumCulled=!1,B.visible=!!z.grid,qt.add(B),B}();let n=`
varying vec3 vW;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,a=`
uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uCol;
uniform float uR0, uR1, uAmt;
varying vec3 vW;
void main(){
  vec3 rel = vW - uSun;
  float r = length(rel);
  float x = r / uR0;
  /* the radial law, held off the star: inside 0.9 r0 the corona and the
     glare sprite are what a reader sees, and a sheet running to r^-2.3
     under them is a white hole */
  float rad = pow(max(x, 0.35), -2.3);
  float hole = smoothstep(0.30, 1.0, x);
  float edge = 1.0 - smoothstep(uR1 * 0.55, uR1, r);
  vec3 toCam = normalize(uCam - vW);
  vec3 toSun = normalize(uSun - vW);
  /* c = 1: the star is behind the camera, the dust is seen full and lit
     from the front. c = -1: the star is beyond the dust, seen through it. */
  float c = clamp(dot(toCam, toSun), -1.0, 1.0);
  /* Henyey\u2013Greenstein with the scattering angle's cosine, which is -c: the
     light came *from* the star and leaves *toward* the camera */
  float g = 0.55;
  float fwd = (1.0 - g * g) / pow(1.0 + g * g + 2.0 * g * c, 1.5);
  /* the gegenschein: a backscatter peak a few degrees across */
  float back = 0.55 * exp(-(1.0 - c) * 28.0);
  float ph = 0.28 + 0.12 * fwd + back;
  float I = rad * hole * edge * ph * uAmt;
  gl_FragColor = vec4(uCol * I, 1.0);
}`;if(_a=function(){if(!H||!er.length||at<0)return null;let y=er[0]*.34,w=er[er.length-1]*1.15,T=new E.PlaneGeometry(w*2,w*2,1,1);T.rotateX(-Math.PI/2);let L=new E.ShaderMaterial({uniforms:{uSun:{value:new E.Vector3},uCam:{value:new E.Vector3},uCol:{value:new E.Color(1,.9,.76)},uR0:{value:y},uR1:{value:w},uAmt:{value:0}},vertexShader:n,fragmentShader:a,transparent:!0,depthWrite:!1,depthTest:!0,side:E.DoubleSide,blending:E.AdditiveBlending}),A=new E.Mesh(T,L);return A.frustumCulled=!1,A.renderOrder=-2,qt.add(A),A}(),function(){let y=Ne.length;if(!y){Pi=gi=null;return}let w=new Float32Array(y*3),T=new Float32Array(y),L=new Float32Array(y*3),A=new Float32Array(y);Ne.forEach((P,J)=>{P.pos.toArray(w,J*3),P.gz0=P.R*(P.tier===0?17:10),T[J]=P.gz0,A[J]=P.tier===0?.85:.5,P.color.clone().lerp(new E.Color(16777215),.44).toArray(L,J*3)});let D=new E.BufferGeometry;D.setAttribute("position",new E.BufferAttribute(w,3)),D.setAttribute("aSize",new E.BufferAttribute(T,1)),D.setAttribute("aColor",new E.BufferAttribute(L,3)),D.setAttribute("aAlpha",new E.BufferAttribute(A,1)),Ul(D,y),Pi=new E.Points(D,sr(600,.07,.62)),Pi.material.uniforms.uMinPx.value=3.2,Pi.frustumCulled=!1,qt.add(Pi);let O=3,j=new Float32Array(y*O*3),W=new Float32Array(y*O),B=new Float32Array(y*O*3),ee=new Float32Array(y*O);Ne.forEach((P,J)=>{P.hzA=P.oA0*2.7+J*1.9;let fe=P.reachA!==void 0?P.reachA+P.reachB*z.gap:P.reach||120,_e=P.color.clone().lerp(new E.Color(4880584),.22);for(let Ce=0;Ce<O;Ce++){let ie=J*O+Ce;P.pos.toArray(j,ie*3),W[ie]=P.tier===0?fe*(Ce?3.4:5):0,ee[ie]=0,_e.toArray(B,ie*3)}});let ae=new E.BufferGeometry;ae.setAttribute("position",new E.BufferAttribute(j,3)),ae.setAttribute("aSize",new E.BufferAttribute(W,1)),ae.setAttribute("aColor",new E.BufferAttribute(B,3)),ae.setAttribute("aAlpha",new E.BufferAttribute(ee,1)),Ul(ae,y*O),gi=new E.Points(ae,sr(600,0,0)),gi.frustumCulled=!1,gi.renderOrder=-1,qt.add(gi)}(),pt=null,H&&at>=0){let h=et[at];pt=new E.Group;let y=new E.ShaderMaterial({vertexShader:gs,fragmentShader:Ou,uniforms:{uTime:{value:0},uBright:{value:1},uCore:{value:new E.Color().fromArray(Da(6300))},uEdge:{value:new E.Color().fromArray(Da(4800))}}}),w=new E.Mesh(new E.IcosahedronGeometry(h,5),y);pt.add(w);let T=new E.ShaderMaterial({vertexShader:gs,fragmentShader:Im,transparent:!0,depthWrite:!1,blending:E.AdditiveBlending,uniforms:{uCol:{value:new E.Color(16742986)},uAmt:{value:.95},uTime:{value:0}}}),L=new E.Mesh(new E.IcosahedronGeometry(h*1.04,4),T);pt.add(L);let A=new E.ShaderMaterial({vertexShader:gs,fragmentShader:S_,transparent:!0,depthWrite:!1,blending:E.AdditiveBlending,uniforms:{uCol:{value:new E.Color(16738874)},uAmt:{value:2},uTime:{value:0}}}),D=new E.Mesh(new E.IcosahedronGeometry(h*1.18,4),A);pt.add(D);let O=new E.Mesh(new E.IcosahedronGeometry(h*1.55,3),new E.MeshBasicMaterial({color:16764810,transparent:!0,opacity:.085,blending:E.AdditiveBlending,depthWrite:!1,side:E.BackSide}));pt.add(O);let j=3.6+Math.min(2.2,h*.03);pt.userData={surface:w,rim:L,pro:D,halo:O,R:h,lit:j,surfMat:y,rimMat:T,proMat:A},qt.add(pt),Td.intensity=j}Vi=new E.IcosahedronGeometry(1,H>900?2:3),gd=new E.MeshPhongMaterial({emissive:132620,emissiveIntensity:1,shininess:18,specular:725014,flatShading:!1}),gd.extensions={derivatives:!0},gd.onBeforeCompile=h=>{Dm(h,!0),Sm(h,!0)},mn=new E.InstancedMesh(Vi,gd,Math.max(1,H)),mn.count=H,mn.instanceMatrix.setUsage(E.DynamicDrawUsage),mn.frustumCulled=!1,qt.add(mn);for(let h=0;h<H;h++)mn.setColorAt(h,new E.Color(ct[h*3],ct[h*3+1],ct[h*3+2]));mn.instanceColor&&(mn.instanceColor.setUsage(E.DynamicDrawUsage),mn.instanceColor.needsUpdate=!0);{let h=new Float32Array(Math.max(1,H)*4);ps=new Uint8Array(Math.max(1,H));for(let y=0;y<H;y++)Nm(y,h,y*4),ps[y]=h[y*4+3];Vi.setAttribute("aSurf",new E.InstancedBufferAttribute(h,4)),M_()}{Pu=new Array(H),Ol=new Float32Array(Math.max(1,H)),Go=new Float32Array(Math.max(1,H)*4),Vo=new Float32Array(Math.max(1,H)*4),vi=new Float32Array(Math.max(1,H)*4),xd=new Float32Array(Math.max(1,H)),Qn=new Float32Array(Math.max(1,H)*4);let h=new E.Color(16777215),y=new E.Color;for(let T=0;T<H;T++){let L=xt[T],A=null;if(L.kind==="wiki")A=L.anchor;else if(L.kind==="moon"){let D=xt[L.anchorNode];A=D&&D.kind==="wiki"?D.anchor:null}Pu[T]=A,Ol[T]=A?Math.max(20,(A.reach||60)*.55):Math.max(300,(Ci||1600)*.9),A?y.copy(A.starCol||A.color):y.copy(Q1),y.toArray(Vo,T*4),Vo[T*4+3]=L.kind==="wiki"?1:L.kind==="moon"?.18:L.kind==="core"?0:.4,L.kind==="moon"&&(vi[T*4+3]=et[L.anchorNode]||0,xd[T]=A?A.R||6:at>=0?et[at]:34),Ld(T,z.spr,1,Go.subarray(T*4,T*4+4))}let w=new E.InstancedBufferAttribute(Go,4);w.setUsage(E.DynamicDrawUsage),Vi.setAttribute("aStar",w),Vi.setAttribute("aStarCol",new E.InstancedBufferAttribute(Vo,4));{let T=new E.InstancedBufferAttribute(vi,4);T.setUsage(E.DynamicDrawUsage),Vi.setAttribute("aOcc",T),Vi.setAttribute("aOccS",new E.InstancedBufferAttribute(xd,1)),Vi.setAttribute("aRingS",new E.InstancedBufferAttribute(Qn,4))}}nr=new E.BufferGeometry,Sl=new Float32Array(Math.max(1,H)*3),Uo=new Float32Array(Math.max(1,H)),Aa=new Float32Array(Math.max(1,H)*3),vd=new Float32Array(Math.max(1,H)),zo=new Float32Array(Math.max(1,H));for(let h=0;h<H;h++)zo[h]=Uo[h]=et[h]*(xt[h].kind==="core"?16:xt[h].kind==="wiki"?9:7.5),vd[h]=xt[h].kind==="wiki"?.8:xt[h].kind==="core"?1:.58,Aa[h*3]=ct[h*3],Aa[h*3+1]=ct[h*3+1],Aa[h*3+2]=ct[h*3+2];nr.setAttribute("position",new E.BufferAttribute(Sl,3)),nr.setAttribute("aSize",new E.BufferAttribute(Uo,1)),nr.setAttribute("aColor",new E.BufferAttribute(Aa,3)),nr.setAttribute("aAlpha",new E.BufferAttribute(vd,1)),Ul(nr,Math.max(1,H)),nr.setDrawRange(0,H),Ta=new E.Points(nr,sr(600,.06,0)),Ta.material.uniforms.uMinPx.value=1.8,Ta.frustumCulled=!1,qt.add(Ta);let l=40;xi=[];{let h=L=>L!==at&&be[L].k!=="raw"&&(be[L].inb|0)>=3,y=new Map,w=[];for(let L=0;L<H;L++){if(!h(L))continue;w.push(L);let A=be[L].c,D=y.get(A);(D===void 0||(be[L].inb|0)>(be[D].inb|0))&&y.set(A,L)}w.sort((L,A)=>(be[A].inb|0)-(be[L].inb|0));let T=new Set(y.values());w.slice(0,Math.max(1,Math.ceil(w.length*.01))).forEach(L=>T.add(L)),xi=w.filter(L=>T.has(L)).slice(0,l)}if(xi.length){let h=Math.max.apply(null,xi.map(T=>be[T].inb|0)),y=new E.RingGeometry(1,1.8297,128,1),w=new E.MeshBasicMaterial({map:E_(),transparent:!0,opacity:.72,side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1});w.customProgramCacheKey=()=>"vo-ring-shadow",w.onBeforeCompile=T=>{T.vertexShader=`attribute vec4 aRing;
varying vec3 vRP; varying vec3 vRC; varying vec3 vRS; varying float vRR;
`+T.vertexShader,T.vertexShader=T.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vRP = mvPosition.xyz;
  vRC = (modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vRS = (viewMatrix * modelMatrix * vec4(aRing.xyz, 1.0)).xyz;
  vRR = aRing.w;`),T.fragmentShader=`varying vec3 vRP; varying vec3 vRC; varying vec3 vRS; varying float vRR;
`+T.fragmentShader,T.fragmentShader=T.fragmentShader.replace("#include <output_fragment>",`  {
    vec3 L = normalize(vRS - vRC);
    vec3 rel = vRP - vRC;
    float tt = dot(rel, L);
    float sh = 1.0;
    if (tt < 0.0 && vRR > 0.0) {
      float d = length(rel - L * tt);
      sh = 0.07 + 0.93 * smoothstep(vRR * 0.80, vRR * 1.30, d);
    }
    vec3 vw = normalize(-vRP);
    float cth = clamp(dot(-L, vw), -1.0, 1.0);
    float den = 1.3844 - 1.24 * cth;
    float fw = min(0.6156 / max(den * sqrt(max(den, 1e-4)), 0.02), 4.0);
    outgoingLight *= sh * (0.70 + 0.32 * fw);
    diffuseColor.a *= sh;
  }
#include <output_fragment>`)},zn=new E.InstancedMesh(y,w,xi.length),zn.instanceMatrix.setUsage(E.DynamicDrawUsage),zn.frustumCulled=!1,qt.add(zn),Md=[],ss=new Float32Array(xi.length),Dl=new Float32Array(xi.length*4);{let T=new E.InstancedBufferAttribute(Dl,4);T.setUsage(E.DynamicDrawUsage),y.setAttribute("aRing",T)}xi.forEach((T,L)=>{Md.push(new E.Quaternion().setFromEuler(new E.Euler(bi[T*4]+Math.PI*.5,0,0))),ss[L]=1.185+(be[T].inb|0)/h*.135,Qn[T*4]=0,Qn[T*4+1]=Math.cos(bi[T*4]),Qn[T*4+2]=Math.sin(bi[T*4]),Qn[T*4+3]=et[T]*ss[L],zn.setColorAt(L,new E.Color(F(ct[T*3],1,.3),F(ct[T*3+1],1,.3),F(ct[T*3+2],1,.3)))}),zn.instanceColor&&(zn.instanceColor.needsUpdate=!0)}wn=Xe.length,kl=wn>4e3?10:wn>1500?14:24,ld=new Array(wn);for(let h=0;h<wn;h++)ld[h]={ax:0,ay:0,az:0,bx:0,by:0,bz:0,c1x:0,c1y:0,c1z:0,c2x:0,c2y:0,c2z:0,str:0,ty:0,prog:1,zero:!1};Io=new Float32Array(Math.max(1,wn)).fill(1);{let h=Du(Math.max(1,wn),kl);El=h.geo,nm=h.pos,im=h.col,om=h.perStrip,El.setDrawRange(0,wn*h.idxPerStrip),rm=Cu(1),yd=new E.Mesh(El,rm),yd.frustumCulled=!1,qt.add(yd)}am=new Int32Array(Sd),wd=new Int32Array(H);for(let h=0;h<H;h++)wd[h]=h;wd.sort((h,y)=>et[y]-et[h]);{let h=Du(Sd,Ca);Ho=h.geo,gu=h.pos,vu=h.col,y1=h.perStrip,sm=h.idxPerStrip,Ho.setDrawRange(0,0),rs=new E.Mesh(Ho,Cu(1.45)),rs.frustumCulled=!1,qt.add(rs)}Al=new Int32Array(Ar),os=new Float32Array(Ar),xu=new Float32Array(Ar);for(let h=0;h<Ar;h++)Al[h]=Math.floor(Math.random()*Math.max(1,wn)),os[h]=Math.random(),xu[h]=.0024+Math.random()*.005;Tl=new Float32Array(Ar*Tr*3),yu=new Float32Array(Ar*Tr),Ll=new Float32Array(Ar*Tr*3),bd=new Float32Array(Ar*Tr),ir=new E.BufferGeometry,ir.setAttribute("position",new E.BufferAttribute(Tl,3)),ir.setAttribute("aSize",new E.BufferAttribute(yu,1)),ir.setAttribute("aColor",new E.BufferAttribute(Ll,3)),ir.setAttribute("aAlpha",new E.BufferAttribute(bd,1)),Ul(ir,Ar*Tr),Rl=new E.Points(ir,sr(600)),Rl.frustumCulled=!1,Rl.visible=wn>0,qt.add(Rl),Er=new E.Group,Er.visible=!1,qt.add(Er),_d=new E.Mesh(new E.RingGeometry(1,1.02,96),new E.MeshBasicMaterial({color:16758344,transparent:!0,opacity:.85,side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1})),Er.add(_d),rr=new E.Mesh(new E.RingGeometry(1,1.05,48),new E.MeshBasicMaterial({color:6087167,transparent:!0,opacity:.75,side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1})),rr.visible=!1,qt.add(rr),si=new E.Group,si.visible=!1,qt.add(si);let c=10980346;Cl=new E.Mesh(new E.RingGeometry(1,1.045,84),new E.MeshBasicMaterial({color:c,transparent:!0,opacity:.85,side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1})),si.add(Cl),as=new E.Mesh(new E.RingGeometry(1,1.1,64,1,0,C*.34),new E.MeshBasicMaterial({color:c,transparent:!0,opacity:.6,side:E.DoubleSide,blending:E.AdditiveBlending,depthWrite:!1})),si.add(as),La=new E.Mesh(new E.TetrahedronGeometry(1,0),new E.MeshBasicMaterial({color:c,transparent:!0,opacity:.75,blending:E.AdditiveBlending,depthWrite:!1})),si.add(La),or=[],Ne.forEach(h=>{let y=Um(h.code,"#5ce1ff",h.tier===0?22:17,!0);qt.add(y),or.push({sprite:y,get:()=>h.pos,far:(h.tier===0?1.6:2.8)*Math.max(600,(Ci||1200)*.8),cat:h})});let u=220,m=[];for(let h=0;h<H;h++)be[h].k!=="raw"&&m.push(h);m.sort((h,y)=>(be[y].inb|0)-(be[h].inb|0)),m.slice(0,u).forEach(h=>{let y=Um(be[h].n,"#9beaff",12+Math.min(7,be[h].inb*.12));y.material.opacity=0,qt.add(y),or.push({sprite:y,idx:h,far:Math.max(420,(Ci||1200)*.42),node:!0})}),Am(Ci||1600),Lm(Ci||1600),kf(),Gn&&(Gn.visible=H>0,Gn.scale.setScalar(Math.max(120,(et[at]||17)*15))),$n&&($n.visible=H>0,$n.scale.setScalar(Math.max(120,(et[at]||17)*15)*1.62)),Fn&&(Fn.visible=!1,Fn.material.opacity=0),bn&&(bn.visible=!1,bn.material.opacity=0),_u(),Ra(),$r.at=performance.now(),$r.n=0,$r.sum=0,X()}let $r={at:0,n:0,sum:0};function T_(n){if(z.qAuto||!$r.at||H<600||Te.on)return;let a=n-$r.at;a<3e3||($r.sum+=nc,$r.n++,!(a<7e3)&&(z.qAuto=1,$r.sum/$r.n<26&&Sr()!=="fast"?(wl("fast",!0),re(N("q.auto"),6e3)):ce()))}let Uu='"Malgun Gothic","Apple SD Gothic Neo","Yu Gothic UI","Microsoft YaHei UI","Segoe UI",sans-serif',Bm=26,L_=/[가-힯㄰-㆏]/,R_=/[぀-ヿ]/,C_=/[㐀-鿿豈-﫿]/,D_='"Yu Gothic UI","Yu Gothic","Hiragino Sans","Meiryo",'+Uu,F_='"Microsoft YaHei UI","Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Noto Sans SC",'+Uu;function P_(n){return R_.test(n)?{face:D_,dense:!0}:C_.test(n)&&!L_.test(n)?{face:F_,dense:!0}:{face:Uu,dense:!1}}function Um(n,a,l,c){let u=String(n),m=u.length>Bm?u.slice(0,Bm-1)+"\u2026":u,h=P_(m),y=46,w=15,T=Math.round(y*(h.dense?.11:.15)),L=document.createElement("canvas"),A=L.getContext("2d"),D=(h.dense?c?"600 ":"400 ":c?"700 ":"600 ")+y+"px "+h.face,O=c&&"letterSpacing"in A?Math.round(y*.13)+"px":"";O&&(A.letterSpacing=O),A.font=D,L.width=Math.ceil(A.measureText(m).width)+w*2+(O?y*.13:0),L.height=y+w*2,A.font=D,O&&(A.letterSpacing=O),A.textBaseline="middle",A.lineJoin="round",A.miterLimit=2;let j=L.height/2;A.shadowColor=a,A.shadowBlur=24,A.strokeStyle=a,A.lineWidth=T*.55,A.strokeText(m,w,j),A.shadowBlur=0,A.strokeStyle="rgba(2,7,14,.93)",A.lineWidth=T,A.strokeText(m,w,j),A.fillStyle="#eaf9ff",A.fillText(m,w,j);let W=new E.CanvasTexture(L),B=Lt.capabilities.isWebGL2;W.generateMipmaps=B,W.minFilter=B?E.LinearMipmapLinearFilter:E.LinearFilter,W.magFilter=E.LinearFilter,W.anisotropy=Math.max(1,Math.min(8,Lt.capabilities.getMaxAnisotropy()));let ee=new E.Sprite(new E.SpriteMaterial({map:W,transparent:!0,depthWrite:!1,depthTest:!0,opacity:.9}));return ee.scale.set(l*L.width/L.height,l,1),ee.renderOrder=5,ee}function k_(){qt&&(qt.traverse(n=>{n.geometry&&n.geometry.dispose(),(Array.isArray(n.material)?n.material:n.material?[n.material]:[]).forEach(l=>{l.map&&l.map.dispose();let c=Lr.indexOf(l);c>=0&&Lr.splice(c,1),c=hs.indexOf(l),c>=0&&hs.splice(c,1),c=Il.indexOf(l),c>=0&&Il.splice(c,1),l.dispose()})}),bt.remove(qt),qt=null,Oo=Pi=gi=tr=mn=Ta=yd=Rl=null,jr=_a=null,rs=Ho=gu=vu=null,Er=rr=si=ba=pt=null,Bo=Ma=Sa=Ea=null,ms=null,ud=fd=pd=md=null,zn=null,xi=[],Md=[],ss=null,Dl=null,vs=null,or=[])}let oe={tgt:new E.Vector3(0,0,0),tgtD:new E.Vector3(0,0,0),dist:2400,distD:1250,th:.7,thD:.7,ph:1.06,phD:1.06,roll:0,rollD:0,thV:0,phV:0,aX:0,aY:0,idle:0,follow:-1};function Rr(){oe.idle=0,Et.on=!1}let Et={on:!1,t:0,dur:2,i:-1,d0:0,th0:0,ph0:0,tgt0:new E.Vector3,d1:0,th1:0,ph1:0};function N_(n){n<0||n>=H||(Et.tgt0.copy(oe.tgt),Et.d0=oe.dist,Et.th0=oe.th,Et.ph0=oe.ph,Vn(n),oe.follow=-1,oe.thV=0,oe.phV=0,Et.d1=R(et[n]*9+34,34,900),Et.th1=oe.thD,Et.ph1=oe.phD,Et.i=n,Et.t=0,oe.idle=0,Et.on=!0)}function I_(n){if(!Et.on)return;if(Et.i<0||Et.i>=H){Et.on=!1;return}Et.t+=n;let a=R(Et.t/Et.dur,0,1),l=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2,c=se[Et.i*3],u=se[Et.i*3+1],m=se[Et.i*3+2];oe.tgtD.set(c,u,m),oe.tgt.set(F(Et.tgt0.x,c,l),F(Et.tgt0.y,u,l),F(Et.tgt0.z,m,l));let h=Math.hypot(c-Et.tgt0.x,u-Et.tgt0.y,m-Et.tgt0.z),y=Math.min(h*.35,Et.d0*.6)*Math.sin(Math.PI*a);oe.dist=F(Et.d0,Et.d1,l)+y,oe.distD=oe.dist,oe.th=F(Et.th0,Et.th1,l),oe.thD=oe.th,oe.ph=F(Et.ph0,Et.ph1,l),oe.phD=oe.ph,a>=1&&(Et.on=!1,oe.follow=Et.i,oe.distD=Et.d1)}let xs={th:.62,ph:.95,dist:1250};function O_(){oe.follow=-1,oe.tgtD.set(0,0,0),oe.thD=xs.th,oe.phD=xs.ph,oe.distD=xs.dist,oe.rollD=0,oe.thV=0,oe.phV=0,Rr()}function B_(n){if(oe.follow>=0&&(oe.follow<H?oe.tgtD.set(se[oe.follow*3],se[oe.follow*3+1],se[oe.follow*3+2]):oe.follow=-1),ei===1&&qi<0){let L=R(n>1e-4?.016666666666666666/n:1,.25,4);oe.thV=oe.thV*.45+oe.aX*L*.14,oe.phV=oe.phV*.45+oe.aY*L*.14}else if(oe.thV||oe.phV){oe.thD-=oe.thV*n*60,oe.phD=R(oe.phD-oe.phV*n*60,.12,Math.PI-.12);let L=Math.pow(.045,n);oe.thV*=L,oe.phV*=L,Math.abs(oe.thV)<2e-5&&(oe.thV=0),Math.abs(oe.phV)<2e-5&&(oe.phV=0)}oe.aX=0,oe.aY=0,oe.idle+=n;let a=x.on?2:7,l=x.on?.03:.019;oe.idle>a&&(oe.thD-=n*l*R((oe.idle-a)/4,0,1)),I_(n);let c=1-Math.pow(.0012,n);oe.dist=F(oe.dist,oe.distD,c),oe.th=F(oe.th,oe.thD,c),oe.ph=F(oe.ph,oe.phD,c),oe.roll=F(oe.roll,oe.rollD,c*.7),oe.tgt.lerp(oe.tgtD,c);let u=oe.th,m=oe.ph,h=oe.dist,y=oe.roll,w=Math.sin(m),T=Math.cos(m);if(ke.position.set(oe.tgt.x+h*w*Math.sin(u),oe.tgt.y+h*T,oe.tgt.z+h*w*Math.cos(u)),ke.up.set(Math.sin(y),Math.cos(y),0),ke.lookAt(oe.tgt),mt){let L=p("mindbox").offsetWidth;if(L>1){let A=2*h*Math.tan(ke.fov*Math.PI/360)*ke.aspect;zm.set(1,0,0).applyQuaternion(ke.quaternion).multiplyScalar(A*(L*.5/Math.max(1,o()))),ke.position.add(zm)}}}let zm=new E.Vector3;function U_(n,a,l){oe.thD-=n,oe.phD=R(oe.phD-a,.12,Math.PI-.12),l&&(oe.aX+=n,oe.aY+=a),Rr()}function z_(n){oe.distD=R(oe.distD*n,12,Pl),Rr()}function G_(n,a){let l=new E.Vector3().setFromMatrixColumn(ke.matrix,0),c=new E.Vector3().setFromMatrixColumn(ke.matrix,1),u=oe.distD*.0016;oe.follow=-1,oe.tgtD.addScaledVector(l,-n*u).addScaledVector(c,a*u),Rr()}function zu(){O_(),re("VIEW RESET")}function Fd(n,a){n<0||n>=H||(Vn(n),oe.follow=n,oe.tgtD.set(se[n*3],se[n*3+1],se[n*3+2]),oe.distD=R(et[n]*(a?9:20)+34,34,900),oe.thV=0,oe.phV=0,Rr())}function Gm(){if(!H)return 0;let n=new Float64Array(H);for(let a=0;a<H;a++)n[a]=Math.hypot(se[a*3],se[a*3+1],se[a*3+2]);return n.sort(),H<12?n[H-1]:n[Math.min(H-1,Math.floor(H*.93))]}function ys(){if(!qt)return;Cf(0);let n=Gm();oe.follow=-1,oe.tgtD.set(0,0,0),oe.rollD=0,oe.thD=.62,oe.phD=.95,oe.thV=0,oe.phV=0;let a=Y.on?Y.hole.w:o(),l=Y.on?Y.hole.h:s(),c=Math.max(1,Math.min(2.6,l/Math.max(1,a))),u=S.on?S.fit:x.on?.6:Y.on?.8*c:c,m=(n*1.25+120)*u;Pl=Math.max(bu,m*1.6),_u(),oe.distD=H?R(m,200,Pl):1250,oe.dist=oe.distD*1.35,oe.tgt.set(0,0,0),xs.th=oe.thD,xs.ph=oe.phD,xs.dist=oe.distD,Rr()}let Pd=new E.Vector3,Vm=new E.Vector3,Hm=12,V_=2.2,H_=1.18,Oa=[];function Gu(n,a,l){if(!H)return-1;ke.updateMatrixWorld();let c=o(),u=s(),m=(n*.5+.5)*c,h=(-a*.5+.5)*u,y=u*.5/Math.tan(ke.fov*Math.PI/360);Oa.length=0;let w=9;for(let O=0;O<H;O++){if(Yn[O]<.12)continue;Vm.set(se[O*3]-ke.position.x,se[O*3+1]-ke.position.y,se[O*3+2]-ke.position.z);let j=Vm.length();if(j<.001||(Pd.set(se[O*3],se[O*3+1],se[O*3+2]).project(ke),Pd.z>1))continue;let W=(Pd.x*.5+.5)*c,B=(-Pd.y*.5+.5)*u,ee=Math.hypot(W-m,B-h),ae=Math.max(.6,et[O]*y/j),P=Math.max(ae,et[O]*V_*y/j);if(ee>Math.max(P,Hm))continue;let J=ee<=ae?0:ee<=P?1:2,fe=J===0?j:J===1?ee/P:ee/Hm;J<w&&(w=J),Oa.push(O,J,fe)}if(!Oa.length)return-1;let T=-1,L=1e30,A=-1,D=0;for(let O=0;O<Oa.length;O+=3){if(Oa[O+1]!==w)continue;let j=Oa[O],W=Oa[O+2];W<L&&(L=W,T=j),j===l&&(A=j,D=W)}return A>=0&&A!==T&&D<=L*H_?A:T}let Ke=-1,an=-1,eo="",to=!1,hr=-1,Ba=new Set,ws=new Set;function bs(){return Ba.size>1}function Wm(n){hr=-1,(Ba.size||ws.size)&&(Ba=new Set,ws=new Set,n||re(N("route.clear"))),Ms()}function W_(n,a){if(Ba=new Set,ws=new Set,n<0||a<0||n>=H||a>=H||n===a||!yn)return 0;let l=new Int32Array(H).fill(-1),c=new Uint8Array(H);c[n]=1;let u=[n],m=!1;for(let w=0;w<u.length&&!m;w++){let T=u[w],L=yn[T];L&&L.forEach(A=>{c[A]||(c[A]=1,l[A]=T,u.push(A),A===a&&(m=!0))})}if(!m)return 0;let h=[];for(let w=a;w>=0&&(h.push(w),w!==n);w=l[w]);h.forEach(w=>Ba.add(w));let y=new Set;for(let w=0;w+1<h.length;w++){let T=h[w],L=h[w+1];y.add(T<L?T+":"+L:L+":"+T)}for(let w=0;w<wn;w++){let T=Xe[w],L=T[0],A=T[1];y.has(L<A?L+":"+A:A+":"+L)&&ws.add(w)}return h.length-1}let Gl=new Set,qm=new Set;function Vn(n,a){let l=Ke;if(Ke=n,Gl.clear(),n>=0&&(qm.add(n),n!==l&&!a&&(BM(n),Te.on||Hl(n,1))),oe.follow=mt?-1:n,hr>=0&&n>=0&&n!==hr){let c=W_(hr,n);hr=-1,re(c?N("route.hops",{n:c}):N("route.none"))}n>=0&&yn[n]&&yn[n].forEach(c=>Gl.add(c)),Ms(),mt&&n>=0&&gf(n)}function Xm(){let n=(U.meta.years||[]).filter(Boolean);p("s-nodes").textContent=U.meta.files||0,p("s-edges").textContent=U.meta.edges||0,p("s-sys").textContent=Ne.length;{let a=U.meta.broken|0;p("s-broken").textContent=a;let l=p("r-broken");l.classList.toggle("live",a>0),l.classList.toggle("on",to),l.title=a>0?N("broken.on"):N("broken.none")}p("s-span").textContent=n.length?n[0]+"\u2013"+n[n.length-1]:"\u2014",p("l-cnt").textContent=Ne.length,p("vault-name").textContent=U.meta.vault||"EMPTY SPACE",p("hint").classList.toggle("on",H===0&&!qe),p("b-clear").style.display=H&&!qe?"":"none",Km()}function _s(n){return n.dom==="wiki"?n.key.slice(5):""}function q_(){if(z.legSort!=="p")return Ne;let n=(a,l)=>{let c=_s(a).split("/"),u=_s(l).split("/");for(let m=0;m<Math.min(c.length,u.length);m++){let h=c[m].localeCompare(u[m],void 0,{numeric:!0,sensitivity:"base"});if(h)return h}return c.length-u.length};return Qe.slice().sort(n).concat(Pt)}function Ym(n){return Qe.filter(a=>{let l=_s(a);return l===n||l.startsWith(n+"/")})}function X_(){let n=q_();if(z.legSort!=="p")return n.map(u=>({c:u,depth:0}));let a=new Set(Qe.map(_s)),l=[],c=new Set;return n.forEach(u=>{let m=u.dom==="wiki"?_s(u).split("/").filter(Boolean):[];for(let h=1;h<m.length;h++){let y=m.slice(0,h).join("/");!a.has(y)&&!c.has(y)&&(c.add(y),l.push({hdr:y,depth:h-1}))}l.push({c:u,depth:Math.max(0,m.length-1)})}),l}function jm(){let n=p("legsort");if(!n)return;let a=z.legSort==="p";n.textContent=a?"A\u2013Z":"#",n.title=N(a?"leg.sort.p":"leg.sort.n"),n.classList.toggle("on",a)}function Km(){jm();let n=p("legbody");if(n.innerHTML="",!Ne.length){n.innerHTML='<div style="opacity:.3;font-size:11px;letter-spacing:.14em;padding:8px 0;text-align:center">NO VAULT LOADED</div>';return}let a=z.legSort==="p",l=()=>{let y=new Set(Ne.map(w=>w.key));z.legOff=(Array.isArray(z.legOff)?z.legOff:[]).filter(w=>!y.has(w)).concat(Ne.filter(w=>!w.on).map(w=>w.key)),ce()},c=[],u=()=>c.forEach(y=>y.el.classList.toggle("off",y.g.every(w=>!w.on))),m=y=>{let w=y.some(T=>!T.on);y.forEach(T=>{T.on=w,T.el&&T.el.classList.toggle("off",!w)}),u(),l()},h=(y,w)=>{w>0&&(y.style.paddingLeft=Math.min(w,6)*10+"px")};X_().forEach(y=>{let w=document.createElement("div");if(y.hdr!=null){let O=Ym(y.hdr);w.className="lrow hdr",w.innerHTML='<span class="dot"></span><em>'+ge(y.hdr.split("/").pop())+"</em><i>"+O.reduce((j,W)=>j+W.n,0)+"</i>",h(w,y.depth),w.title=y.hdr+`
`+N("leg.grp"),w.onclick=()=>m(O),c.push({el:w,g:O}),n.appendChild(w);return}let T=y.c,L=_s(T),A=a&&T.dom==="wiki"?Ym(L).filter(O=>O!==T):[];w.className="lrow",w.innerHTML='<span class="dot" style="color:#'+T.color.getHexString()+'"></span><em>'+ge(Cd(T))+"</em>"+(A.length?'<b class="lgrp" title="'+ge(N("leg.grp"))+'">\u25BE</b>':"")+"<i>"+(T.temp?ef(T.temp)+" \xB7 ":"")+T.n+"</i>",a&&L&&h(w,y.depth);let D=T.temp?N("cls.star",{s:ef(T.temp),t:Math.round(T.temp/100)*100}):"";w.title=L?L+(D?`
`+D:""):D,w.classList.toggle("off",!T.on),w.onclick=O=>{if(A.length&&O.target.closest(".lgrp")){m([T].concat(A));return}T.on=!T.on,w.classList.toggle("off",!T.on),u(),l()},n.appendChild(w),T.el=w}),u()}let Vu=14;function Zm(n){let a=[],l=[],c=[];Xe.forEach(([w,T,L])=>{w===n?a.push([T,L]):T===n&&(L===1?c:l).push([w,L])});let u=(w,T)=>{if(!T.length)return"";let L=new Set,A=T.filter(([j])=>!L.has(j)&&L.add(j)),D=([j,W])=>'<a data-i="'+j+'">'+(W===2?"\u2248 ":W===1?"\u2934 ":"\u2192 ")+ge(be[j].n)+"</a>",O=A.slice(Vu);return"<b>"+w+" ("+A.length+")</b>"+A.slice(0,Vu).map(D).join("")+(O.length?'<span class="rest">'+O.map(D).join("")+'</span><u class="more">'+N("insp.more",{n:O.length})+"</u>":"")},m=be[n],h="",y=m.bk|0;if(y>0){let w=m.bn||[],T=w.slice(0,Vu);h='<b class="warn">'+N("insp.broken")+" ("+y+")</b>"+T.map(L=>'<i class="dead">\u2715 '+ge(L)+"</i>").join("")+(w.length>T.length||y>w.length?'<u class="more">'+N("insp.more",{n:y-T.length})+"</u>":"")}return u("OUTBOUND",a)+u("BACKLINKS",l)+u("SOURCE MATERIAL",c)+h}function Jm(n,a){n.querySelectorAll("a").forEach(l=>{l.onclick=()=>a(+l.dataset.i)}),n.querySelectorAll("u.more").forEach(l=>{l.onclick=()=>{let c=l.previousElementSibling;c&&c.classList.contains("rest")&&c.classList.add("on"),l.remove()}})}function Ms(){if(p("insp").style.display=Bf()?"":"none",Ke<0||Ke>=H){p("i-empty").style.display="",p("i-real").style.display="none",p("i-kind").textContent="\u2014";return}let n=be[Ke];p("i-empty").style.display="none",p("i-real").style.display="",p("i-kind").textContent=(n.k==="raw"?"RAW":"WIKI")+(n.d?" \xB7 "+n.d:""),p("i-name").textContent=n.n,p("i-path").textContent=n.p+"   \xB7   "+n.w+" words   \xB7   \u2190"+n.inb+(n.mt?"   \xB7   "+N("insp.touched",{t:L1(n.mt)}):"");{let y=pM(Ke);y&&(p("i-path").textContent+="   \xB7   "+y)}let a=xm(Ke);p("c-pl").textContent=a.links,p("c-mo").textContent=a.moons,p("c-mo2").textContent=a.far,Qm(),p("i-props").innerHTML=(n.pr||[]).slice(0,12).map(y=>"<b>"+ge(y[0])+"</b><s>"+ge(y[1])+"</s>").join(""),p("i-tags").innerHTML=(n.t||[]).slice(0,10).map(y=>'<span class="tag">'+ge(y)+"</span>").join(""),p("i-x").textContent=n.x||N("insp.nobody");let l=p("i-links");l.innerHTML=Zm(Ke),Jm(l,y=>Vn(y));let c=p("i-go"),u=n.n.length>12?n.n.slice(0,12)+"\u2026":n.n;c.textContent=Ye(u),p("i-route").textContent=N(bs()?"insp.route.c":hr>=0?"insp.route.p":"insp.route"),p("i-route").classList.toggle("am",bs()||hr>=0);let m=p("i-core"),h=Ke===at;m.textContent=N(h&&z.coreNote?"insp.core.on":"insp.core"),m.style.display=h&&!z.coreNote?"none":"",p("i-route").style.gridColumn=m.style.display==="none"?"1 / -1":""}function Qm(){let n=p("o-a"),a=p("o-e"),l=p("o-p"),c=p("o-i");if(!n)return;if(Ke<0||Ke>=H||!xt[Ke]||xt[Ke].kind==="core"){n.textContent=a.textContent=l.textContent=c.textContent="\u2014",p("i-orb").classList.add("none");return}p("i-orb").classList.remove("none");let u=xt[Ke],m=u.aNow||u.r0||0;n.textContent=m>=1e3?(m/1e3).toFixed(2)+"k":m.toFixed(0),a.textContent=(u.ecc||0).toFixed(3);let y=(Ml&&hd?Ml[Ke]:m)/(m>1e-4?m:1e-4),w=y<.06?.06:y>6?6:y,T=(u.sp||0)*w*Math.sqrt(w)*z.spd;if(T<=1e-12)l.textContent="\u221E";else{let A=C/T/1e3;l.textContent=A<100?A.toFixed(1)+"s":A<6e3?(A/60).toFixed(1)+"m":(A/3600).toFixed(1)+"h"}Zd(u);let L=Pn[2]*kn[0]-Pn[0]*kn[2];c.textContent=(Math.acos(R(Math.abs(L),0,1))*180/Math.PI).toFixed(1)+"\xB0"}p("i-go").onclick=()=>{Ke<0||Fd(Ke,!0)},p("i-core").onclick=()=>{if(!rh)return;let n=Ke>=0&&Ke!==at?be[Ke].p:"",a=Ke>=0?be[Ke].n:"";z.coreNote=n,ce();let l=ug();try{oh(rh,l)}catch(c){console.error(c),re(N("load.render"))}re(n?N("core.set",{n:a}):N("core.auto"))},p("i-open").onclick=n=>wt(Ke,n),p("i-name").addEventListener("mouseover",n=>{if(!(!Je.hover||Ke<0))try{Je.hover(lt(Ke),n,p("i-name"))}catch(a){console.error("vault-orrery: host preview",a)}});let kd=!1,Vl=0,Ua=[],$m=0,Nd=()=>{$m=performance.now()};g("pointermove",Nd,{passive:!0}),g("pointerdown",Nd,{passive:!0}),g("keydown",Nd,{passive:!0}),g("wheel",Nd,{passive:!0});let Y_=[{label:"MIND MAP",key:"M",run:()=>xf()},{label:"GENESIS",key:"G",run:()=>za()},{label:"RIPPLE",key:"SPACE",run:()=>Wl()},{label:"POSTER",key:"P",run:()=>zd()},{label:"LINK LAYER",key:"L",run:()=>Hu()},{label:"REFERENCE PLANE",key:"X",run:()=>Wu()},{label:"RESET VIEW",key:"R",run:()=>zu()},{label:"SOUND",key:"U",run:()=>Yo(!Se.on)},{label:"GUIDE",key:"?",run:()=>ch()},{label:"OPEN NOTE",key:"O",run:n=>wt(Ke,n),live:()=>yt()&&Ke>=0}];function Id(){kd=!0,p("srch").style.display="block",p("sin").value="",p("sin").focus(),e0("")}function Od(){kd=!1,p("srch").style.display="none"}function j_(n){let a=Ri[n];if(!a)return;z.adv=!0,p("ctl").classList.add("adv"),p("advtog").textContent="\u25BE ADVANCED",hi&&(hi.value=a.label),Ii=a.label.toLowerCase(),$o(),Ki(),ce(),_n();let l=Ga.get(n);if(l){try{l.wrap.scrollIntoView({block:"nearest"})}catch(c){}l.wrap.classList.remove("found"),requestAnimationFrame(()=>l.wrap.classList.add("found")),setTimeout(()=>l.wrap.classList.remove("found"),1600)}}function e0(n){eo=n.trim().toLowerCase();let l=eo;if(Ua=[],l){let c=[];for(let u=0;u<H;u++){let m=be[u];(cd[u]||(m.n+" "+m.p).toLowerCase()).includes(l)&&c.push(u)}c.sort((u,m)=>be[m].inb-be[u].inb),c.forEach(u=>Ua.push({kind:"note",i:u})),Kt.forEach(u=>{(u.label.toLowerCase().includes(l)||u.k.toLowerCase()===l)&&Ua.push({kind:"knob",kn:u})}),Y_.forEach(u=>{u.live&&!u.live()||u.label.toLowerCase().includes(l)&&Ua.push({kind:"act",a:u})})}Vl=0,p("sres").innerHTML=Ua.slice(0,40).map((c,u)=>{let m=u===0?' class="sel"':"";if(c.kind==="note"){let h=be[c.i];return'<div data-k="'+u+'"'+m+">"+ge(h.n)+"<i>"+(h.k==="raw"?"RAW":"WIKI")+(h.d?" "+h.d:"")+"</i></div>"}return c.kind==="knob"?'<div data-k="'+u+'"'+m+">"+ge(c.kn.label)+"<i>"+N("find.knob")+" \xB7 "+c.kn.g.toUpperCase()+"</i></div>":'<div data-k="'+u+'"'+m+">"+ge(c.a.label)+"<i>"+N("find.act")+" \xB7 "+c.a.key+"</i></div>"}).join(""),p("sres").querySelectorAll("div").forEach(c=>{c.onclick=u=>t0(+c.dataset.k,u)})}function t0(n,a){let l=Ua[n];if(l){if(Od(),l.kind==="note"){yt()&&(a.ctrlKey||a.metaKey)?(Vn(l.i),wt(l.i,a)):Fd(l.i,!0);return}eo="",l.kind==="knob"?j_(l.kn.k):l.a.run(a)}}p("sx").addEventListener("click",()=>{eo="",Od()}),p("sin").addEventListener("input",n=>e0(n.target.value)),p("sin").addEventListener("keydown",n=>{if(n.key==="Escape")eo="",Od();else if(n.key==="Enter")n.preventDefault(),t0(Vl,n);else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault(),Vl=R(Vl+(n.key==="ArrowDown"?1:-1),0,Math.min(39,Ua.length-1)),p("sres").querySelectorAll("div").forEach((l,c)=>l.classList.toggle("sel",c===Vl));let a=p("sres").querySelector("div.sel");if(a)try{a.scrollIntoView({block:"nearest"})}catch(l){}}});function Hu(){ds=(ds+1)%cs.length,p("g-layer").textContent=cs[ds].name,re("LINK LAYER \xB7 "+cs[ds].name)}let K_=n=>{let a=new Date(n);return a.getUTCFullYear()+"-"+String(a.getUTCMonth()+1).padStart(2,"0")+"-"+String(a.getUTCDate()).padStart(2,"0")};function Z_(n){let a=0;for(let l=0;l<qo.length;l++)n>=qo[l].u0&&(a=l);return a}function Ss(n){Te.on=!!n&&H>0,Te.on||(Te.play=!1,Te.u=1),p("gen").classList.toggle("on",Te.on),p("b-gen").classList.toggle("am",Te.on),p("dk-gen").classList.toggle("lit",Te.on),Te.on&&(Te.u=0,Te.play=!0,Te.stage=-1,Se.on&&pt&&d0(pt.position.x,pt.position.y,pt.position.z),J_(),Vn(-1),ys()),no(!0),_n()}function Wu(){z.grid=!z.grid,ce(),jr&&(jr.visible=z.grid),re(N(z.grid?"grid.on":"grid.off"))}function za(){if(!H){re(N("need.vault"));return}if(Te.on&&Te.u>=1){Te.u=0,Te.play=!0,no(!0);return}Ss(!Te.on),Te.on&&re(N("gen.play"))}function J_(){let n=p("genmarks");Te.marksFor!==qo&&(n.innerHTML="",qo.forEach((a,l)=>{if(l===0||l===qo.length-1)return;let c=document.createElement("i");c.textContent=a.code,c.style.left=R(a.u0*100,2,96).toFixed(2)+"%",c.dataset.k=l,n.appendChild(c)}),Te.marksFor=qo,n0())}function n0(){let n=p("genmarks");if(!n||!n.offsetWidth)return;let a=[...n.querySelectorAll("i")].reverse(),l=1/0;a.forEach(c=>{c.style.visibility="";let u=c.offsetLeft-c.offsetWidth/2;if(u+c.offsetWidth+8>l){c.style.visibility="hidden";return}l=u})}function no(n){if(!Te.on)return;p("gen-r").value=Math.round(Te.u*1e3),p("gen-play").textContent=Te.play?"\u275A\u275A":"\u25B6",p("gen-spd").textContent=(Te.rate<1?"\xBD":Te.rate)+"\xD7";let a=0,l=0,c=0;for(let m=0;m<H;m++)if(Un[m]<=Te.u){a++;let h=Di[m];h&&h>l&&(l=h)}Ne.forEach(m=>{m.genT<=Te.u&&c++}),p("gen-cnt").textContent=a+" / "+H,p("gen-date").textContent=a===0?"\u2014":(l?K_(l):N("gen.undated"))+"  \xB7  "+N("gen.sys",{n:c});let u=Z_(Te.u);if(u!==Te.stage||n){let m=u!==Te.stage&&Te.stage>=0;if(Te.stage=u,p("gen-ph").textContent=qo[u].code,p("gen-desc").textContent=N(qo[u].k),p("genmarks").querySelectorAll("i").forEach(h=>h.classList.toggle("now",+h.dataset.k===u)),m){let h=p("genstage");h.classList.remove("step"),requestAnimationFrame(()=>h.classList.add("step"))}}}function Q_(n){if(!Te.on||!Te.play)return;let a=Te.u;if(Te.u+=n*Te.rate/Te.playSec,Te.u>=1){Te.u=1,Te.play=!1,no(!0),re(N("gen.done"));return}Ne.forEach(l=>{if(l.genT>a&&l.genT<=Te.u){let c=-1,u=1e9;for(let m=0;m<H;m++)sn[m]===l&&Un[m]<u&&(u=Un[m],c=m);c>=0&&Hl(c,.55)}}),ao%4===0&&no(!1)}p("gen-r").addEventListener("input",n=>{Te.play=!1,Te.u=R(+n.target.value/1e3,0,1),no(!0)}),p("gen-play").onclick=()=>{!Te.play&&Te.u>=.999&&(Te.u=0),Te.play=!Te.play,no(!0)},p("gen-rst").onclick=()=>{Te.u=0,Te.play=!0,no(!0)},p("gen-spd").onclick=()=>{let n=[.5,1,2,4];Te.rate=n[(n.indexOf(Te.rate)+1)%n.length],no(!0)},p("b-gen").onclick=za;let qu=!1,Xu=!1,i0=-1;function $_(){let n=Te.on?R((Te.u-.06)/.26,0,1):1;if(n===i0)return;i0=n;let a=l=>{let c=l&&l.material;c&&(c.userData.op0===void 0&&(c.userData.op0=c.opacity),c.opacity=c.userData.op0*n)};ba&&ba.children.forEach(a),a(Oo),a(tr)}function eM(){if(!Te.on){qu&&ai&&(ai.fill(1),is.fill(0),qu=!1);return}qu=!0;let n=Te.u,a=Te.grow,l=Te.flash;for(let c=0;c<H;c++){let u=Un[c];if(n<u){ai[c]=0,is[c]=0;continue}let m=(n-u)/a;if(m>=1){ai[c]=1;let h=(n-u-a)/l;is[c]=h<1?1:0}else{ai[c]===0&&Te.play&&hf(c,.6);let h=1-Math.pow(1-m,3);ai[c]=.06+.94*h+Math.sin(m*Math.PI)*.26*(1-m*.3),is[c]=1}}}let tM=3,ur=[],Yu=!1;function Hl(n,a){if(n<0||n>=H||!yn)return;let l=new Int16Array(H).fill(-1);l[n]=0;let c=[n],u=0;for(let h=0;h<c.length;h++){let y=c[h],w=yn[y];if(!w)continue;let T=l[y]+1;T>9||w.forEach(L=>{l[L]<0&&(l[L]=T,c.push(L),T>u&&(u=T))})}let m=3.1;ur.length>=tM&&ur.shift(),ur.push({dist:l,src:n,reach:u,age:0,speed:m,life:u/m+.62,gain:a===void 0?1:a})}function r0(){ur.length=0,Jn&&Jn.fill(0)}function nM(n){if(!(!H||!Jn)){if(!ur.length){(Jn[0]||Yu)&&(Jn.fill(0),Yu=!1);return}Jn.fill(0),Yu=!0;for(let a=ur.length-1;a>=0;a--){let l=ur[a];if(l.age+=n,l.age>l.life){ur.splice(a,1);continue}let c=l.age*l.speed,u=1-l.age/l.life,m=l.gain*(.32+.68*u),h=l.dist,y=Se.on&&z.sRip>=.02;y&&!l.hit&&(l.hit=new Uint8Array(H));for(let w=0;w<H;w++){let T=h[w];if(T<0)continue;let L=(T-c)/.62;if(L>2.4||L<-2.4)continue;let A=Math.exp(-L*L)*m/(1+T*.3);A>Jn[w]&&(Jn[w]=A),y&&L<=0&&!l.hit[w]&&T>0&&(l.hit[w]=1,Yn[w]>.12&&hf(w,m/(1+T*.45)))}}}}function Wl(){if(Ke<0){re(N("need.node"));return}Hl(Ke,1),re(N("ripple",{n:be[Ke].n}))}p("i-ripple").onclick=Wl,p("i-route").onclick=()=>{if(bs()||hr>=0){Wm();return}Ke<0||(hr=Ke,re(N("route.pick")),Ms())};let ju=9+Math.random()*8;function iM(n){if(!H||Te.on||(ju-=n,ju>0))return;ju=16+Math.random()*16;let a=-1,l=-1;for(let c=0;c<7;c++){let u=Math.floor(Math.random()*H),m=(yn[u]?yn[u].size:0)*(Yn[u]>.4?1:.1);m>l&&(l=m,a=u)}a>=0&&l>0&&Hl(a,.42)}let Es=52,Ku=42,Zu=Es+1,rM=Zu*2,Rt=new Float32Array(Zu*3),Ot=null,fr=null,io=null,Ju=null,Qu=null,$u=14,Xo=[],ql=0,Bd=new E.Vector3;function oM(){if(!fr){fr=Pa(3,(n,a,l,c,u)=>{l[n]=[26,60,130][n],u[n]=[1,.34,.11][n],c[n*3]=.8,c[n*3+1]=.95,c[n*3+2]=1},sr(700,.25,1,!1)),fr.visible=!1,fr.renderOrder=3;{let n=Du(2,Zu);Ju=n.pos,Qu=n.col,io=new E.Mesh(n.geo,Cu(1)),io.frustumCulled=!1,io.visible=!1,bt.add(io)}}}function o0(n){oM();let a=Math.max(900,(Ci||1200)*1.55),l=n>=0&&n<H?n:-1,c,u;if(l>=0){let m=se[l*3],h=se[l*3+1],y=se[l*3+2],w=Math.atan2(y,m)+(Math.random()-.5)*1.4,T=R(Gm()*.85,400,a);c=new E.Vector3(Math.cos(w)*T,h*.4+(Math.random()-.5)*T*.3,Math.sin(w)*T),u=new E.Vector3(m,h,y).sub(c).multiplyScalar(1/6)}else{let m=Math.random()*C,h=(Math.random()-.5)*.8;c=new E.Vector3(Math.cos(m)*a,Math.sin(h)*a*.55,Math.sin(m)*a),u=new E.Vector3(Math.random()-.5,(Math.random()-.5)*.5,Math.random()-.5).multiplyScalar(a*(.1+Math.random()*.2)).clone().sub(c).normalize().multiplyScalar(a*.052)}Ot={pos:c,vel:u,life:0,R:a,target:l,dusty:.35+Math.random()*.9,trail:[]},fr.visible=!0,io.visible=!0}function As(){Ot=null,fr&&(fr.visible=!1),io&&(io.visible=!1),$u=45+Math.random()*70}function aM(n){if(!H)return;if(!Ot){if(ql>0)ql-=n;else if(Xo.length){let ee=Dn(Xo.shift());if(ee>=0){o0(ee);return}}$u-=n*Math.max(.15,z.spd),$u<=0&&o0(-1);return}let a=Ot.target;if(a>=H){As();return}let l=a>=0?Math.min(.05,n):Math.min(.05,n)*Math.max(0,z.spd);if(Ot.life+=n,l>0){let ee=Ot.pos,ae=Math.max(Ot.R*.05,ee.length()),P=Ot.R*Ot.R*.3;if(Ot.vel.addScaledVector(ee,-P/(ae*ae*ae)*l*(a>=0?.08:1)),a>=0){Bd.set(se[a*3],se[a*3+1],se[a*3+2]);let J=Bd.distanceTo(ee),fe=Ot.vel.length();if(J<Math.max((et[a]||2)*3.5,10)+fe*l*1.5){cM(a);return}Bd.sub(ee).normalize().multiplyScalar(fe),Ot.vel.lerp(Bd,1-Math.pow(.3,l))}ee.addScaledVector(Ot.vel,l),Ot.trail.unshift(ee.clone()),Ot.trail.length>Es+1&&(Ot.trail.length=Es+1)}if(a<0&&Ot.life>6&&Ot.pos.length()>Ot.R*2.1){As();return}if(Ot.life>(a>=0?30:150)){As();return}let c=fr.geometry.attributes.position.array;for(let ee=0;ee<3;ee++)c[ee*3]=Ot.pos.x,c[ee*3+1]=Ot.pos.y,c[ee*3+2]=Ot.pos.z;fr.geometry.attributes.position.needsUpdate=!0;let u=R(Ot.R*.55/Math.max(1,Ot.pos.length()),.25,2.2),m=fr.geometry.attributes.aAlpha.array;m[0]=1*u,m[1]=.34*u,m[2]=.11*u,fr.geometry.attributes.aAlpha.needsUpdate=!0;let h=Ot.trail,y=h.length,w=Ot.dusty,T=ke.position,L=T.x,A=T.y,D=T.z,O=s()*.5/Math.tan(ke.fov*Math.PI/360),W=Math.max(1,T.distanceTo(Ot.pos))/O,B=K1();{let ee=Ot.R*.34*u,ae=Es+1,P=0;for(let ie=0;ie<ae;ie++){let Re=ie*3;if(ie<y){let ye=h[ie],we=ye.length()||1,Ee=ie/Es,Pe=ee*Ee*Ee;Rt[Re]=ye.x+ye.x/we*Pe,Rt[Re+1]=ye.y+ye.y/we*Pe,Rt[Re+2]=ye.z+ye.z/we*Pe,P=ie}else Rt[Re]=Rt[P*3],Rt[Re+1]=Rt[P*3+1],Rt[Re+2]=Rt[P*3+2]}let J=1,fe=.87,_e=.66,Ce=0;for(let ie=0;ie<ae;ie++){let Re=ie*3,ye=ie/Es,we=(ie>0?ie-1:0)*3,Ee=(ie<ae-1?ie+1:ae-1)*3,Pe=ie<y?(1-ye)*(1-ye*.72)*u*1.15*w:0;Ad(Ju,Qu,Ce,Rt[Re],Rt[Re+1],Rt[Re+2],Rt[Ee]-Rt[we],Rt[Ee+1]-Rt[we+1],Rt[Ee+2]-Rt[we+2],Rt[Re]-L,Rt[Re+1]-A,Rt[Re+2]-D,Pe>0?(1.6+13*ye)*B*.5*W:0,J*Pe,fe*Pe,_e*Pe),Ce+=2}}{let ee=Ot.pos,ae=ee.length()||1,P=ee.x/ae,J=ee.y/ae,fe=ee.z/ae,_e=Math.abs(P)<.9?1:0,Ce=Math.abs(P)<.9?0:1,ie=Ce*fe,Re=-_e*fe,ye=_e*J-Ce*P,we=Math.hypot(ie,Re,ye)||1;ie/=we,Re/=we,ye/=we;let Ee=J*ye-fe*Re,Pe=fe*ie-P*ye,We=P*Re-J*ie,Ze=Ot.R*.62*u,le=u*1.25*(1.35-w*.55),Me=Ot.life,Ae=(ut,It)=>{let Ht=Math.sin(ut*7.4+Me*1.9)*.055*ut+Math.sin(ut*3.1-Me*1.1)*.03*ut,zt=Math.sin(ut*5.3-Me*1.5)*.048*ut,Mn=Ze*ut;It[0]=ee.x+P*Mn+(ie*Ht+Ee*zt)*Ze,It[1]=ee.y+J*Mn+(Re*Ht+Pe*zt)*Ze,It[2]=ee.z+fe*Mn+(ye*Ht+We*zt)*Ze},Oe=sM,nt=ut=>.72+.55*Math.abs(Math.sin(ut*9.1+Me*2.3)),$e=Ku+1;for(let ut=0;ut<$e;ut++)Ae(ut/Ku,Oe),Rt[ut*3]=Oe[0],Rt[ut*3+1]=Oe[1],Rt[ut*3+2]=Oe[2];let st=rM;for(let ut=0;ut<$e;ut++){let It=ut*3,Ht=ut/Ku,zt=(ut>0?ut-1:0)*3,Mn=(ut<$e-1?ut+1:$e-1)*3,ea=(1-Ht)*(1-Ht*.55)*le*nt(Ht);Ad(Ju,Qu,st,Rt[It],Rt[It+1],Rt[It+2],Rt[Mn]-Rt[zt],Rt[Mn+1]-Rt[zt+1],Rt[Mn+2]-Rt[zt+2],Rt[It]-L,Rt[It+1]-A,Rt[It+2]-D,(1.1+2.4*Ht)*B*.5*W,.42*ea,.72*ea,1*ea),st+=2}}io.geometry.attributes.position.needsUpdate=!0,io.geometry.attributes.aColor.needsUpdate=!0}let sM=[0,0,0];function a0(){let n=new Map;if(!H||!se)return n;for(let a=0;a<H;a++){let l=be[a];n.set(l.fp||l.p,{x:se[a*3],y:se[a*3+1],z:se[a*3+2],r:et[a]||2,cr:ct[a*3],cg:ct[a*3+1],cb:ct[a*3+2],mt:+l.mt||0,ct:+l.ct||0,n:l.n})}return n}let Xl=6;function s0(n){if(x.on||!n||!H)return;let a=new Set,l=new Map;for(let u=0;u<H;u++){let m=be[u],h=m.fp||m.p;a.add(h);let y=n.get(h),w=+m.mt||0;y?w&&y.mt&&w>y.mt+500&&Xo.push(h):(m.ct&&l.set(+m.ct,h),w&&Xo.push(h))}let c=0;return n.forEach((u,m)=>{a.has(m)||u.ct&&l.has(u.ct)||c++<Xl&&c0(u,"nova")}),Xo.length>6&&(Xo.length=6),c}function lM(){if(x.on||!H||!bl||!Xr)return;let n=-1,a=0;for(let l=0;l<H;l++)Xr[l]>a&&(a=Xr[l],n=l);n<0||Date.now()-a>14*864e5||(Xo.push(lt(n)),ql=2.5)}function cM(n){let a=be[n];c0({x:se[n*3],y:se[n*3+1],z:se[n*3+2],r:et[n]||2,cr:.8,cg:.95,cb:1,n:a?a.n:""},"strike"),Te.on||Hl(n,.9),hf(n,1.3),a&&re(N("ev.comet",{n:a.n})),As(),ql=1.4}let Yl=[],Wi=null,l0=[];function dM(){if(Wi)return;Wi=Pa(Xl,(a,l,c,u,m)=>{c[a]=0,m[a]=0,u[a*3]=u[a*3+1]=u[a*3+2]=1},sr(900,0,1,!1)),Wi.renderOrder=4;let n=new E.RingGeometry(.8,1,72,1);for(let a=0;a<Xl;a++){let l=new E.Mesh(n,new E.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,fog:!1,blending:E.AdditiveBlending,depthWrite:!1,side:E.DoubleSide}));l.visible=!1,l.frustumCulled=!1,l.renderOrder=4,bt.add(l),l0.push(l)}}function c0(n,a){dM(),Yl.length>=Xl&&Yl.shift();let l=a==="nova";Yl.push({x:n.x,y:n.y,z:n.z,r:Math.max(1.5,n.r),t:0,life:l?4.6:1.5,size:l?R(n.r*34,110,460):R(n.r*16,50,200),reach:l?34:9,cr:n.cr,cg:n.cg,cb:n.cb}),l&&(n.n&&re(N("ev.nova",{n:n.n})),d0(n.x,n.y,n.z))}let Ud=new E.Vector3;function hM(n){if(!Wi)return;let a=Wi.geometry.attributes.position.array,l=Wi.geometry.attributes.aSize.array,c=Wi.geometry.attributes.aColor.array,u=Wi.geometry.attributes.aAlpha.array;for(let m=0;m<Xl;m++){let h=Yl[m],y=l0[m];if(!h){u[m]=0,l[m]=0,y.visible=!1;continue}if(h.t+=n,h.t>=h.life){Yl.splice(m,1),m--;continue}let w=h.t/h.life,T=Math.min(1,h.t/.16),L=T*Math.exp(-Math.max(0,h.t-.16)*(5.1/h.life)),A=1-T*.55;a[m*3]=h.x,a[m*3+1]=h.y,a[m*3+2]=h.z,l[m]=h.size*(.55+.45*T),u[m]=L*1.4,c[m*3]=F(h.cr,1,A),c[m*3+1]=F(h.cg,1,A),c[m*3+2]=F(h.cb,1,A);let D=1-Math.pow(1-w,2.2),O=h.r*(2+h.reach*D);y.visible=!0,y.position.set(h.x,h.y,h.z),y.scale.set(O,O,O),y.lookAt(ke.position),y.material.opacity=Math.pow(1-w,1.7)*.85,y.material.color.setRGB(F(h.cr,1,.45),F(h.cg,1,.45),F(h.cb,1,.45))}Wi.geometry.attributes.position.needsUpdate=!0,Wi.geometry.attributes.aSize.needsUpdate=!0,Wi.geometry.attributes.aColor.needsUpdate=!0,Wi.geometry.attributes.aAlpha.needsUpdate=!0}function d0(n,a,l){if(!Se.on||!Se.ctx||z.sRip<.02)return;let c=Se.ctx,u=c.currentTime,m=R(.32*z.sRip,.001,.5),h=c.createGain();h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(m,u+.04),h.gain.exponentialRampToValueAtTime(3e-4,u+2.4);let y=h;try{if(c.createStereoPanner){let W=c.createStereoPanner();Ud.set(n,a,l).project(ke),W.pan.value=Ud.z<1&&Number.isFinite(Ud.x)?R(Ud.x,-1,1)*.72:0,h.connect(W),y=W}}catch(W){y=h}y.connect(Se.bus||Se.master),Se.echo&&y.connect(Se.echo);let w=c.createOscillator();w.type="sine",w.frequency.setValueAtTime(96,u),w.frequency.exponentialRampToValueAtTime(34,u+1.8),w.connect(h),w.start(u),w.stop(u+2.5);let T=c.createBufferSource(),L=Math.floor(c.sampleRate*1.6),A=c.createBuffer(1,L,c.sampleRate),D=A.getChannelData(0);for(let W=0;W<L;W++)D[W]=(Math.random()*2-1)*(1-W/L);T.buffer=A;let O=c.createBiquadFilter();O.type="lowpass",O.frequency.setValueAtTime(900,u),O.frequency.exponentialRampToValueAtTime(70,u+1.6);let j=c.createGain();j.gain.value=.55,T.connect(O),O.connect(j),j.connect(h),T.start(u),T.stop(u+1.7)}function uM(n){hM(n)}function fM(n){let a=be[n],l=xt&&xt[n]?xt[n].kind:"wiki";return l==="core"?null:l==="moon"||l==="spiral"||l==="shell"?"cls.rock":Math.log(1+(a.inb|0))*1.55+Math.log(1+(a.w||0)/120)*.7>=3.6?"cls.giant":"cls.terr"}function ef(n){return n>=6e3?"F":n>=5200?"G":n>=3700?"K":"M"}function pM(n){let a=[],l=fM(n);l&&a.push(N(l)),xi&&xi.indexOf(n)>=0&&a.push(N("cls.ringed"));let c=sn&&sn[n];return c&&c.temp&&a.push(N("cls.star",{s:ef(c.temp),t:Math.round(c.temp/100)*100})),a.join("   \xB7   ")}function zd(){if(!H){re(N("need.vault"));return}let n=p("hud"),a=n.style.display,l=Lt.getPixelRatio(),c=R(Math.round(3840/Math.max(1,o())),1,4);try{n.style.display="none",Lt.setPixelRatio(c),Lt.setSize(o(),s(),!1),ke.aspect=o()/s(),ke.updateProjectionMatrix();let u=s()/(2*Math.tan(ke.fov*Math.PI/360))*c;Lr.forEach(T=>{T.uniforms&&(T.uniforms.uScale.value=u)}),ym(Math.max(1,o()*c),Math.max(1,s()*c)),Ru();let m=Lt.domElement,h=document.createElement("canvas");h.width=m.width,h.height=m.height;let y=h.getContext("2d");y.drawImage(m,0,0);let w=Math.max(11,Math.round(h.height*.014));y.font="500 "+w+"px ui-monospace,Consolas,monospace",y.textBaseline="alphabetic",y.fillStyle="rgba(150,225,255,.62)",y.fillText((U.meta.vault||"VAULT").toUpperCase(),w*1.6,h.height-w*2.6),y.fillStyle="rgba(200,235,255,.30)",y.fillText(H+" NOTES \xB7 "+(U.meta.edges|0)+" LINKS \xB7 "+Ne.length+" SYSTEMS",w*1.6,h.height-w*1.1),h.toBlob(T=>{if(!T){re(N("poster.fail"));return}let L=URL.createObjectURL(T),A=document.createElement("a");A.href=L,A.download=(U.meta.vault||"vault").replace(/[^\w가-힣ぁ-んァ-ヶー一-龥.-]+/g,"_")+"-orrery-"+h.width+"x"+h.height+".png",A.click(),setTimeout(()=>URL.revokeObjectURL(L),3e4),re(N("poster.ok",{w:h.width,h:h.height}))},"image/png")}catch(u){console.error(u),re(N("poster.fail"))}finally{Lt.setPixelRatio(l),n.style.display=a,Dr()}}p("b-post").onclick=zd;let tf={"9:16":{w:1080,h:1920,top:300,bot:440},"4:5":{w:1080,h:1350,top:240,bot:380},"1:1":{w:1080,h:1080,top:210,bot:330},"16:9":{w:1920,h:1080,top:200,bot:300}},mM="9:16",ln=1080,fn=1920,pr=300,ci=440,nf=fn-pr-ci;function rf(){return tf[z.cardShape]?z.cardShape:mM}function h0(){let n=tf[rf()];ln=n.w,fn=n.h,pr=n.top,ci=n.bot,nf=fn-pr-ci,Y.bands=null,Y.out=null,r.querySelectorAll("#card-shape u").forEach(a=>a.classList.toggle("on",a.dataset.s===rf()))}function gM(n){!tf[n]||Y.rec||Y.cd||(z.cardShape=n,ce(),h0(),Y.on&&(Dr(),ys()))}r.querySelectorAll("#card-shape u").forEach(n=>{n.onclick=()=>gM(n.dataset.s)});let Gd=6,u0=15,vM=new Date(2027,1,1).getTime(),Ts=Date.now()<vM,Vd=new Date().getMonth()===0?new Date().getFullYear()-1:new Date().getFullYear(),xM=11.5,yM=["yNotes","yWords","yMonth","yStreak","ySys","const"],f0=[["basic","age"],["basic","notes"],["basic","links"],["basic","systems"],["best","bigsys"],["best","cited"],["best","longest"],["act","year"],["act","words"],["act","month"],["act","streak"],["fun","ly"],["fun","rogue"],["fun","const"]].concat(Ts?[["yr","yNotes"],["yr","yWords"],["yr","yMonth"],["yr","yStreak"],["yr","ySys"]]:[]);Ts&&r.classList.add("wrap-on");let of=f0.map(n=>n[1]),wM=["age","notes","links","systems","cited","const"];function bM(n){let a=n.d?Date.parse(n.d):0,l=+n.ct||0,c=a>0&&l>0?Math.min(a,l):a>0?a:l;return Number.isFinite(c)&&c>0?c:0}function _M(n){let a=2166136261;for(let u=0;u<n.length;u++)a^=n.charCodeAt(u),a=Math.imul(a,16777619);a>>>=0;let l=["Lyra","Cygnus","Draco","Aquila","Carina","Vela","Corona","Orion","Lacerta","Pyxis","Columba","Ursa"],c=["Memoriae","Scriptorum","Notarum","Ideae","Libri","Mentis","Verbi","Somnii","Studii","Lucis"];return l[a%l.length]+" "+c[(a>>>8)%c.length]}function MM(){let n=ye=>Math.round(ye).toLocaleString("en-US"),a={},l=new Date().getFullYear(),c=new Map,u=new Set,m=new Uint32Array(H),h=1/0,y=0,w=0,T=new Map,L=new Set,A=new Map,D=0,O=0;for(let ye=0;ye<H;ye++){let we=be[ye],Ee=bM(we);if(y+=we.w||0,!Ee)continue;Ee<h&&(h=Ee);let Pe=new Date(Ee);Pe.getFullYear()===l&&w++;let We=Pe.getFullYear()+"."+String(Pe.getMonth()+1).padStart(2,"0");c.set(We,(c.get(We)||0)+1);let Ze=Math.floor((Ee-Pe.getTimezoneOffset()*6e4)/864e5);if(u.add(Ze),Ts&&Pe.getFullYear()===Vd){D++,O+=we.w||0,T.set(We,(T.get(We)||0)+1),L.add(Ze);let le=sn[ye];le&&A.set(le,(A.get(le)||0)+1)}}for(let ye=0;ye<Xe.length;ye++){let we=Xe[ye][0],Ee=Xe[ye][1];we<H&&m[we]++,Ee<H&&m[Ee]++}let j=ye=>{let we=-1,Ee=0;for(let Pe=0;Pe<H;Pe++){let We=ye(be[Pe]);We>Ee&&(Ee=We,we=Pe)}return we};a.age=h<1/0?{v:N("cu.days",{n:n((Date.now()-h)/864e5)})}:null,a.notes={v:n(H)},a.links=U.meta.edges|0?{v:n(U.meta.edges|0)}:null,a.systems={v:n(Ne.length)};let W=null;Ne.forEach(ye=>{(!W||ye.n>W.n)&&(W=ye)}),a.bigsys=W?{v:Cd(W),name:!0,u:N("cu.notes",{n:n(W.n)})}:null;let B=j(ye=>ye.inb|0);a.cited=B>=0?{v:be[B].n,name:!0,u:N("cu.cites",{n:n(be[B].inb)})}:null;let ee=j(ye=>ye.w|0);a.longest=ee>=0?{v:be[ee].n,name:!0,u:N("cu.words",{n:n(be[ee].w)})}:null,a.year=h<1/0?{v:n(w)}:null,a.words=y?{v:n(y)}:null;let ae="",P=0;c.forEach((ye,we)=>{ye>P&&(P=ye,ae=we)}),a.month=ae?{v:ae,u:N("cu.notes",{n:n(P)})}:null;let J=[...u].sort((ye,we)=>ye-we),fe=0,_e=0,Ce=NaN;J.forEach(ye=>{fe=ye===Ce+1?fe+1:1,Ce=ye,fe>_e&&(_e=fe)}),a.streak=_e?{v:N("cu.days",{n:n(_e)})}:null;let ie=0;for(let ye=0;ye<Xe.length;ye++){let we=Xe[ye][0],Ee=Xe[ye][1];we>=H||Ee>=H||(ie+=Math.hypot(se[we*3]-se[Ee*3],se[we*3+1]-se[Ee*3+1],se[we*3+2]-se[Ee*3+2]))}a.ly=ie?{v:N("cu.ly",{n:n(ie/100)})}:null;let Re=0;for(let ye=0;ye<H;ye++)m[ye]||Re++;if(a.rogue={v:n(Re)},a.const={v:_M(String(U.meta.vault||"")),name:!0},Ts){a.yNotes=D?{v:n(D)}:null,a.yWords=O?{v:n(O)}:null;let ye="",we=0;T.forEach((Ae,Oe)=>{Ae>we&&(we=Ae,ye=Oe)}),a.yMonth=ye?{v:ye,u:N("cu.notes",{n:n(we)})}:null;let Ee=[...L].sort((Ae,Oe)=>Ae-Oe),Pe=0,We=0,Ze=NaN;Ee.forEach(Ae=>{Pe=Ae===Ze+1?Pe+1:1,Ze=Ae,Pe>We&&(We=Pe)}),a.yStreak=We?{v:N("cu.days",{n:n(We)})}:null;let le=null,Me=0;A.forEach((Ae,Oe)=>{Ae>Me&&(Me=Ae,le=Oe)}),a.ySys=le?{v:Cd(le),name:!0,u:N("cu.notes",{n:n(Me)})}:null}return a}function SM(){let n=o(),a=s(),l=20,c=16,u=Math.round(R(n*.3,210,268)),m=a-2*l,h=m*ln/fn,y=n-2*l-u-c;h>y&&(h=Math.max(90,y),m=h*fn/ln),h=Math.round(h),m=Math.round(m);let w=Math.round(Math.max(l,(n-h-c-u)/2)),T=Math.round((a-m)/2),L=h/ln;Y.frame={x:w,y:T,w:h,h:m},Y.hole={x:w,y:Math.round(T+pr*L),w:h,h:Math.max(1,Math.round(nf*L))};let A=p("card-frame");A.style.left=w+"px",A.style.top=T+"px",A.style.width=h+"px",A.style.height=m+"px";let D=p("card-pnl");D.style.left=w+h+c+"px",D.style.top=T+"px",D.style.width=u+"px",D.style.maxHeight=m+"px",gn.style.left=Y.hole.x+"px",gn.style.top=Y.hole.y+"px",gn.style.width=Y.hole.w+"px",gn.style.height=Y.hole.h+"px",gn.style.right="auto",gn.style.bottom="auto",Lt.setPixelRatio(ln/Y.hole.w),Hd()}function EM(){let n=getComputedStyle(p("hud"));return{mono:n.getPropertyValue("--mono").trim()||"monospace",kr:n.getPropertyValue("--kr").trim()||"sans-serif"}}function AM(){let n=new Date,a=l=>String(l).padStart(2,"0");return n.getFullYear()+"."+a(n.getMonth()+1)+"."+a(n.getDate())}function jl(n,a,l,c,u,m,h,y,w){let T=m,L=()=>{n.font=y+" "+T+"px "+h,"letterSpacing"in n&&(n.letterSpacing=(w*T).toFixed(1)+"px")};for(L();n.measureText(a).width>u&&T>m*.62;)T-=2,L();let A=a;if(n.measureText(A).width>u){for(;A.length>1&&n.measureText(A+"\u2026").width>u;)A=A.slice(0,-1);A+="\u2026"}n.fillText(A,l,c),"letterSpacing"in n&&(n.letterSpacing="0px")}function p0(n){let a=EM(),l="#02040a",c=110,u=n.createLinearGradient(0,0,0,pr+c);u.addColorStop(0,l),u.addColorStop(pr/(pr+c),l),u.addColorStop(1,"rgba(2,4,10,0)"),n.fillStyle=u,n.fillRect(0,0,ln,pr+c),u=n.createLinearGradient(0,fn-ci-c,0,fn),u.addColorStop(0,"rgba(2,4,10,0)"),u.addColorStop(c/(ci+c),l),u.addColorStop(1,l),n.fillStyle=u,n.fillRect(0,fn-ci-c,ln,ci+c),n.strokeStyle="rgba(92,225,255,.7)",n.lineWidth=2;let m=40,h=34;n.beginPath(),n.moveTo(m,m+h),n.lineTo(m,m),n.lineTo(m+h,m),n.moveTo(ln-m,fn-m-h),n.lineTo(ln-m,fn-m),n.lineTo(ln-m-h,fn-m),n.stroke(),n.textAlign="center",n.textBaseline="alphabetic",n.fillStyle="#eaf9ff",n.shadowColor="rgba(92,225,255,.55)",n.shadowBlur=26,jl(n,String(U.meta.vault||"VAULT").toUpperCase(),ln/2,Math.round(pr*.54),ln-160,74,a.kr,"600",.2),n.shadowBlur=0,n.fillStyle="rgba(92,225,255,.6)",jl(n,Y.wrap?"\u2726  "+Vd+"  "+N("card.wrap.sub").toUpperCase()+"  \u2726":"\u2014  "+AM()+"  \u2014",ln/2,Math.round(pr*.733),ln-180,24,Y.wrap?a.kr:a.mono,"500",.3);let y=Y.sel.filter(T=>Y.vals&&Y.vals[T]),w=y.length;if(w){let L=ln>=1600||w<=3?[y]:w===4?[y.slice(0,2),y.slice(2)]:[y.slice(0,3),y.slice(3)],A=ci<440,D=L.length===1?[fn-ci*.573]:A?[fn-ci*.8,fn-ci*.42]:[fn-ci*.764,fn-ci*.368],O=L.length===1?Math.min(1,ci/300):Math.min(1,ci/440);L.forEach((j,W)=>{let B=(ln-120)/j.length;j.forEach((ee,ae)=>{let P=60+B*(ae+.5),J=Y.vals[ee];n.fillStyle=J.name?"#eaf9ff":"#5ce1ff",jl(n,J.v,P,Math.round(D[W]),B-34,Math.round((J.name?44:66)*O),J.name?a.kr:a.mono,"600",J.name?0:.02),n.fillStyle="rgba(223,246,255,.58)",jl(n,N("cs."+ee)+(J.u?"  \xB7  "+J.u:""),P,Math.round(D[W]+48*O),B-16,Math.round(27*O),a.kr,"500",.04)})})}n.fillStyle="rgba(223,246,255,.3)",jl(n,N("card.mark"),ln/2,fn-54,900,22,a.mono,"500",.22)}function Hd(){if(!Y.on||!Y.frame)return;let n=p("card-bands"),a=Y.frame,l=devicePixelRatio||1;n.width=Math.round(a.w*l),n.height=Math.round(a.h*l),n.style.width=a.w+"px",n.style.height=a.h+"px";let c=n.getContext("2d");c.setTransform(n.width/ln,0,0,n.height/fn,0,0),c.clearRect(0,0,ln,fn),p0(c),Y.bands||(Y.bands=document.createElement("canvas"),Y.bands.width=ln,Y.bands.height=fn);let u=Y.bands.getContext("2d");u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,ln,fn),p0(u)}function af(){Y.out||(Y.out=document.createElement("canvas"),Y.out.width=ln,Y.out.height=fn);let n=Y.out.getContext("2d");return n.fillStyle="#02040a",n.fillRect(0,0,ln,fn),n.drawImage(gn,0,pr,ln,nf),n.drawImage(Y.bands,0,0),Y.out}function sf(){let n=p("card-opts");n.replaceChildren(),["basic","best","act","fun"].concat(Ts?["yr"]:[]).forEach(a=>{let l=document.createElement("div");l.className="cgh",l.textContent=(a==="yr"?Vd+" ":"")+N("card.g."+a),n.appendChild(l),f0.filter(c=>c[0]===a).forEach(c=>{let u=c[1],m=Y.vals[u],h=document.createElement("div");h.className="crow",h.classList.toggle("on",Y.sel.indexOf(u)>=0),h.classList.toggle("na",!m);let y=document.createElement("span");y.textContent=N("cs."+u);let w=document.createElement("i");w.textContent=m?m.v:"\u2014",h.appendChild(y),h.appendChild(w),h.onclick=()=>TM(u),n.appendChild(h)})}),p("card-n").textContent=Y.sel.length+" / "+Gd}function TM(n){if(!Y.vals[n]||Y.rec||Y.cd)return;Y.wrap=!1;let a=Y.sel.indexOf(n);if(a>=0)Y.sel.splice(a,1);else if(Y.sel.length<Gd)Y.sel.push(n);else{re(N("card.full"));return}Y.sel.sort((l,c)=>of.indexOf(l)-of.indexOf(c)),z.card=Y.sel.slice(),ce(),sf(),Hd()}function lf(){if(x.on||Y.on)return;if(!H){re(N("need.vault"));return}mt&&Ds(),Uf(),Vn(-1),an=-1,Y.vals=MM();let n=Array.isArray(z.card)?z.card.filter(a=>of.indexOf(a)>=0):wM;Y.sel=n.filter(a=>Y.vals[a]).slice(0,Gd),Y.on=!0,h0(),r.classList.add("card"),sf(),Dr(),ys()}function m0(){Y.on&&(Y.rec&&cf(),w0(),Y.on=!1,Y.wrap=!1,r.classList.remove("card"),["left","top","width","height","right","bottom"].forEach(n=>{gn.style[n]=""}),Lt.setPixelRatio(_t.base*_t.now),Dr())}function LM(){return(U.meta.vault||"vault").replace(/[^\w가-힣ぁ-んァ-ヶー一-龥.-]+/g,"_")+(Y.wrap?"-orrery-"+Vd:"-orrery-card")+"-"+rf().replace(":","x")}function g0(n,a,l){if(!n||!n.size){re(N("card.fail"));return}let c=URL.createObjectURL(n),u=document.createElement("a");u.href=c,u.download=LM()+"."+a,u.click(),setTimeout(()=>URL.revokeObjectURL(c),3e4),re(N(l||"card.saved",{f:u.download}),5e3)}function RM(){Y.on&&!Y.rec&&!Y.cd&&(Y.shot=!0)}function CM(){if(typeof MediaRecorder=="undefined"||!MediaRecorder.isTypeSupported)return"";let n=["video/mp4;codecs=avc1.640028","video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(let a=0;a<n.length;a++)if(MediaRecorder.isTypeSupported(n[a]))return n[a];return""}let v0=0;function x0(n){if(!Y.on||Y.rec||Y.cd)return;n!==!0&&Y.wrap&&(Y.wrap=!1,Hd());let a=CM();if(!a||!(Y.bands&&"captureStream"in Y.bands)){re(N("card.norec"));return}let l=3;Y.cd=1,p("card").classList.add("arm");let c=()=>{if(Y.cd){if(l>0){p("card-cd").textContent=l,l--,v0=setTimeout(c,800);return}p("card-cd").textContent="",Y.cd=0,n===!0&&y0(!0),FM(a)}};c()}function DM(){if(!Ts||!Y.on||Y.rec||Y.cd)return;let n=yM.filter(a=>Y.vals[a]).slice(0,Gd);if(!Y.vals.yNotes){re(N("card.wrap.none"),5e3);return}Y.wrap=!0,Y.sel=n,sf(),Hd(),x0(!0)}function y0(n){n?(Y.wrapRate=Te.rate,Te.rate=Te.playSec/xM,Ss(!0)):Y.wrapRate!==void 0&&(Te.rate=Y.wrapRate,Y.wrapRate=void 0,Ss(!1))}function w0(){clearTimeout(v0),Y.cd=0,p("card-cd").textContent="",p("card").classList.remove("arm")}function FM(n){let a=af(),l,c;try{l=a.captureStream(30),c=new MediaRecorder(l,{mimeType:n,videoBitsPerSecond:12e6})}catch(m){console.error("vault-orrery: card recorder",m),re(N("card.norec")),p("card").classList.remove("arm");return}let u=[];c.ondataavailable=m=>{m.data&&m.data.size&&u.push(m.data)},c.onstop=()=>{l.getTracks().forEach(h=>h.stop());let m=n.indexOf("mp4")>=0;g0(new Blob(u,{type:n.split(";")[0]}),m?"mp4":"webm",m?"card.saved":"card.webm")},Y.rec={rec:c,live:!0,t0:performance.now()},p("card").classList.remove("arm"),p("card").classList.add("rec"),p("card-bar").style.width="0%",p("card-t").textContent=N("card.stop"),c.start(500)}function cf(){let n=Y.rec;if(n){n.live=!1,Y.rec=null,p("card").classList.remove("rec");try{n.rec.stop()}catch(a){console.error("vault-orrery: card recorder",a)}y0(!1)}}function PM(){if(Y.shot&&(Y.shot=!1,af().toBlob(n=>g0(n,"png"),"image/png")),Y.rec&&Y.rec.live){af();let n=(performance.now()-Y.rec.t0)/1e3;p("card-bar").style.width=Math.min(100,n/u0*100)+"%",n>=u0&&cf()}}p("dk-card").onclick=lf,p("card-x").onclick=m0,p("card-png").onclick=RM,p("card-mp4").onclick=()=>x0(!1),p("card-wrap").onclick=DM;let Se={on:!1,ctx:null,master:null,wind:null,move:null,holo:null,bus:null,echo:null,wetIn:null,dry:null,wet:null,wetLP:null,conv:null,dl:null,dlLP:null,fb:null,droneFilt:null,drone:[],irSecs:0},kM=[{f:41.2,w:"sine",lvl:.42,swing:.1,lf:.021},{f:55,w:"triangle",lvl:.3,swing:.12,lf:.031},{f:82.4,w:"sawtooth",lvl:.1,swing:.05,lf:.043,det:-6},{f:82.4,w:"sawtooth",lvl:.1,swing:.05,lf:.037,det:7},{f:164.8,w:"triangle",lvl:.09,swing:.05,lf:.027,det:4},{f:659.3,w:"sine",lvl:.03,swing:.028,lf:.019}];function b0(n,a){let l=Math.floor(n.sampleRate*a),c=n.createBuffer(1,l,n.sampleRate),u=c.getChannelData(0),m=0;for(let h=0;h<l;h++)m=m*.985+(Math.random()*2-1)*.12,u[h]=m;return c}function _0(n,a,l){let c=Math.max(1,Math.floor(n.sampleRate*a)),u=n.createBuffer(2,c,n.sampleRate),m=Math.floor(n.sampleRate*.028);for(let h=0;h<2;h++){let y=u.getChannelData(h),w=0;for(let T=0;T<c;T++){let L=T/c;w+=(Math.random()*2-1-w)*(.3-L*.24);let A=Math.pow(1-L,l);y[T]=w*A*(T<m?T/m*(T/m):1)}for(let T=0;T<7;T++){let L=Math.floor(n.sampleRate*(.03+Math.random()*.11));L<c&&(y[L]+=(Math.random()*2-1)*.3*(1-T/7))}}return u}function NM(){if(Se.ctx)return!0;let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;try{let a=new n,l=a.createGain();l.gain.value=0,l.connect(a.destination);let c=a.createGain(),u=a.createGain();u.gain.value=.52,c.connect(u),u.connect(l);let m=a.createDelay(.5);m.delayTime.value=.045;let h=a.createConvolver();h.buffer=_0(a,z.sRoom,2.7),Se.irSecs=z.sRoom;let y=a.createBiquadFilter();y.type="lowpass",y.frequency.value=Le,y.Q.value=.4;let w=a.createGain();w.gain.value=rt,c.connect(m),m.connect(h),h.connect(y),y.connect(w),w.connect(l);let T=a.createGain(),L=a.createDelay(4);L.delayTime.value=z.sEchoT;let A=a.createBiquadFilter();A.type="lowpass",A.frequency.value=1150;let D=a.createGain();D.gain.value=z.sEcho,T.connect(L),L.connect(A),A.connect(D),D.connect(L),A.connect(c);let O=a.createBiquadFilter();O.type="lowpass",O.frequency.value=dt,O.Q.value=.7;let j=a.createBiquadFilter();j.type="highpass",j.frequency.value=34,j.Q.value=.5,O.connect(j),j.connect(c);let W=a.createOscillator();W.frequency.value=.023;let B=a.createGain();B.gain.value=90,W.connect(B),B.connect(O.frequency),W.start(),Se.drone.length=0,kM.forEach((le,Me)=>{let Ae=le.f,Oe=a.createOscillator();Oe.type=le.w,Oe.frequency.value=Ae,le.det&&(Oe.detune.value=le.det);let nt=a.createGain();nt.gain.value=le.lvl;let $e=a.createOscillator();$e.frequency.value=le.lf;let st=a.createGain();st.gain.value=le.swing,$e.connect(st),st.connect(nt.gain),$e.start(),Oe.connect(nt),nt.connect(O),Oe.start(),Se.drone.push({o:Oe,g:nt,lg:st,base:Ae,lvl:le.lvl,swing:le.swing})});let ee=b0(a,4),ae=a.createBufferSource();ae.buffer=ee,ae.loop=!0;let P=a.createBiquadFilter();P.type="bandpass",P.frequency.value=420,P.Q.value=.9;let J=a.createOscillator();J.frequency.value=.017;let fe=a.createGain();fe.gain.value=260,J.connect(fe),fe.connect(P.frequency),J.start();let _e=a.createGain();_e.gain.value=0;let Ce=a.createOscillator();Ce.frequency.value=.045;let ie=a.createGain();ie.gain.value=0,Ce.connect(ie),ie.connect(_e.gain),Ce.start(),ae.connect(P),P.connect(_e),_e.connect(c),ae.start(),Se.wind={g:_e,lg:ie,lvl:.1};let Re=a.createBufferSource();Re.buffer=ee,Re.loop=!0;let ye=a.createBiquadFilter();ye.type="lowpass",ye.frequency.value=260,ye.Q.value=.6;let we=a.createGain();we.gain.value=0,Re.connect(ye),ye.connect(we),we.connect(c),Re.start(),Se.move={g:we,lp:ye};let Ee=a.createOscillator();Ee.type="sine",Ee.frequency.value=1318.5;let Pe=a.createGain();Pe.gain.value=0;let We=a.createOscillator();We.frequency.value=5.3;let Ze=a.createGain();return Ze.gain.value=.004,We.connect(Ze),Ze.connect(Pe.gain),We.start(),Ee.connect(Pe),Pe.connect(c),Ee.start(),Se.holo={o:Ee,g:Pe},Se.ctx=a,Se.master=l,Se.bus=c,Se.echo=T,Se.wetIn=m,Se.dry=u,Se.wet=w,Se.wetLP=y,Se.conv=h,Se.dl=L,Se.dlLP=A,Se.fb=D,Se.droneFilt=O,!0}catch(a){return console.error(a),!1}}function df(){let n=Se;if(!n.ctx)return;let a=n.ctx.currentTime,l=(u,m,h)=>u.setTargetAtTime(m,a,h||.06);n.master.gain.cancelScheduledValues(a),l(n.master.gain,n.on?.28*z.sVol:0,.35),l(n.wet.gain,rt,.12),n.wetLP.frequency.setTargetAtTime(Le,a,.1),n.dlLP.frequency.setTargetAtTime(R(Le*.68,200,6e3),a,.1),l(n.fb.gain,z.sEcho,.1),n.dl.delayTime.setTargetAtTime(z.sEchoT,a,.2),n.droneFilt.frequency.setTargetAtTime(dt,a,.12);let c=Math.pow(2,z.sTune/12);n.drone.forEach(u=>{u.o.frequency.setTargetAtTime(u.base*c,a,.3),l(u.g.gain,u.lvl*z.sDrone,1.4),l(u.lg.gain,u.swing*z.sDrone,1.4)}),n.wind&&(l(n.wind.g.gain,n.wind.lvl*z.sDrone,1.4),l(n.wind.lg.gain,n.wind.lvl*.45*z.sDrone,1.4)),IM()}let M0=0;function IM(){!Se.ctx||!Se.conv||Math.abs(z.sRoom-Se.irSecs)<.05||(clearTimeout(M0),M0=setTimeout(()=>{!Se.ctx||!Se.conv||(Se.irSecs=z.sRoom,Se.conv.buffer=_0(Se.ctx,z.sRoom,2.7))},260))}function Yo(n){if(n&&!NM()){re(N("audio.no"));return}Se.on=!!n,z.snd=Se.on,ce(),p("b-snd").classList.toggle("am",Se.on),Zl(),Se.ctx&&(Se.on&&Se.ctx.state==="suspended"&&Se.ctx.resume(),df()),re(N(Se.on?"audio.on":"audio.off"))}function Ls(n){let a=ri[R(z.sScale|0,0,ri.length-1)].s,l=a[Math.abs(n*7+be[n].n.length)%a.length];return 220*Math.pow(2,(l+(be[n].k==="raw"?0:12)+z.sTune)/12)}let jo=new E.Vector3;function S0(n){return n<0||n>=H||!se||(jo.set(se[n*3],se[n*3+1],se[n*3+2]).project(ke),!(jo.z<1)||!Number.isFinite(jo.x))?0:R(jo.x,-1,1)*.72}function Wd(n,a,l,c){let u=Se.ctx,m=Ls(n),h=u.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(l,a+.04),h.gain.exponentialRampToValueAtTime(4e-4,a+c);let y=h;try{if(u.createStereoPanner){let w=u.createStereoPanner();w.pan.value=S0(n),h.connect(w),y=w}}catch(w){y=h}y.connect(Se.bus||Se.master),Se.echo&&y.connect(Se.echo),[[m,1,1],[m*1.0035,.45,1],[m*2,.26,.8],[m*2.76,.12,.55],[m*3.98,.07,.4],[m*5.4,.04,.3]].forEach(([w,T,L])=>{let A=u.createOscillator();A.type="sine",A.frequency.value=w;let D=u.createGain();D.gain.setValueAtTime(T,a),D.gain.exponentialRampToValueAtTime(T*.02+1e-5,a+Math.max(.15,c*L)),A.connect(D),D.connect(h),A.start(a),A.stop(a+c+.2)})}function OM(n,a,l){let c=Se.ctx,u=Ls(n)*2,m=c.createGain();m.gain.setValueAtTime(1e-4,a),m.gain.exponentialRampToValueAtTime(l,a+.004),m.gain.exponentialRampToValueAtTime(l*.35,a+.09),m.gain.exponentialRampToValueAtTime(3e-4,a+.95);let h=m;try{if(c.createStereoPanner){let w=c.createStereoPanner();w.pan.value=S0(n),m.connect(w),h=w}}catch(w){h=m}h.connect(Se.bus||Se.master),Se.echo&&h.connect(Se.echo);let y=c.createOscillator();y.type="sine",y.frequency.setValueAtTime(u*.75,a),y.frequency.exponentialRampToValueAtTime(u,a+.05),y.connect(m),y.start(a),y.stop(a+1.15),[[2.756,.24,.42],[5.404,.1,.2]].forEach(([w,T,L])=>{let A=c.createOscillator();A.type="sine",A.frequency.setValueAtTime(u*w*.97,a),A.frequency.exponentialRampToValueAtTime(u*w,a+.035);let D=c.createGain();D.gain.setValueAtTime(1e-4,a),D.gain.exponentialRampToValueAtTime(T,a+.003),D.gain.exponentialRampToValueAtTime(1e-4,a+L),A.connect(D),D.connect(m),A.start(a),A.stop(a+L+.1)})}function BM(n){!Se.on||!Se.ctx||n<0||n>=H||Wt<.02||Wd(n,Se.ctx.currentTime,.15*Wt,pn)}let Kl=0;function hf(n,a){if(!Se.on||!Se.ctx||n<0||n>=H||z.sRip<.02)return;let l=Se.ctx.currentTime;if(Kl<l&&(Kl=l),Kl-l>.6)return;let c=Kl;Kl+=.056+Math.random()*.042,OM(n,c,R(.11*a*z.sRip,5e-4,.26))}function UM(){if(!Se.on||!Se.ctx||!Se.droneFilt)return;let n=Se.ctx.currentTime,a=Math.max(600,(Ci||1200)*2.2),l=R((oe.dist-160)/a,0,1),c=l*l*(3-2*l);if(Se.droneFilt.frequency.setTargetAtTime(dt*(1.25-.6*c),n,.35),Se.wet.gain.setTargetAtTime(rt*(.82+.34*c),n,.35),Se.dry.gain.setTargetAtTime(.52*(1.12-.3*c),n,.35),Se.move){let u=ke.position.distanceTo(E0);E0.copy(ke.position);let m=R(u/Math.max(30,oe.dist*.02),0,1);Se.move.g.gain.setTargetAtTime(m*.14*(.45+.55*z.sDrone),n,.18),Se.move.lp.frequency.setTargetAtTime(200+m*520,n,.25)}Se.holo&&Se.holo.g.gain.setTargetAtTime(mt?.011:0,n,.7)}let E0=new E.Vector3;function A0(n,a){if(!Se.on||!Se.ctx)return;let l=Se.ctx,c=l.currentTime,u=l.createBufferSource();u.buffer=b0(l,1.2);let m=l.createBiquadFilter();m.type="bandpass",m.Q.value=1.4,m.frequency.setValueAtTime(n?260:2400,c),m.frequency.exponentialRampToValueAtTime(n?2400:260,c+.7);let h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(.13,c+.12),h.gain.exponentialRampToValueAtTime(3e-4,c+.85),u.connect(m),m.connect(h),h.connect(Se.bus),Se.echo&&h.connect(Se.echo),u.start(c),u.stop(c+1),n&&a>=0&&a<H&&(Wd(a,c+.1,.07,3.2),Se.holo.o.frequency.setTargetAtTime(Ls(a)*4,c,.3))}p("b-snd").onclick=()=>{Yo(!Se.on),Se.on&&(z.adv=!0,z.tab="sound",Nf(),$o(),_n(),ce())};let T0=["\u25E1","\u263E","\u2727","\u224B","\u25C7"];function zM(){if(Z)return Z;let n=document.createElement("div");n.id="sndstage";let a=document.createElement("div");a.className="top";let l=document.createElement("div");l.className="mini",l.id="sndpow",l.onclick=()=>{Yo(!Se.on),Se.on&&C0()};let c=document.createElement("canvas");c.id="sndscope",a.appendChild(l),a.appendChild(c);let u=document.createElement("div");u.className="cap",u.id="sndcap";let m=document.createElement("div");m.id="sndmoods",ri.forEach((y,w)=>{let T=document.createElement("u");T.dataset.m=w,T.title=y.n,T.innerHTML="<i>"+T0[w%T0.length]+"</i><span></span>",T.onclick=()=>{z.sScale=w,Se.on||Yo(!0),ce(),Ki(),Zl(),C0(),T.classList.remove("play"),T.offsetWidth,T.classList.add("play")},m.appendChild(T)});let h=document.createElement("div");return h.className="mini",h.id="sndbox",h.onclick=()=>{z.sBox=!z.sBox,z.sBox&&!Se.on&&Yo(!0),he=null,ce(),Zl(),re(N(z.sBox?"snd.box.on":"snd.box.off"))},n.appendChild(a),n.appendChild(u),n.appendChild(m),n.appendChild(h),Z=n,n}function Zl(){if(!Z)return;let n=Z.querySelector("#sndpow");n.textContent=N(Se.on?"snd.off":"snd.on"),n.classList.toggle("on",Se.on),Z.querySelector("#sndcap").textContent=N("snd.mood");let a=R(z.sScale|0,0,ri.length-1);Z.querySelectorAll("#sndmoods u").forEach(c=>{let u=+c.dataset.m;c.querySelector("span").textContent=N("snd.m"+u),c.classList.toggle("on",u===a)});let l=Z.querySelector("#sndbox");l.innerHTML=N("snd.box")+"<small></small>",l.querySelector("small").textContent=N("snd.box.t"),l.classList.toggle("on",!!z.sBox)}let ro=null;function GM(){if(ro)return ro;let n=document.createElement("div");n.id="wgtstage";let a=h=>{let y=document.createElement("div");return y.className="mini",y.id=h,y.innerHTML="<span></span><em></em><small></small>",y},l=a("wgtmini"),c=a("wgtfloat");l.onclick=()=>R0("mini"),c.onclick=()=>R0("float");let u=document.createElement("div");u.className="cap",u.id="wgtcap";let m=document.createElement("div");return m.id="wgtframes",["close","medium","whole"].forEach(h=>{let y=document.createElement("u");y.dataset.f=h,y.onclick=()=>{if(Je.widgets){try{Je.widgets.set("frame",h)}catch(w){console.error("vault-orrery: widgets",w)}qd()}},m.appendChild(y)}),n.appendChild(l),n.appendChild(c),n.appendChild(u),n.appendChild(m),ro=n,n}function L0(){if(!Je.widgets)return null;try{return Je.widgets.get()||null}catch(n){return null}}function R0(n){let a=L0();if(!a)return;let l=!a[n];try{Je.widgets.set(n,l)}catch(u){console.error("vault-orrery: widgets",u)}let c=ro&&ro.querySelector(n==="mini"?"#wgtmini":"#wgtfloat");c&&(c.classList.toggle("on",l),c.querySelector("em").textContent=N(l?"wgt.on":"wgt.off"))}function qd(){if(!ro)return;let n=L0()||{};[["#wgtmini","mini"],["#wgtfloat","float"]].forEach(([a,l])=>{let c=ro.querySelector(a);c.querySelector("span").textContent=N("wgt."+l),c.querySelector("em").textContent=N(n[l]?"wgt.on":"wgt.off"),c.querySelector("small").textContent=N("wgt."+l+".t"),c.classList.toggle("on",!!n[l])}),ro.querySelector("#wgtcap").textContent=N("wgt.frame"),ro.querySelectorAll("#wgtframes u").forEach(a=>{a.textContent=N("wgt.f."+a.dataset.f),a.classList.toggle("on",n.frame===a.dataset.f)})}function C0(){if(!Se.on||!Se.ctx||!H)return;let n=[];for(let u=0;u<H;u++)u!==at&&n.push(u);n.sort((u,m)=>(be[m].inb|0)-(be[u].inb|0));let a=new Set,l=[];for(let u of n.slice(0,40)){let m=Math.round(Ls(u));if(a.has(m)||(a.add(m),l.push(u)),l.length>=6)break}l.sort((u,m)=>Ls(u)-Ls(m));let c=Se.ctx.currentTime+.04;l.forEach((u,m)=>Wd(u,c+m*.17,.12,2.8))}function VM(){if(!Z||!Z.isConnected||!Z.offsetParent)return;let n=Z.querySelector("#sndscope"),a=Math.max(1,Math.round(n.clientWidth*(devicePixelRatio||1))),l=Math.max(1,Math.round(n.clientHeight*(devicePixelRatio||1)));n.width!==a&&(n.width=a),n.height!==l&&(n.height=l);let c=n.getContext("2d");c.clearRect(0,0,a,l),Se.ctx&&!Se.scope&&(Se.scope=Se.ctx.createAnalyser(),Se.scope.fftSize=1024,Se.master.connect(Se.scope));let u=Se.on&&Se.scope;u&&((!de||de.length!==Se.scope.fftSize)&&(de=new Float32Array(Se.scope.fftSize)),Se.scope.getFloatTimeDomainData(de)),c.lineWidth=Math.max(1,l/22),c.strokeStyle=u?"rgba(255,190,90,.9)":"rgba(92,225,255,.35)",c.shadowColor=u?"rgba(255,182,72,.6)":"transparent",c.shadowBlur=u?l/5:0,c.beginPath();let m=u?de.length:2;for(let h=0;h<m;h++){let y=h/(m-1)*a,w=u?R(de[h]*4.5,-1,1):0,T=l/2-w*(l/2-2);h?c.lineTo(y,T):c.moveTo(y,T)}c.stroke()}let Xd=8;function HM(){if(!z.sBox||!Se.on||!Se.ctx||!H||!se){he=null;return}(!he||he.length!==H)&&(he=new Int16Array(H).fill(-1));let n=ke.position,a=Se.ctx.currentTime;for(let l=0;l<H;l++){let c=xt[l];if(l===at||!c||!c.anchor||!c.anchor.pos)continue;let u=c.anchor.pos,m=Math.atan2(se[l*3+2]-u.z,se[l*3]-u.x),h=Math.atan2(n.z-u.z,n.x-u.x),y=(m-h)/C;y-=Math.floor(y);let w=Math.floor(y*Xd),T=he[l];if(he[l]=w,T<0||T===w)continue;let L=(w-T+Xd)%Xd;L!==1&&L!==Xd-1||(jo.set(se[l*3],se[l*3+1],se[l*3+2]).project(ke),!(!(jo.z<1)||Math.abs(jo.x)>1.02||Math.abs(jo.y)>1.02)&&(xe<a&&(xe=a),!(xe-a>.35)&&(Wd(l,xe,c.kind==="wiki"?.06:.035,2.2),xe+=.12)))}}if(z.snd){let n=()=>{b("pointerdown",n),b("keydown",n),Yo(!0)};g("pointerdown",n),g("keydown",n)}let $={root:-1,sel:-1,trail:[],hint:null,hop2:!1,list:[],has:new Set,cnt:[0,0,0],rr:[0,0,0],anchor:new E.Vector3,guide:null,sect:null,star:null,holo:null,retic:null,pRoot:[],pCross:[]},uf=26,WM=34,Jl=[19,10.5,6.6],ff=[0,250,460],qM=[0,36,24],D0=[0,.062,-.094],F0=[0,0,1.95],XM=7e-5,mt=!1;$.hop2=!!z.mmHop;let Rs=[],Cs=[];for(let n=0;n<3;n++){let a=Math.cos(D0[n]),l=Math.sin(D0[n]),c=Math.cos(F0[n]),u=Math.sin(F0[n]);Rs.push([c,0,-u]),Cs.push([u*a,-l,c*a])}function pf(){let n=z.spr/3.2,a=z.szPl;for(let l=1;l<3;l++){let c=$.cnt[l]*(Jl[l]*a*2+qM[l])/C;$.rr[l]=Math.max(ff[l],c)*n}$.rr[2]<$.rr[1]*1.85&&($.rr[2]=$.rr[1]*1.85)}function YM(){if(!$.list.length||!et)return;let n=z.szPl;for(let a=0;a<$.list.length;a++){let l=$.list[a],c=l.i;et[c]=Jl[l.hop]*n,zo&&Uo&&(zo[c]=Uo[c]=et[c]*9)}}function jM(n){pf();let a=$.anchor;for(let l=0;l<$.list.length;l++){let c=$.list[l],u=c.i;if(!c.hop){se[u*3]=a.x,se[u*3+1]=a.y,se[u*3+2]=a.z;continue}c.ma+=n*c.sp;let m=$.rr[c.hop],h=Rs[c.hop],y=Cs[c.hop],w=c.ang+c.ma,T=Math.cos(w),L=Math.sin(w);se[u*3]=a.x+(T*h[0]+L*y[0])*m,se[u*3+1]=a.y+(T*h[1]+L*y[1])*m,se[u*3+2]=a.z+(T*h[2]+L*y[2])*m}}function KM(){if($.guide)return $.guide;let n=$.guide=new E.Group;n.renderOrder=1;for(let a=1;a<3;a++){let c=new Float32Array(720),u=Rs[a],m=Cs[a];for(let y=0;y<240;y++){let w=y/240*C,T=Math.cos(w),L=Math.sin(w);c[y*3]=T*u[0]+L*m[0],c[y*3+1]=T*u[1]+L*m[1],c[y*3+2]=T*u[2]+L*m[2]}let h=new E.BufferGeometry;h.setAttribute("position",new E.BufferAttribute(c,3)),n.add(new E.LineLoop(h,new E.LineBasicMaterial({color:6084863,transparent:!0,opacity:a===1?.15:.09,depthWrite:!1,blending:E.AdditiveBlending})))}return bt.add(n),n}function ZM(){if(oS(1/60),!!$.guide&&($.guide.visible=!1,!!mt&&($.guide.position.copy($.anchor),$.guide.children[0].scale.setScalar($.rr[1]),$.guide.children[1].scale.setScalar($.rr[2]),$.guide.children[1].visible=$.cnt[2]>0,$.sect&&($.sect.visible=!0,$.sect.position.copy($.anchor),$.sect.scale.setScalar($.rr[1]*1.13)),$.star))){$.star.visible=!0,$.star.position.copy($.anchor);let n=performance.now()*.001;$.star.userData.surfMat.uniforms.uTime.value=n,$.star.userData.rimMat.uniforms.uTime.value=n}}let Ql=null;function P0(n){if(tr&&(tr.visible=n?!1:H>0),Oo&&(Oo.visible=!n),ba&&(ba.visible=!n),jr&&(jr.visible=n?!1:z.grid),zn&&(zn.visible=!n),n&&(Gn&&(Gn.visible=!1),$n&&($n.visible=!1),Fn&&(Fn.visible=!1),bn&&(bn.visible=!1)),Qn&&Vi&&Vi.attributes.aRingS){if(n){Ql||(Ql=Qn.slice());for(let a=3;a<Qn.length;a+=4)Qn[a]=0}else if(Ql)Qn.set(Ql),Ql=null;else return;Vi.attributes.aRingS.needsUpdate=!0}}function mf(n){pf();let a=Math.max($.rr[1],$.cnt[2]?$.rr[2]:0)+Jl[1]*z.szPl*6;oe.follow=-1,oe.tgtD.copy($.anchor),oe.distD=R(a*1.85+90,120,9e3),oe.thV=0,oe.phV=0,n&&(oe.phD=.46,oe.rollD=0),Rr()}function JM(n){$.sect&&(bt.remove($.sect),$.sect.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&u.material.dispose()}));let a=$.sect=new E.Group;a.renderOrder=1;let l=Rs[1],c=Cs[1];n.forEach(u=>{let m=u.a1-u.a0,h=Math.max(6,Math.ceil(m/C*160)),y=new Float32Array((h+1)*3),w=Math.min(.06,m*.18);for(let L=0;L<=h;L++){let A=u.a0+w+(m-w*2)*(L/h),D=Math.cos(A),O=Math.sin(A);y[L*3]=D*l[0]+O*c[0],y[L*3+1]=D*l[1]+O*c[1],y[L*3+2]=D*l[2]+O*c[2]}let T=new E.BufferGeometry;T.setAttribute("position",new E.BufferAttribute(y,3)),a.add(new E.Line(T,new E.LineBasicMaterial({color:u.c.color,transparent:!0,opacity:.42,depthWrite:!1,blending:E.AdditiveBlending})))}),bt.add(a)}function QM(n){$.star&&(bt.remove($.star),$.star.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose()}),$.star=null);let a=sn&&sn[n],l=a&&a.temp||6300,c=Jl[0]*z.szPl*1.03,u=$.star=new E.Group,m=new E.ShaderMaterial({vertexShader:gs,fragmentShader:Ou,uniforms:{uTime:{value:0},uBright:{value:1},uCore:{value:new E.Color().fromArray(Da(l))},uEdge:{value:new E.Color().fromArray(Da(l*.762))}}});u.add(new E.Mesh(new E.IcosahedronGeometry(c,4),m));let h=new E.ShaderMaterial({vertexShader:gs,fragmentShader:Im,transparent:!0,depthWrite:!1,blending:E.AdditiveBlending,uniforms:{uCol:{value:new E.Color().fromArray(Da(l*.7))},uAmt:{value:.8},uTime:{value:0}}});u.add(new E.Mesh(new E.IcosahedronGeometry(c*1.04,3),h)),u.userData={surfMat:m,rimMat:h},u.renderOrder=2,bt.add(u)}function $M(n){if($.pRoot=[],$.pCross=[],!!Xe)for(let a=0;a<wn;a++){let l=Xe[a][0],c=Xe[a][1];!$.has.has(l)||!$.has.has(c)||(l===n||c===n?$.pRoot:$.pCross).push(a)}}let eS=`
varying vec2 vP;
void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,tS=`
precision highp float;
uniform float uSweep; uniform float uBright; uniform float uLane1; uniform float uLane2;
varying vec2 vP;
void main(){
  float r = length(vP);
  if (r > 1.0) discard;
  float ang = atan(vP.y, vP.x);
  /* the graduations: rings at a tenth of the plate, radials every fifteen
     degrees, both hairlines that fade with the plate toward its rim */
  /* Hairlines, and few of them. Rings at a fifth of the plate, radials
     every thirty degrees, both thin and both dim: the graduations of an
     instrument are read, not looked at, and a plate that glows is a toy.
     The two lanes are the only firm lines on it. */
  float rg = abs(fract(r * 5.0 + 0.5) - 0.5);
  float ring = smoothstep(0.018, 0.0, rg) * 0.22;
  float ag = abs(fract(ang / 6.2831853 * 12.0 + 0.5) - 0.5);
  float radial = smoothstep(0.03, 0.0, ag / max(r * 6.0, 0.35)) * 0.16;
  float lane = smoothstep(0.008, 0.0, abs(r - uLane1)) * 0.7
             + smoothstep(0.007, 0.0, abs(r - uLane2)) * 0.45;
  /* the sweep is a slow, faint brightening of the graduations as it passes
     \u2014 not a radar's beam, a scan the eye notices only when it is looking */
  float d = mod(uSweep - ang, 6.2831853);
  float sweep = exp(-d * 1.6) * 0.30;
  /* the plate itself, barely, gone at the rim and gone at the star */
  float plate = 0.045 * (1.0 - r) * smoothstep(0.03, 0.12, r);
  float a = (plate + ring + radial + lane + sweep * (0.6 * ring + 0.5 * radial))
          * pow(1.0 - r, 0.6) * uBright;
  gl_FragColor = vec4(vec3(0.62, 0.82, 0.94) * a, a);
}`;function nS(){if($.holo)return $.holo;let n=$.holo=new E.Group,a=new E.Vector3().fromArray(Rs[1]),l=new E.Vector3().fromArray(Cs[1]),c=new E.Vector3().crossVectors(a,l).normalize();n.quaternion.setFromRotationMatrix(new E.Matrix4().makeBasis(a,l,c)),$.holoN=c,$.holoQ=n.quaternion.clone();let u=new E.Mesh(new E.CircleGeometry(1,96),new E.ShaderMaterial({vertexShader:eS,fragmentShader:tS,uniforms:{uSweep:{value:0},uBright:{value:1},uLane1:{value:.4},uLane2:{value:.8}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:E.AdditiveBlending,side:E.DoubleSide}));u.renderOrder=0,n.add(u);let m=new E.LineBasicMaterial({color:10470616,transparent:!0,opacity:.22,depthWrite:!1,blending:E.AdditiveBlending}),h=[];for(let A=0;A<2;A++){let O=new Float32Array(216);for(let B=0;B<36;B++){let ee=B/36*C,ae=Math.cos(ee),P=Math.sin(ee),J=B%3===0?.028:.012;O[B*6]=ae*(1-J),O[B*6+1]=P*(1-J),O[B*6+2]=0,O[B*6+3]=ae*(1+J),O[B*6+4]=P*(1+J),O[B*6+5]=0}let j=new E.BufferGeometry;j.setAttribute("position",new E.BufferAttribute(O,3));let W=new E.LineSegments(j,m);W.renderOrder=1,n.add(W),h.push(W)}let y=new E.Group;for(let A=0;A<3;A++){let O=new Float32Array(123);for(let W=0;W<=40;W++){let B=A*C/3+W/40*(C/9);O[W*3]=Math.cos(B)*.92,O[W*3+1]=Math.sin(B)*.92,O[W*3+2]=0}let j=new E.BufferGeometry;j.setAttribute("position",new E.BufferAttribute(O,3)),y.add(new E.Line(j,new E.LineBasicMaterial({color:10479871,transparent:!0,opacity:.8,depthWrite:!1,blending:E.AdditiveBlending})))}y.renderOrder=1,y.visible=!1,n.add(y);let T=Pa(300,(A,D,O,j,W)=>{let B=Math.sqrt(Math.random())*1.05,ee=Math.random()*C;D[A*3]=Math.cos(ee)*B,D[A*3+1]=Math.sin(ee)*B,D[A*3+2]=(Math.random()-.5)*.02,O[A]=.8+Math.random()*1.4,W[A]=.05+Math.random()*.12,j[A*3]=.7,j[A*3+1]=.82,j[A*3+2]=.92},sr(600,.3,0,!1));bt.remove(T),T.renderOrder=1,n.add(T);let L=Pa(2,(A,D,O,j,W)=>{D[A*3]=D[A*3+1]=D[A*3+2]=0,O[A]=A===0?110:300,W[A]=A===0?.38:.06,j[A*3]=1,j[A*3+1]=.93,j[A*3+2]=.8},sr(900,.15,1,!1));return bt.remove(L),L.renderOrder=3,n.userData={plate:u,ticks:h,seg:y,dust:T,flare:L},bt.add(n),bt.add(L),n}function iS(n){$.retic&&(bt.remove($.retic),$.retic.traverse(w=>{w.geometry&&w.geometry.dispose(),w.material&&w.material.dispose()}));let a=$.retic=new E.Group,l=new E.Vector3().fromArray(Rs[1]),c=new E.Vector3().fromArray(Cs[1]),u=new E.Quaternion().setFromRotationMatrix(new E.Matrix4().makeBasis(l,c,new E.Vector3().crossVectors(l,c).normalize())),m=64,h=new Float32Array((m+1)*3);for(let w=0;w<=m;w++){let T=w/m*C;h[w*3]=Math.cos(T),h[w*3+1]=Math.sin(T),h[w*3+2]=0}let y=new E.BufferGeometry;y.setAttribute("position",new E.BufferAttribute(h,3)),n.forEach(w=>{if(w.hop!==1)return;let T=sn&&sn[w.i],L=new E.Line(y,new E.LineBasicMaterial({color:T?T.color:6084863,transparent:!0,opacity:.34,depthWrite:!1,blending:E.AdditiveBlending}));L.quaternion.copy(u),L.userData={i:w.i,spin:Math.random()*C,dir:Math.random()<.5?1:-1},L.renderOrder=2,a.add(L)}),bt.add(a)}let k0=new E.Quaternion,rS=new E.Vector3(0,0,1);function oS(n){let a=$.holo;if(!a)return;let l=mt&&$.list.length>0;if(a.visible=l,a.userData.flare.visible=l,$.retic&&($.retic.visible=l),!l)return;let c=performance.now()*.001,u=($.cnt[2]>0?$.rr[2]:$.rr[1]*1.6)*1.12;a.position.copy($.anchor),a.scale.setScalar(u);let m=a.userData;if(m.plate.material.uniforms.uLane1.value=$.rr[1]/u,m.plate.material.uniforms.uLane2.value=$.cnt[2]>0?$.rr[2]/u:-1,m.plate.material.uniforms.uSweep.value=c*.18,m.ticks[0].scale.setScalar($.rr[1]/u),m.ticks[1].scale.setScalar($.rr[2]/u),m.ticks[1].visible=$.cnt[2]>0,m.seg.scale.setScalar($.rr[1]/u),m.seg.rotation.z=-c*.12,m.dust.rotation.z=c*.02,m.flare.position.copy($.anchor),$.star){let h=$.star.userData.surfMat.uniforms.uCore.value,y=m.flare.geometry.attributes.aColor.array;for(let w=0;w<2;w++)y[w*3]=h.r,y[w*3+1]=h.g,y[w*3+2]=h.b;m.flare.geometry.attributes.aColor.needsUpdate=!0}$.retic&&$.retic.children.forEach(h=>{let y=h.userData.i;h.position.set(se[y*3],se[y*3+1],se[y*3+2]),h.scale.setScalar((et[y]||8)*1.7),h.userData.spin+=0,k0.setFromAxisAngle(rS,h.userData.spin),h.quaternion.copy($.holoQ).multiply(k0)})}function oo(n,a){if(n<0||n>=H)return;if(!a||a.push!==!1){let j=$.trail.indexOf(n);j>=0?$.trail.length=j+1:$.trail.push(n)}$.root=n,$.sel=n;let c=yn[n]?Array.from(yn[n]):[];c.sort((j,W)=>(be[W].inb|0)-(be[j].inb|0));let u=c.length>uf;c=c.slice(0,uf);let m=new Map;c.forEach(j=>{let W=sn&&sn[j],B=W?W.key:"";m.has(B)||m.set(B,{c:W,list:[]}),m.get(B).list.push(j)});let h=[...m.values()].sort((j,W)=>W.list.length-j.list.length),y=new Map,w=[],T=[],L=0;h.forEach(j=>{let W=L/Math.max(1,c.length)*C;j.list.forEach(ee=>{let ae=L/Math.max(1,c.length)*C;y.set(ee,ae),w.push({j:ee,a:ae}),L++});let B=L/Math.max(1,c.length)*C;j.c&&j.list.length&&T.push({c:j.c,a0:W,a1:B})});let A=[],D=0;if($.hop2&&c.length){let j=new Set(c);j.add(n);let W=new Map;c.forEach(B=>{let ee=y.get(B),ae=yn[B];ae&&ae.forEach(P=>{if(j.has(P))return;let J=W.get(P);J||(J={i:P,s:0,vx:0,vy:0},W.set(P,J)),J.s++,J.vx+=Math.cos(ee),J.vy+=Math.sin(ee)})}),A=[...W.values()],D=A.length,A.sort((B,ee)=>ee.s-B.s||(be[ee.i].inb|0)-(be[B.i].inb|0)),A=A.slice(0,WM),A.forEach(B=>{B.a=Math.atan2(B.vy,B.vx)}),A.sort((B,ee)=>B.a-ee.a)}$.list=[],$.has=new Set,$.cnt[0]=1,$.cnt[1]=c.length,$.cnt[2]=A.length;let O=(j,W,B)=>{$.list.push({i:j,hop:W,ang:B,ma:0,sp:W?XM*Math.pow(ff[1]/ff[W],1.5):0}),$.has.add(j)};O(n,0,0),w.forEach(j=>O(j.j,1,j.a));{let j=-1/0,W=A.map(ee=>{let ae=ee.a;for(;ae<j;)ae+=C;return j=ae,ae}),B=W.length?W[0]:0;A.forEach((ee,ae)=>{let P=B+(ae+.5)/A.length*C;O(ee.i,2,.55*W[ae]+.45*P)})}$.hint={trunc:u?yn[n].size:0,hop2total:D,hop2n:A.length},N0(),p("mmleg2").style.display=A.length?"":"none",pf(),Ra(),JM(T),QM(n),$M(n),nS(),iS($.list),mf(!1),aS(),Vn(n,!0),gf(n)}function N0(){let n=$.hint||{};p("mmhint").innerHTML=(n.trunc?N("mm.trunc",{t:n.trunc,n:uf})+"<br>":"")+(n.hop2total>n.hop2n?N("mm.trunc2",{t:n.hop2total,n:n.hop2n})+"<br>":"")+N("mm.hintfull")+(yt()?" \xB7 "+N("mm.hintopen"):"")}function aS(){let n=p("mmcrumbs");n.innerHTML="",$.trail.slice(-8).forEach((a,l,c)=>{if(l){let m=document.createElement("i");m.textContent="\u203A",n.appendChild(m)}let u=document.createElement("span");u.textContent=be[a].n,l===c.length-1?u.className="here":u.onclick=()=>oo(a),n.appendChild(u)}),p("mmback").classList.toggle("live",$.trail.length>1)}p("mmback").onclick=()=>{$.trail.length<2||($.trail.pop(),oo($.trail[$.trail.length-1],{push:!1}))};function gf(n){let a=$.sel;$.sel=n;let l=be[n],c=sn[n]&&sn[n].color||Au;p("mmside").style.setProperty("--nodec","#"+c.getHexString()),p("mm-kind").textContent=(l.k==="raw"?"RAW ARCHIVE":"WIKI CONCEPT")+(l.d?" \xB7 "+l.d:"")+(n===$.root?" \xB7 "+N("mm.isroot"):""),p("mm-name").textContent=l.n,p("mm-path").textContent=l.p+"  \xB7  "+l.w+" words  \xB7  \u2190"+l.inb;let u=xm(n);p("m-pl").textContent=u.links,p("m-mo").textContent=u.moons,p("m-mo2").textContent=u.far;let m=(l.t||[]).slice(0,12);p("mm-tagsec").style.display=m.length?"":"none",p("mm-tags").innerHTML=m.map(T=>'<span class="tag">'+ge(T)+"</span>").join("");let h=p("mm-x");h.textContent=l.x||N("mm.nobody"),h.classList.toggle("none",!l.x);let y=p("mm-links");y.innerHTML=Zm(n),Jm(y,T=>oo(T));let w=l.n.length>10?l.n.slice(0,10)+"\u2026":l.n;p("mm-go").textContent=Ye(w),p("mm-center").style.display=n===$.root?"none":"",a!==n&&(p("mmside").scrollTop=0)}function I0(n){$.hop2=!!n,z.mmHop=$.hop2,ce(),p("mm-hop").classList.toggle("on",$.hop2),mt&&$.root>=0&&oo($.root,{push:!1})}p("mm-hop").onclick=()=>I0(!$.hop2),p("mm-hop").classList.toggle("on",$.hop2);function O0(n){if($.list.length<2)return;let a=$.list.findIndex(c=>c.i===$.sel);a<0&&(a=0);let l=(a+n+$.list.length)%$.list.length;Vn($.list[l].i,!0)}function vf(n){let a=n!==void 0&&n>=0?n:Ke;if(a<0||a>=H){re(N("need.node"));return}mt=!0,$.anchor.set(se[a*3],se[a*3+1],se[a*3+2]),P0(!0),KM(),As(),an=-1,ei=0,p("mind").classList.add("on"),p("hud").classList.add("mindon"),$.trail=[],oo(a),mf(!0),A0(!0,a)}function Ds(){mt&&(mt=!1,A0(!1,-1),p("mind").classList.remove("on"),p("hud").classList.remove("mindon"),P0(!1),$.guide&&($.guide.visible=!1),$.sect&&($.sect.visible=!1),$.star&&($.star.visible=!1),$.holo&&($.holo.visible=!1,$.holo.userData.flare.visible=!1),$.retic&&($.retic.visible=!1),$.pRoot=[],$.pCross=[],$.list.length=0,$.has.clear(),$.cnt[0]=$.cnt[1]=$.cnt[2]=0,Ra(),qt&&$.root>=0&&$.root<H&&(Cf(0),oe.follow=$.root,oe.tgtD.set(se[$.root*3],se[$.root*3+1],se[$.root*3+2]),oe.distD=R(et[$.root]*34+240,240,3e3),Rr()))}function xf(){mt?Ds():vf()}p("mm-close").onclick=Ds,p("mm-go").onclick=()=>{let n=$.sel;Ds(),Vn(n),Fd(n,!0)},p("mm-center").onclick=()=>{$.sel!==$.root&&oo($.sel)},p("mm-open").onclick=n=>wt($.sel,n),p("i-mm").onclick=()=>vf(Ke);let ei=0,yf=0,wf=0,bf=0,qi=-1,$l=!1,Cr=new E.Vector2(0,0),_f=0,Mf=-1,Sf=-1e4,Ef=-1e4,B0=0,U0=0,sS=7,lS=30,cS=420,dS=20;gn.addEventListener("pointerdown",n=>{if(ei=n.button===2?2:1,yf=n.clientX,wf=n.clientY,bf=0,qi=-1,B0=n.clientX,U0=n.clientY,$l=!0,Cr.x=d(n),Cr.y=f(n),ei===1&&n.shiftKey&&!Y.on){let a=Gu(Cr.x,Cr.y,an);a>=0&&(qi=a,Nl=a,Fa.add(a))}try{gn.setPointerCapture(n.pointerId)}catch(a){}}),gn.addEventListener("pointermove",n=>{let a=n.clientX-yf,l=n.clientY-wf;yf=n.clientX,wf=n.clientY,Cr.x=d(n),Cr.y=f(n),$l=!0,ei&&n.pointerType==="mouse"&&n.buttons===0&&Yd(),ei&&(bf+=Math.abs(a)+Math.abs(l),qi>=0?hS(qi,Cr.x,Cr.y,1/60):ei===2?G_(a,l):U_(a*.0104,l*.0104,!0))});function Yd(){ei&&(qi>=0&&(Fa.add(qi),Nl=-1,qi=-1),ei=0)}gn.addEventListener("pointercancel",Yd),gn.addEventListener("lostpointercapture",n=>{setTimeout(Yd,0)}),g("blur",Yd),gn.addEventListener("pointerenter",()=>{$l=!0}),gn.addEventListener("pointerleave",()=>{ei||($l=!1,an=-1)}),g("pointerup",n=>{if(!ei)return;let a=Math.hypot(n.clientX-B0,n.clientY-U0)<=sS&&bf<lS;if(qi>=0)Fa.add(qi),Nl=-1,a&&z0(qi,n),qi=-1;else if(!(ei===1&&a&&Y.on)){if(ei===1&&a){Uf();let l=Gu(d(n),f(n),an);l>=0?(an=l,z0(l,n)):Vn(-1)}}ei=0});function z0(n,a){if(x.on){yt()&&wt(n,a);return}if(yt()&&(a.ctrlKey||a.metaKey)){Vn(n),wt(n,a);return}let l=performance.now(),c=Math.hypot(a.clientX-Sf,a.clientY-Ef)<dS;if(l-_f<cS&&(Mf===n||c)){if(_f=0,Mf=-1,Sf=Ef=-1e4,mt){oo(n);return}Vn(n),vf(n);return}_f=l,Mf=n,Sf=a.clientX,Ef=a.clientY,Vn(n)}gn.addEventListener("contextmenu",n=>n.preventDefault());let Af=new E.Vector3,G0=new E.Vector3,V0=new E.Vector3;gn.addEventListener("wheel",n=>{n.preventDefault();let a=Math.exp(n.deltaY*.0011);if(a<1&&oe.follow<0&&!mt&&!Y.on){let l=d(n),c=f(n);Af.set(l,c,.5).unproject(ke).sub(ke.position).normalize(),G0.set(0,0,-1).applyQuaternion(ke.quaternion);let u=Af.dot(G0);if(u>.2){let m=ke.position.distanceTo(oe.tgtD);V0.copy(ke.position).addScaledVector(Af,m/u),oe.tgtD.lerp(V0,1-a)}}z_(a)},{passive:!1});let jd=new E.Vector3,H0=new E.Vector3;function hS(n,a,l,c){H0.set(se[n*3],se[n*3+1],se[n*3+2]);let u=ke.position.distanceTo(H0);jd.set(a,l,.5).unproject(ke).sub(ke.position).normalize().multiplyScalar(u).add(ke.position);let m=R(oe.dist*.3,30,420),h=1-Math.pow(6e-4,Math.min(c,.05)),y=1/Math.max(.001,c);for(let w=0;w<3;w++){let T=n*3+w,L=se[T]-un[T],A=(w===0?jd.x:w===1?jd.y:jd.z)-L,D=un[T];un[T]=F(D,R(A,-m,m),h),Yr[T]=(un[T]-D)*y*.35}}function uS(n){return!n||n.nodeType!==1?!1:/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)||n.isContentEditable?!0:!!(n.closest&&n.closest('input,textarea,select,[contenteditable="true"],[contenteditable=""],.cm-editor'))}g("keydown",n=>{if(x.on||kd||uS(n.target))return;X();let a=n.key.toLowerCase();if(SE()){n.preventDefault(),hc();return}if(ME()){n.preventDefault(),(a==="escape"||n.key==="?")&&dh();return}if(Y.on){a==="escape"?(n.preventDefault(),Y.rec?cf():Y.cd?w0():m0()):a==="g"?(n.preventDefault(),za()):a===" "&&(n.preventDefault(),n.repeat||Wl());return}if(n.key==="?"){n.preventDefault(),ch();return}if(mt){if(a==="enter"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),wt($.sel,n);return}if(a==="escape"||a==="m")n.preventDefault(),Ds();else if(a==="arrowright"||a==="arrowdown"||a==="tab")n.preventDefault(),O0(n.shiftKey&&a==="tab"?-1:1);else if(a==="arrowleft"||a==="arrowup")n.preventDefault(),O0(-1);else if(a==="enter")n.preventDefault(),$.sel!==$.root&&oo($.sel);else if(a==="backspace")n.preventDefault(),p("mmback").onclick();else if(a==="f")n.preventDefault(),mf(!0);else if(a==="g")n.preventDefault(),p("mm-go").onclick();else if(a==="2")n.preventDefault(),I0(!$.hop2);else return;return}if(a==="o"&&yt()&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.preventDefault(),wt(Ke,n);return}if((n.ctrlKey||n.metaKey)&&a==="k"){n.preventDefault(),Id();return}if(a==="/")n.preventDefault(),Id();else if(a==="m")n.preventDefault(),xf();else if(a==="r")zu();else if(a==="l")Hu();else if(a==="x")Wu();else if(a==="g")n.preventDefault(),za();else if(a===" ")n.preventDefault(),n.repeat||Wl();else if(a==="p")n.preventDefault(),zd();else if(a==="c"&&!n.ctrlKey&&!n.metaKey&&!n.altKey)n.preventDefault(),lf();else if(a==="u")n.preventDefault(),Yo(!Se.on);else if(a==="h"){let l=p("hud").style.display!=="none";p("hud").style.display=l?"none":"",l&&re(N("hud.off"),2600)}else if(a==="escape"){if(Uf())return;Te.on?Ss(!1):ur.length?r0():bs()||hr>=0?Wm():to?(to=!1,p("r-broken").classList.remove("on")):(Vn(-1),eo="")}});let di=null,Xt=-1,Fs=!1,Xi={uStar:{value:new E.Vector4(0,0,0,100)},uStarCol:{value:new E.Vector4(1,1,1,1)},uOcc:{value:new E.Vector4(0,0,0,0)},uOccS:{value:6},uRingS:{value:new E.Vector4(0,1,0,0)},aSurf:{value:new E.Vector4(0,0,8,1)}},ec=new Float32Array(4),tc=new Float32Array(4);function fS(){if(di)return;let n=new E.MeshPhongMaterial({shininess:18,specular:725014,emissive:132620});n.extensions={derivatives:!0},n.onBeforeCompile=a=>{a.uniforms.uStar=Xi.uStar,a.uniforms.uStarCol=Xi.uStarCol,a.uniforms.uOcc=Xi.uOcc,a.uniforms.uOccS=Xi.uOccS,a.uniforms.uRingS=Xi.uRingS,a.uniforms.aSurf=Xi.aSurf,Dm(a,!1),Sm(a,!1)},di=new E.Mesh(new E.SphereGeometry(1,96,64),n),di.visible=!1,bt.add(di)}function pS(){return!H||Te.on?-1:(a=>{if(a<0||a>=H||a===at)return!1;let l=se[a*3]-ke.position.x,c=se[a*3+1]-ke.position.y,u=se[a*3+2]-ke.position.z;return Math.sqrt(l*l+c*c+u*u)<et[a]*70})(Ke)?Ke:-1}function mS(n){return fS(),Nm(n,tc,0),Xi.aSurf.value.set(tc[0],tc[1],tc[2],tc[3]),!0}function gS(n){let a=pS();if(a!==Xt&&(Xt=a,Fs=!1),Xt>=0&&!Fs&&(Fs=mS(Xt)),!!di){if(Xt<0||!Fs){di.visible=!1;return}di.visible=!0,di.position.set(se[Xt*3],se[Xt*3+1],se[Xt*3+2]);{let l=ps?Fm[ps[Xt]]:0;di.scale.set(et[Xt],et[Xt]*(1-l),et[Xt])}Go&&(Ld(Xt,z.spr,Hi,ec),Xi.uStar.value.set(ec[0],ec[1],ec[2],ec[3]),Xi.uStarCol.value.set(Vo[Xt*4],Vo[Xt*4+1],Vo[Xt*4+2],Vo[Xt*4+3]),Xi.uOcc.value.set(vi[Xt*4],vi[Xt*4+1],vi[Xt*4+2],vi[Xt*4+3]),Xi.uOccS.value=xd[Xt]||6,Qn&&Xi.uRingS.value.set(Qn[Xt*4],Qn[Xt*4+1],Qn[Xt*4+2],Qn[Xt*4+3])),km(Xt,di.quaternion)}}function vS(){di&&(bt.remove(di),di.geometry.dispose(),di.material.dispose(),di=null,Xt=-1,Fs=!1)}let Tf=performance.now(),nc=60,tn=0,ao=0,Yi=new E.Matrix4,W0=new E.Quaternion,so=new E.Vector3,ji=new E.Vector3,q0=new E.Vector3,_t={base:x.on&&!S.on?1:Math.min(devicePixelRatio||1,2),now:1,want:1,still:0,hold:0,ceil:2,px:0,py:0,pz:0,fx:0,fy:0,fz:0,had:!1},X0=13e6,xS=1.6,Kd=0;function Lf(){return _t.still<.45?1:_t.still<1.1?Math.min(1.45,_t.ceil):_t.ceil}function yS(n){if(x.on||Y.on)return;if(V.on){_t.hold=0;return}let a=ke.matrixWorld.elements,l=a[12],c=a[13],u=a[14],m=-a[8],h=-a[9],y=-a[10],w=!_t.had;if(!w){let j=s()*.5/Math.tan(ke.fov*Math.PI/360),W=Math.max(1,oe.dist),B=Math.hypot(l-_t.px,c-_t.py,u-_t.pz),ee=Math.hypot(m-_t.fx,h-_t.fy,y-_t.fz);w=(B/W+ee)*j>.0625}_t.px=l,_t.py=c,_t.pz=u,_t.fx=m,_t.fy=h,_t.fz=y,_t.had=!0,Kd=qt?Kd+n:0;let T=Kd<xS||Wo!==0||ki!==z.gap;w||T||!qt||mt?_t.still=0:_t.still+=n;let L=Lf();if(_t.hold+=n,_t.now>1&&_t.hold>1&&nc<42){_t.ceil=Math.max(1,_t.now-.55),_t.now=1,_t.hold=0,Y0();return}if(Math.abs(L-_t.now)<.01)return;let A=o(),D=s(),O=_t.base;L>_t.now&&A*D*O*O*L*L>X0&&(_t.ceil=Math.max(1,Math.sqrt(X0/(A*D*O*O))),Math.abs(Lf()-_t.now)<.01)||(_t.now=Lf(),_t.hold=0,Y0())}function Y0(){Lt.setPixelRatio(_t.base*_t.now),Dr()}function Dr(){Y.on&&SM();let n=Y.on?Y.hole.w:o(),a=Y.on?Y.hole.h:s();Lt.setSize(n,a,!1),ke.aspect=n/a,ke.updateProjectionMatrix();let l=a/(2*Math.tan(ke.fov*Math.PI/360))*(Lt.getPixelRatio()/_t.base);Lr.forEach(u=>{u.uniforms&&(u.uniforms.uScale.value=l)});let c=Lt.getPixelRatio();ym(Math.max(1,Math.round(n*c)),Math.max(1,Math.round(a*c))),_n()}g("resize",Dr);let wS=n=>n.kind==="shell"?n.inc:n.inc*z.tlt,Pn=new Float32Array(3),kn=new Float32Array(3);function bS(n,a){let l=1-2*(a+.5)/Math.max(1,n.sN||1),c=Math.sqrt(Math.max(0,1-l*l)),u=a*Ge,m=Math.cos(u)*c,h=l,y=Math.sin(u)*c,w=Math.abs(m)<.9?1:0,T=Math.abs(m)<.9?0:1,L=T*y-0*h,A=0*m-w*y,D=w*h-T*m,O=Math.hypot(L,A,D)||1;L/=O,A/=O,D/=O,n.su=[L,A,D],n.sv=[h*D-y*A,y*L-m*D,m*A-h*L]}let Fr=new Float32Array(2);function Rf(n,a){if(!(n>1e-4)){Fr[0]=Math.cos(a),Fr[1]=Math.sin(a);return}let l=Math.sin(a),c=a+n*l*(1+n*Math.cos(a));for(let u=0;u<2;u++){let m=Math.cos(c);c-=(c-n*Math.sin(c)-a)/(1-n*m||1e-6)}Fr[0]=Math.cos(c)-n,Fr[1]=Math.sqrt(1-n*n)*Math.sin(c)}function Zd(n){let a=wS(n),l=Math.cos(a),c=Math.sin(a),u=z.sph;if(u<.001||!n.su)return Pn[0]=1,Pn[1]=0,Pn[2]=0,kn[0]=0,kn[1]=c,kn[2]=l,j0(n);let m=n.su,h=n.sv,y=m[0]<0?-1:1,w=1+(m[0]*y-1)*u,T=m[1]*y*u,L=m[2]*y*u,A=h[0]*y*u,D=c+(h[1]*y-c)*u,O=l+(h[2]*y-l)*u,j=Math.hypot(w,T,L)||1,W=Math.hypot(A,D,O)||1;Pn[0]=w/j,Pn[1]=T/j,Pn[2]=L/j,kn[0]=A/W,kn[1]=D/W,kn[2]=O/W,j0(n)}function j0(n){let a=n.aop;if(!a)return;let l=Math.cos(a),c=Math.sin(a);for(let u=0;u<3;u++){let m=Pn[u],h=kn[u];Pn[u]=m*l+h*c,kn[u]=h*l-m*c}}function K0(n,a,l,c){hd||(Ml[n]=l);let u=Fi[n];if(c){let m=Ml[n]/(l>1e-4?l:1e-4),h=m<.06?.06:m>6?6:m;u+=c*a.sp*h*Math.sqrt(h),Fi[n]=u}return u}function Cf(n){let a=n*z.spd;tn+=a;let l=!1,c=Hi,u=c>.001?Math.pow(c,-1.5):1;if(Ne.forEach((h,y)=>{if(h.oR===void 0)return;h.oMA===void 0&&(h.oMA=h.oA0),h.oMA+=a*h.oSp*u;let w=h.oMA,T=h.oR*c;if(h.pos.set(Math.cos(w)*T,h.oY*c,Math.sin(w)*T),Pi){let L=Pi.geometry.attributes.position.array;if(L[y*3]=h.pos.x,L[y*3+1]=h.pos.y,L[y*3+2]=h.pos.z,gi){let A=gi.geometry.attributes.position.array,O=(h.reachA!==void 0?h.reachA+h.reachB*ki:h.reach||120)*.42*z.spr,j=Math.cos(h.hzA||0)*O,W=Math.sin(h.hzA||0)*O,B=y*9;A[B]=h.pos.x,A[B+1]=h.pos.y,A[B+2]=h.pos.z,A[B+3]=h.pos.x+j,A[B+4]=h.pos.y+O*.18,A[B+5]=h.pos.z+W,A[B+6]=h.pos.x-j,A[B+7]=h.pos.y-O*.18,A[B+8]=h.pos.z-W}l=!0}}),l&&(Pi.geometry.attributes.position.needsUpdate=!0,gi&&(gi.geometry.attributes.position.needsUpdate=!0)),Ne.forEach(h=>{h.si!==void 0&&(h.sy+=.0016,h.sx+=7e-4,h.rz+=.0021)}),tr&&(tr.rotation.y=tn*85e-7,tr.scale.set(c,.68*c,c)),Oo&&(Oo.rotation.y=-tn*55e-6,Oo.scale.setScalar(c)),ba&&ba.scale.setScalar(c),jr&&jr.visible&&jr.scale.setScalar(c),pt){let h=pt.userData;pt.position.set(se[at*3],se[at*3+1],se[at*3+2]),h.surfMat.uniforms.uTime.value=tn*.001,h.rimMat.uniforms.uTime.value=tn*.001,h.proMat.uniforms.uTime.value=tn*.001,h.rimMat.uniforms.uAmt.value=.8+.28*Math.sin(tn*.0017+.4)+.1*Math.sin(tn*.0043);let y=1+Math.sin(tn*85e-5)*.022,w=Te.on?ai[at]:1;pt.visible=w>.001&&!mt;let T=z.briSun;h.halo.material.opacity=.085*T,h.rimMat.uniforms.uAmt.value*=R(T,.15,2.4),pt.scale.setScalar(w*(et[at]/(h.R||1))),h.surface.scale.setScalar(y),h.halo.scale.setScalar(1+Math.sin(tn*61e-5+1.4)*.05),Td.intensity=h.lit*R(w,0,1)*z.briSun}let m=z.spr;for(let h=0;h<H;h++){let y=xt[h];if(y.kind==="moon")continue;if(y.kind==="core"){se[h*3]=un[h*3],se[h*3+1]=un[h*3+1],se[h*3+2]=un[h*3+2];continue}Zd(y);let w,T=y.y;if(y.kind==="wiki"){let D=Math.max(.05,(ls.step*ki+y.gapA)/(y.step0||1));w=(y.inner+(y.r0-y.inner)*D)*m}else w=y.r0*c,T*=c;y.aNow=w,T*=1-z.sph,Rf(y.ecc,K0(h,y,w,a));let L=Fr[0],A=Fr[1];se[h*3]=y.anchor.pos.x+(L*Pn[0]+A*kn[0])*w+un[h*3],se[h*3+1]=y.anchor.pos.y+(L*Pn[1]+A*kn[1])*w+T+un[h*3+1],se[h*3+2]=y.anchor.pos.z+(L*Pn[2]+A*kn[2])*w+un[h*3+2]}for(let h=0;h<H;h++){let y=xt[h];if(y.kind!=="moon")continue;let w=y.anchorNode;Zd(y);let T=y.r0*m;y.aNow=T,Rf(y.ecc,K0(h,y,T,a));let L=Fr[0],A=Fr[1];se[h*3]=se[w*3]+(L*Pn[0]+A*kn[0])*T+un[h*3],se[h*3+1]=se[w*3+1]+(L*Pn[1]+A*kn[1])*T+un[h*3+1],se[h*3+2]=se[w*3+2]+(L*Pn[2]+A*kn[2])*T+un[h*3+2]}mt&&(jM(a),ZM()),hd=!0}function _S(n){let a=1-Math.pow(.004,n);if(mt){for(let l=0;l<H;l++)Yn[l]=F(Yn[l],$.has.has(l)?1:0,a);Z0(n);return}for(let l=0;l<H;l++){let c=sn[l],u=c.on?1:.02;if(eo&&(u*=cd[l].includes(eo)?1:.07),to&&(u*=(be[l].bk|0)>0?1:.05),bs()?u*=Ba.has(l)?1:.05:Ke>=0&&(l===Ke?u*=1:Gl.has(l)?u*=.92:u*=.24),Te.on){u=ai[l]>0?c.on?1:.02:0,Yn[l]=u?Math.min(u,Yn[l]+n*9):0;continue}Yn[l]=F(Yn[l],u,a)}Z0(n)}let Ko=new E.Quaternion,Df=new E.Euler;function Z0(n){if(ms&&(ms.uniforms.uTime.value=tn*.001,ms.uniforms.uBright.value=R(z.briSys*1.6,0,2.2)),!Ne||!Ne.length)return;let a=1-Math.pow(.004,n),l=Pi?Pi.geometry.attributes.aAlpha:null,c=gi?gi.geometry.attributes.aAlpha:null,u=gi?gi.geometry.attributes.aSize:null,m=!1;Ne.forEach((h,y)=>{if(!h.op0)return;if(c&&h.tier===0){let j=Math.max(60,(h.reachA!==void 0?h.reachA+h.reachB*ki:h.reach||120)*z.spr),W=ke.position.distanceTo(h.pos),B=R((W/j-1.5)/2.5,0,1),ee=(mt?0:h.on?1:0)*B*B*z.briSys,ae=1+.04*Math.sin(tn*19e-5+h.oA0*1.7);for(let P=0;P<3;P++){let J=y*3+P;c.array[J]=F(c.array[J],ee*(P?.045:.075),a),u.array[J]=j*(P?3.4:5)*ae}c.needsUpdate=!0,u.needsUpdate=!0}let w=mt?0:h.on?1:0;Te.on&&(w*=Te.u>=h.genT?R((Te.u-h.genT)/Te.grow,0,1):0);let T=h.vis=F(h.vis===void 0?w:h.vis,w,a),L=h.tier===0?z.briSys:1;l&&(l.array[y]=h.op0.glow*T*L,m=!0);let A=h.si;if(A===void 0||!Bo)return;let D=T>.006?h.sR:0,O=1+Math.sin(tn*.0011+h.oA0*3.1)*.035;Ko.identity(),so.set(D*O,D*O,D*O),Yi.compose(h.pos,Ko,so),Bo.setMatrixAt(A,Yi),ud[A]=h.op0.core*T*R(L*2.2,0,1),Ko.setFromEuler(Df.set(h.sx,h.sy,0)),so.set(D,D,D),Yi.compose(h.pos,Ko,so),Ma.setMatrixAt(A,Yi),fd[A]=h.op0.shell*T*L,Ko.setFromEuler(Df.set(h.rx,0,h.rz)),Yi.compose(h.pos,Ko,so),Sa.setMatrixAt(A,Yi),pd[A]=h.op0.ring*T*L,Ko.setFromEuler(Df.set(h.rx*.72,h.rz*.3,-h.rz*.86)),Yi.compose(h.pos,Ko,so),Ea.setMatrixAt(A,Yi),md[A]=h.op0.ring2*T*L*(.72+.38*Math.sin(tn*52e-5+h.oA0*2.3))}),m&&(l.needsUpdate=!0),Bo&&[Bo,Ma,Sa,Ea].forEach(h=>{h.instanceMatrix.needsUpdate=!0,h.geometry.attributes.aAlpha.needsUpdate=!0})}let ic={ref:1,k:1.15,floor:.3},J0=new E.Frustum,MS=new E.Matrix4,Ff=new E.Sphere;function SS(){if(!_a)return;let n=_a.material.uniforms,a=pt?pt.position:ji.set(0,0,0),l=ke.position.distanceTo(a),c=R((l/n.uR0.value-1.6)/2.4,0,1),u=z.zod*c*c*.16;(mt||!pt||!pt.visible)&&(u=0),Te.on&&at>=0&&(u*=R(ai[at],0,1)),n.uAmt.value=u,_a.visible=u>5e-4,_a.visible&&(_a.position.copy(a),n.uSun.value.copy(a),n.uCam.value.copy(ke.position))}function Pf(n){let a=1-(n/ic.ref-1)*ic.k;return a>1?1:a<ic.floor?ic.floor:a}function ES(){ic.ref=Math.max(60,oe.dist),j1(),ke.updateMatrixWorld(),J0.setFromProjectionMatrix(MS.multiplyMatrices(ke.projectionMatrix,ke.matrixWorldInverse))}let Ps={core:1,wiki:1,moon:1,spiral:1,shell:1};function AS(){Ps.core=z.briSun,Ps.wiki=z.briPl,Ps.moon=z.briMn,Ps.spiral=Ps.shell=z.briPl}function TS(){if(!H||!mn||!mn.instanceColor)return;let n=mn.instanceColor.array,a=z.bri;AS();let l=Te.on,c=ur.length>0,u=ke.position,m=u.x,h=u.y,y=u.z,w=z.spr,T=Hi,L=s()*.5/Math.tan(ke.fov*Math.PI/360),A=Vi.attributes.aStar;for(let D=0;D<H;D++){let O=mt&&!$.has.has(D),j=O?xt[D].kind:mt?"wiki":xt[D].kind,W=j!==xt[D].kind&&D===at;if(ji.set(se[D*3],se[D*3+1],se[D*3+2]),Ld(D,w,T,Go.subarray(D*4,D*4+4)),vi[D*4+3]>0)if(mt)vi[D*4]=0,vi[D*4+1]=1e7,vi[D*4+2]=0;else{let ye=xt[D].anchorNode;vi[D*4]=se[ye*3],vi[D*4+1]=se[ye*3+1],vi[D*4+2]=se[ye*3+2]}let B=D===at&&pt&&!mt?0:et[D];O&&(B=0),D===Xt&&Fs&&(B=0),l&&(B*=ai[D]),c&&Jn[D]>.004&&(B*=1+Jn[D]*.16),km(D,W0);let ee=ps?Fm[ps[D]]:0;so.set(B,B*(1-ee),B),Yi.compose(ji,W0,so),mn.setMatrixAt(D,Yi);let ae=.1+Yn[D]*.9;D===Ke?ae=1:D===an&&(ae=Math.min(1,ae*1.35)),c&&Jn[D]>.004&&(ae+=Jn[D]*.9);let P=Ps[j]||1,J=Math.min(1.8,ae*(.55+a*P*.45));n[D*3]=ct[D*3]*J,n[D*3+1]=ct[D*3+1]*J,n[D*3+2]=ct[D*3+2]*J,Sl[D*3]=se[D*3],Sl[D*3+1]=se[D*3+1],Sl[D*3+2]=se[D*3+2];let fe=Yn[D]*(j==="wiki"?.62:j==="core"?1:.38);W&&(fe*=.5);let _e=se[D*3]-m,Ce=se[D*3+1]-h,ie=se[D*3+2]-y,Re=Math.sqrt(_e*_e+Ce*Ce+ie*ie);if(j!=="core"){let ye=Go[D*4]-se[D*3],we=Go[D*4+1]-se[D*3+1],Ee=Go[D*4+2]-se[D*3+2],Pe=Math.sqrt(ye*ye+we*we+Ee*Ee),We=.5*(1+(ye*_e+we*Ce+Ee*ie)/(Pe*Re+1e-6));fe*=.12+.88*We;let Ze=xt[D].aNow;if(Ze>1&&!mt){let Me=Ze/(Pe+1e-6);fe*=Me*Me<.45?.45:Me*Me>2.2?2.2:Me*Me}let le=et[D]*L/Math.max(1,Re);le>5&&(fe*=Math.max(.15,1-(le-5)/12))}D===Ke?fe=Math.min(1.6,fe*2.1):Gl.has(D)&&(fe*=1.5),l&&is[D]&&(fe*=2.6),!l&&!mt&&wa[D]>.002&&(fe+=wa[D]*1.9),c&&Jn[D]>.004&&(fe+=Jn[D]*2.2),fe*=Pf(Re),O&&(fe=0),vd[D]=Math.min(2.6,fe*a*P),(l||Xu)&&(Uo[D]=zo[D]*(l?ai[D]:1))}if(zn){for(let D=0;D<xi.length;D++){let O=xi[D];ji.set(se[O*3],se[O*3+1],se[O*3+2]);let j=et[O]*ss[D],W=j/Math.max(1,ke.position.distanceTo(ji));j*=b_(R((W-.0052)/.0123,0,1)),l&&(j*=ai[O]),Yi.compose(ji,Md[D],so.set(j,j,j)),zn.setMatrixAt(D,Yi),Ld(O,w,T,Dl.subarray(D*4,D*4+4)),Dl[D*4+3]=j/(ss[D]||1)}zn.instanceMatrix.needsUpdate=!0,zn.geometry.attributes.aRing.needsUpdate=!0}(l||Xu)&&(nr.attributes.aSize.needsUpdate=!0,Xu=l),mn.instanceMatrix.needsUpdate=!0,mn.instanceColor.needsUpdate=!0,A&&(A.needsUpdate=!0),mn.geometry.attributes.aOcc&&(mn.geometry.attributes.aOcc.needsUpdate=!0),nr.attributes.position.needsUpdate=!0,nr.attributes.aAlpha.needsUpdate=!0}function LS(n){let a=cs[ds],l=a.mask,c=!!a.cross;if(Te.on){let m=Te.u,h=.016;for(let y=0;y<wn;y++){let w=Xe[y];if(!l[w[2]]||c&&sn[w[0]]===sn[w[1]]){Io[y]=0;continue}Io[y]=m<=dd[y]?0:R((m-dd[y])/h,0,1)}return}let u=Math.min(1,n*5.2);for(let m=0;m<wn;m++){let h=Xe[m],y=l[h[2]]&&!(c&&sn[h[0]]===sn[h[1]])?1:0,w=1-m%17*.028;Io[m]+=(y-Io[m])*u*w,Math.abs(y-Io[m])<.004&&(Io[m]=y)}}let lo=new Float32Array(3);function Q0(n){let a,l,c;if(n===at)a=se[n*3],l=se[n*3+1],c=se[n*3+2];else{let y=sn[n];if(!y||!y.pos)return-1;a=y.pos.x,l=y.pos.y,c=y.pos.z}lo[0]=a,lo[1]=l,lo[2]=c;let u=a-se[n*3],m=l-se[n*3+1],h=c-se[n*3+2];return Math.sqrt(u*u+m*m+h*h)}function RS(){if(!wn)return;let n=(.2+.34*(1-z.ten))*z.arc,a=.05+.09*(1-z.ten),l=mt?0:z.bnd,c=z.lnk,u=Ke,m=mt||ei?-1:an,h=Math.max(200,Ci||1200),y=bs(),w=!y&&u<0&&m<0&&!mt,T=ur.length>0?Jn:null,L=se,A=nm,D=im,O=Yn,j=om,W=z.lwd,B=0,ee=!1,ae=0,P=ke.position,J=P.x,fe=P.y,_e=P.z,Ce=s()*.5/Math.tan(ke.fov*Math.PI/360),ie=0;for(let Re=0;Re<wn;Re++){let ye=Xe[Re],we=ye[0],Ee=ye[1],Pe=ye[2],We=Io[Re],Ze=O[we],le=O[Ee],Me=(Ze<le?Ze:le)*(Pe===0?.55:.4)*c;if(mt&&(Me*=we===$.root||Ee===$.root?1.7:.3),y?Me*=ws.has(Re)?4.2:.05:u>=0?Me*=we===u||Ee===u?3.4:.22:m>=0&&(Me*=we===m||Ee===m?2.6:.55),T){let ft=T[we]>T[Ee]?T[we]:T[Ee];ft>.004&&(Me+=ft*1.5*c)}We<1&&(Me*=We>0?We:0);let Ae=ld[Re],Oe=L[we*3],nt=L[we*3+1],$e=L[we*3+2],st=L[Ee*3],ut=L[Ee*3+1],It=L[Ee*3+2],Ht=(Oe+st)*.5,zt=(nt+ut)*.5,Mn=($e+It)*.5,ea=Ht-J,cn=zt-fe,co=Mn-_e,Nr=Math.sqrt(ea*ea+cn*cn+co*co);Me*=Pf(Nr),S.on&&(Me*=S.linkGain);let ho=Oe-st,uo=nt-ut,fo=$e-It,dn=Math.sqrt(ho*ho+uo*uo+fo*fo);if(w){let ft=R((dn/h-.3)/.9,0,1);Me*=1-(S.on?S.linkRest:.68)*ft*ft*(3-2*ft)}let _g=0,Wf=0,Mg=0,hh=Math.sqrt(Ht*Ht+zt*zt+Mn*Mn);if(hh>1e-4&&dn>1e-4){let ft=Ht/hh,Zt=zt/hh,Bt=Mn/hh,Sn=(ft*ho+Zt*uo+Bt*fo)/(dn*dn),En=ft-Sn*ho,vn=Zt-Sn*uo,Ln=Bt-Sn*fo,Hn=Math.sqrt(En*En+vn*vn+Ln*Ln);if(Hn>.08){let Oi=dn*a/Hn;_g+=En*Oi,Wf+=vn*Oi,Mg+=Ln*Oi}}Wf+=dn*n;let Sg=Ht+_g,Eg=zt+Wf,Ag=Mn+Mg,po=Oe+(Sg-Oe)*(2/3),mo=nt+(Eg-nt)*(2/3),go=$e+(Ag-$e)*(2/3),vo=st+(Sg-st)*(2/3),xo=ut+(Eg-ut)*(2/3),yo=It+(Ag-It)*(2/3);if(l>.002){let ft=Q0(we);if(ft>=0){let Bt=l*(dn<ft?dn/(ft>.001?ft:.001):1);po+=(lo[0]-po)*Bt,mo+=(lo[1]-mo)*Bt,go+=(lo[2]-go)*Bt}let Zt=Q0(Ee);if(Zt>=0){let Bt=l*(dn<Zt?dn/(Zt>.001?Zt:.001):1);vo+=(lo[0]-vo)*Bt,xo+=(lo[1]-xo)*Bt,yo+=(lo[2]-yo)*Bt}if(dn>1e-4){let Bt=-ho/dn,Sn=-uo/dn,En=-fo/dn,vn=(po-Oe)*Bt+(mo-nt)*Sn+(go-$e)*En,Ln=vn<dn*.08?dn*.08:vn>dn*.45?dn*.45:vn;if(Ln!==vn){let gr=Ln-vn;po+=Bt*gr,mo+=Sn*gr,go+=En*gr}let Hn=(vo-Oe)*Bt+(xo-nt)*Sn+(yo-$e)*En,Oi=Hn<dn*.55?dn*.55:Hn>dn*.92?dn*.92:Hn;if(Oi!==Hn){let gr=Oi-Hn;vo+=Bt*gr,xo+=Sn*gr,yo+=En*gr}}}let Tg=0;{let ft=Oe-2*po+vo,Zt=nt-2*mo+xo,Bt=$e-2*go+yo,Sn=po-2*vo+st,En=mo-2*xo+ut,vn=go-2*yo+It,Ln=ft*ft+Zt*Zt+Bt*Bt,Hn=Sn*Sn+En*En+vn*vn;Tg=Math.sqrt(Ln>Hn?Ln:Hn)}let Lg=!1;if(We>.002&&Me>.002){Ff.center.set(Ht,zt,Mn);let ft=dn*.5,Zt=po-Ht,Bt=mo-zt,Sn=go-Mn,En=Math.sqrt(Zt*Zt+Bt*Bt+Sn*Sn);En>ft&&(ft=En);let vn=vo-Ht,Ln=xo-zt,Hn=yo-Mn,Oi=Math.sqrt(vn*vn+Ln*Ln+Hn*Hn);Oi>ft&&(ft=Oi),Ff.radius=ft,J0.intersectsSphere(Ff)||(Lg=!0,ie++)}if(We<=.002||Me<=.002||Lg){if(Ae.zero){B+=j,Ae.str=0,Ae.ty=Pe;continue}for(let ft=0;ft<j;ft++)A[B*3]=Oe,A[B*3+1]=nt,A[B*3+2]=$e,D[B*3]=0,D[B*3+1]=0,D[B*3+2]=0,B++;Ae.str=0,Ae.ty=Pe,Ae.zero=!0,ee=!0;continue}Ae.zero=!1,ee=!0;let mr=S1(Tg*Ce/(Nr>1?Nr:1),kl),Va=0;if(mr>=6&&Pe!==0){let ft=dn*Ce/(Nr>1?Nr:1)/(mr-1);Va=Math.round(26/(ft>.01?ft:.01)),Va=Va<2?2:Va>7?7:Va}let fc=W*(Pe===0?1:.86)*(S.on?S.linkWidth:1);u>=0&&(we===u||Ee===u)&&(fc*=1.5),fc<.5&&(Me*=fc/.5,fc=.5);let wo=dm[Pe],Os=.5,TE=wo.r*Me,LE=wo.g*Me,RE=wo.b*Me,CE=(ct[we*3]-wo.r)*Os*Me,DE=(ct[we*3+1]-wo.g)*Os*Me,FE=(ct[we*3+2]-wo.b)*Os*Me,PE=(ct[Ee*3]-wo.r)*Os*Me,kE=(ct[Ee*3+1]-wo.g)*Os*Me,NE=(ct[Ee*3+2]-wo.b)*Os*Me,Rg=1/(mr-1);kt[0]=Oe,kt[1]=nt,kt[2]=$e;for(let ft=1;ft<mr;ft++){let Zt=ft*Rg*We,Bt=1-Zt,Sn=Bt*Bt*Bt,En=3*Bt*Bt*Zt,vn=3*Bt*Zt*Zt,Ln=Zt*Zt*Zt;kt[ft*3]=Sn*Oe+En*po+vn*vo+Ln*st,kt[ft*3+1]=Sn*nt+En*mo+vn*xo+Ln*ut,kt[ft*3+2]=Sn*$e+En*go+vn*yo+Ln*It}let IE=fc*.5*Nr/Ce;for(let ft=0;ft<kl;ft++){if(ft>=mr){let Zi=B*3,Yf=(mr-1)*3,Cg=kt[Yf],Dg=kt[Yf+1],Fg=kt[Yf+2];A[Zi]=Cg,A[Zi+1]=Dg,A[Zi+2]=Fg,A[Zi+3]=Cg,A[Zi+4]=Dg,A[Zi+5]=Fg,D[Zi]=0,D[Zi+1]=0,D[Zi+2]=0,D[Zi+3]=0,D[Zi+4]=0,D[Zi+5]=0,B+=2;continue}let Zt=ft,Bt=Zt*3,Sn=kt[Bt],En=kt[Bt+1],vn=kt[Bt+2],Ln=(Zt>0?Zt-1:0)*3,Hn=(Zt<mr-1?Zt+1:mr-1)*3,Oi=ft>=mr||Va&&ft>0&&ft<mr-1&&ft%Va===0,gr=Oi?0:We<1&&ft>=mr-2?2.6:1,uh=2*Zt*Rg-1,qf=uh<0?-uh:0,Xf=uh>0?uh:0;Ad(A,D,B,Sn,En,vn,kt[Hn]-kt[Ln],kt[Hn+1]-kt[Ln+1],kt[Hn+2]-kt[Ln+2],Sn-J,En-fe,vn-_e,Oi?0:IE,(TE+CE*qf+PE*Xf)*gr,(LE+DE*qf+kE*Xf)*gr,(RE+FE*qf+NE*Xf)*gr),B+=2,Oi||ae++}Ae.ax=Oe,Ae.ay=nt,Ae.az=$e,Ae.bx=st,Ae.by=ut,Ae.bz=It,Ae.c1x=po,Ae.c1y=mo,Ae.c1z=go,Ae.c2x=vo,Ae.c2y=xo,Ae.c2z=yo,Ae.str=Me,Ae.ty=Pe,Ae.prog=We}$t.linkLive=ae,$t.linkCap=wn*kl,$t.linkCull=ie,ee&&(El.attributes.position.needsUpdate=!0,El.attributes.aColor.needsUpdate=!0)}function CS(){if(!rs)return;let n=z.trl>.02&&H>0&&!mt;if(rs.visible=n,!n){Ho.setDrawRange(0,0);return}let a=ke.position,l=a.x,c=a.y,u=a.z,m=s()*.5/Math.tan(ke.fov*Math.PI/360),h=gu,y=vu,w=se,T=Hi,L=z.spr,A=z.trl,D=0,O=0;for(let j=0;j<H&&D<Sd;j++){let W=wd[j],B=xt[W];if(!B||B.kind==="core"||!B.sp)continue;let ee=Yn[W];if(ee<.06)continue;let ae=w[W*3]-l,P=w[W*3+1]-c,J=w[W*3+2]-u,fe=ae*ae+P*P+J*J;if(fe<1)continue;let _e=Math.sqrt(fe),Ce=et[W]*m/_e;if(Ce<.9)continue;let ie=Ce>4?1:(Ce-.9)/3.1,Re,ye,we=B.y;if(B.kind==="moon"){let cn=B.anchorNode;Re=B.r0*L,$0.set(w[cn*3],w[cn*3+1],w[cn*3+2]),ye=$0,we=0}else if(B.kind==="wiki"){let cn=Math.max(.05,(ls.step*ki+B.gapA)/(B.step0||1));Re=(B.inner+(B.r0-B.inner)*cn)*L,ye=B.anchor.pos}else Re=B.r0*T,we*=T,ye=B.anchor.pos;if(!ye||!(Re>.01))continue;let Ee=Fi[W];Zd(B);let Pe=Pn[0],We=Pn[1],Ze=Pn[2],le=kn[0],Me=kn[1],Ae=kn[2];we*=1-z.sph;let Oe=-E1/(Ca-1)*(B.sp<0?-1:1),nt=B.ecc||0,$e=0,st=0,ut=ct[W*3],It=ct[W*3+1],Ht=ct[W*3+2],zt=A*ie*R(ee,0,1)*(W===Ke?1.7:1)*Pf(_e)*.55;for(let cn=0;cn<Ca;cn++)Rf(nt,Ee+cn*Oe),$e=Fr[0],st=Fr[1],kt[cn*3]=ye.x+($e*Pe+st*le)*Re+un[W*3],kt[cn*3+1]=ye.y+($e*We+st*Me)*Re+we+un[W*3+1],kt[cn*3+2]=ye.z+($e*Ze+st*Ae)*Re+un[W*3+2];let ea=R(Ce*.2*z.lwd,.8,5)*.5*_e/m;for(let cn=0;cn<Ca;cn++){let co=cn*3,Nr=(cn>0?cn-1:0)*3,ho=(cn<Ca-1?cn+1:Ca-1)*3,uo=1-cn/(Ca-1),fo=zt*uo*uo;Ad(h,y,O,kt[co],kt[co+1],kt[co+2],kt[ho]-kt[Nr],kt[ho+1]-kt[Nr+1],kt[ho+2]-kt[Nr+2],kt[co]-l,kt[co+1]-c,kt[co+2]-u,ea*uo,ut*fo,It*fo,Ht*fo),O+=2}am[D++]=W}Ho.setDrawRange(0,D*sm),Ho.attributes.position.needsUpdate=!0,Ho.attributes.aColor.needsUpdate=!0,$t.trails=D}let $0=new E.Vector3;function DS(n){if(wn){for(let a=0;a<Ar;a++){if(os[a]+=xu[a]*n*60*Math.max(.15,z.spd),os[a]>1)if(os[a]=0,mt&&($.pRoot.length||$.pCross.length)){let h=Math.random()<.8&&$.pRoot.length||!$.pCross.length?$.pRoot:$.pCross;Al[a]=h[Math.floor(Math.random()*h.length)]}else Al[a]=Math.floor(Math.random()*wn);let l=ld[Al[a]];if(!l||l.str<.03){for(let h=0;h<Tr;h++)bd[a*Tr+h]=0;continue}let c=l.prog,u=dm[l.ty],m=Math.min(1,l.str*2.4);for(let h=0;h<Tr;h++){let y=a*Tr+h,w=Math.max(0,os[a]-h*.022)*c,T=1-w,L=T*T*T,A=3*T*T*w,D=3*T*w*w,O=w*w*w;Tl[y*3]=L*l.ax+A*l.c1x+D*l.c2x+O*l.bx,Tl[y*3+1]=L*l.ay+A*l.c1y+D*l.c2y+O*l.by,Tl[y*3+2]=L*l.az+A*l.c1z+D*l.c2z+O*l.bz;let j=1-h/Tr;yu[y]=(2.4+l.str*5)*(.55+.45*j),Ll[y*3]=u.r,Ll[y*3+1]=u.g,Ll[y*3+2]=u.b,bd[y]=m*Math.sin(w*Math.PI)*j*j}}ir.attributes.position.needsUpdate=!0,ir.attributes.aSize.needsUpdate=!0,ir.attributes.aColor.needsUpdate=!0,ir.attributes.aAlpha.needsUpdate=!0}}let Nt={i:[],x:[],y:[],w:[],h:[],p:[],o:[],ok:[],ord:[],keep:[]},Jd=new E.Vector3,FS=["idp","leg","keys","ctl","insp","gen"],_i={n:0,x0:new Float32Array(8),y0:new Float32Array(8),x1:new Float32Array(8),y1:new Float32Array(8),at:-99};function PS(){_i.n=0;let n=p("hud");if(!n||n.style.display==="none")return;let a=n.classList.contains("mindon");for(let l of FS){let c=p(l);if(!c||!c.offsetWidth||c.style.display==="none"||a&&l!=="gen")continue;let u=_i.n++;_i.x0[u]=c.offsetLeft-6,_i.y0[u]=c.offsetTop-6,_i.x1[u]=c.offsetLeft+c.offsetWidth+6,_i.y1[u]=c.offsetTop+c.offsetHeight+6}}function kS(n,a,l,c){for(let u=0;u<_i.n;u++)if(n+l>_i.x0[u]&&n-l<_i.x1[u]&&a+c>_i.y0[u]&&a-c<_i.y1[u])return!0;return!1}let NS=22;function IS(){if(!or||!or.length)return;if(S.on){for(let L=0;L<or.length;L++)or[L].sprite.visible=!1;return}(ao-_i.at>12||ao<_i.at)&&(PS(),_i.at=ao);let n=ke.position,a=o(),l=s(),c=l*.5/Math.tan(ke.fov*Math.PI/360),u=ke.matrixWorld.elements,m=u[4],h=u[5],y=u[6],w=0;for(let L=0;L<or.length;L++){let A=or[L];A.vis===void 0&&(A.vis=1);let D=A.node?ji.set(se[A.idx*3],se[A.idx*3+1],se[A.idx*3+2]):ji.copy(A.get()),O=n.distanceTo(D),j,W;if(A.node){let Ze=be[A.idx];j=R((A.far-O)/A.far,0,1)*(Yn[A.idx]<.05?0:Yn[A.idx]>.5?1:.12),j*=A.idx===Ke?1.4:Ze.inb>12?1:.72,mt&&Yn[A.idx]>.5&&(j=Math.max(j,.96)),W=Ze.inb|0,A.idx===Ke?W+=4e5:A.idx===Gt?W+=2e5:A.idx===an&&(W+=1e5)}else{let Ze=A.cat.vis===void 0?A.cat.on?1:0:A.cat.vis;j=R((A.far-O)/(A.far*.55),0,1)*(.12+Ze*.83)*(Ze<.05?0:1),O<130&&(j*=R(O/130,0,1)),W=5e5+(A.cat.tier===0?4e5:0)+(A.cat.n|0)}if(j=R(j,0,1),j<=.012){A.sprite.visible=!1;continue}let B=R(O*.0016,.55,5.2),ae=(A.node?12+Math.min(7,be[A.idx].inb*.12):A.cat.tier===0?22:17)*B;mt&&(ae=Math.max(ae,NS*O/c));let P=A.sprite.material.map.image,J=P.width/P.height,fe=ae*c/O,Ce=((A.node?et[A.idx]:A.cat.sR||A.cat.R||6)*c/O*1.3+fe*.62+5)*O/c,ie=D.x+m*Ce,Re=D.y+h*Ce,ye=D.z+y*Ce;if(Jd.set(ie,Re,ye).project(ke),Jd.z>1){A.sprite.visible=!1;continue}let we=(Jd.x*.5+.5)*a,Ee=(-Jd.y*.5+.5)*l,Pe=fe*J*.5,We=fe*.5;if(we+Pe<0||we-Pe>a||Ee+We<0||Ee-We>l){A.sprite.visible=!1;continue}A.sprite.position.set(ie,Re,ye),A.sprite.scale.set(ae*J,ae,1),Nt.i[w]=L,Nt.x[w]=we,Nt.y[w]=Ee,Nt.w[w]=Pe,Nt.h[w]=We,Nt.p[w]=W,Nt.o[w]=j,Nt.ord[w]=w,w++}Nt.ord.length=w,Nt.ord.sort((L,A)=>Nt.p[A]-Nt.p[L]);let T=0;for(let L=0;L<w;L++){let A=Nt.ord[L],D=Nt.p[A]>=4e5&&Nt.p[A]<5e5||!kS(Nt.x[A],Nt.y[A],Nt.w[A],Nt.h[A]);for(let O=0;O<T;O++){let j=Nt.keep[O];if(Math.abs(Nt.x[A]-Nt.x[j])<(Nt.w[A]+Nt.w[j])*.96&&Math.abs(Nt.y[A]-Nt.y[j])<(Nt.h[A]+Nt.h[j])*1.15){D=!1;break}}D&&(Nt.keep[T++]=A),Nt.ok[A]=D}for(let L=0;L<w;L++){let A=or[Nt.i[L]];A.vis+=((Nt.ok[L]?1:0)-A.vis)*.16;let D=Nt.o[L]*A.vis;A.sprite.material.opacity=D,A.sprite.visible=D>.012}}let OS=16.7;function Zo(n,a,l){let c=p(n);c.textContent=a<.1?"<0.1":a.toFixed(a<10?1:0),c.parentElement.classList.toggle("hot",a>OS*l)}function BS(n){if(ao%6)return;p("s-fps").textContent=nc.toFixed(0),$t.on&&(Zo("p-sim",$t.sim,.35),Zo("p-pick",$t.pick,.12),Zo("p-inst",$t.inst,.2),Zo("p-link",$t.link,.25),Zo("p-trlms",$t.trl,.15),Zo("p-spr",$t.spr,.15),Zo("p-draw",$t.draw,.3),Zo("p-tot",$t.tot,.9),p("p-lv").textContent=$t.linkCap?$t.linkLive+" / "+$t.linkCap:"\u2014",p("p-cull").textContent=wn?$t.linkCull+" / "+wn:"\u2014",p("p-trl").textContent=$t.trails+" / "+Sd,p("p-dc").textContent=Lt.info.render.calls),p("s-dist").textContent=oe.dist.toFixed(0)+" U";{let l=s()*.5/Math.tan(ke.fov*Math.PI/360),c=oe.dist/l;p("s-scale").textContent=H?(c>=10?c.toFixed(0):c>=1?c.toFixed(1):c.toFixed(2))+" U/PX":"\u2014";let u=p("sbar");if(u)if(!H||c<=0)u.style.display="none";else{let m=c*130,h=Math.pow(10,Math.floor(Math.log10(m))),y=m/h,w=(y<1.5?1:y<3.5?2:y<7.5?5:10)*h;u.style.display="block",u.firstElementChild.style.width=(w/c).toFixed(1)+"px",p("sbar-t").textContent=(w>=1e3?w/1e3+"k":w)+" U"}}Ke>=0&&!(ao&7)&&Qm(),p("hud").classList.toggle("idle",performance.now()-$m>9e3&&!kd&&!Te.on&&!mt&&!Pr);let a=p("tgt");an>=0&&an<H?(ji.set(se[an*3],se[an*3+1],se[an*3+2]).project(ke),ji.z<1?(a.style.display="block",a.style.left=(ji.x*.5+.5)*o()+"px",a.style.top=(-ji.y*.5+.5)*s()+"px",a.textContent=be[an].n):a.style.display="none"):a.style.display="none",ue&&performance.now()>ue&&(p("toast").classList.remove("on"),ue=0)}let Nn={host:!0,running:!1,raf:0,lost:!1};["pointerdown","pointermove","wheel"].forEach(n=>{gn.addEventListener(n,X,{passive:!0}),p("hud").addEventListener(n,X,{passive:!0})});function US(n){if(x.on||n-V.touch<V.awayMs)return!1;if(typeof document.hasFocus=="function"&&!document.hasFocus())return!0;let a=document.activeElement,l=gn.parentElement;return!!(a&&l&&!l.contains(a)&&(a.isContentEditable||a.tagName==="TEXTAREA"||a.tagName==="INPUT"))}function zS(n){let a=!Te.on&&(n-V.touch>V.idleMs||US(n)),l=x.on?x.step:Y.rec?1e3/30:Y.on?0:a?V.idleStep:0;if(l&&!Y.rec){let c=V.cost/V.share;c>l&&(l=c<V.maxStep?c:V.maxStep)}return V.on=l>0,l&&n-V.last<l-4?!0:(V.last=n,!1)}let $t={on:!1,sim:0,pick:0,inst:0,link:0,trl:0,spr:0,draw:0,tot:0,linkLive:0,linkCap:0,linkCull:0,trails:0,t0:0};function Jo(n,a){$t[n]=$t[n]*.9+a*.1}function Qo(){return $t.on?performance.now():0}function GS(){return Nn.host&&!document.hidden&&!Nn.lost}function Qd(){GS()?tg():eg()}function eg(){Nn.running=!1,Nn.raf&&(cancelAnimationFrame(Nn.raf),Nn.raf=0),Se.ctx&&Se.ctx.state==="running"&&Se.ctx.suspend().catch(()=>{})}function tg(){Nn.running=!0,Tf=performance.now(),Nn.raf&&cancelAnimationFrame(Nn.raf),Nn.raf=requestAnimationFrame(ng),Se.on&&Se.ctx&&Se.ctx.state==="suspended"&&Se.ctx.resume().catch(()=>{})}M("visibilitychange",Qd),gn.addEventListener("webglcontextlost",()=>{Nn.lost=!0,Qd(),re(N("gl.lost"),8e3)},!1),gn.addEventListener("webglcontextrestored",()=>{Nn.lost=!1,Dr(),Qd(),re(N("gl.restored"))},!1);function ng(n){if(Nn.raf=requestAnimationFrame(ng),zS(n))return;let a=performance.now(),l=Math.min(64,n-Tf);Tf=n;let c=l/1e3;if(nc=nc*.92+1e3/Math.max(1,l)*.08,T_(n),ao++,!qt){Ru();return}z.frs>=.5&&Date.now()-em>R1&&Eu();let u=Qo();Q_(c),eM(),$_(),iM(c),nM(c),B_(c),D1(c),b1(c),Cf(l),mt||aM(c),uM(c),_S(c),gS(c);let m=Qo();$l&&!ei&&!Y.on&&(an=Gu(Cr.x,Cr.y,an));let h=Qo();LS(c),ES(),SS(),TS();let y=Qo();RS();let w=Qo();CS();let T=Qo();DS(c),IS();let L=Qo();UM(),HM(),VM();let A=n*.001;for(let B=0;B<Lr.length;B++)Lr[B].uniforms&&(Lr[B].uniforms.uTime.value=A);if(Cm.value=z.det,Ke>=0&&Ke<H&&Er?(Er.visible=!0,Er.position.set(se[Ke*3],se[Ke*3+1],se[Ke*3+2]),_d.scale.setScalar(et[Ke]*2.9),_d.quaternion.copy(ke.quaternion)):Er&&(Er.visible=!1),Gt>=0&&Gt<H&&si){let B=Te.on?R(ai[Gt],0,1):1;if(si.visible=B>.03,si.visible){si.position.set(se[Gt*3],se[Gt*3+1],se[Gt*3+2]);let ee=.5+.5*Math.sin(tn*.0031),ae=Math.max(et[Gt]*(3.6+ee*.5),x.on?ke.position.distanceTo(si.position)*.016*(1+ee*.14):0);Cl.scale.setScalar(ae),Cl.quaternion.copy(ke.quaternion),Cl.material.opacity=(.45+ee*.42)*B,as.scale.setScalar(ae*1.3),as.quaternion.copy(ke.quaternion),as.rotateZ(tn*.0012),as.material.opacity=(.28+(1-ee)*.36)*B;let P=ke.position.distanceTo(si.position),J=R(P*.011,et[Gt]*.5,et[Gt]*2.6);q0.set(0,1,0).applyQuaternion(ke.quaternion),La.position.copy(q0).multiplyScalar(ae*1.9+J*1.6),La.scale.setScalar(J),La.quaternion.copy(ke.quaternion),La.rotateZ(Math.PI*.25),La.material.opacity=(.45+ee*.4)*B}}else si&&(si.visible=!1);an>=0&&an<H&&an!==Ke&&rr?(rr.visible=!0,rr.position.set(se[an*3],se[an*3+1],se[an*3+2]),rr.scale.setScalar(et[an]*2.2),rr.quaternion.copy(ke.quaternion)):rr&&(rr.visible=!1),Fu.position.copy(ke.position).normalize();let D=s()*.5/Math.tan(ke.fov*Math.PI/360);if(Gn&&H&&!mt){let B=ke.position.length(),ee=(Te.on?R(ai[at],0,1):1)*(mt?0:1),ae=R((et[at]||17)*9+B*.05,90,900)*ee;pt&&Gn.position.copy(pt.position),Gn.visible=ee>.02;let P=R(B/((et[at]||17)*40),0,1),J=pt?ke.position.distanceTo(pt.position):B,fe=bt.fog?bt.fog.density*J:0,_e=Math.exp(-fe*fe),Ce=_e>.3?_e:.3,ie=_e>.2?_e:.2,Re=_e>.08?_e:.08;if(Gn.material.opacity=.85*ee*(.38+.62*P)*Ce,Gn.scale.setScalar(ae),$n){$n.visible=ee>.02,$n.position.copy(Gn.position),$n.material.rotation=tn*21e-6;let ye=1+Math.sin(tn*43e-5+.8)*.075;$n.scale.setScalar(ae*1.62*ye),$n.material.opacity=(.34+.16*Math.sin(tn*67e-5))*ee*ie}if(Fn){let ye=(et[at]||17)*D/Math.max(1,B),we=R((90-ye)/80,0,1),Ee=z.glare*we*ee;if(Fn.visible=Ee>.004,Fn.visible){Fn.position.copy(Gn.position);let Pe=R(B*.52,ae*2.2,B*.88);Fn.scale.setScalar(Pe),Fn.material.opacity=Math.min(.95,Ee*.78)*Re;let We=R((z.glare-.5)/1.9,0,1)*we*ee;if(We>.008){let Ze=A_();Ze.visible=!0,Ze.position.copy(Gn.position),Ze.scale.setScalar(Pe*1.45),Ze.material.opacity=Math.min(.95,We*1.24)}else bn&&(bn.visible=!1)}else bn&&(bn.visible=!1)}}let O=R(Hi*Hi,.02,3);if(Qr&&(Qr.rotation.y=tn*75e-7,Qr.scale.setScalar(Hi),Qr.material.uniforms.uBright.value=yi.dust*O),li){li.rotation.y=-tn*42e-7,li.scale.setScalar(Hi),li.material.uniforms.uBright.value=yi.gas*O,li.material.uniforms.uTime.value=tn*.001;let B=li.material.uniforms;pt&&H?(B.uSunV.value.copy(pt.position).applyMatrix4(ke.matrixWorldInverse),B.uSunR.value=Math.max(400,(et[at]||17)*40),pt.userData.surfMat&&B.uSunCol.value.copy(pt.userData.surfMat.uniforms.uCore.value)):B.uSunV.value.set(0,0,-1e9)}if(lr&&(lr.material.uniforms.uBright.value=yi.dome),lr&&(lr.visible=yi.dome>.002),li&&(li.visible=yi.gas>5e-4),Qr&&(Qr.visible=yi.dust>.002),Na&&(Na.visible=yi.band>.002),Zr&&(Zr.visible=yi.motes>.002),cr&&(cr.visible=z.vei>.002),Zr){let B=Zr.material.uniforms;B.uCam.value.copy(ke.position),B.uTime.value=tn*.001,B.uBright.value=yi.motes}if(ka){ka.rotation.y=tn*11e-7;let B=Rd.uniforms;pt&&H?B.uSunDir.value.copy(pt.position).applyMatrix4(ke.matrixWorldInverse).normalize():B.uSunDir.value.set(0,0,1)}Na&&(Na.rotation.y=tn*8e-7);{let B=ke.position;ka&&ka.position.copy(B),Na&&Na.position.copy(B),li&&li.position.copy(B),cr&&cr.position.copy(B),lr&&lr.position.copy(B)}BS(n),yS(c);let j=Qo(),W=Ru();if(Y.on&&PM(),$t.on){let B=performance.now();Jo("sim",m-u),Jo("pick",h-m),Jo("inst",y-h),Jo("link",w-y),Jo("trl",T-w),Jo("spr",L-T),Jo("draw",B-j),Jo("tot",B-u)}V.cost=V.cost*.9+(performance.now()-a)*.1}function kf(){Object.assign(yi,a_(z.str));let n=Rd.uniforms;n.uBright.value=yi.stars,n.uLimit.value=yi.limit,ka&&(ka.visible=yi.stars>0),hs.forEach(a=>{a.uniforms.uBright.value=yi.band,a.uniforms.uTwinkle.value=0})}function Nf(){p("ctl").classList.toggle("adv",!!z.adv),p("advtog").textContent=(z.adv?"\u25BE ":"\u25B8 ")+"ADVANCED"}let VS=[["leg","legFold","legfold"],["keys","keysFold","keysfold"]];function HS(){VS.forEach(([n])=>p(n).classList.remove("fold"))}let Ga=new Map;function WS(n){return n.get?n.get():Math.round(z[n.k]*n.sc)}function qS(n,a){if(n.set){n.set(a);return}z[n.k]=R(a,n.min,n.max)/n.sc}function XS(n){return n.get?n.get():z[n.k]}function rc(n){return z.pin.indexOf(n)>=0}function YS(){let n=document.createElement("div");return n.id="ctltabs",ko.forEach(([a])=>{let l=document.createElement("u");l.dataset.g=a,l.onclick=()=>{z.tab=a,hi&&(hi.value=""),Ii="",$o(),Ki(),ce(),_n()},n.appendChild(l),$d.set(a,l)}),hi=document.createElement("input"),hi.id="ctlfind",hi.type="text",hi.spellcheck=!1,hi.oninput=()=>{Ii=hi.value.trim().toLowerCase(),$o(),Ki(),_n()},n.appendChild(hi),n}let ks=null;function ig(n){ks=n||null,rg()}function rg(){if(!Ns)return;let n=ks?"kd."+ks.k:"",a=!!(n&&me[n]);Ns.classList.toggle("desc",a),Ns.textContent=a?N(n):Ii&&!Kt.some(og)?N("ctl.none"):N("pin.hint")}function jS(){Kt.forEach(n=>{let a=document.createElement("div");a.className="sl";let l=document.createElement("b"),c=document.createElement("span");c.className="nm";let u=document.createElement("u");u.className="pin";let m=document.createElement("span"),h=document.createElement("i");c.append(u,m),l.append(c,h);let y=document.createElement("input");y.type="range",y.min=n.min,y.max=n.max,y.step=n.step||1,a.append(l,y),u.onclick=()=>KS(n.k),a.addEventListener("pointerenter",()=>ig(n)),a.addEventListener("pointerleave",()=>{ks===n&&ig(null)}),y.addEventListener("input",w=>{qS(n,+w.target.value),n.apply&&n.apply(),Ki(),ce()}),Ga.set(n.k,{wrap:a,lab:m,val:h,inp:y,pin:u})}),Ns=document.createElement("div"),Ns.id="ctlhint",p("ctladv").parentNode.insertBefore(YS(),p("ctladv")),$o()}let $d=new Map,Ns=null,hi=null,Ii="";function og(n){if(!Ii)return!1;let a=n.label.toLowerCase(),l=(n.i18n?N(n.i18n):"").toLowerCase();return a.indexOf(Ii)>=0||!!l&&l.indexOf(Ii)>=0}function $o(){let n=p("ctlgrid"),a=p("ctladv");Kt.forEach(h=>{let y=Ga.get(h.k),w=rc(h.k);y.wrap.classList.toggle("pinned",w),w&&n.appendChild(y.wrap)});let l=ko.some(([h])=>h===z.tab)&&(z.tab!=="widgets"||Je.widgets)?z.tab:ko[0][0],c=Kt.filter(h=>!rc(h.k)&&(Ii?og(h):h.g===l&&h.k!=="sScale")),u=zM();l==="sound"&&!Ii?(a.appendChild(u),Zl()):u.parentNode===a&&a.removeChild(u);let m=GM();l==="widgets"&&!Ii?(a.appendChild(m),qd()):m.parentNode===a&&a.removeChild(m),c.forEach(h=>a.appendChild(Ga.get(h.k).wrap)),Kt.forEach(h=>{let y=Ga.get(h.k);!rc(h.k)&&c.indexOf(h)<0&&y.wrap.parentNode===a&&(a.removeChild(y.wrap),ks===h&&(ks=null))}),ko.forEach(([h])=>{let y=$d.get(h);if(y){if(y.classList.toggle("on",!Ii&&h===l),h==="widgets"){y.style.display=Je.widgets?"":"none";return}y.classList.toggle("empty",!Kt.some(w=>w.g===h&&!rc(w.k)))}}),a.classList.toggle("found",!!Ii),a.appendChild(Ns)}function KS(n){let a=z.pin.indexOf(n);a>=0?z.pin.splice(a,1):z.pin.push(n),a>=0&&(z.adv=!0),$o(),Ki(),ce(),_n(),re(N(a>=0?"pin.off":"pin.on",{n:(Ri[n]||{}).label||n}))}let If=0;function ag(){If||(If=requestAnimationFrame(()=>{If=0;let n=0,a=(c,u)=>{c.classList.remove("scan");let m=c.scrollWidth-c.clientWidth;u&&m>2?(c.style.setProperty("--nmx",-m-3+"px"),c.style.setProperty("--nmd",(n%7*1.8).toFixed(1)+"s"),c.classList.add("scan")):c.style.removeProperty("--nmx"),n++};Ga.forEach(c=>{c.lab&&c.lab.parentNode&&a(c.lab.parentNode,!0)});let l=p("ctl");l&&l.querySelectorAll(".mini").forEach(c=>{if(!c.firstElementChild&&c.firstChild){let m=document.createElement("span");for(;c.firstChild;)m.appendChild(c.firstChild);c.appendChild(m)}let u=c.firstElementChild;a(c,!!u&&u.tagName==="SPAN"&&c.children.length===1)})}))}function Ki(){Nf(),HS(),Kt.forEach(a=>{let l=Ga.get(a.k);if(!l)return;let c=rc(a.k);l.inp.value=WS(a),l.lab.textContent=a.i18n?N(a.i18n):a.label,l.val.textContent=a.fmt(XS(a)),l.pin.textContent=c?"\u25C6":"\u25C7",l.pin.title=N(c?"pin.off":"pin.on",{n:a.label})}),ko.forEach(([a,l])=>{let c=$d.get(a);c&&(c.textContent=N(l))}),hi&&(hi.placeholder=N("ctl.find")),qd(),rg(),kf(),Nu();let n=Sr();r.querySelectorAll("#qsel u").forEach(a=>a.classList.toggle("on",a.dataset.q===n))}r.querySelectorAll("#qsel u").forEach(n=>{n.onclick=()=>wl(n.dataset.q)}),p("r-broken").onclick=()=>{!H||!(U.meta.broken|0)||(to=!to,p("r-broken").classList.toggle("on",to),re(N(to?"broken.on":"broken.off")))},p("s-fps").onclick=()=>{$t.on=!$t.on,p("perf").classList.toggle("on",$t.on),$t.on&&(ao=0),_n()},p("instog").onclick=()=>{!p("idp").classList.toggle("inst")&&$t.on&&p("s-fps").onclick(),_n()},p("advtog").onclick=()=>{z.adv=p("ctl").classList.toggle("adv"),Nf(),ce(),_n()},p("legsort").onclick=n=>{n.stopPropagation(),z.legSort=z.legSort==="p"?"n":"p",ce(),Km()},p("b-rst").onclick=()=>{let n={legOff:z.legOff,legSort:z.legSort};Object.assign(z,Wr,n),z.pin=No.slice();let a=new Set;Kt.forEach(l=>{if(!(!l.apply||a.has(l.apply))){a.add(l.apply);try{l.apply()}catch(c){console.error("vault-orrery: reset "+l.k,c)}}}),Ii="",hi&&(hi.value=""),z.deckAt=null,$o(),Ki(),fm(),ce(),re("CONTROLS RESET"),_n()};let ZS=!1;p("ctltl").onclick=()=>{ZS=!0;let n=p("ctl").classList.toggle("fold");p("ctlfold").textContent=n?"[ + ]":"[ \u2212 ]",ag()};let Is=240,JS=316,Of=null,oc=null;function sg(n,a,l){z.deckAt={x:Math.round(n),y:Math.round(a),w:Math.round(R(l,Is,Math.max(Is,o()-24)))},_n()}let QS=[["nw",-1,-1],["ne",1,-1],["sw",-1,1],["se",1,1]];{let n=p("ctl"),a=p("ctltl"),l=()=>({x:n.offsetLeft-(z.deckAt?0:n.offsetWidth/2),y:n.offsetTop,w:n.offsetWidth}),c=0,u=0,m=0,h=null,y=0,w=1,T=1;QS.forEach(([A,D,O])=>{let j=document.createElement("div");j.className="ctlgrip "+A,j.title="DRAG TO RESIZE",j.addEventListener("pointerdown",W=>{w=D,T=O,L(W,2)}),n.appendChild(j)}),Of=A=>{if(!c)return;let D=A.clientX-u,O=A.clientY-m;if(c===1){y=Math.max(y,Math.abs(D)+Math.abs(O)),sg(h.x+D,h.y+O,h.w);return}let j=h.w+D*w,W=R(j,Is,Math.max(Is,o()-24)),B=w<0?h.x+(h.w-W):h.x,ee=T<0?h.y+O:h.y;sg(B,ee,W)},oc=()=>{c&&(c=0,r.classList.remove("dragdeck"),ce())};let L=(A,D)=>{A.button===0&&(c=D,D===1&&(y=0),h=l(),u=A.clientX,m=A.clientY,r.classList.add("dragdeck"),A.preventDefault())};a.addEventListener("dblclick",()=>{z.deckAt=null,ce(),_n(),re(N("deck.reset"))})}g("pointermove",n=>{Of&&Of(n)}),g("pointerup",()=>{oc&&oc()}),g("pointercancel",()=>{oc&&oc()});function _n(){let n=p("insp"),a=p("dock"),l=o(),c=s();$S(l,c);let u=a.offsetLeft,m=a.offsetWidth,h=u+m/2>l/2,y=h?16:u+m+10,w=h?u-10:l-16,T=R(a.offsetTop,12,Math.max(12,c-24));n.style.right=l-w+"px";let L=h?u-10:y;k.forEach(W=>{let B=p(W),ee=q.open.has(W);if(p("dk-"+W).classList.toggle("on",ee),B.style.display=ee?"":"none",!ee)return;if(B.classList.remove("fold"),B.style.right="auto",B.style.bottom="auto",B.style.transform="none",B.style.top="12px",B.style.maxHeight=Math.max(90,c-24)+"px",W==="ctl"){let P=h?L-16:l-L-16,J=z.deckAt&&+z.deckAt.w>0?+z.deckAt.w:JS,fe=R(J,Is,Math.max(Is,P));B.style.width=fe+"px",B.classList.toggle("tight",fe<430);let _e=B.querySelector(".bd");_e&&(_e.style.maxHeight=Math.max(90,c-24-46)+"px"),ag()}let ae=Math.max(12,Math.min(T,c-12-B.offsetHeight));B.style.top=ae+"px",h?(L-=B.offsetWidth,B.style.left=Math.max(8,L)+"px",L-=10):(B.style.left=L+"px",L+=B.offsetWidth+10)}),k.forEach(W=>{let B=p(W).querySelector(".dkb .dkpin");B&&B.classList.toggle("on",q.pin.has(W))}),n.style.display=Bf()?"":"none";let A=n.offsetWidth||352,D=0;q.open.forEach(W=>{let B=p(W);B.offsetLeft+B.offsetWidth>w-A-10&&B.offsetLeft<w&&(D=Math.max(D,B.offsetTop+B.offsetHeight))}),n.style.maxHeight=Math.max(96,Math.min(c*.64,c-32,D?c-D-16-12:c))+"px";let O=Math.max(120,w-(Bf()?(n.offsetWidth||352)+14:0)-y),j=p("gen");j.style.width=Math.min(660,O)+"px",j.style.left=Math.round(y+O/2)+"px",p("genmarks").style.display=O<380?"none":"",n0()}function Bf(){return Ke>=0&&Ke<H&&o()>=620}function $S(n,a){let l=p("dock"),c=z.railAt;if(!c){l.style.left="10px",l.style.top="12px";return}let u=l.offsetWidth,m=l.offsetHeight;l.style.left=Math.round(10+R(+c.fx,0,1)*Math.max(0,n-u-20))+"px",l.style.top=Math.round(12+R(+c.fy,0,1)*Math.max(0,a-m-24))+"px"}function eE(n){q.open.forEach(a=>{q.pin.has(a)||q.open.delete(a)}),q.open.add(n),_n()}function lg(n){q.open.delete(n),q.pin.delete(n)&&cg(),_n()}function tE(n){q.open.has(n)?lg(n):eE(n)}function nE(n){q.pin.has(n)?q.pin.delete(n):(q.pin.add(n),q.open.add(n)),cg(),_n()}function cg(){z.dock=[...q.pin],ce()}function Uf(){let n=!1;return q.open.forEach(a=>{q.pin.has(a)||(q.open.delete(a),n=!0)}),n&&_n(),n}k.forEach(n=>{p("dk-"+n).onclick=()=>tE(n);let a=document.createElement("span");a.className="dkb";let l=document.createElement("i");l.className="fx dkpin",l.textContent="PIN",l.setAttribute("data-i18n-title","dock.pin"),l.title=N("dock.pin"),l.onclick=u=>{u.stopPropagation(),nE(n)};let c=document.createElement("i");c.className="fx dkx",c.textContent="\u2715",c.setAttribute("data-i18n-title","dock.close"),c.title=N("dock.close"),c.onclick=u=>{u.stopPropagation(),lg(n)},a.appendChild(l),a.appendChild(c),p(n).firstElementChild.appendChild(a)}),p("dk-search").onclick=()=>Id(),p("dk-gen").onclick=()=>za();let zf=null,ac=null;{let n=p("dock"),a=null,l=!1,c=!1;n.addEventListener("pointerdown",m=>{m.button===0&&(a={x:m.clientX,y:m.clientY,l:n.offsetLeft,t:n.offsetTop,grip:m.target===p("dkgrip")},l=!1,a.grip&&m.preventDefault())}),n.addEventListener("click",m=>{c&&(c=!1,m.stopPropagation(),m.preventDefault())},!0);let u=(m,h)=>{let y=o(),w=s(),T=n.offsetWidth,L=n.offsetHeight;return{fx:R((m-10)/Math.max(1,y-T-20),0,1),fy:R((h-12)/Math.max(1,w-L-24),0,1)}};zf=m=>{if(!a)return;let h=m.clientX-a.x,y=m.clientY-a.y;if(!l){if(Math.abs(h)+Math.abs(y)<(a.grip?1:6))return;l=!0,n.classList.remove("snap"),r.classList.add("dragrail")}z.railAt=u(a.l+h,a.t+y),_n()},ac=()=>{if(!a||(a=null,!l))return;l=!1,c=!0,setTimeout(()=>{c=!1},0),r.classList.remove("dragrail");let m=o(),h=s(),y=n.offsetWidth,w=n.offsetHeight,T=z.railAt,L=28;T.fx*(m-y-20)<L&&(T.fx=0),(1-T.fx)*(m-y-20)<L&&(T.fx=1),T.fy*(h-w-24)<L&&(T.fy=0),(1-T.fy)*(h-w-24)<L&&(T.fy=1),T.fx===0&&T.fy===0&&(z.railAt=null),n.classList.add("snap"),_n(),setTimeout(()=>n.classList.remove("snap"),220),ce()},p("dkgrip").addEventListener("dblclick",()=>{z.railAt=null,ce(),_n(),re(N("dock.reset"))})}g("pointermove",n=>{zf&&zf(n)}),g("pointerup",()=>{ac&&ac()}),g("pointercancel",()=>{ac&&ac()});let sc=/\.(md|markdown|txt)$/i,iE=/(^|\/)(\.obsidian|\.smart-env|\.claude|\.git|\.trash|node_modules|assets)(\/|$)/i,dg=/(\d{4})-(\d{2})-(\d{2})/,eh=[],th=[];try{let n=JSON.parse(_.get("orrery2.ignore")||"[]");Array.isArray(n)&&(eh=n.filter(a=>typeof a=="string"))}catch(n){}function hg(){th=[],eh.forEach(n=>{let a=String(n).trim();if(a)if(a.length>1&&a[0]==="/"&&a[a.length-1]==="/")try{th.push(new RegExp(a.slice(1,-1),"i"))}catch(l){console.warn("vault-orrery: bad ignore pattern",a,l)}else{let l=a.replace(/^\/+/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&");l&&th.push(new RegExp("^"+l,"i"))}})}hg();function rE(n){eh=Array.isArray(n)?n.filter(a=>typeof a=="string"):[],hg();try{_.set("orrery2.ignore",JSON.stringify(eh))}catch(a){}}let Gf=n=>iE.test("/"+n),Vf=n=>th.some(a=>a.test(String(n).replace(/^\/+/,"")));function Hf(n){return String(n).trim().replace(/^[\["']+|[\]"']+$/g,"").trim()}function oE(n){n.charCodeAt(0)===65279&&(n=n.slice(1));let a=/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(\r?\n|$)/.exec(n);if(!a)return{fm:{},body:n};let l={},c=null;return a[1].split(/\r?\n/).forEach(u=>{let m=/^[ \t]*-[ \t]+(.*)$/.exec(u);if(m){c&&(Array.isArray(l[c])||(l[c]=[]),l[c].push(Hf(m[1])));return}let h=/^([^:#][^:]*):[ \t]*(.*)$/.exec(u);if(!h)return;c=h[1].trim().toLowerCase();let y=h[2].trim();if(!y){l[c]=[];return}l[c]=y[0]==="["?y.slice(1).replace(/\]\s*$/,"").split(",").map(Hf).filter(Boolean):Hf(y)}),{fm:l,body:n.slice(a[0].length)}}let aE=new Set(["tags","\uD0DC\uADF8","tag","keywords","date","created","\uB0A0\uC9DC","datetime","sources","\uCD9C\uCC98","source","aliases","alias","cssclasses","cssclass","position"]);function sE(n){if(!n||typeof n!="object")return null;let a=[];for(let l in n){if(a.length>=16)break;let c=String(l).trim();if(!c||aE.has(c.toLowerCase()))continue;let u=n[l];if(u==null||u==="")continue;let m;if(Array.isArray(u)){let h=u.map(y=>String(y).trim()).filter(Boolean).slice(0,8);if(!h.length)continue;m=h.join(", ")}else{if(typeof u=="object")continue;m=String(u).trim()}m&&a.push([c,m.length>90?m.slice(0,89)+"\u2026":m])}return a.length?a:null}function lE(n){let a=n.tags||n.\uD0DC\uADF8||n.tag||n.keywords||[];return typeof a=="string"&&(a=a.split(/[,\s]+/)),(Array.isArray(a)?a:[]).map(l=>String(l).replace(/^#/,"").trim()).filter(Boolean).slice(0,24)}function cE(n,a){let l=[],c=new Set;return[].concat(n||[],Array.isArray(a)?a:[]).forEach(u=>{let m=String(u).replace(/^#/,"").trim();if(!m)return;let h=m.toLowerCase();c.has(h)||(c.add(h),l.push(m))}),l.slice(0,24)}function dE(n,a){let l=n.date||n.created||n.\uB0A0\uC9DC||n.datetime||"";Array.isArray(l)&&(l=l[0]||"");let c=dg.exec(String(l))||dg.exec(a.split("/").pop());return c?c[0]:""}function hE(n){return n.replace(/```[\s\S]*?```/g," ").replace(/^\s*>\s?/gm,"").replace(/^#{1,6}\s*/gm,"").replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[\[([^\]|#^]+)(?:[#^][^\]|]*)?(?:\|([^\]]*))?\]\]/g,(a,l,c)=>(c||l).trim()).replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`~]/g,"").replace(/^\s*[-*+]\s+/gm,"").replace(/[ \t]+/g," ").replace(/\n{2,}/g,`
`).trim().slice(0,620)}function uE(n,a){let l=n.map(le=>le.path.replace(/\\/g,"/").split("/")),c="";if(l.length&&l[0].length>1){let le=l[0][0];l.every(Me=>Me.length>1&&Me[0]===le)&&(c=le)}let u=n.map((le,Me)=>{let Ae=l[Me].slice(c?1:0),Oe=Ae.join("/"),{fm:nt,body:$e}=oE(le.text),st=le.meta&&typeof le.meta=="object"?le.meta:null;return{rel:Oe,fp:le.path.replace(/\\/g,"/"),dir:Ae.slice(0,-1).join("/"),name:Ae[Ae.length-1].replace(sc,""),fm:nt,body:$e,hm:st,t:cE(lE(nt),st&&st.tags),pr:sE(st&&st.props||nt),d:dE(nt,Oe),mt:st&&+st.mtime>0?+st.mtime:0,ct:st&&+st.ctime>0?+st.ctime:0,w:($e.match(/\S+/g)||[]).length,sz:le.text.length,x:hE($e)}}),m=u.length,h=new Map,y=new Map;u.forEach((le,Me)=>{let Ae=le.name.toLowerCase();h.has(Ae)||h.set(Ae,Me),y.set(le.rel.toLowerCase().replace(sc,""),Me)});let w=le=>{let Me=String(le).split("#")[0].split("|")[0].trim().replace(/^\[+|\]+$/g,"").replace(/^[.\/]+/,"").replace(sc,"").toLowerCase();if(!Me)return-1;if(y.has(Me))return y.get(Me);let Ae=Me.split("/").pop();return h.has(Ae)?h.get(Ae):-1},T=/\[\[([^\]\[|#^]+)(?:[#^][^\]|]*)?(?:\|[^\]]*)?\]\]/g,L=/\]\(([^)\s]+\.(?:md|markdown))\)/gi,A=0,D=new Int32Array(m),O=new Array(m).fill(null),j=new Int32Array(m),W=new Map;u.forEach((le,Me)=>{W.set(le.fp.toLowerCase(),Me),W.set(le.rel.toLowerCase(),Me)});let B=le=>{let Me=String(le).replace(/\\/g,"/").replace(/^\.?\//,"").toLowerCase();return W.has(Me)?W.get(Me):w(Me)},ee=u.map((le,Me)=>{if(le.hm&&le.hm.links){let nt=new Set;Object.keys(le.hm.links).forEach(st=>{let ut=B(st);ut>=0&&(nt.add(ut),j[ut]+=Math.max(1,le.hm.links[st]|0))});let $e=Math.max(0,le.hm.broken|0);return A+=$e,D[Me]=$e,Array.isArray(le.hm.brokenNames)&&le.hm.brokenNames.length&&(O[Me]=le.hm.brokenNames.map(String)),nt}let Ae=new Set,Oe;for(T.lastIndex=0;Oe=T.exec(le.body);){let nt=w(Oe[1]);if(nt>=0)Ae.add(nt),j[nt]++;else{A++,D[Me]++;let $e=Oe[1].trim();O[Me]||(O[Me]=[]),O[Me].length<24&&O[Me].indexOf($e)<0&&O[Me].push($e)}}for(L.lastIndex=0;Oe=L.exec(le.body);){let nt=Oe[1];try{nt=decodeURIComponent(nt)}catch(st){}let $e=w(nt);$e>=0&&(Ae.add($e),j[$e]++)}return Ae}),ae=u.map(le=>{let Me=le.fm.sources||le.fm.\uCD9C\uCC98||le.fm.source||[],Ae=Array.isArray(Me)?Me:Me?[Me]:[],Oe=new Set;return Ae.forEach(nt=>{let $e=w(nt);$e>=0&&Oe.add($e)}),Oe}),P=u.some(le=>/^(wiki|raw)\//i.test(le.rel)),J=new Uint8Array(m);ee.forEach((le,Me)=>{le.size&&(J[Me]=1),le.forEach(Ae=>{ae[Me].has(Ae)||(J[Ae]=1)})});let fe=new Uint8Array(m);ah&&ae.forEach(le=>le.forEach(Me=>{fe[Me]=1}));let _e=u.map((le,Me)=>P?/^raw\//i.test(le.rel)?"raw":/^wiki\//i.test(le.rel)||le.dir?"wiki":"root":J[Me]||ah&&!fe[Me]?"wiki":"raw"),Ce=new Map,ie=le=>le.replace(/^[\s_~.\-+=!#@]+/,"").replace(/^(?:0\d{0,2}|\d{1,2}\s*[-_.)])[\s_\-.]*(?=\S)/,"")||le,Re=u.map((le,Me)=>{let Ae,Oe,nt,$e,st=null,ut=null;if(_e[Me]==="raw"){let It=le.d?+le.d.slice(0,4):0;Ae="raw:"+It,Oe="raw",st=It?"cat.rawYear":"cat.rawUndated",ut=It?{y:It}:null,nt=N(st,ut),$e=It?"ARCHIVE-"+It:"ARCHIVE-UNDATED"}else{let It=le.dir.replace(/^wiki(\/|$)/i,"");Ae="wiki:"+It,Oe="wiki";let Ht=It.split("/").filter(Boolean).pop(),zt=Ht?ie(Ht):"";Ht?nt=zt:(st="cat.hub",nt=N(st));let Mn=Ht?/^[\x20-\x7E]+$/.test(zt)?zt.toUpperCase():zt:"HELM";$e=Mn.length>20?Mn.slice(0,19)+"\u2026":Mn}return Ce.has(Ae)||Ce.set(Ae,{key:Ae,dom:Oe,code:$e,label:nt,lkey:st,larg:ut,n:0}),Ce.get(Ae).n++,Ae}),ye=[...Ce.values()];ye.sort((le,Me)=>le.dom===Me.dom?Me.n-le.n:le.dom==="wiki"?-1:1);let we=[],Ee=new Set,Pe=(le,Me,Ae)=>{if(le===Me||le<0||Me<0)return!1;let Oe=le+":"+Me+":"+Ae;return Ee.has(Oe)?!1:(Ee.add(Oe),we.push([le,Me,Ae]),!0)};u.forEach((le,Me)=>{if(_e[Me]==="raw")return;let Ae=new Set(ae[Me]);ee[Me].forEach(Oe=>{_e[Oe]==="raw"&&Ae.add(Oe)}),Ae.forEach(Oe=>{_e[Oe]==="raw"&&Pe(Oe,Me,1)})}),ee.forEach((le,Me)=>le.forEach(Ae=>{Ee.has(Ae+":"+Me+":1")||Pe(Me,Ae,0)}));let We=u.map((le,Me)=>({p:le.rel,fp:le.fp,n:le.name,k:_e[Me],f:le.rel.split("/")[0]||"",d:le.d,y:le.d?+le.d.slice(0,4):0,t:le.t,mt:le.mt,ct:le.ct,w:le.w,sz:le.sz,x:le.x,inb:j[Me],c:Re[Me],pr:le.pr,bk:D[Me],bn:O[Me]||null})),Ze=[...new Set(We.map(le=>le.y).filter(Boolean))].sort();return{meta:{vault:a||c||"DROPPED VAULT",files:We.length,edges:we.length,wiki:We.filter(le=>le.k!=="raw").length,raw:We.filter(le=>le.k==="raw").length,broken:A,years:Ze},cats:ye,nodes:We,edges:we}}let nh=()=>new Promise(n=>setTimeout(n,0));function ih(n,a){p("load").classList.toggle("on",!!n),a&&(p("loadmsg").textContent=a),n||(p("loadbar").firstElementChild.style.width="0%",p("loadsub").textContent="")}function lc(n,a){p("loadbar").firstElementChild.style.width=Math.round(n*100)+"%",a!==void 0&&(p("loadsub").textContent=a)}function ug(){return{sel:Ke>=0?lt(Ke):"",follow:oe.follow>=0?lt(oe.follow):"",tgt:oe.tgtD.clone(),dist:oe.distD,th:oe.thD,ph:oe.phD,roll:oe.rollD}}function fE(n){if(!n)return;oe.tgtD.copy(n.tgt),oe.distD=n.dist,oe.thD=n.th,oe.phD=n.ph,oe.rollD=n.roll,oe.tgt.copy(n.tgt),oe.dist=n.dist,oe.th=n.th,oe.ph=n.ph,oe.roll=n.roll,oe.thV=0,oe.phV=0;let a=n.sel?Dn(n.sel):-1;a>=0&&Vn(a,!0);let l=n.follow?Dn(n.follow):-1;oe.follow=l,Rr()}function pE(){let n=new Map,a=new Map;try{if(Fi&&be){let l=Math.min(H,Fi.length,be.length);for(let c=0;c<l;c++){let u=be[c];if(!u)continue;let m=u.fp||u.p;m&&n.set(m,Fi[c])}}Ne&&Ne.forEach(l=>{!l||l.key===void 0||(l.oMA!==void 0||l.rz!==void 0)&&a.set(l.key,{oMA:l.oMA,sx:l.sx,sy:l.sy,rz:l.rz})})}catch(l){return console.warn("vault-orrery: orbital phases not carried",l),null}return n.size||a.size?{ph:n,sys:a}:null}function mE(n){if(!n||!Fi||!be)return;let a=Math.min(H,Fi.length,be.length);for(let l=0;l<a;l++){let c=be[l];if(!c)continue;let u=n.ph.get(c.fp||c.p);u!==void 0&&Number.isFinite(u)&&(Fi[l]=u)}Ne&&Ne.forEach(l=>{if(!l||l.key===void 0)return;let c=n.sys.get(l.key);c&&(Number.isFinite(c.oMA)&&(l.oMA=c.oMA),Number.isFinite(c.sx)&&(l.sx=c.sx),Number.isFinite(c.sy)&&(l.sy=c.sy),Number.isFinite(c.rz)&&(l.rz=c.rz))})}let rh=null;function oh(n,a){rh=n;let l=pE();Od(),Ds(),vS(),r0(),qm.clear(),As(),Xo.length=0,ql=0,Ss(!1),Ke=-1,an=-1,eo="",to=!1,Gl.clear(),hr=-1,Ba=new Set,ws=new Set,k_(),vm(n),vt=null,Om(),mE(l),Xm(),Ms(),Dr(),Kd=0,a?fE(a):ys(),ii(ni)}let fg=["x","sz","w","mt","ct"],pg=n=>Math.round(Math.log(1+(n|0)/90)*20);function mg(n,a){if(n===a)return!0;if(Array.isArray(n)&&Array.isArray(a)){if(n.length!==a.length)return!1;for(let l=0;l<n.length;l++)if(!mg(n[l],a[l]))return!1;return!0}return!1}function gE(n,a){if(!n||!a||n===K||a===K)return!1;let l=n.nodes,c=a.nodes,u=n.edges,m=a.edges;if(l.length!==c.length||u.length!==m.length||n.cats.length!==a.cats.length||n.meta.vault!==a.meta.vault||n.meta.broken!==a.meta.broken)return!1;for(let h=0;h<u.length;h++){let y=u[h],w=m[h];if(y[0]!==w[0]||y[1]!==w[1]||y[2]!==w[2])return!1}for(let h=0;h<n.cats.length;h++){let y=n.cats[h],w=a.cats[h];if(y.key!==w.key||y.n!==w.n||y.label!==w.label||y.code!==w.code)return!1}for(let h=0;h<l.length;h++){let y=l[h],w=c[h];for(let T in w)if(!(fg.indexOf(T)>=0)&&!mg(y[T],w[T]))return!1;for(let T in y)if(!(T in w))return!1;if(pg(y.w)!==pg(w.w))return!1}return Tu(l)===Tu(c)}function vE(n){for(let a=0;a<H;a++){let l=be[a],c=n.nodes[a];for(let u of fg)l[u]=c[u];Xr[a]=+l.mt||0,Xr[a]&&(bl=!0)}Eu(),Ms()}function xE(n,a){let l=n.length,c=new Map;for(let w=0;w<l;w++){let T=n[w].meta&&n[w].meta.links;if(T)for(let L in T){let A=String(L).replace(/\\/g,"/").toLowerCase();c.set(A,(c.get(A)||0)+Math.max(1,T[L]|0))}}let u=[ni,z.coreNote].filter(Boolean).map(w=>w.toLowerCase()),m=w=>u.some(T=>w===T||w.endsWith("/"+T)),h=n.map((w,T)=>{let L=String(w.path).replace(/\\/g,"/").toLowerCase();return{i:T,pin:m(L)?1:0,inb:c.get(L)||0,mt:w.meta&&+w.meta.mtime||0}});h.sort((w,T)=>T.pin-w.pin||T.inb-w.inb||T.mt-w.mt||w.i-T.i);let y=new Uint8Array(l);for(let w=0;w<a&&w<l;w++)y[h[w].i]=1;return n.filter((w,T)=>y[T])}let Pr=!1,ah=!1,sh=null,gg=0;function yE(n){if(n=!!n,n===ah)return;ah=n;let a=()=>{if(sh){if(Pr){clearTimeout(gg),gg=setTimeout(a,300);return}cc(sh.list,sh.vaultName,{quiet:!0})}};a()}async function cc(n,a,l){if(Pr)return;sh={list:n,vaultName:a};let c=!!(l&&l.quiet),u=H,m=n.filter(ee=>sc.test(ee.path)&&!Gf(ee.path)),h=m.filter(ee=>!Vf(ee.path)),y=m.length-h.length;if(!h.length){c||re(N(y?"excl.all":"load.nomd"));return}let w=z.maxNodes|0,T=h.length,L=w>0&&T>w?xE(h,w):h,A=T-L.length;Pr=!0,c||(ih(!0,"READING VAULT"),lc(0,A?N("cap.hit",{n:L.length,total:T}):N("load.notes",{n:L.length})));let D=[];for(let ee=0;ee<L.length;ee++){try{D.push({path:L[ee].path,text:await L[ee].file.text(),meta:L[ee].meta||null})}catch(ae){}ee%16===0&&(c||lc(ee/L.length*.7,L[ee].path),await nh())}c||lc(.78,N("load.graph")),await nh();let O=null;try{O=uE(D,a)}catch(ee){console.error(ee),re(N("load.failed")),ih(!1),Pr=!1;return}if(!O.nodes.length){re(N("load.empty")),ih(!1),Pr=!1;return}if(c&&u&&gE(rh,O)){let ee=a0();vE(O),s0(ee),Pr=!1;return}c||lc(.9,N("load.orbit")),await nh();let j=c?ug():null,W=c&&u?a0():null;try{oh(O,j)}catch(ee){console.error(ee),re(N("load.render")),oh(K)}let B=W?s0(W):0;if(!W&&!u&&lM(),c||(lc(1),await nh(),ih(!1)),Pr=!1,c){H!==u&&!B&&re(N("sync.done",{n:H}));return}re(O.meta.vault+" \xB7 "+O.meta.files+" NOTES \xB7 "+O.meta.edges+" LINKS"),y&&setTimeout(()=>re(N("excl.some",{n:y})),2600),A&&setTimeout(()=>re(N("cap.hit",{n:L.length,total:T})),5200),EE()}p("b-load").onclick=()=>p("fpick").click(),p("hint-btn").onclick=()=>p("fpick").click(),p("fpick").addEventListener("change",n=>{let a=Array.from(n.target.files||[]);a.length&&cc(a.map(l=>({path:l.webkitRelativePath||l.name,file:l}))),n.target.value=""}),p("b-clear").onclick=()=>{oh(K),re(N("vault.empty"))};function vg(n,a,l){return new Promise(c=>{if(!n)return c();if(n.isFile){n.file(w=>{a.push({path:l+n.name,file:w}),c()},()=>c());return}if(!n.isDirectory)return c();let u=l+n.name+"/";if(Gf(u)||Vf(u))return c();let m=n.createReader(),h=[],y=()=>m.readEntries(w=>{if(!w.length){Promise.all(h.map(T=>vg(T,a,u))).then(()=>c());return}h.push(...w),y()},()=>c());y()})}let dc=0,xg=n=>{let a=n.dataTransfer&&n.dataTransfer.types;return a?a.indexOf?a.indexOf("Files")>=0:Array.prototype.indexOf.call(a,"Files")>=0:!1};g("dragenter",n=>{qe||!xg(n)||(n.preventDefault(),++dc===1&&!Pr&&p("drop").classList.add("on"))}),g("dragover",n=>{qe||!xg(n)||(n.preventDefault(),n.dataTransfer.dropEffect="copy")}),g("dragleave",n=>{qe||!dc||--dc<=0&&(dc=0,p("drop").classList.remove("on"))}),g("drop",async n=>{if(qe)return;n.preventDefault(),dc=0,p("drop").classList.remove("on");let a=Array.from(n.dataTransfer.items||[]).map(u=>u.webkitGetAsEntry&&u.webkitGetAsEntry()).filter(Boolean),l=[],c="";if(a.length){a.length===1&&a[0].isDirectory&&(c=a[0].name);for(let u of a)await vg(u,l,"")}else Array.from(n.dataTransfer.files||[]).forEach(u=>l.push({path:u.name,file:u}));cc(l,c)});function wE(){Ki(),Ne.forEach(n=>{n.el&&(n.el.querySelector("em").textContent=Cd(n))}),jm(),Ms(),Te.on&&no(!0),mt&&$.sel>=0&&(N0(),gf($.sel)),typeof kr!="undefined"&&kr&&yg()}function yg(){kr&&(delete p("bpick").dataset.i18n,p("bpick").textContent=N("boot.staged",{name:kr.name||N("boot.nofold"),n:kr.list.length}))}let lh=!1;try{lh=_.get("orrery2.intro")==="1"}catch(n){}function wg(){H&&p("intro").classList.add("on")}let bE=[["guide.s.move",[["DRAG \xB7 WHEEL","guide.look"],["RIGHT-DRAG","guide.pan"],["SHIFT-DRAG","guide.drag"],["R","guide.reset"]]],["guide.s.find",[["/ \xB7 CTRL-K","guide.search"],["O \xB7 CTRL-CLICK","guide.note",()=>yt()],["BROKEN","guide.broken"],["ROUTE FROM HERE","guide.route"]]],["guide.s.read",[["L","guide.layer"],["X","guide.grid"],["SPACE","guide.ripple"],["SKY","guide.sky"]]],["guide.s.mode",[["M \xB7 DBL-CLICK","guide.mind"],["G","guide.gen"],["P","guide.poster"],["C","guide.card"]]],["guide.s.rest",[["QUALITY","guide.quality"],["U","guide.sound"],["H","guide.hud"],["?","guide.help"]]]];function _E(){p("guidebody").innerHTML=bE.map(([a,l])=>{let c=l.filter(u=>!u[2]||u[2]());return c.length?'<div class="gsec">'+ge(N(a))+"</div>"+c.map(u=>'<div class="grow"><u>'+ge(u[0])+"</u><b>"+ge(N(u[1]))+"</b></div>").join(""):""}).join(""),p("guidefoot").innerHTML=ge(N("guide.foot"))+"<u>"+ge(N("intro.reopen"))+"</u>";let n=p("guidefoot").querySelector("u");n&&(n.onclick=()=>{dh(),wg()})}function ch(){_E(),p("guide").classList.add("on"),p("guidebody").scrollTop=0}function dh(){p("guide").classList.remove("on")}function ME(){return p("guide").classList.contains("on")}function hc(){if(p("intro").classList.contains("on")&&(p("intro").classList.remove("on"),!lh)){lh=!0;try{_.set("orrery2.intro","1")}catch(n){}}}function SE(){return p("intro").classList.contains("on")}function EE(){lh||x.on||setTimeout(wg,900)}p("introgo").onclick=hc,p("introgen").onclick=()=>{hc(),Te.on||za()},p("gen-x").onclick=()=>Ss(!1),p("introx").onclick=hc,p("intro").onclick=n=>{n.target===p("intro")&&hc()},p("guidex").onclick=dh,p("guide").onclick=n=>{n.target===p("guide")&&dh()},p("keyshelp").onclick=n=>{n.stopPropagation(),ch()},vm(K),Om(),Xm(),jS(),Ki(),Dr(),p("g-layer").textContent=cs[0].name,Vn(-1),ys();let kr=null;p("b-folder").onclick=()=>p("fpick2").click(),p("fpick2").addEventListener("change",n=>{let l=Array.from(n.target.files||[]).filter(u=>{let m=u.webkitRelativePath||u.name;return sc.test(m)&&!Gf(m)&&!Vf(m)});if(!l.length){p("bpick").dataset.i18n="boot.nomd",p("bpick").textContent=N("boot.nomd"),p("bpick").classList.remove("ok"),kr=null;return}let c=(l[0].webkitRelativePath||"").split("/")[0]||"";kr={list:l.map(u=>({path:u.webkitRelativePath||u.name,file:u})),name:c},yg(),p("bpick").classList.add("ok"),p("b-go").classList.remove("alt"),n.target.value=""}),p("b-go").onclick=()=>{if(p("boot").classList.add("gone"),setTimeout(()=>p("boot").style.display="none",950),kr){let n=kr;kr=null,setTimeout(()=>cc(n.list,n.name),320)}},tg();let bg={search:Id,mindmap:xf,genesis:za,ripple:Wl,poster:zd,card:lf,layer:Hu,grid:Wu,sound:()=>Yo(!Se.on),reset:zu,hud:()=>{let n=p("hud");n.style.display=n.style.display==="none"?"":"none"},open:()=>wt(Ke,null),help:ch},uc={debug:()=>({running:Nn.running,host:Nn.host,raf:Nn.raf,glLost:Nn.lost,hidden:document.hidden,frames:ao,nodes:H,gap:{knob:z.gap,now:ki,sys:Hi},cam:{th:oe.thD,ph:oe.phD,dist:oe.distD,thV:oe.thV,phV:oe.phV,idle:oe.idle},selected:Ke,active:Gt,halo:{glare:Fn&&Fn.visible?+Fn.material.opacity.toFixed(3):0,ice:bn&&bn.visible?+bn.material.opacity.toFixed(3):0,built:!!bn},mind:mt?{root:$.root,lit:$.has.size,lanes:$.rr.map(n=>+n.toFixed(1)),hopRadii:[0,1,2].map(n=>{let a=$.list.filter(c=>c.hop===n);if(!a.length)return 0;let l=et[a[0].i];return a.every(c=>et[c.i]===l)?+l.toFixed(3):null})}:null,radiiRestored:!!(H&&Tn&&et.every((n,a)=>Math.abs(n-Tn[a]*(xt[a].kind==="core"?z.szSun:xt[a].kind==="moon"?z.szMn:z.szPl))<.001))}),setHosted:gt,setVisible(n){Nn.host=!!n,Qd()},setIgnoreFilters:rE,setLang:Ve,setMaxNodes(n){z.maxNodes=Math.max(0,n|0),Ki(),ce()},setLooseInFolder:yE,applySettings(n){let a=null;try{a=JSON.parse(n||"{}")}catch(c){return}if(!a||typeof a!="object")return;Kt.forEach(c=>{let u=a[c.k];c.set||typeof u!="number"||!isFinite(u)||(z[c.k]=R(u,c.min/c.sc,c.max/c.sc))}),Object.assign(z,ns),I();let l=new Set;Kt.forEach(c=>{if(!(!c.apply||l.has(c.apply))){l.add(c.apply);try{c.apply()}catch(u){console.error("vault-orrery: settings "+c.k,u)}}}),fm()},setFrame(n){+n>0&&(S.fit=+n,ys())},sunAt(){if(!H||!pt||!pt.visible||!pt.userData||!pt.userData.R)return null;let n=new E.Vector3().copy(pt.position).project(ke);if(n.z>1||n.z<-1)return null;let a=pt.userData.R*pt.scale.x,l=new E.Vector3().setFromMatrixColumn(ke.matrixWorld,0),c=new E.Vector3().copy(pt.position).addScaledVector(l,a).project(ke);return{x:n.x,y:n.y,r:Math.abs(c.x-n.x)}},knobs(n){return(n||[]).map(a=>{let l=Ri[a];return l?{k:a,label:l.label,min:l.min/l.sc,max:l.max/l.sc,step:1/l.sc,def:l.def,value:z[a]}:null}).filter(Boolean)},knobText(n,a){let l=Ri[n];try{return l?l.fmt(+a):""}catch(c){return String(a)}},setLinks(n){ds=n?0:cs.length-1,Rr()},syncWidgets(){qd()},load:cc,setHostHooks:te,revealPath:mi,setActivePath:ii,busy:()=>Pr,commands:()=>Object.keys(bg),command(n){let a=bg[n];return a?(a(),!0):!1},destroy(){if(Nn.host=!1,eg(),[ve.rt,ve.a,ve.b].forEach(n=>{if(n)try{n.dispose()}catch(a){}}),ve.rt=ve.a=ve.b=null,ve.ok=!1,Se.ctx){try{Se.ctx.close()}catch(n){}Se.ctx=null}try{Lt.dispose()}catch(n){}}};uc.resize=()=>{Dr(),_n()},uc.root=r;let AE=uc.destroy;return uc.destroy=()=>{try{AE()}catch(n){console.error("vault-orrery: teardown",n)}v.splice(0).forEach(n=>{try{n()}catch(a){}}),r.replaceChildren()},uc}var gA=24,vA=24,iu="vault-orrery";function vl(r,e,t){let i=new DOMParser().parseFromString(i1,"text/html");for(;i.body.firstChild;)r.appendChild(i.body.firstChild);let o=r1(r,e,typeof t=="boolean"?{mini:t}:t);return o.setHosted(!0),o}function ru(r,e){for(let t of e){if((0,ma.setIcon)(r,t),r.querySelector("svg"))return!0;r.empty()}return!1}async function ou(r,e,t,i){let o=r.vault.getAbstractFileByPath(t);if(!(o instanceof ma.TFile)){new ma.Notice(`Vault Orrery: ${t} is no longer in the vault.`);return}let s=r.workspace,d;if(i.newWindow)d=s.getLeaf("window");else if(i.newLeaf)d=s.getLeaf("tab");else{let f=s.getMostRecentLeaf(s.rootSplit);d=f&&f!==e?f:s.getLeaf("tab")}await d.openFile(o,{active:!0})}function au(r,e,t,i,o){r.workspace.trigger("hover-link",{event:i,source:iu,hoverParent:e,targetEl:o,linktext:t})}function xl(r,e){return e.map(t=>({path:t.path,file:{text:()=>r.readText(t)},meta:xA(r.app,t)}))}function xA(r,e){let t=r.metadataCache,i=t.resolvedLinks[e.path],o=t.unresolvedLinks[e.path],s=0,d=[];if(o)for(let b in o)s+=o[b],d.length<gA&&d.push(b);let f=t.getFileCache(e),v=f?(0,ma.getAllTags)(f):null,g={},M=f==null?void 0:f.frontmatter;if(M){let b=0;for(let _ in M){if(_==="position"||b>=vA)continue;let p=M[_];p==null||!(typeof p!="object"||Array.isArray(p)&&p.every(R=>R===null||typeof R!="object"))||(g[_]=p,b++)}}return{links:i?{...i}:{},broken:s,brokenNames:d,tags:v?v.map(b=>b.replace(/^#/,"")):[],props:g,mtime:e.stat.mtime,ctime:e.stat.ctime}}function yA(r){let e="";if(r instanceof Error)e=r.message||r.name;else if(typeof r=="string")e=r;else if(r!=null)try{e=String(r)}catch(i){e=""}e=e.replace(/\s+/g," ").trim(),e.length>300&&(e=e.slice(0,297)+"..."),e||(e="Unknown error");let t=/webgl|gl context|getcontext|graphics context/i.test(e);return{reason:e,webgl:t}}function su(r,e){let t=yA(e);r.empty();let i=r.createDiv({cls:"vo-start-error"});i.createEl("p",{cls:"vo-start-error-title",text:"Vault Orrery could not start."}),i.createEl("p",{cls:"vo-start-error-reason",text:"Reason: "+t.reason}),t.webgl&&i.createEl("p",{text:"Your computer could not open a 3D (WebGL) view for Obsidian. Turn on Settings \u2192 Appearance \u2192 Advanced \u2192 Hardware acceleration, restart Obsidian, and try again. Updating your graphics driver can also help."}),i.createEl("p",{text:"If you report this, please include the reason above, your operating system and your Obsidian version."})}var ga="vault-orrery-view",va="vault-orrery-mini",o1=2500,Qa=class extends Po.ItemView{constructor(t,i){super(t);this.plugin=i;this.api=null;this.io=null;this.ro=null;this.syncPending=!1;this.caption=null;this.mini=!1;this.scheduleSync=(0,Po.debounce)(()=>{this.syncVault()},o1,!1)}getViewType(){return ga}getDisplayText(){return"Vault Orrery"}getIcon(){return"orbit"}isMini(){return this.mini}async onOpen(){let t=this.contentEl;t.empty(),t.addClass("vault-orrery-host"),this.mini?t.addClass("vault-orrery-host-mini"):this.plugin.askForStar();let i=t.createDiv({cls:"vo-root"});try{this.api=vl(i,this.mini?this.plugin.engineStoreReadOnly():this.plugin.engineStore(),this.mini)}catch(s){console.error("Vault Orrery: engine failed to start",s),su(t,s);return}if(this.api.setHostHooks({open:(s,d)=>{ou(this.app,this.leaf,s,d)},hover:(s,d,f)=>au(this.app,this,s,d,f),icon:ru,widgets:this.mini?void 0:this.plugin.widgetHooks()}),this.plugin.applySettingsTo(this.api),this.mini){t.createDiv({cls:"vo-mini-vignette"}),this.caption=t.createDiv({cls:"vo-mini-caption"});let s=t.createDiv({cls:"vo-mini-expand",attr:{"aria-label":"Open the full orrery"}});(0,Po.setIcon)(s,"maximize-2"),s.addEventListener("click",()=>{this.plugin.activateView()})}this.io=new IntersectionObserver(s=>{var d;for(let f of s){let v=f.boundingClientRect;!v.width||!v.height||(d=this.api)==null||d.setVisible(f.isIntersecting)}},{threshold:0}),this.io.observe(i),this.ro=new ResizeObserver(()=>{var s,d;(s=this.api)==null||s.resize(),(d=this.api)==null||d.setVisible(i.offsetWidth>0&&i.offsetHeight>0)}),this.ro.observe(i);let o=()=>this.scheduleSync();this.registerEvent(this.app.vault.on("create",o)),this.registerEvent(this.app.vault.on("delete",o)),this.registerEvent(this.app.vault.on("rename",o)),this.registerEvent(this.app.vault.on("modify",o)),this.registerEvent(this.app.metadataCache.on("resolved",o)),this.registerEvent(this.app.workspace.on("file-open",s=>this.syncActive(s))),this.syncActive(this.app.workspace.getActiveFile()),await this.loadVault()}syncActive(t){if(!this.api)return;let i=t&&t.extension==="md"?t.path:"";this.api.setActivePath(i),this.caption&&(this.caption.setText(t&&i?t.basename:""),this.caption.toggleClass("is-empty",!i)),i&&!this.mini&&this.plugin.settings.followActiveNote&&this.api.revealPath(i)}reveal(t,i=!1,o=!1){if(!this.api)return!1;let s=this.api.revealPath(t.path,{fly:o});return!s&&!i&&new Po.Notice(`Vault Orrery: ${t.basename} is not in the cosmos on screen \u2014 it may be excluded, or past the maximum-notes ceiling.`),s}async syncVault(){if(!(!this.api||!this.plugin.settings.liveSync)){if(this.api.busy()){if(this.syncPending)return;this.syncPending=!0,window.setTimeout(()=>{this.syncPending=!1,this.syncVault()},o1);return}await this.loadVault(!0)}}async onClose(){var t,i,o;this.scheduleSync.cancel(),(t=this.io)==null||t.disconnect(),this.io=null,(i=this.ro)==null||i.disconnect(),this.ro=null,(o=this.api)==null||o.destroy(),this.api=null,this.caption=null,this.contentEl.empty(),this.plugin.releaseTexts()}onResize(){var t;(t=this.api)==null||t.resize()}getApi(){return this.api}diagnostics(){var M,b,_,p,C,R,F,S;let t=(b=(M=this.api)==null?void 0:M.root)!=null?b:this.contentEl.querySelector(".vo-root");if(!t)return"no engine mounted in this leaf";let i=x=>t.querySelector("#"+x),o=t.querySelector("#gl"),s=t.getBoundingClientRect(),d=o?getComputedStyle(o):null,f=o?o.getContext("webgl2")||o.getContext("webgl"):null,v="n/a";if(s.width&&s.height){let x=document.elementFromPoint(s.left+s.width/2,s.top+s.height/2);v=x?`${x.tagName.toLowerCase()}#${x.id||"-"}.${x.className||"-"}`:"nothing"}let g=(p=(_=i("s-fps"))==null?void 0:_.textContent)!=null?p:"?";return[`leaf box      ${Math.round(s.width)} x ${Math.round(s.height)}`,`root client   ${t.clientWidth} x ${t.clientHeight}`,`canvas buffer ${o?o.width+" x "+o.height:"NO CANVAS"}`,`canvas css    ${d?`${d.width} x ${d.height} display:${d.display} vis:${d.visibility} op:${d.opacity} z:${d.zIndex}`:"-"}`,`webgl         ${f?f.isContextLost()?"CONTEXT LOST":"ok":"no context"}`,`at leaf centre ${v}`,`nodes ${(R=(C=i("s-nodes"))==null?void 0:C.textContent)!=null?R:"?"}   fps ${g}   range ${(S=(F=i("s-dist"))==null?void 0:F.textContent)!=null?S:"?"}`,`run gate      ${this.api?JSON.stringify(this.api.debug()):"-"}`,`root classes  ${t.className}`].join(`
`)}async loadVault(t=!1){if(!this.api)return;let i=this.app.vault.getMarkdownFiles();if(!i.length){t||new Po.Notice("Vault Orrery: no markdown files in this vault.");return}this.plugin.pruneTexts(i),await this.api.load(xl(this.plugin,i),this.app.vault.getName(),{quiet:t})}},lu=class extends Qa{constructor(){super(...arguments);this.mini=!0}getViewType(){return va}getDisplayText(){return"Vault Orrery mini"}};var ad=require("obsidian"),wA=["auto","ko","en","ja","zh"],bA=r=>typeof r=="string"&&wA.includes(r),$i={language:"auto",maxNodes:0,looseInFolder:!1,liveSync:!0,followActiveNote:!1,followExcludedFiles:!0,extraIgnoreFilters:[],miniOffered:!1,floatOn:!1,floatFrame:"medium",floatRect:null,floatZoom:1,floatTune:{},floatLinks:!0,floatOpacity:1,floatPaused:!1,floatLocked:!1,engineStore:{}},_A=["close","medium","whole"],MA=r=>typeof r=="string"&&_A.includes(r),cu=class extends ad.PluginSettingTab{constructor(t,i){super(t,i);this.plugin=i}getSettingDefinitions(){return[{name:"Language",desc:"Interface language. Your note and folder names are never translated.",aliases:["\uD55C\uAD6D\uC5B4","\u65E5\u672C\u8A9E","\u4E2D\u6587","locale","translation"],control:{type:"dropdown",key:"language",options:{auto:"Match Obsidian",ko:"\uD55C\uAD6D\uC5B4",en:"English",ja:"\u65E5\u672C\u8A9E",zh:"\u4E2D\u6587"},defaultValue:$i.language}},{name:"Maximum notes",desc:"A ceiling on how many notes are drawn at once. Large vaults run a spring simulation over every body, so this is where performance is traded for completeness. Set to 0 for no limit. When the ceiling truncates a vault, the view says so rather than showing a partial cosmos as if it were the whole one.",aliases:["performance","limit","large vault"],control:{type:"slider",key:"maxNodes",min:0,max:1e4,step:500,defaultValue:$i.maxNodes}},{name:"Unlinked notes stay in their folder",desc:`By default a note that no other note links to is filed in a yearly archive system, so folders whose notes are not linked do not appear as star systems. Turn this on to keep every note in its own folder's system. Notes listed in another note's "sources" stay its moons either way. Has no effect in a vault with raw/ and wiki/ folders, where those folders decide.`,aliases:["archive","folder","missing folders","star systems"],control:{type:"toggle",key:"looseInFolder",defaultValue:$i.looseInFolder}},{type:"group",heading:"The editor",items:[{name:"Mini orrery in the sidebar",desc:"Keep a small, quiet copy of the cosmos in the right sidebar. It drifts on its own, marks the note you are editing, and opens a note when you click its planet. It draws at a third of the full view's frame rate with the light effects off, and stops entirely while the sidebar is closed.",aliases:["sidebar","mini","ambient","background","widget"],control:{type:"toggle",key:"showMini",defaultValue:!0}},{name:"Floating orrery",desc:"Hang the cosmos over the workspace with its sky taken away, so only the suns, planets and their light are left, turning. It ignores clicks, which go through to the note underneath. Point at it to bring up a grip to move it, a corner to resize it and a button to hide it. Right-click it for its own zoom, speed, light and orbit settings; anything left untouched there follows the full view's control deck.",aliases:["float","overlay","transparent","sticker","widget","always on top"],control:{type:"toggle",key:"showFloat",defaultValue:$i.floatOn}},{name:"Floating orrery frame",desc:"How close the floating orrery's camera sits.",aliases:["float","zoom","overlay"],control:{type:"dropdown",key:"floatFrame",options:{close:"Close: the central star",medium:"Medium: its neighbours",whole:"Whole: every system"},defaultValue:$i.floatFrame}},{name:"Keep up with the vault",desc:"Re-derive the cosmos when notes are written, created, renamed or deleted while the view is open. The camera and the selection stay where they are. Turn this off on a very large vault, where each rebuild reads every note again; the Reload vault command then does it on request.",aliases:["live","refresh","update","watch"],control:{type:"toggle",key:"liveSync",defaultValue:$i.liveSync}},{name:"Follow the active note",desc:'Move the camera to whichever note you open in the editor. Left off, the note being edited is still marked in the sky \u2014 the camera simply stays where you put it, and "Reveal the active note in the orrery" flies to it on request.',aliases:["sync","active file","follow"],control:{type:"toggle",key:"followActiveNote",defaultValue:$i.followActiveNote}}]},{type:"group",heading:"Exclusions",cls:"vault-orrery-exclusions",items:[{name:"Respect excluded files",desc:"Hide the notes listed under Settings \u2192 Files & Links \u2192 Excluded files, exactly as Obsidian's own graph does. Turning this off will show notes you have hidden elsewhere.",aliases:["hidden","ignore","userIgnoreFilters"],control:{type:"toggle",key:"followExcludedFiles",defaultValue:$i.followExcludedFiles}},{name:"Additional exclusions",desc:"One pattern per line, on top of Obsidian's. A plain path is treated as a prefix (archive hides archive/ and archive.md); a pattern wrapped in slashes is a regular expression (/^\\d{4}-/).",aliases:["ignore","filter","regex"],control:{type:"textarea",key:"extraIgnoreFilters",placeholder:`archive
/^\\d{4}-/`,rows:4,defaultValue:""}}]},{type:"group",heading:"Privacy",items:[{name:"Network access",desc:"This plugin makes no network requests of any kind \u2014 no telemetry, no update check, no remote fonts or scripts. Your notes are read, laid out and drawn entirely on this machine, and nothing about them is stored outside the vault.",aliases:["telemetry","offline","analytics"]}]}]}getControlValue(t){let i=this.plugin.settings;switch(t){case"language":return i.language;case"maxNodes":return i.maxNodes;case"looseInFolder":return i.looseInFolder;case"liveSync":return i.liveSync;case"followActiveNote":return i.followActiveNote;case"followExcludedFiles":return i.followExcludedFiles;case"extraIgnoreFilters":return i.extraIgnoreFilters.join(`
`);case"showMini":return this.plugin.miniOpen();case"showFloat":return i.floatOn;case"floatFrame":return i.floatFrame;default:return}}async setControlValue(t,i){let o=this.plugin.settings;switch(t){case"language":if(!bA(i))return;o.language=i;break;case"maxNodes":{let s=Number(i);if(!Number.isFinite(s))return;o.maxNodes=s;break}case"looseInFolder":o.looseInFolder=!!i;break;case"liveSync":o.liveSync=!!i;break;case"followActiveNote":o.followActiveNote=!!i;break;case"followExcludedFiles":o.followExcludedFiles=!!i;break;case"extraIgnoreFilters":o.extraIgnoreFilters=String(i).split(`
`).map(s=>s.trim()).filter(Boolean);break;case"showMini":i?await this.plugin.openMini(!0):this.plugin.closeMini(),this.plugin.syncWidgets();return;case"showFloat":await this.plugin.setFloat(!!i);return;case"floatFrame":if(!MA(i))return;o.floatFrame=i,o.floatZoom=1,this.plugin.floatFrameChanged();break;default:return}await this.plugin.saveSettings(),this.plugin.pushSettingsToViews()}display(){var i;let{containerEl:t}=this;t.empty();for(let o of this.getSettingDefinitions())if("type"in o&&o.type==="group"){o.heading&&new ad.Setting(t).setName(o.heading).setHeading();let s=o.cls?t.createDiv({cls:o.cls}):t;for(let d of(i=o.items)!=null?i:[])this.renderFallback(s,d)}else"type"in o||this.renderFallback(t,o)}renderFallback(t,i){if("type"in i)return;let o=new ad.Setting(t).setName(i.name);typeof i.desc=="string"&&o.setDesc(i.desc);let s=i.control;if(!s)return;let d=this.getControlValue(s.key),f=v=>{this.setControlValue(s.key,v)};switch(s.type){case"dropdown":o.addDropdown(v=>v.addOptions(s.options).setValue(String(d)).onChange(f));break;case"slider":o.addSlider(v=>v.setLimits(s.min,s.max,s.step).setValue(Number(d)).onChange(f));break;case"toggle":o.addToggle(v=>v.setValue(!!d).onChange(f));break;case"textarea":o.addTextArea(v=>{s.placeholder&&v.setPlaceholder(s.placeholder),v.setValue(String(d)).onChange(f),s.rows&&(v.inputEl.rows=s.rows)});break}}};var sd=require("obsidian");var a1="vault-orrery",SA=600;function s1(r){if(typeof sd.BasesView!="function"||typeof r.registerBasesView!="function")return!1;class e extends sd.BasesView{constructor(o,s){super(o);this.hostEl=s;this.type=a1;this.api=null;this.ro=null;this.root=null;this.drawn=!1;this.retry=0}onload(){let o=this.hostEl;o.empty(),o.addClass("vault-orrery-host"),o.addClass("vault-orrery-bases");let s=o.createDiv({cls:"vo-root"});this.root=s;try{this.api=vl(s,r.engineStore(),!1)}catch(f){console.error("Vault Orrery: engine failed to start in a Base",f),su(o,f);return}this.api.setHostHooks({open:(f,v)=>{ou(r.app,null,f,v)},hover:(f,v,g)=>au(r.app,this,f,v,g),icon:ru}),r.applySettingsTo(this.api),this.ro=new ResizeObserver(()=>{var f,v;(f=this.api)==null||f.resize(),(v=this.api)==null||v.setVisible(s.offsetWidth>0&&s.offsetHeight>0)}),this.ro.observe(s);let d=r.app.workspace.getActiveFile();this.api.setActivePath(d&&d.extension==="md"?d.path:"")}onDataUpdated(){if(!this.api)return;if(window.clearTimeout(this.retry),this.api.busy()){this.retry=window.setTimeout(()=>this.onDataUpdated(),SA);return}let o=[];for(let d of this.data.data)d.file instanceof sd.TFile&&d.file.extension==="md"&&o.push(d.file);r.pruneTexts(r.app.vault.getMarkdownFiles());let s=this.config.name||r.app.vault.getName();this.api.load(xl(r,o),s,{quiet:this.drawn}),this.drawn=!0}onunload(){var o,s;window.clearTimeout(this.retry),(o=this.ro)==null||o.disconnect(),this.ro=null,(s=this.api)==null||s.destroy(),this.api=null,this.root=null,this.hostEl.empty(),r.releaseTexts()}}return r.registerBasesView(a1,{name:"Orrery",icon:"orbit",factory:(t,i)=>new e(t,i)})}function EA(r,e){for(let t of e)if(t){if(t.length>2&&t.startsWith("/")&&t.endsWith("/"))try{if(new RegExp(t.slice(1,-1)).test(r))return!0}catch(i){}else if(r.startsWith(t))return!0}return!1}function Kp(r,e,t=new Date){let i=new Date(t.getFullYear(),t.getMonth(),1),o=i.getTime(),s=r.vault.getMarkdownFiles().filter(Z=>!EA(Z.path,e)),d=new Set(s.map(Z=>Z.path)),f=r.metadataCache,v=Z=>{let de=Z.path.indexOf("/");return de<0?r.vault.getName():Z.path.slice(0,de)},g=0,M=0,b=0,_=0,p=new Map,C=new Map,R=new Map,F=new Map;for(let Z of s){Z.stat.ctime>=o&&(g++,C.set(v(Z),(C.get(v(Z))||0)+1)),Z.stat.mtime>=o&&M++,p.set(v(Z),(p.get(v(Z))||0)+1);let de=f.resolvedLinks[Z.path];if(de)for(let xe in de){if(!d.has(xe))continue;let Y=de[xe];b+=Y,F.set(Z.path,(F.get(Z.path)||0)+Y),R.set(xe,(R.get(xe)||0)+Y)}let he=f.unresolvedLinks[Z.path];if(he)for(let xe in he)_+=he[xe]}let S=Z=>{let de="",he=0;return Z.forEach((xe,Y)=>{xe>he&&(he=xe,de=Y)}),he?{name:de,n:he}:null},x=S(p),V=S(C),X=S(R),q=null;if(X){let Z=s.find(de=>de.path===X.name);q={name:Z?Z.basename:X.name,path:X.name,n:X.n}}let k=0;for(let Z of s)!R.get(Z.path)&&!F.get(Z.path)&&k++;return{month:i,notes:s.length,born:g,touched:M,links:b,systems:p.size,biggest:x,grew:V,cited:q,rogue:k,broken:_}}var AA={title:["\uD558\uB298 \uBCF4\uACE0\uC11C \xB7 {m}","SKY REPORT \xB7 {m}","\u661F\u7A7A\u30EC\u30DD\u30FC\u30C8 \xB7 {m}","\u661F\u7A7A\u62A5\u544A \xB7 {m}"],notes:["\uD589\uC131 \xB7 \uB178\uD2B8 **{n}**","planets \xB7 notes **{n}**","\u60D1\u661F \xB7 \u30CE\u30FC\u30C8 **{n}**","\u884C\u661F \xB7 \u7B14\u8BB0 **{n}**"],born:["\uC774\uBC88 \uB2EC \uC0C8\uB85C **+{n}**","new this month **+{n}**","\u4ECA\u6708\u306E\u65B0\u898F **+{n}**","\u672C\u6708\u65B0\u589E **+{n}**"],touched:["\uC190\uB304 \uB178\uD2B8 **{n}**","touched **{n}**","\u624B\u3092\u5165\u308C\u305F\u30CE\u30FC\u30C8 **{n}**","\u6539\u52A8\u8FC7\u7684 **{n}**"],links:["\uB9C1\uD06C **{n}**","links **{n}**","\u30EA\u30F3\u30AF **{n}**","\u94FE\u63A5 **{n}**"],systems:["\uD56D\uC131\uACC4 \xB7 \uD3F4\uB354 **{n}**","star systems \xB7 folders **{n}**","\u6052\u661F\u7CFB \xB7 \u30D5\u30A9\u30EB\u30C0 **{n}**","\u661F\u7CFB \xB7 \u6587\u4EF6\u5939 **{n}**"],biggest:["\uAC00\uC7A5 \uD070 \uD56D\uC131\uACC4 **{s}** (\uB178\uD2B8 {n})","biggest system **{s}** ({n} notes)","\u6700\u5927\u306E\u6052\u661F\u7CFB **{s}** ({n} \u30CE\u30FC\u30C8)","\u6700\u5927\u7684\u661F\u7CFB **{s}**\uFF08{n} \u7BC7\uFF09"],grew:["\uC774\uBC88 \uB2EC \uAC00\uC7A5 \uC790\uB780 \uD56D\uC131\uACC4 **{s}** (+{n})","fastest-growing system **{s}** (+{n})","\u4ECA\u6708\u6700\u3082\u80B2\u3063\u305F\u6052\u661F\u7CFB **{s}** (+{n})","\u672C\u6708\u589E\u957F\u6700\u5FEB\u7684\u661F\u7CFB **{s}**\uFF08+{n}\uFF09"],cited:["\uAC00\uC7A5 \uB9CE\uC774 \uC778\uC6A9\uB41C \uB178\uD2B8 [[{p}|{s}]] (\uC778\uC6A9 {n})","most cited note [[{p}|{s}]] (cited {n})","\u6700\u3082\u5F15\u7528\u3055\u308C\u305F\u30CE\u30FC\u30C8 [[{p}|{s}]] (\u5F15\u7528 {n})","\u88AB\u5F15\u7528\u6700\u591A\u7684\u7B14\u8BB0 [[{p}|{s}]]\uFF08\u88AB\u5F15 {n}\uFF09"],rogue:["\uB5A0\uB3CC\uC774 \uD589\uC131 \xB7 \uB9C1\uD06C \uC5C6\uC74C **{n}**","rogue planets \xB7 no links **{n}**","\u306F\u3050\u308C\u60D1\u661F \xB7 \u30EA\u30F3\u30AF\u306A\u3057 **{n}**","\u6D41\u6D6A\u884C\u661F \xB7 \u65E0\u94FE\u63A5 **{n}**"],broken:["\uAE68\uC9C4 \uB9C1\uD06C **{n}**","broken links **{n}**","\u5207\u308C\u305F\u30EA\u30F3\u30AF **{n}**","\u65AD\u5F00\u7684\u94FE\u63A5 **{n}**"],quiet:["\uC774\uBC88 \uB2EC\uC5D4 \uC0C8 \uD589\uC131\uC774 \uC5C6\uC2B5\uB2C8\uB2E4","no new planets this month","\u4ECA\u6708\u306F\u65B0\u3057\u3044\u60D1\u661F\u304C\u3042\u308A\u307E\u305B\u3093","\u672C\u6708\u6CA1\u6709\u65B0\u884C\u661F"],made:["Vault Orrery \xB7 {d}","Vault Orrery \xB7 {d}","Vault Orrery \xB7 {d}","Vault Orrery \xB7 {d}"]},TA=["ko","en","ja","zh"];function Gi(r,e,t={}){let i=AA[e],o=i[TA.indexOf(r)]||i[1];for(let s in t)o=o.split("{"+s+"}").join(String(t[s]));return o}var Hr=r=>r.toLocaleString("en-US");function LA(r,e){let t=e.getFullYear(),i=e.getMonth()+1;return r==="ko"?`${t}\uB144 ${i}\uC6D4`:r==="ja"||r==="zh"?`${t}\u5E74${i}\u6708`:e.toLocaleString("en-US",{month:"long",year:"numeric"})}function RA(r){let e=t=>String(t).padStart(2,"0");return`${r.getFullYear()}.${e(r.getMonth()+1)}.${e(r.getDate())}`}function Zp(r,e,t=new Date){let i=f=>"> "+f.join(" \xB7 "),o=[`> [!orrery] ${Gi(e,"title",{m:LA(e,r.month)})}`];o.push(i([Gi(e,"notes",{n:Hr(r.notes)}),r.born?Gi(e,"born",{n:Hr(r.born)}):Gi(e,"quiet"),Gi(e,"touched",{n:Hr(r.touched)})]));let s=[Gi(e,"links",{n:Hr(r.links)}),Gi(e,"systems",{n:Hr(r.systems)})];r.biggest&&s.push(Gi(e,"biggest",{s:r.biggest.name,n:Hr(r.biggest.n)})),o.push(i(s));let d=[];return r.grew&&d.push(Gi(e,"grew",{s:r.grew.name,n:Hr(r.grew.n)})),r.cited&&d.push(Gi(e,"cited",{p:r.cited.path.replace(/\.md$/,""),s:r.cited.name,n:Hr(r.cited.n)})),d.length&&o.push(i(d)),o.push(i([Gi(e,"rogue",{n:Hr(r.rogue)}),Gi(e,"broken",{n:Hr(r.broken)})])),o.push("> <small>"+Gi(e,"made",{d:RA(t)})+"</small>"),o.join(`
`)+`
`}var l1=require("obsidian"),Jp=2,CA={en:{title:"Enjoying {name}?",body:"A star on GitHub means a lot to a solo developer. This won't show again.",star:"Star on GitHub",later:"Maybe later"},ko:{title:"{name}, \uC798 \uC4F0\uACE0 \uACC4\uC2E0\uAC00\uC694?",body:"GitHub\uC5D0\uC11C \uBCC4(Star)\uC744 \uB20C\uB7EC \uC8FC\uC2DC\uBA74 \uD63C\uC790 \uB9CC\uB4DC\uB294 \uAC1C\uBC1C\uC790\uC5D0\uAC8C \uD070 \uD798\uC774 \uB3FC\uC694. \uC774 \uC548\uB0B4\uB294 \uB2E4\uC2DC \uB728\uC9C0 \uC54A\uC544\uC694.",star:"\uBCC4 \uB204\uB974\uB7EC \uAC00\uAE30",later:"\uB2E4\uC74C\uC5D0\uC694"},zh:{title:"\u559C\u6B22 {name} \u5417\uFF1F",body:"\u5728 GitHub \u4E0A\u70B9\u4E2A\u661F\u6807\uFF08Star\uFF09\uFF0C\u5BF9\u72EC\u7ACB\u5F00\u53D1\u8005\u662F\u5F88\u5927\u7684\u9F13\u52B1\u3002\u8FD9\u6761\u63D0\u793A\u4E0D\u4F1A\u518D\u51FA\u73B0\u3002",star:"\u53BB\u70B9\u661F\u6807",later:"\u4E0B\u6B21\u518D\u8BF4"},ja:{title:"{name} \u3092\u4F7F\u3063\u3066\u3044\u305F\u3060\u3051\u3066\u3044\u307E\u3059\u304B\uFF1F",body:"GitHub \u3067\u30B9\u30BF\u30FC\uFF08Star\uFF09\u3092\u62BC\u3057\u3066\u3044\u305F\u3060\u3051\u308B\u3068\u3001\u4E00\u4EBA\u3067\u4F5C\u3063\u3066\u3044\u308B\u958B\u767A\u8005\u306E\u5927\u304D\u306A\u52B1\u307F\u306B\u306A\u308A\u307E\u3059\u3002\u3053\u306E\u6848\u5185\u306F\u3082\u3046\u8868\u793A\u3055\u308C\u307E\u305B\u3093\u3002",star:"\u30B9\u30BF\u30FC\u3092\u62BC\u3057\u306B\u884C\u304F",later:"\u307E\u305F\u4ECA\u5EA6"}};function DA(){let r=navigator.userActivation;return r?r.isActive:!0}function FA(r){let e=(r||"").toLowerCase();return e.startsWith("ko")?"ko":e.startsWith("zh")?"zh":e.startsWith("ja")?"ja":"en"}function c1(r){var e;return(e=r.round)!=null?e:r.asked?1:0}function d1(r,e,t){let i={...r||{}};return e&&i.seen!==t&&!i.starred&&c1(i)<Jp&&(i.pending=!0,i.seen&&(i.from=i.seen)),i.seen=t,i}function h1(r,e){return!r||r.seen!==e.seen||!!r.pending!=!!e.pending||!!r.asked!=!!e.asked||r.round!==e.round||!!r.starred!=!!e.starred}var PA=[{k:"ORBIT",v:"STABLE"},{k:"BUILT BY",v:"1 HUMAN"},{k:"YOUR STAR",v:"PENDING",cls:"is-pending"}],Qp=class extends l1.Modal{constructor(t,i,o,s,d,f,v){super(t);this.name=i;this.url=o;this.lang=s;this.from=d;this.to=f;this.onStar=v}onOpen(){var _;let t=CA[this.lang];this.modalEl.addClass("vo-star-modal");let i=this.contentEl.createDiv({cls:"vo-star"}),s=i.createDiv({cls:"vo-star-vis"}).createSvg("svg",{attr:{viewBox:"0 0 120 120",width:"120",height:"120"}});s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"18",class:"vo-star-halo"}}),s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"10",class:"vo-star-sun"}}),s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"32",class:"vo-star-ring is-dashed"}}),s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"50",class:"vo-star-ring"}}),s.createSvg("g",{cls:"vo-star-orbit"}).createSvg("circle",{attr:{cx:"92",cy:"60",r:"4",class:"vo-star-planet"}}),s.createSvg("g",{cls:["vo-star-orbit","is-slow"]}).createSvg("circle",{attr:{cx:"10",cy:"60",r:"3",class:"vo-star-moon"}});let d=i.createDiv({cls:"vo-star-main"}),f=this.from&&this.to?`${this.from} \u2192 ${this.to}`:(_=this.to)!=null?_:"";d.createDiv({cls:"vo-star-hd",text:f?`ORBIT LOG \xB7 ${f}`:"ORBIT LOG"}),d.createDiv({cls:"vo-star-title",text:t.title.replace("{name}",this.name)});let v=d.createEl("dl",{cls:"vo-star-log"});for(let p of PA){let C=v.createDiv();C.createEl("dt",{text:p.k}),C.createEl("dd",{text:p.v,cls:p.cls})}d.createEl("p",{cls:"vo-star-body",text:t.body});let g=d.createDiv({cls:"vo-star-row"});g.createEl("button",{cls:"vo-star-btn",text:t.later}).addEventListener("click",()=>this.close());let b=g.createEl("button",{cls:"vo-star-btn is-cta",text:`\u2605 ${t.star}`});b.addEventListener("click",()=>{this.onStar(),window.open(this.url),this.close()}),b.focus()}onClose(){this.contentEl.empty()}};function u1(r,e){let t=e.state;if(!t||!t.pending||t.starred||c1(t)>=Jp||!r.workspace.layoutReady||!DA())return;let i={...t,pending:!1,asked:!0,round:Jp};e.save(i);let o=()=>{e.save({...i,starred:!0})};window.setTimeout(()=>new Qp(r,e.name,e.url,FA(e.language),t.from,t.seen,o).open(),900)}function f1(r,e,t){r.registerEvent(r.app.workspace.on("active-leaf-change",i=>{i&&r.app.workspace.layoutReady&&e(i)&&t()}))}var ya=require("obsidian");var xa={close:.3,medium:.6,whole:1},$a=140,$p=48,kA=12,p1=2500,m1=["spd","bri","lnk","lwd","glare","gap","sph"],du=1.6,x1=.15,NA=r=>100*Math.log(du/r)/Math.log(du/x1),g1=r=>du*Math.pow(x1/du,r/100),v1={ko:{title:"\uD50C\uB85C\uD305 \uC624\uB7EC\uB9AC",view:"\uBCF4\uAE30",zoom:"\uC90C",close:"\uAC00\uAE4C\uC774",medium:"\uC911\uAC04",whole:"\uC804\uCCB4",motion:"\uC6C0\uC9C1\uC784",spd:"\uACF5\uC804 \uC18D\uB3C4",pause:"\uC77C\uC2DC\uC815\uC9C0",light:"\uBE5B",bri:"\uB178\uB4DC \uBC1D\uAE30",lnk:"\uB9C1\uD06C \uBC1D\uAE30",lwd:"\uB9C1\uD06C \uB450\uAED8",glare:"\uD0DC\uC591 \uD6C4\uAD11",move:"\uB04C\uC5B4\uC11C \uC62E\uAE30\uAE30",orbits:"\uADA4\uB3C4",gap:"\uADA4\uB3C4 \uAC04\uACA9",sph:"\uADA4\uB3C4 \uAECD\uC9C8",show:"\uD45C\uC2DC",links:"\uB9C1\uD06C \uBCF4\uC774\uAE30",opacity:"\uD22C\uBA85\uB3C4",lock:"\uC704\uCE58 \uC7A0\uAE08",follow:"\uC804\uCCB4 \uBDF0 \uC124\uC815 \uB530\uB974\uAE30",reset:"\uC804\uCCB4 \uBDF0 \uAC12\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30",off:"\uD50C\uB85C\uD305 \uC624\uB7EC\uB9AC \uB044\uAE30"},en:{title:"Floating orrery",view:"View",zoom:"Zoom",close:"Close",medium:"Medium",whole:"Whole",motion:"Motion",spd:"Orbit speed",pause:"Pause",light:"Light",bri:"Node glow",lnk:"Link glow",lwd:"Link width",glare:"Sun halo",move:"Drag to move",orbits:"Orbits",gap:"Orbit gap",sph:"Orbit shell",show:"Show",links:"Links",opacity:"Opacity",lock:"Lock position",follow:"Follow the full view",reset:"Back to the full view value",off:"Turn off the floating orrery"}},hu=class{constructor(e){this.plugin=e;this.api=null;this.ro=null;this.off=[];this.sunOn=!1;this.busy=!1;this.syncPending=!1;this.visible=!1;this.panel=null;this.panelOff=[];this.panelPos=null;this.scheduleSync=(0,ya.debounce)(()=>{this.syncVault()},p1,!1);this.settingsChanged=(0,ya.debounce)(()=>{this.applyLook()},400,!1);this.applySoon=(0,ya.debounce)(()=>{this.applyLook()},60,!1);this.saveSoon=(0,ya.debounce)(()=>{this.plugin.saveSettings()},500,!1);var i;this.rect=this.fitRect((i=e.settings.floatRect)!=null?i:this.defaultRect()),this.el=document.body.createDiv({cls:"vo-float"}),this.root=this.el.createDiv({cls:"vo-root"}),this.sun=this.el.createDiv({cls:"vo-float-sun",attr:{"aria-label":"Drag to move"}}),this.place(),this.el.toggleClass("is-locked",e.settings.floatLocked),this.root.setCssStyles({opacity:String(e.settings.floatOpacity)}),this.dragWith(this.sun,(o,s,d)=>({...o,x:o.x+s,y:o.y+d}));let t=o=>this.wheelSize(o);this.sun.addEventListener("wheel",t,{passive:!1}),this.off.push(()=>this.sun.removeEventListener("wheel",t)),this.listen(window,"pointermove",o=>{if(this.busy)return;let s=this.sunBox(),d=!!s&&Math.hypot(o.clientX-this.rect.x-s.x,o.clientY-this.rect.y-s.y)<=s.r;s&&d&&this.placeSun(s),this.setSunOn(d)}),this.listen(document,"pointerleave",()=>{this.busy||this.setSunOn(!1)}),this.listen(window,"resize",()=>{this.rect=this.fitRect(this.rect),this.place()}),this.listen(window,"contextmenu",o=>{let s=this.rect;if(o.clientX<s.x||o.clientX>s.x+s.w||o.clientY<s.y||o.clientY>s.y+s.h)return;let d=o.target instanceof Element?o.target:null;d!=null&&d.closest(".modal-container, .menu, .popover, .vo-float-panel, .prompt")||(o.preventDefault(),o.stopImmediatePropagation(),this.openPanel(o.clientX,o.clientY))},!0),this.mount()}mount(){try{this.api=vl(this.root,this.plugin.engineStoreReadOnly(),{mini:!0,float:!0,fit:this.fit()})}catch(d){console.error("Vault Orrery: the floating orrery failed to start",d),this.el.addClass("is-failed");return}this.plugin.applySettingsTo(this.api),this.applyLook(),this.ro=new ResizeObserver(()=>{var d;(d=this.api)==null||d.resize(),this.visible=this.root.offsetWidth>0&&this.root.offsetHeight>0,this.runGate(!0)}),this.ro.observe(this.root);let e=this.plugin.app,t=()=>this.scheduleSync(),i=e.vault,o=e.metadataCache;[i.on("create",t),i.on("delete",t),i.on("rename",t),i.on("modify",t)].forEach(d=>this.off.push(()=>i.offref(d)));let s=o.on("resolved",t);this.off.push(()=>o.offref(s)),this.loadVault()}async syncVault(){if(!(!this.api||!this.plugin.settings.liveSync)){if(this.api.busy()){if(this.syncPending)return;this.syncPending=!0,window.setTimeout(()=>{this.syncPending=!1,this.syncVault()},p1);return}await this.loadVault(!0)}}async loadVault(e=!1){if(!this.api)return;let t=this.plugin.app,i=t.vault.getMarkdownFiles();i.length&&(this.plugin.pruneTexts(i),await this.api.load(xl(this.plugin,i),t.vault.getName(),{quiet:e}))}applyLook(){let e=this.api;if(!e)return;let t=this.plugin.settings,i={};try{i=JSON.parse(t.engineStore["orrery2.set"]||"{}")}catch(s){i={}}let o={...i};for(let s of e.knobs([...m1])){let d=t.floatTune[s.k];o[s.k]=typeof d=="number"?d:typeof i[s.k]=="number"?i[s.k]:s.def}e.applySettings(JSON.stringify(o)),e.setLinks(t.floatLinks)}fit(){var t;let e=this.plugin.settings;return((t=xa[e.floatFrame])!=null?t:xa.medium)*e.floatZoom}reframe(){var e;(e=this.api)==null||e.setFrame(this.fit()),this.syncPanel()}runGate(e=!1){let t=this.api;if(t){if(!this.plugin.settings.floatPaused){t.setVisible(this.visible);return}e&&this.visible?(t.setVisible(!0),window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{var i;this.plugin.settings.floatPaused&&((i=this.api)==null||i.setVisible(!1))}))):t.setVisible(!1)}}getApi(){return this.api}defaultRect(){return{x:window.innerWidth-300-60,y:window.innerHeight-300-80,w:300,h:300}}fitRect(e){let t=window.innerWidth,i=window.innerHeight,o=Math.round(Math.min(Math.max(e.w,$a),Math.max($a,t-16))),s=Math.round(Math.min(Math.max(e.h,$a),Math.max($a,i-16))),d=Math.round(Math.min(Math.max(e.x,$p-o),t-$p)),f=Math.round(Math.min(Math.max(e.y,0),i-$p));return{x:d,y:f,w:o,h:s}}place(){let e=this.rect;this.el.setCssStyles({left:e.x+"px",top:e.y+"px",width:e.w+"px",height:e.h+"px"})}sunBox(){if(this.plugin.settings.floatLocked||!this.api)return null;let e=this.api.sunAt();if(!e)return null;let t=this.el.offsetWidth,i=this.el.offsetHeight;return{x:(e.x*.5+.5)*t,y:(1-(e.y*.5+.5))*i,r:Math.max(kA,e.r*t*.5)}}placeSun(e){let t=e.r*2;this.sun.setCssStyles({left:e.x-e.r+"px",top:e.y-e.r+"px",width:t+"px",height:t+"px"})}setSunOn(e){e!==this.sunOn&&(this.sunOn=e,this.el.toggleClass("is-sun",e))}wheelSize(e){if(!this.sunOn||this.busy)return;e.preventDefault(),e.stopPropagation();let t=this.rect,i=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*400:e.deltaY,o=window.innerWidth,s=window.innerHeight,d=$a/Math.min(t.w,t.h),f=Math.min(Math.max($a,o-16)/t.w,Math.max($a,s-16)/t.h),v=Math.min(Math.max(Math.exp(-i*.0015),d),f);if(Math.abs(v-1)<.001)return;let g=e.clientX,M=e.clientY;this.rect=this.fitRect({x:g-(g-t.x)*v,y:M-(M-t.y)*v,w:t.w*v,h:t.h*v}),this.place(),window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{let b=this.sunBox();b&&this.placeSun(b)})),this.plugin.settings.floatRect={...this.rect},this.saveSoon()}dragWith(e,t){e.addEventListener("pointerdown",i=>{if(i.button!==0)return;i.preventDefault(),i.stopPropagation();let o={...this.rect},s=i.clientX,d=i.clientY;this.busy=!0,this.el.addClass("is-moving"),e.setPointerCapture(i.pointerId);let f=g=>{this.rect=this.fitRect(t(o,g.clientX-s,g.clientY-d)),this.place()},v=g=>{e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",v),e.removeEventListener("pointercancel",v);try{e.releasePointerCapture(g.pointerId)}catch(M){}this.busy=!1,this.el.removeClass("is-moving"),this.plugin.settings.floatRect={...this.rect},this.plugin.saveSettings()};e.addEventListener("pointermove",f),e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v)})}listen(e,t,i,o=!1){e.addEventListener(t,i,o),this.off.push(()=>e.removeEventListener(t,i,o))}words(){return this.plugin.resolveLang()==="ko"?v1.ko:v1.en}openPanel(e,t){var M;this.closePanel();let i=document.body.createDiv({cls:"vo-float-panel"});this.panel=i,this.renderPanel();let o=window.innerWidth,s=i.offsetWidth,d=(M=this.panelPos)!=null?M:{x:e+8+s>o-8?Math.max(8,e-8-s):e+8,y:t};this.placePanel(d.x,d.y);let f=b=>{b.target instanceof Node&&i.contains(b.target)||this.closePanel()},v=b=>{b.key==="Escape"&&(b.preventDefault(),this.closePanel())},g=()=>this.closePanel();document.addEventListener("pointerdown",f,!0),document.addEventListener("keydown",v,!0),window.addEventListener("blur",g),this.panelOff.push(()=>document.removeEventListener("pointerdown",f,!0),()=>document.removeEventListener("keydown",v,!0),()=>window.removeEventListener("blur",g))}placePanel(e,t){let i=this.panel;if(!i)return;let o=window.innerWidth,s=window.innerHeight,d=Math.round(Math.max(8,Math.min(e,o-8-i.offsetWidth))),f=Math.round(Math.max(8,Math.min(t,s-8-i.offsetHeight)));i.setCssStyles({left:d+"px",top:f+"px"})}dragPanel(e){e.addEventListener("pointerdown",t=>{let i=this.panel;if(!i||t.button!==0)return;t.preventDefault();let o=i.getBoundingClientRect(),s=t.clientX-o.left,d=t.clientY-o.top;e.setPointerCapture(t.pointerId),i.addClass("is-moving");let f=g=>{this.placePanel(g.clientX-s,g.clientY-d)},v=g=>{e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",v),e.removeEventListener("pointercancel",v);try{e.releasePointerCapture(g.pointerId)}catch(b){}i.removeClass("is-moving");let M=i.getBoundingClientRect();this.panelPos={x:M.left,y:M.top}};e.addEventListener("pointermove",f),e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v)})}closePanel(){var e;this.panelOff.splice(0).forEach(t=>t()),(e=this.panel)==null||e.remove(),this.panel=null}syncPanel(){this.panel&&this.renderPanel()}renderPanel(){let e=this.panel,t=this.api;if(!e)return;let i=this.words(),o=this.plugin.settings;e.empty();let s=e.createDiv({cls:"vo-fp-title",attr:{"aria-label":i.move}});s.createSpan({text:i.title}),(0,ya.setIcon)(s.createSpan({cls:"vo-fp-grip"}),"grip-horizontal"),this.dragPanel(s);let d=F=>e.createDiv({cls:"vo-fp-head",text:F}),f=F=>{let S=e.createDiv({cls:"vo-fp-row"}),x=S.createDiv({cls:"vo-fp-label",text:F});return{r:S,lab:x}},v=(F,S,x)=>{let{r:V}=f(F);V.addClass("is-toggle");let X=V.createDiv({cls:"checkbox-container"+(S?" is-enabled":"")});X.createEl("input",{type:"checkbox",attr:{tabindex:"-1"}}),V.addEventListener("click",q=>{q.preventDefault();let k=!X.hasClass("is-enabled");X.toggleClass("is-enabled",k),x(k)})},g=(F,S,x,V,X,q,k,Z)=>{let{r:de,lab:he}=f(F);if(de.addClass("is-slider"),Z!=null&&Z.on){he.addClass("is-own");let ge=he.createSpan({cls:"vo-fp-reset",attr:{"aria-label":i.reset}});(0,ya.setIcon)(ge,"rotate-ccw"),ge.addEventListener("click",ne=>{ne.stopPropagation(),Z.reset()})}let xe=de.createDiv({cls:"vo-fp-val",text:q(X)}),Y=de.createEl("input",{cls:"slider",type:"range"});Y.min=String(S),Y.max=String(x),Y.step=String(V),Y.value=String(X),Y.addEventListener("input",()=>{let ge=Number(Y.value);xe.setText(q(ge)),k(ge)}),Y.addEventListener("change",()=>{Z&&!Z.on&&this.renderPanel()})};d(i.view);let M=e.createDiv({cls:"vo-fp-seg"});["close","medium","whole"].forEach(F=>{let S=M.createEl("button",{text:i[F]});o.floatFrame===F&&Math.abs(o.floatZoom-1)<.005&&S.addClass("is-on"),S.addEventListener("click",()=>{o.floatFrame=F,o.floatZoom=1,this.saveSoon(),this.reframe(),this.plugin.syncWidgets()})}),g(i.zoom,0,100,1,NA(this.fit()),F=>(xa.medium/g1(F)).toFixed(2)+"x",F=>{var S,x;o.floatZoom=g1(F)/((S=xa[o.floatFrame])!=null?S:xa.medium),(x=this.api)==null||x.setFrame(this.fit()),M.querySelectorAll("button").forEach(V=>V.removeClass("is-on")),this.saveSoon()});let b=new Map(t?t.knobs([...m1]).map(F=>[F.k,F]):[]),_=F=>{let S=b.get(F);if(!S||!t)return;let x=typeof o.floatTune[F]=="number";g(i[F],S.min,S.max,S.step,S.value,V=>t.knobText(F,V),V=>{o.floatTune[F]=V,this.applySoon(),this.saveSoon()},{on:x,reset:()=>{delete o.floatTune[F],this.applyLook(),this.saveSoon(),this.renderPanel()}})};d(i.motion),_("spd"),v(i.pause,o.floatPaused,F=>{o.floatPaused=F,this.saveSoon(),this.runGate()}),d(i.light),_("bri"),_("lnk"),_("lwd"),_("glare"),d(i.orbits),_("gap"),_("sph"),d(i.show),v(i.links,o.floatLinks,F=>{var S;o.floatLinks=F,(S=this.api)==null||S.setLinks(F),this.saveSoon()}),g(i.opacity,20,100,1,Math.round(o.floatOpacity*100),F=>F+"%",F=>{o.floatOpacity=F/100,this.root.setCssStyles({opacity:String(o.floatOpacity)}),this.saveSoon()}),e.createDiv({cls:"vo-fp-sep"}),v(i.lock,o.floatLocked,F=>{o.floatLocked=F,this.el.toggleClass("is-locked",F),this.saveSoon()});let C=e.createDiv({cls:"vo-fp-foot"}).createEl("button",{text:i.follow});Object.keys(o.floatTune).length||(C.disabled=!0),C.addEventListener("click",()=>{o.floatTune={},this.applyLook(),this.saveSoon(),this.renderPanel()}),e.createDiv({cls:"vo-fp-foot"}).createEl("button",{text:i.off}).addEventListener("click",()=>{this.plugin.setFloat(!1)})}destroy(){var e,t;this.closePanel(),this.scheduleSync.cancel(),this.settingsChanged.cancel(),this.applySoon.cancel(),this.saveSoon.run(),this.off.splice(0).forEach(i=>i()),(e=this.ro)==null||e.disconnect(),this.ro=null,(t=this.api)==null||t.destroy(),this.api=null,this.el.remove()}};var IA="https://github.com/elliott-json-park/obsidian-vault-orrery",OA={skyReport:Kp,renderReport:Zp},BA='<circle cx="50" cy="50" r="12" fill="currentColor"/><ellipse cx="50" cy="50" rx="44" ry="18" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="94" cy="50" r="8" fill="currentColor"/>',UA=[["open","Open the selected note"],["search","Search the cosmos"],["mindmap","Mind map of the selected note"],["genesis","Genesis \u2014 play the vault's formation"],["ripple","Ripple from the selected note"],["poster","Save a poster"],["card","Make a photo card (9:16 image or 15-second clip)"],["layer","Cycle the link layer"],["grid","Show or hide the reference plane"],["sound","Ambient sound"],["reset","Reset the view"],["hud","Show or hide the HUD"],["help","Show the first-flight guide"]],uu=class extends Li.Plugin{constructor(){super(...arguments);this.settings=$i;this.basesRegistered=!1;this.floating=null;this.flushStore=(0,Li.debounce)(()=>{this.saveSettings()},800,!1);this.texts=new Map;this.pushed=new WeakMap}async onload(){await this.loadSettings(),(0,Li.addIcon)("orbit",BA),this.registerView(ga,t=>new Qa(t,this)),f1(this,t=>t.view.getViewType()===ga,()=>this.askForStar()),this.registerView(va,t=>new lu(t,this)),this.addRibbonIcon("orbit","Open Vault Orrery",()=>this.activateView()),this.addCommand({id:"open",name:"Open",callback:()=>this.activateView()}),this.addCommand({id:"open-mini",name:"Open the mini orrery in the sidebar",callback:()=>this.openMini(!0)}),this.addCommand({id:"toggle-float",name:"Show or hide the floating orrery",callback:()=>{this.setFloat(!this.settings.floatOn)}}),this.app.workspace.onLayoutReady(()=>{this.settings.floatOn&&this.showFloat()}),this.app.workspace.onLayoutReady(()=>{this.settings.miniOffered||(this.settings.miniOffered=!0,this.saveSettings(),this.openMini(!0))}),this.addCommand({id:"reload-vault",name:"Reload vault",checkCallback:t=>{let i=this.views();return i.length?(t||i.forEach(o=>void o.loadVault()),!0):!1}}),this.addCommand({id:"diagnostics",name:"Show render diagnostics",checkCallback:t=>{let i=this.views();return i.length?(t||new Li.Notice(i[0].diagnostics(),6e4),!0):!1}}),this.addCommand({id:"reveal-active",name:"Reveal the active note in the orrery",checkCallback:t=>{let i=this.app.workspace.getActiveFile();return!i||i.extension!=="md"?!1:(t||this.revealFile(i),!0)}});for(let[t,i]of UA)this.addCommand({id:"mode-"+t,name:i,checkCallback:o=>{var d;let s=this.views();return s.length?(o||(d=s[0].getApi())==null||d.command(t),!0):!1}});this.addCommand({id:"report-insert",name:"Insert the sky report for this month",editorCallback:t=>{t.replaceSelection(this.skyReportText())}}),this.addCommand({id:"report-copy",name:"Copy the sky report for this month",callback:()=>{let t=this.skyReportText();navigator.clipboard.writeText(t).then(()=>new Li.Notice("Vault Orrery: the sky report is on the clipboard."),()=>new Li.Notice(t,15e3))}}),this.basesRegistered=s1(this),this.registerEvent(this.app.workspace.on("file-menu",(t,i)=>{!(i instanceof Li.TFile)||i.extension!=="md"||t.addItem(o=>o.setTitle("Show in Vault Orrery").setIcon("orbit").onClick(()=>{this.revealFile(i)}))})),this.registerHoverLinkSource(iu,{display:"Vault Orrery",defaultMod:!0}),this.addSettingTab(new cu(this.app,this)),this.registerEvent(this.app.workspace.on("layout-change",()=>{this.pushSettingsToViews(),this.syncWidgets()}))}onunload(){var t;this.flushStore.cancel(),this.saveSettings(),(t=this.floating)==null||t.destroy(),this.floating=null}views(){return this.app.workspace.getLeavesOfType(ga).map(t=>t.view).filter(t=>t instanceof Qa)}allViews(){let t=this.app.workspace;return[...t.getLeavesOfType(ga),...t.getLeavesOfType(va)].map(i=>i.view).filter(i=>i instanceof Qa)}miniOpen(){return this.app.workspace.getLeavesOfType(va).length>0}async openMini(t){let i=this.app.workspace,o=i.getLeavesOfType(va)[0];if(!o){let s=i.getRightLeaf(!1);if(!s)return;o=s,await o.setViewState({type:va,active:!1})}t&&await i.revealLeaf(o)}closeMini(){this.app.workspace.getLeavesOfType(va).forEach(t=>t.detach())}async setFloat(t){this.settings.floatOn=t,await this.saveSettings(),t?this.showFloat():this.hideFloat(),this.syncWidgets()}widgetHooks(){return{get:()=>({mini:this.miniOpen(),float:this.settings.floatOn,frame:this.settings.floatFrame}),set:(i,o)=>{i==="mini"?o?this.openMini(!0).then(()=>this.syncWidgets()):(this.closeMini(),this.syncWidgets()):i==="float"?this.setFloat(!!o):i==="frame"&&typeof o=="string"&&o in xa&&(this.settings.floatFrame=o,this.settings.floatZoom=1,this.saveSettings(),this.floatFrameChanged(),this.syncWidgets())}}}syncWidgets(){var t;this.views().forEach(i=>{var o;return(o=i.getApi())==null?void 0:o.syncWidgets()}),(t=this.floating)==null||t.syncPanel()}showFloat(){this.floating||(this.floating=new hu(this))}hideFloat(){var t;(t=this.floating)==null||t.destroy(),this.floating=null,this.allViews().length||this.texts.clear()}floatFrameChanged(){var t;(t=this.floating)==null||t.reframe()}async readText(t){let i=this.texts.get(t.path);if(i&&i.mtime===t.stat.mtime&&i.size===t.stat.size)return i.text;let o=await this.app.vault.cachedRead(t);return this.texts.set(t.path,{mtime:t.stat.mtime,size:t.stat.size,text:o}),o}pruneTexts(t){let i=new Set(t.map(o=>o.path));for(let o of this.texts.keys())i.has(o)||this.texts.delete(o)}releaseTexts(){this.allViews().length<=1&&!this.floating&&this.texts.clear()}async revealFile(t){var s;await this.activateView();let i=this.views()[0];if(!i)return;let o=d=>{i.reveal(t,d>0,!0)||d>0&&window.setTimeout(()=>o(d-1),400)};o((s=i.getApi())!=null&&s.busy()?25:0)}skyReportText(){return Zp(Kp(this.app,this.ignoreFilters()),this.resolveLang())}async activateView(){let t=this.app.workspace.getLeavesOfType(ga);if(t.length){await this.app.workspace.revealLeaf(t[0]);return}let i=this.app.workspace.getLeaf("tab");await i.setViewState({type:ga,active:!0}),await this.app.workspace.revealLeaf(i)}async loadSettings(){let t=await this.loadData();this.settings=Object.assign({},$i,t!=null?t:{}),this.settings.engineStore=Object.assign({},this.settings.engineStore),this.settings.floatFrame in xa||(this.settings.floatFrame=$i.floatFrame);let i=this.settings.floatRect;i&&!["x","y","w","h"].every(v=>typeof i[v]=="number"&&Number.isFinite(i[v]))&&(this.settings.floatRect=null),this.settings.floatOn=!!this.settings.floatOn;let o=(v,g,M,b)=>typeof v=="number"&&Number.isFinite(v)?Math.min(M,Math.max(g,v)):b;this.settings.floatZoom=o(this.settings.floatZoom,.25,4,1),this.settings.floatOpacity=o(this.settings.floatOpacity,.2,1,1);let s=this.settings.floatTune;if(this.settings.floatTune={},s&&typeof s=="object")for(let[v,g]of Object.entries(s))typeof g=="number"&&Number.isFinite(g)&&(this.settings.floatTune[v]=g);this.settings.floatLinks=this.settings.floatLinks!==!1,this.settings.floatPaused=!!this.settings.floatPaused,this.settings.floatLocked=!!this.settings.floatLocked;let d=d1(t==null?void 0:t.starAsk,!!t,this.manifest.version),f=h1(t==null?void 0:t.starAsk,d);this.settings.starAsk=d,f&&await this.saveSettings()}async saveSettings(){await this.saveData(this.settings)}askForStar(){u1(this.app,{state:this.settings.starAsk,name:this.manifest.name,url:IA,language:this.resolveLang(),save:t=>(this.settings.starAsk=t,this.saveSettings())})}engineStoreReadOnly(){return{get:t=>{var i;return(i=this.settings.engineStore[t])!=null?i:null},set:()=>{}}}engineStore(){return{get:t=>{var i;return(i=this.settings.engineStore[t])!=null?i:null},set:(t,i)=>{var o;this.settings.engineStore[t]=String(i),this.flushStore(),t==="orrery2.set"&&((o=this.floating)==null||o.settingsChanged())}}}pushSettingsToViews(){this.allViews().forEach(t=>{let i=t.getApi();i&&this.applySettingsTo(i)})}applySettingsTo(t){let i=this.pushed.get(t),o=this.resolveLang(),s=this.ignoreFilters(),d=JSON.stringify(s);(!i||i.lang!==o)&&(this.settings.language!=="auto"||!this.engineHasLang())&&t.setLang(o),(!i||i.maxNodes!==this.settings.maxNodes)&&t.setMaxNodes(this.settings.maxNodes),(!i||i.filters!==d)&&t.setIgnoreFilters(s);let f=this.settings.looseInFolder;(!i||i.loose!==f)&&t.setLooseInFolder(f),this.pushed.set(t,{lang:o,maxNodes:this.settings.maxNodes,filters:d,loose:f})}engineHasLang(){let t=this.settings.engineStore["orrery2.lang"];return t==="ko"||t==="en"||t==="ja"||t==="zh"}resolveLang(){let i=(s=>s==="auto"?null:s)(this.settings.language);if(i)return i;let o=(Li.moment.locale()||"en").toLowerCase();return o.startsWith("ko")?"ko":o.startsWith("ja")?"ja":o.startsWith("zh")?"zh":"en"}ignoreFilters(){var o;let t=this.settings.extraIgnoreFilters.slice();if(!this.settings.followExcludedFiles)return t;let i=null;try{let s=this.app.vault;i=(o=s.getConfig)==null?void 0:o.call(s,"userIgnoreFilters")}catch(s){console.warn("Vault Orrery: could not read userIgnoreFilters",s)}return Array.isArray(i)?[...i.filter(s=>typeof s=="string"),...t]:(i!=null&&console.warn("Vault Orrery: unexpected userIgnoreFilters shape",i),t)}};

/* nosourcemap */