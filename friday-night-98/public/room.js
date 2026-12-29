(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pf=0,lh=1,Lf=2;var hh=1,Df=2,ai=3,yn=0,rn=1,Yt=2,Ci=0,gs=1,Wo=2,uh=3,fh=4,Nf=5,Wi=100,Uf=101,Ff=102,Of=103,Bf=104,zf=200,kf=201,Vf=202,Hf=203,Ba=204,za=205,Gf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,Kf=212,Jf=213,$f=214,cc=0,lc=1,hc=2,xs=3,uc=4,fc=5,dc=6,pc=7,dh=0,jf=1,Qf=2,Ii=0,ed=1,td=2,nd=3,id=4,sd=5,rd=6,od=7,$l="attached",ad="detached",ph=300,Is=301,Ps=302,mc=303,gc=304,Xo=306,Hn=1e3,Jn=1001,cr=1002,Wt=1003,xc=1004;var Ls=1005;var Nt=1006,br=1007;var Xn=1008;var qn=1009,mh=1010,gh=1011,Sr=1012,_c=1013,ji=1014,In=1015,Tr=1016,yc=1017,vc=1018,wr=1020,xh=35902,_h=35899,yh=1021,vh=1022,Mn=1023,lr=1026,Ar=1027,Mc=1028,bc=1029,Mh=1030,Sc=1031;var Tc=1033,qo=33776,Yo=33777,Zo=33778,Ko=33779,wc=35840,Ac=35841,Ec=35842,Rc=35843,Cc=36196,Ic=37492,Pc=37496,Lc=37808,Dc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Zc=36495,Kc=36283,Jc=36284,$c=36285,jc=36286,cd=2200,ld=2201,hd=2202,_s=2300,ys=2301,Oa=2302,ps=2400,ms=2401,ao=2402,Qc=2500,ud=2501,bh=0,Jo=1,Er=2,fd=3200,dd=3201;var Sh=0,pd=1,Pi="",vt="srgb",Xt="srgb-linear",co="linear",dt="srgb";var ds=7680;var jl=519,md=512,gd=513,xd=514,Th=515,_d=516,yd=517,vd=518,Md=519,ka=35044;var wh="300 es",Vn=2e3,lo=2001;var Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,io=Math.PI/180,vs=180/Math.PI;function En(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Ah(s,e){return(s%e+e)%e}function xp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _p(s,e,t){return s!==e?(t-s)/(e-s):0}function so(s,e,t){return(1-t)*s+t*e}function yp(s,e,t,n){return so(s,e,1-Math.exp(-t*n))}function vp(s,e=1){return e-Math.abs(Ah(s,e*2)-e)}function Mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function bp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Sp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Tp(s,e){return s+Math.random()*(e-s)}function wp(s){return s*(.5-Math.random())}function Ap(s){s!==void 0&&(ku=s);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(s){return s*io}function Rp(s){return s*vs}function Cp(s){return(s&s-1)===0&&s!==0}function Ip(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*x,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*x,a*l);break;case"ZYZ":s.set(c*x,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var xt={DEG2RAD:io,RAD2DEG:vs,generateUUID:En,clamp:$e,euclideanModulo:Ah,mapLinear:xp,inverseLerp:_p,lerp:so,damp:yp,pingpong:vp,smoothstep:Mp,smootherstep:bp,randInt:Sp,randFloat:Tp,randFloatSpread:wp,seededRandom:Ap,degToRad:Ep,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Lp,normalize:ft,denormalize:kn},ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==f||l!==p||h!==x){let m=1-a,d=c*f+l*p+h*x+u*g,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let M=Math.sqrt(y),A=Math.atan2(M,d*_);m=Math.sin(m*A)/M,a=Math.sin(a*A)/M}let v=a*_;if(c=c*m+f*v,l=l*m+p*v,h=h*m+x*v,u=u*m+g*v,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*p-l*f,e[t+1]=c*x+h*f+l*u-a*p,e[t+2]=l*x+h*p+a*f-c*u,e[t+3]=h*x-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),p=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"YZX":this._x=f*h*u+l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u-f*p*x;break;case"XZY":this._x=f*h*u-l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new F,Vu=new pt,Ze=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],g=i[0],m=i[3],d=i[6],_=i[1],y=i[4],v=i[7],M=i[2],A=i[5],w=i[8];return r[0]=o*g+a*_+c*M,r[3]=o*m+a*y+c*A,r[6]=o*d+a*v+c*w,r[1]=l*g+h*_+u*M,r[4]=l*m+h*y+u*A,r[7]=l*d+h*v+u*w,r[2]=f*g+p*_+x*M,r[5]=f*m+p*y+x*A,r[8]=f*d+p*v+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,x=t*u+n*f+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Ze;function Eh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bd(){let s=hr("canvas");return s.style.display="block",s}var Hu={};function ur(s){s in Hu||(Hu[s]=!0,console.warn(s))}function Sd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let s={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xt]:{primaries:e,whitePoint:n,transfer:co,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var nt=Dp();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=hr("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Np=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bl(i[o].image)):r.push(bl(i[o]))}else r=bl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,Sl=new F,Ut=class s extends Qn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=Nt,o=Xn,a=Mn,c=qn,l=s.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=En(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=ph;Ut.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],x=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(p+1)/2,M=(d+1)/2,A=(h+f)/4,w=(u+g)/4,T=(x+m)/4;return y>v&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=w/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=T/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=w/r,i=T/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ut(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),ca.subVectors(this.max,Xr),Ws.subVectors(e.a,Xr),Xs.subVectors(e.b,Xr),qs.subVectors(e.c,Xr),Bi.subVectors(Xs,Ws),zi.subVectors(qs,Xs),ls.subVectors(Ws,qs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ls.z,ls.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ls.z,0,-ls.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ls.y,ls.x,0];return!Tl(t,Ws,Xs,qs,ca)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Ws,Xs,qs,ca))?!1:(la.crossVectors(Bi,zi),t=[la.x,la.y,la.z],Tl(t,Ws,Xs,qs,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,aa=new Pt,Ws=new F,Xs=new F,qs=new F,Bi=new F,zi=new F,ls=new F,Xr=new F,ca=new F,la=new F,hs=new F;function Tl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hs.fromArray(s,r);let a=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Fp=new Pt,qr=new F,wl=new F,ln=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(wl)),this.expandByPoint(qr.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new F,Al=new F,ha=new F,ki=new F,El=new F,ua=new F,Rl=new F,Xi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Al.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=ki.dot(this.direction),c=-ki.dot(ha),l=ki.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Al).addScaledVector(ha,f),p}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,i,r){El.subVectors(t,e),ua.subVectors(n,e),Rl.crossVectors(El,ua);let o=this.direction.dot(Rl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let c=a*this.direction.dot(ua.crossVectors(ki,ua));if(c<0)return null;let l=a*this.direction.dot(El.cross(ki));if(l<0||c+l>o)return null;let h=-a*ki.dot(Rl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,p,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,p,x,g,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+x*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=x+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,x=l*h,g=l*u;t[0]=f+g*a,t[4]=x*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,x=l*h,g=l*u;t[0]=f-g*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,x=a*h,g=a*u;t[0]=c*h,t[4]=x*l-p,t[8]=f*l+g,t[1]=c*u,t[5]=g*l+f,t[9]=p*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-f*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+x,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*c,p=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+g,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Op,e,Bp)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Vi.crossVectors(n,xn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Vi.crossVectors(n,xn)),Vi.normalize(),fa.crossVectors(xn,Vi),i[0]=Vi.x,i[4]=fa.x,i[8]=xn.x,i[1]=Vi.y,i[5]=fa.y,i[9]=xn.y,i[2]=Vi.z,i[6]=fa.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],_=n[3],y=n[7],v=n[11],M=n[15],A=i[0],w=i[4],T=i[8],b=i[12],S=i[1],R=i[5],U=i[9],L=i[13],O=i[2],I=i[6],N=i[10],k=i[14],z=i[3],W=i[7],Y=i[11],se=i[15];return r[0]=o*A+a*S+c*O+l*z,r[4]=o*w+a*R+c*I+l*W,r[8]=o*T+a*U+c*N+l*Y,r[12]=o*b+a*L+c*k+l*se,r[1]=h*A+u*S+f*O+p*z,r[5]=h*w+u*R+f*I+p*W,r[9]=h*T+u*U+f*N+p*Y,r[13]=h*b+u*L+f*k+p*se,r[2]=x*A+g*S+m*O+d*z,r[6]=x*w+g*R+m*I+d*W,r[10]=x*T+g*U+m*N+d*Y,r[14]=x*b+g*L+m*k+d*se,r[3]=_*A+y*S+v*O+M*z,r[7]=_*w+y*R+v*I+M*W,r[11]=_*T+y*U+v*N+M*Y,r[15]=_*b+y*L+v*k+M*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*p-n*c*p)+g*(+t*c*p-t*l*f+r*o*f-i*o*p+i*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],_=u*m*l-g*f*l+g*c*p-a*m*p-u*c*d+a*f*d,y=x*f*l-h*m*l-x*c*p+o*m*p+h*c*d-o*f*d,v=h*g*l-x*u*l+x*a*p-o*g*p-h*a*d+o*u*d,M=x*u*c-h*g*c-x*a*f+o*g*f+h*a*m-o*u*m,A=t*_+n*y+i*v+r*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=_*w,e[1]=(g*f*r-u*m*r-g*i*p+n*m*p+u*i*d-n*f*d)*w,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*d+n*c*d)*w,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*p-n*c*p)*w,e[4]=y*w,e[5]=(h*m*r-x*f*r+x*i*p-t*m*p-h*i*d+t*f*d)*w,e[6]=(x*c*r-o*m*r-x*i*l+t*m*l+o*i*d-t*c*d)*w,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*p+t*c*p)*w,e[8]=v*w,e[9]=(x*u*r-h*g*r-x*n*p+t*g*p+h*n*d-t*u*d)*w,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*d+t*a*d)*w,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*w,e[12]=M*w,e[13]=(h*g*i-x*u*i+x*n*f-t*g*f-h*n*m+t*u*m)*w,e[14]=(x*a*i-o*g*i-x*n*c+t*g*c+o*n*m-t*a*m)*w,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,x=r*u,g=o*h,m=o*u,d=a*u,_=c*l,y=c*h,v=c*u,M=n.x,A=n.y,w=n.z;return i[0]=(1-(g+d))*M,i[1]=(p+v)*M,i[2]=(x-y)*M,i[3]=0,i[4]=(p-v)*A,i[5]=(1-(f+d))*A,i[6]=(m+_)*A,i[7]=0,i[8]=(x+y)*w,i[9]=(m-_)*w,i[10]=(1-(f+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Bn.copy(this);let l=1/r,h=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Vn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Vn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===lo)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new F,Bn=new Ve,Op=new F(0,0,0),Bp=new F(1,1,1),Vi=new F,fa=new F,xn=new F,Xu=new Ve,qu=new pt,qt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zp=0,Yu=new F,Zs=new pt,gi=new Ve,da=new F,Yr=new F,kp=new F,Vp=new pt,Zu=new F(1,0,0),Ku=new F(0,1,0),Ju=new F(0,0,1),$u={type:"added"},Hp={type:"removed"},Ks={type:"childadded",child:null},Cl={type:"childremoved",child:null},Tt=class s extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new qt,n=new pt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ze}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Yr,da,this.up):gi.lookAt(da,Yr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(gi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($u),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hp),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($u),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Tt.DEFAULT_UP=new F(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new F,xi=new F,Il=new F,_i=new F,Js=new F,$s=new F,ju=new F,Pl=new F,Ll=new F,Dl=new F,Nl=new ct,Ul=new ct,Fl=new ct,vi=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){zn.subVectors(i,t),xi.subVectors(n,t),Il.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(xi),c=zn.dot(Il),l=xi.dot(xi),h=xi.dot(Il),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Nl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),xi.subVectors(e,t),zn.cross(xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Js.subVectors(i,n),$s.subVectors(r,n),Pl.subVectors(e,n);let c=Js.dot(Pl),l=$s.dot(Pl);if(c<=0&&l<=0)return t.copy(n);Ll.subVectors(e,i);let h=Js.dot(Ll),u=$s.dot(Ll);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Js,o);Dl.subVectors(e,r);let p=Js.dot(Dl),x=$s.dot(Dl);if(x>=0&&p<=x)return t.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector($s,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return ju.subVectors(r,i),a=(u-h)/(u-h+(p-x)),t.copy(i).addScaledVector(ju,a);let d=1/(m+g+f);return o=g*d,a=f*d,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Ol(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=Ah(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return nt.workingToColorSpace(Jt.copy(this),e),Math.round($e(Jt.r*255,0,255))*65536+Math.round($e(Jt.g*255,0,255))*256+Math.round($e(Jt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,i=Jt.g,r=Jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=vt){nt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,i=Jt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(pa);let n=so(Hi.h,pa.h,t),i=so(Hi.s,pa.s,t),r=so(Hi.l,pa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new De;De.NAMES=Td;var Gp=0,sn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=En(),this.name="",this.type="Material",this.blending=gs,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=za,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new F,ma=new ce,Wp=0,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ka,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ka&&(e.usage=this.usage),e}};var uo=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fo=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xp=0,wn=new Ve,Bl=new Tt,js=new F,_n=new Pt,Zr=new Pt,zt=new F,Qe=class s extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?fo:uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(_n.min,Zr.min),_n.expandByPoint(zt),zt.addVectors(_n.max,Zr.max),_n.expandByPoint(zt)):(_n.expandByPoint(Zr.min),_n.expandByPoint(Zr.max))}_n.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),zt.add(js)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new F,c[T]=new F;let l=new F,h=new F,u=new F,f=new ce,p=new ce,x=new ce,g=new F,m=new F;function d(T,b,S){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(R),a[T].add(g),a[b].add(g),a[S].add(g),c[T].add(m),c[b].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,b=_.length;T<b;++T){let S=_[T],R=S.start,U=S.count;for(let L=R,O=R+U;L<O;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new F,v=new F,M=new F,A=new F;function w(T){M.fromBufferAttribute(i,T),A.copy(M);let b=a[T];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(A,b);let R=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,b=_.length;T<b;++T){let S=_[T],R=S.start,U=S.count;for(let L=R,O=R+U;L<O;L+=3)w(e.getX(L+0)),w(e.getX(L+1)),w(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let d=0;d<h;d++)f[x++]=l[p++]}return new lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new Ve,us=new Xi,ga=new ln,ef=new F,xa=new F,_a=new F,ya=new F,zl=new F,va=new F,tf=new F,Ma=new F,it=class extends Tt{constructor(e=new Qe,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(zl.fromBufferAttribute(u,e),o?va.addScaledVector(zl,h):va.addScaledVector(zl.sub(t),h))}t.add(va)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(ga.containsPoint(us.origin)===!1&&(us.intersectSphere(ga,ef)===null||us.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),us.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){let A=a.getX(v),w=a.getX(v+1),T=a.getX(v+2);i=ba(this,d,e,n,l,h,u,A,w,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=ba(this,o,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){let A=v,w=v+1,T=v+2;i=ba(this,d,e,n,l,h,u,A,w,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let _=m,y=m+1,v=m+2;i=ba(this,o,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function qp(s,e,t,n,i,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===yn,a),c===null)return null;Ma.copy(a),Ma.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ma);return l<t.near||l>t.far?null:{distance:l,point:Ma.clone(),object:s}}function ba(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,xa),s.getVertexPosition(c,_a),s.getVertexPosition(l,ya);let h=qp(s,e,t,n,xa,_a,ya,tf);if(h){let u=new F;vi.getBarycoord(tf,xa,_a,ya,u),i&&(h.uv=vi.getInterpolatedAttribute(i,a,c,l,u,new ce)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,c,l,u,new ce)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};vi.getNormal(xa,_a,ya,f.normal),h.face=f,h.barycoord=u}return h}var hn=class s extends Qe{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function x(g,m,d,_,y,v,M,A,w,T,b){let S=v/w,R=M/T,U=v/2,L=M/2,O=A/2,I=w+1,N=T+1,k=0,z=0,W=new F;for(let Y=0;Y<N;Y++){let se=Y*R-L;for(let be=0;be<I;be++){let oe=be*S-U;W[g]=oe*_,W[m]=se*y,W[d]=O,l.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[d]=A>0?1:-1,h.push(W.x,W.y,W.z),u.push(be/w),u.push(1-Y/T),k+=1}}for(let Y=0;Y<T;Y++)for(let se=0;se<w;se++){let be=f+se+I*Y,oe=f+se+I*(Y+1),pe=f+(se+1)+I*(Y+1),Ee=f+(se+1)+I*Y;c.push(be,oe,Ee),c.push(oe,pe,Ee),z+=6}a.addGroup(p,z,b),p+=z,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=Ds(s[t]);for(let i in n)e[i]=n[i]}return e}function Yp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var wd={clone:Ds,merge:jt},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},po=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new F,nf=new ce,sf=new ce,Dt=class extends po{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,Wa=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dt(Qs,er,e,t);i.layers=this.layers,this.add(i);let r=new Dt(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new Dt(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new Dt(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new Dt(Qs,er,e,t);c.layers=this.layers,this.add(c);let l=new Dt(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},mo=class extends Ut{constructor(e=[],t=Is,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new mo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hn(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ci});r.uniforms.tEquirect.value=t;let o=new it(i,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Nt),new Wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Gt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var go=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ka,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new F,ti=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mr=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,Kr=new F,nr=new F,ir=new F,sr=new ce,Jr=new ce,Ad=new Ve,Sa=new F,$r=new F,Ta=new F,rf=new ce,kl=new ce,of=new ce,xo=class extends Tt{constructor(e=new mr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bi(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new ti(n,3,0,!1)),tr.setAttribute("uv",new ti(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;wa(Sa.set(-.5,-.5,0),ir,o,nr,i,r),wa($r.set(.5,-.5,0),ir,o,nr,i,r),wa(Ta.set(.5,.5,0),ir,o,nr,i,r),rf.set(0,0),kl.set(1,0),of.set(1,1);let a=e.ray.intersectTriangle(Sa,$r,Ta,!1,Kr);if(a===null&&(wa($r.set(-.5,.5,0),ir,o,nr,i,r),kl.set(0,1),a=e.ray.intersectTriangle(Sa,Ta,$r,!1,Kr),a===null))return;let c=e.ray.origin.distanceTo(Kr);c<e.near||c>e.far||t.push({distance:c,point:Kr.clone(),uv:vi.getInterpolation(Kr,Sa,$r,Ta,rf,kl,of,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wa(s,e,t,n,i,r){sr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Jr.x=r*sr.x-i*sr.y,Jr.y=i*sr.x+r*sr.y):Jr.copy(sr),s.copy(e),s.x+=Jr.x,s.y+=Jr.y,s.applyMatrix4(Ad)}var af=new F,cf=new ct,lf=new ct,$p=new F,hf=new Ve,Aa=new F,Vl=new ln,uf=new Ve,Hl=new Xi,_o=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$l,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingSphere.expandByPoint(Aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(i),e.ray.intersectsSphere(Vl)!==!1&&(uf.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(uf),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cf.fromBufferAttribute(i.attributes.skinIndex,e),lf.fromBufferAttribute(i.attributes.skinWeight,e),af.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lf.getComponent(r);if(o!==0){let a=cf.getComponent(r);hf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector($p.copy(af).applyMatrix4(hf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yo=class extends Ut{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Wt,h=Wt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=new Ve,jp=new Ve,vo=class s{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jp;ff.multiplyMatrices(a,t[r]),ff.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yo(t,e,e,Mn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gr),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},qi=class extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Ve,df=new Ve,Ea=[],pf=new Pt,Qp=new Ve,jr=new it,Qr=new ln,Mo=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),pf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Qr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),df.multiplyMatrices(n,rr),jr.matrixWorld=df,jr.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(i*this.count),i,this.count,Mc,In));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new F,em=new F,tm=new Ze,An=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gl.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tm.getNormalMatrix(e),i=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new ln,nm=new ce(.5,.5),Ra=new F,Yi=class{constructor(e=new An,t=new An,n=new An,i=new An,r=new An,o=new An){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],g=r[9],m=r[10],d=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(i[0].setComponents(l-o,p-h,d-x,M-_).normalize(),i[1].setComponents(l+o,p+h,d+x,M+_).normalize(),i[2].setComponents(l+a,p+u,d+g,M+y).normalize(),i[3].setComponents(l-a,p-u,d-g,M-y).normalize(),n)i[4].setComponents(c,f,m,v).normalize(),i[5].setComponents(l-c,p-f,d-m,M-v).normalize();else if(i[4].setComponents(l-c,p-f,d-m,M-v).normalize(),t===Vn)i[5].setComponents(l+c,p+f,d+m,M+v).normalize();else if(t===lo)i[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=nm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zi=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new F,Ya=new F,mf=new Ve,eo=new Xi,Ca=new ln,Wl=new F,gf=new F,Ms=class extends Tt{constructor(e=new Qe,t=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)qa.fromBufferAttribute(t,i-1),Ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;mf.copy(i).invert(),eo.copy(e.ray).applyMatrix4(mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=l){let d=h.getX(g),_=h.getX(g+1),y=Ia(this,e,eo,c,d,_,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(p),d=Ia(this,e,eo,c,g,m,x-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=l){let d=Ia(this,e,eo,c,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=Ia(this,e,eo,c,x-1,p,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ia(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(qa.fromBufferAttribute(a,i),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(qa,Ya,Wl,gf)>n)return;Wl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Wl);if(!(l<e.near||l>e.far))return{distance:l,point:gf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xf=new F,_f=new F,bs=class extends Ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)xf.fromBufferAttribute(t,i),_f.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xf.distanceTo(_f);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends Ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yf=new Ve,Ql=new Xi,Pa=new ln,La=new F,So=class extends Tt{constructor(e=new Qe,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;yf.copy(i).invert(),Ql.copy(e.ray).applyMatrix4(yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=f,g=p;x<g;x++){let m=l.getX(x);La.fromBufferAttribute(u,m),vf(La,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p;x<g;x++)La.fromBufferAttribute(u,x),vf(La,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vf(s,e,t,n,i,r,o){let a=Ql.distanceSqToPoint(s);if(a<t){let c=new F;Ql.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ki=class extends Ut{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},To=class extends Ut{constructor(e,t,n=ji,i,r,o,a=Wt,c=Wt,l,h=lr,u=1){if(h!==lr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wo=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ao=class s extends Qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,h=new ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class s extends Qe{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,g=[],m=n/2,d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2));function _(){let v=new F,M=new F,A=0,w=(t-e)/n;for(let T=0;T<=r;T++){let b=[],S=T/r,R=S*(t-e)+e;for(let U=0;U<=i;U++){let L=U/i,O=L*c+a,I=Math.sin(O),N=Math.cos(O);M.x=R*I,M.y=-S*n+m,M.z=R*N,u.push(M.x,M.y,M.z),v.set(I,w,N).normalize(),f.push(v.x,v.y,v.z),p.push(L,1-S),b.push(x++)}g.push(b)}for(let T=0;T<i;T++)for(let b=0;b<r;b++){let S=g[b][T],R=g[b+1][T],U=g[b+1][T+1],L=g[b][T+1];(e>0||b!==0)&&(h.push(S,R,L),A+=3),(t>0||b!==r-1)&&(h.push(R,U,L),A+=3)}l.addGroup(d,A,0),d+=A}function y(v){let M=x,A=new ce,w=new F,T=0,b=v===!0?e:t,S=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),x++;let R=x;for(let U=0;U<=i;U++){let O=U/i*c+a,I=Math.cos(O),N=Math.sin(O);w.x=b*N,w.y=m*S,w.z=b*I,u.push(w.x,w.y,w.z),f.push(0,S,0),A.x=I*.5+.5,A.y=N*.5*S+.5,p.push(A.x,A.y),x++}for(let U=0;U<i;U++){let L=M+U,O=R+U;v===!0?h.push(O,O+1,L):h.push(O+1,O,L),T+=3}l.addGroup(d,T,v===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(o-h)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ce:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],o=[],a=new F,c=new Ve;for(let p=0;p<=e;p++){let x=p/e;i[p]=this.getTangentAt(x,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos($e(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos($e(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],p*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends vn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Za=class extends _r{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Da=new F,Xl=new Ch,ql=new Ch,Yl=new Ch,Ji=class extends vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Da.subVectors(i[0],i[1]).add(i[0]),l=Da);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Da.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Xl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,g,m),ql.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,g,m),Yl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ql.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Yl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Xl.calc(c),ql.calc(c),Yl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function im(s,e){let t=1-s;return t*t*e}function sm(s,e){return 2*(1-s)*s*e}function rm(s,e){return s*s*e}function ro(s,e,t,n){return im(s,e)+sm(s,t)+rm(s,n)}function om(s,e){let t=1-s;return t*t*t*e}function am(s,e){let t=1-s;return 3*t*t*s*e}function cm(s,e){return 3*(1-s)*s*s*e}function lm(s,e){return s*s*s*e}function oo(s,e,t,n,i){return om(s,e)+am(s,t)+cm(s,n)+lm(s,i)}var Eo=class extends vn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends vn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y),oo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends vn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends vn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends vn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends vn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y),ro(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Mf(a,c.x,l.x,h.x,u.x),Mf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:Ji,CubicBezierCurve:Eo,CubicBezierCurve3:Ka,EllipseCurve:_r,LineCurve:Ro,LineCurve3:yr,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Io,SplineCurve:Po}),$a=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ja[i.type]().fromJSON(i))}return this}},Si=class extends $a{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Co(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Eo(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new _r(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class extends Si{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Si().fromJSON(i))}return this}};function hm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ed(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=mm(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let p=s[f],x=s[f+1];p<a&&(a=p),x<c&&(c=x),p>h&&(h=p),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lo(r,o,t,a,c,l,0),o}function Ed(s,e,t,n,i){let r;if(i===Am(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=bf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=bf(o/n|0,s[o],s[o+1],r);return r&&vr(r,r.next)&&(No(r),r=r.next),r}function Ss(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&vm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?fm(s,n,i,r):um(s)){e.push(c.i,s.i,l.i),No(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=dm(Ss(s),e),Lo(s,e,t,n,i,r,2)):o===2&&pm(s,e,t,n,i,r):Lo(Ss(s),e,t,n,i,r,1);break}}}function um(s){let e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),p=Math.max(a,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&no(i,a,r,c,o,l,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function fm(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Rt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,p=Math.min(a,c,l),x=Math.min(h,u,f),g=Math.max(a,c,l),m=Math.max(h,u,f),d=eh(p,x,e,t,n),_=eh(g,m,e,t,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=d&&v&&v.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==i&&y!==o&&no(a,h,c,u,l,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=g&&v.y>=x&&v.y<=m&&v!==i&&v!==o&&no(a,h,c,u,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==i&&y!==o&&no(a,h,c,u,l,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=g&&v.y>=x&&v.y<=m&&v!==i&&v!==o&&no(a,h,c,u,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function dm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!vr(n,i)&&Cd(n,t,t.next,i)&&Do(n,i)&&Do(i,n)&&(e.push(n.i,t.i,i.i),No(t),No(t.next),t=s=i),t=t.next}while(t!==s);return Ss(t)}function pm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let c=Id(o,a);o=Ss(o,o.next),c=Ss(c,c.next),Lo(o,e,t,n,i,r,0),Lo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function mm(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Ed(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(bm(l))}i.sort(gm);for(let r=0;r<i.length;r++)t=xm(i[r],t);return t}function gm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function xm(s,e){let t=_m(s,e);if(!t)return e;let n=Id(t,s);return Ss(n,n.next),Ss(t,t.next)}function _m(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(vr(s,t))return t;do{if(vr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Rd(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Do(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ym(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ym(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function vm(s,e,t,n){let i=s;do i.z===0&&(i.z=eh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Mm(i)}function Mm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function eh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function bm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Rd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function no(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Rd(s,e,t,n,i,r,o,a)}function Sm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Tm(s,e)&&(Do(s,e)&&Do(e,s)&&wm(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||vr(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vr(s,e){return s.x===e.x&&s.y===e.y}function Cd(s,e,t,n){let i=Ua(Rt(s,e,t)),r=Ua(Rt(s,e,n)),o=Ua(Rt(t,n,s)),a=Ua(Rt(t,n,e));return!!(i!==r&&o!==a||i===0&&Na(s,t,e)||r===0&&Na(s,n,e)||o===0&&Na(t,s,n)||a===0&&Na(t,e,n))}function Na(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ua(s){return s>0?1:s<0?-1:0}function Tm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Do(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function wm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Id(s,e){let t=th(s.i,s.x,s.y),n=th(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bf(s,e,t,n){let i=th(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function No(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function th(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nh=class{static triangulate(e,t,n=2){return hm(e,t,n)}},$n=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Sf(e),Tf(n,e);let o=e.length;t.forEach(Sf);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Tf(n,t[c]);let a=nh.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Sf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Tf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ts=class s extends Qe{constructor(e=new Wn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Em,y,v=!1,M,A,w,T;d&&(y=d.getSpacedPoints(h),v=!0,f=!1,M=d.computeFrenetFrames(h,!1),A=new F,w=new F,T=new F),f||(m=0,p=0,x=0,g=0);let b=a.extractPoints(l),S=b.shape,R=b.holes;if(!$n.isClockWise(S)){S=S.reverse();for(let ne=0,K=R.length;ne<K;ne++){let Z=R[ne];$n.isClockWise(Z)&&(R[ne]=Z.reverse())}}function L(ne){let Z=10000000000000001e-36,j=ne[0];for(let he=1;he<=ne.length;he++){let ie=he%ne.length,ae=ne[ie],ze=ae.x-j.x,Be=ae.y-j.y,P=ze*ze+Be*Be,E=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(j.x),Math.abs(j.y)),V=Z*E*E;if(P<=V){ne.splice(ie,1),he--;continue}j=ae}}L(S),R.forEach(L);let O=R.length,I=S;for(let ne=0;ne<O;ne++){let K=R[ne];S=S.concat(K)}function N(ne,K,Z){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(K,Z)}let k=S.length;function z(ne,K,Z){let j,he,ie,ae=ne.x-K.x,ze=ne.y-K.y,Be=Z.x-ne.x,P=Z.y-ne.y,E=ae*ae+ze*ze,V=ae*P-ze*Be;if(Math.abs(V)>Number.EPSILON){let ee=Math.sqrt(E),ue=Math.sqrt(Be*Be+P*P),te=K.x-ze/ee,Ne=K.y+ae/ee,Me=Z.x-P/ue,Ue=Z.y+Be/ue,Ie=((Me-te)*P-(Ue-Ne)*Be)/(ae*P-ze*Be);j=te+ae*Ie-ne.x,he=Ne+ze*Ie-ne.y;let _e=j*j+he*he;if(_e<=2)return new ce(j,he);ie=Math.sqrt(_e/2)}else{let ee=!1;ae>Number.EPSILON?Be>Number.EPSILON&&(ee=!0):ae<-Number.EPSILON?Be<-Number.EPSILON&&(ee=!0):Math.sign(ze)===Math.sign(P)&&(ee=!0),ee?(j=-ze,he=ae,ie=Math.sqrt(E)):(j=ae,he=ze,ie=Math.sqrt(E/2))}return new ce(j/ie,he/ie)}let W=[];for(let ne=0,K=I.length,Z=K-1,j=ne+1;ne<K;ne++,Z++,j++)Z===K&&(Z=0),j===K&&(j=0),W[ne]=z(I[ne],I[Z],I[j]);let Y=[],se,be=W.concat();for(let ne=0,K=O;ne<K;ne++){let Z=R[ne];se=[];for(let j=0,he=Z.length,ie=he-1,ae=j+1;j<he;j++,ie++,ae++)ie===he&&(ie=0),ae===he&&(ae=0),se[j]=z(Z[j],Z[ie],Z[ae]);Y.push(se),be=be.concat(se)}let oe;if(m===0)oe=$n.triangulateShape(I,R);else{let ne=[],K=[];for(let Z=0;Z<m;Z++){let j=Z/m,he=p*Math.cos(j*Math.PI/2),ie=x*Math.sin(j*Math.PI/2)+g;for(let ae=0,ze=I.length;ae<ze;ae++){let Be=N(I[ae],W[ae],ie);xe(Be.x,Be.y,-he),j===0&&ne.push(Be)}for(let ae=0,ze=O;ae<ze;ae++){let Be=R[ae];se=Y[ae];let P=[];for(let E=0,V=Be.length;E<V;E++){let ee=N(Be[E],se[E],ie);xe(ee.x,ee.y,-he),j===0&&P.push(ee)}j===0&&K.push(P)}}oe=$n.triangulateShape(ne,K)}let pe=oe.length,Ee=x+g;for(let ne=0;ne<k;ne++){let K=f?N(S[ne],be[ne],Ee):S[ne];v?(w.copy(M.normals[0]).multiplyScalar(K.x),A.copy(M.binormals[0]).multiplyScalar(K.y),T.copy(y[0]).add(w).add(A),xe(T.x,T.y,T.z)):xe(K.x,K.y,0)}for(let ne=1;ne<=h;ne++)for(let K=0;K<k;K++){let Z=f?N(S[K],be[K],Ee):S[K];v?(w.copy(M.normals[ne]).multiplyScalar(Z.x),A.copy(M.binormals[ne]).multiplyScalar(Z.y),T.copy(y[ne]).add(w).add(A),xe(T.x,T.y,T.z)):xe(Z.x,Z.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let K=ne/m,Z=p*Math.cos(K*Math.PI/2),j=x*Math.sin(K*Math.PI/2)+g;for(let he=0,ie=I.length;he<ie;he++){let ae=N(I[he],W[he],j);xe(ae.x,ae.y,u+Z)}for(let he=0,ie=R.length;he<ie;he++){let ae=R[he];se=Y[he];for(let ze=0,Be=ae.length;ze<Be;ze++){let P=N(ae[ze],se[ze],j);v?xe(P.x,P.y+y[h-1].y,y[h-1].x+Z):xe(P.x,P.y,u+Z)}}}X(),Q();function X(){let ne=i.length/3;if(f){let K=0,Z=k*K;for(let j=0;j<pe;j++){let he=oe[j];me(he[2]+Z,he[1]+Z,he[0]+Z)}K=h+m*2,Z=k*K;for(let j=0;j<pe;j++){let he=oe[j];me(he[0]+Z,he[1]+Z,he[2]+Z)}}else{for(let K=0;K<pe;K++){let Z=oe[K];me(Z[2],Z[1],Z[0])}for(let K=0;K<pe;K++){let Z=oe[K];me(Z[0]+k*h,Z[1]+k*h,Z[2]+k*h)}}n.addGroup(ne,i.length/3-ne,0)}function Q(){let ne=i.length/3,K=0;ye(I,K),K+=I.length;for(let Z=0,j=R.length;Z<j;Z++){let he=R[Z];ye(he,K),K+=he.length}n.addGroup(ne,i.length/3-ne,1)}function ye(ne,K){let Z=ne.length;for(;--Z>=0;){let j=Z,he=Z-1;he<0&&(he=ne.length-1);for(let ie=0,ae=h+m*2;ie<ae;ie++){let ze=k*ie,Be=k*(ie+1),P=K+j+ze,E=K+he+ze,V=K+he+Be,ee=K+j+Be;Se(P,E,V,ee)}}}function xe(ne,K,Z){c.push(ne),c.push(K),c.push(Z)}function me(ne,K,Z){fe(ne),fe(K),fe(Z);let j=i.length/3,he=_.generateTopUV(n,i,j-3,j-2,j-1);D(he[0]),D(he[1]),D(he[2])}function Se(ne,K,Z,j){fe(ne),fe(K),fe(j),fe(K),fe(Z),fe(j);let he=i.length/3,ie=_.generateSideWallUV(n,i,he-6,he-3,he-2,he-1);D(ie[0]),D(ie[1]),D(ie[3]),D(ie[1]),D(ie[2]),D(ie[3])}function fe(ne){i.push(c[ne*3+0]),i.push(c[ne*3+1]),i.push(c[ne*3+2])}function D(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ja[i.type]().fromJSON(i)),new s(n,e.options)}},Em={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ce(r,o),new ce(a,c),new ce(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],p=e[i*3+1],x=e[i*3+2],g=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-u),new ce(f,1-x),new ce(g,1-d)]:[new ce(a,1-c),new ce(h,1-u),new ce(p,1-x),new ce(m,1-d)]}};function Rm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Uo=class s extends Qe{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=$e(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new F,f=new ce,p=new F,x=new F,g=new F,m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(x)}for(let _=0;_<=t;_++){let y=n+_*h*i,v=Math.sin(y),M=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*v,u.y=e[A].y,u.z=e[A].x*M,o.push(u.x,u.y,u.z),f.x=_/t,f.y=A/(e.length-1),a.push(f.x,f.y);let w=c[3*A+0]*v,T=c[3*A+1],b=c[3*A+0]*M;l.push(w,T,b)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,M=v,A=v+e.length,w=v+e.length+1,T=v+1;r.push(M,A,T),r.push(w,T,A)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var wt=class s extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,p=[],x=[],g=[],m=[];for(let d=0;d<h;d++){let _=d*f-o;for(let y=0;y<l;y++){let v=y*u-r;x.push(v,-_,0),g.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let y=_+l*d,v=_+l*(d+1),M=_+1+l*(d+1),A=_+1+l*d;p.push(y,v,A),p.push(v,M,A)}this.setIndex(p),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fo=class s extends Qe{constructor(e=new Wn([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),p=f.shape,x=f.holes;$n.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=x.length;m<d;m++){let _=x[m];$n.isClockWise(_)===!0&&(x[m]=_.reverse())}let g=$n.triangulateShape(p,x);for(let m=0,d=x.length;m<d;m++){let _=x[m];p=p.concat(_)}for(let m=0,d=p.length;m<d;m++){let _=p[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,d=g.length;m<d;m++){let _=g[m],y=_[0]+u,v=_[1]+u,M=_[2]+u;n.push(y,v,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cm(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Cm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var $i=class s extends Qe{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,f=new F,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let A=M/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(A+v,1-y),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let y=h[d][_+1],v=h[d][_],M=h[d+1][_],A=h[d+1][_+1];(d!==0||o>0)&&p.push(y,v,A),(d!==n-1||c<Math.PI)&&p.push(v,M,A)}this.setIndex(p),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $t=class s extends Qe{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new F,u=new F,f=new F;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){let g=x/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){let g=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,d=(i+1)*(p-1)+x,_=(i+1)*p+x;o.push(g,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ws=class s extends Qe{constructor(e=new Io(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new ce,h=new F,u=[],f=[],p=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2));function g(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),d()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],M=o.binormals[y];for(let A=0;A<=i;A++){let w=A/i*Math.PI*2,T=Math.sin(w),b=-Math.cos(w);c.x=b*v.x+T*M.x,c.y=b*v.y+T*M.y,c.z=b*v.z+T*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let M=(i+1)*(y-1)+(v-1),A=(i+1)*y+(v-1),w=(i+1)*y+v,T=(i+1)*(y-1)+v;x.push(M,A,T),x.push(A,w,T)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rn=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ja=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Im(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Pd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ti=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Ti{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:r=e,a=2*t-n;break;case ao:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ms:o=e,c=2*n-t;break;case ao:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,d=-f*m+2*f*g-f*x,_=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,y=(-1-p)*m+(1.5+p)*g+.5*x,v=p*m-p*g;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+_*o[l+M]+y*o[c+M]+v*o[u+M];return r}},Oo=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},tc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Im(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[f+x]||g!==t[p+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=ys;var wi=class extends fn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=_s;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};Bo.prototype.ValueTypeName="color";var ni=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="number";var nc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)pt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ii=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends fn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=_s;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};si.prototype.ValueTypeName="vector";var Cn=class{constructor(e="",t=-1,n=[],i=Qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Dm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Pm(c);c=wf(c,1,h),l=wf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ni(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,x,g){if(p.length!==0){let m=[],d=[];Pd(p,m,d,x),m.length!==0&&g.push(new u(f,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let g=0;g<f[x].morphTargets.length;g++)p[f[x].morphTargets[g]]=-1;for(let g in p){let m=[],d=[];for(let _=0;_!==f[x].morphTargets.length;++_){let y=f[x];m.push(y.time),d.push(y.morphTarget===g?1:0)}i.push(new ni(".morphTargetInfluence["+g+"]",m,d))}c=p.length*o}else{let p=".bones["+t[u].name+"]";n(si,p+".position",f,"pos",i),n(ii,p+".quaternion",f,"rot",i),n(si,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Lm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return si;case"color":return Bo;case"quaternion":return ii;case"bool":case"boolean":return wi;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Dm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Lm(s.type);if(s.times===void 0){let t=[],n=[];Pd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var jn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ic=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ld=new ic,ri=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},ih=class extends Error{constructor(e,t){super(e),this.response=t}},Mr=class extends ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=jn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=yi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,g=0,m=new ReadableStream({start(d){_();function _(){u.read().then(({done:y,value:v})=>{if(y)d.close();else{g+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:p});for(let A=0,w=h.length;A<w;A++){let T=h[A];T.onProgress&&T.onProgress(M)}d.enqueue(v),_()}},y=>{d.error(y)})}}});return new Response(m)}else throw new ih(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{jn.add(`file:${e}`,l);let h=yi[e];delete yi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,sc=class extends ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=jn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=or.get(o);u===void 0&&(u=[],or.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=hr("img");function c(){h(),t&&t(this);let u=or.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),jn.remove(`image:${e}`);let f=or.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(u)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ei=class extends ri{constructor(e){super(e)}load(e,t,n,i){let r=new Ut,o=new sc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},As=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zo=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new Ve,Af=new F,Ef=new F,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sh=class extends ko{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vo=class extends As{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rf=new Ve,to=new F,Kl=new F,rh=class extends ko{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),n.position.copy(to),Kl.copy(n.position),Kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kl),n.updateMatrixWorld(),i.makeTranslation(-to.x,-to.y,-to.z),Rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rf,n.coordinateSystem,n.reversedDepth)}},Es=class extends As{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rs=class extends po{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends ko{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oi=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ri=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Jl=new WeakMap,Ho=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=jn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Jl.has(o)===!0)i&&i(Jl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return jn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Jl.set(c,l),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rc=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var oc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){pt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;pt.multiplyQuaternionsFlat(e,o,e,t,e,n),pt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ih="\\[\\]\\.:\\/",Nm=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",Um="[^"+Ih.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Ph),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),km=new RegExp("^"+Fm+Om+Bm+zm+"$"),Vm=["material","materials","bones","map"],ah=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=ah;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ac=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ps,endingEnd:ps};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ud:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Qc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===hd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===cd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ms,i.endingEnd=ms):(e?i.endingStart=this.zeroSlopeAtStart?ms:ps:i.endingStart=ao,t?i.endingEnd=this.zeroSlopeAtEnd?ms:ps:i.endingEnd=ao)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Hm=new Float32Array(1),Cs=class extends Qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],p=f.name,x=h[p];if(x!==void 0)++x.referenceCount,o[u]=x;else{if(x=o[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,p));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;x=new oc(gt.create(n,p,g),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,p),o[u]=x}a[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Oo(new Float32Array(2),new Float32Array(2),1,Hm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Cn.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Qc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new ac(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Cn.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Cf=new Ve,Go=class{constructor(e,t,n=0,i=1/0){this.ray=new Xi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(e,t=!0,n=[]){return ch(e,this,n,t),n.sort(If),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ch(e[i],this,n,t);return n.sort(If),n}};function If(s,e){return s.distance-e.distance}function ch(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ch(r[o],e,t,!0)}}function Lh(s,e,t,n){let i=Gm(n);switch(t){case yh:return s*e;case Mc:return s*e/i.components*i.byteLength;case bc:return s*e/i.components*i.byteLength;case Mh:return s*e*2/i.components*i.byteLength;case Sc:return s*e*2/i.components*i.byteLength;case vh:return s*e*3/i.components*i.byteLength;case Mn:return s*e*4/i.components*i.byteLength;case Tc:return s*e*4/i.components*i.byteLength;case qo:case Yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case wc:case Ec:return Math.max(s,8)*Math.max(e,8)/2;case Cc:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case qc:case Yc:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Kc:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $c:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(s){switch(s){case qn:case mh:return{byteLength:1,components:1};case Sr:case gh:case Tr:return{byteLength:2,components:1};case yc:case vc:return{byteLength:2,components:4};case ji:case _c:case In:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function n0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xm(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Wg=`struct PhysicalMaterial {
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
}`,Xg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,_x=`#define TOON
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
}`,yx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:Km,alphatest_fragment:Jm,alphatest_pars_fragment:$m,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:lg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:fg,color_pars_vertex:dg,color_vertex:pg,common:mg,cube_uv_reflection_fragment:gg,defaultnormal_vertex:xg,displacementmap_pars_vertex:_g,displacementmap_vertex:yg,emissivemap_fragment:vg,emissivemap_pars_fragment:Mg,colorspace_fragment:bg,colorspace_pars_fragment:Sg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ag,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Bg,envmap_vertex:Rg,fog_vertex:Cg,fog_pars_vertex:Ig,fog_fragment:Pg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Dg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Og,lights_toon_fragment:zg,lights_toon_pars_fragment:kg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:$g,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:e1,map_particle_pars_fragment:t1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:c1,normal_fragment_begin:l1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:f1,normal_vertex:d1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:_1,opaque_fragment:y1,packing:v1,premultiplied_alpha_fragment:M1,project_vertex:b1,dithering_fragment:S1,dithering_pars_fragment:T1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:R1,shadowmap_vertex:C1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:D1,skinnormal_vertex:N1,specularmap_fragment:U1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:z1,transmission_pars_fragment:k1,uv_pars_fragment:V1,uv_pars_vertex:H1,uv_vertex:G1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:K1,cube_frag:J1,depth_vert:$1,depth_frag:j1,distanceRGBA_vert:Q1,distanceRGBA_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:cx,meshmatcap_vert:lx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:_x,points_vert:yx,points_frag:vx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:Tx},we={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ci={basic:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:jt([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:jt([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:jt([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:jt([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:jt([we.lights,we.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ci.physical={uniforms:jt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var el={r:0,b:0,g:0},Ns=new qt,wx=new Ve;function Ax(s,e,t,n,i,r,o){let a=new De(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function g(y){let v=!1,M=x(y);M===null?d(a,c):M&&M.isColor&&(d(M,1),v=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let M=x(v);M&&(M.isCubeTexture||M.mapping===Xo)?(h===void 0&&(h=new it(new hn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ds(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ns.copy(v.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Ns)),h.material.toneMapped=nt.getTransfer(M.colorSpace)!==dt,(u!==M||f!==M.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new it(new wt(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ds(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=nt.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(el,Rh(s)),n.buffers.color.setClear(el.r,el.g,el.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:g,addToRenderList:m,dispose:_}}function Ex(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(S,R,U,L,O){let I=!1,N=u(L,U,R);r!==N&&(r=N,l(r.object)),I=p(S,L,U,O),I&&x(S,L,U,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(S,R,U,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,R,U){let L=U.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let I=O[R.id];I===void 0&&(I={},O[R.id]=I);let N=I[L];return N===void 0&&(N=f(c()),I[L]=N),N}function f(S){let R=[],U=[],L=[];for(let O=0;O<t;O++)R[O]=0,U[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:L,object:S,attributes:{},index:null}}function p(S,R,U,L){let O=r.attributes,I=R.attributes,N=0,k=U.getAttributes();for(let z in k)if(k[z].location>=0){let Y=O[z],se=I[z];if(se===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),Y===void 0||Y.attribute!==se||se&&Y.data!==se.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function x(S,R,U,L){let O={},I=R.attributes,N=0,k=U.getAttributes();for(let z in k)if(k[z].location>=0){let Y=I[z];Y===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));let se={};se.attribute=Y,Y&&Y.data&&(se.data=Y.data),O[z]=se,N++}r.attributes=O,r.attributesNum=N,r.index=L}function g(){let S=r.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function m(S){d(S,0)}function d(S,R){let U=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;U[S]=1,L[S]===0&&(s.enableVertexAttribArray(S),L[S]=1),O[S]!==R&&(s.vertexAttribDivisor(S,R),O[S]=R)}function _(){let S=r.newAttributes,R=r.enabledAttributes;for(let U=0,L=R.length;U<L;U++)R[U]!==S[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function y(S,R,U,L,O,I,N){N===!0?s.vertexAttribIPointer(S,R,U,O,I):s.vertexAttribPointer(S,R,U,L,O,I)}function v(S,R,U,L){g();let O=L.attributes,I=U.getAttributes(),N=R.defaultAttributeValues;for(let k in I){let z=I[k];if(z.location>=0){let W=O[k];if(W===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){let Y=W.normalized,se=W.itemSize,be=e.get(W);if(be===void 0)continue;let oe=be.buffer,pe=be.type,Ee=be.bytesPerElement,X=pe===s.INT||pe===s.UNSIGNED_INT||W.gpuType===_c;if(W.isInterleavedBufferAttribute){let Q=W.data,ye=Q.stride,xe=W.offset;if(Q.isInstancedInterleavedBuffer){for(let me=0;me<z.locationSize;me++)d(z.location+me,Q.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<z.locationSize;me++)m(z.location+me);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let me=0;me<z.locationSize;me++)y(z.location+me,se/z.locationSize,pe,Y,ye*Ee,(xe+se/z.locationSize*me)*Ee,X)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)d(z.location+Q,W.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Q=0;Q<z.locationSize;Q++)y(z.location+Q,se/z.locationSize,pe,Y,se*Ee,se/z.locationSize*Q*Ee,X)}}else if(N!==void 0){let Y=N[k];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(z.location,Y);break;case 3:s.vertexAttrib3fv(z.location,Y);break;case 4:s.vertexAttrib4fv(z.location,Y);break;default:s.vertexAttrib1fv(z.location,Y)}}}}_()}function M(){T();for(let S in n){let R=n[S];for(let U in R){let L=R[U];for(let O in L)h(L[O].object),delete L[O];delete R[U]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let U in R){let L=R[U];for(let O in L)h(L[O].object),delete L[O];delete R[U]}delete n[S.id]}function w(S){for(let R in n){let U=n[R];if(U[S.id]===void 0)continue;let L=U[S.id];for(let O in L)h(L[O].object),delete L[O];delete U[S.id]}}function T(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Rx(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Mn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==qn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==In&&!T)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:A}}function Ix(s){let e=this,t=null,n=0,i=!1,r=!1,o=new An,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,y=_*4,v=d.clippingState||null;c.value=v,v=h(x,f,y,p);for(let M=0;M!==y;++M)v[M]=t[M];d.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let d=p+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==g;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Px(s){let e=new WeakMap;function t(o,a){return a===mc?o.mapping=Is:a===gc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mc||a===gc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xa(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Cr=4,Dd=[.125,.215,.35,.446,.526,.582],Os=20,Dh=new Rs,Nd=new De,Nh=null,Uh=0,Fh=0,Oh=!1,Fs=(1+Math.sqrt(5))/2,Rr=1/Fs,Ud=[new F(-Fs,Rr,0),new F(Fs,Rr,0),new F(-Rr,0,Fs),new F(Rr,0,Fs),new F(0,Fs,-Rr),new F(0,Fs,Rr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Lx=new F,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Lx}=r;Nh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Uh,Fh),this._renderer.xr.enabled=Oh,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Tr,format:Mn,colorSpace:Xt,depthBuffer:!1},i=Fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dx(r)),this._blurMaterial=Nx(r,e,t)}return i}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,n,i,r){let c=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Nd),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new Ct({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new it(new hn,g),d=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,d=!0):(g.color.copy(Nd),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;tl(i,v*M,y>2?M:0,M,M),u.setRenderTarget(i),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Is||e.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ud[(i-r-1)%Ud.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new it(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Os-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Os;m>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Os}`);let d=[],_=0;for(let w=0;w<Os;++w){let T=w/g,b=Math.exp(-T*T/2);d.push(b),w===0?_+=b:w<m&&(_+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-n;let v=this._sizeLods[i],M=3*v*(i>y-Cr?i-y+Cr:0),A=4*(this._cubeSize-v);tl(t,M,A,3*v,2*v),c.setRenderTarget(t),c.render(u,Dh)}};function Dx(s){let e=[],t=[],n=[],i=s,r=s-Cr+1+Dd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Cr?c=Dd[o-s+Cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,d=1,_=new Float32Array(g*x*p),y=new Float32Array(m*x*p),v=new Float32Array(d*x*p);for(let A=0;A<p;A++){let w=A%3*2/3-1,T=A>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];_.set(b,g*x*A),y.set(f,m*x*A);let S=[A,A,A,A,A,A];v.set(S,d*x*A)}let M=new Qe;M.setAttribute("position",new lt(_,g)),M.setAttribute("uv",new lt(y,m)),M.setAttribute("faceIndex",new lt(v,d)),e.push(M),i>Cr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fd(s,e,t){let n=new ei(s,e,t);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Nx(s,e,t){let n=new Float32Array(Os),i=new F(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Od(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Bd(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function Ux(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mc||c===gc,h=c===Is||c===Ps;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new il(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new il(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ox(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],A=_[y+1],w=_[y+2];f.push(M,A,A,w,w,M)}}else if(x!==void 0){let _=x.array;g=x.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,A=y+1,w=y+2;f.push(M,A,A,w,w,M)}}else return;let m=new(Eh(f)?fo:uo)(f,1);m.version=g;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,x){x!==0&&(s.drawElementsInstanced(n,p,r,f*o,x),t.update(p,n,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function u(f,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,x);let d=0;for(let _=0;_<x;_++)d+=p[_]*g[_];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kx(s,e,t){let n=new WeakMap,i=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*M*4*u),w=new ho(A,v,M,u);w.type=In,w.needsUpdate=!0;let T=y*4;for(let S=0;S<u;S++){let R=m[S],U=d[S],L=_[S],O=v*M*4*S;for(let I=0;I<R.count;I++){let N=I*T;p===!0&&(i.fromBufferAttribute(R,I),A[O+N+0]=i.x,A[O+N+1]=i.y,A[O+N+2]=i.z,A[O+N+3]=0),x===!0&&(i.fromBufferAttribute(U,I),A[O+N+4]=i.x,A[O+N+5]=i.y,A[O+N+6]=i.z,A[O+N+7]=0),g===!0&&(i.fromBufferAttribute(L,I),A[O+N+8]=i.x,A[O+N+9]=i.y,A[O+N+10]=i.z,A[O+N+11]=L.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new ce(v,M)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var i0=new Ut,zd=new To(1,1),s0=new ho,r0=new Ga,o0=new mo,kd=[],Vd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Wd=new Float32Array(4);function Pr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=kd[i];if(r===void 0&&(r=new Float32Array(i),kd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ft(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rl(s,e){let t=Vd[e];t===void 0&&(t=new Int32Array(e),Vd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Hx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function Wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function Xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function qx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Wd.set(n),s.uniformMatrix2fv(this.addr,!1,Wd),Ot(t,n)}}function Yx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Gd.set(n),s.uniformMatrix3fv(this.addr,!1,Gd),Ot(t,n)}}function Zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Hd.set(n),s.uniformMatrix4fv(this.addr,!1,Hd),Ot(t,n)}}function Kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function Qx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function t_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function i_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zd.compareFunction=Th,r=zd):r=i0,t.setTexture2D(e||r,i)}function s_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||r0,i)}function r_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||o0,i)}function o_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||s0,i)}function a_(s){switch(s){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Kx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(s,e){s.uniform1fv(this.addr,e)}function l_(s,e){let t=Pr(e,this.size,2);s.uniform2fv(this.addr,t)}function h_(s,e){let t=Pr(e,this.size,3);s.uniform3fv(this.addr,t)}function u_(s,e){let t=Pr(e,this.size,4);s.uniform4fv(this.addr,t)}function f_(s,e){let t=Pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function d_(s,e){let t=Pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function p_(s,e){let t=Pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function m_(s,e){s.uniform1iv(this.addr,e)}function g_(s,e){s.uniform2iv(this.addr,e)}function x_(s,e){s.uniform3iv(this.addr,e)}function __(s,e){s.uniform4iv(this.addr,e)}function y_(s,e){s.uniform1uiv(this.addr,e)}function v_(s,e){s.uniform2uiv(this.addr,e)}function M_(s,e){s.uniform3uiv(this.addr,e)}function b_(s,e){s.uniform4uiv(this.addr,e)}function S_(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||i0,r[o])}function T_(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||r0,r[o])}function w_(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||o0,r[o])}function A_(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||s0,r[o])}function E_(s){switch(s){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return y_;case 36294:return v_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return A_}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a_(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E_(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Xd(s,e){s.seq.push(e),s.map[e.id]=e}function R_(s,e,t){let n=s.name,i=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Xd(t,l===void 0?new zh(a,s,e):new kh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Vh(a),Xd(t,u)),t=u}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);R_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var C_=37297,I_=0;function P_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yd=new Ze;function L_(s){nt._getMatrix(Yd,nt.workingColorSpace,s);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case co:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+P_(s.getShaderSource(e),a)}else return r}function D_(s,e){let t=L_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(s,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case id:t="ACESFilmic";break;case rd:t="AgX";break;case od:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new F;function U_(){nt.getLuminanceCoefficients(nl);let s=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function O_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function $o(s){return s!==""}function Kd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(s){return s.replace(z_,V_)}var k_=new Map;function V_(s,e){let t=je[e];if(t===void 0){let n=k_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hh(t)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(s){return s.replace(H_,G_)}function G_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function W_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function X_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Y_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Qf:e="ENVMAP_BLENDING_ADD";break}return e}function Z_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=W_(t),l=X_(t),h=q_(t),u=Y_(t),f=Z_(t),p=F_(t),x=O_(r),g=i.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter($o).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter($o).join(`
`),d.length>0&&(d+=`
`)):(m=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),d=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?je.tonemapping_pars_fragment:"",t.toneMapping!==Ii?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,D_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Hh(o),o=Kd(o,t),o=Jd(o,t),a=Hh(a),a=Kd(a,t),a=Jd(a,t),o=$d(o),a=$d(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+o,v=_+d+a,M=qd(i,i.VERTEX_SHADER,y),A=qd(i,i.FRAGMENT_SHADER,v);i.attachShader(g,M),i.attachShader(g,A),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(M)||"",O=i.getShaderInfoLog(A)||"",I=U.trim(),N=L.trim(),k=O.trim(),z=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,A);else{let Y=Zd(i,M,"vertex"),se=Zd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+Y+`
`+se)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||k==="")&&(W=!1);W&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:d}})}i.deleteShader(M),i.deleteShader(A),T=new Ir(i,g),b=B_(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,C_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var J_=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wh(e),t.set(e,n)),n}},Wh=class{constructor(e){this.id=J_++,this.code=e,this.usedTimes=0}};function $_(s,e,t,n,i,r,o){let a=new dr,c=new Gh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,U,L){let O=U.fog,I=L.geometry,N=b.isMeshStandardMaterial?U.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),z=k&&k.mapping===Xo?k.image.height:null,W=x[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=Y!==void 0?Y.length:0,be=0;I.morphAttributes.position!==void 0&&(be=1),I.morphAttributes.normal!==void 0&&(be=2),I.morphAttributes.color!==void 0&&(be=3);let oe,pe,Ee,X;if(W){let st=ci[W];oe=st.vertexShader,pe=st.fragmentShader}else oe=b.vertexShader,pe=b.fragmentShader,c.update(b),Ee=c.getVertexShaderID(b),X=c.getFragmentShaderID(b);let Q=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),xe=L.isInstancedMesh===!0,me=L.isBatchedMesh===!0,Se=!!b.map,fe=!!b.matcap,D=!!k,ne=!!b.aoMap,K=!!b.lightMap,Z=!!b.bumpMap,j=!!b.normalMap,he=!!b.displacementMap,ie=!!b.emissiveMap,ae=!!b.metalnessMap,ze=!!b.roughnessMap,Be=b.anisotropy>0,P=b.clearcoat>0,E=b.dispersion>0,V=b.iridescence>0,ee=b.sheen>0,ue=b.transmission>0,te=Be&&!!b.anisotropyMap,Ne=P&&!!b.clearcoatMap,Me=P&&!!b.clearcoatNormalMap,Ue=P&&!!b.clearcoatRoughnessMap,Ie=V&&!!b.iridescenceMap,_e=V&&!!b.iridescenceThicknessMap,Ae=ee&&!!b.sheenColorMap,He=ee&&!!b.sheenRoughnessMap,q=!!b.specularMap,re=!!b.specularColorMap,Ce=!!b.specularIntensityMap,B=ue&&!!b.transmissionMap,ge=ue&&!!b.thicknessMap,Te=!!b.gradientMap,Le=!!b.alphaMap,de=b.alphaTest>0,le=!!b.alphaHash,Fe=!!b.extensions,Ye=Ii;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ye=s.toneMapping);let ut={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:pe,defines:b.defines,customVertexShaderID:Ee,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:me,batchingColor:me&&L._colorsTexture!==null,instancing:xe,instancingColor:xe&&L.instanceColor!==null,instancingMorph:xe&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xt,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:fe,envMap:D,envMapMode:D&&k.mapping,envMapCubeUVHeight:z,aoMap:ne,lightMap:K,bumpMap:Z,normalMap:j,displacementMap:f&&he,emissiveMap:ie,normalMapObjectSpace:j&&b.normalMapType===pd,normalMapTangentSpace:j&&b.normalMapType===Sh,metalnessMap:ae,roughnessMap:ze,anisotropy:Be,anisotropyMap:te,clearcoat:P,clearcoatMap:Ne,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ue,dispersion:E,iridescence:V,iridescenceMap:Ie,iridescenceThicknessMap:_e,sheen:ee,sheenColorMap:Ae,sheenRoughnessMap:He,specularMap:q,specularColorMap:re,specularIntensityMap:Ce,transmission:ue,transmissionMap:B,thicknessMap:ge,gradientMap:Te,opaque:b.transparent===!1&&b.blending===gs&&b.alphaToCoverage===!1,alphaMap:Le,alphaTest:de,alphaHash:le,combine:b.combine,mapUv:Se&&g(b.map.channel),aoMapUv:ne&&g(b.aoMap.channel),lightMapUv:K&&g(b.lightMap.channel),bumpMapUv:Z&&g(b.bumpMap.channel),normalMapUv:j&&g(b.normalMap.channel),displacementMapUv:he&&g(b.displacementMap.channel),emissiveMapUv:ie&&g(b.emissiveMap.channel),metalnessMapUv:ae&&g(b.metalnessMap.channel),roughnessMapUv:ze&&g(b.roughnessMap.channel),anisotropyMapUv:te&&g(b.anisotropyMap.channel),clearcoatMapUv:Ne&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&g(b.sheenRoughnessMap.channel),specularMapUv:q&&g(b.specularMap.channel),specularColorMapUv:re&&g(b.specularColorMap.channel),specularIntensityMapUv:Ce&&g(b.specularIntensityMap.channel),transmissionMapUv:B&&g(b.transmissionMap.channel),thicknessMapUv:ge&&g(b.thicknessMap.channel),alphaMapUv:Le&&g(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(j||Be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Se||Le),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yt,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Fe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&b.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(S,b),y(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=x[b.type],R;if(S){let U=ci[S];R=wd.clone(U.uniforms)}else R=b.uniforms;return R}function M(b,S){let R;for(let U=0,L=h.length;U<L;U++){let O=h[U];if(O.cacheKey===S){R=O,++R.usedTimes;break}}return R===void 0&&(R=new K_(s,S,b,r),h.push(R)),R}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:M,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:T}}function j_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Q_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function e0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,p,x,g,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),e++,d}function a(u,f,p,x,g,m){let d=o(u,f,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(u,f,p,x,g,m){let d=o(u,f,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||Q_),n.length>1&&n.sort(f||Qd),i.length>1&&i.sort(f||Qd)}function h(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function ey(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new e0,s.set(n,[o])):i>=r.length?(o=new e0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ty(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new De};break;case"SpotLight":t={position:new F,direction:new F,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function ny(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var iy=0;function sy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ry(s){let e=new ty,t=ny(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new Ve,o=new Ve;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,_=0,y=0,v=0,M=0,A=0,w=0;l.sort(sy);for(let b=0,S=l.length;b<S;b++){let R=l[b],U=R.color,L=R.intensity,O=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*L,u+=U.g*L,f+=U.b*L;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],L);w++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,z=t.get(R);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=N,p++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(U).multiplyScalar(L),N.distance=O,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[g]=N;let k=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,k.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[g]=k.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=I,v++}g++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(U).multiplyScalar(L),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=N,m++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let k=R.shadow,z=t.get(R);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=I,n.pointShadowMatrix[x]=R.shadow.matrix,y++}n.point[x]=N,x++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(L),N.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[d]=N,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==p||T.pointLength!==x||T.spotLength!==g||T.rectAreaLength!==m||T.hemiLength!==d||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,T.directionalLength=p,T.pointLength=x,T.spotLength=g,T.rectAreaLength=m,T.hemiLength=d,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=w,n.version=iy++)}function c(l,h){let u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let y=l[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function t0(s){let e=new ry(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function oy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new t0(s),e.set(i,[a])):r>=o.length?(a=new t0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`;function ly(s,e,t){let n=new Yi,i=new ce,r=new ce,o=new ct,a=new ja({depthPacking:dd}),c=new Qa,l={},h=t.maxTextureSize,u={[yn]:rn,[rn]:yn,[Yt]:Yt},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ay,fragmentShader:cy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new it(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let d=this.type;this.render=function(A,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Ci),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=d!==ai&&this.type===ai,O=d===ai&&this.type!==ai;for(let I=0,N=A.length;I<N;I++){let k=A[I],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let W=z.getFrameExtents();if(i.multiply(W),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/W.x),i.x=r.x*W.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/W.y),i.y=r.y*W.y,z.mapSize.y=r.y)),z.map===null||L===!0||O===!0){let se=this.type!==ai?{minFilter:Wt,magFilter:Wt}:{};z.map!==null&&z.map.dispose(),z.map=new ei(i.x,i.y,se),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let Y=z.getViewportCount();for(let se=0;se<Y;se++){let be=z.getViewport(se);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),U.viewport(o),z.updateMatrices(k,se),n=z.getFrustum(),v(w,T,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===ai&&_(z,T),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(b,S,R)};function _(A,w){let T=e.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ei(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(w,null,T,f,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(w,null,T,p,g,null)}function y(A,w,T,b){let S=null,R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=T.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=S.uuid,L=w.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let I=O[L];I===void 0&&(I=S.clone(),O[L]=I,w.addEventListener("dispose",M)),S=I}if(S.visible=w.visible,S.wireframe=w.wireframe,b===ai?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=s.properties.get(S);U.light=T}return S}function v(A,w,T,b,S){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ai)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let L=e.update(A),O=A.material;if(Array.isArray(O)){let I=L.groups;for(let N=0,k=I.length;N<k;N++){let z=I[N],W=O[z.materialIndex];if(W&&W.visible){let Y=y(A,W,b,S);A.onBeforeShadow(s,A,w,T,L,Y,z),s.renderBufferDirect(T,null,L,Y,A,z),A.onAfterShadow(s,A,w,T,L,Y,z)}}}else if(O.visible){let I=y(A,O,b,S);A.onBeforeShadow(s,A,w,T,L,I,null),s.renderBufferDirect(T,null,L,I,A,null),A.onAfterShadow(s,A,w,T,L,I,null)}}let U=A.children;for(let L=0,O=U.length;L<O;L++)v(U[L],w,T,b,S)}function M(A){A.target.removeEventListener("dispose",M);for(let T in l){let b=l[T],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var hy={[cc]:lc,[hc]:dc,[uc]:pc,[xs]:fc,[lc]:cc,[dc]:hc,[pc]:uc,[fc]:xs};function uy(s,e){function t(){let B=!1,ge=new ct,Te=null,Le=new ct(0,0,0,0);return{setMask:function(de){Te!==de&&!B&&(s.colorMask(de,de,de,de),Te=de)},setLocked:function(de){B=de},setClear:function(de,le,Fe,Ye,ut){ut===!0&&(de*=Ye,le*=Ye,Fe*=Ye),ge.set(de,le,Fe,Ye),Le.equals(ge)===!1&&(s.clearColor(de,le,Fe,Ye),Le.copy(ge))},reset:function(){B=!1,Te=null,Le.set(-1,0,0,0)}}}function n(){let B=!1,ge=!1,Te=null,Le=null,de=null;return{setReversed:function(le){if(ge!==le){let Fe=e.get("EXT_clip_control");le?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ge=le;let Ye=de;de=null,this.setClear(Ye)}},getReversed:function(){return ge},setTest:function(le){le?Q(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(le){Te!==le&&!B&&(s.depthMask(le),Te=le)},setFunc:function(le){if(ge&&(le=hy[le]),Le!==le){switch(le){case cc:s.depthFunc(s.NEVER);break;case lc:s.depthFunc(s.ALWAYS);break;case hc:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case uc:s.depthFunc(s.EQUAL);break;case fc:s.depthFunc(s.GEQUAL);break;case dc:s.depthFunc(s.GREATER);break;case pc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=le}},setLocked:function(le){B=le},setClear:function(le){de!==le&&(ge&&(le=1-le),s.clearDepth(le),de=le)},reset:function(){B=!1,Te=null,Le=null,de=null,ge=!1}}}function i(){let B=!1,ge=null,Te=null,Le=null,de=null,le=null,Fe=null,Ye=null,ut=null;return{setTest:function(st){B||(st?Q(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(st){ge!==st&&!B&&(s.stencilMask(st),ge=st)},setFunc:function(st,an,en){(Te!==st||Le!==an||de!==en)&&(s.stencilFunc(st,an,en),Te=st,Le=an,de=en)},setOp:function(st,an,en){(le!==st||Fe!==an||Ye!==en)&&(s.stencilOp(st,an,en),le=st,Fe=an,Ye=en)},setLocked:function(st){B=st},setClear:function(st){ut!==st&&(s.clearStencil(st),ut=st)},reset:function(){B=!1,ge=null,Te=null,Le=null,de=null,le=null,Fe=null,Ye=null,ut=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,_=null,y=null,v=null,M=null,A=null,w=new De(0,0,0),T=0,b=!1,S=null,R=null,U=null,L=null,O=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=k>=2);let W=null,Y={},se=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),oe=new ct().fromArray(se),pe=new ct().fromArray(be);function Ee(B,ge,Te,Le){let de=new Uint8Array(4),le=s.createTexture();s.bindTexture(B,le),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Te;Fe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ge+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return le}let X={};X[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(xs),Z(!1),j(lh),Q(s.CULL_FACE),ne(Ci);function Q(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ye(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function xe(B,ge){return u[B]!==ge?(s.bindFramebuffer(B,ge),u[B]=ge,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function me(B,ge){let Te=p,Le=!1;if(B){Te=f.get(ge),Te===void 0&&(Te=[],f.set(ge,Te));let de=B.textures;if(Te.length!==de.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Fe=de.length;le<Fe;le++)Te[le]=s.COLOR_ATTACHMENT0+le;Te.length=de.length,Le=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,Le=!0);Le&&s.drawBuffers(Te)}function Se(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let fe={[Wi]:s.FUNC_ADD,[Uf]:s.FUNC_SUBTRACT,[Ff]:s.FUNC_REVERSE_SUBTRACT};fe[Of]=s.MIN,fe[Bf]=s.MAX;let D={[zf]:s.ZERO,[kf]:s.ONE,[Vf]:s.SRC_COLOR,[Ba]:s.SRC_ALPHA,[Yf]:s.SRC_ALPHA_SATURATE,[Xf]:s.DST_COLOR,[Gf]:s.DST_ALPHA,[Hf]:s.ONE_MINUS_SRC_COLOR,[za]:s.ONE_MINUS_SRC_ALPHA,[qf]:s.ONE_MINUS_DST_COLOR,[Wf]:s.ONE_MINUS_DST_ALPHA,[Zf]:s.CONSTANT_COLOR,[Kf]:s.ONE_MINUS_CONSTANT_COLOR,[Jf]:s.CONSTANT_ALPHA,[$f]:s.ONE_MINUS_CONSTANT_ALPHA};function ne(B,ge,Te,Le,de,le,Fe,Ye,ut,st){if(B===Ci){g===!0&&(ye(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),B!==Nf){if(B!==m||st!==b){if((d!==Wi||v!==Wi)&&(s.blendEquation(s.FUNC_ADD),d=Wi,v=Wi),st)switch(B){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wo:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,M=null,A=null,w.set(0,0,0),T=0,m=B,b=st}return}de=de||ge,le=le||Te,Fe=Fe||Le,(ge!==d||de!==v)&&(s.blendEquationSeparate(fe[ge],fe[de]),d=ge,v=de),(Te!==_||Le!==y||le!==M||Fe!==A)&&(s.blendFuncSeparate(D[Te],D[Le],D[le],D[Fe]),_=Te,y=Le,M=le,A=Fe),(Ye.equals(w)===!1||ut!==T)&&(s.blendColor(Ye.r,Ye.g,Ye.b,ut),w.copy(Ye),T=ut),m=B,b=!1}function K(B,ge){B.side===Yt?ye(s.CULL_FACE):Q(s.CULL_FACE);let Te=B.side===rn;ge&&(Te=!Te),Z(Te),B.blending===gs&&B.transparent===!1?ne(Ci):ne(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Le=B.stencilWrite;a.setTest(Le),Le&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(B){S!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),S=B)}function j(B){B!==Pf?(Q(s.CULL_FACE),B!==R&&(B===lh?s.cullFace(s.BACK):B===Lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),R=B}function he(B){B!==U&&(N&&s.lineWidth(B),U=B)}function ie(B,ge,Te){B?(Q(s.POLYGON_OFFSET_FILL),(L!==ge||O!==Te)&&(s.polygonOffset(ge,Te),L=ge,O=Te)):ye(s.POLYGON_OFFSET_FILL)}function ae(B){B?Q(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function ze(B){B===void 0&&(B=s.TEXTURE0+I-1),W!==B&&(s.activeTexture(B),W=B)}function Be(B,ge,Te){Te===void 0&&(W===null?Te=s.TEXTURE0+I-1:Te=W);let Le=Y[Te];Le===void 0&&(Le={type:void 0,texture:void 0},Y[Te]=Le),(Le.type!==B||Le.texture!==ge)&&(W!==Te&&(s.activeTexture(Te),W=Te),s.bindTexture(B,ge||X[B]),Le.type=B,Le.texture=ge)}function P(){let B=Y[W];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(B){oe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function He(B){pe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),pe.copy(B))}function q(B,ge){let Te=l.get(ge);Te===void 0&&(Te=new WeakMap,l.set(ge,Te));let Le=Te.get(B);Le===void 0&&(Le=s.getUniformBlockIndex(ge,B.name),Te.set(B,Le))}function re(B,ge){let Le=l.get(ge).get(B);c.get(ge)!==Le&&(s.uniformBlockBinding(ge,Le,B.__bindingPointIndex),c.set(ge,Le))}function Ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},W=null,Y={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,_=null,y=null,v=null,M=null,A=null,w=new De(0,0,0),T=0,b=!1,S=null,R=null,U=null,L=null,O=null,oe.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ye,bindFramebuffer:xe,drawBuffers:me,useProgram:Se,setBlending:ne,setMaterial:K,setFlipSided:Z,setCullFace:j,setLineWidth:he,setPolygonOffset:ie,setScissorTest:ae,activeTexture:ze,bindTexture:Be,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Ie,texImage3D:_e,updateUBOMapping:q,uniformBlockBinding:re,texStorage2D:Me,texStorage3D:Ue,texSubImage2D:ee,texSubImage3D:ue,compressedTexSubImage2D:te,compressedTexSubImage3D:Ne,scissor:Ae,viewport:He,reset:Ce}}function fy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return p?new OffscreenCanvas(P,E):hr("canvas")}function g(P,E,V){let ee=1,ue=Be(P);if((ue.width>V||ue.height>V)&&(ee=V/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let te=Math.floor(ee*ue.width),Ne=Math.floor(ee*ue.height);u===void 0&&(u=x(te,Ne));let Me=E?x(te,Ne):u;return Me.width=te,Me.height=Ne,Me.getContext("2d").drawImage(P,0,0,te,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+te+"x"+Ne+")."),Me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,E,V,ee,ue=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=E;if(E===s.RED&&(V===s.FLOAT&&(te=s.R32F),V===s.HALF_FLOAT&&(te=s.R16F),V===s.UNSIGNED_BYTE&&(te=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(te=s.R8UI),V===s.UNSIGNED_SHORT&&(te=s.R16UI),V===s.UNSIGNED_INT&&(te=s.R32UI),V===s.BYTE&&(te=s.R8I),V===s.SHORT&&(te=s.R16I),V===s.INT&&(te=s.R32I)),E===s.RG&&(V===s.FLOAT&&(te=s.RG32F),V===s.HALF_FLOAT&&(te=s.RG16F),V===s.UNSIGNED_BYTE&&(te=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(te=s.RG8UI),V===s.UNSIGNED_SHORT&&(te=s.RG16UI),V===s.UNSIGNED_INT&&(te=s.RG32UI),V===s.BYTE&&(te=s.RG8I),V===s.SHORT&&(te=s.RG16I),V===s.INT&&(te=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(te=s.RGB8UI),V===s.UNSIGNED_SHORT&&(te=s.RGB16UI),V===s.UNSIGNED_INT&&(te=s.RGB32UI),V===s.BYTE&&(te=s.RGB8I),V===s.SHORT&&(te=s.RGB16I),V===s.INT&&(te=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),V===s.UNSIGNED_INT&&(te=s.RGBA32UI),V===s.BYTE&&(te=s.RGBA8I),V===s.SHORT&&(te=s.RGBA16I),V===s.INT&&(te=s.RGBA32I)),E===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),E===s.RGBA){let Ne=ue?co:nt.getTransfer(ee);V===s.FLOAT&&(te=s.RGBA32F),V===s.HALF_FLOAT&&(te=s.RGBA16F),V===s.UNSIGNED_BYTE&&(te=Ne===dt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(P,E){let V;return P?E===null||E===ji||E===wr?V=s.DEPTH24_STENCIL8:E===In?V=s.DEPTH32F_STENCIL8:E===Sr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===wr?V=s.DEPTH_COMPONENT24:E===In?V=s.DEPTH_COMPONENT32F:E===Sr&&(V=s.DEPTH_COMPONENT16),V}function M(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wt&&P.minFilter!==Nt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){let E=P.target;E.removeEventListener("dispose",A),T(E),E.isVideoTexture&&h.delete(E)}function w(P){let E=P.target;E.removeEventListener("dispose",w),S(E)}function T(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,ee=f.get(V);if(ee){let ue=ee[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(P),Object.keys(ee).length===0&&f.delete(V)}n.remove(P)}function b(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let V=P.source,ee=f.get(V);delete ee[E.__cacheKey],o.memory.textures--}function S(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ue=0;ue<E.__webglFramebuffer[ee].length;ue++)s.deleteFramebuffer(E.__webglFramebuffer[ee][ue]);else s.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)s.deleteFramebuffer(E.__webglFramebuffer[ee]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let ee=0,ue=V.length;ee<ue;ee++){let te=n.get(V[ee]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(V[ee])}n.remove(P)}let R=0;function U(){R=0}function L(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function I(P,E){let V=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function N(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){X(V,P,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function k(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){X(V,P,E);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function z(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){Q(V,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}let W={[Hn]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[cr]:s.MIRRORED_REPEAT},Y={[Wt]:s.NEAREST,[xc]:s.NEAREST_MIPMAP_NEAREST,[Ls]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[br]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},se={[md]:s.NEVER,[Md]:s.ALWAYS,[gd]:s.LESS,[Th]:s.LEQUAL,[xd]:s.EQUAL,[vd]:s.GEQUAL,[_d]:s.GREATER,[yd]:s.NOTEQUAL};function be(P,E){if(E.type===In&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Nt||E.magFilter===br||E.magFilter===Ls||E.magFilter===Xn||E.minFilter===Nt||E.minFilter===br||E.minFilter===Ls||E.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,W[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,W[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,W[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Y[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Y[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==Ls&&E.minFilter!==Xn||E.type===In&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function oe(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));let ee=E.source,ue=f.get(ee);ue===void 0&&(ue={},f.set(ee,ue));let te=O(E);if(te!==P.__cacheKey){ue[te]===void 0&&(ue[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ue[te].usedTimes++;let Ne=ue[P.__cacheKey];Ne!==void 0&&(ue[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&b(E)),P.__cacheKey=te,P.__webglTexture=ue[te].texture}return V}function pe(P,E,V){return Math.floor(Math.floor(P/V)/E)}function Ee(P,E,V,ee){let te=P.updateRanges;if(te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,V,ee,E.data);else{te.sort((_e,Ae)=>_e.start-Ae.start);let Ne=0;for(let _e=1;_e<te.length;_e++){let Ae=te[Ne],He=te[_e],q=Ae.start+Ae.count,re=pe(He.start,E.width,4),Ce=pe(Ae.start,E.width,4);He.start<=q+1&&re===Ce&&pe(He.start+He.count-1,E.width,4)===re?Ae.count=Math.max(Ae.count,He.start+He.count-Ae.start):(++Ne,te[Ne]=He)}te.length=Ne+1;let Me=s.getParameter(s.UNPACK_ROW_LENGTH),Ue=s.getParameter(s.UNPACK_SKIP_PIXELS),Ie=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let _e=0,Ae=te.length;_e<Ae;_e++){let He=te[_e],q=Math.floor(He.start/4),re=Math.ceil(He.count/4),Ce=q%E.width,B=Math.floor(q/E.width),ge=re,Te=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Ce,B,ge,Te,V,ee,E.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function X(P,E,V){let ee=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=s.TEXTURE_3D);let ue=oe(P,E),te=E.source;t.bindTexture(ee,P.__webglTexture,s.TEXTURE0+V);let Ne=n.get(te);if(te.version!==Ne.__version||ue===!0){t.activeTexture(s.TEXTURE0+V);let Me=nt.getPrimaries(nt.workingColorSpace),Ue=E.colorSpace===Pi?null:nt.getPrimaries(E.colorSpace),Ie=E.colorSpace===Pi||Me===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let _e=g(E.image,!1,i.maxTextureSize);_e=ze(E,_e);let Ae=r.convert(E.format,E.colorSpace),He=r.convert(E.type),q=y(E.internalFormat,Ae,He,E.colorSpace,E.isVideoTexture);be(ee,E);let re,Ce=E.mipmaps,B=E.isVideoTexture!==!0,ge=Ne.__version===void 0||ue===!0,Te=te.dataReady,Le=M(E,_e);if(E.isDepthTexture)q=v(E.format===Ar,E.type),ge&&(B?t.texStorage2D(s.TEXTURE_2D,1,q,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,q,_e.width,_e.height,0,Ae,He,null));else if(E.isDataTexture)if(Ce.length>0){B&&ge&&t.texStorage2D(s.TEXTURE_2D,Le,q,Ce[0].width,Ce[0].height);for(let de=0,le=Ce.length;de<le;de++)re=Ce[de],B?Te&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,re.width,re.height,Ae,He,re.data):t.texImage2D(s.TEXTURE_2D,de,q,re.width,re.height,0,Ae,He,re.data);E.generateMipmaps=!1}else B?(ge&&t.texStorage2D(s.TEXTURE_2D,Le,q,_e.width,_e.height),Te&&Ee(E,_e,Ae,He)):t.texImage2D(s.TEXTURE_2D,0,q,_e.width,_e.height,0,Ae,He,_e.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,q,Ce[0].width,Ce[0].height,_e.depth);for(let de=0,le=Ce.length;de<le;de++)if(re=Ce[de],E.format!==Mn)if(Ae!==null)if(B){if(Te)if(E.layerUpdates.size>0){let Fe=Lh(re.width,re.height,E.format,E.type);for(let Ye of E.layerUpdates){let ut=re.data.subarray(Ye*Fe/re.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Ye,re.width,re.height,1,Ae,ut)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,re.width,re.height,_e.depth,Ae,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,q,re.width,re.height,_e.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,re.width,re.height,_e.depth,Ae,He,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,q,re.width,re.height,_e.depth,0,Ae,He,re.data)}else{B&&ge&&t.texStorage2D(s.TEXTURE_2D,Le,q,Ce[0].width,Ce[0].height);for(let de=0,le=Ce.length;de<le;de++)re=Ce[de],E.format!==Mn?Ae!==null?B?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,re.width,re.height,Ae,re.data):t.compressedTexImage2D(s.TEXTURE_2D,de,q,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Te&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,re.width,re.height,Ae,He,re.data):t.texImage2D(s.TEXTURE_2D,de,q,re.width,re.height,0,Ae,He,re.data)}else if(E.isDataArrayTexture)if(B){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,q,_e.width,_e.height,_e.depth),Te)if(E.layerUpdates.size>0){let de=Lh(_e.width,_e.height,E.format,E.type);for(let le of E.layerUpdates){let Fe=_e.data.subarray(le*de/_e.data.BYTES_PER_ELEMENT,(le+1)*de/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,_e.width,_e.height,1,Ae,He,Fe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,He,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,q,_e.width,_e.height,_e.depth,0,Ae,He,_e.data);else if(E.isData3DTexture)B?(ge&&t.texStorage3D(s.TEXTURE_3D,Le,q,_e.width,_e.height,_e.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,He,_e.data)):t.texImage3D(s.TEXTURE_3D,0,q,_e.width,_e.height,_e.depth,0,Ae,He,_e.data);else if(E.isFramebufferTexture){if(ge)if(B)t.texStorage2D(s.TEXTURE_2D,Le,q,_e.width,_e.height);else{let de=_e.width,le=_e.height;for(let Fe=0;Fe<Le;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,q,de,le,0,Ae,He,null),de>>=1,le>>=1}}else if(Ce.length>0){if(B&&ge){let de=Be(Ce[0]);t.texStorage2D(s.TEXTURE_2D,Le,q,de.width,de.height)}for(let de=0,le=Ce.length;de<le;de++)re=Ce[de],B?Te&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Ae,He,re):t.texImage2D(s.TEXTURE_2D,de,q,Ae,He,re);E.generateMipmaps=!1}else if(B){if(ge){let de=Be(_e);t.texStorage2D(s.TEXTURE_2D,Le,q,de.width,de.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,He,_e)}else t.texImage2D(s.TEXTURE_2D,0,q,Ae,He,_e);m(E)&&d(ee),Ne.__version=te.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,V){if(E.image.length!==6)return;let ee=oe(P,E),ue=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);let te=n.get(ue);if(ue.version!==te.__version||ee===!0){t.activeTexture(s.TEXTURE0+V);let Ne=nt.getPrimaries(nt.workingColorSpace),Me=E.colorSpace===Pi?null:nt.getPrimaries(E.colorSpace),Ue=E.colorSpace===Pi||Ne===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,_e=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let le=0;le<6;le++)!Ie&&!_e?Ae[le]=g(E.image[le],!0,i.maxCubemapSize):Ae[le]=_e?E.image[le].image:E.image[le],Ae[le]=ze(E,Ae[le]);let He=Ae[0],q=r.convert(E.format,E.colorSpace),re=r.convert(E.type),Ce=y(E.internalFormat,q,re,E.colorSpace),B=E.isVideoTexture!==!0,ge=te.__version===void 0||ee===!0,Te=ue.dataReady,Le=M(E,He);be(s.TEXTURE_CUBE_MAP,E);let de;if(Ie){B&&ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Ce,He.width,He.height);for(let le=0;le<6;le++){de=Ae[le].mipmaps;for(let Fe=0;Fe<de.length;Fe++){let Ye=de[Fe];E.format!==Mn?q!==null?B?Te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,Ye.width,Ye.height,q,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,Ce,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,Ye.width,Ye.height,q,re,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,Ce,Ye.width,Ye.height,0,q,re,Ye.data)}}}else{if(de=E.mipmaps,B&&ge){de.length>0&&Le++;let le=Be(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Ce,le.width,le.height)}for(let le=0;le<6;le++)if(_e){B?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ae[le].width,Ae[le].height,q,re,Ae[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ce,Ae[le].width,Ae[le].height,0,q,re,Ae[le].data);for(let Fe=0;Fe<de.length;Fe++){let ut=de[Fe].image[le].image;B?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,ut.width,ut.height,q,re,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,Ce,ut.width,ut.height,0,q,re,ut.data)}}else{B?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,q,re,Ae[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ce,q,re,Ae[le]);for(let Fe=0;Fe<de.length;Fe++){let Ye=de[Fe];B?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,q,re,Ye.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,Ce,q,re,Ye.image[le])}}}m(E)&&d(s.TEXTURE_CUBE_MAP),te.__version=ue.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ye(P,E,V,ee,ue,te){let Ne=r.convert(V.format,V.colorSpace),Me=r.convert(V.type),Ue=y(V.internalFormat,Ne,Me,V.colorSpace),Ie=n.get(E),_e=n.get(V);if(_e.__renderTarget=E,!Ie.__hasExternalTextures){let Ae=Math.max(1,E.width>>te),He=Math.max(1,E.height>>te);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,te,Ue,Ae,He,E.depth,0,Ne,Me,null):t.texImage2D(ue,te,Ue,Ae,He,0,Ne,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ie(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,ue,_e.__webglTexture,0,he(E)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,ue,_e.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(P,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let ee=E.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,te=v(E.stencilBuffer,ue),Ne=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=he(E);ie(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,te,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,te,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,te,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,P)}else{let ee=E.textures;for(let ue=0;ue<ee.length;ue++){let te=ee[ue],Ne=r.convert(te.format,te.colorSpace),Me=r.convert(te.type),Ue=y(te.internalFormat,Ne,Me,te.colorSpace),Ie=he(E);V&&ie(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Ue,E.width,E.height):ie(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie,Ue,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(E.depthTexture);ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);let ue=ee.__webglTexture,te=he(E);if(E.depthTexture.format===lr)ie(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(E.depthTexture.format===Ar)ie(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Se(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=ee}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let ee=P.texture.mipmaps;ee&&ee.length>0?me(E.__webglFramebuffer[0],P):me(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=s.createRenderbuffer(),xe(E.__webglDepthbuffer[ee],P,!1);else{let ue=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,te)}}else{let ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),xe(E.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,te)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(P,E,V){let ee=n.get(P);E!==void 0&&ye(ee.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Se(P)}function D(P){let E=P.texture,V=n.get(P),ee=n.get(E);P.addEventListener("dispose",w);let ue=P.textures,te=P.isWebGLCubeRenderTarget===!0,Ne=ue.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=E.version,o.memory.textures++),te){V.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Me]=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)V.__webglFramebuffer[Me][Ue]=s.createFramebuffer()}else V.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Me=0;Me<E.mipmaps.length;Me++)V.__webglFramebuffer[Me]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let Me=0,Ue=ue.length;Me<Ue;Me++){let Ie=n.get(ue[Me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ie(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Me=0;Me<ue.length;Me++){let Ue=ue[Me];V.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Me]);let Ie=r.convert(Ue.format,Ue.colorSpace),_e=r.convert(Ue.type),Ae=y(Ue.internalFormat,Ie,_e,Ue.colorSpace,P.isXRRenderTarget===!0),He=he(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Ae,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,V.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),be(s.TEXTURE_CUBE_MAP,E);for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)ye(V.__webglFramebuffer[Me][Ue],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ue);else ye(V.__webglFramebuffer[Me],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(E)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Me=0,Ue=ue.length;Me<Ue;Me++){let Ie=ue[Me],_e=n.get(Ie),Ae=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ae=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),be(Ae,Ie),ye(V.__webglFramebuffer,P,Ie,s.COLOR_ATTACHMENT0+Me,Ae,0),m(Ie)&&d(Ae)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,ee.__webglTexture),be(Me,E),E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)ye(V.__webglFramebuffer[Ue],P,E,s.COLOR_ATTACHMENT0,Me,Ue);else ye(V.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,Me,0);m(E)&&d(Me),t.unbindTexture()}P.depthBuffer&&Se(P)}function ne(P){let E=P.textures;for(let V=0,ee=E.length;V<ee;V++){let ue=E[V];if(m(ue)){let te=_(P),Ne=n.get(ue).__webglTexture;t.bindTexture(te,Ne),d(te),t.unbindTexture()}}}let K=[],Z=[];function j(P){if(P.samples>0){if(ie(P)===!1){let E=P.textures,V=P.width,ee=P.height,ue=s.COLOR_BUFFER_BIT,te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(P),Me=E.length>1;if(Me)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ue=P.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);let _e=n.get(E[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,V,ee,0,0,V,ee,ue,s.NEAREST),c===!0&&(K.length=0,Z.length=0,K.push(s.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(K.push(te),Z.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);let _e=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function he(P){return Math.min(i.maxSamples,P.samples)}function ie(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ae(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ze(P,E){let V=P.colorSpace,ee=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Xt&&V!==Pi&&(nt.getTransfer(V)===dt?(ee!==Mn||ue!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ie}function dy(s,e){function t(n,i=Pi){let r,o=nt.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===yc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return s.BYTE;if(n===gh)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===_c)return s.INT;if(n===ji)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Tr)return s.HALF_FLOAT;if(n===yh)return s.ALPHA;if(n===vh)return s.RGB;if(n===Mn)return s.RGBA;if(n===lr)return s.DEPTH_COMPONENT;if(n===Ar)return s.DEPTH_STENCIL;if(n===Mc)return s.RED;if(n===bc)return s.RED_INTEGER;if(n===Mh)return s.RG;if(n===Sc)return s.RG_INTEGER;if(n===Tc)return s.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Ko)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Ac||n===Ec||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Jc||n===$c||n===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Qn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new Xh,d={},_=t.getContextAttributes(),y=null,v=null,M=[],A=[],w=new ce,T=null,b=new Dt;b.viewport=new ct;let S=new Dt;S.viewport=new ct;let R=[b,S],U=new rc,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=M[X];return Q===void 0&&(Q=new pr,M[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=M[X];return Q===void 0&&(Q=new pr,M[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=M[X];return Q===void 0&&(Q=new pr,M[X]=Q),Q.getHandSpace()};function I(X){let Q=A.indexOf(X.inputSource);if(Q===-1)return;let ye=M[Q];ye!==void 0&&(ye.update(X.inputSource,X.frame,l||o),ye.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",k);for(let X=0;X<M.length;X++){let Q=A[X];Q!==null&&(A[X]=null,M[X].disconnect(Q))}L=null,O=null,m.reset();for(let X in d)delete d[X];e.setRenderTarget(y),p=null,f=null,u=null,i=null,v=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",N),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,xe=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Ar:lr,xe=_.stencil?wr:ji);let Se={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Se),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ei(f.textureWidth,f.textureHeight,{format:Mn,type:qn,depthTexture:new To(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ei(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ee.setContext(i),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(X){for(let Q=0;Q<X.removed.length;Q++){let ye=X.removed[Q],xe=A.indexOf(ye);xe>=0&&(A[xe]=null,M[xe].disconnect(ye))}for(let Q=0;Q<X.added.length;Q++){let ye=X.added[Q],xe=A.indexOf(ye);if(xe===-1){for(let Se=0;Se<M.length;Se++)if(Se>=A.length){A.push(ye),xe=Se;break}else if(A[Se]===null){A[Se]=ye,xe=Se;break}if(xe===-1)break}let me=M[xe];me&&me.connect(ye)}}let z=new F,W=new F;function Y(X,Q,ye){z.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(ye.matrixWorld);let xe=z.distanceTo(W),me=Q.projectionMatrix.elements,Se=ye.projectionMatrix.elements,fe=me[14]/(me[10]-1),D=me[14]/(me[10]+1),ne=(me[9]+1)/me[5],K=(me[9]-1)/me[5],Z=(me[8]-1)/me[0],j=(Se[8]+1)/Se[0],he=fe*Z,ie=fe*j,ae=xe/(-Z+j),ze=ae*-Z;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ze),X.translateZ(ae),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),me[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Be=fe+ae,P=D+ae,E=he-ze,V=ie+(xe-ze),ee=ne*D/P*Be,ue=K*D/P*Be;X.projectionMatrix.makePerspective(E,V,ee,ue,Be,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Q=X.near,ye=X.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),U.near=S.near=b.near=Q,U.far=S.far=b.far=ye,(L!==U.near||O!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,O=U.far),U.layers.mask=X.layers.mask|6,b.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let xe=X.parent,me=U.cameras;se(U,xe);for(let Se=0;Se<me.length;Se++)se(me[Se],xe);me.length===2?Y(U,b,S):U.projectionMatrix.copy(b.projectionMatrix),be(X,U,xe)};function be(X,Q,ye){ye===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ye.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(X){return d[X]};let oe=null;function pe(X,Q){if(h=Q.getViewerPose(l||o),x=Q,h!==null){let ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let xe=!1;ye.length!==U.cameras.length&&(U.cameras.length=0,xe=!0);for(let D=0;D<ye.length;D++){let ne=ye[D],K=null;if(p!==null)K=p.getViewport(ne);else{let j=u.getViewSubImage(f,ne);K=j.viewport,D===0&&(e.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(v))}let Z=R[D];Z===void 0&&(Z=new Dt,Z.layers.enable(D),Z.viewport=new ct,R[D]=Z),Z.matrix.fromArray(ne.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ne.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(K.x,K.y,K.width,K.height),D===0&&(U.matrix.copy(Z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),xe===!0&&U.cameras.push(Z)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let D=u.getDepthInformation(ye[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(me&&me.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ye.length;D++){let ne=ye[D].camera;if(ne){let K=d[ne];K||(K=new wo,d[ne]=K);let Z=u.getCameraImage(ne);K.sourceTexture=Z}}}}for(let ye=0;ye<M.length;ye++){let xe=A[ye],me=M[ye];xe!==null&&me!==void 0&&me.update(xe,Q,l||o)}oe&&oe(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let Ee=new n0;Ee.setAnimationLoop(pe),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}},Us=new qt,gy=new Ve;function xy(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Rh(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(Us)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _y(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(x(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(_,M);let A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let y=u();_.__bindingPointIndex=y;let v=s.createBuffer(),M=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],v=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,w=v.length;A<w;A++){let T=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,S=T.length;b<S;b++){let R=T[b];if(p(R,A,b,M)===!0){let U=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],O=0;for(let I=0;I<L.length;I++){let N=L[I],k=g(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,U+O,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,O),O+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,y,v,M){let A=_.value,w=y+"_"+v;if(M[w]===void 0)return typeof A=="number"||typeof A=="boolean"?M[w]=A:M[w]=A.clone(),!0;{let T=M[w];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return M[w]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function x(_){let y=_.uniforms,v=0,M=16;for(let w=0,T=y.length;w<T;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,R=b.length;S<R;S++){let U=b[S],L=Array.isArray(U.value)?U.value:[U.value];for(let O=0,I=L.length;O<I;O++){let N=L[O],k=g(N),z=v%M,W=z%k.boundary,Y=z+W;v+=W,Y!==0&&M-Y<k.storage&&(v+=M-Y),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=k.storage}}}let A=v%M;return A>0&&(v+=M-A),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}var sl=class{constructor(e={}){let{canvas:t=bd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=vt;let A=0,w=0,T=null,b=-1,S=null,R=new ct,U=new ct,L=null,O=new De(0),I=0,N=t.width,k=t.height,z=1,W=null,Y=null,se=new ct(0,0,N,k),be=new ct(0,0,N,k),oe=!1,pe=new Yi,Ee=!1,X=!1,Q=new Ve,ye=new F,xe=new ct,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function fe(){return T===null?z:1}let D=n;function ne(C,H){return t.getContext(C,H)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let H="webgl2";if(D=ne(H,C),D===null)throw ne(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let K,Z,j,he,ie,ae,ze,Be,P,E,V,ee,ue,te,Ne,Me,Ue,Ie,_e,Ae,He,q,re,Ce;function B(){K=new Fx(D),K.init(),q=new dy(D,K),Z=new Cx(D,K,e,q),j=new uy(D,K),Z.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),he=new zx(D),ie=new j_,ae=new fy(D,K,j,ie,Z,q,he),ze=new Px(v),Be=new Ux(v),P=new Xm(D),re=new Ex(D,P),E=new Ox(D,P,he,re),V=new Vx(D,E,P,he),_e=new kx(D,Z,ae),Me=new Ix(ie),ee=new $_(v,ze,Be,K,Z,re,Me),ue=new xy(v,ie),te=new ey,Ne=new oy(K),Ie=new Ax(v,ze,Be,j,V,p,c),Ue=new ly(v,V,Z),Ce=new _y(D,he,Z,j),Ae=new Rx(D,K,he),He=new Bx(D,K,he),he.programs=ee.programs,v.capabilities=Z,v.extensions=K,v.properties=ie,v.renderLists=te,v.shadowMap=Ue,v.state=j,v.info=he}B();let ge=new qh(v,D);this.xr=ge,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(N,k,!1))},this.getSize=function(C){return C.set(N,k)},this.setSize=function(C,H,J=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,k=H,t.width=Math.floor(C*z),t.height=Math.floor(H*z),J===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(N*z,k*z).floor()},this.setDrawingBufferSize=function(C,H,J){N=C,k=H,z=J,t.width=Math.floor(C*J),t.height=Math.floor(H*J),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,H,J,$){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,H,J,$),j.viewport(R.copy(se).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,H,J,$){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,H,J,$),j.scissor(U.copy(be).multiplyScalar(z).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){j.setScissorTest(oe=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,J=!0){let $=0;if(C){let G=!1;if(T!==null){let ve=T.texture.format;G=ve===Tc||ve===Sc||ve===bc}if(G){let ve=T.texture.type,Re=ve===qn||ve===ji||ve===Sr||ve===wr||ve===yc||ve===vc,Oe=Ie.getClearColor(),Pe=Ie.getClearAlpha(),We=Oe.r,qe=Oe.g,ke=Oe.b;Re?(x[0]=We,x[1]=qe,x[2]=ke,x[3]=Pe,D.clearBufferuiv(D.COLOR,0,x)):(g[0]=We,g[1]=qe,g[2]=ke,g[3]=Pe,D.clearBufferiv(D.COLOR,0,g))}else $|=D.COLOR_BUFFER_BIT}H&&($|=D.DEPTH_BUFFER_BIT),J&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ie.dispose(),te.dispose(),Ne.dispose(),ie.dispose(),ze.dispose(),Be.dispose(),V.dispose(),re.dispose(),Ce.dispose(),ee.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",en),ge.removeEventListener("sessionend",Oi),Fn.stop()};function Te(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=he.autoReset,H=Ue.enabled,J=Ue.autoUpdate,$=Ue.needsUpdate,G=Ue.type;B(),he.autoReset=C,Ue.enabled=H,Ue.autoUpdate=J,Ue.needsUpdate=$,Ue.type=G}function de(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){let H=C.target;H.removeEventListener("dispose",le),Fe(H)}function Fe(C){Ye(C),ie.remove(C)}function Ye(C){let H=ie.get(C).programs;H!==void 0&&(H.forEach(function(J){ee.releaseProgram(J)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,J,$,G,ve){H===null&&(H=me);let Re=G.isMesh&&G.matrixWorld.determinant()<0,Oe=up(C,H,J,$,G);j.setMaterial($,Re);let Pe=J.index,We=1;if($.wireframe===!0){if(Pe=E.getWireframeAttribute(J),Pe===void 0)return;We=2}let qe=J.drawRange,ke=J.attributes.position,tt=qe.start*We,mt=(qe.start+qe.count)*We;ve!==null&&(tt=Math.max(tt,ve.start*We),mt=Math.min(mt,(ve.start+ve.count)*We)),Pe!==null?(tt=Math.max(tt,0),mt=Math.min(mt,Pe.count)):ke!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,ke.count));let It=mt-tt;if(It<0||It===1/0)return;re.setup(G,$,Oe,J,Pe);let St,yt=Ae;if(Pe!==null&&(St=P.get(Pe),yt=He,yt.setIndex(St)),G.isMesh)$.wireframe===!0?(j.setLineWidth($.wireframeLinewidth*fe()),yt.setMode(D.LINES)):yt.setMode(D.TRIANGLES);else if(G.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),j.setLineWidth(Ge*fe()),G.isLineSegments?yt.setMode(D.LINES):G.isLineLoop?yt.setMode(D.LINE_LOOP):yt.setMode(D.LINE_STRIP)}else G.isPoints?yt.setMode(D.POINTS):G.isSprite&&yt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ge=G._multiDrawStarts,At=G._multiDrawCounts,at=G._multiDrawCount,mn=Pe?P.get(Pe).bytesPerElement:1,Hs=ie.get($).currentProgram.getUniforms();for(let gn=0;gn<at;gn++)Hs.setValue(D,"_gl_DrawID",gn),yt.render(Ge[gn]/mn,At[gn])}else if(G.isInstancedMesh)yt.renderInstances(tt,It,G.count);else if(J.isInstancedBufferGeometry){let Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,At=Math.min(J.instanceCount,Ge);yt.renderInstances(tt,It,At)}else yt.render(tt,It)};function ut(C,H,J){C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,oa(C,H,J),C.side=yn,C.needsUpdate=!0,oa(C,H,J),C.side=Yt):oa(C,H,J)}this.compile=function(C,H,J=null){J===null&&(J=C),d=Ne.get(J),d.init(H),y.push(d),J.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),C!==J&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let $=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ve=G.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){let Oe=ve[Re];ut(Oe,J,G),$.add(Oe)}else ut(ve,J,G),$.add(ve)}),d=y.pop(),$},this.compileAsync=function(C,H,J=null){let $=this.compile(C,H,J);return new Promise(G=>{function ve(){if($.forEach(function(Re){ie.get(Re).currentProgram.isReady()&&$.delete(Re)}),$.size===0){G(C);return}setTimeout(ve,10)}K.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let st=null;function an(C){st&&st(C)}function en(){Fn.stop()}function Oi(){Fn.start()}let Fn=new n0;Fn.setAnimationLoop(an),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(C){st=C,ge.setAnimationLoop(C),C===null?Fn.stop():Fn.start()},ge.addEventListener("sessionstart",en),ge.addEventListener("sessionend",Oi),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(H),H=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,H,T),d=Ne.get(C,y.length),d.init(H),y.push(d),Q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),pe.setFromProjectionMatrix(Q,Vn,H.reversedDepth),X=this.localClippingEnabled,Ee=Me.init(this.clippingPlanes,X),m=te.get(C,_.length),m.init(),_.push(m),ge.enabled===!0&&ge.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&Gr(ve,H,-1/0,v.sortObjects)}Gr(C,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,Y),Se=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Se&&Ie.addToRenderList(m,C),this.info.render.frame++,Ee===!0&&Me.beginShadows();let J=d.state.shadowsArray;Ue.render(J,C,H),Ee===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,G=m.transmissive;if(d.setupLights(),H.isArrayCamera){let ve=H.cameras;if(G.length>0)for(let Re=0,Oe=ve.length;Re<Oe;Re++){let Pe=ve[Re];Fu($,G,C,Pe)}Se&&Ie.render(C);for(let Re=0,Oe=ve.length;Re<Oe;Re++){let Pe=ve[Re];Uu(m,C,Pe,Pe.viewport)}}else G.length>0&&Fu($,G,C,H),Se&&Ie.render(C),Uu(m,C,H);T!==null&&w===0&&(ae.updateMultisampleRenderTarget(T),ae.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,H),re.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],Ee===!0&&Me.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Gr(C,H,J,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||pe.intersectsSprite(C)){$&&xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let Re=V.update(C),Oe=C.material;Oe.visible&&m.push(C,Re,Oe,J,xe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||pe.intersectsObject(C))){let Re=V.update(C),Oe=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xe.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),xe.copy(Re.boundingSphere.center)),xe.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Oe)){let Pe=Re.groups;for(let We=0,qe=Pe.length;We<qe;We++){let ke=Pe[We],tt=Oe[ke.materialIndex];tt&&tt.visible&&m.push(C,Re,tt,J,xe.z,ke)}}else Oe.visible&&m.push(C,Re,Oe,J,xe.z,null)}}let ve=C.children;for(let Re=0,Oe=ve.length;Re<Oe;Re++)Gr(ve[Re],H,J,$)}function Uu(C,H,J,$){let G=C.opaque,ve=C.transmissive,Re=C.transparent;d.setupLightsView(J),Ee===!0&&Me.setGlobalState(v.clippingPlanes,J),$&&j.viewport(R.copy($)),G.length>0&&ra(G,H,J),ve.length>0&&ra(ve,H,J),Re.length>0&&ra(Re,H,J),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Fu(C,H,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Tr:qn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ve=d.state.transmissionRenderTarget[$.id],Re=$.viewport||R;ve.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);let Oe=v.getRenderTarget(),Pe=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(O),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),Se&&Ie.render(J);let qe=v.toneMapping;v.toneMapping=Ii;let ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),Ee===!0&&Me.setGlobalState(v.clippingPlanes,$),ra(C,J,$),ae.updateMultisampleRenderTarget(ve),ae.updateRenderTargetMipmap(ve),K.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let mt=0,It=H.length;mt<It;mt++){let St=H[mt],yt=St.object,Ge=St.geometry,At=St.material,at=St.group;if(At.side===Yt&&yt.layers.test($.layers)){let mn=At.side;At.side=rn,At.needsUpdate=!0,Ou(yt,J,$,Ge,At,at),At.side=mn,At.needsUpdate=!0,tt=!0}}tt===!0&&(ae.updateMultisampleRenderTarget(ve),ae.updateRenderTargetMipmap(ve))}v.setRenderTarget(Oe,Pe,We),v.setClearColor(O,I),ke!==void 0&&($.viewport=ke),v.toneMapping=qe}function ra(C,H,J){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ve=C.length;G<ve;G++){let Re=C[G],Oe=Re.object,Pe=Re.geometry,We=Re.group,qe=Re.material;qe.allowOverride===!0&&$!==null&&(qe=$),Oe.layers.test(J.layers)&&Ou(Oe,H,J,Pe,qe,We)}}function Ou(C,H,J,$,G,ve){C.onBeforeRender(v,H,J,$,G,ve),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(v,H,J,$,C,ve),G.transparent===!0&&G.side===Yt&&G.forceSinglePass===!1?(G.side=rn,G.needsUpdate=!0,v.renderBufferDirect(J,H,$,G,C,ve),G.side=yn,G.needsUpdate=!0,v.renderBufferDirect(J,H,$,G,C,ve),G.side=Yt):v.renderBufferDirect(J,H,$,G,C,ve),C.onAfterRender(v,H,J,$,G,ve)}function oa(C,H,J){H.isScene!==!0&&(H=me);let $=ie.get(C),G=d.state.lights,ve=d.state.shadowsArray,Re=G.state.version,Oe=ee.getParameters(C,G.state,ve,H,J),Pe=ee.getProgramCacheKey(Oe),We=$.programs;$.environment=C.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(C.isMeshStandardMaterial?Be:ze).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",le),We=new Map,$.programs=We);let qe=We.get(Pe);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===Re)return zu(C,Oe),qe}else Oe.uniforms=ee.getUniforms(C),C.onBeforeCompile(Oe,v),qe=ee.acquireProgram(Oe,Pe),We.set(Pe,qe),$.uniforms=Oe.uniforms;let ke=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=Me.uniform),zu(C,Oe),$.needsLights=dp(C),$.lightsStateVersion=Re,$.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.directionalShadowMap.value=G.state.directionalShadowMap,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotShadowMap.value=G.state.spotShadowMap,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMap.value=G.state.pointShadowMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function Bu(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Ir.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function zu(C,H){let J=ie.get(C);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function up(C,H,J,$,G){H.isScene!==!0&&(H=me),ae.resetTextureUnits();let ve=H.fog,Re=$.isMeshStandardMaterial?H.environment:null,Oe=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Xt,Pe=($.isMeshStandardMaterial?Be:ze).get($.envMap||Re),We=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qe=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!J.morphAttributes.position,tt=!!J.morphAttributes.normal,mt=!!J.morphAttributes.color,It=Ii;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(It=v.toneMapping);let St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=St!==void 0?St.length:0,Ge=ie.get($),At=d.state.lights;if(Ee===!0&&(X===!0||C!==S)){let tn=C===S&&$.id===b;Me.setState($,C,tn)}let at=!1;$.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==At.state.version||Ge.outputColorSpace!==Oe||G.isBatchedMesh&&Ge.batching===!1||!G.isBatchedMesh&&Ge.batching===!0||G.isBatchedMesh&&Ge.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ge.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ge.instancing===!1||!G.isInstancedMesh&&Ge.instancing===!0||G.isSkinnedMesh&&Ge.skinning===!1||!G.isSkinnedMesh&&Ge.skinning===!0||G.isInstancedMesh&&Ge.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ge.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ge.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ge.instancingMorph===!1&&G.morphTexture!==null||Ge.envMap!==Pe||$.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Me.numPlanes||Ge.numIntersection!==Me.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==qe||Ge.morphTargets!==ke||Ge.morphNormals!==tt||Ge.morphColors!==mt||Ge.toneMapping!==It||Ge.morphTargetsCount!==yt)&&(at=!0):(at=!0,Ge.__version=$.version);let mn=Ge.currentProgram;at===!0&&(mn=oa($,H,G));let Hs=!1,gn=!1,Wr=!1,Et=mn.getUniforms(),Sn=Ge.uniforms;if(j.useProgram(mn.program)&&(Hs=!0,gn=!0,Wr=!0),$.id!==b&&(b=$.id,gn=!0),Hs||S!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",C.projectionMatrix),Et.setValue(D,"viewMatrix",C.matrixWorldInverse);let cn=Et.map.cameraPosition;cn!==void 0&&cn.setValue(D,ye.setFromMatrixPosition(C.matrixWorld)),Z.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Et.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,gn=!0,Wr=!0)}if(G.isSkinnedMesh){Et.setOptional(D,G,"bindMatrix"),Et.setOptional(D,G,"bindMatrixInverse");let tn=G.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Et.setValue(D,"boneTexture",tn.boneTexture,ae))}G.isBatchedMesh&&(Et.setOptional(D,G,"batchingTexture"),Et.setValue(D,"batchingTexture",G._matricesTexture,ae),Et.setOptional(D,G,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",G._indirectTexture,ae),Et.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",G._colorsTexture,ae));let Tn=J.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&_e.update(G,J,mn),(gn||Ge.receiveShadow!==G.receiveShadow)&&(Ge.receiveShadow=G.receiveShadow,Et.setValue(D,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Sn.envMap.value=Pe,Sn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),gn&&(Et.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&fp(Sn,Wr),ve&&$.fog===!0&&ue.refreshFogUniforms(Sn,ve),ue.refreshMaterialUniforms(Sn,$,z,k,d.state.transmissionRenderTarget[C.id]),Ir.upload(D,Bu(Ge),Sn,ae)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ir.upload(D,Bu(Ge),Sn,ae),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Et.setValue(D,"center",G.center),Et.setValue(D,"modelViewMatrix",G.modelViewMatrix),Et.setValue(D,"normalMatrix",G.normalMatrix),Et.setValue(D,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let tn=$.uniformsGroups;for(let cn=0,yl=tn.length;cn<yl;cn++){let cs=tn[cn];Ce.update(cs,mn),Ce.bind(cs,mn)}}return mn}function fp(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function dp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,H,J){let $=ie.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ie.get(C.texture).__webglTexture=H,ie.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let J=ie.get(C);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0};let pp=D.createFramebuffer();this.setRenderTarget=function(C,H=0,J=0){T=C,A=H,w=J;let $=!0,G=null,ve=!1,Re=!1;if(C){let Pe=ie.get(C);if(Pe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)ae.setupRenderTarget(C);else if(Pe.__hasExternalTextures)ae.rebindTextures(C,ie.get(C.texture).__webglTexture,ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ke=C.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&ie.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Re=!0);let qe=ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?G=qe[H][J]:G=qe[H],ve=!0):C.samples>0&&ae.useMultisampledRTT(C)===!1?G=ie.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[J]:G=qe,R.copy(C.viewport),U.copy(C.scissor),L=C.scissorTest}else R.copy(se).multiplyScalar(z).floor(),U.copy(be).multiplyScalar(z).floor(),L=oe;if(J!==0&&(G=pp),j.bindFramebuffer(D.FRAMEBUFFER,G)&&$&&j.drawBuffers(C,G),j.viewport(R),j.scissor(U),j.setScissorTest(L),ve){let Pe=ie.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,J)}else if(Re){let Pe=H;for(let We=0;We<C.textures.length;We++){let qe=ie.get(C.textures[We]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+We,qe.__webglTexture,J,Pe)}}else if(C!==null&&J!==0){let Pe=ie.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pe.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(C,H,J,$,G,ve,Re,Oe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){j.bindFramebuffer(D.FRAMEBUFFER,Pe);try{let We=C.textures[Oe],qe=We.format,ke=We.type;if(!Z.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&J>=0&&J<=C.height-G&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(H,J,$,G,q.convert(qe),q.convert(ke),ve))}finally{let We=T!==null?ie.get(T).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,H,J,$,G,ve,Re,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe)if(H>=0&&H<=C.width-$&&J>=0&&J<=C.height-G){j.bindFramebuffer(D.FRAMEBUFFER,Pe);let We=C.textures[Oe],qe=We.format,ke=We.type;if(!Z.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(H,J,$,G,q.convert(qe),q.convert(ke),0);let mt=T!==null?ie.get(T).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,mt);let It=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Sd(D,It,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.deleteBuffer(tt),D.deleteSync(It),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,J=0){let $=Math.pow(2,-J),G=Math.floor(C.image.width*$),ve=Math.floor(C.image.height*$),Re=H!==null?H.x:0,Oe=H!==null?H.y:0;ae.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Re,Oe,G,ve),j.unbindTexture()};let mp=D.createFramebuffer(),gp=D.createFramebuffer();this.copyTextureToTexture=function(C,H,J=null,$=null,G=0,ve=null){ve===null&&(G!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=G,G=0):ve=0);let Re,Oe,Pe,We,qe,ke,tt,mt,It,St=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(J!==null)Re=J.max.x-J.min.x,Oe=J.max.y-J.min.y,Pe=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,qe=J.min.y,ke=J.isBox3?J.min.z:0;else{let Tn=Math.pow(2,-G);Re=Math.floor(St.width*Tn),Oe=Math.floor(St.height*Tn),C.isDataArrayTexture?Pe=St.depth:C.isData3DTexture?Pe=Math.floor(St.depth*Tn):Pe=1,We=0,qe=0,ke=0}$!==null?(tt=$.x,mt=$.y,It=$.z):(tt=0,mt=0,It=0);let yt=q.convert(H.format),Ge=q.convert(H.type),At;H.isData3DTexture?(ae.setTexture3D(H,0),At=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ae.setTexture2DArray(H,0),At=D.TEXTURE_2D_ARRAY):(ae.setTexture2D(H,0),At=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let at=D.getParameter(D.UNPACK_ROW_LENGTH),mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Hs=D.getParameter(D.UNPACK_SKIP_PIXELS),gn=D.getParameter(D.UNPACK_SKIP_ROWS),Wr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,We),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);let Et=C.isDataArrayTexture||C.isData3DTexture,Sn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Tn=ie.get(C),tn=ie.get(H),cn=ie.get(Tn.__renderTarget),yl=ie.get(tn.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let cs=0;cs<Pe;cs++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(C).__webglTexture,G,ke+cs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(H).__webglTexture,ve,It+cs)),D.blitFramebuffer(We,qe,Re,Oe,tt,mt,Re,Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ie.has(C)){let Tn=ie.get(C),tn=ie.get(H);j.bindFramebuffer(D.READ_FRAMEBUFFER,mp),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,gp);for(let cn=0;cn<Pe;cn++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,G,ke+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,G),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ve,It+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ve),G!==0?D.blitFramebuffer(We,qe,Re,Oe,tt,mt,Re,Oe,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(At,ve,tt,mt,It+cn,We,qe,Re,Oe):D.copyTexSubImage2D(At,ve,tt,mt,We,qe,Re,Oe);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(At,ve,tt,mt,It,Re,Oe,Pe,yt,Ge,St.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(At,ve,tt,mt,It,Re,Oe,Pe,yt,St.data):D.texSubImage3D(At,ve,tt,mt,It,Re,Oe,Pe,yt,Ge,St):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,tt,mt,Re,Oe,yt,Ge,St.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,tt,mt,St.width,St.height,yt,St.data):D.texSubImage2D(D.TEXTURE_2D,ve,tt,mt,Re,Oe,yt,Ge,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,at),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Hs),D.pixelStorei(D.UNPACK_SKIP_ROWS,gn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wr),ve===0&&H.generateMipmaps&&D.generateMipmap(At),j.unbindTexture()},this.initRenderTarget=function(C){ie.get(C).__webglFramebuffer===void 0&&ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ae.setTextureCube(C,0):C.isData3DTexture?ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ae.setTexture2DArray(C,0):ae.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,j.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Zh={table:{at:[.169528,.094639,.125269],palm:[.009223,-.694036,.700557,.165678],digits:[[.280618,.251262,.063531,.924167],[.220454,-.028543,.132232,.965971],[-.074998,.001766,-.008577,.997145],[.31146,.142158,.126852,.930963],[.246161,.037383,.099132,.963421],[-.006125,.002811,-.006017,.999959],[.387487,.109713,.103682,.909432],[.238651,.091401,.085903,.962971],[.170537,.020362,.063899,.983066],[.565928,.156468,.007382,.809437],[.201909,.12967,.031606,.970268],[.093316,.013845,17e-6,.99554],[.336834,.434717,.0046,.83519],[-.029249,-.125863,-.009129,.991574],[-.006409,-.016955,-.005065,.999823]]},R:{at:[.161793,57e-6,.10422],palm:[-.480489,-.449269,.582795,.477114],digits:[[.247624,.251016,.049048,.934488],[.208062,-.02157,.147888,.96663],[.036292,.005313,.056221,.997744],[.323234,.133958,.189582,.917406],[.422414,.046834,.159568,.891017],[.107348,.01077,.038077,.993434],[.439604,.133786,.07784,.884754],[.453465,.082218,.12079,.879215],[.174486,.020629,.065776,.982244],[.601351,.179957,-.015078,.778309],[.425768,.121119,.04334,.895642],[.17153,.021469,.030753,.984465],[.563097,.371455,-.118592,.728615],[-.119291,-.113108,.024811,.986084],[-.146626,-.005713,.110169,.983021]]},L:{at:[-.158224,.001689,.106386],palm:[.620461,.43186,-.431812,-.491999],digits:[[-.236575,-.108411,.006334,.965525],[-.288395,-.010587,.048841,.956206],[-.062993,-.003629,.021649,.997773],[-.362815,-.102129,.128247,.917326],[-.429924,-.036431,.068374,.899535],[-.104802,-239e-6,-.009626,.994446],[-.475734,-.171867,.004914,.862621],[-.438418,.013067,.015483,.898543],[-.171609,-.015509,.019706,.984846],[-.646243,-.262838,-.028574,.71587],[-.374834,-.030119,.039872,.925744],[-.177301,-.038527,.030198,.982938],[-.027759,.333994,-.555723,.760822],[-.224252,-.0598,.181954,.955525],[-.10157,.01393,.154636,.982638]]}};function a0(s){let e=s.length-1,t=(i,r)=>(s[i+1][r]-s[i][r])/(s[i+1][0]-s[i][0]),n=s.map((i,r)=>i.map((o,a)=>{if(!r||r===e)return 0;let c=t(r-1,a),l=t(r,a);return c*l<=0?0:2*c*l/(c+l)}));return i=>{let r=0;for(;r<e-1&&s[r+1][0]<i;)r++;let o=s[r],a=s[r+1],c=a[0]-o[0],l=Math.max(0,Math.min(1,(i-o[0])/c));return o.slice(1).map((h,u)=>{let f=u+1;return h+(a[f]-h)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*n[r][f]-l*n[r+1][f])})}}var c0=a0([[0,0,0,0,0,0,0,0,0],[7,.011,-.004,.012,.046,-.026,.012,.065,.008],[13,.023,-.048,.087,.216,-.052,.018,.136,.025],[18,.025,-.131,.204,.449,-.046,-.008,.258,.032],[23,.021,-.267,.396,.68,-.026,-.033,.447,.041],[27,.016,-.392,.563,.847,-.001,-.037,.644,.024],[30,.012,-.456,.625,.885,.014,-.026,.67,.007],[34,.014,-.438,.641,.782,.017,-.015,.466,-.014],[41,.019,-.431,.649,.395,-.002,.008,.078,-.004],[46,.021,-.434,.649,.321,-.019,.013,.021,.021],[50,.022,-.434,.646,.346,-.008,.007,.159,.104],[54,.032,-.438,.635,.47,.056,-.053,.368,.167],[59,.046,-.447,.6,.718,.147,-.133,.583,.198],[64,.055,-.457,.565,.984,.218,-.185,.767,.176],[68,.056,-.464,.547,1.152,.246,-.206,.866,.152],[71,.057,-.465,.545,1.17,.25,-.207,.877,.131],[74,.053,-.465,.55,1.115,.226,-.193,.841,.123],[78,.043,-.455,.58,.875,.16,-.145,.681,.097],[82,.029,-.437,.628,.524,.088,-.071,.456,.041],[87,.018,-.429,.676,.295,.023,-.023,.182,.013],[91,.015,-.428,.699,.226,.001,-.009,.041,.005],[96,.016,-.43,.699,.253,-.008,-.002,.013,.002]]),l0=a0([[0,0,0,0,0,0,0],[70,0,0,0,0,0,0],[72,.005,.009,.012,.012,.014,.048],[74,.008,.046,.052,.101,.121,.185],[77,-.005,.132,.168,.225,.208,.234],[80,-.053,.269,.379,.233,.129,.149],[83,-.117,.344,.558,.245,.051,.073],[86,-.147,.356,.682,.255,.009,.012],[90,-.155,.331,.756,.183,-.017,-.017],[96,-.155,.334,.778,.205,-.009,-.004]]);var h0={L:{palm:[.699968905862572,-.14556320329980643,.15002614087978655,-.6828960724619225],ball:[-.004103,-.078761,-.117096],open:[[.021485,.027034,-.104858,.993888],[-.072458,-.007341,.007896,.997313],[-.051591,-.001649,886e-6,.998667],[-.103936,-.002658,-.020549,.994368],[-.166802,-.018388,.008945,.985778],[-.064089,-.002522,.001707,.99794],[-.174558,-.03312,.017041,.983942],[-.175059,.034613,-.05424,.982453],[-.072654,-.006895,-.001437,.997332],[-.257559,-.071397,.088565,.959543],[-.177667,.028768,-.030581,.983195],[-.082084,-.012735,-.004187,.996535],[.046676,.348697,-.464435,.812731],[-.099159,-.123614,.095445,.98274],[0,0,0,1]],close:[[-.233647,-.106665,.012719,.966369],[-.324847,-.005739,.029319,.945295],[-.067043,-.003855,.021885,.997503],[-.220306,-.107651,.039893,.968651],[-.357735,-.02636,.045803,.932327],[-.118031,-.001371,-.00806,.992976],[-.298469,-.128061,.06977,.943212],[-.316449,-.002396,.060242,.946692],[-.150049,-.014359,.016165,.988442],[-.448169,-.19148,.088808,.868673],[-.198831,-.038981,.067055,.97696],[-.112,-.032807,.005942,.993149],[.062236,.30953,-.39399,.863186],[-.102335,-.068782,.117511,.985387],[.033717,.009027,-.008779,.999352]]},R:{palm:[-.09342035427246971,.6889170298602438,-.7130249046112835,.090892504854312],ball:[25e-5,-.08224,-.113344],open:[[.023943,.113506,-.107508,.987413],[.064156,-.017724,.036761,.997105],[.046437,.001173,.020312,.998714],[.151819,.035957,.015488,.987633],[.145127,.015194,.021549,.989062],[.060692,.002042,.016644,.998016],[.199177,-.017056,.0391,.979035],[.182824,.053679,-.012816,.981595],[.069825,.005559,.013817,.997448],[.252864,-.041647,.094796,.961945],[.21372,.072109,-.040548,.973386],[.079136,.010633,.011475,.996741],[.39767,.357197,-.257437,.804981],[-.095109,-.10233,.039427,.989408],[0,0,0,1]],close:[[.200076,.239842,.08336,.946307],[.279724,-.016632,.187705,.941406],[-.007983,.00391,.030512,.999495],[.22024,.141259,.084059,.961496],[.359221,.04174,.133544,.922705],[.04393,.006328,.013427,.998924],[.303297,.098187,.103414,.942166],[.303467,.095943,.116979,.940755],[.112579,.016418,.036399,.99284],[.487452,.092632,.100747,.862357],[.288463,.13912,.074623,.944386],[.111879,.015658,.007288,.993572],[.376933,.454398,-.220118,.776526],[-.075034,-.119653,-.008536,.989939],[.009173,-.018168,-.017849,.999634]]}};var{smoothstep:Lr,clamp:u0,lerp:p0}=xt,yy=[[18968,18971,18972,18974,18975,18978,18979,19047,19178,19184,20560,20563,20567,20576,20582,20959,20990,20992,20995,20997,21004,21006,21014,21018],[1992,1993,1995,2003,2004,2278,2282,2762,2766,2771,2777,2778,2779,2783,2784,2875,2885,2895,2898,3207,3212,3216]],Qi=()=>new F,f0=new F(0,1,0);function d0(s){let e=Math.min(1.86-Math.abs(s.x),1.98-Math.abs(s.z-3.33));return p0(-.002,.011,Lr(e,-.075,.006))}function m0(s,e,t,n,i){let r,o=e.rotation.y,a=0,c=0;e.traverse(T=>{T.isSkinnedMesh&&(r=T)});let l=["L_","R_"].map((T,b)=>({upper:t[T+"Thigh"],fore:t[T+"Calf"],hand:t[T+"Foot"],anchor:Qi(),locked:!1,drift:Qi(),side:b*2-1})),h=[t.Waist,t.Spine01,t.NeckTwist01,...l.flatMap(T=>[T.upper,T.fore,T.hand])],u=h.map(T=>T.quaternion.clone()),f=Qi(),p=Qi(),x=Qi(),g=Qi(),m=Qi(),d=Qi(),_=new pt,y=new pt,v=!1;function M(){v&&h.forEach((T,b)=>T.quaternion.copy(u[b])),v=!1}function A(){M(),o=e.rotation.y,a=c=0;for(let T of l)T.locked=!1,T.drift.setScalar(0)}function w(T){let b=n.weight,S=n.phase*2,R=e.rotation.y-o,U=Math.atan2(Math.sin(R),Math.cos(R));if(o=e.rotation.y,a=p0(a,u0(U/Math.max(T,.001)/9,-1,1)*b,1-Math.exp(-T*11)),h.forEach((L,O)=>u[O].copy(L.quaternion)),v=!0,b>0){let L=x.set(Math.cos(o),0,-Math.sin(o));for(let[O,I]of[[t.Waist,.096],[t.NeckTwist01,-.066]])O.parent.getWorldQuaternion(y).invert(),O.quaternion.premultiply(_.setFromAxisAngle(p.copy(L).applyQuaternion(y),b*I))}if(Math.abs(a)>1e-4)for(let[L,O]of[[t.Spine01,.093],[t.NeckTwist01,.102]])L.parent.getWorldQuaternion(y).invert(),L.quaternion.premultiply(_.setFromAxisAngle(p.copy(f0).applyQuaternion(y),a*O));f.copy(s.position),x.set(Math.cos(o),0,-Math.sin(o)),g.set(-x.z,0,x.x),e.position.y+=d0(f)-.011,s.updateMatrixWorld(!0);for(let L=0;L<2;L++){let O=l[L],I=(S-L*.49+2)%1,N=Lr(I,.17,.433)*(1-Lr(I,.445,.722)),k=1-Lr(N,.002,.38),z=1/0;for(let oe of yy[L])r.getVertexPosition(oe,p).applyMatrix4(r.matrixWorld),z=Math.min(z,p.y-d0(p));O.hand.getWorldPosition(m);let W=d.subVectors(m,f).dot(x);m.addScaledVector(x,(-.094*O.side-W)*b*.86);let Y=b<c-1e-4?4*b*(1-b)*Lr(Math.abs(d.dot(g)),.095,.285):0,se=N*(.073*Math.pow(b,.73))+.017*Y;m.y+=u0(se+.0013-z,-.066,.077);let be=(I<.136||I>.831)&&b>.26;!O.locked||!be?(O.anchor.copy(m),O.drift.multiplyScalar(Math.exp(-T*19))):(d.subVectors(O.anchor,m),d.y=0,d.clampLength(0,.041),O.drift.lerp(d,1-Math.exp(-T*58)),O.anchor.copy(m).add(d)),O.locked=be,m.addScaledVector(O.drift,k*Lr(b,.11,.53)),O.hand.getWorldQuaternion(y),_.setFromAxisAngle(f0,-a*.138*k),y.premultiply(_),i(O,m,g,0,y),O.hand.quaternion.copy(O.hand.parent.getWorldQuaternion(_).invert().multiply(y)),O.upper.updateMatrixWorld(!0)}c=b}return{clear:M,plant:w,reset:A}}var vy=1.24,Kh=1.38,{clamp:jo,smoothstep:g0,lerp:My}=xt,by=(s,e,t)=>s+jo(e-s,-t,t);function x0(){let s={b:null,tx:0,tz:0},e=0,t=0;function n(){e=t=0,s.b=null}function i(r,o,a,c,l,h=1/0,u=!1){let f=r.pos,p=r.hero.turn.rotation,x=r.view.space,g=Math.hypot(a,c),m=g>1e-6&&l>0,d=m?a/g:0,_=m?c/g:0,y=Math.max(1,Math.ceil(o*120-1e-7)),v=o/y,M=0;(!m||!u)&&(s.b=null);for(let A=0;A<y;A++){let w=u&&m?x.steer(f,d,_,s):{x:d,z:_,scale:1},T=l*w.scale,b=w.x*T-e,S=w.z*T-t,U=e*w.x+t*w.z<-.06?14:m?9.5:11,L=Math.min(1,U*v/Math.max(1e-6,Math.hypot(b,S)),1-Math.exp(-v*(m?32:49)));if(e+=b*L,t+=S*L,!m&&e*e+t*t<2e-4){n();break}let O=f.x,I=f.z,N=Math.min(v*Kh,(h-M)/Math.max(.001,Math.hypot(e,t)));if(N<=0)break;x.move(f,e*N,t*N);let k=f.x-O,z=f.z-I,W=Math.hypot(k,z);if(M+=W,W+1e-7<Math.hypot(e,t)*N&&(e=k/N,t=z/N),m){let se=(W>v*.028?Math.atan2(k,z):Math.atan2(w.x,w.z))-p.y,be=Math.atan2(Math.sin(se),Math.cos(se)),oe=14+6*g0(Math.abs(be),1.35,2.75);p.y+=jo(be*(1-Math.exp(-v*23)),-oe*v,oe*v)}if(M>=h-1e-6)break}return r.speed=o?jo(M/(Kh*o),0,1):0,M}return{move:i,stop:n}}function _0(s,e){let t=new Cs(s),n=t.clipAction(Cn.findByName(e,"idle")).play(),i=t.clipAction(Cn.findByName(e,"walk")).play();i.setEffectiveWeight(0);let r=0,o=i.getClip().duration-.095;i.time=o;let a=s.position.y;function c(){r=0,i.time=o,i.setEffectiveWeight(0),n.time=.37,n.setEffectiveWeight(1),s.position.y=a,t.update(0),s.updateMatrixWorld(!0)}function l(h,u){let f=jo(u,0,1),p=My(f**.65,g0(f,0,.78),.38);r=by(r,p,h*(r<p?7.6:5.55)),r===0&&(i.time=o);let x=r>0?jo(f/r,0,1.05)*Kh/vy:0;return i.setEffectiveTimeScale(x).setEffectiveWeight(r),n.setEffectiveWeight(1-r),t.update(h),s.position.y=a+.013*r+.031*r*(1-r),r>0?"walk":"idle"}return{update:l,settle:c,get phase(){return i.time/i.getClip().duration},get weight(){return r}}}function y0(s){let e=[],t=[],n=new Yi,i=new Ve,r=new F;function o(h,u,f,p){if(!p&&!["","oak","cord","knit"].includes(f)){let _=new it(h,u);s.add(_),(f==="blanket"||f==="pillow")&&e.push(_);return}let x=new Map,g=h.index.array,m=h.attributes.position;for(let _=0;_<g.length;_+=3){let y=g[_],v=g[_+1],M=g[_+2],A=(m.getX(y)+m.getX(v)+m.getX(M))/3,w=(m.getZ(y)+m.getZ(v)+m.getZ(M))/3,T=p&&_>=p[0]&&_<p[1]?"pc":w<1.7?A<-1.84?0:A<1.85?1:2:w<5.12?A<-2.61?3:w<3.41?4:5:6,b=x.get(T);b||(b={index:[],box:new Pt},x.set(T,b)),b.index.push(y,v,M),b.box.expandByPoint(r.fromBufferAttribute(m,y)),b.box.expandByPoint(r.fromBufferAttribute(m,v)),b.box.expandByPoint(r.fromBufferAttribute(m,M))}let d=0;for(let[_,{box:y,index:v}]of x){let M=new Qe;for(let[w,T]of Object.entries(h.attributes))M.setAttribute(w,T);g.set(v,d),M.setIndex(h.index),M.setDrawRange(d,v.length),d+=v.length;let A=new it(M,u);A.frustumCulled=!1,A.name=(f||"details")+" "+_,s.add(A),f==="cord"&&_===5&&e.push(A),t.push({ob:A,desk:_==="pc",box:y.expandByScalar(.085)})}}let a=new Pt(new F(-3.21,0,.33),new F(-2.22,1.12,1.18));function c(h,u){h.updateMatrixWorld(),n.setFromProjectionMatrix(i.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(let{ob:f,box:p,desk:x}of t)f.visible=(!x||h.position.z<=5.3)&&n.intersectsBox(p);u.visible=n.intersectsBox(a)&&!(h.position.z<.82&&h.position.x<-1.76)}function l(h,u){return h.ray.intersectsBox(u)&&h.intersectObjects(e,!1).some(f=>u.containsPoint(f.point))}return{add:o,cull:c,hitSeat:l}}var Bs={score:[3,3,544,234],field:[3,243,428,692],flank:[436,387,600,122],comet:[436,515,323,139],marquee:[554,3,607,163],cartridge:[556,172,194,132],marc:[757,172,261,40],ari:[757,216,261,40],bax:[757,260,261,40],pizza:[436,311,445,72],rail:[1033,173,379,116],quarters:[886,310,182,72],controls:[764,515,520,134],console:[1167,3,373,78],wood:[1167,88,373,78],grill:[1073,297,416,201]};function ht(s,e,t,n,i,r,o,a=.58,c=.11){s.face(t,n,i,r,o,"print",16777215,a,Bs[e],0,c)}var Sy=["CHERRY","LIME","CITRUS","COLA"],Ty=["SPLASH FORCE","RUNE RALLY","COCONUT CREEK","LITTLE TOWN","MIDNIGHT","STARDUST","TURBO CUP","ARCADE \u201995"];for(let s=0;s<8;s++)Bs["t"+s]=[435,660+34*s,334,30];for(let s=0;s<4;s++)Bs["c"+s]=[774+175*s,660,170,271];for(let s=0;s<15;s++)Bs["b"+(s+1)]=[1498+s%3*57,304+Math.floor(s/3)*57,53,53];function v0(s){let e="#ff3868",t="#4dedff",n="#ffd16c",i="#fff2cf",r="#0f1127",o="#af1531",a,c;function l(d,_,y,v,M){s.fillStyle=M,s.fillRect(d,_,y,v)}function h(d,_,y=0){s.beginPath();for(let[v,M]of d)s.lineTo(v,M);y?(s.strokeStyle=_,s.lineWidth=y,s.stroke()):(s.fillStyle=_,s.fill())}function u(d,_,y,v,M=0){s.beginPath(),s.arc(d,_,y,0,Math.PI*2),M?(s.lineWidth=M,s.strokeStyle=v,s.stroke()):(s.fillStyle=v,s.fill())}function f(d,_,y,v,M,A=a*.93,w=!0,T="sans-serif"){s.textAlign="center",s.textBaseline="middle",s.font=(w?"italic ":"")+"900 "+v+"px "+T,s.fillStyle=M,s.fillText(d,_,y,A)}function p(d,_,y){let[v,M,A,w]=Bs[d];a=A,c=w,s.save(),s.translate(v,M),s.beginPath(),s.rect(0,0,A,w),s.clip(),l(0,0,A,w,_),y(),s.restore()}function x(){for(let d=1;d<127;d++){let _=d*57.17%1*a,y=d*d*.06171%1*c;u(_,y,1+d%2,d%2?"#7d7fe0":"#ffeabc"),d%13===0&&(l(_-6,y-1,12,2,i),l(_-1,y-6,2,12,i))}}function g(d,_,y){s.save(),s.translate(d,_),s.rotate(-.29);for(let[v,M]of[[e,1],[n,.71],[i,.44]])h([[0,-M*y],[-M*y*4.6,0],[0,M*y]],v);u(0,0,y,t),u(0,0,.83*y,r),u(0,0,.72*y,"#474597"),h([[-.55*y,.42*y],[.1*y,-.69*y],[.62*y,.4*y],[0,.19*y]],i),s.restore()}function m(d,_,y){let v=s.createLinearGradient(0,_-y,0,_+y);v.addColorStop(0,i),v.addColorStop(.31,"#ffbd36"),v.addColorStop(1,e),u(d,_,y,v);for(let M=1;M<8;M++)l(d-y-1,_+y*(M*.15-.17),y*2+2,M*1.52,"#40205a")}p("score",r,()=>{x(),g(102,71,52),f("COMET",330,58,91,n,350),f("R U S H",324,114,46,t,300),l(8,151,528,76,"#230e21"),f("1UP    084 650",272,194,55,"#ff9c46",490,!1,"monospace");for(let d=152;d<c;d+=5)l(0,d,a,1.7,"#2a1016");for(let d=8;d<536;d+=5)l(d,152,1,c,"#2a1016")}),p("field","#1b1644",()=>{x();for(let d=0;d<4;d++)u(193,218,72+44*d,"#64339b",21),u(193,218,84+44*d,d%2?t:e,3);for(let d of[-1,1]){s.save(),s.translate(194,0),s.scale(d,1),h([[12,607],[146,544],[177,311],[183,461],[170,585],[67,653]],e),h([[30,616],[158,554],[181,391]],n,5);for(let _=0;_<4;_++){let y=318+_*36,v=146-_*17;u(v,y,13,"#fb9630",4),u(v,y,7,i)}s.restore()}m(197,330,79),g(200,323,48),f("COMET",196,420,57,i,247),f("R U S H",196,467,39,t,213);for(let d=0;d<3;d++)u(152+d*43,520,17,e),f((d+1)*2+"X",152+d*43,522,19,i,31,!1);l(0,631,a,61,r),f("B O N U S    \u2022    5 0 0 0",198,659,22,n,358,!1)});for(let d of["comet","flank"])p(d,"#231344",()=>{x(),g(a*.19,c*.54,c*.38),f(d==="comet"?"1 \u2022 2":"COMET RUSH",a*.62,c*.41,c*.42,n,a*.63),f(d==="comet"?"PLAYERS":"S A R N O    P I N B A L L",a*.62,c*.79,c*.16,t,a*.58,!1)});p("marquee","#26134d",()=>{x(),m(309,78,84);for(let d of[0,1])for(let _=0;_<6;_++)for(let y=0;y<7;y++)(_+y)%2===0&&l(d*(a-72)+_*12,11+y*21,12,21,y<3?i:t);for(let[d,_,y]of[[8,12,e],[4,7,r],[0,0,n]])f("RUNE RALLY",a/2+d,77+_,103,y,473);l(0,1,a,4,t),l(0,c-5,a,4,e)}),p("cartridge","#14225b",()=>{x(),f("SPLASH",97,39,43,t,180),f("FORCE",97,90,51,n,171)});for(let[d,_]of[["marc","M A R C"],["ari","A R I A N N A"],["bax","B A X T E R"]])p(d,"#e8ad54",()=>f(_,130,21,29,"#341823",224,!1));for(let d=0;d<4;d++)p("c"+d,["#b92133","#146241","#ef7023","#17428d"][d],()=>{s.save(),s.translate(85,134),s.rotate(-.26);for(let _ of[-1,1])l(-130,54*_,260,10,i),l(-130,76*_,260,5,n);f("Fizz",0,-6,84,i,140,!0,"serif"),f(Sy[d],0,32,22,i,117,!1),s.restore();for(let _=0;_<9;_++)u(_*47%166,_%2?26:221+_%4*10,4+_%5,i,2);f("330 ml",85,251,14,i,100,!1)});p("pizza","#ffe6b6",()=>{for(let d of[0,1])for(let _=0;_<5;_++)for(let y=0;y<4;y++)(_+y)%2===0&&l(d*(a-90)+_*18,y*18,18,18,o);f("PIZZA",a/2,38,63,o,229)}),p("rail","#2b1521",()=>{l(0,6,a,5,n),l(0,c-11,a,5,n),f("SARNO",a/2,43,46,n,327,!1,"serif"),f("B I L L I A R D S",a/2,84,24,i,267,!1)}),p("quarters",r,()=>f("25\xA2",91,37,64,"#ffbe56",150,!1)),p("controls","#161633",()=>{for(let d=0;d<2;d++){let _=53+255*d;for(let y=1;y<4;y++)u(_,65,16*y,y===2?i:d?t:e,4);h([[_+48,62],[_+119,101],[_+222,63]],d?t:e,6),f(d+1+"P",_+92,26,24,i,50)}}),p("console","#322940",()=>f("SARNO   \u2022   16 BIT",a/2,43,48,i,339)),p("wood","#25152a",()=>f("S A R N O    H I \u2013 F I",a/2,43,46,"#ffc679",339,!1)),p("grill","#372b31",()=>{for(let d=0;d<c;d+=5)l(0,d,a,2,"#15111e");for(let d=0;d<a;d+=4)l(d,0,1,c,"#80746b");f("Blackiron",a/2,58,62,"#f9dcb1",304,!0,"serif")});for(let d=0;d<15;d++)p("b"+(d+1),i,()=>f(d+1,26,30,38,"#151022",43,!1));for(let d=0;d<8;d++)p("t"+d,["#492341","#193158","#261f38","#633524"][d%4],()=>{l(7,4,11,22,d%2?n:t),l(23,4,5,22,e),f(Ty[d],157,16,22,i,232,!1),f("VHS",303,16,15,n,44)})}function M0({mesh:s},e){if(!e)return;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=["","cord","blanket","oak","knit","felt","pillow"],i=0;for(;i<t.byteLength;){let r=t.getUint16(i,!0),o=t.getUint16(i+2,!0),a=t.getUint32(i+4,!0)*3,[c,l,h,u,f]=Array.from({length:5},(_,y)=>t.getFloat32(i+8+y*4,!0));i+=28;let p=new Float32Array(3*r),x=new Float32Array(3*r),g=new Float32Array(2*r),m=new Uint16Array(a);for(let _=0;_<r;_++,i+=16){for(let y=0;y<3;y++)p[3*_+y]=t.getInt16(i+y*2,!0)/6e3,x[3*_+y]=t.getInt16(i+6+y*2,!0)/32767;for(let y=0;y<2;y++)g[2*_+y]=t.getInt16(i+12+y*2,!0)/2048}for(let _=0;_<a;_++,i+=2)m[_]=t.getUint16(i,!0);let d=new Qe;d.setAttribute("position",new lt(p,3)),d.setAttribute("normal",new lt(x,3)),d.setAttribute("uv",new lt(g,2)),d.setIndex(new lt(m,1)),s(d,0,0,0,[c,l,h],n[o],null,u,f)}}var Qo=new F;function Pn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Qo.copy(e),Qo[n]=0,Qo.normalize();let l=.5*o/(o+a),h=1-Qo.angleTo(s)/c;return Math.sign(Qo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Dr=class s extends hn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,g=new F,m=.5/o;for(let d=0,_=0;d<u.length;d+=3,_+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/x)){case 0:g.set(1,0,0),p[_+0]=Pn(g,l,"z","y",r,n),p[_+1]=1-Pn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),p[_+0]=1-Pn(g,l,"z","y",r,n),p[_+1]=1-Pn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),p[_+0]=1-Pn(g,l,"x","z",r,e),p[_+1]=Pn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[_+0]=1-Pn(g,l,"x","z",r,e),p[_+1]=1-Pn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[_+0]=1-Pn(g,l,"x","y",r,e),p[_+1]=1-Pn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),p[_+0]=Pn(g,l,"x","y",r,e),p[_+1]=1-Pn(g,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Je=(...s)=>new F(...s),Mt=Math.PI,Ke=Mt/2;function b0(){let s=new Map,e=[],t=[],n=[],i=new Ve,r=1953,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296);function a(w,T,b,S,R,U,L){let O=i;i=O.clone().multiply(new Ve().makeRotationFromEuler(new qt(S,R,U,"YXZ")).setPosition(w,T,b)),L(),i=O}let c=(w,T,b,S,R)=>a(w,T,b,0,S,0,R);function l(w,T,b,S,R,U,L=.15,O=.87,I=0){let N=Je(w,T,b).applyMatrix4(i).toArray(),k=new De(S).toArray();e.push([...N,...k,R,U,L,O]),I&&n.push({p:N,color:S,glow:I})}function h(w,T,b,S,R){t.push({x:w,z:T,w:b,d:S,round:R})}let hSpot=null,hang=(w,T)=>{hSpot=w,T(),hSpot=null};let u=Je(),f=Je(),p=new Ze;function x(w,T,b,S,R,U="",L=null,O=.07,I=0){let{position:N,normal:k,uv:z}=w.attributes;if(!k)throw Error("no normals");let W=U;s.has(W)||s.set(W,{key:W,positions:[],normals:[],uv:[],colors:[],surface:[],indices:[]});let Y=s.get(W),se=Y.positions.length/3,hg=hSpot&&(Y.hung??=[]).push({from:se,to:se+N.count,spot:hSpot}),be=typeof R=="number"?new De(R):Array.isArray(R)?new De(...R):new De(R);p.getNormalMatrix(i);for(let oe=0;oe<N.count;oe++){u.fromBufferAttribute(N,oe),f.fromBufferAttribute(k,oe);let pe=z.getX(oe),Ee=z.getY(oe);L&&(typeof L=="function"?[pe,Ee]=L(pe,Ee,u,f):(pe=L[0]+pe*L[2],Ee=L[1]+Ee*L[3])),u.x+=T,u.y+=b,u.z+=S,u.applyMatrix4(i),f.applyNormalMatrix(p),Y.positions.push(u.x,u.y,u.z),Y.normals.push(f.x,f.y,f.z),Y.uv.push(pe,Ee),Y.colors.push(be.r,be.g,be.b),Y.surface.push(O,I)}if(w.index)for(let oe=0;oe<w.index.count;oe++)Y.indices.push(se+w.index.array[oe]);else for(let oe=0;oe<N.count;oe++)Y.indices.push(se+oe);w.dispose()}let g=(w,T)=>T?Math.max(1,Math.ceil(w/(T*1.23))):1;function m(w,T,b,S,R,U,L,O="",I=0,N=0,k=.08,z=0){let W=I?new Dr(S,R,U,1,I):new hn(S,R,U,g(S,N),g(R,N),g(U,N));!I&&O==="floor"?(W.dispose(),W=new wt(S,U,g(S,.062),g(U,.062)).rotateX(-Ke).translate(0,R/2,0)):!I&&O==="oak"&&R===3?(W.dispose(),W=new wt(S,R,3,g(R,.119)).translate(0,0,U/2)):!I&&O==="oak"&&S>9.59&&U>.32&&(W.dispose(),W=new wt(S,U,44,3).rotateX(Ke).translate(0,-R/2,0));let Y=null;if(O){let se=o(),be=o();Y=(oe,pe,Ee,X)=>{let Q=Math.abs(X.y)>.65?1:Math.abs(X.x)>.65?0:2,[ye,xe]=Q===1?[S,U]:Q===0?[U,R]:[S,R],me=O==="cord"?.55:O==="floor"?2.53:1.06;return O==="cord"?[ye*oe/me,xe*pe/me]:ye<xe&&O!=="floor"?[xe*pe/me+se,ye*oe/me+be]:[ye*oe/me+se,xe*pe/me+be]}}x(W,w,T,b,L,O,Y,k,z)}function d(w,T,b,S,R,U,L=16777215,O=0,I=.09,N=.19){m(w,T,b,S,R,U,L,"oak",O,I,N)}function _(w,T,b,S,R,U,L,O=20,I=.21,N=0,k=""){x(new kt(S,R,U,O,Math.max(1,Math.ceil(U/.15))),w,T,b,L,k,null,I,N)}function y(w,T,b,S,R,U,L,O=12,I=.19,N=0,k=""){x(new $i(1,O,Math.ceil(O*.56)).scale(S,R,U),w,T,b,L,k,null,I,N)}function v(w,T,b,S=10,R=.14,U=0,L=!1){let O=w.map(N=>Je(...N)),I=O.length===2?new yr(...O):new Ji(O,L);x(new ws(I,O.length===2?1:Math.max(6,O.length*3),T,S,L),0,0,0,b,"",null,R,U)}function M(w,T,b,S,R,U,L=16777215,O=.38,I=null,N=0,k=.025){let z=I?[I[0]/1672,1-(I[1]+I[3])/941,I[2]/1672,I[3]/941]:null;x(new wt(S,R,g(S,N),g(R,N)),w,T,b,L,U,z,k,O)}function A(w,T,b,S,R,U,L,O,I="cord",N=.012){let k=new hn(S,R,U,Math.ceil(S/.043),Math.ceil(R/.043),Math.ceil(U/.043)),z=k.attributes.position,W=k.attributes.normal,Y=k.attributes.uv,se=Je(S/2-L,R/2-L,U/2-L),be=se.clone().negate();for(let oe=0;oe<z.count;oe++){let pe=Je().fromBufferAttribute(z,oe),Ee=pe.clone().clamp(be,se),X=pe.clone().sub(Ee).normalize(),Q=2*pe.x/S,ye=2*pe.y/R,xe=2*pe.z/U,me=(1-Q*Q)*(1-xe*xe)*Math.abs(X.y)+(1-ye*ye)*(1-xe*xe)*Math.abs(X.x)+(1-Q*Q)*(1-ye*ye)*Math.abs(X.z);Ee.addScaledVector(X,L+N*me+.0022*Math.sin(21*pe.x+27*pe.z)*Math.sin(12*pe.y+23*pe.z)),z.setXYZ(oe,Ee.x,Ee.y,Ee.z),W.setXYZ(oe,X.x,X.y,X.z);let Se=Math.abs(X.x)>.75?pe.z:pe.x;Y.setXY(oe,Se/.5,(pe.y-pe.z)/.56)}x(k,w,T,b,O,I,null,.026)}return{hang,batches:s,lamps:e,solid:t,halos:n,mesh:x,box:m,wood:d,face:M,tube:v,place:a,at:c,orb:y,cyl:_,lamp:l,rand:o,obstacle:h,fabric:A}}var S0=4.31,T0=2.5,ea=[.155,.489,2.849];function w0(s){let{mesh:e,face:t,box:n,wood:i,cyl:r,tube:o,orb:a,place:c,at:l,rand:h,lamp:u,obstacle:f,fabric:p}=s;c(0,.011,3.33,-Ke,0,0,()=>t(0,0,0,3.72,3.96,"rug",16777215,0,null,.046,0));let x=[1.58,.289,.092];f(0,S0,2.54,1.012,.145),l(0,0,S0,0,()=>{for(let g of ot)for(let m of ot)r(g*1.05,.079,m*.362,.057,.045,.13,5909786);p(0,.216,0,2.479,.246,.932,.089,x),p(0,.594,.361,2.46,.83,.269,.101,x)});for(let g=0;g<53;g++)h();u(1.98,1.72,3.11,16755798,3.61,3.22,.37,.42),u(-1.52,1.86,3.03,16760975,2.049,2.72,.43,.68),u(.341,2.181,5.41,9873151,1.41,2.254,.38,.55),f(0,T0,1.611,.777,.079),l(0,0,T0,0,()=>{for(let M of ot)for(let A of ot)i(M*.695,.218,A*.299,.083,.414,.083,14793891),n(M*.695,.106,A*.299,.091,.032,.093,_t);i(0,.145,0,1.42,.044,.648);for(let M=0;M<4;M++)l(-.346,.183+M*.028,.183,.05*M,()=>{n(0,0,0,.224,.025,.134,M%2?14650148:3227244),ht(s,"t"+(M+1),0,0,.068,.214,.022,.42)});i(0,.42,0,1.621,.092,.77,[1.55,1.6,1.44],0,.037,.39);for(let M of ot)i(0,.423,M*.382,1.627,.074,.025,[2,1.7,1.58],.011);let g=-.563,m=.005;r(g,.541,m,.15,.089,.15,16773587,40),e(new $t(.15,.005,6,44).rotateX(Ke),g,.613,m,16771527),r(g,.472,m,.085,.084,.012,10825766,32);for(let M of[.583,.607])r(g,M,m,.151-(.612-M)*.412,.147-(.612-M)*.412,.009,1321040,40);for(let M=0;M<144;M++){let A=Math.sqrt(h())*.137,w=M*2.4,T=g+A*Math.cos(w),b=m+A*Math.sin(w),S=.662-A*A*2.34+h()*.016;a(T,S,b,.016,.013+h()*.009,.016,[16772010,16768916,16775652][M%3],6,.02,.12),M%3===0&&a(T-.009,S+.011,b-.004,.009,.008,.008,16774358,5,.09,.08),M%4===0&&a(T+.004,S+.016,b+.002,.006,.005,.006,10047524,5,.14),a(T+.009,S+.007,b+.005,.01,.014,.011,16774339,5,.01,.12)}for(let M=0;M<10;M++){let A=-.71+h()*.315,w=.182+h()*.079;a(A,.479,w,.014,.013,.013,16768650,6),a(A-.008,.485,w+.004,.008,.008,.01,16774344,6),a(A+.007,.482,w+.009,.009,.009,.008,16773038,5)}l(.546,0,.009,.15,()=>{n(0,.479,0,.419,.021,.432,14134137);for(let M of ot){n(.205*M,.507,0,.011,.067,.425,16045756),n(0,.507,.21*M,.418,.063,.01,16243643);for(let A=0;A<16;A++)n(M*.211,.507+(A%2?-.006:.006),-.192+A*.025,.003,.013,.022,12262676)}ht(s,"pizza",0,.508,.216,.39,.055,.35),n(0,.49,0,.393,.002,.402,16178353);for(let M=0;M<24;M++){let A=M*1.072,w=.1+.061*Math.sin(M*11.135);a(Math.sin(A)*w,.491,Math.cos(A)*w,.018,.0011,.015,M%3?14789481:14393942,7)}for(let M=0;M<12;M++)a(.065+.027*Math.cos(M),.494,.107+.058*Math.sin(M*2.13),.004,.003,.004,M%3?12345122:16104783,5);for(let M=1;M<8;M++){let A=M*Mt/4+.12;c(Math.sin(A+.37)*.0031,.5015,Math.cos(A+.37)*.0031,0,A,0,()=>{e(new kt(.175,.177,.007,9,1,!1,0,.754),0,-.006,0,11686688),e(new kt(.163,.165,.005,9,1,!1,0,.751),0,.01,0,13779996),e(new kt(.178,.182,.017,9,1,!1,0,.76),0,.002,0,16760646);let w=[];for(let T=0;T<8;T++)w.push([Math.sin(T*.108)*.171,.016,Math.cos(T*.108)*.171]);o(w,.014,12016416,8),o(w.map(([T,b,S],R)=>[T,b+.0055+.001*Math.sin(R*11+M),S]),.011,14915900,7);for(let T=0;T<9;T++){let b=.076*T+.04,S=.168+.004*Math.sin(M*7.8+T);a(Math.sin(b)*S,.031,Math.cos(b)*S,.006,.002,.004,(M+T)%2?12476956:16299093,5)}for(let T=0;T<3;T++){let b=T===0?.386:T===1?.195:.526,S=T===0?.078:.132;b+=Math.sin(M*4.6+T)*.06,S+=Math.sin(M*5+T*2.7)*.007;let R=Math.sin(b)*S,U=Math.cos(b)*S;r(R,.017,U,.021,.021,.005,9642002,14),r(R,.02,U,.018,.019,.002,13385498,14);for(let L=0;L<5;L++)a(R+.012*Math.cos(L*2+T),.0215,U+.011*Math.sin(L*3+M),.0025,.0016,.0022,L%2?9642002:15762492,5)}for(let T=0;T<23;T++){let b=h()*.74,S=h()*.143+.015;a(Math.sin(b)*S,.014,Math.cos(b)*S,.0045,.004,.005,T%3?16770715:12801818,5)}})}}),r(.233,.55,-.167,.041,.041,.162,11473190,30);for(let M of[.474,.635])r(.233,M,-.167,.042,.041,.007,12499371,30,.88);let[d,_,y,v]=Bs.c0;e(new kt(.0413,.0413,.15,24,1,!0,-1.48,2.96),.233,.55,-.167,16777215,"print",[d/1672,1-(_+v)/941,y/1672,v/941],.42,.48),e(new $t(.0385,.0023,5,28).rotateX(Ke),.233,.639,-.167,13023659,"",null,.73),a(.22,.639,-.15,.01,.0016,.01,2236197,12),n(.236,.641,-.17,.014,.002,.028,10919838,"",6e-4,0,.83),a(.236,.642,-.178,.005,9e-4,.006,7103856,10),l(-.111,0,-.124,-.23,()=>{n(0,.483,0,.16,.029,.198,2766701),c(0,.499,0,-Ke,0,0,()=>t(0,0,0,.157,.197,"splashBox",16777215,.47))})}),l(1.637,0,4.315,0,()=>{i(0,.53,0,.567,.066,.62);for(let d of ot)for(let _ of ot)i(d*.217,.26,_*.247,.069,.52,.069);r(0,.595,0,.115,.146,.055,_t,36,.73),r(0,.904,0,.02,.03,.568,_t,24,.59),a(0,.78,0,.082,.166,.082,_t,22,.72);let g=new kt(.16,.301,.347,90,1,!0),m=g.attributes.position;for(let d=0;d<m.count;d++){let _=d%91%2===0?1:.956;m.setX(d,m.getX(d)*_),m.setZ(d,m.getZ(d)*_)}g.computeVertexNormals(),e(g,0,1.239,0,[1,.5,.172],"shade",null,.017,1.2);for(let d of ot)r(0,1.239+.174*d,0,d>0?.16:.3,d>0?.16:.3,.009,16761466,64,.14,.57);r(0,1.439,0,.018,.041,.048,_t,20,.7),a(0,1.475,0,.021,.033,.021,_t,16,.82),o([[.082,1.213,0],[.082,.95,0]],.0024,_t,6),a(.082,.949,0,.009,.015,.009,_t,10,.81),u(0,1.065,0,16751944,2.2,3.24,.282,.26,.802),u(0,1.485,0,16758357,2.11,3.4,.27,.5,.58)}),f(1.59,4.31,.692,1.012,.24),f(2.232,1.06,1.07,1.065,.508),f(2.295,.47,.937,.94,.13),l(2.79,0,2.177,-1.94,()=>{n(-.311,.266,0,.588,.51,.3,Bt,"",.036),ht(s,"grill",-.311,.239,.155,.52,.36,.32,.09),n(-.311,.474,.152,.535,.06,.012,12292172,"",.005,0,.63);for(let g of ot){n(-.311+g*.212,.024,0,.054,.048,.193,1119012);for(let m of ot)n(-.311+g*.261,.277+m*.209,.144,.048,.048,.04,8683387,"",.007,0,.56)}o([[-.402,.514,0],[-.382,.552,0],[-.238,.552,0],[-.219,.514,0]],.013,Bt,7),a(-.084,.479,.167,.009,.009,.003,16726314,7,.04,1.4),o([[-.123,.464,.163],[-.124,.468,.217],[-.099,.051,.255],[-.083,.006,.301],[.1,.006,.296],[.174,.018,.273],[.22,.208,.155]],.004,Bt,6);for(let g=0;g<8;g++)a(-.52+.055*g,.476,.16,.012,.012,.009,_t,6);c(.235,.054,.045,-.18,0,-.183,()=>{let g=new Wn;g.moveTo(0,0),g.bezierCurveTo(-.25,0,-.175,.154,-.132,.21),g.bezierCurveTo(-.067,.31,-.19,.47,-.11,.45),g.bezierCurveTo(-.046,.343,.034,.31,.11,.513),g.bezierCurveTo(.191,.5,.081,.31,.148,.216),g.bezierCurveTo(.24,.092,.158,0,0,0),e(new Ts(g,{depth:.048,bevelSize:.007,bevelThickness:.009,bevelSegments:2}),0,0,0,1315360,"",null,.56),a(-.01,.227,.055,.101,.149,.009,16768423,24),n(0,.127,.079,.091,.023,.018,11512211,"",.003,0,.74);for(let m of[.143,.186,.228])a(-.071,m,.077,.012,.012,.009,_t,12,.6);for(let m of[.4,.451,.518,.596,.698,.81])a(0,m,.084,.004,.004,.003,15063731,6);for(let m of ot)n(m*.069,.026,.027,.042,.101,.042,2824736,"",.008);n(0,-.03,.036,.247,.045,.113,Bt,"",.011),n(0,.593,.044,.054,.687,.043,12289088),n(0,.57,.072,.051,.62,.022,3744029),n(.01,.957,.049,.066,.145,.039,13670742);for(let m=0;m<18;m++)n(0,.33+.016*m+m*m*96e-5,.085,.049,.002,.004,13480340);for(let m=-2.5;m<=2.5;m++)o([[m*.007,.127,.088],[m*.005,.988,.088]],.001,14539983,4);for(let m=0;m<6;m++)a(.053,.901+.023*m,.049,.011,.007,.014,_t,6);for(let m of[.138,.221,.287])n(0,m,.084,.086,.019,.02,Bt)})}),f(2.811,2.15,.51,1.12,.145)}var li=15981487,ta=16773324,dn=11310461,bn=1906977,Li=4011582,A0=14390854,es=[3.05,2.578,1.741],Jh=[1.82,1.511,1.1],wy=1609093,Yn=[-1,1];function E0(s){let{at:e,obstacle:t,lamp:n,box:i,wood:r,tube:o,face:a,orb:c,cyl:l,place:h,mesh:u}=s,f=(g,m,d,_,y,v,M=16,A=.28,w=0)=>h(g,m,d,Ke,0,0,()=>l(0,0,0,_,_,y,v,M,A,w)),p=(g,m,d,_,y)=>c(g,m,d,_,_,_*.55,y,10,.23,1.72),x=(g,m,d,_,y,v,M,A)=>{for(let w=0;w<_;w++)i(g,m-w*M,d,y,v,.003,A)};e(-2.395,0,7.106,Mt,()=>{r(0,.768,.396,1.967,.06,.782,es,0,.054),r(0,.763,.788,1.989,.073,.056,[2.57,1.655,1.014],.019),r(0,.718,.737,1.915,.032,.091,Jh,.006),r(0,.42,.062,1.878,.556,.048,Jh);for(let g of[-.937,-.456,.94])r(g,.386,.382,.042,.693,.721,es),r(g,.039,.383,.068,.076,.747,es,.01),r(g,.374,.738,.051,.656,.023,es,.005);r(-.697,.043,.399,.498,.083,.736,es,.008);for(let g of[.234,.554]){r(-.696,g,.692,.426,.302,.104,es),r(-.696,g,.748,.37,.25,.018,Jh),r(-.696,g,.763,.352,.228,.02,es,.008);for(let m of Yn)f(-.696+m*.09,g+.034,.786,.022,.021,A0,16,.82),f(-.696+m*.09,g+.034,.799,.011,.014,16764542,12,.72);o([[-.786,g+.034,.8],[-.78,g-.002,.827],[-.755,g-.022,.826],[-.635,g-.022,.826],[-.612,g-.002,.827],[-.606,g+.034,.8]],.0085,A0,9,.87)}r(.248,.642,.783,1.293,.032,.433,es),r(.248,.641,1,1.307,.038,.025,[2.69,1.78,1.17],.009);for(let g of[-.405,.9])i(g,.683,.641,.019,.094,.267,Li),i(g,.66,.791,.022,.029,.271,bn);n(.244,.465,.469,16753985,1.091,1.26,.161,.67),e(.026,.803,.396,0,()=>{l(0,.019,0,.157,.166,.04,dn,38),l(0,.042,0,.156,.16,.03,li,38),c(0,.078,0,.11,.052,.101,dn,20),i(0,.319,-.106,.427,.38,.344,dn,"",.034),i(0,.319,-.053,.467,.404,.298,li,"",.033),i(0,.316,.076,.539,.456,.16,dn,"",.035),i(0,.316,.114,.561,.467,.156,ta,"",.033),i(0,.331,.191,.493,.379,.013,dn,"",.016),i(0,.331,.199,.478,.362,.013,bn,"",.014);let g=new wt(.457,.344,26,19),m=g.attributes.position;for(let d=0;d<m.count;d++){let _=m.getX(d),y=m.getY(d),v=_/.2285,M=y/.172;m.setXYZ(d,_*(1-.026*M**8),y*(1-.028*v**8),.022*(1-.53*v*v-.47*M*M))}g.computeVertexNormals(),u(g,0,.33,.206,16777215,"castle",null,.17,1.22);for(let d=0;d<5;d++)f(.062+d*.031,.117,.195,.009,.009,dn);i(.226,.117,.195,.034,.022,.012,li,"",.005),p(-.222,.117,.195,.005,8585045),i(-.144,.117,.194,.069,.014,.005,7824745);for(let d of Yn)for(let _=0;_<11;_++)i(.234*d,.401,-.173+_*.019,.003,.103,.007,7824216)});for(let g of Yn){let m=.026+g*.357;i(m,.931,.476,.122,.262,.155,li,"",.014),i(m,.95,.554,.099,.181,.009,9799292,"",.009),x(m,1.029,.56,26,.089,.002,.00625,6116694);for(let d of[-1,1])f(m+.026*d,.829,.557,.011,.012,dn);p(m,.848,.561,.0035,g>0?8650567:15442742)}e(.696,.802,.374,-.079,()=>{i(0,.275,0,.296,.54,.508,li,"",.014),i(0,.275,.25,.303,.545,.052,ta,"",.016);for(let g of Yn)i(g*.115,.006,0,.048,.012,.42,bn);for(let g=0;g<2;g++){let m=.49-g*.072;i(0,m,.276,.253,.067,.009,dn),i(0,m,.282,.247,.06,.01,li,"",.003)}i(0,.502,.289,.223,.024,.004,Li),i(0,.502,.292,.218,.019,.004,ta),i(.087,.471,.29,.038,.009,.005,dn),p(-.094,.471,.29,.003,16747809),i(0,.351,.279,.21,.059,.014,dn,"",.006),i(0,.351,.285,.198,.052,.011,li),i(0,.358,.291,.165,.008,.005,bn),i(.069,.34,.293,.023,.009,.008,dn),f(.083,.271,.28,.028,.011,Li),f(.083,.271,.289,.024,.01,li),p(-.042,.274,.281,.006,11403073),p(-.067,.274,.281,.004,16749123),i(0,.131,.279,.192,.192,.01,8943977,"",.009),f(0,.131,.285,.089,.015,1455721,32,.24,.58);for(let g=0;g<8;g++)h(0,.131,.294,0,0,g*Mt/4,()=>c(.05,0,0,.035,.014,.004,3240655,9,.21,.52));for(let g=0;g<4;g++)u(new $t(.029+g*.017,.0027,5,30),0,.131,.303,12037016,"",null,.77);for(let g of Yn){h(0,.131,.304,0,0,g*.785,()=>i(0,0,0,.239,.005,.004,dn));for(let m of Yn)f(g*.083,.131+m*.083,.296,.006,.016,Li,8);for(let m=0;m<11;m++)i(g*.149,.161-m*.009,.084,.003,.004,.15,9074793)}f(0,.131,.303,.024,.008,9865605)}),e(.023,.669,.838,0,()=>{i(0,.011,0,.656,.031,.217,li,"",.008),i(0,.028,0,.627,.009,.189,6444623);for(let g=0;g<6;g++)for(let m=0;m<21;m++){if(g===0&&[1,6,11,16].includes(m)||g===5&&m>3&&m<10)continue;let d=g===5&&m===3,_=m===0&&g===0||m===14&&g>=3||m>=15&&m<18&&(g===5||m===16&&g===4)||m===20&&g>3,y=(m-10)*.0298+(d?.0894:0),v=(g-2.5)*.031;i(y,.037,v,d?.203:.0261,.014,.026,_?wy:ta),d||i(y,.0445,v,.008,.001,.003,_?ta:8944238)}}),h(.594,.66,.821,-Ke,0,0,()=>a(0,0,0,.361,.276,"sunset",16777215,.46)),c(.596,.689,.837,.046,.035,.068,li,22),o([[.594,.708,.786],[.594,.724,.821],[.595,.725,.838]],.0015,dn,5),o([[.596,.687,.784],[.57,.681,.681],[.451,.672,.642],[.439,.685,.427],[.489,.738,.09]],.003,dn,6);for(let g=0;g<10;g++)e(-.796,.811+.0215*g,.396,.09*Math.sin(g*10),()=>{i(0,0,0,.215,.0195,.184,2368051),i(0,.001,.094,.212,.017,.005,[15457209,3094387,10172498,15968052,5920898][g%5]),i(0,.008,0,.214,.003,.191,12048862),ht(s,"t"+g%8,0,0,.097,.169,.014,.65)});e(-.547,.801,.595,-.148,()=>{i(0,.023,0,.263,.044,.19,bn,"",.01),l(-.048,.056,-.017,.037,.053,.025,Li),l(-.048,.107,-.017,.012,.012,.099,12761246,12,.77),c(-.048,.184,-.017,.041,.041,.041,16131103,18,.37);for(let g=0;g<2;g++)l(.045+.048*g,.051,.034-g*.043,.02,.02,.018,13308691,16,.29)}),o([[-.565,.836,.524],[-.516,.821,.416],[-.56,.806,.217],[-.22,.81,.099],[.469,.81,.048],[.681,.97,.102]],.0045,bn,6),n(-.01,1.232,.822,8945151,.77,1.4,.16,.5),n(-.697,1.266,1.01,16763010,.64,1.324,.177,.57),n(.28,1.92,1.26,16768670,1.63,2.29,.315,.58),Ay(s)}),t(-2.395,6.665,1.968,.961,.107),t(-1.63,5.774,.689,.676,.321)}function Ay(s){let{at:e,place:t,box:n,cyl:i,mesh:r,tube:o,fabric:a,orb:c}=s,l=[.051,.206,.218],h=[.018,.094,.11],u=14922356;e(-.765,0,1.332,.744,()=>{for(let f=0;f<5;f++)e(0,0,0,f*2*Mt/5,()=>{o([[0,.169,0],[0,.146,.122],[0,.094,.31]],.025,bn,8,.245),i(0,.079,.312,.017,.017,.057,Li,10,.61);for(let p of Yn)t(.016*p,.034,.31,0,0,Ke,()=>{i(0,0,0,.034,.034,.025,bn,14,.164),i(0,-.014*p,0,.016,.016,.007,Li,12,.55)})});i(0,.228,0,.043,.049,.213,bn,20),i(0,.344,0,.027,.027,.128,8943989,16,.68),n(0,.392,0,.364,.072,.401,bn,"",.016),a(0,.458,0,.526,.112,.503,.047,h,"knit",.005);for(let f=0;f<4;f++)a(0,.505,.184-.11*f,.384,.066,.107,.029,l,"knit",.003);for(let f of Yn)a(f*.217,.513,-.002,.101,.116,.487,.046,l,"knit",.007),o([[f*.214,.47,-.224],[f*.25,.483,-.204],[f*.25,.49,.179],[f*.225,.487,.235],[f*.182,.481,.246],[0,.479,.246]],.0034,u,6),n(f*.278,.534,0,.032,.244,.069,bn,"",.009),n(f*.235,.445,0,.099,.04,.08,Li),n(f*.279,.665,.005,.084,.041,.259,bn,"",.019),t(.252*f,.507,-.175,0,0,Ke,()=>i(0,0,0,.059,.059,.034,Li,18));t(0,.465,-.201,-.161,0,0,()=>{let f=[[0,.781],[.067,.779],[.119,.769],[.145,.746],[.157,.717],[.177,.64],[.23,.568],[.251,.537],[.257,.505],[.251,.466],[.225,.356],[.238,.198],[.218,.057],[.177,.015],[0,.014]],p=f.concat(f.slice(1,-1).reverse().map(([m,d])=>[-m,d])),x=new Wn(p.map(m=>new ce(...m)));o(p.map(([m,d])=>[m,d,.082]),.0042,u,6,.172,0,!0);for(let m of Yn){let d=[[.028,.651],[.053,.652],[.124,.587],[.12,.567],[.036,.558],[.024,.57]].map(([_,y])=>[_*m,y]);x.holes.push(new Si(d.map(_=>new ce(..._)))),o(d.map(([_,y])=>[_,y,.077]),.011,bn,7,.23,0,!0)}let g=new Ts(x,{depth:.076,bevelEnabled:!0,bevelSegments:2,steps:1,bevelThickness:.009,bevelSize:.009});r(g,0,0,-.005,h,"",null,.091),a(0,.71,.08,.243,.095,.046,.022,l,"knit",.003),o([[-.092,.681,.099],[0,.676,.108],[.092,.681,.099]],.0026,u,5);for(let m of Yn)o([[m*.174,.627,.021],[m*.209,.562,.021],[m*.235,.508,.021],[m*.206,.369,.021],[m*.221,.211,.021]],.024,l,9);for(let m=0;m<5;m++)a(0,.137+m*.086,.086,.344,.088,.056,.027,l,"knit",.003);for(let m of Yn)a(m*.195,.291,.078,.095,.462,.129,.046,h,"knit",.009),o([[m*.174,.09,.15],[m*.196,.28,.155],[m*.192,.476,.151],[m*.179,.527,.101]],.0038,u,6)})})}var Ln={x:-2.698,z:.773,y:.145};function R0(s){let{at:e,place:t,box:n,cyl:i,mesh:r,tube:o,fabric:a,orb:c,lamp:l,obstacle:h}=s,u=[.035,.084,.2],f=16759393;e(Ln.x,0,Ln.z,0,()=>{a(0,.067,0,.814,.114,.647,.056,u,"knit",.006),a(0,.109,0,.81,.088,.647,.044,[1.36,.861,.48],"cord",.006);let x=new $t(.355,.07,12,76),g=x.attributes.position,m=[],d=[];function _(y,v){let M=w=>Math.sign(w)*Math.pow(Math.abs(w),.617),A=.161-.084*Math.pow(Math.max(0,Math.sin(y)),4);return[(.413+.071*Math.cos(v))*M(Math.cos(y)),A+Math.sin(v)*.098,(.331+.066*Math.cos(v))*M(Math.sin(y))]}for(let y=0;y<g.count;y++){let v=x.attributes.uv.getX(y)*2*Mt,M=x.attributes.uv.getY(y)*2*Mt;g.setXYZ(y,..._(v,-M)),x.attributes.uv.setXY(y,v,.61*M)}for(let y=0;y<56;y++)m.push(_(y*Mt/28,.68)),d.push(_(y*Mt/28,-.64));x.computeVertexNormals(),r(x,0,0,0,u,"knit"),o(m,.005,f,6,.12,0,!0),o(d,.0037,11760196,5,.12,0,!0),n(0,.091,.398,.239,.061,.011,7945767,"",.006),ht(s,"bax",0,.091,.405,.208,.039,.89),e(-.232,.203,.152,0,()=>{c(0,0,0,.057,.057,.057,12372276,18),o(Array.from({length:40},(y,v)=>{let M=v*Mt/20,A=.51*Math.sin(M*2);return[.057*Math.cos(M)*Math.cos(A),.057*Math.sin(A),.057*Math.sin(M)*Math.cos(A)]}),.0025,16250828,5,.04,0,!0)})}),h(Ln.x,Ln.z,.944,.826,.261);let p=(x,g,m)=>e(x,0,g,0,()=>{let d=[[.001,.011],[.133,.011],[.144,.019],[.141,.034],[.113,.111],[.109,.12],[.099,.12],[.095,.112],[.094,.05],[.081,.039],[.001,.038]];r(new Uo(d.map(([_,y])=>new ce(_,y)),40),0,0,0,m?1075845:11616039,"",null,.35);for(let[_,y,v]of[[.14,.019,3217954],[.104,.119,16575170],[.122,.08,16763248]])r(new $t(_,.006,7,40).rotateX(Ke),0,y,0,v,"",null,.36);if(m){i(0,.093,0,.095,.094,.01,6072770,38,.96,.57);for(let _=0;_<2;_++)r(new $t(.049+_*.015,.0017,4,20,1.7).rotateX(-Ke).rotateY(.31+_*.5),.003,.1,-.002,13565183,"",null,.23,1)}else for(let _=0;_<81;_++){let y=_*2.4,v=.0092*Math.sqrt(_);c(Math.cos(y)*v,.137-v*.498+Math.sin(_)*.006,Math.sin(y)*v,.012,.011,.013,[10570281,12547126,8534805][_%3],6)}c(0,.052,.135,.022,.013,.004,16501121,10);for(let _=-1;_<2;_++)c(_*.018,.068+(_?0:.005),.128,.006,.007,.004,16574383,8)});n(-2.02,.007,1.072,.366,.013,.687,3283765,"",.006),p(-2.024,.919,!1),p(-2.024,1.239,!0),h(-2.02,1.069,.332,.63,.158),l(-2.658,1.543,1.313,16762757,1.89,2.481,.231,.64)}var ol=class{constructor(e=.1,t=6){this.maxEdgeLength=e,this.maxIterations=t}modify(e){e.index!==null&&(e=e.toNonIndexed());let t=this.maxIterations,n=this.maxEdgeLength*this.maxEdgeLength,i=new F,r=new F,o=new F,a=new F,c=[i,r,o,a],l=new F,h=new F,u=new F,f=new F,p=[l,h,u,f],x=new De,g=new De,m=new De,d=new De,_=[x,g,m,d],y=new ce,v=new ce,M=new ce,A=new ce,w=[y,v,M,A],T=new ce,b=new ce,S=new ce,R=new ce,U=[T,b,S,R],L=e.attributes,O=L.normal!==void 0,I=L.color!==void 0,N=L.uv!==void 0,k=L.uv1!==void 0,z=L.position.array,W=O?L.normal.array:null,Y=I?L.color.array:null,se=N?L.uv.array:null,be=k?L.uv1.array:null,oe=z,pe=W,Ee=Y,X=se,Q=be,ye=0,xe=!0;function me(fe,D,ne){let K=c[fe],Z=c[D],j=c[ne];if(oe.push(K.x,K.y,K.z),oe.push(Z.x,Z.y,Z.z),oe.push(j.x,j.y,j.z),O){let he=p[fe],ie=p[D],ae=p[ne];pe.push(he.x,he.y,he.z),pe.push(ie.x,ie.y,ie.z),pe.push(ae.x,ae.y,ae.z)}if(I){let he=_[fe],ie=_[D],ae=_[ne];Ee.push(he.r,he.g,he.b),Ee.push(ie.r,ie.g,ie.b),Ee.push(ae.r,ae.g,ae.b)}if(N){let he=w[fe],ie=w[D],ae=w[ne];X.push(he.x,he.y),X.push(ie.x,ie.y),X.push(ae.x,ae.y)}if(k){let he=U[fe],ie=U[D],ae=U[ne];Q.push(he.x,he.y),Q.push(ie.x,ie.y),Q.push(ae.x,ae.y)}}for(;xe&&ye<t;){ye++,xe=!1,z=oe,oe=[],O&&(W=pe,pe=[]),I&&(Y=Ee,Ee=[]),N&&(se=X,X=[]),k&&(be=Q,Q=[]);for(let fe=0,D=0,ne=z.length;fe<ne;fe+=9,D+=6){i.fromArray(z,fe+0),r.fromArray(z,fe+3),o.fromArray(z,fe+6),O&&(l.fromArray(W,fe+0),h.fromArray(W,fe+3),u.fromArray(W,fe+6)),I&&(x.fromArray(Y,fe+0),g.fromArray(Y,fe+3),m.fromArray(Y,fe+6)),N&&(y.fromArray(se,D+0),v.fromArray(se,D+2),M.fromArray(se,D+4)),k&&(T.fromArray(be,D+0),b.fromArray(be,D+2),S.fromArray(be,D+4));let K=i.distanceToSquared(r),Z=r.distanceToSquared(o),j=i.distanceToSquared(o);K>n||Z>n||j>n?(xe=!0,K>=Z&&K>=j?(a.lerpVectors(i,r,.5),O&&f.lerpVectors(l,h,.5),I&&d.lerpColors(x,g,.5),N&&A.lerpVectors(y,v,.5),k&&R.lerpVectors(T,b,.5),me(0,3,2),me(3,1,2)):Z>=K&&Z>=j?(a.lerpVectors(r,o,.5),O&&f.lerpVectors(h,u,.5),I&&d.lerpColors(g,m,.5),N&&A.lerpVectors(v,M,.5),k&&R.lerpVectors(b,S,.5),me(0,1,3),me(3,2,0)):(a.lerpVectors(i,o,.5),O&&f.lerpVectors(l,u,.5),I&&d.lerpColors(x,m,.5),N&&A.lerpVectors(y,M,.5),k&&R.lerpVectors(T,S,.5),me(0,1,3),me(3,1,2))):me(0,1,2)}}let Se=new Qe;return Se.setAttribute("position",new Xe(oe,3)),O&&Se.setAttribute("normal",new Xe(pe,3)),I&&Se.setAttribute("color",new Xe(Ee,3)),N&&Se.setAttribute("uv",new Xe(X,2)),k&&Se.setAttribute("uv1",new Xe(Q,2)),Se}};function C0(s){let{at:e,place:t,cyl:n,orb:i,box:r,wood:o,mesh:a,tube:c}=s,l=2189653,h=13015896,u=4333088,f=[-1,1];s.obstacle(-4.1,3.94,2.4,1.36,.115),e(-4.1,0,3.94,0,()=>{for(let _ of f)for(let y of f){let v=_*.946,M=y*.495;n(v,.351,M,.111,.076,.68,13342836,14,.19,0,"oak");for(let A of[.082,.395,.501])n(v,A,M,.106,.102,.035,h,18,.78);n(v,.039,M,.105,.115,.078,2365985),i(v,.183,M,.089,.113,.089,6500905,14,.31)}o(0,.549,0,2.247,.215,1.207,14132368);let p=new Wn;p.moveTo(-1.17,-.651),p.lineTo(1.17,-.651),p.lineTo(1.17,.651),p.lineTo(-1.17,.651),p.closePath();for(let _ of f){for(let y of[-1.067,0,1.067]){let v=_*.545,M=y?.072:.063,A=new Si;A.absarc(y,-v,M,0,Mt*2,!0),p.holes.push(A),a(new kt(M,M*.82,.106,20,1,!0),y,.718,v,1576732),n(y,.661,v,M,.047,.012,1051928),a(new $t(M+.003,.007,6,24).rotateX(Ke),y,.772,v,u);let w=y*1.029;r(w,.742,_*.634,.154,.122,.065,u,"",.015),r(w,.684,_*.657,.134,.028,.021,h,"",.006,0,.61);for(let T of f)i(w+T*.05,.752,_*.668,.007,.007,.005,h,8,.64)}o(0,.465,_*.611,2.258,.042,.041,15906192,.006),r(0,.587,_*.612,1.991,.008,.005,h),e(0,.554,_*.624,_<0?Mt:0,()=>{r(0,0,0,.324,.102,.022,h,"",.009,0,.61),ht(s,"rail",0,0,.012,.302,.088)});for(let y of f){o(y*.536,.762,_*.61,.921,.103,.116,[1.6,1.33,1.2],.01),r(y*.536,.783,_*.535,.926,.044,.049,l,"",.01),r(y*.536,.747,_*.667,.926,.011,.009,h,"",0,0,.65);for(let v of[.255,.51,.765])t(v*y,.815,_*.605,0,Mt/4,0,()=>r(0,0,0,.015,.003,.015,16777186))}o(_*1.12,.762,0,.119,.103,.93,[1.6,1.33,1.2],.011),r(_*1.045,.783,0,.049,.044,.936,l,"",.008),o(_*1.129,.464,0,.046,.041,1.21,14521990,.005),r(_*1.185,.72,0,.011,.025,.96,h,"",0,0,.58);for(let y of[-.269,0,.269])t(1.119*_,.815,y,0,Mt/4,0,()=>r(0,0,0,.015,.003,.015,16772550))}let x=new ol(.114,9).modify(new Fo(p,9).rotateX(-Ke));a(x,0,.771,0,2721385,"baize",(_,y,v)=>[.5+v.x/2.34,.5-v.z/1.302],.035);let g=[1,12,4,7,8,10,13,5,9,2,6,11,3,14,15],m=[16759828,2047160,12654887,6696582,15624214,1148498,8527414,1249049],d=0;for(let _=0;_<5;_++)for(let y=0;y<=_;y++){let v=-.354-.055*_,M=(y-_*.5)*.0628,A=g[d++],w=.77*A;e(v,.802,M,w,()=>{let T=m[(A-1)%8];i(0,0,0,.031,.031,.031,A>8?16773080:T,16,.44),A>8&&a(new $i(.0312,16,6,0,Mt*2,.931,1.28),0,0,0,T,"",null,.45),t(0,0,0,.24,0,.13,()=>{n(0,.0309,0,.011,.011,.002,16772564,12,.24),t(0,.0321,0,-Ke,0,0,()=>ht(s,"b"+A,0,0,0,.015,.015,.62))})})}i(.54,.802,-.046,.031,.031,.031,16774357,18,.41);for(let _ of f){let y=.364+_*.035;t(0,.784,y,0,_*.01,-Ke,()=>{for(let[v,M,A,w,T]of[[-.442,.561,.012,.015,5711403],[-.427,.239,.014,.015,2169126],[.268,.854,.006,.012,16109450],[.698,.026,.006,.006,16774100],[.716,.009,.006,.006,2386618]])n(0,v,0,A,w,M,T,10);for(let v of[-.723,-.67,-.551,-.302,-.186,-.158])n(0,v,0,.0156,.0156,.009,h,10,.5)})}e(.737,.83,.621,.17,()=>{r(0,0,0,.033,.032,.033,2049918,"",.003),r(0,.016,0,.03,.003,.03,4431066),n(0,.018,0,.008,.007,.001,1594234,9)})})}function I0({mesh:s,at:e,lamp:t}){e(-4.1,2.357,3.94,0,()=>{function a(h,u,f,p,x=3351601,g=.1,m=.24){s(h,u,f,p,x,"pendant",null,m,g)}let c=(h,u,f,p,x,g,m=3351601,d=.1)=>a(new hn(p,x,g),h,u,f,m,d),l=(h,u,f,p)=>{let x=new F(...h),g=new F(...u),m=x.clone().lerp(g,.5),d=new kt(f,f,x.distanceTo(g),7);d.applyQuaternion(new pt().setFromUnitVectors(new F(0,1,0),g.sub(x).normalize())),a(d,m.x,m.y,m.z,p,.18,.51)};for(let h of[-1,1]){c(h*.552,.559,0,.084,.078,.14,11763768);for(let u=0;u<7;u++){let f=new $t(.014,.0034,5,10).scale(1,1.68,1);u%2&&f.rotateY(Ke),a(f,h*.552,.293+u*.039,0,11763768,.32,.58)}a(new $i(.032,10,7),h*.552,.287,0,11763768,.23,.62)}c(0,.263,0,1.298,.031,.246,3351601),c(0,.28,0,1.193,.007,.182,11763768,.29),c(0,-.008,0,1.674,.027,.532),c(0,-.009,0,1.678,.008,.537,11763768,.6),c(0,-.024,0,1.602,.008,.443,16768136,1.63);for(let h of[-1,1]){for(let p of[-.805,.805])l([p,.002,h*.257],[p*.776,.263,h*.114],.012,3351601);let u=0;for(let[p,x,g]of[[.045,1872485,.82],[.058,3351601,.22],[.197,16768136,1.22],[.206,3351601,.24],[.26,1872485,.97]]){let m=M=>.26-M*.56,d=M=>.825-M*.729,_=new Qe,y=new Float32Array([-d(u),u,h*m(u),d(u),u,h*m(u),d(p),p,h*m(p),-d(p),p,h*m(p)]);_.setAttribute("position",new lt(y,3)),_.setAttribute("uv",new Xe([0,0,1,0,1,1,0,1],2)),_.setIndex([0,1,2,0,2,3]),_.computeVertexNormals(),a(_,0,0,0,x,g);let v=new Qe;v.setAttribute("position",new Xe([h*d(u),u,-m(u),h*d(u),u,m(u),h*d(p),p,m(p),h*d(p),p,-m(p)],3)),v.setAttribute("uv",_.attributes.uv.clone()),v.setIndex([0,1,2,0,2,3]),v.computeVertexNormals(),a(v,0,0,0,x,g),u=p}for(let p of[-4,-3,-2,-1,1,2,3,4]){let x=p*.17;l([x,0,h*.265],[x*.763,.261,h*.12],.0056,3351601),a(new hn(.068,.068,.008).rotateZ(Mt*.25).rotateX(-h*.51),x*.888,.126,h*.198,1872485,.82)}let f=(p,x,g,m)=>a(new Ao(p,28).rotateX(-h*.51),0,.124,h*x,g,m);f(.102,.202,11763768,.82),f(.091,.205,3351601,.32),f(.063,.209,16771240,1.29);for(let p of[-1,1])a(new $t(.019,.006,5,14).rotateX(-h*.51),0,.124+.02*p,h*(.215-.011*p),3351601,.22)}}),t(-4.1,2.261,3.94,16768670,2.53,3.93,.49,.69)}function P0(s){let{box:e,orb:t,tube:n,place:i,at:r,cyl:o,lamp:a}=s,c=11515854,l=14691138,h=2496563,u=1052448,f=16760628,p=16773317,x=[-1,1];r(-5.426,0,.052,0,()=>{for(let g of x)for(let m of x){let d=.68+.522*m;e(.345*g,.392,d,.059,.785,.061,c,"",.009,0,.66),e(.345*g,.092,d,.067,.072,.068,h),o(.345*g,.033,d,.024,.042,.066,c,14,.65)}e(0,1.396,.165,.873,.827,.252,h,"",.032),e(0,1.417,.295,.815,.719,.028,u,"",.012),ht(s,"score",0,1.486,.313,.755,.391,1.19);for(let g of x){e(0,1.486+g*.204,.317,.768,.012,.009,c,"",0,0,.58),e(g*.411,1.428,.296,.017,.681,.014,l,"",0,0,.1,.9);for(let m=0;m<12;m++)e(g*.242+(m-5.5)*.014,1.19,.311,.008,.109,.009,4601927);e(g*.319,.776,1.428,.12,.148,.036,u,"",.012)}ht(s,"comet",0,1.2,.315,.234,.101,.89),e(0,.819,.712,.827,.343,1.409,h,"",.025),ht(s,"flank",0,.86,1.422,.553,.109,.89),e(-.074,.731,1.43,.348,.116,.022,u,"",.009);for(let g of x)i(g*.416,.83,.724,0,g*Ke,0,()=>ht(s,"flank",0,0,0,1.326,.259,.77)),e(g*.399,1.025,.722,.046,.101,1.4,h,"",.009),e(g*.399,1.078,.722,.047,.012,1.4,c,"",.005,0,.8),e(g*.404,.836,1.414,.032,.366,.034,c,"",.006,0,.7),t(g*.423,.941,1.146,.017,.032,.032,l,12,.3,1),e(-.074+g*.071,.741,1.449,.067,.062,.016,l,"",.005,0,.1,1.3),e(-.074+g*.071,.743,1.459,.014,.042,.01,u);i(.321,.846,1.444,Ke,0,0,()=>{o(0,0,0,.041,.046,.059,c,18,.85),o(0,.062,0,.013,.013,.09,c,12,.68),t(0,.112,0,.033,.025,.033,l,12,.41)}),e(0,1.022,1.385,.788,.102,.094,u,"",.012),e(0,1.074,1.39,.797,.011,.09,c,"",.004,0,.66),r(0,1.003,0,0,()=>{i(0,0,.831,-Ke,0,0,()=>ht(s,"field",0,0,0,.742,1.099,.83,.24));for(let[g,m,d]of[[-.122,.547,l],[.065,.519,f],[-.025,.674,3323375]])o(g,.013,m,.052,.075,.022,u,20),o(g,.032,m,.045,.035,.025,p,16,.17,.92),o(g,.055,m,.067,.062,.019,c,24,.73),o(g,.068,m,.052,.056,.012,d,24,.3,1.6),o(g,.077,m,.028,.033,.008,p,18,.22,1.9);for(let g of x){let m=-.025+g*.229;for(let _=0;_<4;_++){let y=.742+_*.064;o(m-g*_*.031,.015,y,.021,.022,.024,u,12),o(m-g*_*.031,.029,y,.015,.017,.006,_%2?l:f,12,.22,1.87)}for(let _ of[0,.041])m=-.027+g*(.326-_),n([[m,.037,1.086],[m,.04,.898],[m,.099,.678],[m,.103,.49],[m-g*.08,.064,.376],[m-g*.235,.034,.376]],.006,c,7,.9);for(let[_,y]of[[.239,.399],[.292,.806],[.262,1.033],[.105,1.124],[.294,.523]]){let v=-.027+g*_;o(v,.027,y,.012,.017,.054,c,10,.72),t(v,.061,y,.015,.017,.015,4315647,9,.29,1.92)}let d=[[g*.263-.027,.036,.934],[g*.245-.027,.036,1.04],[g*.119-.027,.036,1.095]];n(d,.017,l,9,.19,1.25),n(d.map(([_,y,v])=>[_,y+.017,v]),.006,p,6,.25,.8),r(-.027+g*.201,0,1.136,g*.388,()=>{for(let[_,y,v]of[[.03,.029,l],[.041,.02,p]]){n([[0,_,0],[-g*.153,_,0]],y,v,10,.3,.58);for(let M of[0,-g*.153])t(M,_,0,y,y,y,v,10,.33,.58)}o(0,.065,0,.011,.011,.014,c,10,.73)})}n([[.31,.018,1.323],[.31,.018,.49],[.255,.018,.36],[.146,.018,.328]],.009,c,7,.74),t(.339,.026,1.134,.026,.026,.026,15001583,20,1);for(let g=0;g<5;g++)o(-.132+.054*g,.008,.949,.016,.018,.011,g%2?l:f,10,.1,1.6)}),a(0,1.226,1.08,16729688,2.16,2.54,.15,.85,.28),a(0,1.635,.42,16755953,1.22,1.95,.22,.64,.32)}),s.obstacle(-5.422,.736,.87,1.453)}function L0(s){let{place:e,at:t,cyl:n,orb:i,box:r,wood:o,face:a,obstacle:c,lamp:l}=s;C0(s),P0(s);let h=new Map([...s.batches].map(([u,f])=>[u,f.indices.length]));E0(s);for(let[u,f]of s.batches){let p=h.get(u)||0;f.indices.length>p&&(f.pc=[p,f.indices.length])}R0(s),t(-3.995,0,.085,0,()=>{r(0,.47,.411,.793,.93,.704,2170168,"",.026,.1),r(0,.058,.411,.805,.116,.717,Bt),r(0,1.41,.274,.792,.955,.46,2170168);for(let x of ot){let g=x*.401;r(g,1.373,.371,.04,1.048,.69,2168116,"",.018),e(.424*x,1.37,.37,0,x*Ke,0,()=>a(0,0,0,.634,.917,"game",16777215,.53,[503,241,183,250]));for(let[m,d,_]of[[.452,.77,.78],[1.396,.711,1.014]])r(g,m,d,.023,_,.018,16726872,"",.006,0,.11,.61);e(.401*x,.485,.4,0,x*Ke,0,()=>a(0,0,0,.639,.775,"cosmos",16777215,.45))}e(0,1.766,.619,.063,0,0,()=>{r(0,0,0,.827,.272,.326,Bt,"",.015),ht(s,"marquee",0,0,.165,.765,.214,1.24);for(let x of ot)r(0,x*.114,.17,.8,.009,.01,5475583,"",0,0,.22,1.36)}),e(0,1.299,.611,-.17,0,0,()=>{r(0,0,0,.774,.65,.094,Bt,"",.02),a(0,.01,.051,.654,.5,"demo",16777215,1.3);for(let x of ot)r(x*.338,.01,.052,.018,.529,.011,1119269),r(0,.01+x*.263,.052,.679,.019,.011,1314850)}),r(0,.914,.711,.89,.135,.504,2170168,"",.025),e(0,.982,.843,-Ke,0,0,()=>ht(s,"controls",0,0,0,.803,.211,.71));for(let x of ot){r(x*.41,.949,.837,.016,.071,.262,9342908,"",.004,0,.61),r(x*.398,.473,.768,.018,.769,.013,5475583,"",.004,0,.22,.78),r(x*.4,1.315,.719,.012,.598,.012,5475583,"",.003,0,.1,1.07);for(let g of[.747,.932])n(x*.39,.987,g,.006,.006,.007,13421774,8,.68);ht(s,"quarters",x*.067,.625,.82,.093,.033,1.23);for(let g of ot)i(x*.129,.49+g*.162,.818,.008,.008,.006,14540261,8,.86)}r(0,.916,.964,.86,.024,.013,16726872,"",0,0,.14,.83);for(let x of ot){let g=x*.206-.073;n(g,.99,.846,.058,.058,.016,Bt),n(g,1.027,.846,.011,.011,.094,14540269),i(g,1.081,.846,.034,.034,.034,x>0?5475583:16726872,14,.83,.59);for(let m=0;m<3;m++)n(g+.122+m*.051,.989,.834-m*.018,.025,.025,.013,986648,12),n(g+.122+m*.051,.994,.834-m*.018,.022,.022,.027,[16726872,16760119,5475583][m],12,.3,.63)}r(0,.48,.78,.308,.386,.071,Bt,"",.016);for(let x of ot)r(.067*x,.55,.819,.065,.078,.016,16726872,"",.008,0,.1,1.66),r(.067*x,.55,.83,.013,.048,.012,Bt),r(.067*x,.386,.819,.08,.05,.016,854798);l(0,1.287,.947,16732556,1.47,2.3,.26,.84,.257),l(0,1.955,.558,5650942,2.86,2.28,.21,.84,.26)}),c(-3.995,.571,.882,.965,.061);for(let u of[.24,1.541])o(-2.744,u,.089,.938,.096,.168);for(let u=0;u<8;u++)n(-3.089+.09*u,.962,.145,.01,.023,1.446,15644277,10),n(-3.089+.09*u,.526,.145,.021,.025,.477,u%2?5514033:3220272,10);for(let u=0;u<8;u++){let f=-3.089+.09*u;for(let p of[.323,.735,.766])n(f,p,.145,.026,.026,.014,_t,10,.52);n(f,1.684,.145,.011,.011,.034,16771006,10),n(f,1.703,.145,.011,.011,.006,2584227,10)}ht(s,"rail",-2.744,1.846,.031,.449,.138),c(-2.744,.096,1.82,.197),I0(s)}var Nr={x:0,y:1.375,z:.762,w:1.245,h:.915},ot=[-1,1],_t=13537860,Bt=2301222;function D0(s){let e=b0();return Ey(e),Ry(e),w0(e),L0(e),M0(e,s),e}function Ey({box:s,wood:e,tube:t,at:n,rand:i,place:r,mesh:o,face:a,cyl:c,orb:l,lamp:h,obstacle:u,hang}){let p=(g,m)=>{let d=g/m;for(let _=0;_<m;_++){let y=.98+i()*.65;e(-g/2+(_+.5)*d,1.49,-.052,d-.002,3,.097,[y,y*.86,y*.91],0,.095)}for(let _ of[.085,2.86])e(0,_,.035,g,.17,.07,12950148),e(0,_+.099,.046,g,.027,.08,16437676)};n(-1.7,0,0,0,()=>p(9.6,43)),n(3.1,0,3.6,-Ke,()=>p(7.2,32)),n(-6.5,0,3.6,Ke,()=>p(7.2,32)),n(-1.7,0,7.2,Mt,()=>p(9.6,43)),s(-1.7,-.052,3.6,9.7,.1,7.24,[6.5,3.98,3.34],"floor",0,.053,.003);for(let g=0;g<20;g++)e(-1.7,3.04,g*.36+.18,9.62,.12,.355,11835800,0,.15);for(let g=0;g<16;g++){let m=-6.38+g*.622;e(m,2.88,3.6,.107,.24,7.22,14988433,0,.15);for(let d of[.1,7.1])s(m,2.87,d,.112,.244,.108,Bt)}for(let g of[2.35,5.85])e(-1.7,2.775,g,9.6,.152,.174,12362131);n(-6.5,0,5.87,Ke,()=>{e(0,1.12,.05,1.22,2.24,.094,15189164);for(let g of ot){e(.65*g,1.16,.1,.103,2.32,.128);for(let[m,d]of[[.5,.66],[1.48,1.026]])e(.269*g,m,.118,.427,d,.052,12753539),e(.269*g,m,.145,.353,d-.074,.026,15784119)}e(0,2.26,.112,1.4,.13,.119);for(let g of[.31,1.07,1.93])c(.595,g,.13,.018,.018,.132,_t);s(-.49,1.01,.154,.09,.21,.03,_t),r(-.49,1.02,.176,Ke,0,0,()=>{c(0,0,0,.043,.047,.019,9725227,22,.67),c(0,.026,0,.019,.026,.042,_t,18,.81),l(0,.069,0,.054,.048,.054,_t,18,.79)});for(let g of[.928,1.094])l(-.49,g,.173,.006,.006,.004,7885346,9);s(-.49,.96,.171,.009,.021,.004,3151913),s(0,.015,.126,1.214,.03,.176,8410930,"",.006,0,.45),s(.841,1.068,.017,.09,.14,.03,14009767,"",.007);for(let g of[1.021,1.115])l(.841,g,.034,.004,.004,.002,6312769,8);s(.841,1.065,.036,.027,.052,.02,7103056),r(.841,1.068,.045,-.37,0,0,()=>s(0,0,0,.017,.045,.023,16772040))}),n(3.1,0,2.09,-Ke,()=>{e(0,2.28,.042,3.9,.762,.124,11970732);for(let g=0;g<4;g++){let m=(g-1.5)*.935;s(m,2.28,.109,.919,.598,.032,Bt);for(let d of ot)e(m+d*.45,2.28,.146,.025,.605,.04,10722451,.004),s(m,2.28+d*.28,.149,.89,.019,.039,2169894);s(m,2.28,.145,.014,.579,.02,1383466),hang(pane(g),()=>a(m,2.28,.131,.89,.57,"room",16777215,1))}e(0,1.91,.103,3.94,.07,.256);for(let g of[-1.33,0,1.33])h(g,2.3,.24,6790911,1.83,4.8,.6,.67)});function pane(g){let[m,d,_,y]=window.hubPosters.window,v=_/3.695;return[m+g*.935*v,d,.89*v,y]}function x(g,m,d,_,y,v){s(g,m,.016,d+.04,_+.04,.036,2430757),s(g,m,.035,d+.014,_+.014,.013,16768681),hang(v&&window.hubPosters[window.hubWalls[v]],()=>a(g,m,.044,d,_,y,16777215,.44,null,.1));for(let M of ot)for(let A of ot)l(g+M*(d/2-.017),m+A*(_/2-.017),.05,.008,.008,.006,_t,6)}n(3.1,0,0,-Ke,()=>{x(1.46,1.323,.693,.937,"splashBox"),x(2.31,1.323,.69,.94,"hall","rightMiddle"),x(5.88,1.47,1.21,.8,"peaks","rightWide")}),n(-6.5,0,6.5,Ke,()=>{x(2.51,1.6,.72,1.03,"splashBox","leftNear"),x(3.52,1.6,.72,1.03,"room","leftFar");for(let g of[1.59,4.49])s(g,1.87,.06,.14,.31,.09,Bt),t([[g,1.98,.1],[g,2.108,.198],[g,1.99,.26]],.023,_t),c(g,1.941,.26,.067,.138,.07,_t),l(g,1.84,.26,.062,.085,.062,[1,.61,.214],16,.01,7),h(g,1.83,.34,16751939,2.4,3.9,.18,.38,.61)}),n(0,0,7.19,Mt,()=>{x(0,1.52,1.76,.88,"sunset","backBig");for(let g of ot)x(1.454*g,1.54,.62,.89,g===1?"cosmos":"kitten",g===1?"backLow":"backHigh");x(4.384,1.63,1.58,.82,"race","backWide");for(let g of[-1.6,1.6,4.24])h(g,2.31,.6,16750935,2.8,4.5,.42)});for(let g of[-4.06,-1.57,.71])for(let m of[2.35,5.85])c(g,2.66,m,.075,.123,.08,Bt),c(g,2.615,m,.099,.099,.017,[1,.69,.35],16,0,4),h(g,2.495,m,16763798,m>3?3.46:2.52,4.29,.25,.83,.22)}function Ry(s){let{box:e,mesh:t,wood:n,tube:i,at:r,rand:o,place:a,face:c,cyl:l,orb:h,lamp:u,obstacle:f}=s,p=[1.86,1.584,1.421];f(0,.35,3.65,.7),n(0,1.07,.047,3.64,2.116,.07,9598329);for(let x of[.086,.742,2.06])n(0,x,.359,3.67,.085,.672,p,0,.052),n(0,x-.025,.692,3.697,.041,.029,16766645);for(let x of ot){for(let m of[1.778,1.09])n(x*m,1.093,.345,.069,1.965,.634,p,0,.072);n(x*1.43,.406,.56,.588,.582,.104),n(x*1.43,.406,.619,.462,.445,.031,14334616),h(x*1.225,.445,.664,.028,.028,.035,_t);for(let m of[1.182,1.584])n(1.43*x,m,.31,.62,.038,.568);for(let m of[-1,1])n(x*1.43,.406+m*.214,.651,.462,.023,.025,[2.34,1.66,1.18],.006),n(x*1.43+m*.223,.406,.65,.024,.418,.027,[2,1.57,1.18],.005);n(x*1.43,.406,.641,.409,.38,.021,[1.42,1.21,1.12],.007),e(x*.884,.811,.681,.061,.014,.006,_t,"",0,0,.65,.27);let g=.884*x;e(g,1.153,.444,.311,.731,.439,2168871,"",.027),e(g,1.153,.665,.301,.714,.019,2958119);for(let[m,d]of[[.971,.126],[1.246,.089],[1.434,.05]])a(g,m,.679,Ke,0,0,()=>l(0,0,0,d,d,.009,1051926,36,.24));for(let m of[.841,1.484])for(let d of ot)h(g+d*.118,m,.68,.009,.009,.006,_t,6)}for(let x of ot)for(let g=0;g<14;g++){let m=x*1.435+(g-6.5)*.0436;e(m,.971,.465,.041,.337,.226,1447205),a(m,.972,.58,0,0,Ke,()=>ht(s,"t"+g%8,0,0,0,.32,.036,.5))}for(let x of[0,1]){let g=1.32+x*.418;if(e(-1.432,g,.4,.587,.22,.43,Bt,"",.012),x){e(-1.432,g,.617,.575,.191,.013,12562336,"",.007,0,.57),e(-1.392,1.76,.628,.165,.047,.011,3155753,"",.004);for(let m=0;m<8;m++)e(-1.452+m*.0178,1.759,.637,.008,.011+.018*Math.abs(Math.cos(m*.6)),.008,16751676,"",0,0,.1,1.4);for(let m=0;m<4;m++)e(-1.458+.042*m,1.698,.632,.032,.012,.015,6707283,"",.003,0,.41)}else{e(-1.432,g,.617,.571,.193,.016,2499115,"",.006,0,.26),e(-1.563,1.352,.634,.241,.07,.013,5785937,"",.005,0,.24),e(-1.563,1.352,.643,.203,.039,.009,1380120);for(let m of ot)h(-1.563+m*.06,1.352,.648,.014,.014,.006,11045212,10,.41);e(-1.298,1.352,.629,.179,.052,.009,1116441);for(let m=0;m<7;m++)e(-1.365+m*.022,1.352,.636,.015,.012,.005,16751127,"",0,0,.1,1.87);h(-1.674,1.26,.64,.012,.012,.007,16727069,12,.3,2)}}e(-1.43,1.907,.46,.593,.147,.32,2234659),ht(s,"wood",-1.31,1.273,.637,.194,.03,.71),r(0,.13,.012,0,()=>{e(0,.122,.399,.553,.192,.453,11642814,"",.032),e(0,.238,.397,.446,.069,.312,13945302,"",.016),e(0,.273,.366,.34,.014,.075,3549491,"",.006);for(let x of ot){e(x*.197,.011,.423,.065,.032,.268,1842223),e(x*.115,.113,.614,.142,.07,.043,2102566,"",.011),e(x*.115,.113,.631,.094,.056,.026,5456223,"",.007),e(x*.171,.28,.486,.069,.019,.068,8605848,"",.006);for(let g=0;g<4;g++)e(x*.217,.073+.012*g,.624,.045,.006,.005,6905451)}e(0,.365,.365,.273,.195,.046,9536157,"",.012),ht(s,"console",0,.179,.626,.183,.035,.65),ht(s,"cartridge",0,.37,.389,.22,.142,.95),e(0,.149,.624,.51,.004,.005,7760001),h(-.217,.179,.625,.009,.009,.007,16724036,10,.25,3),e(0,.279,.497,.095,.016,.059,10392232,"",.004);for(let x=0;x<12;x++)e((x-5.5)*.027,.239,.221,.013,.057,.005,6442861)});for(let x of ot)i([[.114*x,.243,.683],[.114*x,.223,.751],[.12*x,.15,.768],[.123*x,.054,.806],[.135*x,.012,.933],[.18*x,.011,1.162],[.15*x,.011,1.54]],.0051,1512487,8);for(let x=0;x<2;x++)for(let g=0;g<4;g++){let m=1.236+.408*x+.047*g;e(1.447,m,.389,.46,.044,.32,g%2===1?4799557:2170413),ht(s,"t"+(g+4*x),1.447,m,.551,.449,.038,.54)}e(0,1.378,.424,1.431,1.183,.615,3156019,"",.081),e(0,1.401,.722,1.313,1.006,.058,1314843,"",.028),h(.558,.839,.739,.009,.009,.006,4652935,8,.01,3);for(let x of ot){n(.342*x,.41,.378,.046,.586,.601,[1.7,1.35,1.2]);for(let g=0;g<12;g++){let m=g+(x>0?5:0),d=.389+m*9%5*.009,_=.502+m*3%5*.009,y=(.414+g*.0553)*x,v=[2957648,15761715,2111344,11940418,3755937,16763235,1844545,9647676][m%8];e(y,.129+d/2,_-.122,.053,d,.246,v,"",.004,0,.28,.19),a(y,.129+d/2,_+.002,0,0,Ke,()=>ht(s,"t"+m%8,0,0,0,d-.048,.046,.75)),e(y,.15,_+.002,.039,.012,.002,_t,"",0,0,.15,.37)}}for(let x of[-.727,0,.727])l(x,.69,.57,.06,.069,.022,16768928,14,.1,4),u(x,.628,.626,16758866,.94,1.12,.103,.49,.132);for(let x of[-1.43,1.43]){for(let g of[1.182,1.584,2.066])u(x,g-.109,.564,16756583,.23,.762,.182,.87),n(x,g-.008,.611,.634,.046,.035,[1.97,1.561,1.43],.009);for(let g of[-1,1])n(x+g*.334,1.362,.67,.035,1.294,.022,[2.38,1.91,1.68],.007)}for(let x of[.101,.759,2.08])n(0,x,.703,3.709,.035,.043,[2.2,1.85,1.57],.013),n(0,x-.03,.701,3.701,.014,.04,[1.35,1.1,1],.006);u(-1.81,2.451,1.52,16757340,1.84,2.28,.19,.62),u(1.785,1.682,1.144,16752200,.82,1.69,.16,.7),c(0,2.436,.502,1.835,.579,"neon",16777215,1),u(-.338,2.448,.38,16717679,3.61,2.2,.32,.55),u(.397,2.316,.285,3959039,3.54,2.3,.32,.43),u(0,1.42,.891,7836927,3.66,4.41,.61,.4);for(let[x,g,m]of[[-1.38,.243,"marc"],[-1.674,.21,"ari"],[-1.09,.181,"bax"]]){for(let[d,_,y,v]of[[2.116,1,.025,Bt],[2.13,.97,.008,_t],[2.151,.93,.036,3151398],[2.174,.94,.014,_t]])e(x,d,.461,g*_,y,.17*_,v,"",.004,0,v===_t?.81:.3);ht(s,m,x,2.15,.545,g*.8,.031,.87,.21)}u(-1.4,2.543,1.02,16766355,.521,1.21,.148,.68),u(-1.55,2.47,.174,16749363,.499,.92,.14,.68),h(1.224,2.204,.426,.184,.108,.098,10243116,24),e(1.224,2.112,.426,.253,.019,.143,4267297,"",.005);for(let x of ot)a(1.224+x*.112,2.204,.426,0,0,Ke,()=>{t(new kt(.088,.082,.018,22,1,!0).scale(1,1,.913),0,0,0,16773079)});i([[1.149,2.252,.504],[1.224,2.26,.511],[1.299,2.252,.504]],.004,3413793,5);for(let x=-3;x<=3;x++)i([[1.224+x*.017,2.241,.516-x*x*9e-4],[1.224+x*.017,2.273,.505-x*x*9e-4]],.0036,16771015,6);u(1.12,2.46,.936,16757847,.87,1.22,.21,.58)}var Zn=s=>{let e=window.tape[s];delete window.tape[s];if(e instanceof Uint8Array)return e;let t=e.join("");if(Uint8Array.fromBase64)return Uint8Array.fromBase64(t);let n=atob(t),i=new Uint8Array(n.length);for(let r=0;r<i.length;r++)i[r]=n.charCodeAt(r);return i};function Zt(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function on(s,e=!1){let t=new Ki(s.canvas);return t.colorSpace=vt,e&&(t.wrapS=t.wrapT=Hn),t.anisotropy=4,t}function Cy(s){let e=Zt(1024,1024);e.fillStyle="#681e31",e.fillRect(0,0,1024,1024);let t=["#c99057","#1c2542","#dfab70","#2a364a","#a7482e","#c48853","#802c30"];function n(r,o,a,c,l=8){e.beginPath();for(let h=0;h<=2*l;h++){let u=h*Math.PI/l,f=a*(h%2?.68:1);e.lineTo(r+f*Math.sin(u),o+f*Math.cos(u))}e.fillStyle=c,e.fill()}function i(r,o,a){n(r,o,a,"#282640"),n(r,o,a*.83,"#c58957"),n(r,o,a*.58,"#852c24"),n(r,o,a*.38,"#21273c",4),n(r,o,a*.14,"#ffdfa6",4)}for(let r=0;r<29;r++)for(let o=0;o<29;o++){let a=r*36+8,c=o*36+8;(r+o)%2===0?i(a,c,17):n(a,c,7,"#e3a777",4)}i(512,512,340);for(let r=0;r<16;r++)i(512+Math.sin(r*Math.PI/8)*219,512+Math.cos(r*Math.PI/8)*219,39);for(let[r,o,a]of[[8,16,1],[23,12,0],[54,51,1],[87,16,0],[106,18,3],[120,5,5]])e.strokeStyle=t[a],e.lineWidth=o,e.strokeRect(r,r,1024-2*r,1024-2*r);for(let r=0;r<4;r++){for(let o=53;o<990;o+=42)i(o,54,22),n(o,105,6,t[0],4);e.translate(1024,0),e.rotate(Math.PI/2)}{let r=e,o=r.canvas.width,a=r.getImageData(0,0,o,o),c=a.data,l=48732;for(let h=0;h<o*o;h++){l=Math.imul(1664525,l)+1013904223|0;let u=.96+.18*l/2147483648+.08*Math.sin(h*2.1)+.05*(Math.floor(h/o)%2);for(let f=0;f<3;f++)c[h*4+f]*=u}r.putImageData(a,0,0)}s.rug=on(e),s.blanket=Iy(),s.pillow=Py()}async function N0(){let s={},e={oak:"dark_wood_Diffuse",worn:"wood_table_worn_Diffuse",cord:"ribbed_corduroy",floor:"dirty_carpet",...Object.fromEntries(["game","castle","vertical","room","cosmos","ball","treasure","sunset","posters",...window.hubCovers,...window.hubGames.some(f=>f.id==="park")?["splash",...Array.from({length:11},(f,p)=>"duck"+p)]:[]].map(f=>[f,f]))};await Promise.all(Object.entries(e).map(async([f,p])=>{let x=p==="vertical",g=URL.createObjectURL(new Blob([Zn(p+(x?".webp":".jpg"))],{type:"image/webp"})),m=await new Ei().loadAsync(g);URL.revokeObjectURL(g),m.colorSpace=vt,m.wrapS=m.wrapT=Hn,m.anisotropy=4,s[f]=m})),Cy(s);let t=Zt(512,683);t.drawImage(s.vertical.image,0,0,941,1255,0,0,512,683),s.splashBox=on(t);let n=Zt(256,256);n.fillStyle="#eee9e3",n.fillRect(0,0,256,256);for(let f=0;f<256;f+=4)for(let p=0;p<256;p+=4)n.fillStyle=(p+f)%8?"#c6c8cb":"#fffcfb",n.fillRect(p+f/4%2,f,2,3);s.knit=on(n,!0);let i=Zt(1024,576);i.fillStyle="#ffffff",i.fillRect(0,0,1024,576);let r=i.getImageData(0,0,1024,576),o=987469;for(let f=0;f<1024*576;f++){o=Math.imul(1664525,o)+1013904223>>>0;let p=221+28*o/4294967296+4*(f%2);r.data[4*f]=r.data[4*f+1]=r.data[4*f+2]=p}i.putImageData(r,0,0),i.translate(512,288),i.scale(1024/2.34,576/1.302);function a(f,p,x){let g=i.createRadialGradient(f,p,.001,f,p,x);g.addColorStop(0,"#130b17dc"),g.addColorStop(.48,"#15091580"),g.addColorStop(1,"#11081300"),i.fillStyle=g,i.fillRect(f-x,p-x,x*2,x*2)}for(let f=0;f<5;f++)for(let p=0;p<=f;p++)a(-.354-.055*f,(p-f*.5)*.0628,.041);a(.54,-.046,.041);for(let f of[-1,1])for(let p=-.71;p<=.71;p+=.024)a(p,.364+f*(.035-p*.01),.015);s.baize=on(i);let c=Zt(384,288);c.scale(.4,.4),s.demo=on(c),s.demo.generateMipmaps=!1,s.demo.minFilter=Nt,s.demo.userData.display=c;let l=Zt(1672,941);v0(l),s.print=on(l);let h=Zt(840,274);h.drawImage(s.room.image,630,0,416,135,0,0,840,274);let u=h.getImageData(0,0,840,274);for(let f=0;f<u.data.length;f+=4){let p=u.data,x=p[f],g=p[f+1],m=p[f+2];p[f+3]=f/4<840*19?0:Math.min(255,Math.max(0,Math.max(x-158,m-137,g-85))*2.94)}for(let f=0;f<840*40;f++)u.data[4*f+3]*=xt.smoothstep(f/840,41,52);return h.putImageData(u,0,0),s.neon=on(h),s}var zs={seatLoad:{value:new ce},sitter:{value:Je(0,2,0)},controller:{value:Je(.155,.489,2.849)},bootL:{value:Je()},toeL:{value:Je()},bootR:{value:Je()},toeR:{value:Je()},player:{value:Je(0,0,5)},spill:{value:Je(.07,.23,.95)}};function hangPosters(s,e){let t={key:"posters",positions:[],normals:[],uv:[],colors:[],surface:[],indices:[],lit:[]},n=0;for(let i of s.values()){i.lit=e.subarray(n,n+=i.colors.length);for(let{from:r,to:o,spot:a}of i.hung||[]){let c=t.positions.length/3-r;for(let u=r;u<o;u++){for(let f of["positions","normals","colors","lit"])for(let p=0;p<3;p++)t[f].push(i[f][u*3+p]);t.uv.push(a[0]+i.uv[u*2]*a[2],a[1]+i.uv[u*2+1]*a[3]),t.surface.push(i.surface[u*2],i.surface[u*2+1])}let l=0,h=i.pc;i.indices=i.indices.filter((u,f)=>{let p=u>=r&&u<o;return p&&(t.indices.push(u+c),h&&f<h[0]&&l++),!p}),h&&(i.pc=[h[0]-l,h[1]-l])}i.indices.length||s.delete(i.key)}return s.set("posters",t),n}function U0(s,e){let t=y0(s),{batches:n,halos:i,solid:r}=D0(Zn("furniture.bin")),o=Zn("illum.bin"),a=hangPosters(n,o);for(let[w,T]of n){let b=new Qe,S=(L,O,I)=>b.setAttribute(L,new Xe(O,I));S("position",T.positions,3),S("normal",T.normals,3),S("uv",T.uv,2),S("surface",T.surface,2),b.setIndex(T.indices);let R=new Float32Array(T.colors);for(let L=0;L<R.length;L++){let O=(T.lit[L]/83)**2,I=T.surface[Math.floor(L/3)*2+1];R[L]*=O*(1-Math.min(I,1))+I}if(S("color",R,3),w==="floor"){let{position:L,uv:O}=b.attributes;for(let I=0;I<L.count;I++){let N=L.getX(I),k=L.getZ(I),z=N<-6.54?-12:N>3.14?12:0,W=k<-.01?-12:k>7.21?12:0;L.setXYZ(I,N+z,L.getY(I),k+W),O.setXY(I,O.getX(I)+z/2.53,O.getY(I)-W/2.53)}}let U=new Ct({map:e[w]||null,vertexColors:!0,side:["blanket","pendant","shade",""].includes(w)?Yt:yn});U.customProgramCacheKey=()=>["cord","pendant","shade","oak","floor","rug"].includes(w)?w:"general",U.onBeforeCompile=L=>{Object.assign(L.uniforms,zs),L.vertexShader=`uniform vec2 seatLoad; uniform vec3 sitter;attribute vec2 surface;varying vec3 wp; varying vec3 sn;varying vec2 sp;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          ${w==="cord"?`
          if(position.y>.34 && position.y<.51 && abs(position.x)<.335 && position.z>3.8 && position.z<4.58) {
            vec2 v=position.xz-sitter.xz;
            float load=mix(seatLoad.x,seatLoad.y,smoothstep(-.078,.078,v.x));
            v=vec2(abs(v.x)-.106,v.y+.054);
            transformed.y-=load*smoothstep(.34,.48,position.y)*exp(-47.*v.x*v.x-15.*v.y*v.y);
          }`:""}
          wp=transformed;sn=normal;sp=surface;`),L.fragmentShader=`uniform vec3 bootL,bootR,toeL,toeR;
         // The sole casts a short shadow from heel to toe. The two ends
         // lift independently, so the shadow follows the weight transfer.
         float bootShadow(vec3 floorP,vec3 ankle,vec3 toe){
            vec2 axis=toe.xz-ankle.xz;
            float t=clamp(dot(floorP.xz-ankle.xz,axis)/max(dot(axis,axis),.0001),-.13,1.34);
            vec2 off=floorP.xz-ankle.xz-t*axis;
            float h=max(.0,mix(ankle.y-.154,toe.y-.063,clamp(t,0.,1.))-floorP.y);
            float d2=dot(off,off);
            float blur=.067+h*.53;
            return 1.-(.68*exp(-d2/(blur*blur))+.18*exp(-45.*d2))*exp(-h*16.);
         }
         uniform vec3 player,spill,sitter,controller; varying vec3 wp; varying vec3 sn; varying vec2 sp;
`+L.fragmentShader.replace("#include <opaque_fragment>",`
     // Cut away the wall facing the lens, never the back of the sofa.
     vec3 eye=cameraPosition;
     ${w==="pendant"?`
     vec2 dLamp=max(abs(eye.xz-vec2(-4.10,3.94))-vec2(.84,.27),0.);
     if(dot(dLamp,dLamp)<1.56)discard;
     `:""}
     ${w==="floor"?`
     // Blend out the tiling of the patterned carpet in the aisle. Retain
     // the fine fibres and the lighting baked into the floor vertices.
     vec3 pile=texture2D(map,vMapUv.yx*.66+vec2(.32,.19)).rgb;
     outgoingLight=mix(outgoingLight,vColor.rgb*(vec3(.027,.037,.055)+pile*.47),.46);
     `:""}
     if (wp.y>0.0) {
       if ((eye.z>6.98&&wp.z>6.992)||(eye.z<.21&&wp.z<.21)||
           (eye.x>2.81&&wp.x>2.82)||(eye.x< -6.19&&wp.x< -6.19))discard;

       if(eye.z<.82&&eye.x< -1.76&&wp.x> -3.26&&wp.x< -1.827&&wp.z<1.42&&wp.y<.32)discard;
       if(eye.z<.92 && wp.z<.835 && abs(wp.x)<1.849) discard;
       if(eye.z<1.085 && wp.z<1.071 && wp.x< -3.52 && wp.x> -4.47) discard;
       if(eye.z<1.46 && wp.z<1.56 && wp.x< -4.88) discard;
     }
     vec3 n=normalize(sn),v=normalize(cameraPosition-wp);
     float k=1.-min(1.,sp.y);
     vec3 t=vec3(0.,1.45,.97)-wp;
     float d=dot(t,t);
     vec2 neon=wp.xy-vec2(0.,2.42);
     vec3 pink=vec3(.21,.006,.047),blue=vec3(.014,.064,.23);
     outgoingLight+=k*mix(pink,blue,smoothstep(-.29,.29,neon.x))*.75*exp(-dot(neon*vec2(1.36,4.),neon*vec2(1.36,4.))-wp.z*wp.z*2.);
     outgoingLight+=spill*(.023+outgoingLight*.59)*max(dot(n,normalize(t)),0.)/(.64+d)*k;
     vec3 r=reflect(-v,n);
     vec3 lt=vec3(1.64,1.25,4.29)-wp;
     float a=pow(max(0.,dot(r,normalize(lt))),24.)/(.28+dot(lt,lt));
     float b=pow(max(0.,dot(r,normalize(t))),12.)/(.45+d);
     vec3 sky=vec3(2.94,2.29,1.8)-wp;
     float l=pow(max(0.,dot(r,normalize(sky))),13.)/(.4+dot(sky,sky));
     outgoingLight+=sp.x*(.013+2.4*(a*vec3(1.,.44,.15)+l*vec3(.12,.32,1.)+b*spill));
     // Convex trim and brushed metal pick up the warm lamp and blue window.
     vec3 hw=normalize(vec3(-.51,.712,.52)+v);
     vec3 hb=normalize(vec3(.822,.22,.339)+v);
     float facet=pow(max(0.,dot(hw,n)),44.);
     float cool=pow(max(0.,dot(hb,n)),53.);
     float metal=smoothstep(.34,.7,sp.x);
     // The small trophies have a satin finish. Preserve silhouette detail
     // under the two neon tubes and keep the metal from blowing out.
     if(wp.y>2.17&&wp.z<.59&&wp.x<-.957&&wp.x> -1.81&&metal>.82){
       outgoingLight*=vec3(.88,.80,.63)*(.66+.36*max(n.y,0.)+.32*max(n.z,0.));
       facet*=.36;cool*=.254;
     }
     outgoingLight*=1.-metal*.37;
     outgoingLight+=k*sp.x*(.37+metal*3.2)*(vec3(1.,.761,.443)*facet+vec3(.34,.53,1.)*cool);
     if(wp.z<.802&&wp.y<2.16&&abs(wp.x)<1.88){
       float h=(exp(-12.*abs(wp.y-1.996))+exp(-14.*abs(wp.y-.624)))*(1.-smoothstep(.58,.789,wp.z));
       outgoingLight+=k*h*vec3(1.,.38,.075)*(.05+outgoingLight*.76);
     }
     vec3 leg=wp-player;
     outgoingLight*=1.-.56*exp(-dot(leg.xz,leg.xz)*4.8-leg.y*leg.y*2.);
     outgoingLight=outgoingLight/(vec3(1.)+.105*outgoingLight);
     // Warm practical pools, cooler blue window bounce and contact at wall trim.
     float damp=min(min(abs(wp.x+6.5),abs(wp.x-3.10)),min(abs(wp.z),abs(7.2-wp.z)));
     float contact=1.-.68*exp(-abs(wp.y)*2.5-damp*2.8);
     outgoingLight*=mix(1.,contact,k);
     outgoingLight*=mix(vec3(1.),vec3(.90,.94,1.),k);
     ${w==="cord"?`
     vec3 seatDelta=wp-sitter;
     outgoingLight*=1.-.85*exp(-dot(seatDelta.xz,seatDelta.xz)*10.-pow(abs(seatDelta.y+.1),2.)*30.);
     float s=vMapUv.x*53.;
     float rib=0.5+0.5*cos(6.2831853*s);
     float strips=pow(rib,.55);
     float shading=mix(.56+.59*strips,.92,smoothstep(.17,.52,fwidth(s)));
     float yoke=.79+.48*max(0.,dot(n,normalize(vec3(.09,.92,-.27))));
     if(wp.z>3.55 && abs(wp.x)<1.38){
       float tufts=length(vec2(mod(wp.x+.3315,.663)-.3315,wp.y-.838));
       float grove=exp(-tufts*tufts*173.)*max(0.,-n.z);
       yoke*=1.-.71*grove;
       yoke+=.14*max(0.,n.x)+.17*max(0.,-n.z);
       if(wp.z>4.74){
         float joinDist=length(max(abs(wp.xy-vec2(0.,.615))-vec2(.984,.245),vec2(0.)))-.084;
         yoke*=1.-.6*exp(-abs(joinDist)*133.)+.23*exp(-abs(joinDist-.012)*202.);
       }
     }
     outgoingLight*=yoke;
     outgoingLight=outgoingLight*shading + vec3(.084,.033,.012)*pow(1.-abs(dot(n,v)),3.);
     `:""}
     ${w==="floor"||w==="rug"?`
     outgoingLight*=bootShadow(wp,bootL,toeL)*bootShadow(wp,bootR,toeR);
     vec2 overhang=abs(wp.xz-vec2(-1.7,3.6))-vec2(4.8,3.6);
     float over=max(overhang.x,overhang.y);
     outgoingLight*=mix(vec3(1.),vec3(.13,.142,.19),smoothstep(-.18,1.15,over));
     vec2 cab=max(vec2(0.),abs(wp.xz-vec2(.0,.33))-vec2(1.795,.32));
     outgoingLight*=(1.-.84*exp(-dot(cab,cab)*10.5));
     vec2 soff=max(vec2(0.),abs(wp.xz-vec2(.0,4.31))-vec2(1.19,.43));
     vec2 tab=max(vec2(0.),abs(wp.xz-vec2(0.,2.5))-vec2(.68,.26));
     vec2 pool=max(vec2(0.),abs(wp.xz-vec2(-4.1,3.94))-vec2(.96,.49));
     vec2 den=wp.xz-vec2(-2.698,.773);
     outgoingLight*=(1.-.88*exp(-dot(den,den)*7.1));
     if(eye.z<=5.30){
     vec2 pad=max(abs(wp.xz-vec2(-2.395,6.688))-vec2(.88,.274),0.);
     vec2 chair=wp.xz-vec2(-1.63,5.774);
     vec2 board=vec2(abs(abs(wp.x+2.395)-.939),max(abs(wp.z-6.71)-.353,0.));
     float deskEdge=exp(-dot(board,board)*139.);
     outgoingLight*=(1.-.76*deskEdge)*(1.-.51*exp(-dot(chair,chair)*34.));
     outgoingLight*=(1.-.73*exp(-dot(pad,pad)*11.))*(1.-.62*exp(-dot(chair,chair)*7.5));
     }
     vec2 bag=wp.xz-vec2(2.232,1.08);
     outgoingLight*=(1.-.86*exp(-dot(bag,bag)*3.3));
     outgoingLight*=(1.-.87*exp(-dot(soff,soff)*17.))*(1.-.67*exp(-dot(tab,tab)*12.))*(1.-.66*exp(-dot(pool,pool)*5.));
     `:""}
     ${w==="oak"?`
     if(abs(wp.y-.466)<.009 && abs(wp.x)<.84 && abs(wp.z-2.5)<.414){
        vec2 p=wp.xz-vec2(.546,2.509);
        vec2 picked=max(vec2(0.),abs(wp.xz-controller.xz)-vec2(.088,.025));
        outgoingLight*=1.-.86*exp(-dot(picked,picked)*746.-abs(controller.y-.489)*18.);
        vec2 pizza=max(vec2(0.),abs(mat2(.989,.149,-.149,.989)*p)-.208);
        vec2 gameCase=max(vec2(0.),abs(wp.xz-vec2(-.111,2.376))-vec2(.068,.092));
        vec2 bowl=wp.xz-vec2(-.563,2.505);
        vec2 soda=wp.xz-vec2(.233,2.333);
        vec2 pad=max(vec2(0.),abs(wp.xz-vec2(-.318,2.627))-vec2(.084,.014));
        outgoingLight*=(1.-.71*exp(-dot(pizza,pizza)*602.))*(1.-.76*exp(-dot(gameCase,gameCase)*1800.));
        outgoingLight*=(1.-.82*exp(-dot(bowl,bowl)*68.))*(1.-.85*exp(-dot(soda,soda)*314.))*(1.-.707*exp(-dot(pad,pad)*640.));
     }
     `:""}
     ${w==="shade"?`
     float ht=wp.y-1.239;
     float rib=cos(45.*atan(wp.z-4.315,wp.x-1.637));
     outgoingLight=vec3(1.,.46,.09)*(.876+.15*rib-.27*n.x)+vec3(1.45,.69,.23)*exp(-ht*ht*94.);
     outgoingLight*=1.-.54*smoothstep(.14,.18,abs(ht));
     `:""}
     #include <opaque_fragment>`)},w==="neon"&&(U.transparent=!0,U.depthWrite=!1),t.add(b,U,w,T.pc),n.delete(w)}if(a!==o.length)throw Error("Rebake illumination for these room meshes");let c=new Ct({map:e.oak,color:7425100}),l=new wt(36,3.2),h=l.attributes.uv;for(let w=0;w<h.count;w++)h.setXY(w,h.getY(w)*3,h.getX(w)*34);for(let[w,T,b]of[[-1.7,-.12,0],[-1.7,7.32,Math.PI],[-6.62,3.6,Math.PI/2],[3.22,3.6,-Math.PI/2]]){let S=new it(l,c);S.position.set(w,1.5,T),S.rotation.y=b,s.add(S)}let u=new wt(36,36).rotateX(Math.PI/2);for(let w=0;w<u.attributes.uv.count;w++)u.attributes.uv.setXY(w,u.attributes.uv.getX(w)*34,u.attributes.uv.getY(w)*34);let f=new it(u,c);if(f.position.set(-1.7,3.04,3.6),s.add(f),a!==o.length)throw new Error("The lighting and furniture are out of sync.");let p=Zt(128,128),x=p.createRadialGradient(64,64,0,64,64,64);for(let[w,T]of[[0,.65],[.12,.31],[.41,.079],[1,0]])x.addColorStop(w,"rgba(255,255,255,"+T+")");p.fillStyle=x,p.fillRect(0,0,128,128);let g=on(p);for(let{p:w,color:T,glow:b}of i){let S=new xo(new mr({color:T,map:g,transparent:!0,depthWrite:!1,blending:Wo,opacity:.56}));S.position.fromArray(w),S.scale.setScalar(b),s.add(S)}let m=Zt(256,64),d=on(m),_=new it(new wt(.564,.124),new Ct({map:d}));_.position.set(-1.43,1.909,.624),s.add(_);let y=-1,v=new Qe,M=[];for(let w=0;w<207;w++)M.push(.001,0,0,0,0,0);v.setAttribute("position",new Xe(M,3));let A=new bs(v,new Zi({color:13493247,transparent:!0,opacity:.53}));return A.frustumCulled=!1,s.add(A),{solid:r,uniforms:zs,cull:t.cull,hitSeat:t.hitSeat,update(w,T,b){if(b&&(b.L_Foot.getWorldPosition(zs.bootL.value),b.R_Foot.getWorldPosition(zs.bootR.value),b.L_ToeBase.getWorldPosition(zs.toeL.value),b.R_ToeBase.getWorldPosition(zs.toeR.value)),zs.player.value.copy(T),!(w-y<.066)){y=w;for(let S=0;S<207;S++){let R=2.54-(w*(.062+S%10*.021)+S*.12352)%.523,U=.271+S*.017611;v.attributes.position.setXYZ(S*2,2.964,R,U),v.attributes.position.setXYZ(S*2+1,2.965,R-.009-.005*(S%4),U+.001)}v.attributes.position.needsUpdate=!0,m.fillStyle="#110e13",m.fillRect(0,0,256,64);for(let S=0;S<22;S++){let R=5+3*Math.cos(w*4+S*.41)+1.9*Math.sin(w*5+S*2.7);for(let U=0;U<R;U++)m.fillStyle=U>7?"#ff9359":U>5?"#ffec42":"#a3f441",m.fillRect(8+S*11,57-U*5,8,3.5)}d.needsUpdate=!0}}}}function Iy(){let s=Zt(768,1024),e=["#a02d16","#f1ba78","#471319","#97261b","#e28132","#29203a","#151b2b","#ffdfa6","#942a17","#64171c","#f4aa51","#392230","#11152a","#f2d6a0","#96231b","#621626"],t=n=>Math.sin(n*44071.4)*.5+.5;for(let n=0;n<96;n++){s.fillStyle=e[Math.floor(n/6)],s.fillRect(n*8,0,8,1024);for(let i=-1;i<103;i++)for(let r of[-1,1]){let o=n*8+4+r*2,a=10*i+2*(n%2);s.save(),s.translate(o,a),s.rotate(.31*r),s.fillStyle="rgba(17,4,11,.53)",s.fillRect(-2.3,-5.8,4.6,11.5),s.fillStyle=e[Math.floor(n/6)],s.beginPath(),s.ellipse(0,.07,1.87,5.25,0,0,Math.PI*2),s.fill(),s.fillStyle="rgba(255,212,170,"+(.12+t(n*103+i)*.2)+")",s.fillRect(-.9,-3.9,1.2,6.2),s.restore()}}return on(s)}function Py(){let s=Zt(512,512);s.fillStyle="#242039",s.fillRect(0,0,512,512);for(let n=0;n<512;n+=3)s.fillStyle="#eedbe30c",s.fillRect(0,n,512,1),s.fillStyle="#0a051966",s.fillRect(n,0,1,512);let e=["       x","      x ","     x  ","     x  ","    x   ","    x  o","    x o ","    x o ","    x  o","    x   ","   xx   ","  x x   "," x  x   "," x  x   ","x   xxxx","x  xx   ","xxx  oo ","x     oo","      oo","       o","       o"],t=14;s.save(),s.translate(258,258),s.rotate(.187),s.lineCap="round";for(let n of[-1,1])for(let i=0;i<e.length;i++)for(let r=0;r<8;r++){let o=e[i][r];if(o===" ")continue;let a=(7.5-r)*t*n,c=(i-10)*t;for(let l of[-1,1])s.strokeStyle="#110b18",s.lineWidth=7,s.beginPath(),s.moveTo(a-5,c-l*5+1),s.lineTo(a+5,c+l*5+1),s.stroke(),s.strokeStyle=o==="x"?"#ffcf90":"#ff9139",s.lineWidth=5.5,s.stroke(),s.strokeStyle="#fff3be",s.lineWidth=1.6,s.stroke()}return s.restore(),on(s)}function O0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Qe,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=F0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][f]);let x=F0(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function F0(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new lt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let x=0;x<t;x++){let g=h.getComponent(f,x);a.setComponent(f+u,x,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function $h(s,e){if(e===bh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Er||e===Jo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Er)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Fr=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ri.extractUrlBase(e);o=Ri.resolveURL(l,this.path)}else o=Ri.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Mr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===H0){try{o[et.KHR_BINARY_GLTF]=new yu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Au(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new nu;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new vu(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new Mu;break;case et.KHR_MESH_QUANTIZATION:o[u]=new bu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Ly(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new De(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Xt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new oi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Es(h),l.distance=u;break;case"spot":l=new Vo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},nu=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let i=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(i)}},iu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(a,a)}return Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],Xt),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},mu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},gu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},xu=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},_u=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Dn.TRIANGLES&&l.mode!==Dn.TRIANGLE_STRIP&&l.mode!==Dn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let x of u){let g=new Ve,m=new F,d=new pt,_=new F(1,1,1),y=new Mo(x.geometry,x.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,g.compose(m,d,_));for(let v in c)if(v==="_COLOR_0"){let M=c[v];y.instanceColor=new qi(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);Tt.prototype.copy.call(y,x),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},H0="glTF",na=12,B0={JSON:1313821514,BIN:5130562},yu=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,na),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==H0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-na,r=new DataView(e,na),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===B0.JSON){let l=new Uint8Array(e,na+o,a);this.content=n.decode(l)}else if(c===B0.BIN){let l=na+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Tu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Tu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Ur[f.componentType];l[u]=p.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let x in p.attributes){let g=p.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(p)},a,l,Xt,f)})})}},Mu=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bu=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},al=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,p=f*u,x=e*l,g=x-l,m=-2*p+3*f,d=p-f,_=1-m,y=d-f+u;for(let v=0;v!==a;v++){let M=o[g+v+a],A=o[g+v+c]*h,w=o[x+v+a],T=o[x+v]*h;r[v]=_*M+y*A+m*w+d*T}return r}},Dy=new pt,Su=class extends al{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Dy.fromArray(r).normalize().toArray(r),r}},Dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},z0={9728:Wt,9729:Nt,9984:xc,9985:br,9986:Ls,9987:Xn},k0={33071:Jn,33648:cr,10497:Hn},jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ny={CUBICSPLINE:void 0,LINEAR:ys,STEP:_s},Qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Uy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yn})),s.DefaultMaterial}function ks(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Oy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function By(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=s.indices+":"+eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eu(s.targets[n]);return e}function eu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function wu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ky=new Ve,Au=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ly,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ei(this.options.manager):this.textureLoader=new Ho(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ks(r,a,i),hi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ri.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=jh[i.type],a=Ur[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new lt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=jh[i.type],l=Ur[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(p&&p!==u){let d=Math.floor(f/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,y=t.cache.get(_);y||(g=new l(a,d*p,i.count*p/h),y=new bi(g,p/h),t.cache.add(_,y)),m=new ti(y,c,f%p/h,x)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),m=new lt(g,c,x);if(i.sparse!==void 0){let d=jh.SCALAR,_=Ur[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new _(o[1],y,i.sparse.count*d),A=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,T=M.length;w<T;w++){let b=M[w];if(m.setX(b,A[w*c]),c>=2&&m.setY(b,A[w*c+1]),c>=3&&m.setZ(b,A[w*c+2]),c>=4&&m.setW(b,A[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=z0[f.magFilter]||Nt,h.minFilter=z0[f.minFilter]||Xn,h.wrapS=k0[f.wrapS]||Hn,h.wrapT=k0[f.wrapT]||Hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==Nt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Ut(g);m.needsUpdate=!0,f(m)}),t.load(Ri.resolveURL(u,r.path),x,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),hi(u,o),u.userData.mimeType=o.mimeType||zy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zi,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yt);let h=r.alphaMode||Qh.OPAQUE;if(h===Qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ct&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){let u=r.emissiveFactor;a.emissive=new De().setRGB(u[0],u[1],u[2],Xt)}return r.emissiveTexture!==void 0&&o!==Ct&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ks(i,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return V0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=By(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=V0(new Qe,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Uy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[p],d,_=l[p];if(m.mode===Dn.TRIANGLES||m.mode===Dn.TRIANGLE_STRIP||m.mode===Dn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new _o(g,_):new it(g,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Dn.TRIANGLE_STRIP?d.geometry=$h(d.geometry,Jo):m.mode===Dn.TRIANGLE_FAN&&(d.geometry=$h(d.geometry,Er));else if(m.mode===Dn.LINES)d=new bs(g,_);else if(m.mode===Dn.LINE_STRIP)d=new Ms(g,_);else if(m.mode===Dn.LINE_LOOP)d=new bo(g,_);else if(m.mode===Dn.POINTS)d=new So(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Oy(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),hi(d,r),m.extensions&&ks(i,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,x=u.length;p<x;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ks(i,u[0],r),u[0];let f=new Gt;r.extensions&&ks(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=u.length;p<x;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(xt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Rs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],x=i.samplers[p.sampler],g=p.target,m=g.node,d=i.parameters!==void 0?i.parameters[x.input]:x.input,_=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",_)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],x=u[2],g=u[3],m=u[4],d=[];for(let y=0,v=f.length;y<v;y++){let M=f[y],A=p[y],w=x[y],T=g[y],b=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,A,w,T,b);if(S)for(let R=0;R<S.length;R++)d.push(S[R])}let _=new Cn(r,void 0,d);return hi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,ky)});for(let p=0,x=u.length;p<x;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new gr:l.length>1?h=new Gt:l.length===1?h=l[0]:h=new Tt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),hi(h,r),r.extensions&&ks(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Gt;n.name&&(r.name=i.createUniqueName(n.name)),hi(r,n),n.extensions&&ks(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof sn||f instanceof Ut)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ts[r.path]===ts.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ts[r.path]){case ts.weights:l=ni;break;case ts.rotation:l=ii;break;case ts.translation:case ts.scale:l=si;break;default:switch(n.itemSize){case 1:l=ni;break;case 2:case 3:default:l=si;break}break}let h=i.interpolation!==void 0?Ny[i.interpolation]:ys,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new l(c[f]+"."+ts[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ii?Su:al;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vy(s,e,t){let n=e.attributes,i=new Pt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let h=wu(Ur[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let g=wu(Ur[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ln;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function V0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Tu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return nt.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),hi(s,e),Vy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Fy(s,e.targets,t):s})}var ns=(...s)=>new F(...s),zr=()=>new pt,Or=(s,e,t)=>zr().setFromEuler(new qt(s,e,t,"YXZ")),Br=s=>zr().fromArray(s).normalize(),Di=s=>s.getWorldPosition(ns()),ia=s=>s.getWorldQuaternion(zr()),{smoothstep:Nn,clamp:W0}=xt;function Cu(s,e){s.quaternion.copy(ia(s.parent).invert().multiply(e)),s.updateWorldMatrix(!1,!1)}function G0(s,e,t){let n=Di(e).sub(Di(s)).normalize(),i=zr().setFromUnitVectors(n,t.normalize());Cu(s,i.multiply(ia(s)))}function Eu(s,e,t,n,i){let{upper:r,fore:o,hand:a}=s,c=Di(r),l=Di(o),h=Di(a),u=ia(a),f=c.distanceTo(l),p=l.distanceTo(h),x=e.clone().sub(c),g=W0(x.length(),Math.abs(f-p)+1e-5,f+p-1e-5),m=s.soften;if(m>0){let w=f+p-m;x.length()>w&&(g=w+m*.82*(1-Math.exp(-(x.length()-w)/(m*.82))))}x.normalize();let d=(g*g+f*f-p*p)/(2*g),_=Math.sqrt(Math.max(0,f*f-d*d)),y=l.clone().sub(c),v=h.clone().sub(c).normalize();y.addScaledVector(v,-y.dot(v)).normalize();let M=y.lerp(t.normalize(),n);M.addScaledVector(x,-M.dot(x)).normalize();let A=c.clone().addScaledVector(x,d).addScaledVector(M,_);G0(r,o,A.clone().sub(c)),G0(o,a,c.clone().addScaledVector(x,g).sub(A)),Cu(a,u.slerp(i,n))}var Ni=3.396;function Ru(s,e){Cu(s,e.multiply(ia(s)))}function Gy(s,e){s.position.copy(s.parent.worldToLocal(e.clone())),s.updateMatrixWorld(!0)}async function cl(s,e){let{scene:t,animations:n}=await new Fr().parseAsync(Zn("Marc.glb").buffer,""),i=new Gt;i.add(t),s.add(i),t.scale.setScalar(1.825),t.rotation.y=Math.PI;let r={},o=[];t.traverse(d=>{d.isBone&&(r[d.name]=d),d.isMesh&&(d.frustumCulled=!1,d.material.roughness=.77,d.material.metalness=.06,d.material.emissiveMap=d.material.map,d.material.emissive.setRGB(.088,.055,.057))});let a=new zo(16770541,12350286,.77),c=new oi(16763033,2.37),l=new oi(9810943,2.05);c.position.set(2.93,4.4,2.7),l.position.set(-3,3.1,-4),s.add(a,c,l);let h=new Es(9219839,2.6,5);h.position.set(0,1.33,1.06),s.add(h);let u=_0(t,n);u.settle();let f=m0(i,t,r,u,Eu),p=["L","R"].map((d,_)=>{let y=_*2-1,v=h0[d],M=Zh[d],A=d==="R"?Zh.table:M,w=b=>r[d+"_"+b],T=["Index","Mid","Ring","Pinky","Thumb"].flatMap((b,S)=>[1,2,3].map((R,U)=>{let L=S*3+U;return{bone:w(b+R),open:Br(v.open[L]),pick:Br(A.digits[L]),closed:Br(M.digits[L]),name:b,n:R}}));return{s:y,upper:w("Upperarm"),fore:w("Forearm"),hand:w("Hand"),palm:Br(v.palm),grasp:Br(A.palm),play:Br(M.palm),pickup:ns(...A.at),holding:ns(...M.at),fingers:T,thigh:w("Thigh"),knee:w("Calf"),foot:w("Foot")}});function x(){for(let[d,_,y]of o)d.position.copy(_),d.quaternion.copy(y);o.length=0,i.updateMatrixWorld(!0)}function g(d,_=0){let y=W0(d*24,0,96),[v,M,A,w,T,b,S,R]=c0(y);u.settle(),i.updateMatrixWorld(!0);for(let oe of Object.values(r))o.push([oe,oe.position.clone(),oe.quaternion.clone()]);for(let oe of p)oe.floor=Di(oe.foot),oe.flat=ia(oe.foot);let U=Di(r.Hip).add(ns(v,M,A));Gy(r.Hip,U);let L=Nn(y,49,68)*(1-Nn(y,71,84)),O=Or(0,0,-.16*L).multiply(Or(-w-.22*L,T-.11*L,b+.161*L)),I=Or(-S,-R,b*.42).multiply(O.clone().invert());for(let[oe,pe]of[[r.Hip,.59],[r.Waist,.2],[r.Spine01,.13],[r.Spine02,.08]])Ru(oe,zr().slerp(O,pe));for(let[oe,pe]of[[r.NeckTwist01,.34],[r.NeckTwist02,.29],[r.Head,.37]])Ru(oe,zr().slerp(I,pe));Ru(r.R_Clavicle,Or(.02*L,.364*L,-.036*L));let[N,k,z,W,Y,se]=l0(y),be=e.one;be.position.fromArray(ea).add(ns(N,k+.002*Math.sin(Math.max(0,d-4)*2.61),z)),be.rotation.set(W,Y+.054*_,se+.028*_,"YXZ");for(let oe of p){let{s:pe,thigh:Ee,knee:X,foot:Q,hand:ye,palm:xe,fingers:me}=oe;Eu({upper:Ee,fore:X,hand:Q},oe.floor,ns(pe*(.21+.034*Nn(y,51,68)-.034*Nn(y,73,88)),0,-1),Nn(y,0,18),oe.flat);let Se=pe===1,fe=Nn(y,Se?6:7,Se?23:24),D=Se?Nn(y,49,68):Nn(y,74,85),ne=Nn(y,73,81),K=Math.sin(Math.PI*D),j=Di(X).add(ns(-.004*pe,.154,.032)),he=Di(ye),ie=oe.pickup.clone().lerp(oe.holding,ne).applyQuaternion(be.quaternion).add(be.position),ae=he.lerp(j,fe);ae.x+=pe*.046*Math.sin(Math.PI*fe),ae.z-=.07*Math.sin(Math.PI*fe),ae.lerp(ie,D),ae.x+=pe*(Se?.061:.037)*K,ae.y+=(Se?.103:.095)*K,ae.z-=(Se?.026:.033)*K;let ze=Or(0,0,-.225*pe).multiply(Or(-.44,.47*pe,-.21*pe)).multiply(xe),Be=be.quaternion.clone().multiply(oe.grasp.clone().slerp(oe.play,ne)),P=ze.slerp(Be,D);oe.soften=fe*(1-Nn(D,.65,1))*.093,Eu(oe,ae,ns(pe*(.86+.18*w-.54*ne*D),-.52-.38*D+.84*L*Number(Se)-.09*ne*D,.52+.17*D+.22*ne*D),fe,P);let E=Se?Nn(y,57,66):Nn(y,78,85);for(let V of me)V.bone.quaternion.slerp(V.open,fe).slerp(V.pick,E).slerp(V.closed,ne*E),V.name==="Thumb"&&V.n===1&&_&&V.bone.rotateX(.139*_)}i.updateMatrixWorld(!0)}function m(d,_,y=-1,v=0){f.clear(),o.length&&x(),y>=0?(f.reset(),g(y,v)):(u.update(d,_),f.plant(d),e.one.position.set(...ea),e.one.rotation.set(0,0,0)),e.update()}return{root:i,turn:t,bones:r,tick:m,arms:p,glow:h,pad:e}}function Wy(){let s=new Gt,e=[];function t(c,l,h,u,f){c.index&&(c=c.toNonIndexed()),c.translate(h,u,f);let p=new Float32Array(c.attributes.position.count*3),x=new De(l);for(let g=0;g<p.length;g+=3)x.toArray(p,g);c.setAttribute("color",new lt(p,3)),e.push(c)}let n=(c,l,h,u,f,p)=>t(new kt(u,u,f,32),p,c,l,h),i=(c,l,h,u,f,p,x)=>t(new Dr(u,f,p,2,.002),x,c,l,h),r=12170687,o=2499380;for(let c of[-1,1])n(c*.071,-.006,0,.055,.029,4801367),n(c*.071,.007,0,.056,.024,r),n(c*.071,.019,0,.043,.002,c<0?9999264:6707335),i(c*.017,.022,.012,.019,.005,.006,o),i(c*.066,.003,-.054,.054,.018,.012,9013140);i(0,-.003,-.004,.146,.034,.082,10722475),i(0,.012,-.005,.146,.013,.079,r),i(-.071,.022,0,.055,.011,.019,o),i(-.071,.022,0,.019,.011,.055,o);for(let c=0;c<4;c++)n(.071+Math.cos(c*Mt/2)*.024,.024,Math.sin(c*Mt/2)*.024,.011,.011,c%3?7225503:9983172);for(let c=0;c<4;c++)i(0,.001,-.043-c*.005,.016-c*.001,.013,.0045,3485755);for(let c of[-1,1]){i(c*.017,.0202,.012,.023,.0015,.009,7958666);for(let l=0;l<4;l++){let h=l*Ke;n(.071+Math.cos(h)*.024,.021,Math.sin(h)*.024,.013,.002,4140118)}n(-.071+c*.019,.028,0,.003,.001,7894154),n(-.071,.028,c*.019,.003,.001,7894154)}let a=new it(O0(e),new Rn({vertexColors:!0,roughness:.61}));return s.add(a),s}function ll(s){let e=Wy(),t=e.clone();e.position.set(...ea),t.position.set(-.318,.494,2.627),t.rotation.y=-.19,s.add(e,t);function n(){let c=new it(new Qe,new Ct({color:1511966}));return s.add(c),c}let i=n(),r=n(),o=Je(9,9,9);function a(c,l,h){let u=Je(0,0,-.047).applyQuaternion(c.quaternion).add(c.position);if(!l&&u.distanceTo(o)<.001)return;l||o.copy(u);let f=Math.max(0,u.y-.51),p=l?-.376:.099,x=l?-.349:.14,g=[u,u.clone().add(Je(0,.061*f,-.061)),Je(p,.476+f*.51,2.613),Je(x,.476,2.35),Je(x+.041,.474,2.067),Je(x+.057,.205,2.033),Je(x+.157,.028,2.007),Je(l?-.235:.255,.019,l?1.786:1.919),Je(l?-.15:.15,.011,1.54)];l&&g.splice(2,1),h.geometry.dispose(),h.geometry=new ws(new Ji(g),46,.0042,6,!1)}return a(t,1,r),{one:e,two:t,update(){a(e,0,i)}}}var{clamp:hl,smoothstep:Qt,lerp:Ht}=xt,pn=17,ss=29,is=pn*ss,Un=s=>new Float32Array(s),Kn=()=>new F,ui=41,ul=66,fl=.026;function Xy(s,e){let t;s.turn.traverse(b=>{b.isSkinnedMesh&&(t=b)});let n=Kn(),i=new Ve,r=Kn(),o=new pt,a=Kn(),c=e.groups.map(Kn),l=new pt,h=Kn(),u=Kn(),f=Kn(),p=new Ve;function x(b,S){return h.subVectors(b[2],b[1]).normalize(),u.subVectors(b[3],b[4]).normalize(),f.crossVectors(h,u).normalize(),u.crossVectors(f,h),S.setFromRotationMatrix(p.makeBasis(h,u,f))}x(e.neutral.map(b=>new F().fromArray(b)),l).invert();let g=Un(ui*ul),m=Un(ui*ul),d=new Ve,_=new pt,y=new F(0,1,0),v=s.root.position,M=Kn();function A(b,S){return t.getVertexPosition(b,S).applyMatrix4(i)}function w(b){s.root.updateMatrixWorld(!0),_.setFromAxisAngle(y,-b),d.makeRotationFromQuaternion(_).setPosition(r.copy(v).negate().applyQuaternion(_)),i.multiplyMatrices(d,t.matrixWorld),M.setFromMatrixPosition(s.bones.Hip.matrixWorld).applyMatrix4(d);for(let S=0;S<c.length;S++){let R=e.groups[S];c[S].setScalar(0);for(let U of R)c[S].add(A(U,n));c[S].multiplyScalar(1/R.length)}a.copy(c[0]),x(c,o).multiply(l),m.set(g),g.fill(-.45);for(let S of e.back){let{x:R,y:U,z:L}=A(S,n),O=R/fl+20,I=U/fl,N=Math.round(O),k=Math.round(I);if(!(N<1||N>=ui-1||k<1||k>=ul-1))for(let z=k-1;z<=k+1;z++){let W=L-.008*(I-z)**2;for(let Y=N-1;Y<=N+1;Y++){let se=z*ui+Y;g[se]=Math.max(g[se],W-.008*(O-Y)**2)}}}}function T(b,S,R=1){let U=b/fl+20,L=S/fl;if(U<0||U>=ui-1||L<0||L>=ul-1)return-.45;let O=U|0,I=L|0,N=I*ui+O;U-=O,L-=I;let k=Ht(g[N],g[N+1],U),z=Ht(g[N+ui],g[N+ui+1],U),W=Ht(k,z,L);return R>=1?W:Ht(Ht(Ht(m[N],m[N+1],U),Ht(m[N+ui],m[N+ui+1],U),L),W,R)}return{update:w,center:a,rot:o,hip:M,depth:T}}function X0(s,e,t){let n=Xy(s,t),i=Un(is*3),r=Un(i.length),o=Un(i.length),a=Un(i.length),c=Un(i.length),l=Un(is),h=Un(is),u=Un(is),f=Un(is),p=Kn(),x=new F(-.17466,1.46626,.19473),g=[];function m(I,N,k){let z=I*3,W=N*3;g.push(z,W,Math.hypot(o[z]-o[W],o[z+1]-o[W+1],o[z+2]-o[W+2]),k,l[I],l[N])}for(let I=0;I<ss;I++)for(let N=0;N<pn;N++){let k=I*pn+N,z=3*k,W=I/(ss-1);o.set(e.subarray((I*65+N)*12,(I*65+N)*12+3),z),h[k]=W,l[k]=I===0?0:(.24+.76*Qt(W,0,.12))*(I===ss-1?.57:N===0||N===pn-1?.78:1),f[k]=Qt(N/(pn-1),.16,.96)*Qt(W,0,.097)*(1-Qt(W,.245,.55)),u[k]=(85+330*(1-W)**3+1850*Math.exp(-W*18))*(1-.9*f[k]),N&&m(k-1,k,14e-7),I&&m(k-pn,k,34e-8),I&&N&&(m(k-pn-1,k,11e-6),m(k-pn,k-1,11e-6)),I>1&&m(k-pn*2,k,81e-6),N>1&&m(k-2,k,89e-6)}let d=Float32Array.from(g),_=Un(d.length/6),y=!1,v=0,M=0,A=0,w=0,T=0,b=1/120,S=Kn(),R=Kn();function U(I,N){let k=1/(I*I),z=N%2?d.length-6:0;for(let W=0;W<_.length;W++,z+=N%2?-6:6){let Y=d[z],se=d[z+1],be=d[z+4],oe=d[z+5];if(be+oe===0)continue;let pe=i[Y]-i[se],Ee=i[Y+1]-i[se+1],X=i[Y+2]-i[se+2],Q=Math.sqrt(pe*pe+Ee*Ee+X*X)||1e-6,ye=d[z+3]*k,xe=z/6,me=(d[z+2]-Q-ye*_[xe])/(be+oe+ye);_[xe]+=me;let Se=be*me/Q,fe=oe*me/Q;i[Y]+=pe*Se,i[Y+1]+=Ee*Se,i[Y+2]+=X*Se,i[se]-=pe*fe,i[se+1]-=Ee*fe,i[se+2]-=X*fe}}function L(I){a.set(c);let N=n.center,k=n.hip,z=Qt(k.z,.044,.55)*I;for(let W=0;W<is;W++){let Y=h[W],se=3*W;p.fromArray(o,se).sub(x);let be=p.x,oe=p.y,pe=p.z;p.applyQuaternion(n.rot);let Ee=Ht(Qt(Y,.025,.36),Qt(Y,.015,.132),f[W]),X=N.x+Ht(p.x,be,Ee),Q=N.y+Ht(p.y,oe,Ee),ye=N.z+Ht(p.z,pe,Ee),xe=W%pn/16-.5,me=Qt(Y,.13,.96),Se=z*Qt(Y,.04,.64),fe=Qt(Y,.34,1),D=hl((k.z-N.z)*1.72,0,1),ne=k.x-.161-.452*fe+xe*(.24-.206*fe);c[se]=Ht(X,ne,Se),c[se+1]=Ht(Q,.459+.031*Math.sin(12*Y+xe*4)**2+.014*xe+.088*(1-me),Se*Qt(.74-Q,0,.35)),c[se+2]=Ht(ye,k.z+.162+.27*xe*fe-.306*fe-.187*D*(1-me)+pe*.58,Se)}}function O(I,N,k){let z=s.turn.rotation.y-Math.PI;n.update(z);let W=s.root.position;R.subVectors(W,S);let Y=!y||R.lengthSq()>.21||I>.26||Math.abs(n.hip.z-T)>.26;T=n.hip.z,Y&&(A=0,M=N),I=hl(I,.001,1/24);let se=Math.atan2(Math.sin(z-v),Math.cos(z-v)),be=Y?0:hl(se/I,-9,9);A=Ht(A,be,1-Math.exp(-I*14));let oe=hl((N-M)/I,-8,8);M=N,S.copy(W),v=z;let pe=k>=0?1:0;L(pe),Y&&(i.set(c),r.set(c),a.set(c),y=!0);let Ee=Y?9:Math.max(1,Math.round(I*120)),X=Y?1/120:I/Ee,Q=Math.exp(-X*(pe?12:7.54));for(let ye=1;ye<=Ee;ye++){let xe=Y?1:ye/Ee;w+=X;let me=Q*X/b;b=X;for(let Se=0;Se<is;Se++){let fe=Se*3,D=h[Se],ne=D*(2-D),K=u[Se]+pe*220,Z=i[fe],j=i[fe+1],he=i[fe+2],ie=ne*(.65+.35*D),ae=ie*(N*N*10.8+oe*.49),ze=ie*(-A*2.4+N*(1.83*Math.sin(w*5.56+D*.85))+.21*Math.sin(w*2.14)),Be=Ht(a[fe],c[fe],xe),P=Ht(a[fe+1],c[fe+1],xe),E=Ht(a[fe+2],c[fe+2],xe);i[fe]=l[Se]?Z+me*(Z-r[fe])+((Be-Z)*K+ze)*X*X:Be,i[fe+1]=l[Se]?j+me*(j-r[fe+1])+((P-j)*K-9.81)*X*X:P,i[fe+2]=l[Se]?he+me*(he-r[fe+2])+((E-he)*K+ae)*X*X:E,r[fe]=Z,r[fe+1]=j,r[fe+2]=he}_.fill(0);for(let Se=0;Se<5;Se++)if(U(X,Se),Se===0||Se===2||Se===4)for(let fe=pn;fe<is;fe++){let D=fe*3,ne=i[D],K=i[D+1],Z=i[D+2],j=n.depth(ne,K,xe)+.013+pe*(.012+.011*Qt(K,.526,.627)*(1-Qt(K,.785,.88)));if(Z=Math.max(j,Z),pe&&Z>.286&&Math.abs(ne)<1.145){if(ne<-.429&&Z>.491&&K<.98){let ae=-.566-.04*Qt(K,.58,.78),ze=.634+.104*Qt(K,.597,.93),Be=Math.max(0,ne-ae),P=Math.max(0,ze-Z),E=Math.hypot(Be,P);E<.135&&(E>1e-5?(ne+=Be*(.135/E-1),Z-=P*(.135/E-1)):ne-ae>ze-Z?ne=ae+.135:Z=ze-.135,i[D]=ne)}let he=Qt(Z,.286,.428);K=Math.max(K,.499-.27*(1-he)+.002*Math.cos(18*ne)*he);let ie=.868+.18*(K-.794);K<1.114&&(Z=Math.max(j,Math.min(ie,Z)))}i[D+1]=K,i[D+2]=Z}}}return{step:O,x:i,rest:o,body:n}}var fi=65,sa=113;function q0(s){let e=[];for(let t=0;t<4*s-3;t++){let n=t>>2,i=t/4-n;e.push([Math.max(0,n-1),n,Math.min(s-1,n+1),Math.min(s-1,n+2),-.5*i*(1-i)**2,1+i*i*(1.5*i-2.5),i*(.5+i*(2-1.5*i)),.5*i*i*(i-1)])}return e}var qy=q0(pn),Yy=q0(ss);function Zy(s,e){let t=new wt(1,1,fi-1,sa-1),n=t.attributes.position,i=new Float32Array(fi*ss*3),r=new Float32Array(s.x.length),o=new Float32Array(fi*sa*3);for(let c=0;c<o.length;c+=3){let l=c/3,h=(l/fi|0)/(sa-1),u=(m,d)=>e[3*(Math.min(112,Math.max(0,d))*65+Math.max(0,Math.min(64,m)))+2],f=l%fi,p=l/fi|0,x=0;for(let[m,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]]){let _=0;for(let y of[2,4,7,11,15])_=Math.max(_,(u(f+m*y,p+d*y)-e[c+2])/(y*Math.hypot(m*.0058,d*.0083)));x+=_/Math.sqrt(1+_*_)}let g=Math.max(.19,1.021-.102*x-.49*Math.exp(-24*h));o[c]=g,o[c+1]=g,o[c+2]=g}t.setAttribute("color",new lt(o,3));function a(){for(let c=0;c<r.length;c++)r[c]=s.x[c]-s.rest[c];for(let c=0;c<ss;c++)for(let l=0;l<fi;l++){let h=qy[l],u=c*pn*3;for(let f=0;f<3;f++)i[(c*fi+l)*3+f]=r[u+3*h[0]+f]*h[4]+r[u+3*h[1]+f]*h[5]+r[u+3*h[2]+f]*h[6]+r[u+3*h[3]+f]*h[7]}for(let c=0;c<sa;c++){let l=Yy[c],h=fi*3;for(let u=0;u<h;u++){let f=h*c+u;n.array[f]=e[f]+i[h*l[0]+u]*l[4]+i[h*l[1]+u]*l[5]+i[h*l[2]+u]*l[6]+i[h*l[3]+u]*l[7]}}n.needsUpdate=!0,t.computeVertexNormals()}return{geo:t,update:a}}async function dl(s){let e=new Float32Array(Zn("mantle.bin").buffer),t=JSON.parse(new TextDecoder().decode(Zn("mantle-fit.json"))),n=URL.createObjectURL(new Blob([Zn("mantle.jpg")],{type:"image/webp"})),i=await new Ei().loadAsync(n);URL.revokeObjectURL(n),i.colorSpace=vt,i.anisotropy=4;let r=new Gt;r.name="Warden \u2022 shoulder mantle",s.root.add(r);let o=X0(s,e,t),a=Zy(o,e),c=new Rn({vertexColors:!0,map:i,side:Yt,roughness:.83,metalness:.013});c.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   float braid=smoothstep(.066,.22,diffuseColor.g);
   roughnessFactor=mix(.824,.415,braid);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
   metalnessFactor+=braid*.32;`).replace("#include <opaque_fragment>",`
   float velvet=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   outgoingLight+=diffuseColor.rgb*(.096+velvet*.34)+vec3(.026,.006,.004)*velvet;
   #include <opaque_fragment>`)};let l=new it(a.geo,c);l.name="Garnet \u2022 weighted train",l.frustumCulled=!1;let h=new Qe,u=new bi(e.subarray(fi*sa*3),9);for(let[g,m]of["position","normal","color"].entries())h.setAttribute(m,new ti(u,3,g*3));let f=new Rn({metalness:.42,roughness:.38,vertexColors:!0,side:Yt}),p=new it(h,f);p.name="Brass enamel arcade clasp",r.add(l,p);function x(g,m,d){r.rotation.y=s.turn.rotation.y-Math.PI,o.step(g,m,d),p.position.copy(o.body.center),p.quaternion.copy(o.body.rot)}return{group:r,sim:o,cloth:a,clasp:p,tick:x,update:a.update}}var{lerp:kr,clamp:Y0,smoothstep:pl}=xt;function Ky(s,e){for(let p of s.children)!p.isLight&&p!==e.root&&(p.visible=!1);e.glow.position.set(-.5,1.3,Ni-2),e.glow.intensity=.85;let t=new oi(16758905,2.35);t.position.set(-3.2,2.14,-3),s.add(t);let n=document.createElement("canvas");n.width=1216,n.height=1456;let i=n.getContext("2d"),r=i.createRadialGradient(545,605,35,568,627,846);["#74534f","#513845","#342735","#17131f","#090910"].forEach((p,x)=>r.addColorStop(x/4,p)),i.fillStyle=r,i.fillRect(0,0,n.width,n.height);let o=i.getImageData(0,0,n.width,n.height),a=o.data,c=1495;for(let p=0;p<a.length;p+=4){c=c*16807%2147483647;let x=c/2147483647*6-3;for(let g=p;g<p+3;g++)a[g]+=x}i.putImageData(o,0,0);let l=new Ki(n);l.colorSpace=vt,s.background=l;function h(p,x,g,m){let d=document.createElement("canvas");d.width=d.height=128;let _=d.getContext("2d"),y=_.createRadialGradient(64,64,0,64,64,64);for(let[M,A]of[[0,1],[.22,.85],[.51,.38],[.8,.074],[1,0]])y.addColorStop(M,"rgba(255,255,255,"+A+")");_.fillStyle=y,_.fillRect(0,0,128,128);let v=new it(new wt(p,x),new Ct({map:new Ki(d),transparent:!0,depthWrite:!1,opacity:m,color:g}));return v.rotation.x=-Math.PI/2,v.position.z=Ni,s.add(v),v}let u=h(4,3.2,12874310,.14);u.renderOrder=-5,h(1.9,1.19,787726,.74).renderOrder=-3;let f=["L","R"].map(p=>({foot:e.bones[p+"_Foot"]||e.bones[p+"_Calf"],shade:h(.51,.64,459786,.91)}));return()=>{for(let{foot:p,shade:x}of f)p.getWorldPosition(x.position),x.material.opacity=.85-.62*pl(x.position.y,.099,.267),x.position.y=.003}}async function Z0({scene:s,renderer:e,camera:t,canvas:n,size:i}){document.title="Blackiron Warden \xB7 Sarno Arcade",n.setAttribute("aria-label","Drag to rotate the Warden");let r=await cl(s,ll(s)),o=await dl(r);r.root.position.set(0,.012,Ni);let a=Ky(s,r),c=document.createElement("div");c.id="wardrobe",c.innerHTML=`<header><div><small>SARNO &nbsp; / &nbsp; ARCADE</small><h1>Blackiron Warden</h1></div>
 <button id="basement">Basement &nbsp;\u2197</button></header>
 <footer><div class="tip">Drag to rotate</div><div class="modes">${["Idle","Walk","Turn","Detail"].map(I=>"<button>"+I+"</button>").join("")}</div></footer>`,document.body.append(c);let l=[...c.querySelectorAll(".modes button")],h=new URL(location.href);h.searchParams.delete("mantle"),c.querySelector("#basement").onclick=()=>location.assign(h.href);let u=-.385,f=u,p=.093,x=p,g=0,m=!1,d=-1,_=!1,y=!0,v=0,M=null;function A(){let I=[!y,y,_,m];l.forEach((N,k)=>N.setAttribute("aria-pressed",I[k]))}function w(I){I<2&&(y=I===1),I===2&&(d=0,_=!0),I===3&&(m=!m,m&&(u=-.28,f=Math.atan2(Math.sin(f),Math.cos(f)),p=.082)),A()}l.forEach((I,N)=>I.onclick=()=>w(N)),A(),n.onpointerdown=I=>{M||(M={id:I.pointerId,x:I.clientX,y:I.clientY},n.setPointerCapture(I.pointerId))},n.onpointermove=I=>{M?.id===I.pointerId&&(u-=(I.clientX-M.x)*.009,p=Y0(p+(I.clientY-M.y)*.004,-.16,.56),M.x=I.clientX,M.y=I.clientY)},n.onpointercancel=n.onlostpointercapture=n.onpointerup=I=>{M?.id===I.pointerId&&(M=null)},addEventListener("keydown",I=>{(I.key==="ArrowLeft"||I.key==="ArrowRight")&&(u+=I.key==="ArrowLeft"?-.19:.19),I.target.tagName!=="BUTTON"&&!I.repeat&&I.code==="Space"&&w(y?0:1),I.key==="Escape"&&m&&w(3)});let T=new F,b=new F,S=new F(0,1,0);function R(I){let N=1-Math.exp(-I*10);v=kr(v,+y,1-Math.exp(-I*13)),g=kr(g,+m,1-Math.exp(-I*6.4)),f=kr(f,u,N),x=kr(x,p,N),_&&(d+=I,d>=2.13&&(d=-1,_=!1,A()));let k=1.28*(pl(d,0,.67)-2*pl(d,.74,1.54)+pl(d,1.6,2.13));r.turn.rotation.y=Math.PI+k,r.tick(I,v,-1),o.tick(I,v,-1)}function U(I){o.update(),a();let N=I?.zoom??g,k=I?.angle??f,z=I?.tilt??x,W=kr(3.64,1.525,N),Y=I?.full??Math.max(2.49,1.16/t.aspect),se=kr(Y,I?.crop??Math.max(.791,.51/t.aspect),N);T.set(0,.917,0).lerp(b.set(-.128,1.335,.171),N).applyAxisAngle(S,r.turn.rotation.y-Math.PI).add(r.root.position),t.position.set(Math.sin(k)*Math.cos(z),Math.sin(z),Math.cos(k)*Math.cos(z)).multiplyScalar(W).add(T),t.lookAt(T),t.fov=360/Math.PI*Math.atan(.5*se/W),t.updateProjectionMatrix(),e.render(s,t)}document.getElementById("boot").hidden=!0,addEventListener("resize",()=>{i(),U()});for(let I=0;I<23;I++)R(1/60);U(),window.arcadeTestHook?.({scene:s,renderer:e,camera:t,canvas:n,hero:r,cape:o,tick:R,paint:U,action:w,state:()=>({walk:y,angle:f,spinning:_,detail:g})});let L=performance.now();function O(I){let N=Y0((I-L)/1e3,.001,.082);L=I;let k=Math.ceil(N/.034);for(let z=0;z<k;z++)R(N/k);U(),requestAnimationFrame(O)}window.hold||requestAnimationFrame(O)}var Iu=[["The \u201998 PC",[-2.787,1.506,3.212],[-2.282,.796,6.55],37.5,44],["Baxter\u2019s corner",[-2.077,1.133,2.635],[-2.557,.313,.741],43,45],["TV & stereo",[0,1.313,3.99],[0,1.23,.67],51.8,62],["Trophy shelf",[-1.27,2.36,1.544],[-1.375,2.309,.467],31,46],["Pool & arcade",[-2.12,1.85,5.63],[-4.25,.92,3.8],42,52]];function K0(s,e){let t=0;function n(){let[r,o,a,c,l]=Iu[t],h=360/Math.PI*Math.atan(Math.tan(l*Math.PI/360)/s.aspect);s.fov=Math.max(c,Math.min(106,h)),s.near=.025,s.position.fromArray(o),s.lookAt(...a),s.updateProjectionMatrix(),s.updateMatrixWorld(),e.textContent=r}function i(r){t=r?(t+r+Iu.length)%Iu.length:0,n()}return{show:i,frame:n}}var ml=1.18;async function J0(s){let{scene:e,animations:t}=await new Fr().parseAsync(Zn("Baxter.glb").buffer,"");e.name="Baxter",e.scale.setScalar(ml),e.position.set(Ln.x,Ln.y,Ln.z),e.rotation.y=.251;let n={};e.traverse(f=>{f.isBone&&(n[f.name]=f),f.isMesh&&(f.frustumCulled=!1,f.material.roughness=.83,f.material.metalness=.01,f.material.emissiveMap=f.material.map,f.material.emissive.setRGB(.134,.104,.113))});let i=new Cs(e);i.clipAction(Cn.findByName(t,"sit_idle")).play();let r=Zt(96,96),o=r.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"#1f0a07ea"),o.addColorStop(.5,"#38180bb9"),o.addColorStop(1,"#39171100"),r.fillStyle=o,r.fillRect(0,0,96,96);let a=new it(new wt(.354*ml,.369*ml),new Ct({map:on(r),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(Ln.x,.163,Ln.z-.0325*ml),s.add(e,a);let c=0,l=0,h=n.head.quaternion.clone();function u(f,p,x,g){e.visible=a.visible=!(g.position.z<.82&&g.position.x<-1.76);let m=x.x-Ln.x,d=x.z-Ln.z,_=1-xt.smoothstep(Math.hypot(m,d),1.28,3.87);c=xt.lerp(c,xt.clamp(Math.atan2(m,Math.max(.45,d))-.251,-.51,.51)*_,1-Math.exp(-f*4)),l=xt.lerp(l,_,1-Math.exp(-f*3)),n.head.quaternion.copy(h),i.update(f*.83),h.copy(n.head.quaternion);let y=n.head.parent.getWorldQuaternion(new pt),v=new pt().setFromEuler(new qt(-.146*l,c,.102*Math.sin(p*1.7)*l,"YXZ"));n.head.quaternion.premultiply(y.clone().invert().multiply(v).multiply(y))}return{tick:u,dog:e}}function $0({canvas:s,stick:e,input:t,cam:n,race:i,mode:r,tap:o,turn:a,curve:c}){let l=new Map,h=()=>r()==="walk"||r()==="route",u=10;function f(){t.x=t.y=0,e.firstChild.style.transform="",e.classList.remove("held")}function p(_,y,v){let M=y-_.cx,A=v-_.cy,w=Math.max(_.unit,Math.hypot(M,A)),[T,b]=c(M/w,A/w);t.x=T,t.y=b,e.classList.add("held"),e.firstChild.style.transform="translate("+T*_.unit+"px,"+b*_.unit+"px)"}function x(_){if(_.pointerType==="mouse"&&_.button!==0)return;let y=_.clientX,v=_.clientY,M=h(),A=_.currentTarget===e,w=_.pointerType!=="mouse";if(A&&!M)return;let T=e.getBoundingClientRect(),b=T.left+T.width/2,S=T.top+T.height/2,R=M&&w&&Math.hypot(y-b,v-S)<T.width/2+35,U=A||M&&w&&(R||y<s.clientWidth*.5),L=M?U?"move":"look":r()==="race"?"race":"remote";for(let I of l.values())I.canTap=!1;if([...l.values()].some(I=>I.role===L))return;let O={role:L,owner:_.currentTarget,x:y,y:v,x0:y,y0:v,cx:A?b:y,cy:A?S:v,unit:T.width*.315,drag:A,canTap:!A&&!R&&l.size===0};l.set(_.pointerId,O),O.owner.setPointerCapture(_.pointerId),A&&p(O,y,v),L==="race"&&(i.done&&i.start(),i.input(y<s.clientWidth/2?-1:1))}function g(_){let y=l.get(_.pointerId);if(!y)return;let v=_.clientX,M=_.clientY,A=Math.hypot(v-y.x0,M-y.y0);if(y.role==="race"&&i.input(v<s.clientWidth/2?-1:1),A>u&&!y.drag){y.drag=!0;let w=u/A;y.x=y.cx=y.x0+(v-y.x0)*w,y.y=y.cy=y.y0+(M-y.y0)*w}y.drag&&(y.role==="move"&&p(y,v,M),y.role==="look"&&n.rotate((v-y.x)*.0054,(M-y.y)*.0038)),y.x=v,y.y=M}function m(_){let y=l.get(_.pointerId);if(!y||(l.delete(_.pointerId),y.role==="move"&&f(),y.role==="race"&&i.input(0),_.type!=="pointerup"))return;let v=_.clientX-y.x0,M=_.clientY-y.y0;y.role==="remote"&&(r()==="browse"||r()==="tour")&&Math.abs(v)>27&&Math.abs(v)>Math.abs(M)?a(v>0?-1:1):y.canTap&&!y.drag&&Math.hypot(v,M)<=u&&o(_.clientX,_.clientY)}function d(){for(let[_,y]of l)y.owner.hasPointerCapture(_)&&y.owner.releasePointerCapture(_);l.clear(),f(),i.input(0)}for(let _ of[s,e]){_.addEventListener("pointerdown",x),_.addEventListener("pointermove",g);for(let y of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(y,m)}return{clear:d}}function j0(s){let e={passive:!1,capture:!0},t=0;document.addEventListener("touchstart",i=>{i.touches.length===1&&(t=i.touches[0].clientY)},{passive:!0,capture:!0}),document.addEventListener("touchmove",i=>{if(s.open&&s.contains(i.target)&&i.touches.length===1){let r=i.touches[0].clientY,o=r-t;t=r;let a=s.scrollHeight-s.clientHeight;if(o<0&&s.scrollTop<a-1||o>0&&s.scrollTop>0||i.target.closest("input,select,textarea"))return}i.cancelable&&i.preventDefault()},e);for(let i of["gesturestart","gesturechange","contextmenu","dragstart"])document.addEventListener(i,r=>{!s.open&&r.cancelable&&r.preventDefault()},e);function n(){!s.open&&(window.scrollX||window.scrollY)&&window.scrollTo(0,0)}addEventListener("scroll",n,{passive:!0}),addEventListener("pageshow",n),s.addEventListener("close",()=>requestAnimationFrame(n))}var gl=[[0,0],[0,0],[0,0],[121,121],[1263,1263],[2076,2076],[2416,2416],[2413,2413],[2308,2308],[2134,2134],[1938,1921],[1747,1695],[1571,1486],[1435,1324],[1365,1242],[1340,1212],[1320,1189],[1305,1173],[1295,1163],[1289,1159],[1291,1290],[1297,1295],[1305,1302],[1314,1311],[1325,1322],[1337,1333],[1348,1346],[1360,1358],[1370,1370],[1388,1388],[1417,1417],[1454,1454],[1495,1495],[1538,1538],[1580,1580],[1617,1617],[1648,1648],[1669,1669],[1676,1676],[1675,1675],[1669,1669],[1659,1659],[1647,1647],[1631,1631],[1614,1614],[1595,1595],[1573,1573],[1551,1551],[1529,1529],[1507,1507],[1485,1485],[1467,1467],[1449,1449],[1431,1431],[1411,1411],[1388,1388],[1361,1361],[1330,1330],[1299,1299],[1274,1274],[1249,1249],[1227,1227],[1207,1207],[1208,1208],[1265,1265],[1297,1297],[1322,1322],[1340,1340],[1354,1354],[1361,1361],[1370,1370],[1374,1374],[1373,1373],[1369,1369],[1362,1362],[1354,1354],[1341,1341],[1323,1323],[1300,1300],[1273,1273],[1246,1246],[1223,1223],[1210,1210],[1203,1203],[1197,1197],[1192,1192],[1189,1189],[1186,1186],[1186,1186],[1198,1198],[1234,1234],[1286,1286],[1351,1351],[1422,1422],[1494,1494],[1559,1559],[1608,1608],[1636,1636],[1642,1642],[1638,1638],[1623,1623],[1597,1597],[1563,1563],[1510,1510],[1424,1424],[1358,1358],[1290,1290],[1229,1229],[1188,1188],[1171,1171],[1186,1186],[1219,1219],[1266,1266],[1326,1326],[1389,1389],[1485,1456],[1610,1527],[1734,1604],[1850,1693],[1966,1768],[2080,1853],[2221,1943],[2395,2040],[2555,2138],[2707,2230],[2846,2313],[2980,2397],[3063,2456],[3094,2479],[3101,2485],[3113,2496],[3131,2512],[3151,2531],[3173,2551],[3194,2572],[3214,2590],[3230,2605],[3240,2615],[3244,2619]];function Q0(s){let e=Math.min(gl.length-1,Math.max(0,s*48-54)),t=Math.floor(e),n=gl[t],i=gl[Math.min(gl.length-1,t+1)];return n.map((r,o)=>(r+(i[o]-r)*(e-t))*1e-5)}var{clamp:ep,smoothstep:xl}=xt;function tp(s){let t=s.map(({x:d,z:_,w:y,d:v,round:M=.045})=>{let A=Math.min(M,y*.5,v*.5);return{x:d,z:_,w:y,d:v,ex:y*.5-A,ez:v*.5-A,r:.214+A}}),n=[{nx:1,nz:0,edge:-6.17},{nx:-1,nz:0,edge:-2.76},{nx:0,nz:1,edge:.324},{nx:0,nz:-1,edge:-6.827}],i={nx:0,nz:0,d:0};function r(d,_){if(_.edge!==void 0)return i.nx=_.nx,i.nz=_.nz,i.d=d.x*_.nx+d.z*_.nz-_.edge,i;let y=d.x-_.x,v=d.z-_.z,M=y-ep(y,-_.ex,_.ex),A=v-ep(v,-_.ez,_.ez),w=M*M+A*A;if(w>1e-14){let T=Math.sqrt(w);i.nx=M/T,i.nz=A/T,i.d=T-_.r}else{let T=Math.abs(y)-_.ex,b=Math.abs(v)-_.ez;i.nx=T>=b?y<0?-1:1:0,i.nz=b>T?v<0?-1:1:0,i.d=Math.max(T,b)-_.r}return i}let o=n.concat(t);function a(d){for(let _=0;_<12;_++){let y=!1;for(let v of o){let{nx:M,nz:A,d:w}=r(d,v);w<-1e-9&&(d.x-=M*w,d.z-=A*w,y=!0)}if(!y)break}}function c(d,_,y){d.x+=_,d.z+=y,a(d)}function l(d,_){let y={x:d,z:_};for(let v of o)if(r(y,v).d<-1e-6)return!1;return!0}function h(d,_,y,v){let M={x:d.x,z:d.z},A=1;for(;A<=7;A++){M.x+=_*.096,M.z+=y*.096;for(let w of o)if(w!==v&&r(M,w).d<-.003)return(A-1)*.096}return .672}function u(d,_,y,v){let M=0,A=null,w=0,T=0;for(let be of o){let oe=r(d,be),pe=-(_*oe.nx+y*oe.nz);if(pe<.005)continue;let Ee=.052+.33*pe;if(oe.d>=Ee)continue;let Q=(1-xl(oe.d,.028,Ee))*pe;Q>M&&(M=Q,A=be,w=oe.nx,T=oe.nz)}if(!A)return v.b&&r(d,v.b).d>.21&&(v.b=null),{x:_,z:y,scale:1};let b=-T*_+w*y,S=-(w*_+T*y),R=M/S,U=v.b===A?v.tx*-T+v.tz*w:0,L=A.edge!==void 0||A.z-A.d*.5<.14&&(T>.94&&A.w>2.9||A.d<.25),O=Math.sign(b),I=Math.abs(b);if(L)I<.075&&(O=0);else{let be=(d.x-A.x)*-T+(d.z-A.z)*w,oe=(Math.abs(T)*A.w+Math.abs(w)*A.d)*.5-Math.abs(be);if(Math.abs(U)>.45&&I<.42?O=Math.sign(U):I<.12&&oe<1.34?O=Math.sign(be)||1:I<.055&&(O=0),O&&I<.42){let pe=h(d,-T*O,w*O,A);pe<(U?.1:.27)&&h(d,T*O,-w*O,A)>pe+.26&&(O=-O)}}if(!O)return v.b=null,{x:_+T*b*R,z:y-w*b*R,scale:1-xl(R,.8,1)*.69};let N=-O*T,k=O*w;v.b=A,v.tx=N,v.tz=k;let z=_*(1-R)+N*R,W=y*(1-R)+k*R,Y=Math.hypot(z,W)||1,se=L?xl(I,.075,.34)*.91+.08:.82+.18*xl(I,0,.76);return{x:z/Y,z:W/Y,scale:1-(1-se)*R}}let f=(d,_)=>Math.hypot(d.x-_.x,d.z-_.z);function p(d,_){let y=Math.ceil(f(d,_)*24);for(let v=1;v<=y;v++)if(!l(d.x+(_.x-d.x)*v/y,d.z+(_.z-d.z)*v/y))return!1;return!0}let x=[];for(let{x:d,z:_,w:y,d:v}of s)for(let M of[-1,1])for(let A of[-1,1]){let w=d+M*(y/2+.214+.072),T=_+A*(v/2+.214+.072);l(w,T)&&x.push({x:w,z:T})}x.push({x:-1.69,z:3.35},{x:0,z:3.4},{x:1.454,z:3.368},{x:1.576,z:1.78});let g=x.map(d=>x.map(_=>p(d,_)?f(d,_):1/0));function m(d,_){if(a(_),p(d,_))return[_];let y=x.length,v=x.map(S=>p(d,S)?f(d,S):1/0),M=v.map(()=>-1),A=new Set(v.keys()),w=-1,T=1/0;for(;A.size;){let S=-1;for(let R of A)v[R]<T&&(S<0||v[R]<v[S])&&(S=R);if(S<0)break;A.delete(S),v[S]+f(x[S],_)<T&&p(x[S],_)&&(w=S,T=v[S]+f(x[S],_));for(let R of A){let U=v[S]+g[S][R];U<v[R]&&(v[R]=U,M[R]=S)}}if(w===-1)return[];let b=[_];for(;w!==-1;)b.unshift(x[w]),w=M[w];return b}return{move:c,resolve:a,find:m,ok:l,steer:u}}var bt=window.hubGames,rs=(s,e)=>{try{return e===void 0?localStorage.getItem("warden-starter."+s):(localStorage.setItem("warden-starter."+s,e),!0)}catch{return!1}},Lu=new Map(bt.map(s=>[s.id,s]));function Du(s){let e=new URL(s.url);if(e.protocol!=="https:"||e.username||e.password||!s.name?.trim()||!["Play","Playtest","Preview"].includes(s.kind))throw Error("Invalid game link");let t=Lu.get(s.id),n={id:s.id,url:e.href,name:s.name,kind:s.kind,custom:!0};if(t&&!t.url&&t.kind==="Preview"){let i=bt.findIndex(r=>r.id===s.id);return bt[i]={...t,...n},i}if(!/^local[0-9]+$/.test(s.id))throw Error("Reserved game");return bt.splice(-1,0,{...n,art:"treasure",color:16435830}),bt.length-2}function np(s){let e=bt.indexOf(s);e<0||!s.custom||(Lu.has(s.id)?bt[e]=Lu.get(s.id):bt.splice(e,1))}try{for(let s of JSON.parse(rs("added")||"[]"))Du(s)}catch{}var Jy=()=>Math.max(0,bt.findIndex(s=>s.id===rs("game"))),Pu=(s,e)=>(s%e+e)%e,_l=xt.smoothstep;function $y(s,e){let t=Zt(366,456),n=e[s.art].image;if(s.crop)t.drawImage(n,...s.crop,0,0,366,456);else{let i=n.height*.8;t.drawImage(n,(n.width-i)/2,0,i,n.height,0,0,366,456);let r=t.createLinearGradient(0,0,0,290);r.addColorStop(0,"#080e30"),r.addColorStop(1,"rgba(8,14,48,0)"),t.fillStyle=r,t.fillRect(0,0,366,290),t.font="900 58px sans-serif",t.textAlign="center",t.shadowColor="#380e26",t.shadowBlur=8,t.fillStyle="#fff5bc",s.name.toUpperCase().split(" ").slice(0,3).forEach((o,a)=>t.fillText(o,183,81+a*61,335))}return t.canvas}function ip(s,e){let t=Zt(960,720),n=on(t);n.generateMipmaps=!1,n.minFilter=Nt,n.anisotropy=1;let i=new wt(Nr.w,Nr.h,36,30),r=i.attributes.position;for(let T=0;T<r.count;T++){let b=r.getX(T),S=r.getY(T),R=b/(Nr.w*.5),U=S/(Nr.h*.5);r.setXYZ(T,b*(1-.041*U**6),S*(1-.046*R**6),.048*(1-.53*R*R-.47*U*U))}let o=new Ct({map:n});o.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 q=vMapUv-.5;
   outgoingLight=outgoingLight*(1.22-.54*dot(q,q))*(1.-.067*sin(1124.*q.y));
   outgoingLight+=vec3(.14,.16,.23)*max(0.,1.-18.*length((q-vec2(-.324,.42))*vec2(.55,1.62)));
   #include <opaque_fragment>`)};let a=new it(i,o);a.position.set(0,1.4,Nr.z),s.add(a);let c=new Map,l=Jy(),h=0,u=0,f=!0,p=-1,x=()=>bt[l],g=T=>{let b=bt[Pu(T,bt.length)];return c.has(b)||c.set(b,$y(b,e)),c.get(b)};function m(T,b=0){l=Pu(T,bt.length),h=b,rs("game",x().id),u=0,f=!0}function d(T){m(l+T,T)}let _=(T,b,S,R,U,L,O="",I=0)=>{t.beginPath(),t.roundRect(T,b,S,R,U),t.fillStyle=L,t.fill(),O&&(t.strokeStyle=O,t.lineWidth=I,t.stroke())};function y(T,b,S=45,R="#fff1c3",U=480,L=870){t.textAlign="center",t.fillStyle=R,t.font="900 "+S+"px monospace",t.fillText(T,U,b,L)}let v=Zt(960,720);v.drawImage(e.game.image,464,110,742,530,0,0,960,720);let M=v.createLinearGradient(0,0,0,720);M.addColorStop(.11,"#090941"),M.addColorStop(.6,"#311275"),M.addColorStop(.93,"#c6468a"),M.addColorStop(1,"#201751"),v.fillStyle=M,v.fillRect(0,0,960,720);for(let T=0;T<319;T++)v.fillStyle=T%5?"#9582ee":"#fffed0",v.fillRect(T*8971%960,T*T*371%716,T%4+1,T%4+1);for(let T=0;T<3;T++){v.fillStyle=["#872471","#571559","#180d46"][T];for(let b=0;b<960;b+=6){let S=604+T*48+Math.cos(.042*b+T*2)*12+Math.cos(b*.014+1)*22;v.fillRect(b,S,6,214)}}v.drawImage(e.game.image,543,121,584,69,107,18,746,90);let A="off";function w(T,b,S){if(u+=b,S!==A&&(S==="browse"&&(u=0),f=!0,A=S),!f&&(S==="idle"||T-p<.098))return;f=!1,p=T;let R=x();if(S==="idle")R.id==="park"?(t.drawImage(e.splash.image,0,0,1283,941,0,0,960,720),_(266,603,428,76,28,"#151138","#ffdf66",5),y("PRESS START",643,47,"#fff5c7")):(t.drawImage(v.canvas,0,0),t.drawImage(g(l),291,124,378,453),y("PRESS START",654,58));else{t.drawImage(v.canvas,0,0);let U=1-_l(u,0,.29);U>0&&(f=!0);for(let I of[-2,2,-1,1,0]){let N=I+h*U;if(Math.abs(N)>1.75)continue;let k=1-_l(Math.abs(N),0,1),z=237+k*91,W=320+k*86,Y=480+N*303-z/2,se=332-W/2;t.save(),t.shadowColor=k>.52?"#ffac24":"#6aa7ff",t.shadowBlur=k>.52?19:8,_(Y-4,se-4,z+8,W+8,19,"#1b1236",k>.5?"#ffdf4f":"#cfd8ff",k>.5?9:4),t.shadowBlur=0,t.beginPath(),t.roundRect(Y,se,z,W,14),t.clip(),t.drawImage(g(l+I),Y,se,z,W),t.restore()}for(let I of[-1,1]){let N=480+I*(445+Math.sin(T*5)*3);t.beginPath(),t.moveTo(N+I*18,329),t.lineTo(N-I*8,300),t.lineTo(N-I*8,358),t.fillStyle="#fff1c1",t.fill()}let L=R.kind==="Play"?"\u25B6 PLAY":R.kind==="Playtest"?"\u25B6 PLAYTEST":R.url?"PRIVATE PREVIEW":"PREVIEW";_(284,571,392,82,31,"#ffcf32","#ffe990",5),y(L,629,L.length>11?37:50,"#26132e");for(let I=0;I<Math.min(bt.length,19);I++){let N=bt.length<=19?I:Pu(l+I-9,bt.length);_(480+(I-(Math.min(bt.length,19)-1)*.5)*23-6,676,12,9,4,N===l?"#ffeb7b":"#8f7eba")}let O=u%10-5.2;S==="browse"&&R.id==="park"&&O>=0&&O<2.61&&(t.save(),t.globalAlpha=Math.min(_l(O,0,.21),1-_l(O,2.28,2.61)),_(139,116,682,433,18,"#100d32","#ffdf5a",6),t.drawImage(e["duck"+Math.min(10,Math.floor(O*4.7))].image,148,127,664,372),y("SPLASH FORCE",536,30,"#ffec95"),t.restore()),S==="detail"&&(_(46,78,868,568,26,"#100d32fa","#68d2ff",5),t.drawImage(g(l),90,187,243,304),y(R.kind.toUpperCase(),162,39,"#88e6ff",614,488),y(R.name,250,51,"#fff2b9",614,490),y(R.url?"Private game link":"Coming soon",348,42,"#fff",614,456),y(R.url?"Sign-in may be required":"No play link yet",411,29,"#e4bfd6",614,517),_(111,531,302,74,22,"#382957"),y("\u2039 BACK",582,40,"#fff",262),_(508,531,338,74,22,"#ffce35"),y(R.url?"OPEN SITE":"ADD LINK",582,40,"#291532",677))}n.needsUpdate=!0}return{glass:a,ctx:t,map:n,draw:w,selected:x,cover:g,select:m,step:d,get idx(){return l},refresh(){f=!0}}}function Nu(s,e=!1){let t=s.ctx,n,i,r,o,a,c,l,h,u=e?0:Number(rs("best")||0),f;function p(){n=0,i=0,r=0,o=[],a=!1,c=!1,l=!1,h=-1,f=0}function x(g,m){if(l)return;r=Math.min(1,Math.max(-1,r+g*(m||+c-a)*2.67)),n+=g,n>=32&&(l=!0,u=Math.max(u,i),e||rs("best",String(u))),n-h>.79&&n<30.4&&(h=n,o.push({x:Math.sin(n*2.71)*.89,y:.02,good:Math.cos(n*.921)>.02}));for(let M of o)M.y+=g*(.53+.0066*n),M.y>.813&&!M.done&&(M.done=!0,Math.abs(M.x-r)<.25&&(M.hit=!0,i=Math.max(0,i+(M.good?100:-50)),f=M.good?1:-1));if(o=o.filter(M=>M.y<1.25),f*=Math.pow(.009,g),!l&&Math.floor(n*30)===Math.floor((n-g)*30))return;function d(M,A,w,T,b="#fff7d1"){t.font="900 "+T+"px monospace",t.textAlign="center",t.fillStyle="#331638",t.fillText(M,A,w+4),t.fillStyle=b,t.fillText(M,A,w)}function _(M,A,w,T,b){t.fillStyle=b,t.fillRect(M,A,w,T)}let y=t.createLinearGradient(0,0,0,208);y.addColorStop(0,"#321174"),y.addColorStop(1,"#ff816d"),_(0,0,960,260,y),_(0,208,960,512,"#472772"),t.fillStyle="#ffe46a",t.beginPath(),t.arc(480,189,69,Math.PI,2*Math.PI),t.fill();for(let M=0;M<960;M+=8){let A=210-69*Math.abs(Math.cos(M*.013))*(Math.abs(480-M)/480)-14*Math.sin(M*.05);_(M,A,8,218-A,"#512361")}for(let M=0;M<514;M+=4){let A=M*.732+63,w=206+M;_(480-A,w,2*A,4,"#221d42");let T=Math.floor(340/(M/500+.2)/40+n*3.2)%2;for(let b of[-1,1])_(480+b*A,w,A*.067,4,T?"#ff3b9c":"#80dbff"),T&&_(480+b*A*.34,w,A*.027,4,"#8a7496")}for(let M of o.slice().reverse()){if(M.hit)continue;let A=M.y**1.76,w=480+M.x*(60+A*263),T=212+A*495,b=21+A*87;M.good?d("\u2605",w,T,b,"#ffd139"):(d("\u25B2",w,T,b,"#ff573b"),_(w-b*.217,T-b*.33,.44*b,.1*b,"#fff3ce"))}let v=480+r*242;_(v-61,618,122,24,"#070516"),_(v-74,567,148,60,"#d41b3c"),_(v-53,534,106,49,"#fb6829"),_(v-45,540,90,29,"#372668"),_(v-69,605,138,12,"#33162c");for(let M of[-1,1])_(v-17+M*49,577,34,16,"#ffeda5"),_(v-15+M*50,624,30,17,"#171226");d("RUNE RALLY",480,66,38),d(String(i).padStart(4,"0"),146,66,46,"#ffe465"),d(Math.max(0,32-Math.floor(n))+"s",820,66,42),!e&&n<3.5&&d("\u25C0   Collect stars   \u25B6",480,375,38),Math.abs(f)>.26&&d(f>0?"+100":"\u221250",v,517,42,f>0?"#ffc937":"#fa8580"),l&&(_(120,166,720,389,"#150e38ed"),d("FINISH",480,259,74,"#ffbd55"),d(i+" PTS   BEST "+u,480,352,41),d("Tap to race again",480,466,39,"#6cecff")),s.map.needsUpdate=!0}return{start:p,step:x,get done(){return l},input(g){a=g<0,c=g>0}}}function sp(s){let e=s.userData.display,t=Nu({ctx:e,map:s},!0),n=-1,i=0;return t.start(),r=>{let o=Math.min(.125,r-n);if(!(o<.079)){n=r,i>27&&(t.start(),i=0),i+=o,t.step(o,.58*Math.cos(i*2.43)),e.fillStyle="#1412342e";for(let a=0;a<720;a+=10)e.fillRect(0,a,960,3);i%6<2.55&&(e.font="bold 67px monospace",e.fillStyle="#24172b",e.textAlign="center",e.fillText("PRESS START",480,394),e.fillStyle="#fff1ac",e.fillText("PRESS START",480,388))}}}var jy=(s,e,t,n,i)=>t+.5*s*(n-e+s*(2*e-5*t+4*n-i+s*(3*(t-n)+i-e))),{smoothstep:di,lerp:Vr,clamp:os}=xt,rp=(s,e,t)=>s.map((n,i)=>Vr(n,e[i],t)),op=[0,1.258,3.797,0,1.24,.77,63],Qy=[0,1.39,2.223,0,1.28,.78,56],ev=[0,1.4,1.38,0,1.4,.766,55],as=[[0,[-.107,1.62,.986,0,.927,3.51,48]],[.57,[-.075,1.614,1.02,0,.895,3.56,47.4]],[1.28,[.016,1.52,1.176,0,.714,3.595,40.5]],[1.91,[.161,1.39,1.353,0,.784,3.681,41.1]],[2.32,[.277,1.319,1.454,.032,.75,3.624,39]],[2.9,[.45,1.156,1.664,.093,.66,3.451,36.8]],[3.288,[.524,1.115,1.811,.069,.77,3.56,35.2]],[3.68,[.555,1.106,1.949,.023,.948,3.718,33.5]],[4.12,[.546,1.091,2.031,.004,.977,3.76,33.3]]];function tv(s){let e=as.findIndex(l=>l[0]>=s);if(e<0)return as.at(-1)[1];if(!e)return as[0][1];let[t,n]=as[e-1],[i,r]=as[e],o=(s-t)/(i-t),a=as[Math.max(0,e-2)][1],c=as[Math.min(as.length-1,e+1)][1];return n.map((l,h)=>jy(o,a[h],l,r[h],c[h]))}function ap(s,e,t){let n=-.078,i=0,r=null,o=null,a=e.root.position;function c(d){s.position.fromArray(d),s.lookAt(...d.slice(3,6)),s.fov=d[6],s.updateProjectionMatrix(),s.updateMatrixWorld()}let l=n,h=0,u=a.clone(),f=0,p=0,x=0;function g(d,_=!1){let y=Math.atan2(Math.sin(n-l),Math.cos(n-l));l+=_?y:os(y*(1-Math.exp(-d*17)),-d*6.5,d*6.5),h=Vr(h,i,_?1:1-Math.exp(-d*13));let v=Math.sin(l),M=Math.cos(l),A=s.aspect<1,T=.275+di(s.aspect,.7,1.9)*.725,b=Math.max(d,.001),S=1-Math.exp(-d*4.7);f=_?0:Vr(f,os((a.x-u.x)/b,-1.38,1.38),S),p=_?0:Vr(p,os((a.z-u.z)/b,-1.38,1.38),S),u.copy(a);let R=-1.7-a.x,U=3.6-a.z,L=R*M-U*v,O=os(L*.46,-1.96,1.96)*T;x=Vr(x,O,_?1:1-Math.exp(-d*6.2));let I=Math.max(0,(A?1.72:1.31)*s.aspect-.32),N=os(x+T*.265*(f*M-p*v),-I,I),k=.58-.185*(f*v+p*M),z=a.clone().add(Je(M*N-v*k,.88+h*.28,-v*N-M*k)),W=Math.max(Math.abs(4*v+a.x+M*N+1.7)-4.8,Math.abs(4*M+a.z-v*N-3.6)-3.6),Y=(A?3.79:4.12)-.68*di(W,1.18,3.89),se=os(2.51+h+.087*di(a.z,2.1,3.4),1.72,2.59);return[...a.clone().add(Je(v*Y+M*N,se,M*Y-v*N)).toArray(),...z.toArray(),A?66:54]}function m(d,_,y){let v=g(y,!o||!["walk","route","align"].includes(d)),M=s.aspect;if(s.near=.024,["walk","route","align"].includes(d))s.near=.125;else if(d==="sit"||d==="rise"){let b=d==="rise"?5.48-_*1.52:_;s.near=b<.129?.125:.024}let A=(b,S)=>{let R=b.slice();return R[6]=Math.max(b[6],2*Math.atan(S/2/(b[2]-.779)/M)*180/Math.PI),R[6]>90&&(R[2]=.78+S/(2*M),R[6]=90),R},w=A(Qy,1.53);M<1&&(w=[0,1.394,3.274,0,1.36,.78,Math.min(95,Math.max(42,2*Math.atan(1.535/5/M)*180/Math.PI))]);let T=0;if(e.root.visible=!0,d==="walk"||d==="route"||d==="align")o=v,r=o,c(o);else if(d==="sit"||d==="rise"){let b=d==="rise"?5.48-_*1.52:_,S=4+.125;if(b<S){let R=tv(Math.max(b,0)).slice(),U=2*Math.atan((.337-.067*di(b,1.5,3.5))/M)*180/Math.PI;M<1.28&&(R[6]=Math.max(R[6],Math.min(87,U))),c(b<.129?r||v:R),T=di(b,S-.116,S)*.96}else{let R=op.slice(),U=di(b,S+.395,S+.981);R[4]-=(1-U)*3.158;let L=os(2*Math.atan(.492/M)*180/Math.PI,76,101);R[6]=Vr(L,op[6],U);let O=di(b,S+.697,5.48);c(rp(R,w,O)),e.root.visible=O<.48,T=(1-di(b,S,S+.113))*.96}}else{r=o=v,e.root.visible=!1;let b=d==="launch"?di(_,0,.73):d==="race"?1:0;c(rp(w,A(ev,1.34),b)),d==="launch"&&(T=di(_,.456,.79))}t.hidden=T<=0,t.style.opacity=T}return{get yaw(){return l},rotate(d,_){n-=d,i=os(i+_,-.64,.16)},reset(){n=.055,i=0},draw:m}}function cp(){let s,e,t=!1;function n(){if(!s){s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain(),e.gain.value=0,e.connect(s.destination);let o=s.createBuffer(1,s.sampleRate*4,s.sampleRate),a=o.getChannelData(0),c=0;for(let f=0;f<a.length;f++)c=.84*c+.16*(2*Math.random()-1),a[f]=c;let l=s.createBufferSource(),h=s.createBiquadFilter(),u=s.createGain();u.gain.value=.138,h.type="lowpass",h.frequency.value=2700,l.buffer=o,l.loop=!0,l.connect(h).connect(u).connect(e),l.start()}return s.resume().catch(()=>{}),t=!t,e.gain.setTargetAtTime(t?.68:0,s.currentTime,.07),t}function i(o,a=.09,c=.044,l="triangle",h=0){if(!t)return;let u=s.createOscillator(),f=s.createGain(),p=s.currentTime+h;u.type=l,u.frequency.value=o,u.connect(f).connect(e),f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(c,p+.007),f.gain.exponentialRampToValueAtTime(2e-4,p+a),u.start(p),u.stop(p+a+.017)}function r(){[330,494,660,988].forEach((o,a)=>i(o,.25,.048,"triangle",.076*a))}return{enable:n,play:i,start:r}}var Fi=s=>document.getElementById(s);function lp(s,e,t,n){let i=Fi("sheet"),r=Fi("panel"),o=(u,f)=>{n(),i.innerHTML="<h2><small>Sarno Arcade</small>"+u+"</h2>"+f,r.open||r.showModal(),r.scrollTop=0};Fi("close").onclick=()=>r.close(),r.onclick=u=>{u.target===r&&r.close()};function a(){o("Friday night",'<button id="inspect">Inspect the Warden</button><p><b>Left thumb</b> \u2014 drag the stick or start a drag on the left half to walk.</p><p><b>Right thumb</b> \u2014 drag on the right half to look around. You can use both thumbs at once. Tap the floor to walk there.</p><p><b>Tour</b> gives you five close-ups. Swipe sideways or use the arrows. Choose End tour to resume walking. T opens or closes the tour.</p><p>On a keyboard, walk with WASD. Drag with the mouse or use Q and E to look. C centers the camera.</p><p>Tap the upright cabinet to queue Rune Rally. Tap the couch or the TV, or use <b>Sit &amp; play</b>. You can press Enter to interact. From the couch, swipe or use the arrows to browse. Tap the middle cover or press Enter to select. Back or Escape returns you to the room.</p><p><b>Play</b> opens an original game. <b>Preview</b> shows artwork or a private link. <b>Playtest</b> is an experiment you can try here.</p><p>In Rune Rally, steer left and right to collect stars and dodge cones.</p><button class="hot" id="ready">Got it</button>'),Fi("inspect").onclick=()=>{let u=new URL(location.href);u.searchParams.set("mantle","1"),location.assign(u.href)},Fi("ready").onclick=()=>r.close()}function c(){rs("added",JSON.stringify(bt.filter(u=>u.custom)))||t("Storage unavailable. Changes last for this session only.",4)}function l(u){o("Add a game",'<form id="editor"><label>Game name<input required name="title" maxlength="36" autocomplete="off"></label><label>Original HTTPS link<input required type="url" placeholder="https://" name="url" pattern="https://.+" autocomplete="off"></label><label>Availability<select name="kind"><option>Play</option><option>Playtest</option><option>Preview</option></select></label><p>Saved only in this browser. Keep a copy of important links.</p><button class="hot">Save game</button></form>');let f=Fi("editor");u&&(f.elements.title.value=u.name),f.onsubmit=p=>{p.preventDefault();let x;try{if(x=new URL(f.elements.url.value),x.protocol!=="https:"||x.username||x.password||!f.elements.title.value.trim())throw Error()}catch{f.elements.url.setCustomValidity("Use a valid HTTPS address and give the game a name."),f.elements.url.reportValidity(),f.elements.url.oninput=()=>f.elements.url.setCustomValidity("");return}let g=f.elements.title.value.trim(),m={id:g===u?.name?u.id:"local"+Date.now(),url:x.href,name:g,kind:f.elements.kind.value};s.select(Du(m)),c(),h()}}function h(){if(o("All Games",'<div class="grid" id="tiles"></div><button class="hot" id="add">+ Add game</button> <button id="tips">Controls</button>'),bt.forEach((u,f)=>{let p=document.createElement("button");p.className="entry";let x=new Image;x.src=s.cover(f).toDataURL("image/jpeg",.82),x.alt="";let g=document.createElement("span");g.textContent=u.name;let m=document.createElement("small");m.textContent=u.kind+(u.custom?" \xB7 Saved":""),m.className=u.kind,g.append(m),p.append(x,g),p.onclick=()=>{r.close(),e(f)},Fi("tiles").append(p)}),Fi("tips").onclick=a,Fi("add").onclick=()=>l(),bt.some(u=>u.custom)){let u=document.createElement("button");u.textContent="Remove links",u.onclick=()=>{o("Remove a saved link","<p>Only links added in this browser can be removed.</p>");for(let f of bt.filter(p=>p.custom)){let p=document.createElement("button");p.textContent="Remove "+f.name,p.onclick=()=>{if(confirm("Remove the saved link for "+f.name+"?")){let x=s.selected().id;np(f),s.select(Math.max(0,bt.findIndex(g=>g.id===x))),c(),h()}},i.append(p)}},i.append(u)}}return{open:h,help:a,add:l}}var rt=s=>document.getElementById(s),nv=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),hp=xt.smoothstep;function iv(s,e){let t=Math.hypot(s,e);if(t<.115)return[0,0];let n=Math.min(1,(t-.115)/.805),i=n*(1.24-.24*n);s*=hp(Math.abs(s/t),.047,.19),e*=hp(Math.abs(e/t),.047,.19);let r=i/Math.hypot(s,e);return[s*r,e*r]}async function sv(){j0(rt("panel"));let s=rt("room"),e=new sl({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1}),t=new go,n=new Dt(52,1,.026,30);t.background=new De(1575963);let i=rt("shade"),r=rt("stick"),o=rt("panel"),a=document.querySelector("nav"),c={keys:new Set,x:0,y:0},l=cp(),h="walk",u=0,f=0,p=!1,x=[],g=0,m=0,d=0,_=0,y=!1,v=0,M=1;function A(){let q=s.clientWidth||innerWidth,re=s.clientHeight||innerHeight;n.aspect=q/re,e.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(21e5/(q*re)))*M),e.setSize(q,re,!1),n.updateProjectionMatrix()}if(A(),new URLSearchParams(location.search).has("mantle"))return Z0({scene:t,renderer:e,camera:n,canvas:s,size:A});let[w,T,b]=await Promise.all([N0(),cl(t,ll(t)),J0(t)]),S=await dl(T);rt("load").textContent="Switching on the stereo\u2026";let R=U0(t,w),U=tp(R.solid),L=ip(t,w),O=K0(n,rt("caption")),I=ap(n,T,i),N=T.root.position,k=Nu(L),z=sp(w.demo),W=x0();N.set(-1.768,.012,3.885);let Y={hero:T,pos:N,speed:0,view:{space:U}},se=new Go,be=new ce,oe=new Pt(Je(-1.31,0,3.77),Je(1.31,1.164,4.85)),pe=new Pt(Je(-1.855,0,0),Je(1.855,2.77,.775)),Ee=new Pt(Je(-.82,0,2.105),Je(.82,.744,2.894)),X=new Pt(Je(-4.432,0,.13),Je(-3.558,1.91,1.05));function Q(q,re=2.4){rt("feedback").textContent=q,m=re,rt("feedback").hidden=!q}let ye=$0({canvas:s,stick:r,input:c,cam:I,race:k,mode:()=>h,tap:ee,turn:ie,curve:iv});function xe(){c.keys.clear(),ye.clear()}function me(){xe(),W.stop(),Y.speed=0,x=[],p=!1}function Se(){let q=h==="walk"||h==="route",re=h==="browse"||h==="detail",Ce=h==="sit"||h==="rise"||h==="align",B=h==="tour";rt("tour").hidden=!q,rt("caption").hidden=!B,rt("prev").setAttribute("aria-label",B?"Previous view":"Previous game"),rt("next").setAttribute("aria-label",B?"Next view":"Next game"),r.hidden=!q,rt("use").hidden=!q&&!Ce,rt("use").textContent=q?p?"Cancel":"Sit & play":"Skip",rt("remote").hidden=!B&&h!=="browse"&&h!=="race",rt("back").hidden=!B&&!re&&h!=="race",rt("back").textContent=B?"\u2039  End tour":h==="browse"?"\u2039  Stand up":"\u2039  Back",a.hidden=!q&&!re,rt("audio").hidden=re&&innerWidth<650,rt("help").hidden=re&&innerWidth<650,rt("status").textContent=re?L.selected().name+" "+L.selected().kind:h}function fe(q){h=q,u=0,h!=="walk"&&h!=="route"&&xe(),Se()}function D(){me(),N.set(0,.012,Ni),T.turn.rotation.y=Math.PI,I.reset(),fe("browse"),L.refresh(),Q("")}function ne(q,re,Ce=!1){if(h!=="walk"&&h!=="route")return;let B=U.find(N,{x:q,z:re});if(!B.length){Q("Tap an open spot on the floor.");return}x=B,p=Ce,Ce&&I.reset(),fe("route")}function K(){ne(0,Ni,!0)}function Z(q){L.select(q),l.play(551),D()}let j=lp(L,Z,Q,me);o.addEventListener("close",()=>{h==="detail"&&L.selected().kind!=="Preview"&&fe("browse"),L.refresh(),Se()});function he(){if(!(h!=="walk"&&h!=="route")){me(),Q(""),fe("tour"),T.root.visible=!1;for(let q of["player","bootL","bootR","toeL","toeR"])R.uniforms[q].value.set(0,50,0);O.show(0)}}rt("tour").onclick=he,rt("games").onclick=j.open,rt("help").onclick=j.help,rt("audio").onclick=()=>{let q=l.enable();rt("audio").textContent=q?"Sound on":"Sound off",l.play(523)};function ie(q){h==="tour"&&O.show(q),h==="browse"&&(L.step(q),g=q,l.play(q>0?660:494),Se())}function ae(){if(o.open){o.close();return}if(h==="tour"){fe("walk"),xe(),I.draw(h,u,.12);return}if(h==="detail"||h==="race"||h==="launch"){D();return}if(h==="browse"){fe("rise"),I.reset();return}if(h==="sit"){fe("rise"),u=(5.48-v)/1.52;return}if(h==="align"||h==="route"){me(),fe("walk");return}h==="rise"&&(me(),fe("walk"))}function ze(){h==="sit"||h==="align"?D():h==="rise"&&fe("walk")}function Be(){if(o.open)return;let q=L.selected();h==="walk"||h==="route"?p?ae():K():["align","sit","rise"].includes(h)?ze():h==="race"?k.done&&k.start():h==="browse"&&q.kind==="Preview"?(fe("detail"),l.play(392)):(h==="browse"||h==="detail")&&(q.url||q.id==="rally"?(y=!1,l.start(),fe("launch")):j.add(q))}rt("use").onclick=Be,rt("back").onclick=ae;for(let q of[-1,1]){let re=rt(q<0?"prev":"next");re.onclick=()=>ie(q),re.onpointerdown=Ce=>{h==="race"&&(re.setPointerCapture(Ce.pointerId),k.input(q))},re.onlostpointercapture=()=>k.input(0)}function P(){let q=L.selected();if(q.id==="rally"){fe("race"),k.start();return}if(!(!q.url||y)){y=!0;try{history.replaceState({wardenStarter:!0,id:q.id},""),sessionStorage.setItem("warden-starter-return",q.id)}catch{}location.assign(q.url)}}function E(){let q=history.state?.wardenStarter&&history.state.id;try{q=q||sessionStorage.getItem("warden-starter-return"),sessionStorage.removeItem("warden-starter-return")}catch{}if(q){let re=bt.findIndex(Ce=>Ce.id===q);re!==-1&&L.select(re),D(),y=!1;try{history.replaceState(null,"")}catch{}}}addEventListener("pageshow",q=>{q.persisted&&E()}),addEventListener("blur",xe),addEventListener("pagehide",xe),addEventListener("orientationchange",xe),screen.orientation?.addEventListener?.("change",xe),addEventListener("keydown",q=>{if(o.open)return;let re=q.key.toLowerCase();q.metaKey||q.ctrlKey||q.altKey||([" ","arrowup","arrowdown","arrowleft","arrowright","enter"].includes(re)&&q.preventDefault(),q.repeat||(["enter"," ","f"].includes(re)?Be():re==="escape"||re==="backspace"?ae():re==="g"&&!a.hidden?j.open():re==="?"&&!a.hidden?j.help():re==="t"?h==="tour"?ae():he():re==="c"&&h!=="tour"?I.reset():re==="p"&&h!=="launch"?rt("hud").hidden=!rt("hud").hidden:["arrowleft","a"].includes(re)?ie(-1):["arrowright","d"].includes(re)&&ie(1)),c.keys.add(re))}),addEventListener("keyup",q=>c.keys.delete(q.key.toLowerCase()));function V(q,re){let Ce=s.getBoundingClientRect();be.set((q-Ce.left)/Ce.width*2-1,1-(re-Ce.top)/Ce.height*2),se.setFromCamera(be,n)}function ee(q,re){if(V(q,re),h==="browse"||h==="detail"){let Ce=se.intersectObject(L.glass)[0]?.uv;if(!Ce)return;h==="detail"?Ce.x<.51?ae():Be():Ce.x<.32?ie(-1):Ce.x>.68?ie(1):Be()}else if(h==="walk"||h==="route"){if(n.position.z>=1.085&&se.ray.intersectsBox(X)){L.select(bt.findIndex(B=>B.id==="rally")),K(),Q("Rune Rally  \u2022  Playtest");return}if(R.hitSeat(se,oe)||se.ray.intersectsBox(Ee)||n.position.z>=.92&&se.ray.intersectsBox(pe)){K();return}let Ce=se.ray.intersectPlane(new An(Je(0,1,0),0),Je());Ce&&ne(Ce.x,Ce.z)}}let ue=-1;s.onwheel=q=>{h==="browse"&&f-ue>.215&&(ie(Math.sign(q.deltaX||q.deltaY)),ue=f)};let te=(...q)=>q.some(re=>c.keys.has(re));function Ne(q){if(o.open)return;if(f+=q,u+=q,h==="tour"){L.draw(f,q,"idle"),z(f),b.tick(q,f,n.position,n);return}m>0&&(m-=q)<=0&&(rt("feedback").hidden=!0);let re=Number(te("d","arrowright"))-Number(te("a","arrowleft")),Ce=Number(te("s","arrowdown"))-Number(te("w","arrowup"));if(h==="walk"||h==="route"){let de=Number(te("q"))-Number(te("e"));de&&I.rotate(-q*de*1.94,0);let le=c.x+re,Fe=c.y+Ce,Ye=Math.sin(I.yaw),ut=Math.cos(I.yaw),st=le*ut+Fe*Ye,an=-le*Ye+Fe*ut,en=1e5,Oi=Math.min(1,Math.hypot(st,an));if(Oi>.026?h==="route"&&(x=[],p=!1,fe("walk")):Oi=0,h==="route"){let Fn=x[0];if(!Fn)p=!1,fe("walk");else if(st=Fn.x-N.x,an=Fn.z-N.z,en=Math.hypot(st,an),Oi=Math.min(1,.34+en*3),en<(x.length>1?.065:.027)&&(x.shift(),!x.length)){let Gr=p;Oi=0,me(),fe(Gr?"align":"walk")}}(h==="walk"||h==="route")&&(W.move(Y,q,st,an,Oi*(te("shift")?.54:1),en,h==="walk"),d+=q*Y.speed,d>.51&&(d-=.51,l.play(103,.136,.068)))}else Y.speed=0;if(h==="align"){let de=1-Math.exp(-q*12);N.x*=1-de,N.z+=(Ni-N.z)*de,T.turn.rotation.y+=nv(Math.PI,T.turn.rotation.y)*de,u>.416&&(N.set(0,.012,Ni),T.turn.rotation.y=Math.PI,fe("sit"))}h==="sit"&&(u>=1.24&&u-q<1.24&&l.play(79,.155,.072,"sine"),u>=2.93&&u-q<2.93&&l.play(296,.064,.035),u>=3.57&&u-q<3.57&&l.play(430,.042,.031),u>=4+.16&&u-q<4+.16&&l.start(),u>=5.48&&D()),h==="rise"&&u>=5.48/1.52&&(fe("walk"),I.reset()),h==="launch"&&u>.793&&P(),h==="launch"&&u>3.4&&y&&(D(),Q("Use the original game link from a browser."));let B=["route","walk","align"].includes(h),ge=B?-1:h==="sit"?u:h==="rise"?5.48-u*1.52:5.48+u;v=ge,B||h==="sit"||h==="rise"||T.root.visible?T.tick(q,Y.speed,ge,g):h==="browse"&&u<.035&&T.tick(q,Y.speed,ge,0),(B||h==="sit"||h==="rise")&&S.tick(q,Y.speed,ge),g*=Math.exp(-q*11),h==="race"?k.step(q,re):L.draw(f,q,h==="detail"?"detail":B||(h==="sit"||h==="rise")&&ge<4+.14?"idle":"browse");let Te=new De(L.selected().color);R.uniforms.spill.value.lerp(Je(Te.r,Te.g,Te.b).multiplyScalar(.93+Math.sin(f*4)*.071),q*6),T.glow.color.copy(Te),R.uniforms.controller.value.copy(T.pad.one.position),!B&&T.root.visible?(T.bones.Hip.getWorldPosition(R.uniforms.sitter.value),R.uniforms.seatLoad.value.fromArray(Q0(ge))):(R.uniforms.sitter.value.set(0,2,0),R.uniforms.seatLoad.value.set(0,0)),B&&z(f),R.update(f,N,T.bones),I.draw(h,u,q),b.tick(q,f,N,n)}function Me(){T.root.visible&&S.update(),R.cull(n,b.dog),e.render(t,n)}let Ue=s.clientWidth;function Ie(){s.clientWidth!==Ue&&xe(),Ue=s.clientWidth,A(),Se(),h==="tour"?O.frame():I.draw(h,u,.16),Me()}addEventListener("resize",Ie),window.visualViewport?.addEventListener("resize",Ie),addEventListener("pageshow",Ie),rt("boot").hidden=!0,rt("hud").hidden=!1,Se(),E(),Ne(.016),Me(),document.addEventListener("visibilitychange",()=>{document.hidden?xe():Ie()});let _e={cape:S,pet:b,cameraControl:I,roomUniforms:R.uniforms,scene:t,camera:n,renderer:e,tick:Ne,paint:Me,tv:L,hero:T,space:U,canvas:s,get state(){return{mode:h,elapsed:u,position:N.toArray(),path:x,id:L.selected().id,speed:Y.speed,screen:[innerWidth,innerHeight]}}};window.arcadeTestHook?.(_e);let Ae=performance.now();function He(q){let re=Math.min(.116,Math.max(.001,(q-Ae)/1e3));if(Ae=q,!document.hidden&&!o.open){for(let Ce=0,B=Math.ceil(re/.034);Ce<B;Ce++)Ne(re/B);Me()}requestAnimationFrame(He)}window.hold||requestAnimationFrame(He)}sv().catch(s=>{console.error(s),rt("load").textContent="Could not start the room. "+s.message});})();
