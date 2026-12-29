var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kf=0,Vh=1,zf=2;var ra=1,Vf=2,lo=3,si=0,xn=1,ln=2,Zi=0,fr=1,Gh=2,Hh=3,Wh=4,Gf=5,Os=100,Hf=101,Wf=102,Xf=103,qf=104,Yf=200,Zf=201,jf=202,Jf=203,ul=204,fl=205,Kf=206,$f=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Dl=0,Nl=1,Fl=2,dr=3,Ul=4,Ol=5,Bl=6,kl=7,Xh=0,od=1,ad=2,Li=0,qh=1,Yh=2,Zh=3,jh=4,Jh=5,Kh=6,$h=7;var Qh=300,Ws=301,_r=302,zl=303,Vl=304,oa=306,Gi=1e3,Vi=1001,dl=1002,Qt=1003,ld=1004;var aa=1005;var Et=1006,Gl=1007;var pi=1008,eu=1008,ai=1009,tu=1010,nu=1011,co=1012,Hl=1013,li=1014,Zn=1015,ji=1016,Wl=1017,Xl=1018,ho=1020,iu=35902,su=35899,ru=1021,ou=1022,Pn=1023,Hi=1026,Xs=1027,uo=1028,ql=1029,Ms=1030,Yl=1031;var Zl=1033,la=33776,ca=33777,ha=33778,ua=33779,jl=35840,Jl=35841,Kl=35842,$l=35843,Ql=36196,ec=37492,tc=37496,nc=37488,ic=37489,sc=37490,rc=37491,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,vc=37820,_c=37821,yc=36492,Mc=36494,bc=36495,Sc=36283,wc=36284,Tc=36285,Ac=36286;var Bo=2300,pl=2301,cl=2302,Uh=2400,Oh=2401,Bh=2402;var cd=3200;var hd=0,ud=1,bs="",ii="srgb",pr="srgb-linear",ko="linear",Dt="srgb";var hr=7680;var kh=519,fd=512,dd=513,pd=514,fo=515,md=516,gd=517,Ec=518,xd=519,ml=35044,au=35048;var lu="300 es",Pi=2e3,zo=2001;function cu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function e0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=Qr("canvas");return n.style.display="block",n}var _f={},eo=null;function Vo(...n){let e="THREE."+n.shift();eo?eo("log",e,...n):console.log(e,...n)}function Ye(...n){let e="THREE."+n.shift();eo?eo("warn",e,...n):console.warn(e,...n)}function je(...n){let e="THREE."+n.shift();eo?eo("error",e,...n):console.error(e,...n)}function to(...n){let e=n.join(" ");e in _f||(_f[e]=!0,Ye(...n))}function _d(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,Uo=Math.PI/180,no=180/Math.PI;function vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function hu(n,e){return(n%e+e)%e}function t0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function n0(n,e,t){return n!==e?(t-n)/(e-n):0}function Oo(n,e,t){return(1-t)*n+t*e}function i0(n,e,t,i){return Oo(n,e,1-Math.exp(-t*i))}function s0(n,e=1){return e-Math.abs(hu(n,e*2)-e)}function r0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function o0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function a0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function l0(n,e){return n+Math.random()*(e-n)}function c0(n){return n*(.5-Math.random())}function h0(n){n!==void 0&&(yf=n);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u0(n){return n*Uo}function f0(n){return n*no}function d0(n){return(n&n-1)===0&&n!==0}function p0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function m0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function g0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*h,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Vn={DEG2RAD:Uo,RAD2DEG:no,generateUUID:vs,clamp:dt,euclideanModulo:hu,mapLinear:t0,inverseLerp:n0,lerp:Oo,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:f0,isPowerOfTwo:d0,ceilPowerOfTwo:p0,floorPowerOfTwo:m0,setQuaternionFromProperEuler:g0,normalize:Ut,denormalize:Ri},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==x){let m=l*f+c*p+h*x+u*v;m<0&&(f=-f,p=-p,x=-x,v=-v,m=-m);let d=1-a;if(m<.9995){let _=Math.acos(m),g=Math.sin(_);d=Math.sin(d*_)/g,a=Math.sin(a*_)/g,l=l*d+f*a,c=c*d+p*a,h=h*d+x*a,u=u*d+v*a}else{l=l*d+f*a,c=c*d+p*a,h=h*d+x*a,u=u*d+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*f,e[t+1]=l*x+h*f+c*u-a*p,e[t+2]=c*x+h*p+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new k,Mf=new qn,rt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],x=i[8],v=s[0],m=s[3],d=s[6],_=s[1],g=s[4],y=s[7],S=s[2],w=s[5],b=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*g+l*w,r[6]=o*d+a*y+l*b,r[1]=c*v+h*_+u*S,r[4]=c*m+h*g+u*w,r[7]=c*d+h*y+u*b,r[2]=f*v+p*_+x*S,r[5]=f*m+p*g+x*w,r[8]=f*d+p*y+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=t*u+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new rt,bf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let n={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return to("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return to("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pr]:{primaries:e,whitePoint:i,transfer:ko,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var Mt=x0();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=Qr("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_s(t[i]/255)*255):t[i]=_s(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var _0=0,vh=new k,Nn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=Et,o=pi,a=Pn,l=ai,c=n.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=vs(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Qh;Nn.DEFAULT_ANISOTROPY=1;var en=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,y=(p+1)/2,S=(d+1)/2,w=(h+f)/4,b=(u+v)/4,C=(x+m)/4;return g>y&&g>S?g<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(g),s=w/i,r=b/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=C/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=b/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Nn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bs=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),Xa.subVectors(this.max,Po),kr.subVectors(e.a,Po),zr.subVectors(e.b,Po),Vr.subVectors(e.c,Po),Is.subVectors(zr,kr),Ls.subVectors(Vr,zr),or.subVectors(kr,Vr);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-or.z,or.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,or.z,0,-or.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-or.y,or.x,0];return!_h(t,kr,zr,Vr,Xa)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,kr,zr,Vr,Xa))?!1:(qa.crossVectors(Is,Ls),t=[qa.x,qa.y,qa.z],_h(t,kr,zr,Vr,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,Wa=new Xi,kr=new k,zr=new k,Vr=new k,Is=new k,Ls=new k,or=new k,Po=new k,Xa=new k,qa=new k,ar=new k;function _h(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ar.fromArray(n,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),h=i.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var y0=new Xi,Io=new k,yh=new k,qi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):y0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(yh)),this.expandByPoint(Io.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ps=new k,Mh=new k,Ya=new k,Ds=new k,bh=new k,Za=new k,Sh=new k,so=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mh.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=Ds.dot(this.direction),l=-Ds.dot(Ya),c=Ds.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mh).addScaledVector(Ya,f),p}intersectSphere(e,t){ps.subVectors(e.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,i,s,r){bh.subVectors(t,e),Za.subVectors(i,e),Sh.crossVectors(bh,Za);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ds.subVectors(this.origin,e);let l=a*this.direction.dot(Za.crossVectors(Ds,Za));if(l<0)return null;let c=a*this.direction.dot(bh.cross(Ds));if(c<0||l+c>o)return null;let h=-a*Ds.dot(Sh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,p,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,p,x,v,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,p,x,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,x=c*h,v=c*u;t[0]=f+v*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,x=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M0,e,b0)}lookAt(e,t,i){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ns.crossVectors(i,ti),Ns.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ns.crossVectors(i,ti)),Ns.normalize(),ja.crossVectors(ti,Ns),s[0]=Ns.x,s[4]=ja.x,s[8]=ti.x,s[1]=Ns.y,s[5]=ja.y,s[9]=ti.y,s[2]=Ns.z,s[6]=ja.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],x=i[2],v=i[6],m=i[10],d=i[14],_=i[3],g=i[7],y=i[11],S=i[15],w=s[0],b=s[4],C=s[8],M=s[12],T=s[1],P=s[5],F=s[9],I=s[13],D=s[2],U=s[6],O=s[10],V=s[14],j=s[3],ie=s[7],ne=s[11],se=s[15];return r[0]=o*w+a*T+l*D+c*j,r[4]=o*b+a*P+l*U+c*ie,r[8]=o*C+a*F+l*O+c*ne,r[12]=o*M+a*I+l*V+c*se,r[1]=h*w+u*T+f*D+p*j,r[5]=h*b+u*P+f*U+p*ie,r[9]=h*C+u*F+f*O+p*ne,r[13]=h*M+u*I+f*V+p*se,r[2]=x*w+v*T+m*D+d*j,r[6]=x*b+v*P+m*U+d*ie,r[10]=x*C+v*F+m*O+d*ne,r[14]=x*M+v*I+m*V+d*se,r[3]=_*w+g*T+y*D+S*j,r[7]=_*b+g*P+y*U+S*ie,r[11]=_*C+g*F+y*O+S*ne,r[15]=_*M+g*I+y*V+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],v=e[7],m=e[11],d=e[15],_=l*p-c*f,g=a*p-c*u,y=a*f-l*u,S=o*p-c*h,w=o*f-l*h,b=o*u-a*h;return t*(v*_-m*g+d*y)-i*(x*_-m*S+d*w)+s*(x*g-v*S+d*b)-r*(x*y-v*w+m*b)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],v=e[13],m=e[14],d=e[15],_=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,g=x*f*c-h*m*c-x*l*p+o*m*p+h*l*d-o*f*d,y=h*v*c-x*u*c+x*a*p-o*v*p-h*a*d+o*u*d,S=x*u*l-h*v*l-x*a*f+o*v*f+h*a*m-o*u*m,w=t*_+i*g+s*y+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=_*b,e[1]=(v*f*r-u*m*r-v*s*p+i*m*p+u*s*d-i*f*d)*b,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*d+i*l*d)*b,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*b,e[4]=g*b,e[5]=(h*m*r-x*f*r+x*s*p-t*m*p-h*s*d+t*f*d)*b,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*d-t*l*d)*b,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*b,e[8]=y*b,e[9]=(x*u*r-h*v*r-x*i*p+t*v*p+h*i*d-t*u*d)*b,e[10]=(o*v*r-x*a*r+x*i*c-t*v*c-o*i*d+t*a*d)*b,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*b,e[12]=S*b,e[13]=(h*v*s-x*u*s+x*i*f-t*v*f-h*i*m+t*u*m)*b,e[14]=(x*a*s-o*v*s-x*i*l+t*v*l+o*i*m-t*a*m)*b,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,x=r*u,v=o*h,m=o*u,d=a*u,_=l*c,g=l*h,y=l*u,S=i.x,w=i.y,b=i.z;return s[0]=(1-(v+d))*S,s[1]=(p+y)*S,s[2]=(x-g)*S,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(f+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(x+g)*b,s[9]=(m-_)*b,s[10]=(1-(f+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return i.set(1,1,1),t.identity(),this;let r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),Ei.copy(this);let c=1/r,h=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===Pi)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zo)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===Pi)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===zo)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new k,Ei=new Pt,M0=new k(0,0,0),b0=new k(1,1,1),Ns=new k,ja=new k,ti=new k,wf=new Pt,Tf=new qn,Yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S0=0,Af=new k,Hr=new qn,ms=new Pt,Ja=new k,Lo=new k,w0=new k,T0=new qn,Ef=new k(1,0,0),Cf=new k(0,1,0),Rf=new k(0,0,1),Pf={type:"added"},A0={type:"removed"},Wr={type:"childadded",child:null},wh={type:"childremoved",child:null},Fn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Yi,i=new qn,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new rt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ja.copy(e):Ja.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Lo,Ja,this.up):ms.lookAt(Ja,Lo,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ms),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A0),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,T0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new k(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new k,gs=new k,Th=new k,xs=new k,Xr=new k,qr=new k,If=new k,Ah=new k,Eh=new k,Ch=new k,Rh=new en,Ph=new en,Ih=new en,zi=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ci.subVectors(s,t),gs.subVectors(i,t),Th.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(gs),l=Ci.dot(Th),c=gs.dot(gs),h=gs.dot(Th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Rh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,i),Ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Ih,r.z),o}static isFrontFacing(e,t,i,s){return Ci.subVectors(i,t),gs.subVectors(e,t),Ci.cross(gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ci.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,i),qr.subVectors(r,i),Ah.subVectors(e,i);let l=Xr.dot(Ah),c=qr.dot(Ah);if(l<=0&&c<=0)return t.copy(i);Eh.subVectors(e,s);let h=Xr.dot(Eh),u=qr.dot(Eh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Xr,o);Ch.subVectors(e,r);let p=Xr.dot(Ch),x=qr.dot(Ch);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(qr,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return If.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(If,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(i).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Lh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=hu(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Lh(o,r,e+1/3),this.g=Lh(o,r,e),this.b=Lh(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ii){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Mt.workingToColorSpace(Dn.copy(this),e),Math.round(dt(Dn.r*255,0,255))*65536+Math.round(dt(Dn.g*255,0,255))*256+Math.round(dt(Dn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=ii){Mt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(Ka);let i=Oo(Fs.h,Ka.h,t),s=Oo(Fs.s,Ka.s,t),r=Oo(Fs.l,Ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new ht;ht.NAMES=yd;var E0=0,mr=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=fr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ul&&(i.blendSrc=this.blendSrc),this.blendDst!==fl&&(i.blendDst=this.blendDst),this.blendEquation!==Os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wo=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new k,$a=new Ne,C0=0,Rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ml,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}};var Xo=class extends Rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends Rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var cn=class extends Rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},R0=0,fi=new Pt,Dh=new Fn,Yr=new k,ni=new Xi,Do=new Xi,Sn=new k,wn=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cu(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ni.min,Do.min),ni.expandByPoint(Sn),Sn.addVectors(ni.max,Do.max),ni.expandByPoint(Sn)):(ni.expandByPoint(Do.min),ni.expandByPoint(Do.max))}ni.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(Yr.fromBufferAttribute(e,c),Sn.add(Yr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new k,l[C]=new k;let c=new k,h=new k,u=new k,f=new Ne,p=new Ne,x=new Ne,v=new k,m=new k;function d(C,M,T){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,T),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,T),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[C].add(v),a[M].add(v),a[T].add(v),l[C].add(m),l[M].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let T=_[C],P=T.start,F=T.count;for(let I=P,D=P+F;I<D;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let g=new k,y=new k,S=new k,w=new k;function b(C){S.fromBufferAttribute(s,C),w.copy(S);let M=a[C];g.copy(M),g.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(w,M);let P=y.dot(l[C])<0?-1:1;o.setXYZW(C,g.x,g.y,g.z,P)}for(let C=0,M=_.length;C<M;++C){let T=_[C],P=T.start,F=T.count;for(let I=P,D=P+F;I<D;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Rn(f,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new Pt,lr=new so,Qa=new qi,Df=new k,el=new k,tl=new k,nl=new k,Nh=new k,il=new k,Nf=new k,sl=new k,Gt=class extends Fn{constructor(e=new wn,t=new Wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Nh.fromBufferAttribute(u,e),o?il.addScaledVector(Nh,h):il.addScaledVector(Nh.sub(t),h))}t.add(il)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Qa.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Qa,Df)===null||lr.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),lr.copy(e.ray).applyMatrix4(Lf),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=o[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=g;y<S;y+=3){let w=a.getX(y),b=a.getX(y+1),C=a.getX(y+2);s=rl(this,d,e,i,c,h,u,w,b,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let _=a.getX(m),g=a.getX(m+1),y=a.getX(m+2);s=rl(this,o,e,i,c,h,u,_,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=o[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=g;y<S;y+=3){let w=y,b=y+1,C=y+2;s=rl(this,d,e,i,c,h,u,w,b,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let _=m,g=m+1,y=m+2;s=rl(this,o,e,i,c,h,u,_,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function P0(n,e,t,i,s,r,o,a){let l;if(e.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;sl.copy(a),sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:n}}function rl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,el),n.getVertexPosition(l,tl),n.getVertexPosition(c,nl);let h=P0(n,e,t,i,el,tl,nl,Nf);if(h){let u=new k;zi.getBarycoord(Nf,el,tl,nl,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,u,new Ne)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,u,new Ne)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};zi.getNormal(el,tl,nl,f.normal),h.face=f,h.barycoord=u}return h}var ks=class n extends wn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(u,2));function x(v,m,d,_,g,y,S,w,b,C,M){let T=y/b,P=S/C,F=y/2,I=S/2,D=w/2,U=b+1,O=C+1,V=0,j=0,ie=new k;for(let ne=0;ne<O;ne++){let se=ne*P-I;for(let Fe=0;Fe<U;Fe++){let Ve=Fe*T-F;ie[v]=Ve*_,ie[m]=se*g,ie[d]=D,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[m]=0,ie[d]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Fe/b),u.push(1-ne/C),V+=1}}for(let ne=0;ne<C;ne++)for(let se=0;se<b;se++){let Fe=f+se+U*ne,Ve=f+se+U*(ne+1),ot=f+(se+1)+U*(ne+1),ut=f+(se+1)+U*ne;l.push(Fe,Ve,ut),l.push(Ve,ot,ut),j+=6}a.addGroup(p,j,M),p+=j,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=yr(n[t]);for(let s in i)e[s]=i[s]}return e}function I0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Md={clone:yr,merge:Un},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Yo=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Us=new k,Ff=new Ne,Uf=new Ne,gn=class extends Yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Uf),t.subVectors(Uf,Ff)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,jr=1,vl=class extends Fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Zr,jr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Zr,jr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Zr,jr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Zr,jr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Zr,jr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Zr,jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Zo=class extends Nn{constructor(e=[],t=Ws,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jo=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Gt(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=Et),new vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ur=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ur;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Jo=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new k,$o=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ii=class extends Nn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Qt,h=Qt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends Rn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new Pt,Of=new Pt,ol=[],Bf=new Xi,F0=new Pt,No=new Gt,Fo=new qi,ys=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,F0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Bf.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Fo.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Of.multiplyMatrices(i,Jr),No.matrixWorld=Of,No.raycast(e,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,t.push(l)}ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,uo,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fh=new k,U0=new k,O0=new rt,di=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fh.subVectors(i,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||O0.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new qi,B0=new Ne(.5,.5),al=new k,gr=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],v=r[9],m=r[10],d=r[11],_=r[12],g=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,d-x,S-_).normalize(),s[1].setComponents(c+o,p+h,d+x,S+_).normalize(),s[2].setComponents(c+a,p+u,d+v,S+g).normalize(),s[3].setComponents(c-a,p-u,d-v,S-g).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,d-m,S-y).normalize();else if(s[4].setComponents(c-l,p-f,d-m,S-y).normalize(),t===Pi)s[5].setComponents(c+l,p+f,d+m,S+y).normalize();else if(t===zo)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=B0.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(al.x=s.normal.x>0?e.max.x:e.min.x,al.y=s.normal.y>0?e.max.y:e.min.y,al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xr=class extends Nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class extends Nn{constructor(e,t,i=li,s,r,o,a=Qt,l=Qt,c,h=Hi,u=1){if(h!==Hi&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_l=class extends Yn{constructor(e,t=li,i=Ws,s,r,o=Qt,a=Qt,l,c=Hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ea=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zn=class n extends wn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let _=d*f-o;for(let g=0;g<c;g++){let y=g*u-r;x.push(y,-_,0),v.push(0,0,1),m.push(g/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let g=_+c*d,y=_+c*(d+1),S=_+1+c*(d+1),w=_+1+c*d;p.push(g,y,w),p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(v,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ta=class n extends wn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,p=[],x=[],v=[],m=[];for(let d=0;d<=i;d++){let _=[],g=d/i,y=0;d===0&&o===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+g*a),u.y=e*Math.cos(o+g*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+g*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+y,1-g),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){let g=h[d][_+1],y=h[d][_],S=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&p.push(g,y,w),(d!==i-1||l<Math.PI)&&p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(v,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yl=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ml=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var vr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends vr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,a=2*t-i;break;case Bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=e,l=2*i-t;break;case Bh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,d=-f*m+2*f*v-f*x,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,g=(-1-p)*m+(1.5+p)*v+.5*x,y=p*m-p*v;for(let S=0;S!==a;++S)r[S]=d*o[h+S]+_*o[c+S]+g*o[l+S]+y*o[u+S];return r}},wl=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Tl=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&e0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let x=0;x!==i;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=pl;var zs=class extends ri{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Bo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Al.prototype.ValueTypeName="color";var El=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};El.prototype.ValueTypeName="number";var Cl=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends ri{constructor(e,t,i){super(e,t,i)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Bo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Rl.prototype.ValueTypeName="vector";var hl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Pl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new Pl,oo=class{constructor(e){this.manager=e!==void 0?e:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new WeakMap,Il=class extends oo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Kr.get(o);u===void 0&&(u=[],Kr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Qr("img");function l(){h(),t&&t(this);let u=Kr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Kr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),hl.remove(`image:${e}`);let f=Kr.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(u)}Kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hl.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ia=class extends oo{constructor(e){super(e)}load(e,t,i,s){let r=new Nn,o=new Il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var oi=class extends Yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ll=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fu="\\[\\]\\.:\\/",k0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",z0="[^"+fu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",du),G0=/(WCOD+)?/.source.replace("WCOD",z0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),X0=new RegExp("^"+V0+G0+H0+W0+"$"),q0=["material","materials","bones","map"],zh=class{constructor(e,t,i){let s=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=zh;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A3=new Float32Array(1);var ao=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sa=class extends Wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ye("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function pu(n,e,t,i){let s=Y0(i);switch(t){case ru:return n*e;case uo:return n*e/s.components*s.byteLength;case ql:return n*e/s.components*s.byteLength;case Ms:return n*e*2/s.components*s.byteLength;case Yl:return n*e*2/s.components*s.byteLength;case ou:return n*e*3/s.components*s.byteLength;case Pn:return n*e*4/s.components*s.byteLength;case Zl:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:case $l:return Math.max(n,16)*Math.max(e,8)/4;case jl:case Kl:return Math.max(n,8)*Math.max(e,8)/2;case Ql:case ec:case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:case sc:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yc:case Mc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sc:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(n){switch(n){case ai:case tu:return{byteLength:1,components:1};case co:case nu:case ji:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case li:case Hl:case Zn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");function Xd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function j0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#endif`,G1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Z1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,j1=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,f2=`#define LAMBERT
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
}`,d2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,x2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,_2=`#define STANDARD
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
}`,y2=`#define STANDARD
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
}`,M2=`#define TOON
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
}`,b2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,w2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,A2=`uniform vec3 color;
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
}`,E2=`uniform float rotation;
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
}`,C2=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:J0,alphahash_pars_fragment:K0,alphamap_fragment:$0,alphamap_pars_fragment:Q0,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:v1,common:_1,cube_uv_reflection_fragment:y1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:S1,emissivemap_fragment:w1,emissivemap_pars_fragment:T1,colorspace_fragment:A1,colorspace_pars_fragment:E1,envmap_fragment:C1,envmap_common_pars_fragment:R1,envmap_pars_fragment:P1,envmap_pars_vertex:I1,envmap_physical_pars_fragment:G1,envmap_vertex:L1,fog_vertex:D1,fog_pars_vertex:N1,fog_fragment:F1,fog_pars_fragment:U1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:z1,lights_pars_begin:V1,lights_toon_fragment:H1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Z1,lights_fragment_begin:j1,lights_fragment_maps:J1,lights_fragment_end:K1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Sg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Eg,dithering_pars_fragment:Cg,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Fg,skinning_pars_vertex:Ug,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:kg,specularmap_pars_fragment:zg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Gg,transmission_fragment:Hg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:jg,background_frag:Jg,backgroundCube_vert:Kg,backgroundCube_frag:$g,cube_vert:Qg,cube_frag:e2,depth_vert:t2,depth_frag:n2,distance_vert:i2,distance_frag:s2,equirect_vert:r2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:l2,meshbasic_vert:c2,meshbasic_frag:h2,meshlambert_vert:u2,meshlambert_frag:f2,meshmatcap_vert:d2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:x2,meshphong_frag:v2,meshphysical_vert:_2,meshphysical_frag:y2,meshtoon_vert:M2,meshtoon_frag:b2,points_vert:S2,points_frag:w2,shadow_vert:T2,shadow_frag:A2,sprite_vert:E2,sprite_frag:C2},Se={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ki={basic:{uniforms:Un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ht(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Un([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Un([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ht(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Un([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Un([Se.points,Se.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Un([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Un([Se.common,Se.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Un([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Un([Se.sprite,Se.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Un([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Un([Se.lights,Se.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ki.physical={uniforms:Un([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Cc={r:0,b:0,g:0},Mr=new Yi,R2=new Pt;function P2(n,e,t,i,s,r,o){let a=new ht(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function v(g){let y=!1,S=x(g);S===null?d(a,l):S&&S.isColor&&(d(S,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,y){let S=x(y);S&&(S.isCubeTexture||S.mapping===oa)?(h===void 0&&(h=new Gt(new ks(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:yr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mr.copy(y.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R2.makeRotationFromEuler(Mr)),h.material.toneMapped=Mt.getTransfer(S.colorSpace)!==Dt,(u!==S||f!==S.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Gt(new zn(2,2),new pt({name:"BackgroundMaterial",uniforms:yr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(S.colorSpace)!==Dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function d(g,y){g.getRGB(Cc,uu(n)),i.buffers.color.setClear(Cc.r,Cc.g,Cc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,d(a,l)},render:v,addToRenderList:m,dispose:_}}function I2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,P,F,I,D){let U=!1,O=u(I,F,P);r!==O&&(r=O,c(r.object)),U=p(T,I,F,D),U&&x(T,I,F,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(T,P,F,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,P,F){let I=F.wireframe===!0,D=i[T.id];D===void 0&&(D={},i[T.id]=D);let U=D[P.id];U===void 0&&(U={},D[P.id]=U);let O=U[I];return O===void 0&&(O=f(l()),U[I]=O),O}function f(T){let P=[],F=[],I=[];for(let D=0;D<t;D++)P[D]=0,F[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:I,object:T,attributes:{},index:null}}function p(T,P,F,I){let D=r.attributes,U=P.attributes,O=0,V=F.getAttributes();for(let j in V)if(V[j].location>=0){let ne=D[j],se=U[j];if(se===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),ne===void 0||ne.attribute!==se||se&&ne.data!==se.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function x(T,P,F,I){let D={},U=P.attributes,O=0,V=F.getAttributes();for(let j in V)if(V[j].location>=0){let ne=U[j];ne===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));let se={};se.attribute=ne,ne&&ne.data&&(se.data=ne.data),D[j]=se,O++}r.attributes=D,r.attributesNum=O,r.index=I}function v(){let T=r.newAttributes;for(let P=0,F=T.length;P<F;P++)T[P]=0}function m(T){d(T,0)}function d(T,P){let F=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;F[T]=1,I[T]===0&&(n.enableVertexAttribArray(T),I[T]=1),D[T]!==P&&(n.vertexAttribDivisor(T,P),D[T]=P)}function _(){let T=r.newAttributes,P=r.enabledAttributes;for(let F=0,I=P.length;F<I;F++)P[F]!==T[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function g(T,P,F,I,D,U,O){O===!0?n.vertexAttribIPointer(T,P,F,D,U):n.vertexAttribPointer(T,P,F,I,D,U)}function y(T,P,F,I){v();let D=I.attributes,U=F.getAttributes(),O=P.defaultAttributeValues;for(let V in U){let j=U[V];if(j.location>=0){let ie=D[V];if(ie===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ie=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ie=T.instanceColor)),ie!==void 0){let ne=ie.normalized,se=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;let Ve=Fe.buffer,ot=Fe.type,ut=Fe.bytesPerElement,Q=ot===n.INT||ot===n.UNSIGNED_INT||ie.gpuType===Hl;if(ie.isInterleavedBufferAttribute){let oe=ie.data,Re=oe.stride,Ke=ie.offset;if(oe.isInstancedInterleavedBuffer){for(let Pe=0;Pe<j.locationSize;Pe++)d(j.location+Pe,oe.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<j.locationSize;Pe++)m(j.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let Pe=0;Pe<j.locationSize;Pe++)g(j.location+Pe,se/j.locationSize,ot,ne,Re*ut,(Ke+se/j.locationSize*Pe)*ut,Q)}else{if(ie.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)d(j.location+oe,ie.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let oe=0;oe<j.locationSize;oe++)m(j.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let oe=0;oe<j.locationSize;oe++)g(j.location+oe,se/j.locationSize,ot,ne,se*ut,se/j.locationSize*oe*ut,Q)}}else if(O!==void 0){let ne=O[V];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(j.location,ne);break;case 3:n.vertexAttrib3fv(j.location,ne);break;case 4:n.vertexAttrib4fv(j.location,ne);break;default:n.vertexAttrib1fv(j.location,ne)}}}}_()}function S(){C();for(let T in i){let P=i[T];for(let F in P){let I=P[F];for(let D in I)h(I[D].object),delete I[D];delete P[F]}delete i[T]}}function w(T){if(i[T.id]===void 0)return;let P=i[T.id];for(let F in P){let I=P[F];for(let D in I)h(I[D].object),delete I[D];delete P[F]}delete i[T.id]}function b(T){for(let P in i){let F=i[P];if(F[T.id]===void 0)continue;let I=F[T.id];for(let D in I)h(I[D].object),delete I[D];delete F[T.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function L2(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Pn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let C=b===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ai&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Zn&&!C)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:g,maxFragmentUniforms:y,maxSamples:S,samples:w}}function N2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,g=_*4,y=d.clippingState||null;l.value=y,y=h(x,f,g,p);for(let S=0;S!==g;++S)y[S]=t[S];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let d=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,y=p;g!==v;++g,y+=4)o.copy(u[g]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function F2(n){let e=new WeakMap;function t(o,a){return a===zl?o.mapping=Ws:a===Vl&&(o.mapping=_r),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===Vl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jo(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qs=4,Sd=[.125,.215,.35,.446,.526,.582],Sr=20,U2=256,fa=new oi,wd=new ht,mu=null,gu=0,xu=0,vu=!1,O2=new k,Pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=O2}=r;mu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(mu,gu,xu),this._renderer.xr.enabled=vu,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===_r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:ji,format:Pn,colorSpace:pr,depthBuffer:!1},s=Td(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=B2(r)),this._blurMaterial=z2(r,e,t),this._ggxMaterial=k2(r,e,t)}return s}_compileMaterial(e){let t=new Gt(new wn,e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,i,s,r){let l=new gn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(wd),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gt(new ks,new Wo({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,d=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,d=!0):(m.color.copy(wd),d=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[g],r.y,r.z)):y===1?(l.up.set(0,0,c[g]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[g],r.z)):(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[g]));let S=this._cubeSize;po(s,y*S,g>2?S:0,S,S),u.setRenderTarget(s),d&&u.render(v,l),u.render(e,l)}u.toneMapping=p,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ws||e.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;po(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,p=u*f,{_lodMax:x}=this,v=this._sizeLods[i],m=3*v*(i>x-qs?i-x+qs:0),d=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,po(r,m,d,3*v,2*v),s.setRenderTarget(r),s.render(a,fa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,po(e,m,d,3*v,2*v),s.setRenderTarget(e),s.render(a,fa)}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let f=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Sr-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Sr;m>Sr&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Sr}`);let d=[],_=0;for(let b=0;b<Sr;++b){let C=b/v,M=Math.exp(-C*C/2);d.push(M),b===0?_+=M:b<m&&(_+=2*M)}for(let b=0;b<d.length;b++)d[b]=d[b]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=x,f.mipInt.value=g-i;let y=this._sizeLods[s],S=3*y*(s>g-qs?s-g+qs:0),w=4*(this._cubeSize-y);po(t,S,w,3*y,2*y),l.setRenderTarget(t),l.render(u,fa)}};function B2(n){let e=[],t=[],i=[],s=n,r=n-qs+1+Sd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-qs?l=Sd[o-n+qs-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,d=1,_=new Float32Array(v*x*p),g=new Float32Array(m*x*p),y=new Float32Array(d*x*p);for(let w=0;w<p;w++){let b=w%3*2/3-1,C=w>2?0:-1,M=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];_.set(M,v*x*w),g.set(f,m*x*w);let T=[w,w,w,w,w,w];y.set(T,d*x*w)}let S=new wn;S.setAttribute("position",new Rn(_,v)),S.setAttribute("uv",new Rn(g,m)),S.setAttribute("faceIndex",new Rn(y,d)),i.push(new Gt(S,null)),s>qs&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Td(n,e,t){let i=new bt(n,e,t);return i.texture.mapping=oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function k2(n,e,t){return new pt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:U2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function z2(n,e,t){let i=new Float32Array(Sr),s=new k(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ad(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ed(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function V2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===zl||l===Vl,h=l===Ws||l===_r;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Pc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Pc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function G2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&to("WebGLRenderer: "+i+" extension not supported."),s}}}function H2(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let g=0,y=_.length;g<y;g+=3){let S=_[g+0],w=_[g+1],b=_[g+2];f.push(S,w,w,b,b,S)}}else if(x!==void 0){let _=x.array;v=x.version;for(let g=0,y=_.length/3-1;g<y;g+=3){let S=g+0,w=g+1,b=g+2;f.push(S,w,w,b,b,S)}}else return;let m=new(cu(f)?qo:Xo)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function W2(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,f*o,x),t.update(p,i,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,i,1)}function u(f,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,x);let d=0;for(let _=0;_<x;_++)d+=p[_]*v[_];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function X2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function q2(n,e,t){let i=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],g=0;p===!0&&(g=1),x===!0&&(g=2),v===!0&&(g=3);let y=a.attributes.position.count*g,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),b=new Go(w,y,S,u);b.type=Zn,b.needsUpdate=!0;let C=g*4;for(let T=0;T<u;T++){let P=m[T],F=d[T],I=_[T],D=y*S*4*T;for(let U=0;U<P.count;U++){let O=U*C;p===!0&&(s.fromBufferAttribute(P,U),w[D+O+0]=s.x,w[D+O+1]=s.y,w[D+O+2]=s.z,w[D+O+3]=0),x===!0&&(s.fromBufferAttribute(F,U),w[D+O+4]=s.x,w[D+O+5]=s.y,w[D+O+6]=s.z,w[D+O+7]=0),v===!0&&(s.fromBufferAttribute(I,U),w[D+O+8]=s.x,w[D+O+9]=s.y,w[D+O+10]=s.z,w[D+O+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new Ne(y,S)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Y2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Z2={[qh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Zh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function j2(n,e,t,i,s){let r=new bt(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),o=new bt(e,t,{type:ji,depthBuffer:!1,stencilBuffer:!1}),a=new wn;a.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new cn([0,2,0,0,2,0],2));let l=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Gt(a,l),h=new oi(-1,1,1,-1,0,1),u=null,f=null,p=!1,x,v=null,m=[],d=!1;this.setSize=function(_,g){r.setSize(_,g),o.setSize(_,g);for(let y=0;y<m.length;y++){let S=m[y];S.setSize&&S.setSize(_,g)}},this.setEffects=function(_){m=_,d=m.length>0&&m[0].isRenderPass===!0;let g=r.width,y=r.height;for(let S=0;S<m.length;S++){let w=m[S];w.setSize&&w.setSize(g,y)}},this.begin=function(_,g){if(p||_.toneMapping===Li&&m.length===0)return!1;if(v=g,g!==null){let y=g.width,S=g.height;(r.width!==y||r.height!==S)&&this.setSize(y,S)}return d===!1&&_.setRenderTarget(r),x=_.toneMapping,_.toneMapping=Li,!0},this.hasRenderPass=function(){return d},this.end=function(_,g){_.toneMapping=x,p=!0;let y=r,S=o;for(let w=0;w<m.length;w++){let b=m[w];if(b.enabled!==!1&&(b.render(_,S,y,g),b.needsSwap!==!1)){let C=y;y=S,S=C}}if(u!==_.outputColorSpace||f!==_.toneMapping){u=_.outputColorSpace,f=_.toneMapping,l.defines={},Mt.getTransfer(u)===Dt&&(l.defines.SRGB_TRANSFER="");let w=Z2[f];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(v),_.render(c,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var qd=new Nn,Mu=new Yn(1,1),Yd=new Go,Zd=new Bs,jd=new Zo,Cd=[],Rd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Ld=new Float32Array(4);function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dc(n,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Ld.set(i),n.uniformMatrix2fv(this.addr,!1,Ld),_n(t,i)}}function tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Id.set(i),n.uniformMatrix3fv(this.addr,!1,Id),_n(t,i)}}function nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),_n(t,i)}}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mu.compareFunction=t.isReversedDepthBuffer()?Ec:fo,r=Mu):r=qd,t.setTexture2D(e||r,s)}function fx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zd,s)}function dx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||jd,s)}function px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yd,s)}function mx(n){switch(n){case 5126:return J2;case 35664:return K2;case 35665:return $2;case 35666:return Q2;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(n,e){n.uniform1fv(this.addr,e)}function xx(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function vx(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function _x(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function yx(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Mx(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bx(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sx(n,e){n.uniform1iv(this.addr,e)}function wx(n,e){n.uniform2iv(this.addr,e)}function Tx(n,e){n.uniform3iv(this.addr,e)}function Ax(n,e){n.uniform4iv(this.addr,e)}function Ex(n,e){n.uniform1uiv(this.addr,e)}function Cx(n,e){n.uniform2uiv(this.addr,e)}function Rx(n,e){n.uniform3uiv(this.addr,e)}function Px(n,e){n.uniform4uiv(this.addr,e)}function Ix(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Mu:o=qd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Lx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zd,r[o])}function Dx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jd,r[o])}function Nx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yd,r[o])}function Fx(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return _x;case 35674:return yx;case 35675:return Mx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mx(t.type)}},Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fx(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function Dd(n,e){n.seq.push(e),n.map[e.id]=e}function Ux(n,e,t){let i=n.name,s=i.length;for(_u.lastIndex=0;;){let r=_u.exec(i),o=_u.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dd(t,c===void 0?new bu(a,n,e):new Su(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new wu(a),Dd(t,u)),t=u}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ux(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Nd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ox=37297,Bx=0;function kx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Fd=new rt;function zx(n){Mt._getMatrix(Fd,Mt.workingColorSpace,n);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case ko:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kx(n.getShaderSource(e),a)}else return r}function Vx(n,e){let t=zx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Gx={[qh]:"Linear",[Yh]:"Reinhard",[Zh]:"Cineon",[jh]:"ACESFilmic",[Kh]:"AgX",[$h]:"Neutral",[Jh]:"Custom"};function Hx(n,e){let t=Gx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new k;function Wx(){Mt.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function qx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pa(n){return n!==""}function Od(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(Zx,Jx)}var jx=new Map;function Jx(n,e){let t=at[e];if(t===void 0){let i=jx.get(e);if(i!==void 0)t=at[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(Kx,$x)}function $x(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qx={[ra]:"SHADOWMAP_TYPE_PCF",[lo]:"SHADOWMAP_TYPE_VSM"};function ev(n){return Qx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tv={[Ws]:"ENVMAP_TYPE_CUBE",[_r]:"ENVMAP_TYPE_CUBE",[oa]:"ENVMAP_TYPE_CUBE_UV"};function nv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":tv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var iv={[_r]:"ENVMAP_MODE_REFRACTION"};function sv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function ov(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rv[n.combine]||"ENVMAP_BLENDING_NONE"}function av(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ev(t),c=nv(t),h=sv(t),u=ov(t),f=av(t),p=Xx(t),x=qx(r),v=s.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(pa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(pa).join(`
`),d.length>0&&(d+=`
`)):(m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),d=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?at.tonemapping_pars_fragment:"",t.toneMapping!==Li?Hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Vx("linearToOutputTexel",t.outputColorSpace),Wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Tu(o),o=Od(o,t),o=Bd(o,t),a=Tu(a),a=Od(a,t),a=Bd(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=_+m+o,y=_+d+a,S=Nd(s,s.VERTEX_SHADER,g),w=Nd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(w)||"",U=F.trim(),O=I.trim(),V=D.trim(),j=!0,ie=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,w);else{let ne=Ud(s,S,"vertex"),se=Ud(s,w,"fragment");je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+ne+`
`+se)}else U!==""?Ye("WebGLProgram: Program Info Log:",U):(O===""||V==="")&&(ie=!1);ie&&(P.diagnostics={runnable:j,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:d}})}s.deleteShader(S),s.deleteShader(w),C=new mo(s,v),M=Yx(s,v)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Ox)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var cv=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Eu(e),t.set(e,i)),i}},Eu=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function hv(n,e,t,i,s,r,o){let a=new Ho,l=new Au,c=new Set,h=[],u=new Map,f=s.logarithmicDepthBuffer,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,T,P,F,I){let D=F.fog,U=I.geometry,O=M.isMeshStandardMaterial?F.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),j=V&&V.mapping===oa?V.image.height:null,ie=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&Ye("WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=ne!==void 0?ne.length:0,Fe=0;U.morphAttributes.position!==void 0&&(Fe=1),U.morphAttributes.normal!==void 0&&(Fe=2),U.morphAttributes.color!==void 0&&(Fe=3);let Ve,ot,ut,Q;if(ie){let Nt=Ki[ie];Ve=Nt.vertexShader,ot=Nt.fragmentShader}else Ve=M.vertexShader,ot=M.fragmentShader,l.update(M),ut=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let oe=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Ke=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,_t=!!M.map,fn=!!M.matcap,gt=!!V,wt=!!M.aoMap,Rt=!!M.lightMap,it=!!M.bumpMap,$t=!!M.normalMap,B=!!M.displacementMap,dn=!!M.emissiveMap,Lt=!!M.metalnessMap,Wt=!!M.roughnessMap,Oe=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,G=M.iridescence>0,te=M.sheen>0,ce=M.transmission>0,$=Oe&&!!M.anisotropyMap,ke=L&&!!M.clearcoatMap,_e=L&&!!M.clearcoatNormalMap,Ue=L&&!!M.clearcoatRoughnessMap,$e=G&&!!M.iridescenceMap,pe=G&&!!M.iridescenceThicknessMap,Me=te&&!!M.sheenColorMap,De=te&&!!M.sheenRoughnessMap,Be=!!M.specularMap,ye=!!M.specularColorMap,ct=!!M.specularIntensityMap,z=ce&&!!M.transmissionMap,Ae=ce&&!!M.thicknessMap,ge=!!M.gradientMap,Ce=!!M.alphaMap,fe=M.alphaTest>0,ae=!!M.alphaHash,ve=!!M.extensions,tt=Li;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(tt=n.toneMapping);let Xt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:Ve,fragmentShader:ot,defines:M.defines,customVertexShaderID:ut,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&I.instanceColor!==null,instancingMorph:Ke&&I.morphTexture!==null,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:pr,alphaToCoverage:!!M.alphaToCoverage,map:_t,matcap:fn,envMap:gt,envMapMode:gt&&V.mapping,envMapCubeUVHeight:j,aoMap:wt,lightMap:Rt,bumpMap:it,normalMap:$t,displacementMap:B,emissiveMap:dn,normalMapObjectSpace:$t&&M.normalMapType===ud,normalMapTangentSpace:$t&&M.normalMapType===hd,metalnessMap:Lt,roughnessMap:Wt,anisotropy:Oe,anisotropyMap:$,clearcoat:L,clearcoatMap:ke,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ue,dispersion:A,iridescence:G,iridescenceMap:$e,iridescenceThicknessMap:pe,sheen:te,sheenColorMap:Me,sheenRoughnessMap:De,specularMap:Be,specularColorMap:ye,specularIntensityMap:ct,transmission:ce,transmissionMap:z,thicknessMap:Ae,gradientMap:ge,opaque:M.transparent===!1&&M.blending===fr&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:fe,alphaHash:ae,combine:M.combine,mapUv:_t&&v(M.map.channel),aoMapUv:wt&&v(M.aoMap.channel),lightMapUv:Rt&&v(M.lightMap.channel),bumpMapUv:it&&v(M.bumpMap.channel),normalMapUv:$t&&v(M.normalMap.channel),displacementMapUv:B&&v(M.displacementMap.channel),emissiveMapUv:dn&&v(M.emissiveMap.channel),metalnessMapUv:Lt&&v(M.metalnessMap.channel),roughnessMapUv:Wt&&v(M.roughnessMap.channel),anisotropyMapUv:$&&v(M.anisotropyMap.channel),clearcoatMapUv:ke&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(M.sheenRoughnessMap.channel),specularMapUv:Be&&v(M.specularMap.channel),specularColorMapUv:ye&&v(M.specularColorMap.channel),specularIntensityMapUv:ct&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:Ae&&v(M.thicknessMap.channel),alphaMapUv:Ce&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&($t||Oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(_t||Ce),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Fe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:_t&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===Dt,decodeVideoTextureEmissive:dn&&M.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(M.emissiveMap.colorSpace)===Dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ve&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&M.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function d(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)T.push(P),T.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(T,M),g(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function _(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function g(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let T=x[M.type],P;if(T){let F=Ki[T];P=Md.clone(F.uniforms)}else P=M.uniforms;return P}function S(M,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new lv(n,T,M,r),h.push(P),u.set(T,P)),P}function w(M){if(--M.usedTimes===0){let T=h.indexOf(M);h[T]=h[h.length-1],h.pop(),u.delete(M.cacheKey),M.destroy()}}function b(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:C}}function uv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,x,v,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function a(u,f,p,x,v,m){let d=o(u,f,p,x,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,x,v,m){let d=o(u,f,p,x,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||fv),i.length>1&&i.sort(f||Vd),s.length>1&&s.sort(f||Vd)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function dv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Gd,n.set(i,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new ht};break;case"SpotLight":t={position:new k,direction:new k,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function mv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gv=0;function xv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vv(n){let e=new pv,t=mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Pt,o=new Pt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,_=0,g=0,y=0,S=0,w=0,b=0;c.sort(xv);for(let M=0,T=c.length;M<T;M++){let P=c[M],F=P.color,I=P.intensity,D=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ms?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*I,u+=F.g*I,f+=F.b*I;else if(P.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(P.sh.coefficients[O],I);b++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=P.shadow.matrix,_++}i.directional[p]=O,p++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(F).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,i.spot[v]=O;let V=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[v]=V.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=U,y++}v++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(F).multiplyScalar(I),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=O,m++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=U,i.pointShadowMatrix[x]=P.shadow.matrix,g++}i.point[x]=O,x++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(I),O.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[d]=O,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==g||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=b,C.directionalLength=p,C.pointLength=x,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=g,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=b,i.version=gv++)}function l(c,h){let u=0,f=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let g=c[d];if(g.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(g.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(g.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(g.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(g.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),f++}else if(g.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Hd(n){let e=new vv(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _v(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hd(n),e.set(s,[a])):r>=o.length?(a=new Hd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`,bv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Sv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Wd=new Pt,da=new k,yu=new k;function wv(n,e,t){let i=new gr,s=new Ne,r=new Ne,o=new en,a=new Ml,l=new bl,c={},h=t.maxTextureSize,u={[si]:xn,[xn]:si,[ln]:ln},f=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:yv,fragmentShader:Mv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new wn;x.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Gt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let d=this.type;this.render=function(w,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;w.type===Vf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),w.type=ra);let M=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Zi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=d!==this.type;I&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=w.length;D<U;D++){let O=w[D],V=O.shadow;if(V===void 0){Ye("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();if(s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y)),V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===lo){if(O.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new bt(s.x,s.y,{format:Ms,type:ji,minFilter:Et,magFilter:Et,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new Yn(s.x,s.y,Zn),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=Hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt}else{O.isPointLight?(V.map=new jo(s.x),V.map.depthTexture=new _l(s.x,li)):(V.map=new bt(s.x,s.y),V.map.depthTexture=new Yn(s.x,s.y,li)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=Hi;let ne=n.state.buffers.depth.getReversed();this.type===ra?(V.map.depthTexture.compareFunction=ne?Ec:fo,V.map.depthTexture.minFilter=Et,V.map.depthTexture.magFilter=Et):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt)}V.camera.updateProjectionMatrix()}let ie=V.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<ie;ne++){if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(V.map),n.clear());let se=V.getViewport(ne);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),F.viewport(o)}if(O.isPointLight){let se=V.camera,Fe=V.matrix,Ve=O.distance||se.far;Ve!==se.far&&(se.far=Ve,se.updateProjectionMatrix()),da.setFromMatrixPosition(O.matrixWorld),se.position.copy(da),yu.copy(se.position),yu.add(bv[ne]),se.up.copy(Sv[ne]),se.lookAt(yu),se.updateMatrixWorld(),Fe.makeTranslation(-da.x,-da.y,-da.z),Wd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Wd,se.coordinateSystem,se.reversedDepth)}else V.updateMatrices(O);i=V.getFrustum(),y(b,C,V.camera,O,this.type)}V.isPointLightShadow!==!0&&this.type===lo&&_(V,C),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,T,P)};function _(w,b){let C=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bt(s.x,s.y,{format:Ms,type:ji})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,C,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,C,p,v,null)}function g(w,b,C,M){let T=null,P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)T=P;else if(T=C.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=T.uuid,I=b.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let U=D[I];U===void 0&&(U=T.clone(),D[I]=U,b.addEventListener("dispose",S)),T=U}if(T.visible=b.visible,T.wireframe=b.wireframe,M===lo?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=n.properties.get(T);F.light=C}return T}function y(w,b,C,M,T){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===lo)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let I=e.update(w),D=w.material;if(Array.isArray(D)){let U=I.groups;for(let O=0,V=U.length;O<V;O++){let j=U[O],ie=D[j.materialIndex];if(ie&&ie.visible){let ne=g(w,ie,M,T);w.onBeforeShadow(n,w,b,C,I,ne,j),n.renderBufferDirect(C,null,I,ne,w,j),w.onAfterShadow(n,w,b,C,I,ne,j)}}}else if(D.visible){let U=g(w,D,M,T);w.onBeforeShadow(n,w,b,C,I,U,null),n.renderBufferDirect(C,null,I,U,w,null),w.onAfterShadow(n,w,b,C,I,U,null)}}let F=w.children;for(let I=0,D=F.length;I<D;I++)y(F[I],b,C,M,T)}function S(w){w.target.removeEventListener("dispose",S);for(let C in c){let M=c[C],T=w.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var Tv={[Dl]:Nl,[Fl]:Bl,[Ul]:kl,[dr]:Ol,[Nl]:Dl,[Bl]:Fl,[kl]:Ul,[Ol]:dr};function Av(n,e){function t(){let z=!1,Ae=new en,ge=null,Ce=new en(0,0,0,0);return{setMask:function(fe){ge!==fe&&!z&&(n.colorMask(fe,fe,fe,fe),ge=fe)},setLocked:function(fe){z=fe},setClear:function(fe,ae,ve,tt,Xt){Xt===!0&&(fe*=tt,ae*=tt,ve*=tt),Ae.set(fe,ae,ve,tt),Ce.equals(Ae)===!1&&(n.clearColor(fe,ae,ve,tt),Ce.copy(Ae))},reset:function(){z=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let z=!1,Ae=!1,ge=null,Ce=null,fe=null;return{setReversed:function(ae){if(Ae!==ae){let ve=e.get("EXT_clip_control");ae?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),Ae=ae;let tt=fe;fe=null,this.setClear(tt)}},getReversed:function(){return Ae},setTest:function(ae){ae?oe(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(ae){ge!==ae&&!z&&(n.depthMask(ae),ge=ae)},setFunc:function(ae){if(Ae&&(ae=Tv[ae]),Ce!==ae){switch(ae){case Dl:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ae}},setLocked:function(ae){z=ae},setClear:function(ae){fe!==ae&&(Ae&&(ae=1-ae),n.clearDepth(ae),fe=ae)},reset:function(){z=!1,ge=null,Ce=null,fe=null,Ae=!1}}}function s(){let z=!1,Ae=null,ge=null,Ce=null,fe=null,ae=null,ve=null,tt=null,Xt=null;return{setTest:function(Nt){z||(Nt?oe(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(Nt){Ae!==Nt&&!z&&(n.stencilMask(Nt),Ae=Nt)},setFunc:function(Nt,ki,fs){(ge!==Nt||Ce!==ki||fe!==fs)&&(n.stencilFunc(Nt,ki,fs),ge=Nt,Ce=ki,fe=fs)},setOp:function(Nt,ki,fs){(ae!==Nt||ve!==ki||tt!==fs)&&(n.stencilOp(Nt,ki,fs),ae=Nt,ve=ki,tt=fs)},setLocked:function(Nt){z=Nt},setClear:function(Nt){Xt!==Nt&&(n.clearStencil(Nt),Xt=Nt)},reset:function(){z=!1,Ae=null,ge=null,Ce=null,fe=null,ae=null,ve=null,tt=null,Xt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,_=null,g=null,y=null,S=null,w=null,b=new ht(0,0,0),C=0,M=!1,T=null,P=null,F=null,I=null,D=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),O=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),O=V>=2);let ie=null,ne={},se=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Ve=new en().fromArray(se),ot=new en().fromArray(Fe);function ut(z,Ae,ge,Ce){let fe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(z,ae),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<ge;ve++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(Ae+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ae}let Q={};Q[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(dr),it(!1),$t(Vh),oe(n.CULL_FACE),wt(Zi);function oe(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Re(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Ke(z,Ae){return u[z]!==Ae?(n.bindFramebuffer(z,Ae),u[z]=Ae,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ae),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Pe(z,Ae){let ge=p,Ce=!1;if(z){ge=f.get(Ae),ge===void 0&&(ge=[],f.set(Ae,ge));let fe=z.textures;if(ge.length!==fe.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,ve=fe.length;ae<ve;ae++)ge[ae]=n.COLOR_ATTACHMENT0+ae;ge.length=fe.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function _t(z){return x!==z?(n.useProgram(z),x=z,!0):!1}let fn={[Os]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};fn[Xf]=n.MIN,fn[qf]=n.MAX;let gt={[Yf]:n.ZERO,[Zf]:n.ONE,[jf]:n.SRC_COLOR,[ul]:n.SRC_ALPHA,[td]:n.SRC_ALPHA_SATURATE,[Qf]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[fl]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[$f]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(z,Ae,ge,Ce,fe,ae,ve,tt,Xt,Nt){if(z===Zi){v===!0&&(Re(n.BLEND),v=!1);return}if(v===!1&&(oe(n.BLEND),v=!0),z!==Gf){if(z!==m||Nt!==M){if((d!==Os||y!==Os)&&(n.blendEquation(n.FUNC_ADD),d=Os,y=Os),Nt)switch(z){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gh:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",z);break}else switch(z){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",z);break}_=null,g=null,S=null,w=null,b.set(0,0,0),C=0,m=z,M=Nt}return}fe=fe||Ae,ae=ae||ge,ve=ve||Ce,(Ae!==d||fe!==y)&&(n.blendEquationSeparate(fn[Ae],fn[fe]),d=Ae,y=fe),(ge!==_||Ce!==g||ae!==S||ve!==w)&&(n.blendFuncSeparate(gt[ge],gt[Ce],gt[ae],gt[ve]),_=ge,g=Ce,S=ae,w=ve),(tt.equals(b)===!1||Xt!==C)&&(n.blendColor(tt.r,tt.g,tt.b,Xt),b.copy(tt),C=Xt),m=z,M=!1}function Rt(z,Ae){z.side===ln?Re(n.CULL_FACE):oe(n.CULL_FACE);let ge=z.side===xn;Ae&&(ge=!ge),it(ge),z.blending===fr&&z.transparent===!1?wt(Zi):wt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ce=z.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),dn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(z){T!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),T=z)}function $t(z){z!==kf?(oe(n.CULL_FACE),z!==P&&(z===Vh?n.cullFace(n.BACK):z===zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),P=z}function B(z){z!==F&&(O&&n.lineWidth(z),F=z)}function dn(z,Ae,ge){z?(oe(n.POLYGON_OFFSET_FILL),(I!==Ae||D!==ge)&&(n.polygonOffset(Ae,ge),I=Ae,D=ge)):Re(n.POLYGON_OFFSET_FILL)}function Lt(z){z?oe(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function Wt(z){z===void 0&&(z=n.TEXTURE0+U-1),ie!==z&&(n.activeTexture(z),ie=z)}function Oe(z,Ae,ge){ge===void 0&&(ie===null?ge=n.TEXTURE0+U-1:ge=ie);let Ce=ne[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},ne[ge]=Ce),(Ce.type!==z||Ce.texture!==Ae)&&(ie!==ge&&(n.activeTexture(ge),ie=ge),n.bindTexture(z,Ae||Q[z]),Ce.type=z,Ce.texture=Ae)}function L(){let z=ne[ie];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function te(){try{n.texSubImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function ce(){try{n.texSubImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function _e(){try{n.texStorage2D(...arguments)}catch(z){je("WebGLState:",z)}}function Ue(){try{n.texStorage3D(...arguments)}catch(z){je("WebGLState:",z)}}function $e(){try{n.texImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function pe(){try{n.texImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function Me(z){Ve.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ve.copy(z))}function De(z){ot.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ot.copy(z))}function Be(z,Ae){let ge=c.get(Ae);ge===void 0&&(ge=new WeakMap,c.set(Ae,ge));let Ce=ge.get(z);Ce===void 0&&(Ce=n.getUniformBlockIndex(Ae,z.name),ge.set(z,Ce))}function ye(z,Ae){let Ce=c.get(Ae).get(z);l.get(Ae)!==Ce&&(n.uniformBlockBinding(Ae,Ce,z.__bindingPointIndex),l.set(Ae,Ce))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ie=null,ne={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,_=null,g=null,y=null,S=null,w=null,b=new ht(0,0,0),C=0,M=!1,T=null,P=null,F=null,I=null,D=null,Ve.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Re,bindFramebuffer:Ke,drawBuffers:Pe,useProgram:_t,setBlending:wt,setMaterial:Rt,setFlipSided:it,setCullFace:$t,setLineWidth:B,setPolygonOffset:dn,setScissorTest:Lt,activeTexture:Wt,bindTexture:Oe,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:$e,texImage3D:pe,updateUBOMapping:Be,uniformBlockBinding:ye,texStorage2D:_e,texStorage3D:Ue,texSubImage2D:te,texSubImage3D:ce,compressedTexSubImage2D:$,compressedTexSubImage3D:ke,scissor:Me,viewport:De,reset:ct}}function Ev(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return p?new OffscreenCanvas(L,A):Qr("canvas")}function v(L,A,G){let te=1,ce=Oe(L);if((ce.width>G||ce.height>G)&&(te=G/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(te*ce.width),ke=Math.floor(te*ce.height);u===void 0&&(u=x($,ke));let _e=A?x($,ke):u;return _e.width=$,_e.height=ke,_e.getContext("2d").drawImage(L,0,0,$,ke),Ye("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+$+"x"+ke+")."),_e}else return"data"in L&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function m(L){return L.generateMipmaps}function d(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(L,A,G,te,ce=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=A;if(A===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),A===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let ke=ce?ko:Mt.getTransfer(te);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=ke===Dt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(L,A){let G;return L?A===null||A===li||A===ho?G=n.DEPTH24_STENCIL8:A===Zn?G=n.DEPTH32F_STENCIL8:A===co&&(G=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===li||A===ho?G=n.DEPTH_COMPONENT24:A===Zn?G=n.DEPTH_COMPONENT32F:A===co&&(G=n.DEPTH_COMPONENT16),G}function S(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==Et?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&h.delete(A)}function b(L){let A=L.target;A.removeEventListener("dispose",b),T(A)}function C(L){let A=i.get(L);if(A.__webglInit===void 0)return;let G=L.source,te=f.get(G);if(te){let ce=te[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(L),Object.keys(te).length===0&&f.delete(G)}i.remove(L)}function M(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let G=L.source,te=f.get(G);delete te[A.__cacheKey],o.memory.textures--}function T(L){let A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let ce=0;ce<A.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(A.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)n.deleteFramebuffer(A.__webglFramebuffer[te]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=L.textures;for(let te=0,ce=G.length;te<ce;te++){let $=i.get(G[te]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(G[te])}i.remove(L)}let P=0;function F(){P=0}function I(){let L=P;return L>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function D(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function U(L,A){let G=i.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let te=L.image;if(te===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,L,A);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function O(L,A){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Q(G,L,A);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function V(L,A){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Q(G,L,A);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function j(L,A){let G=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&G.__version!==L.version){oe(G,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let ie={[Gi]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},ne={[Qt]:n.NEAREST,[ld]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[Gl]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},se={[fd]:n.NEVER,[xd]:n.ALWAYS,[dd]:n.LESS,[fo]:n.LEQUAL,[pd]:n.EQUAL,[Ec]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function Fe(L,A){if(A.type===Zn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Et||A.magFilter===Gl||A.magFilter===aa||A.magFilter===pi||A.minFilter===Et||A.minFilter===Gl||A.minFilter===aa||A.minFilter===pi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ie[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ie[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ie[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ne[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ne[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qt||A.minFilter!==aa&&A.minFilter!==pi||A.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ve(L,A){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let te=A.source,ce=f.get(te);ce===void 0&&(ce={},f.set(te,ce));let $=D(A);if($!==L.__cacheKey){ce[$]===void 0&&(ce[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ce[$].usedTimes++;let ke=ce[L.__cacheKey];ke!==void 0&&(ce[L.__cacheKey].usedTimes--,ke.usedTimes===0&&M(A)),L.__cacheKey=$,L.__webglTexture=ce[$].texture}return G}function ot(L,A,G){return Math.floor(Math.floor(L/G)/A)}function ut(L,A,G,te){let $=L.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,te,A.data);else{$.sort((pe,Me)=>pe.start-Me.start);let ke=0;for(let pe=1;pe<$.length;pe++){let Me=$[ke],De=$[pe],Be=Me.start+Me.count,ye=ot(De.start,A.width,4),ct=ot(Me.start,A.width,4);De.start<=Be+1&&ye===ct&&ot(De.start+De.count-1,A.width,4)===ye?Me.count=Math.max(Me.count,De.start+De.count-Me.start):(++ke,$[ke]=De)}$.length=ke+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),$e=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let pe=0,Me=$.length;pe<Me;pe++){let De=$[pe],Be=Math.floor(De.start/4),ye=Math.ceil(De.count/4),ct=Be%A.width,z=Math.floor(Be/A.width),Ae=ye,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,ct,z,Ae,ge,G,te,A.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,$e)}}function Q(L,A,G){let te=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=n.TEXTURE_3D);let ce=Ve(L,A),$=A.source;t.bindTexture(te,L.__webglTexture,n.TEXTURE0+G);let ke=i.get($);if($.version!==ke.__version||ce===!0){t.activeTexture(n.TEXTURE0+G);let _e=Mt.getPrimaries(Mt.workingColorSpace),Ue=A.colorSpace===bs?null:Mt.getPrimaries(A.colorSpace),$e=A.colorSpace===bs||_e===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let pe=v(A.image,!1,s.maxTextureSize);pe=Wt(A,pe);let Me=r.convert(A.format,A.colorSpace),De=r.convert(A.type),Be=g(A.internalFormat,Me,De,A.colorSpace,A.isVideoTexture);Fe(te,A);let ye,ct=A.mipmaps,z=A.isVideoTexture!==!0,Ae=ke.__version===void 0||ce===!0,ge=$.dataReady,Ce=S(A,pe);if(A.isDepthTexture)Be=y(A.format===Xs,A.type),Ae&&(z?t.texStorage2D(n.TEXTURE_2D,1,Be,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Be,pe.width,pe.height,0,Me,De,null));else if(A.isDataTexture)if(ct.length>0){z&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ce,Be,ct[0].width,ct[0].height);for(let fe=0,ae=ct.length;fe<ae;fe++)ye=ct[fe],z?ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ye.width,ye.height,Me,De,ye.data):t.texImage2D(n.TEXTURE_2D,fe,Be,ye.width,ye.height,0,Me,De,ye.data);A.generateMipmaps=!1}else z?(Ae&&t.texStorage2D(n.TEXTURE_2D,Ce,Be,pe.width,pe.height),ge&&ut(A,pe,Me,De)):t.texImage2D(n.TEXTURE_2D,0,Be,pe.width,pe.height,0,Me,De,pe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Be,ct[0].width,ct[0].height,pe.depth);for(let fe=0,ae=ct.length;fe<ae;fe++)if(ye=ct[fe],A.format!==Pn)if(Me!==null)if(z){if(ge)if(A.layerUpdates.size>0){let ve=pu(ye.width,ye.height,A.format,A.type);for(let tt of A.layerUpdates){let Xt=ye.data.subarray(tt*ve/ye.data.BYTES_PER_ELEMENT,(tt+1)*ve/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,tt,ye.width,ye.height,1,Me,Xt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ye.width,ye.height,pe.depth,Me,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Be,ye.width,ye.height,pe.depth,0,ye.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ye.width,ye.height,pe.depth,Me,De,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Be,ye.width,ye.height,pe.depth,0,Me,De,ye.data)}else{z&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ce,Be,ct[0].width,ct[0].height);for(let fe=0,ae=ct.length;fe<ae;fe++)ye=ct[fe],A.format!==Pn?Me!==null?z?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,ye.width,ye.height,Me,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Be,ye.width,ye.height,0,ye.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ye.width,ye.height,Me,De,ye.data):t.texImage2D(n.TEXTURE_2D,fe,Be,ye.width,ye.height,0,Me,De,ye.data)}else if(A.isDataArrayTexture)if(z){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Be,pe.width,pe.height,pe.depth),ge)if(A.layerUpdates.size>0){let fe=pu(pe.width,pe.height,A.format,A.type);for(let ae of A.layerUpdates){let ve=pe.data.subarray(ae*fe/pe.data.BYTES_PER_ELEMENT,(ae+1)*fe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,pe.width,pe.height,1,Me,De,ve)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Me,De,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,pe.width,pe.height,pe.depth,0,Me,De,pe.data);else if(A.isData3DTexture)z?(Ae&&t.texStorage3D(n.TEXTURE_3D,Ce,Be,pe.width,pe.height,pe.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Me,De,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Be,pe.width,pe.height,pe.depth,0,Me,De,pe.data);else if(A.isFramebufferTexture){if(Ae)if(z)t.texStorage2D(n.TEXTURE_2D,Ce,Be,pe.width,pe.height);else{let fe=pe.width,ae=pe.height;for(let ve=0;ve<Ce;ve++)t.texImage2D(n.TEXTURE_2D,ve,Be,fe,ae,0,Me,De,null),fe>>=1,ae>>=1}}else if(ct.length>0){if(z&&Ae){let fe=Oe(ct[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Be,fe.width,fe.height)}for(let fe=0,ae=ct.length;fe<ae;fe++)ye=ct[fe],z?ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Me,De,ye):t.texImage2D(n.TEXTURE_2D,fe,Be,Me,De,ye);A.generateMipmaps=!1}else if(z){if(Ae){let fe=Oe(pe);t.texStorage2D(n.TEXTURE_2D,Ce,Be,fe.width,fe.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,De,pe)}else t.texImage2D(n.TEXTURE_2D,0,Be,Me,De,pe);m(A)&&d(te),ke.__version=$.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function oe(L,A,G){if(A.image.length!==6)return;let te=Ve(L,A),ce=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);let $=i.get(ce);if(ce.version!==$.__version||te===!0){t.activeTexture(n.TEXTURE0+G);let ke=Mt.getPrimaries(Mt.workingColorSpace),_e=A.colorSpace===bs?null:Mt.getPrimaries(A.colorSpace),Ue=A.colorSpace===bs||ke===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let $e=A.isCompressedTexture||A.image[0].isCompressedTexture,pe=A.image[0]&&A.image[0].isDataTexture,Me=[];for(let ae=0;ae<6;ae++)!$e&&!pe?Me[ae]=v(A.image[ae],!0,s.maxCubemapSize):Me[ae]=pe?A.image[ae].image:A.image[ae],Me[ae]=Wt(A,Me[ae]);let De=Me[0],Be=r.convert(A.format,A.colorSpace),ye=r.convert(A.type),ct=g(A.internalFormat,Be,ye,A.colorSpace),z=A.isVideoTexture!==!0,Ae=$.__version===void 0||te===!0,ge=ce.dataReady,Ce=S(A,De);Fe(n.TEXTURE_CUBE_MAP,A);let fe;if($e){z&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ct,De.width,De.height);for(let ae=0;ae<6;ae++){fe=Me[ae].mipmaps;for(let ve=0;ve<fe.length;ve++){let tt=fe[ve];A.format!==Pn?Be!==null?z?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve,0,0,tt.width,tt.height,Be,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve,ct,tt.width,tt.height,0,tt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve,0,0,tt.width,tt.height,Be,ye,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve,ct,tt.width,tt.height,0,Be,ye,tt.data)}}}else{if(fe=A.mipmaps,z&&Ae){fe.length>0&&Ce++;let ae=Oe(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ct,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(pe){z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Me[ae].width,Me[ae].height,Be,ye,Me[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ct,Me[ae].width,Me[ae].height,0,Be,ye,Me[ae].data);for(let ve=0;ve<fe.length;ve++){let Xt=fe[ve].image[ae].image;z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve+1,0,0,Xt.width,Xt.height,Be,ye,Xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve+1,ct,Xt.width,Xt.height,0,Be,ye,Xt.data)}}else{z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Be,ye,Me[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ct,Be,ye,Me[ae]);for(let ve=0;ve<fe.length;ve++){let tt=fe[ve];z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve+1,0,0,Be,ye,tt.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve+1,ct,Be,ye,tt.image[ae])}}}m(A)&&d(n.TEXTURE_CUBE_MAP),$.__version=ce.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Re(L,A,G,te,ce,$){let ke=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Ue=g(G.internalFormat,ke,_e,G.colorSpace),$e=i.get(A),pe=i.get(G);if(pe.__renderTarget=A,!$e.__hasExternalTextures){let Me=Math.max(1,A.width>>$),De=Math.max(1,A.height>>$);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,$,Ue,Me,De,A.depth,0,ke,_e,null):t.texImage2D(ce,$,Ue,Me,De,0,ke,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),dn(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ce,pe.__webglTexture,0,B(A)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ce,pe.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(L,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let te=A.depthTexture,ce=te&&te.isDepthTexture?te.type:null,$=y(A.stencilBuffer,ce),ke=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dn(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B(A),$,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,B(A),$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,L)}else{let te=A.textures;for(let ce=0;ce<te.length;ce++){let $=te[ce],ke=r.convert($.format,$.colorSpace),_e=r.convert($.type),Ue=g($.internalFormat,ke,_e,$.colorSpace);dn(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B(A),Ue,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,B(A),Ue,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(L,A,G){let te=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=i.get(A.depthTexture);if(ce.__renderTarget=A,(!ce.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),te){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,A.depthTexture.addEventListener("dispose",w)),ce.__webglTexture===void 0){ce.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,A.depthTexture);let $e=r.convert(A.depthTexture.format),pe=r.convert(A.depthTexture.type),Me;A.depthTexture.format===Hi?Me=n.DEPTH_COMPONENT24:A.depthTexture.format===Xs&&(Me=n.DEPTH24_STENCIL8);for(let De=0;De<6;De++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Me,A.width,A.height,0,$e,pe,null)}}else U(A.depthTexture,0);let $=ce.__webglTexture,ke=B(A),_e=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Ue=A.depthTexture.format===Xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hi)dn(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,_e,$,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,Ue,_e,$,0);else if(A.depthTexture.format===Xs)dn(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,_e,$,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,Ue,_e,$,0);else throw new Error("Unknown depthTexture format")}function _t(L){let A=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=te}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)Pe(A.__webglFramebuffer[te],L,te);else{let te=L.texture.mipmaps;te&&te.length>0?Pe(A.__webglFramebuffer[0],L,0):Pe(A.__webglFramebuffer,L,0)}else if(G){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=n.createRenderbuffer(),Ke(A.__webglDepthbuffer[te],L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,$)}}else{let te=L.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ke(A.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fn(L,A,G){let te=i.get(L);A!==void 0&&Re(te.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&_t(L)}function gt(L){let A=L.texture,G=i.get(L),te=i.get(A);L.addEventListener("dispose",b);let ce=L.textures,$=L.isWebGLCubeRenderTarget===!0,ke=ce.length>1;if(ke||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=A.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)G.__webglFramebuffer[_e][Ue]=n.createFramebuffer()}else G.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)G.__webglFramebuffer[_e]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ke)for(let _e=0,Ue=ce.length;_e<Ue;_e++){let $e=i.get(ce[_e]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&dn(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let Ue=ce[_e];G.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);let $e=r.convert(Ue.format,Ue.colorSpace),pe=r.convert(Ue.type),Me=g(Ue.internalFormat,$e,pe,Ue.colorSpace,L.isXRRenderTarget===!0),De=B(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Me,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Re(G.__webglFramebuffer[_e][Ue],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue);else Re(G.__webglFramebuffer[_e],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(A)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let _e=0,Ue=ce.length;_e<Ue;_e++){let $e=ce[_e],pe=i.get($e),Me=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,pe.__webglTexture),Fe(Me,$e),Re(G.__webglFramebuffer,L,$e,n.COLOR_ATTACHMENT0+_e,Me,0),m($e)&&d(Me)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),Fe(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Re(G.__webglFramebuffer[Ue],L,A,n.COLOR_ATTACHMENT0,_e,Ue);else Re(G.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,_e,0);m(A)&&d(_e),t.unbindTexture()}L.depthBuffer&&_t(L)}function wt(L){let A=L.textures;for(let G=0,te=A.length;G<te;G++){let ce=A[G];if(m(ce)){let $=_(L),ke=i.get(ce).__webglTexture;t.bindTexture($,ke),d($),t.unbindTexture()}}}let Rt=[],it=[];function $t(L){if(L.samples>0){if(dn(L)===!1){let A=L.textures,G=L.width,te=L.height,ce=n.COLOR_BUFFER_BIT,$=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(L),_e=A.length>1;if(_e)for(let $e=0;$e<A.length;$e++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Ue=L.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let $e=0;$e<A.length;$e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[$e]);let pe=i.get(A[$e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,G,te,0,0,G,te,ce,n.NEAREST),l===!0&&(Rt.length=0,it.length=0,Rt.push(n.COLOR_ATTACHMENT0+$e),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push($),it.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let $e=0;$e<A.length;$e++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,ke.__webglColorRenderbuffer[$e]);let pe=i.get(A[$e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function B(L){return Math.min(s.maxSamples,L.samples)}function dn(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Lt(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Wt(L,A){let G=L.colorSpace,te=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==pr&&G!==bs&&(Mt.getTransfer(G)===Dt?(te!==Pn||ce!==ai)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",G)),A}function Oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=j,this.rebindTextures=fn,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=dn,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Cv(n,e){function t(i,s=bs){let r,o=Mt.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tu)return n.BYTE;if(i===nu)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===ou)return n.RGB;if(i===Pn)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===uo)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Jl||i===Kl||i===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===ec)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nc)return r.COMPRESSED_R11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sc)return r.COMPRESSED_RG11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===Mc||i===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===wc||i===Tc||i===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:Rv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Cu,d={},_=t.getContextAttributes(),g=null,y=null,S=[],w=[],b=new Ne,C=null,M=new gn;M.viewport=new en;let T=new gn;T.viewport=new en;let P=[M,T],F=new Ll,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let oe=S[Q];return oe===void 0&&(oe=new ro,S[Q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Q){let oe=S[Q];return oe===void 0&&(oe=new ro,S[Q]=oe),oe.getGripSpace()},this.getHand=function(Q){let oe=S[Q];return oe===void 0&&(oe=new ro,S[Q]=oe),oe.getHandSpace()};function U(Q){let oe=w.indexOf(Q.inputSource);if(oe===-1)return;let Re=S[oe];Re!==void 0&&(Re.update(Q.inputSource,Q.frame,c||o),Re.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let Q=0;Q<S.length;Q++){let oe=w[Q];oe!==null&&(w[Q]=null,S[Q].disconnect(oe))}I=null,D=null,m.reset();for(let Q in d)delete d[Q];e.setRenderTarget(g),p=null,f=null,u=null,s=null,y=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ke=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?Xs:Hi,Ke=_.stencil?ho:li);let _t={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bt(f.textureWidth,f.textureHeight,{format:Pn,type:ai,depthTexture:new Yn(f.textureWidth,f.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new bt(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Q){for(let oe=0;oe<Q.removed.length;oe++){let Re=Q.removed[oe],Ke=w.indexOf(Re);Ke>=0&&(w[Ke]=null,S[Ke].disconnect(Re))}for(let oe=0;oe<Q.added.length;oe++){let Re=Q.added[oe],Ke=w.indexOf(Re);if(Ke===-1){for(let _t=0;_t<S.length;_t++)if(_t>=w.length){w.push(Re),Ke=_t;break}else if(w[_t]===null){w[_t]=Re,Ke=_t;break}if(Ke===-1)break}let Pe=S[Ke];Pe&&Pe.connect(Re)}}let j=new k,ie=new k;function ne(Q,oe,Re){j.setFromMatrixPosition(oe.matrixWorld),ie.setFromMatrixPosition(Re.matrixWorld);let Ke=j.distanceTo(ie),Pe=oe.projectionMatrix.elements,_t=Re.projectionMatrix.elements,fn=Pe[14]/(Pe[10]-1),gt=Pe[14]/(Pe[10]+1),wt=(Pe[9]+1)/Pe[5],Rt=(Pe[9]-1)/Pe[5],it=(Pe[8]-1)/Pe[0],$t=(_t[8]+1)/_t[0],B=fn*it,dn=fn*$t,Lt=Ke/(-it+$t),Wt=Lt*-it;if(oe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Wt),Q.translateZ(Lt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Pe[10]===-1)Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Oe=fn+Lt,L=gt+Lt,A=B-Wt,G=dn+(Ke-Wt),te=wt*gt/L*Oe,ce=Rt*gt/L*Oe;Q.projectionMatrix.makePerspective(A,G,te,ce,Oe,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,oe){oe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(oe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let oe=Q.near,Re=Q.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),F.near=T.near=M.near=oe,F.far=T.far=M.far=Re,(I!==F.near||D!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,D=F.far),F.layers.mask=Q.layers.mask|6,M.layers.mask=F.layers.mask&3,T.layers.mask=F.layers.mask&5;let Ke=Q.parent,Pe=F.cameras;se(F,Ke);for(let _t=0;_t<Pe.length;_t++)se(Pe[_t],Ke);Pe.length===2?ne(F,M,T):F.projectionMatrix.copy(M.projectionMatrix),Fe(Q,F,Ke)};function Fe(Q,oe,Re){Re===null?Q.matrix.copy(oe.matrixWorld):(Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(oe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=no*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Q){return d[Q]};let Ve=null;function ot(Q,oe){if(h=oe.getViewerPose(c||o),x=oe,h!==null){let Re=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ke=!1;Re.length!==F.cameras.length&&(F.cameras.length=0,Ke=!0);for(let gt=0;gt<Re.length;gt++){let wt=Re[gt],Rt=null;if(p!==null)Rt=p.getViewport(wt);else{let $t=u.getViewSubImage(f,wt);Rt=$t.viewport,gt===0&&(e.setRenderTargetTextures(y,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(y))}let it=P[gt];it===void 0&&(it=new gn,it.layers.enable(gt),it.viewport=new en,P[gt]=it),it.matrix.fromArray(wt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(wt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),gt===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ke===!0&&F.cameras.push(it)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let gt=u.getDepthInformation(Re[0]);gt&&gt.isValid&&gt.texture&&m.init(gt,s.renderState)}if(Pe&&Pe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let gt=0;gt<Re.length;gt++){let wt=Re[gt].camera;if(wt){let Rt=d[wt];Rt||(Rt=new ea,d[wt]=Rt);let it=u.getCameraImage(wt);Rt.sourceTexture=it}}}}for(let Re=0;Re<S.length;Re++){let Ke=w[Re],Pe=S[Re];Ke!==null&&Pe!==void 0&&Pe.update(Ke,oe,c||o)}Ve&&Ve(Q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),x=null}let ut=new Xd;ut.setAnimationLoop(ot),this.setAnimationLoop=function(Q){Ve=Q},this.dispose=function(){}}},br=new Yi,Iv=new Pt;function Lv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,uu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,g,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,g):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===xn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===xn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),g=_.envMap,y=_.envMapRotation;g&&(m.envMap.value=g,br.copy(y),br.x*=-1,br.y*=-1,br.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(br)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=g*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,g){let y=g.program;i.uniformBlockBinding(_,y)}function c(_,g){let y=s[_.id];y===void 0&&(x(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let S=g.program;i.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let g=u();_.__bindingPointIndex=g;let y=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let g=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let w=0,b=y.length;w<b;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,T=C.length;M<T;M++){let P=C[M];if(p(P,w,M,S)===!0){let F=P.__offset,I=Array.isArray(P.value)?P.value:[P.value],D=0;for(let U=0;U<I.length;U++){let O=I[U],V=v(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,F+D,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,g,y,S){let w=_.value,b=g+"_"+y;if(S[b]===void 0)return typeof w=="number"||typeof w=="boolean"?S[b]=w:S[b]=w.clone(),!0;{let C=S[b];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[b]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(_){let g=_.uniforms,y=0,S=16;for(let b=0,C=g.length;b<C;b++){let M=Array.isArray(g[b])?g[b]:[g[b]];for(let T=0,P=M.length;T<P;T++){let F=M[T],I=Array.isArray(F.value)?F.value:[F.value];for(let D=0,U=I.length;D<U;D++){let O=I[D],V=v(O),j=y%S,ie=j%V.boundary,ne=j+ie;y+=ie,ne!==0&&S-ne<V.storage&&(y+=S-ne),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=V.storage}}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function v(_){let g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=48,g.storage=48):_.isMatrix4?(g.boundary=64,g.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",_),g}function m(_){let g=_.target;g.removeEventListener("dispose",m);let y=o.indexOf(g.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Fv(){return Ji===null&&(Ji=new Ii(Nv,16,16,Ms,ji),Ji.name="DFG_LUT",Ji.minFilter=Et,Ji.magFilter=Et,Ji.wrapS=Vi,Ji.wrapT=Vi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Ic=class{constructor(e={}){let{canvas:t=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ai}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let v=p,m=new Set([Zl,Yl,ql]),d=new Set([ai,li,co,ho,Wl,Xl]),_=new Uint32Array(4),g=new Int32Array(4),y=null,S=null,w=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=ii;let P=0,F=0,I=null,D=-1,U=null,O=new en,V=new en,j=null,ie=new ht(0),ne=0,se=t.width,Fe=t.height,Ve=1,ot=null,ut=null,Q=new en(0,0,se,Fe),oe=new en(0,0,se,Fe),Re=!1,Ke=new gr,Pe=!1,_t=!1,fn=new Pt,gt=new k,wt=new en,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function $t(){return I===null?Ve:1}let B=i;function dn(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"182"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Xt,!1),t.addEventListener("webglcontextcreationerror",Nt,!1),B===null){let H="webgl2";if(B=dn(H,R),B===null)throw dn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw je("WebGLRenderer: "+R.message),R}let Lt,Wt,Oe,L,A,G,te,ce,$,ke,_e,Ue,$e,pe,Me,De,Be,ye,ct,z,Ae,ge,Ce,fe;function ae(){Lt=new G2(B),Lt.init(),ge=new Cv(B,Lt),Wt=new D2(B,Lt,e,ge),Oe=new Av(B,Lt),Wt.reversedDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),L=new X2(B),A=new uv,G=new Ev(B,Lt,Oe,A,Wt,ge,L),te=new F2(M),ce=new V2(M),$=new j0(B),Ce=new I2(B,$),ke=new H2(B,$,L,Ce),_e=new Y2(B,ke,$,L),ct=new q2(B,Wt,G),De=new N2(A),Ue=new hv(M,te,ce,Lt,Wt,Ce,De),$e=new Lv(M,A),pe=new dv,Me=new _v(Lt),ye=new P2(M,te,ce,Oe,_e,x,l),Be=new wv(M,_e,Wt),fe=new Dv(B,L,Wt,Oe),z=new L2(B,Lt,L),Ae=new W2(B,Lt,L),L.programs=Ue.programs,M.capabilities=Wt,M.extensions=Lt,M.properties=A,M.renderLists=pe,M.shadowMap=Be,M.state=Oe,M.info=L}ae(),v!==ai&&(C=new j2(v,t.width,t.height,s,r));let ve=new Ru(M,B);this.xr=ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(R){R!==void 0&&(Ve=R,this.setSize(se,Fe,!1))},this.getSize=function(R){return R.set(se,Fe)},this.setSize=function(R,H,J=!0){if(ve.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}se=R,Fe=H,t.width=Math.floor(R*Ve),t.height=Math.floor(H*Ve),J===!0&&(t.style.width=R+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(se*Ve,Fe*Ve).floor()},this.setDrawingBufferSize=function(R,H,J){se=R,Fe=H,Ve=J,t.width=Math.floor(R*J),t.height=Math.floor(H*J),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(v===ai){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,H,J,Z){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,H,J,Z),Oe.viewport(O.copy(Q).multiplyScalar(Ve).round())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,H,J,Z){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,H,J,Z),Oe.scissor(V.copy(oe).multiplyScalar(Ve).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){Oe.setScissorTest(Re=R)},this.setOpaqueSort=function(R){ot=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,J=!0){let Z=0;if(R){let X=!1;if(I!==null){let be=I.texture.format;X=m.has(be)}if(X){let be=I.texture.type,Ie=d.has(be),we=ye.getClearColor(),Le=ye.getClearAlpha(),ze=we.r,Ze=we.g,We=we.b;Ie?(_[0]=ze,_[1]=Ze,_[2]=We,_[3]=Le,B.clearBufferuiv(B.COLOR,0,_)):(g[0]=ze,g[1]=Ze,g[2]=We,g[3]=Le,B.clearBufferiv(B.COLOR,0,g))}else Z|=B.COLOR_BUFFER_BIT}H&&(Z|=B.DEPTH_BUFFER_BIT),J&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Xt,!1),t.removeEventListener("webglcontextcreationerror",Nt,!1),ye.dispose(),pe.dispose(),Me.dispose(),A.dispose(),te.dispose(),ce.dispose(),_e.dispose(),Ce.dispose(),fe.dispose(),Ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ff),ve.removeEventListener("sessionend",df),sr.stop()};function tt(R){R.preventDefault(),Vo("WebGLRenderer: Context Lost."),T=!0}function Xt(){Vo("WebGLRenderer: Context Restored."),T=!1;let R=L.autoReset,H=Be.enabled,J=Be.autoUpdate,Z=Be.needsUpdate,X=Be.type;ae(),L.autoReset=R,Be.enabled=H,Be.autoUpdate=J,Be.needsUpdate=Z,Be.type=X}function Nt(R){je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ki(R){let H=R.target;H.removeEventListener("dispose",ki),fs(H)}function fs(R){qm(R),A.remove(R)}function qm(R){let H=A.get(R).programs;H!==void 0&&(H.forEach(function(J){Ue.releaseProgram(J)}),R.isShaderMaterial&&Ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,Z,X,be){H===null&&(H=Rt);let Ie=X.isMesh&&X.matrixWorld.determinant()<0,we=Zm(R,H,J,Z,X);Oe.setMaterial(Z,Ie);let Le=J.index,ze=1;if(Z.wireframe===!0){if(Le=ke.getWireframeAttribute(J),Le===void 0)return;ze=2}let Ze=J.drawRange,We=J.attributes.position,ft=Ze.start*ze,Ot=(Ze.start+Ze.count)*ze;be!==null&&(ft=Math.max(ft,be.start*ze),Ot=Math.min(Ot,(be.start+be.count)*ze)),Le!==null?(ft=Math.max(ft,0),Ot=Math.min(Ot,Le.count)):We!=null&&(ft=Math.max(ft,0),Ot=Math.min(Ot,We.count));let on=Ot-ft;if(on<0||on===1/0)return;Ce.setup(X,Z,we,J,Le);let an,Vt=z;if(Le!==null&&(an=$.get(Le),Vt=Ae,Vt.setIndex(an)),X.isMesh)Z.wireframe===!0?(Oe.setLineWidth(Z.wireframeLinewidth*$t()),Vt.setMode(B.LINES)):Vt.setMode(B.TRIANGLES);else if(X.isLine){let Xe=Z.linewidth;Xe===void 0&&(Xe=1),Oe.setLineWidth(Xe*$t()),X.isLineSegments?Vt.setMode(B.LINES):X.isLineLoop?Vt.setMode(B.LINE_LOOP):Vt.setMode(B.LINE_STRIP)}else X.isPoints?Vt.setMode(B.POINTS):X.isSprite&&Vt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)to("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xe=X._multiDrawStarts,Ft=X._multiDrawCounts,At=X._multiDrawCount,Qn=Le?$.get(Le).bytesPerElement:1,Or=A.get(Z).currentProgram.getUniforms();for(let ei=0;ei<At;ei++)Or.setValue(B,"_gl_DrawID",ei),Vt.render(Xe[ei]/Qn,Ft[ei])}else if(X.isInstancedMesh)Vt.renderInstances(ft,on,X.count);else if(J.isInstancedBufferGeometry){let Xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,Xe);Vt.renderInstances(ft,on,Ft)}else Vt.render(ft,on)};function uf(R,H,J){R.transparent===!0&&R.side===ln&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,Ha(R,H,J),R.side=si,R.needsUpdate=!0,Ha(R,H,J),R.side=ln):Ha(R,H,J)}this.compile=function(R,H,J=null){J===null&&(J=R),S=Me.get(J),S.init(H),b.push(S),J.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights();let Z=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){let we=be[Ie];uf(we,J,X),Z.add(we)}else uf(be,J,X),Z.add(be)}),S=b.pop(),Z},this.compileAsync=function(R,H,J=null){let Z=this.compile(R,H,J);return new Promise(X=>{function be(){if(Z.forEach(function(Ie){A.get(Ie).currentProgram.isReady()&&Z.delete(Ie)}),Z.size===0){X(R);return}setTimeout(be,10)}Lt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let fh=null;function Ym(R){fh&&fh(R)}function ff(){sr.stop()}function df(){sr.start()}let sr=new Xd;sr.setAnimationLoop(Ym),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(R){fh=R,ve.setAnimationLoop(R),R===null?sr.stop():sr.start()},ve.addEventListener("sessionstart",ff),ve.addEventListener("sessionend",df),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;let J=ve.enabled===!0&&ve.isPresenting===!0,Z=C!==null&&(I===null||J)&&C.begin(M,I);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(H),H=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,H,I),S=Me.get(R,b.length),S.init(H),b.push(S),fn.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ke.setFromProjectionMatrix(fn,Pi,H.reversedDepth),_t=this.localClippingEnabled,Pe=De.init(this.clippingPlanes,_t),y=pe.get(R,w.length),y.init(),w.push(y),ve.enabled===!0&&ve.isPresenting===!0){let Ie=M.xr.getDepthSensingMesh();Ie!==null&&dh(Ie,H,-1/0,M.sortObjects)}dh(R,H,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(ot,ut),it=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,it&&ye.addToRenderList(y,R),this.info.render.frame++,Pe===!0&&De.beginShadows();let X=S.state.shadowsArray;if(Be.render(X,R,H),Pe===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Z&&C.hasRenderPass())===!1){let Ie=y.opaque,we=y.transmissive;if(S.setupLights(),H.isArrayCamera){let Le=H.cameras;if(we.length>0)for(let ze=0,Ze=Le.length;ze<Ze;ze++){let We=Le[ze];mf(Ie,we,R,We)}it&&ye.render(R);for(let ze=0,Ze=Le.length;ze<Ze;ze++){let We=Le[ze];pf(y,R,We,We.viewport)}}else we.length>0&&mf(Ie,we,R,H),it&&ye.render(R),pf(y,R,H)}I!==null&&F===0&&(G.updateMultisampleRenderTarget(I),G.updateRenderTargetMipmap(I)),Z&&C.end(M),R.isScene===!0&&R.onAfterRender(M,R,H),Ce.resetDefaultState(),D=-1,U=null,b.pop(),b.length>0?(S=b[b.length-1],Pe===!0&&De.setGlobalState(M.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?y=w[w.length-1]:y=null};function dh(R,H,J,Z){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ke.intersectsSprite(R)){Z&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(fn);let Ie=_e.update(R),we=R.material;we.visible&&y.push(R,Ie,we,J,wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ke.intersectsObject(R))){let Ie=_e.update(R),we=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),wt.copy(Ie.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(fn)),Array.isArray(we)){let Le=Ie.groups;for(let ze=0,Ze=Le.length;ze<Ze;ze++){let We=Le[ze],ft=we[We.materialIndex];ft&&ft.visible&&y.push(R,Ie,ft,J,wt.z,We)}}else we.visible&&y.push(R,Ie,we,J,wt.z,null)}}let be=R.children;for(let Ie=0,we=be.length;Ie<we;Ie++)dh(be[Ie],H,J,Z)}function pf(R,H,J,Z){let{opaque:X,transmissive:be,transparent:Ie}=R;S.setupLightsView(J),Pe===!0&&De.setGlobalState(M.clippingPlanes,J),Z&&Oe.viewport(O.copy(Z)),X.length>0&&Ga(X,H,J),be.length>0&&Ga(be,H,J),Ie.length>0&&Ga(Ie,H,J),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function mf(R,H,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let ft=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new bt(1,1,{generateMipmaps:!0,type:ft?ji:ai,minFilter:pi,samples:Wt.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let be=S.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||O;be.setSize(Ie.z*M.transmissionResolutionScale,Ie.w*M.transmissionResolutionScale);let we=M.getRenderTarget(),Le=M.getActiveCubeFace(),ze=M.getActiveMipmapLevel();M.setRenderTarget(be),M.getClearColor(ie),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),it&&ye.render(J);let Ze=M.toneMapping;M.toneMapping=Li;let We=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Pe===!0&&De.setGlobalState(M.clippingPlanes,Z),Ga(R,J,Z),G.updateMultisampleRenderTarget(be),G.updateRenderTargetMipmap(be),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Ot=0,on=H.length;Ot<on;Ot++){let an=H[Ot],{object:Vt,geometry:Xe,material:Ft,group:At}=an;if(Ft.side===ln&&Vt.layers.test(Z.layers)){let Qn=Ft.side;Ft.side=xn,Ft.needsUpdate=!0,gf(Vt,J,Z,Xe,Ft,At),Ft.side=Qn,Ft.needsUpdate=!0,ft=!0}}ft===!0&&(G.updateMultisampleRenderTarget(be),G.updateRenderTargetMipmap(be))}M.setRenderTarget(we,Le,ze),M.setClearColor(ie,ne),We!==void 0&&(Z.viewport=We),M.toneMapping=Ze}function Ga(R,H,J){let Z=H.isScene===!0?H.overrideMaterial:null;for(let X=0,be=R.length;X<be;X++){let Ie=R[X],{object:we,geometry:Le,group:ze}=Ie,Ze=Ie.material;Ze.allowOverride===!0&&Z!==null&&(Ze=Z),we.layers.test(J.layers)&&gf(we,H,J,Le,Ze,ze)}}function gf(R,H,J,Z,X,be){R.onBeforeRender(M,H,J,Z,X,be),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(M,H,J,Z,R,be),X.transparent===!0&&X.side===ln&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,M.renderBufferDirect(J,H,Z,X,R,be),X.side=si,X.needsUpdate=!0,M.renderBufferDirect(J,H,Z,X,R,be),X.side=ln):M.renderBufferDirect(J,H,Z,X,R,be),R.onAfterRender(M,H,J,Z,X,be)}function Ha(R,H,J){H.isScene!==!0&&(H=Rt);let Z=A.get(R),X=S.state.lights,be=S.state.shadowsArray,Ie=X.state.version,we=Ue.getParameters(R,X.state,be,H,J),Le=Ue.getProgramCacheKey(we),ze=Z.programs;Z.environment=R.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(R.isMeshStandardMaterial?ce:te).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",ki),ze=new Map,Z.programs=ze);let Ze=ze.get(Le);if(Ze!==void 0){if(Z.currentProgram===Ze&&Z.lightsStateVersion===Ie)return vf(R,we),Ze}else we.uniforms=Ue.getUniforms(R),R.onBeforeCompile(we,M),Ze=Ue.acquireProgram(we,Le),ze.set(Le,Ze),Z.uniforms=we.uniforms;let We=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=De.uniform),vf(R,we),Z.needsLights=Jm(R),Z.lightsStateVersion=Ie,Z.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.lightProbe.value=X.state.probe,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.directionalShadowMap.value=X.state.directionalShadowMap,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotShadowMap.value=X.state.spotShadowMap,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMap.value=X.state.pointShadowMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=Ze,Z.uniformsList=null,Ze}function xf(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=mo.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function vf(R,H){let J=A.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Zm(R,H,J,Z,X){H.isScene!==!0&&(H=Rt),G.resetTextureUnits();let be=H.fog,Ie=Z.isMeshStandardMaterial?H.environment:null,we=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:pr,Le=(Z.isMeshStandardMaterial?ce:te).get(Z.envMap||Ie),ze=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ze=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),We=!!J.morphAttributes.position,ft=!!J.morphAttributes.normal,Ot=!!J.morphAttributes.color,on=Li;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(on=M.toneMapping);let an=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Vt=an!==void 0?an.length:0,Xe=A.get(Z),Ft=S.state.lights;if(Pe===!0&&(_t===!0||R!==U)){let Bn=R===U&&Z.id===D;De.setState(Z,R,Bn)}let At=!1;Z.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ft.state.version||Xe.outputColorSpace!==we||X.isBatchedMesh&&Xe.batching===!1||!X.isBatchedMesh&&Xe.batching===!0||X.isBatchedMesh&&Xe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xe.instancing===!1||!X.isInstancedMesh&&Xe.instancing===!0||X.isSkinnedMesh&&Xe.skinning===!1||!X.isSkinnedMesh&&Xe.skinning===!0||X.isInstancedMesh&&Xe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xe.instancingMorph===!1&&X.morphTexture!==null||Xe.envMap!==Le||Z.fog===!0&&Xe.fog!==be||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==De.numPlanes||Xe.numIntersection!==De.numIntersection)||Xe.vertexAlphas!==ze||Xe.vertexTangents!==Ze||Xe.morphTargets!==We||Xe.morphNormals!==ft||Xe.morphColors!==Ot||Xe.toneMapping!==on||Xe.morphTargetsCount!==Vt)&&(At=!0):(At=!0,Xe.__version=Z.version);let Qn=Xe.currentProgram;At===!0&&(Qn=Ha(Z,H,X));let Or=!1,ei=!1,Ro=!1,qt=Qn.getUniforms(),Wn=Xe.uniforms;if(Oe.useProgram(Qn.program)&&(Or=!0,ei=!0,Ro=!0),Z.id!==D&&(D=Z.id,ei=!0),Or||U!==R){Oe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),qt.setValue(B,"projectionMatrix",R.projectionMatrix),qt.setValue(B,"viewMatrix",R.matrixWorldInverse);let Xn=qt.map.cameraPosition;Xn!==void 0&&Xn.setValue(B,gt.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&qt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&qt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,ei=!0,Ro=!0)}if(Xe.needsLights&&(Ft.state.directionalShadowMap.length>0&&qt.setValue(B,"directionalShadowMap",Ft.state.directionalShadowMap,G),Ft.state.spotShadowMap.length>0&&qt.setValue(B,"spotShadowMap",Ft.state.spotShadowMap,G),Ft.state.pointShadowMap.length>0&&qt.setValue(B,"pointShadowMap",Ft.state.pointShadowMap,G)),X.isSkinnedMesh){qt.setOptional(B,X,"bindMatrix"),qt.setOptional(B,X,"bindMatrixInverse");let Bn=X.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),qt.setValue(B,"boneTexture",Bn.boneTexture,G))}X.isBatchedMesh&&(qt.setOptional(B,X,"batchingTexture"),qt.setValue(B,"batchingTexture",X._matricesTexture,G),qt.setOptional(B,X,"batchingIdTexture"),qt.setValue(B,"batchingIdTexture",X._indirectTexture,G),qt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&qt.setValue(B,"batchingColorTexture",X._colorsTexture,G));let ui=J.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ct.update(X,J,Qn),(ei||Xe.receiveShadow!==X.receiveShadow)&&(Xe.receiveShadow=X.receiveShadow,qt.setValue(B,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Wn.envMap.value=Le,Wn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Wn.envMapIntensity.value=H.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=Fv()),ei&&(qt.setValue(B,"toneMappingExposure",M.toneMappingExposure),Xe.needsLights&&jm(Wn,Ro),be&&Z.fog===!0&&$e.refreshFogUniforms(Wn,be),$e.refreshMaterialUniforms(Wn,Z,Ve,Fe,S.state.transmissionRenderTarget[R.id]),mo.upload(B,xf(Xe),Wn,G)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mo.upload(B,xf(Xe),Wn,G),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&qt.setValue(B,"center",X.center),qt.setValue(B,"modelViewMatrix",X.modelViewMatrix),qt.setValue(B,"normalMatrix",X.normalMatrix),qt.setValue(B,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Bn=Z.uniformsGroups;for(let Xn=0,ph=Bn.length;Xn<ph;Xn++){let rr=Bn[Xn];fe.update(rr,Qn),fe.bind(rr,Qn)}}return Qn}function jm(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Jm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,H,J){let Z=A.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),A.get(R.texture).__webglTexture=H,A.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let J=A.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0};let Km=B.createFramebuffer();this.setRenderTarget=function(R,H=0,J=0){I=R,P=H,F=J;let Z=null,X=!1,be=!1;if(R){let we=A.get(R);if(we.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),O.copy(R.viewport),V.copy(R.scissor),j=R.scissorTest,Oe.viewport(O),Oe.scissor(V),Oe.setScissorTest(j),D=-1;return}else if(we.__webglFramebuffer===void 0)G.setupRenderTarget(R);else if(we.__hasExternalTextures)G.rebindTextures(R,A.get(R.texture).__webglTexture,A.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(we.__boundDepthTexture!==Ze){if(Ze!==null&&A.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let ze=A.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?Z=ze[H][J]:Z=ze[H],X=!0):R.samples>0&&G.useMultisampledRTT(R)===!1?Z=A.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?Z=ze[J]:Z=ze,O.copy(R.viewport),V.copy(R.scissor),j=R.scissorTest}else O.copy(Q).multiplyScalar(Ve).floor(),V.copy(oe).multiplyScalar(Ve).floor(),j=Re;if(J!==0&&(Z=Km),Oe.bindFramebuffer(B.FRAMEBUFFER,Z)&&Oe.drawBuffers(R,Z),Oe.viewport(O),Oe.scissor(V),Oe.setScissorTest(j),X){let we=A.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,J)}else if(be){let we=H;for(let Le=0;Le<R.textures.length;Le++){let ze=A.get(R.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,ze.__webglTexture,J,we)}}else if(R!==null&&J!==0){let we=A.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,J)}D=-1},this.readRenderTargetPixels=function(R,H,J,Z,X,be,Ie,we=0){if(!(R&&R.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=A.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Le){Oe.bindFramebuffer(B.FRAMEBUFFER,Le);try{let ze=R.textures[we],Ze=ze.format,We=ze.type;if(!Wt.textureFormatReadable(Ze)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(We)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Z&&J>=0&&J<=R.height-X&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we),B.readPixels(H,J,Z,X,ge.convert(Ze),ge.convert(We),be))}finally{let ze=I!==null?A.get(I).__webglFramebuffer:null;Oe.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,Z,X,be,Ie,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=A.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Le)if(H>=0&&H<=R.width-Z&&J>=0&&J<=R.height-X){Oe.bindFramebuffer(B.FRAMEBUFFER,Le);let ze=R.textures[we],Ze=ze.format,We=ze.type;if(!Wt.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.bufferData(B.PIXEL_PACK_BUFFER,be.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we),B.readPixels(H,J,Z,X,ge.convert(Ze),ge.convert(We),0);let Ot=I!==null?A.get(I).__webglFramebuffer:null;Oe.bindFramebuffer(B.FRAMEBUFFER,Ot);let on=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _d(B,on,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,be),B.deleteBuffer(ft),B.deleteSync(on),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,J=0){let Z=Math.pow(2,-J),X=Math.floor(R.image.width*Z),be=Math.floor(R.image.height*Z),Ie=H!==null?H.x:0,we=H!==null?H.y:0;G.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ie,we,X,be),Oe.unbindTexture()};let $m=B.createFramebuffer(),Qm=B.createFramebuffer();this.copyTextureToTexture=function(R,H,J=null,Z=null,X=0,be=null){be===null&&(X!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=X,X=0):be=0);let Ie,we,Le,ze,Ze,We,ft,Ot,on,an=R.isCompressedTexture?R.mipmaps[be]:R.image;if(J!==null)Ie=J.max.x-J.min.x,we=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,ze=J.min.x,Ze=J.min.y,We=J.isBox3?J.min.z:0;else{let ui=Math.pow(2,-X);Ie=Math.floor(an.width*ui),we=Math.floor(an.height*ui),R.isDataArrayTexture?Le=an.depth:R.isData3DTexture?Le=Math.floor(an.depth*ui):Le=1,ze=0,Ze=0,We=0}Z!==null?(ft=Z.x,Ot=Z.y,on=Z.z):(ft=0,Ot=0,on=0);let Vt=ge.convert(H.format),Xe=ge.convert(H.type),Ft;H.isData3DTexture?(G.setTexture3D(H,0),Ft=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(G.setTexture2DArray(H,0),Ft=B.TEXTURE_2D_ARRAY):(G.setTexture2D(H,0),Ft=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let At=B.getParameter(B.UNPACK_ROW_LENGTH),Qn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Or=B.getParameter(B.UNPACK_SKIP_PIXELS),ei=B.getParameter(B.UNPACK_SKIP_ROWS),Ro=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,an.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,an.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ze),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),B.pixelStorei(B.UNPACK_SKIP_IMAGES,We);let qt=R.isDataArrayTexture||R.isData3DTexture,Wn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let ui=A.get(R),Bn=A.get(H),Xn=A.get(ui.__renderTarget),ph=A.get(Bn.__renderTarget);Oe.bindFramebuffer(B.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,ph.__webglFramebuffer);for(let rr=0;rr<Le;rr++)qt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,A.get(R).__webglTexture,X,We+rr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,A.get(H).__webglTexture,be,on+rr)),B.blitFramebuffer(ze,Ze,Ie,we,ft,Ot,Ie,we,B.DEPTH_BUFFER_BIT,B.NEAREST);Oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||A.has(R)){let ui=A.get(R),Bn=A.get(H);Oe.bindFramebuffer(B.READ_FRAMEBUFFER,$m),Oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qm);for(let Xn=0;Xn<Le;Xn++)qt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ui.__webglTexture,X,We+Xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ui.__webglTexture,X),Wn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bn.__webglTexture,be,on+Xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bn.__webglTexture,be),X!==0?B.blitFramebuffer(ze,Ze,Ie,we,ft,Ot,Ie,we,B.COLOR_BUFFER_BIT,B.NEAREST):Wn?B.copyTexSubImage3D(Ft,be,ft,Ot,on+Xn,ze,Ze,Ie,we):B.copyTexSubImage2D(Ft,be,ft,Ot,ze,Ze,Ie,we);Oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Wn?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ft,be,ft,Ot,on,Ie,we,Le,Vt,Xe,an.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Ft,be,ft,Ot,on,Ie,we,Le,Vt,an.data):B.texSubImage3D(Ft,be,ft,Ot,on,Ie,we,Le,Vt,Xe,an):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,be,ft,Ot,Ie,we,Vt,Xe,an.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,be,ft,Ot,an.width,an.height,Vt,an.data):B.texSubImage2D(B.TEXTURE_2D,be,ft,Ot,Ie,we,Vt,Xe,an);B.pixelStorei(B.UNPACK_ROW_LENGTH,At),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Or),B.pixelStorei(B.UNPACK_SKIP_ROWS,ei),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ro),be===0&&H.generateMipmaps&&B.generateMipmap(Ft),Oe.unbindTexture()},this.initRenderTarget=function(R){A.get(R).__webglFramebuffer===void 0&&G.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?G.setTextureCube(R,0):R.isData3DTexture?G.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?G.setTexture2DArray(R,0):G.setTexture2D(R,0),Oe.unbindTexture()},this.resetState=function(){P=0,F=0,I=null,Oe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function Jd(n,e,t,i,s){let c=t*s,h=c*i,u=new Uint8Array(h);for(let{category:g,buffer:y,index:S}of n)if(!(g!=="land"&&g!=="castle"))for(let w=0;w<S.length;w+=3){let b=S[w]*12,C=S[w+1]*12,M=S[w+2]*12,T=y[b+8];if(T>5&&T!==11&&T!==12&&T!==15&&T!==33)continue;let P=(y[b]-240)/5,F=(y[b+1]- -220)/5,I=(y[b+2]- -45)/5,D=(y[C]-y[b])/5,U=(y[C+1]-y[b+1])/5,O=(y[C+2]-y[b+2])/5,V=(y[M]-y[b])/5,j=(y[M+1]-y[b+1])/5,ie=(y[M+2]-y[b+2])/5,ne=U*ie-O*j,se=O*V-D*ie,Fe=D*j-U*V;if(ne*ne+se*se+Fe*Fe<.0016)continue;let Ve=Math.max(Math.abs(D),Math.abs(U),Math.abs(O)),ot=Math.max(Math.abs(V),Math.abs(j),Math.abs(ie)),ut=Math.ceil(ot*1.56);for(let Q=0;Q<=ut;Q++){let oe=Q/ut,Re=P+V*oe,Ke=F+j*oe,Pe=I+ie*oe,_t=Math.ceil(Ve*(1-oe)*1.56),fn=(1-oe)/(_t||1);for(let gt=0;gt<=_t;gt++){let wt=gt*fn,Rt=Math.floor(Re+D*wt),it=Math.floor(Ke+U*wt),$t=Math.floor(Pe+O*wt);Rt>=0&&it>=0&&$t>=0&&Rt<t&&it<i&&$t<s&&(u[Rt+$t*t+it*c]=1)}}}let f=new Uint16Array(h),p=new Uint16Array(h),x=t+4,v=new Uint8Array((s+4)*x*2),m=v.length/2,d=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1],[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];for(let[g,y]of d){v.fill(0);let S=g+y*x,w=Math.round(3.9*Math.hypot(g,1,y));for(let b=i-1;b>=0;b--){let C=(b&1)*m,M=b*c;for(let T=0;T<s;T++){let P=C+(T+2)*x+2,F=m-C+(T+2)*x+2+S;for(let I=P+t;P<I;P++,M++,F++){let D=v[F];f[M]+=D,p[M]+=Math.max(0,D-188),v[P]=u[M]?255:Math.max(0,D-w)}}}}function _(g,y,S){let w=new Uint16Array(h);for(let b=1;b<h-1;b++)w[b]=g[b-1]+2*g[b]+g[b+1]>>2;for(let b=t;b<h-t;b++)g[b]=w[b-t]+2*w[b]+w[b+t]>>2;for(let b=1;b<i-1;b++)for(let C=1;C<s-1;C++){let M=b*c+C*t,T=y+4*t*(b+C*i);for(let P=M+t;M<P;M++,T+=4)e[T]=(g[M-c]+2*g[M]+g[M+c])*S}}return _(f,2,.25/d.length),_(p,3,.25*255/(67*d.length)),{origin:[240,-220,-45],size:[t*5,i*5,s*5]}}var Ee=Math.PI,He=2*Ee,Te=Ee/2,{sin:he,cos:ue,atan2:Qi,hypot:An}=Math,xe=0,N=1,It=2,st=3,q=4,Qe=5,me=6,de=7,gi=8,es=9,vo=10,K=11,ma=12,Kd=13;var Zs=15;var $d=19,Fc=20,Qd=21,Iu=22,ga=23,ws=24,Uc=25,Lu=26,ep=27,tp=28,js=29,Du=30,Oc=31,np=32,ip=33,sp=34,Js=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Tt=(n,e,t)=>n+(e-n)*t;function Ct(n,e,t){let i=Js((t-n)/(e-n));return i*i*(3-2*i)}var Nc=97;function tn(n){Nc=n}function le(n=0,e=1){return Nc=Math.imul(1664525,Nc)+1013904223>>>0,n+(e-n)*Nc/4294967296}var Ss=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],wr=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Ar=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],xo=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Er=n=>Ar(n,1/(An(...n)||1)),Uv=(n,e,t)=>Er(xo(Ss(e,n),Ss(t,n))),Ov=[0,1,0],Kt=[0,0,0,1,0],_o=([n,e,t])=>[Kt[0]+n*Kt[3]-t*Kt[4],Kt[1]+e,Kt[2]+n*Kt[4]+t*Kt[3]];function Y(n,e,t,i,s){let r=Kt,o=ue(i),a=he(i);Kt=[..._o([n,e,t]),Kt[3]*o-Kt[4]*a,Kt[3]*a+Kt[4]*o],s(),Kt=r}function Jn(n,e,t,i,s){let r=Qi(i-e,t-n),o=An(i-e,t-n);Y((n+t)*.5,0,(e+i)*.5,r,()=>s(o))}function yt(n,e,t,i=0){for(let s=0;s<n;s++){let r=i+s*He/n;Y(-e*he(r),0,e*ue(r),r,()=>t(s,r))}}var Tn=new Float32Array(12*65536),$i=new Uint32Array(98304),Ys=0,Tr=0,Pu=[];function Je(n,e="castle"){if(!Ys)return;let t=Tn.slice(0,Ys*12),i=Ys<65536?new Uint16Array($i.subarray(0,Tr)):$i.slice(0,Tr);Pu.push({name:n,category:e,buffer:t,index:i}),Ys=Tr=0}function rp(){let n=Pu;return Pu=[],Tn=new Float32Array(12*65536),$i=new Uint32Array(98304),n}function Nu(){if(Ys*12+48>=Tn.length){let n=new Float32Array(Tn.length*2);n.set(Tn),Tn=n}if(Tr+6>=$i.length){let n=new Uint32Array($i.length*2);n.set($i),$i=n}}function op(n,e,t,i,s,r,o,a){let l=Ys++*12;Tn[l++]=Kt[0]+n[0]*Kt[3]-n[2]*Kt[4],Tn[l++]=Kt[1]+n[1],Tn[l++]=Kt[2]+n[0]*Kt[4]+n[2]*Kt[3],Tn[l++]=e[0]*Kt[3]-e[2]*Kt[4],Tn[l++]=e[1],Tn[l++]=e[0]*Kt[4]+e[2]*Kt[3],Tn[l++]=t,Tn[l++]=i,Tn[l++]=s,Tn[l++]=r,Tn[l++]=o,Tn[l]=a}function mi(n,e,t,i,s,r=1,o=1,a=0){return Nu(),op(n,e,t,i,s,r,o,a),Ys-1}function Cr(n,e,t){Nu(),$i[Tr++]=n,$i[Tr++]=e,$i[Tr++]=t}function ts(n,e,t,i){Cr(n,e,t),Cr(n,t,i)}function re(n,e,t,i,s=xe,r=1,o=null,a=1,l=0){Nu();let c=Uv(n,e,t),h=Math.abs(c[1])>.78,u=Math.abs(c[0])>.708&&!h,f=Ys;function p(x,v){op(x,c,o?o[v*2]:u?x[2]:x[0],o?o[v*2+1]:h?x[2]:x[1],s,r,typeof a=="number"?a:a[v],typeof l=="number"?l:l[v])}p(n,0),p(e,1),p(t,2),Cr(f,f+1,f+2),i&&(p(i,3),Cr(f,f+2,f+3))}function xi(n,e,t,i,s,r,o=1,a=1,l=0){re([n-i/2,e,t],[n+i/2,e,t],[n+i/2,e+s,t],[n-i/2,e+s,t],r,o,null,a,l)}function E(n,e,t,i,s,r,o=xe,a=1,l=1){let c=n-i/2,h=n+i/2,u=t-r/2,f=t+r/2,p=e+s,x=[c,e,f],v=[h,e,f],m=[h,p,f],d=[c,p,f],_=[c,e,u],g=[h,e,u],y=[h,p,u],S=[c,p,u],w=o===q&&i>s,b=o===q&&r>s,C=o===q&&i>r;re(x,v,m,d,o,a,w?[e,c,e,h,p,h,p,c]:null,l),re(g,_,S,y,o,a,w?[e,h,e,c,p,c,p,h]:null,l),re(v,g,y,m,o,a,b?[e,f,e,u,p,u,p,f]:null,l),re(_,x,d,S,o,a,b?[e,u,e,f,p,f,p,u]:null,l),re(d,m,y,S,o,a,C?[f,c,f,h,u,h,u,c]:null),re(_,g,v,x,o,a*.79,C?[u,c,u,h,f,h,f,c]:null)}function W(n,e,t,i=t,s=N,r=1){let o=Er(Ss(e,n)),a=Er(xo(o,Math.abs(o[1])>.995?[0,0,1]:Ov)),l=xo(a,o),c=[],h=[];for(let[f,p]of[[1,1],[1,-1],[-1,-1],[-1,1]]){let x=wr(Ar(a,f*t*.5),Ar(l,p*i*.5));c.push(wr(n,x)),h.push(wr(e,x))}let u=s===q?An(...Ss(e,n)):0;for(let f=0;f<4;f++){let p=f%2?t:i,x=n[0]+n[2]*.78+f*.63,v=n[1]+n[0]*.37,m=u?[x,v,x+p,v,x+p,v+u,x,v+u]:null;re(c[f],c[(f+1)%4],h[(f+1)%4],h[f],s,r,m)}re(...c,s,r),re(...h,s,r)}function ee(n,e,t,i,s,r,o=xe,a=24,l=1,c=!0,h=a>11,u=0){let f=(i-s)/r,p=1/An(1,f),x=He/a,v=An(r,i-s),m=o===xe||o===N||o===K||o===It||o===st?He*i:0,d=[],_=[];for(let g=0;g<=a;g++){let y=u+g*x,S=he(y),w=ue(y);d.push([n+S*i,e,t+w*i]),_.push([n+S*s,e+r,t+w*s]);let b=g*x*(o===It?(i+s)*.65:i),C=o===It?0:e;if(h){let M=[S*p,f*p,w*p],T=mi(d[g],M,b,C,o,l,1,m),P=mi(_[g],M,b,C+v,o,l,1,o===It?He*s:m);g&&ts(T-2,T,P,P-2)}else if(g){let M=x*i;re(d[g-1],d[g],_[g],_[g-1],o,l,[b-M,C,b,C,b,C+v,b-M,C+v],1,o===It?0:m)}}if(c)for(let g=1;g<a-1;g++)s>.001&&re(_[0],_[g],_[g+1],null,o,l),i>.001&&re(d[0],d[g+1],d[g],null,o,l*.78)}function Yt(n,e,t,i,s,r=24,o=1){for(let a=1;a<i.length;a++){let[l,c]=i[a-1],[h,u,f=s,p=o]=i[a];ee(n,e+l,t,c,u,h-l,f,r,p,!1)}}function nn(n,e,t,i,s,r,o=0,a=It,l=1){let c=n-i/2,h=n+i/2,u=t+s/2,f=t-s/2,p=e+r,x=[c,e,u],v=[h,e,u],m=[h,e,f],d=[c,e,f],_=[c+o,p,t],g=[h-o,p,t],y=An(s/2,r),S=[0,0,i,0,i-o,y,o,y];re(x,v,g,_,a,l,S),re(m,d,_,g,a,l,S);let w=[0,0,s,0,s/2,An(r,o)];re(d,x,_,null,o?a:xe,o?l:1,w),re(v,m,g,null,o?a:xe,o?l:1,w),re(d,m,v,x,a,l*.7)}function vi(n,e,t,i,s,r,o=It,a=1){let l=i/2,c=s/2,h=[n-l,e,t+c],u=[n+l,e,t+c],f=[n+l,e,t-c],p=[n-l,e,t-c],x=[n,e+r,t],v=[0,0,i,0,l,An(c,r)],m=[0,0,s,0,c,An(l,r)];re(h,u,x,null,o,a,v),re(u,f,x,null,o,a,m),re(f,p,x,null,o,a,v),re(p,h,x,null,o,a,m)}function xt(n,e,t,i,s,r,o=32,a=1){for(let l=0;l<o;l++){let c=He*l/o,h=He*(l+1)/o,u=(f,p)=>[n+ue(f)*p,e+he(f)*p,t];re(u(c,i),u(h,i),u(h,s),s?u(c,s):null,r,a)}}var xa=[],Fu=[],Uu=[];function ap(){Fu.length=0,Uu.length=0,xa.length=0}function Di(n,e,t,i=1){Fu.push([..._o([n,e,t]),i])}function Bc(n,e,t,i){xa.push([..._o([n,e,t]),i]);let[s,,r]=_o([n,e,t]),o=s*.831+r*.174;ee(n,e-.066,t,i*.89,i*.858,.098,me,16,.7);for(let a=0;a<11;a++){let l=a*2.399+o,c=Math.sqrt(a/11),h=i*(.46-.26*c),u=i*(1.67-c*.92)*(.92+.19*he(o*7.13+a*13.27)),f=n+c*i*ue(l)*.75,p=t+c*i*he(l)*.75,x=l*3.53,v=he(x)*.21,m=[];for(let[d,_]of[[0,.74],[.16,1],[.41,.68],[.59,.43],[.83,.166],[1,.015]]){let g=[],y=f+u*d*(.175+he(x+8.2*d)*.145),S=p+u*d*(v+.123*ue(x+9*d));for(let w=0;w<6;w++){let b=He*w/6+l+d*1.52,C=h*_*(1+.28*he(w*7.12+l)),M=[y+ue(b)*C,e+d*u,S+he(b)*C];g.push(mi(M,[ue(b),.21,he(b)],d,c,sp,1,1,u/i))}if(m.length)for(let w=0;w<6;w++)ts(m[(w+1)%6],m[w],g[w],g[(w+1)%6]);m=g}}}function Bt(n,e,t,i=5.8,s=.68){let r=e+i;Yt(n,e,t,[[0,s*.83],[.33*s,s*.83],[.43*s,s*.64],[i*.142,s*.478],[i*.158,s*.536,de],[i*.179,s*.496],[i*.206,s*.351],[i*.84,s*.239],[i*.869,s*.352,de],[i*.885,s*.365],[i*.9,s*.27],[i,s*.96]],me,12);let o=(l,c,h=1)=>[n+s*(1+.069*c)*h*he(He*l/8),r+s*c*2.04,t+s*(1+.069*c)*h*ue(He*l/8)];for(let l=0;l<8;l++){re(o(l,0),o(l+1,0),o(l+1,1),o(l,1),es,1.23,[0,0,1,0,1,1,0,1],1,2),W(o(l,0),o(l,1),s*.088,s*.088,me);for(let u of[0,1]){let f=o(l,u?.71:.25,1.012),p=o(l+1,u?.71:.25,1.012),x=o(l,u?.962:.042),v=o(l+1,u?.962:.042),m=x.map((d,_)=>(d+v[_])*.5);W(f,m,s*.046,s*.035,me),W(p,m,s*.046,s*.035,me)}let c=o(l,1.048,1.23),h=o(l,1.44,.352);W(c,h,s*.061,s*.063,de,.57)}let a=l=>Yt(n,r,t,l.map(([c,h,u])=>[s*c,s*h,u]),me,8);a([[-.56,.31],[-.37,.48,de],[-.23,.88],[-.17,1.12],[-.088,1.15,de],[.055,1.15],[.117,1.042]]),a([[1.93,1.08],[1.99,1.18,de],[2.08,1.386],[2.17,1.38],[2.6,.632],[2.93,.401],[3.03,.47,de],[3.18,.458],[3.241,.552,de],[3.459,.213],[3.57,.11],[3.72,.201,de],[4.22,.014,de]]),Di(n,e+i+s,t,1.16)}function lp(){let i=new Float32Array(4718592),s=new Float32Array(589824*2);for(let[o,a,l,c]of Fu){let h=(o+32)*768/1536,u=(l+48)*768/1536,f=19*c*768/1536;for(let p=Math.max(0,Math.floor(u-f));p<=Math.min(767,u+f);p++)for(let x=Math.max(0,Math.floor(h-f));x<=Math.min(767,h+f);x++){let v=Math.hypot(x-h+.5,p-u+.5),m=1-v/f,d=x+p*768;if(m>s[d])s[d+589824]=s[d],i.copyWithin(4*(d+589824),d*4,d*4+4);else{if(m<=s[d+589824])continue;d+=589824}s[d]=m,i[d*4]=o,i[d*4+1]=a,i[d*4+2]=l,i[d*4+3]=19*c}}let r=new Ii(i,768,768*2,Pn,Zn);return r.needsUpdate=!0,r}function Ou(n,e,t,i,s,r){r<.26||r>1||Uu.push([..._o([n,e+s*.46,t]),i,s,r])}function cp(n){let r=new Uint8Array(25804800),[o,a,l]=[436,-33,161],c=new k(224*3.25,120*3.25,240*3.25);for(let[f,p,x,v,m,d]of Uu){let _=(f-o)/3.25-.5,g=(p-a)/3.25-.5,y=(x-l)/3.25-.5,S=(5.3+Math.min(12,v)*.79)/3.25,w=(5+Math.min(35,m)*.66)/3.25,b=Math.min(1,.46+v*.099),C=Vn.smoothstep(d,.6982,.7682),M=Vn.smoothstep(d,.26,.33);for(let T=Math.max(0,Math.ceil(y-S));T<=Math.min(239,y+S);T++)for(let P=Math.max(0,Math.ceil(g-w));P<=Math.min(119,g+w);P++)for(let F=Math.max(0,Math.ceil(_-S));F<=Math.min(223,_+S);F++){let I=((F-_)**2+(T-y)**2)/(S*S)+(P-g)**2/(w*w);if(I>=1)continue;let D=(1-I)**2*b*233,U=4*(F+224*(P+T*120));r[U]=Math.min(255,r[U]+D*C),r[U+1]=Math.min(255,r[U+1]+D*M)}}let h=Jd(n,r,224,120,240),u=new Bs(r,224,120,240);return u.format=Pn,u.minFilter=u.magFilter=Et,u.needsUpdate=!0,{probeOrigin:{value:new k(...h.origin)},probeSize:{value:new k(...h.size)},windowGrid:{value:u},gridSize:{value:c},gridOrigin:{value:new k(o,a,l)}}}function Bv(){let e=new Uint8Array(186624),t=3779;for(let s=0;s<e.length;s++)e[s]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let i=new Bs(e,36,36,36);return i.format=Pn,i.minFilter=i.magFilter=Et,i.wrapS=i.wrapT=i.wrapR=Gi,i.needsUpdate=!0,i}var kv=`
varying vec3 centre,outer;
varying float radius;
void main(){
 centre=instanceMatrix[3].xyz;
 radius=instanceMatrix[0].x;
 outer=centre+(position*vec3(3.16,3.21,3.16)+vec3(0.,1.37,0.))*radius;
 gl_Position=projectionMatrix*viewMatrix*vec4(outer,1.);
 if(distance(centre,cameraPosition)>265.)gl_Position=vec4(2.,2.,2.,1.);
}
`,zv=`
uniform sampler2D sceneDepth;
uniform highp sampler3D flow;
uniform vec2 screen,clipZ;
uniform float clockTime,dusk,night,motion;
varying vec3 centre,outer;
varying float radius;
float sat(float x){return clamp(x,0.,1.);}
float rand(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
void main(){
 vec3 origin=(cameraPosition-centre)/radius;
 vec3 ray=normalize(outer-cameraPosition);
 vec3 inv=1./(ray+vec3(1.e-7));
 vec3 a=(vec3(-1.58,-.235,-1.58)-origin)*inv;
 vec3 b=(vec3(1.58,2.975,1.58)-origin)*inv;
 vec3 nearT=min(a,b),farT=max(a,b);
 float begin=max(0.,max(max(nearT.x,nearT.y),nearT.z));
 float end=min(min(farT.x,farT.y),farT.z);
 float depth=texture2D(sceneDepth,gl_FragCoord.xy/screen).x;
 float z=clipZ.x*clipZ.y/(clipZ.y-(clipZ.y-clipZ.x)*depth);
 float cosine=-(viewMatrix*vec4(ray,0.)).z;
 end=min(end,z/(radius*max(.001,cosine)));
 if(end<=begin)discard;
 float seed=fract(dot(centre.xz,vec2(.6713,.4139)));
 float t=clockTime*(.97+.166*seed)+seed*164.;
 float sway=sin(.75*t)*.058+sin(2.91*t)*.032;
 float energy=0.,halo=0.,heart=0.;
 float distanceToEye=length(origin);
 int steps=(motion>.5||distanceToEye>105.)?8:distanceToEye>48.?15:26;
 float delta=(end-begin)/float(steps);
 float start=begin+delta*(.28+.44*rand(gl_FragCoord.xy));
 for(int i=0;i<26;i++){
  if(i>=steps)break;
  vec3 p=origin+(start+float(i)*delta)*ray;
  float y=p.y;
  p.x-=y*(.102+sway);
  p.z-=y*.037;
  float radial=length(p.xz);
  halo+=max(0.,exp(-2.4*dot(p.xz,p.xz)-1.39*abs(y-.43))-.016)*delta;
  if(y<-.065||radial>1.241||y>2.69)continue;
  vec3 q=vec3(p.x*2.85,y*1.47-3.62*t,p.z*2.85);
  vec3 wind=texture(flow,q/36.).xyz-.5;
  vec3 f=vec3(p.x*4.13,y*1.88-t*5.08,p.z*4.13)+.86*wind;
  vec3 plume=texture(flow,f/36.).rgb-.5;
  float flick=texture(flow,(2.19*f+wind*.87)/36.).a-.5;
  float r=length(p.xz+(wind.xy*.575+plume.xy*.216)*(.53+.54*y));
  float heat=.78-.397*y-r+.731*plume.z+.51*wind.z+.327*flick;
  float fuel=smoothstep(-.087,.235,heat)*smoothstep(-.065,.096,y)*(1.-smoothstep(.65,.985,radial));
  energy+=fuel*delta*(1.13+.58*plume.z);
  heart+=delta*fuel*max(0.,heat+.13-.239*y);
 }
 if(energy+halo<.002)discard;
 // A hot thin flame transmits the background. Where several tongues cross,
 // the bright amber core becomes nearly opaque.
 float aFire=1.-exp(-energy*4.07);
 vec3 c=vec3(1.226,.123,.014)*(1.-exp(-energy*5.1));
 c+=vec3(.116,.756,.166)*(1.-exp(-energy*2.66));
 c+=vec3(.018,.152,.598)*(1.-exp(-heart*2.24));
 c+=vec3(.232,.077,.013)*halo*(.86+.24*dusk);
 float air=1.-smoothstep(27.,265.,distanceToEye)*.21;
 c*=air*(.845+.17*dusk+.076*night);
 gl_FragColor=vec4(c,aFire*.925);
}
`;function hp(n,e,t){let i={...t.uniforms,flow:{value:Bv()},clockTime:{value:0},sceneDepth:{value:null},screen:{value:new Ne},clipZ:{value:new Ne}},s=new pt({uniforms:i,vertexShader:kv,fragmentShader:zv,transparent:!0,premultipliedAlpha:!0,side:xn,depthTest:!1,depthWrite:!1}),r=new ys(new ks,s,xa.length),o=new Pt,a=new Pt,l=new gr,c=xa.map(([f,p,x,v],m)=>(o.makeScale(v,v,v).setPosition(f,p,x),r.setMatrixAt(m,o),new qi(new k(f,p+v,x),v*2.25)));r.frustumCulled=!1;function h(f){a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),l.setFromProjectionMatrix(a),t.uniforms.liveFire.value=!!f&&c.some(p=>e.position.distanceToSquared(p.center)<268*268&&l.intersectsSphere(p))}function u(f){if(!t.uniforms.liveFire.value)return;n.getDrawingBufferSize(i.screen.value),i.clipZ.value.set(e.near,e.far),i.sceneDepth.value=f;let p=n.autoClear;n.autoClear=!1;try{n.render(r,e)}finally{n.autoClear=p}}return{mesh:r,prepare:h,draw:u,setTime(f){i.clockTime.value=f},get active(){return t.uniforms.liveFire.value}}}var yn=-Math.PI/5,ns=831,is=834.5,nt=-184.5*.8635,_i=4*.8635;function Ni(n,e){return[ns+Math.cos(yn)*n-Math.sin(yn)*e,is+Math.sin(yn)*n+Math.cos(yn)*e]}function yi(n,e){return n-=ns,e-=is,[Math.cos(yn)*n+Math.sin(yn)*e,-Math.sin(yn)*n+Math.cos(yn)*e]}var Vv=[[1395,717,184.5,0],[1291,717,184.5,36],[1291,426,169.5,21],[1205,339,155.5,20],[1052,375,142+2/12,0],[1063,421,142+2/12,55],[941,743,105.5,0],[1025,743,105.5,26],[1149,864,94+8/12,33],[1100,1080,72+8/12,20],[929,930,64+4/12,36],[671,930,49+4/12,15],[671,1044,39+4/12,38],[791,1234,14,0],[602,1353,14,0],[540,1326,14,18],[514,1378,2,0]],up=(n,e)=>Ni(239.3+(e-717)*.8635/5.67,74+(1395-n)*.8635/5.67),ss=Vv.map(([n,e,t,i])=>[...up(n,e),nt+t*.8635,i]),Ks=up(344,1465),Rr=yn+26*Math.PI/180,iS=Ni(254,0),sS=Ni(601,0),yo=n=>[94+372*n,1.2*Math.sin(n*Math.PI*3)-2.6*Math.sin(n*Math.PI),662+1.69*Math.sin(n*Math.PI*4)-1.32*Math.sin(n*Math.PI*7)];var{min:rn,max:vt,abs:$s,sqrt:ku,pow:lS,floor:Bu,exp:Gv}=Math;function kc(n,e){let t=Math.imul(n,356837239)^Math.imul(e,97189381);return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/2147483648-1}function En(n,e){let t=Bu(n),i=Bu(e),s=n-t,r=e-i;return s=s*s*(3-2*s),r=r*r*(3-2*r),Tt(Tt(kc(t,i),kc(t+1,i),s),Tt(kc(t,i+1),kc(t+1,i+1),s),r)}function Mi(n,e,t=5){let i=1,s=0;for(let r=0;r<t;r++)s+=i*En(n,e),[n,e]=[1.71*n+1.23*e+8.27,1.71*e-1.23*n-34.1],i*=.493;return s}function ya(n){let e=n.map(([t,i],s)=>{let[r,o]=n[(s+1)%n.length],a=r-t,l=o-i;return{x:t,z:i,a,b:l,inv:1/(a*a+l*l)}});return(t,i)=>{let s=1e11,r=1;for(let o=0;o<e.length;o++){let a=e[o],l=t-a.x,c=i-a.z,h=Js((l*a.a+c*a.b)*a.inv),u=l-h*a.a,f=c-h*a.b;s=rn(s,u*u+f*f),c>0!=c>a.b&&l<a.a*c/a.b&&(r=-r)}return r*ku(s)}}var Hv=ya([[440,641],[490,621],[544,627],[573,595],[607,624],[635,570],[720,564],[787,589],[822,580],[851,625],[847,692],[885,702],[977,641],[1065,749],[1018,809],[932,854],[896,842],[826,878],[780,903],[738,856],[746,807],[681,771],[644,771],[620,731],[583,710],[529,712],[463,700]]),Wv=ya([[621,209],[708,144],[823,161],[966,174],[1049,193],[1063,245],[1058,357],[1063,474],[1034,515],[1015,566],[946,578],[876,565],[858,508],[800,481],[766,501],[702,486],[636,475],[562,440],[594,365]]),Xv=ya([[123,630],[206,620],[245,558],[369,503],[485,437],[548,385],[621,354],[677,293],[590,237],[435,130],[284,-190],[-450,-440],[-530,826],[-55,824],[88,731]]),qv=ya([[1300,495],[1272,425],[1326,314],[1327,137],[1269,-26],[1326,-343],[1863,-442],[1925,141],[1718,384],[1558,432],[1462,493],[1341,473]]),Yv=ya([[757,845],[884,765],[995,721],[1056,759],[1110,833],[1124,926],[1019,923],[956,895],[875,931],[774,961],[714,897]]),va=(n,e,t,i,s,r)=>Gv(-((n-t)**2/(s*s)+(e-i)**2/(r*r))),_a=(n,e,t)=>Ct(-e*.27,e,n)*t+vt(0,n-e*.65)*.64;function zu(n,e){let t=1e8,i;for(let s=0;s<ss.length-1;s++){let[r,o,a]=ss[s],[l,c,h]=ss[s+1],u=l-r,f=c-o,p=Js(((n-r)*u+(e-o)*f)/(u*u+f*f)),x=(n-r-p*u)**2+(e-o-p*f)**2;x<t&&(t=x,i=Tt(a,h,p))}return[ku(t),i]}var Zv=[[[94,662,0],[46,662,0],[8,646,4],[-10,594,12],[36,539,17],[132,480,19],[169,439,23],[212,407,41],[251,392,63],[268,353,86],[289,347,94]],[[1317,481,0],[1350,457,0],[1401,427,4],[1424,379,11],[1402,298,25],[1328,202,12],[1321,60,-8],[1264,-43,-21]],[[939,193,0],[938,151,-1],[923,126,-3],[774,126,-6],[716,147,-5],[711,330,-8],[682,419,-7],[684,467,-3]],[[684,467,-3],[616,446,-6],[561,408,-14],[478,396,-23],[389,378,12],[349,361,40],[311,361,80],[289,347,94]]],fp=Zv.flatMap(n=>n.slice(1).map(([e,t,i],s)=>{let[r,o,a]=n[s],l=e-r,c=t-o;return{x:r,z:o,y:a,a:l,b:c,c:i-a,inv:1/(l*l+c*c),l:rn(r,e)-45,r:vt(r,e)+45,f:rn(o,t)-45,g:vt(o,t)+45}}));function Ma(n,e){let t=1e9,i=0;for(let s=0;s<fp.length;s++){let r=fp[s];if(n<r.l||n>r.r||e<r.f||e>r.g)continue;let o=n-r.x,a=e-r.z,l=Js((o*r.a+a*r.b)*r.inv),c=(o-r.a*l)**2+(a-r.b*l)**2;c<t&&(t=c,i=r.y+l*r.c)}return[ku(t),i]}function ba(n,e){let t=Mi(n/31,e/32,4),i=Mi(n/100,e/112),s=En(n/208,e/205),r=Hv(n,e),o=Wv(n,e),a=t*7+i*16,l=-197;if(r<250){let x=r+a*Ct(-22,30,r)+7*En(n/14,e/29)*Ct(-9,63,r);l=vt(l,-8-_a(x,127,183)+rn(14,vt(-19,t*6+i*8))),n>607&&n<930&&e>555&&e<762&&(l=rn(l,-5-42*Ct(0,17,rn(n-607,930-n,e-555,762-e))+t*2)),n>714&&n<919&&e>746&&(l=rn(l,-23+t*2)),n<680&&e<623&&(l-=Ct(622,554,e)*Ct(680,615,n)*26),n>831&&n<880&&e<686&&(l-=Ct(831,858,n)*Ct(884,873,n)*23),l=rn(-1.33,l),e>611&&n>866&&(l=vt(l,-7+.96*t-1.37*vt(0,r-4)))}if(o<252){let x=-6-_a(o+a*Ct(-25,40,o),115,174)+t*7+i*8;x=rn(-.9,x),n>694&&(x=rn(x,-5+2*t)),e>467&&(x-=Ct(467,540,e)*15),l=vt(l,x)}if(n>610&&e>670){let x=Yv(n,e);if(x<240){let v=-46-_a(x+a,146,157)+t*9+i*13;l=vt(l,rn(-26,v))}}if(n>697&&n<974&&e>715){let[x,v]=yi(n,e);v>13&&x<106&&(l=rn(l,-9+vt(0,v-37)*.49+vt(0,x-72)*.64)),l=rn(l,-12-31*va(x,v,-21,56,38,22)+$s(v-48)*.11+vt(0,x-70)*.63)}if(n>948&&e>674&&n<1440&&e<980){let[x,v]=zu(n,e),m=nt-32;for(let[w,b,C]of ss)m=vt(m,C-9-An(n-w,e-b)*1.28);l=vt(l,m+t*5+i*2),x<38&&(l=rn(l,v-4.5+vt(0,x-7)*1.38));let d=n-Ks[0],_=e-Ks[1],g=ue(Rr)*d+he(Rr)*_,y=-he(Rr)*d+ue(Rr)*_,S=An(vt(0,$s(y)-23),vt(0,$s(g-5)-37));l=vt(l,nt-17+13*va(g,y,-30,0,25,22),nt-8-.65*S),l=rn(l,nt-4+S*.72)}let c=Xv(n,e),h=qv(n,e);if(c<400){let m=93*va(n,e,288,335,128,138)+38*va(n,e,253,327,248,123)+28*i+6*t+25*s+vt(0,156-n)*.29-_a(c+a,268,174);m=vt(m,95-1.1*An(n-289,e-335)+t*4),m=rn(m,95+vt(0,An(n-289,e-335)-19)*.53),e>438&&n>18&&(m=Tt(m,rn(m,-1.38+vt(0,$s(e-662)-8)*.39-vt(0,n-109)*.94+rn(2.77,t*4)),Ct(438,596,e)*Ct(18,101,n))),n<243&&$s(e-662)<140&&(m=vt(m,-1.4-.75*vt(0,An(n-92,e-662)-17)-vt(0,n-123)*.55)),l=vt(l,m)}if(h<360){let v=6+i*13+t*5+s*23+vt(0,n-1430)*.12-_a(h+a,128,185),m=An(n-1317,e-481);v=rn(v,-.48+vt(0,m-12)*.39),v=vt(v,-1.15-vt(0,m-14)*1.32),l=vt(l,v)}e<264&&(l=vt(l,-25-185*Ct(8,307,e+a)+i*27+18*s+t*5));let u=va(n,e,822,535,181,33);u>.13&&(l-=u*57);let[f,p]=Ma(n,e);return f<45&&(l=Tt(p-.79+t*.23,l,Ct(5,45,f))),n<173&&e>562&&(l=Tt(-.45+t*.42,l,Ct(29,72,An(n-76,e-662)))),(n<10||n>1590||e<-147)&&(l=Tt(l,nt-25,vt(Ct(10,-582,n),Ct(1590,2091,n),Ct(-147,-512,e)))),vt(l,nt-36)}function jv(n,e){let t=n-763,i=e-558,s=An(t,i),r=2080+Mi(n/1227,e/1411,4)*383+he(Qi(i,t)*5)*241+Mi(n/466,e/409,3)*98,o=n+119*Mi(n/510,e/444,3),a=e+112*Mi(e/475,n/503,3),l=1-Js($s(Mi(o/850,a/890,5))),c=1-Js($s(Mi((o-.38*a)/291,(a+.38*o)/537,4))),h=41+Mi(n/1915,e/1650,6)*215+l*(77+l*48)+Mi(o/474,a/576,5)*56;return h+=(c*c-.32)*(30+26*l)*Ct(7670,3150,s),h+=(s-2800)*.105+Ct(3500,6300,s)*(145+220*En(n/1132,e/1295)),Tt(nt-108,h,Ct(r-345,r+1050,s))}function dp(n,e,t,i,s,r){let o=[],a=[],l=nt-19;for(let c=0;c<=e+2;c++){o[c]=[];for(let h=0;h<=n+2;h++)o[c][h]=t((h-1)/n,(c-1)/e,h-1,c-1)}for(let c=1;c<=e+1;c++){a[c]=[];for(let h=1;h<=n+1;h++){let u=o[c][h],f=o[c][h-1],p=o[c][h+1],x=o[c-1][h],v=o[c+1][h],[,m,,d,_,g]=u;if(m<=l&&vt(f[1],p[1],x[1],v[1],o[c-1][h-1][1],o[c-1][h+1][1],o[c+1][h-1][1],o[c+1][h+1][1])<=l)continue;let y=Ss(p,f),S=Ss(v,x),w=Er(xo(S,y));if(r){let b=M=>f[M]+p[M]+v[M]+x[M]-4*u[M],C=Ct(.1,9,b(0)*w[0]+b(1)*w[1]+b(2)*w[2]);_*=1-.31*C,d*=1-.106*C,c>1&&h>1&&Jv(r,u,f,x,o[c-1][h-1],w,(c+h)%2)}if(a[c][h]=mi(u,w,u[0],u[2],i,d,_,g),c>1&&h>1&&vt(m,o[c-1][h-1][1],x[1],f[1])>l){let b=a[c-1][h-1],C=a[c][h-1],M=a[c][h],T=a[c-1][h];(c+h)%2?ts(b,C,M,T):ts(C,M,T,b)}}}Je(s,"land")}function Jv({shore:n,faces:e},t,i,s,r,o,a){let[l,c,h]=t;if(l<-189||l>1722||h<42||h>1148)return;for(let v of[i,s]){if(c<nt==v[1]<nt)continue;let m=(nt-c)/(v[1]-c);n.push([Tt(l,v[0],m),Tt(h,v[2],m),Qi(o[2],o[0])])}if(c>0||c<nt-9||o[1]>.972)return;let u=l>290&&l<1480&&h>181;if(le()>(u?.1:.024))return;let f=a?t:i,p=a?r:s,x=le(.15,.85);e.push([Tt(f[0],p[0],x),Tt(f[1],p[1],x),Tt(f[2],p[2],x),o])}function Kv(n){dp(426,426,(e,t)=>{let i=(e-.5)*2,s=(t-.5)*2,r=762+8400*i*(.36+.64*i*i),o=550+8400*s*(.36+.64*s*s),a=jv(r,o);return[r,a,o,.67+En(r/405,o/451)*.12,1,-.16]},Kd,"Highlands");for(let e=0;e<4;e++)for(let t=0;t<3;t++){let i=-600+675*e,s=-518+570*t;dp(135,114,(r,o,a,l)=>{let c=i+a*5,h=s+l*5,u=ba(c,h),f=Mi(c/27,h/31,3),p=Ct(-3,-56,u)*Ct(-198,-149,u),x=p*Mi(c/21+u*.023,h/53-u*.017,3),v=u+x*4.4;if(c>964&&h>699&&c<1281&&h<898){let[d,_]=zu(c,h);d<11&&(v=rn(v,_-2))}let m=Ma(c,h)[0];return[c+x*2.82,v,h+x*3.71,.85+f*.095,.85+Js(f,-.86,.8)*.16,m<13?-2.4*Ct(13,3,m):-.05+En(c/86,h/75)*.19-p*.24]},ma,"Crags "+(1+e*3+t),n)}}function mp(){let n={shore:[],faces:[]};tn(989),Kv(n),Qv(n),tn(2379062379),$v()}function $v(){for(let n=1;n<13;n++){let e=He*n/13,t=74+ue(e)*26,i=662+he(e)*24,s=le(2.76,4.78),r=le(7,16);if(!(t<63&&$s(i-662)<9)){Pr(t,-1,i,s,r,e);for(let o=0;o<6;o++)Pr(t+le(-6,6),-.7,i+le(-5,5),le(.72,2.8),le(.43,1.62),le(0,6),!0)}}Je("Standing stones","land")}function Pr(n,e,t,i,s,r,o=!1,a=null){let l=o?6:8,c=ue(r),h=he(r),u=le(.79,1.11),f=le(-.3,.19),p=le(.356,.738),x=le(.18,.36),v=Array.from({length:l},(D,U)=>{let O=He*U/l+le(-.219,.219),V=le(.743,1.206);return[ue(O)*V,he(O)*V*p,le(-.11,.11)]}),m=le(.03,.38),d=o?[[-.69,.58],[.035,1],[.62,.69]]:[[-1.16,.86],[-.53,.97],[m,.995],[.674,.972],[.878,le(.54,.83)]],_=a?rn(i*.37,s*.486):0,g=c*i*f-(a?a[0]*_:0),y=h*i*f-(a?a[2]*_:0),S=s-i*f*x,w=d.map(([D,U])=>v.map(([O,V,j])=>{let ie=U*i*le(.842,1.124),ne=O*ie,se=V*ie;return[n+c*ne-h*se+g*D,e+S*D+s*(j+le(-.047,.047))-ne*x+se*.09,t+h*ne+c*se+y*D]})),b=[n+g,e+S,t+y],C=[n-g,e-S*1.27,t-y],M=mi(b,[0,1,0],n,t,ma,u,1,-.16),T=mi(C,[0,-1,0],n,t,ma,u,.54,-.4),P=o?.69:.42,F=o&&e<nt&&i<4&&w[1].every(D=>D[1]<nt)?1:0,I=[];for(let D=F;D<w.length;D++){let ne=function(se,Fe,Ve){let ot=V[Fe],ut=V[Ve],Q=U[se],oe=Er([Tt(ot[0],ut[0],P*.5),Tt(ot[1],ut[1],P*.5),Tt(ot[2],ut[2],P*.5)]);return mi(Q,oe,Q[0],Q[2],ma,u,ie,-.4+.076*j)},U=w[D],O=[],V=U.map((se,Fe)=>{let Ve=Ss(w[D+1]?.[Fe]||b,w[D-1]?.[Fe]||C);return Er(xo(Ve,Ss(U[(Fe+1)%l],se)))}),j=d[D][0],ie=.62+.35*Ct(-.4,.75,j);for(let se=0;se<l;se++){let Fe=(se+1)%l,Ve=ne(se,se,(se+l-1)%l),ot=ne(Fe,se,Fe);O.push([Ve,ot]),D>F?ts(I[se][1],I[se][0],Ve,ot):Cr(Ve,ot,T),D===w.length-1&&Cr(ot,Ve,M)}I=O}}function pp(n,e,t){return n>1192-t&&n<1321+t&&e>766-t&&e<867+t||n>952-t&&e>690-t&&n<1342+t&&e<947+t&&zu(n,e)[0]<t+9?!1:Ma(n,e)[0]>t+9}function Qv({faces:n,shore:e}){for(let[t,i,s,r]of n){if(i<nt+1||i>-10||t<715&&s<600&&i>-57)continue;let o=En((t-s)*.014,(i+.19*t-.13*s)*.026),a=Ct(-.55,.61,o+.52*En(t*.019,s*.021));if(le()>.22+.79*a)continue;let l=Ct(.2,.92,r[1]),c=rn((8+24*a)*le(.49,1.26)*(1-.22*l),-i*.879);if(!pp(t,s,c*1.18))continue;let h=rn(c*le(.33,.894),-i-3),u=-.62+.243*En(t*.014,s*.017)+le(-.13,.13),f=c*le(.156,.36),p=t-r[0]*f,x=s-r[2]*f;if(Pr(p,i-.26*h,x,c,h,u,c<9,r),c>12&&le()<.78){let v=c*le(.23,.78)*(le()<.5?-1:1),m=c*le(.52,.876),d=i-.968*h-v*.22;if(Pr(p+ue(u)*v,d,x+he(u)*v,m,h*le(.26,.66),u+.074,m<10,r),le()<.71){let _=m*le(.334,.698);Pr(t+ue(u)*v,d-h*.51,s+he(u)*v,_,_*.61,u-.226,!0,r)}}}for(let[t,i,s]of e){let r=Ct(-.56,.67,En(t/68,i/72)+.3*En(t/17,i/17));if(le()>.098+.401*r)continue;let o=le(1.9,8.9)*(.83+.69*r);if(!pp(t,i,o*1.9))continue;let a=o*le(.4,1.09);Pr(t,nt-a*.135,i,o,a,-.64+le(-.51,.47),o<7);let l=Bu(le(1.14,5.67));for(let c=0;c<l;c++){let h=s+le(-1.47,1.47),u=o*le(.71,1.75),f=o*le(.148,.564);Pr(t+ue(h)*u,nt-f*.3,i+he(h)*u,f,f*le(.48,1.11),h,!0)}}Je("Slate outcrops & scree","land")}var gp=`
vec3 oldGlass(vec2 uv,vec3 N,vec3 V,float seed,out float glass,out float tone){
 vec2 u=uv*vec2(2.68,2.);
 vec2 diamond=vec2(u.x+u.y,u.x-u.y)+.5;
 vec2 aa=max(fwidth(diamond),vec2(.0001));
 vec2 edge=min(fract(diamond),1.-fract(diamond));
 vec2 band=clamp((edge-.034)/aa+.5,0.,1.);
 float detail=1.-smoothstep(.23,1.13,max(aa.x,aa.y));
 glass=mix(.875,band.x*band.y,detail);
 vec2 cell=floor(diamond)+seed;
 vec2 bend=vec2(hash(cell)-.5,hash(cell+15.431)-.5);
 tone=detail*bend.x;
 float ground=smoothstep(-.115,.12,reflect(-V,N).y);
 vec3 skew=vec3(bend.x,bend.y,.5*bend.x-.51*bend.y)*detail;
 vec3 reflection=reflect(-V,normalize(N+skew*.147));
 vec3 skyColor=sky(reflection);
 float hills=noise(reflection.xz*7.7+reflection.y)*.152;
 float above=smoothstep(hills-.08,hills+.11,reflection.y);
 float grazing=pow(1.-sat(dot(N,V)),3.);
 vec3 tint=mix(vec3(.65,.785,.863),vec3(.82,.951,1.),above);
 vec3 gleam=skyColor*tint*mix(.118,.39,above)*(.637+.9*grazing);
 gleam+=vec3(.112,.092,.056)*pow(sat(dot(reflection,sun)),46.)*(1.-night)*ground;
 return gleam*(.74+.48*bend.y*detail)*glass;
}
vec3 lampColour(float intensity){
 if(attrib.w>1.5){
  vec2 d=tex-.5;
  float oil=noise(tex*vec2(9.1,4.57)+pos.y*.13);
  float core=exp(-dot(d*vec2(1.39,3.32),d*vec2(1.39,3.32)));
  float soot=smoothstep(.68,.99,tex.y)*(.38+.385*oil);
  float rim=smoothstep(.003,.133,min(.5-abs(d.x),.5-abs(d.y)));
  vec3 light=mix(vec3(.986,.482,.129),vec3(1.258,.984,.598),core*.89+.16*oil);
  return light*intensity*(.51+.33*rim+.246*core)*(1.-soot)*(.91+.15*oil);
 }
 vec4 lamp=texture2D(torches,vec2((pos.x+32.)/1536.,(pos.z+48.)/3072.));
 float h=clamp(abs(lamp.y-pos.y),0.,.85);
 float oil=.87+.14*noise(tex*vec2(4.1,2.17))-.38*h*h;
 float halo=1.-smoothstep(.18,.79,h);
 vec3 c=mix(vec3(.935,.343,.079),vec3(1.19,.974,.592),oil*.66+.38*halo);
 return c*intensity*(.72+.28*oil);
}
`,xp=`
  bool gold=id==7;
  vec3 reflectV=reflect(-V,N);
  float coat=smoothstep(.17,.81,patina);
  vec2 scuff=tex*vec2(.578,.24);
  vec3 scratches=texture2D(stoneN,scuff).rgb*2.-1.;
  float stain=lum(texture2D(rock,tex*.61).rgb);
  N=mapped(N,scratches,scuff,gold?.19:.35);
  float scuffed=smoothstep(.39,.74,.44*stain+.37*coat+.31*abs(scratches.x));
  float gleam=smoothstep(-.14,.31,reflectV.y+.13*stain);
  float horizon=exp(-abs(reflectV.y-.135)*10.);
  vec3 skyMetal=mix(vec3(.48,.626,.79),vec3(1.,.716,.413),dusk);
  skyMetal=mix(skyMetal,vec3(.138,.193,.308),night);
  float rim=pow(1.-sat(dot(N,V)),2.);
  if(gold){
   color=mix(vec3(.698,.396,.131),vec3(.973,.777,.418),scuffed);
   color*=.81+.37*stain;
   spec=.52-.12*coat;
   emission=color*(.063+skyMetal*(.294*gleam+.31*horizon+.18*rim));
  }else{
   float rust=smoothstep(.49,.76,.53*coat+.66*stain);
   color=mix(vec3(.148,.144,.154),vec3(.302,.172,.099),rust);
   color*=.79+.32*scuffed;
   spec=.256-.119*rust;
   emission=skyMetal*(.048*gleam+.083*horizon+.042*rim)*(.61+.45*scuffed);
  }
`,vp=`
  float glass,tone;
  vec3 reflected=oldGlass(tex,N,V,gain*21.84,glass,tone);
  float variation=noise(tex*vec2(.47,.14)+gain*157.);
  float waviness=noise(tex*vec2(1.91,.31)+gain*76.);
  color=mix(vec3(.079,.068,.046),vec3(.069,.094,.124),glass);
  color*=.8+.34*variation+.24*tone;
  spec=.082;
  float bright=smoothstep(.93-.38*dusk-.29*night,1.-.38*dusk-.29*night,gain);
  vec3 amber=mix(vec3(1.,.305,.086),vec3(1.,.771,.383),variation*.71+gain*.19+tone*.16);
  float intensity=(.39+.73*dusk+.39*night)*(.41+.53*variation+.38*waviness+tone*.18);
  emission=reflected*(1.-.54*bright)+amber*glass*bright*intensity;
  if(gain>1.08)emission=lampColour(.42+dusk*.97+night*.19);
  gain=1.;
`;var _p=`
uniform mat4 sunView;
uniform vec2 shadowPixel,smallCentre;
uniform highp sampler2DShadow depthSun;
float sunVisibility(vec3 p){
 vec3 q=(sunView*vec4(p,1.)).xyz;
 if(max(abs(q.x),abs(q.y))>1336.)return 1.;
 return texture(depthSun,vec3(vec2(.833333,.25)+q.xy*vec2(1./3.,.5)/2680.,(-q.z-10.4)/3790.));
}
float shadow(vec3 p,vec3 norm){
 vec3 sn=mat3(sunView)*norm;
 vec3 v=(sunView*vec4(p,1.)).xyz;
 vec2 d=abs(v.xy-smallCentre);
 vec2 coord;
 float footprint;
 if(max(d.x,d.y)<144.){
  coord=vec2(.83333333,.75)+(v.xy-smallCentre)*vec2(1./3.,.5)/292.;
  footprint=584.*shadowPixel.y;
 }else if(max(abs(v.x),abs(v.y))<553.){
  coord=vec2(.33333333,.5)+v.xy*vec2(2./3.,1.)/1116.;
  footprint=1116.*shadowPixel.y;
 }else{
  float dist=max(abs(v.x),abs(v.y));
  if(dist>1329.)return 1.;
  coord=vec2(.83333333,.25)+v.xy*vec2(1./3.,.5)/2680.;
  footprint=5360.*shadowPixel.y;
 }
 float slope=max(sn.z,.18);
 vec2 tilt=sn.xy/slope;
 // Receiver-plane bias follows the actual wall slope across the filter.
 // This preserves the contact line under trim less than a texel deep.
 float z=(-v.z-10.-footprint*(.25+.4/slope))/3790.;
 vec2 dz=tilt*(footprint/3790.);
 vec3 l=vec3(coord,z);
 if(motion>.5){
  vec3 dx=vec3(shadowPixel.x*.73,0.,dz.x*.73);
  vec3 dy=vec3(0.,shadowPixel.y*.73,dz.y*.73);
  return .25*(texture(depthSun,l+dx)+texture(depthSun,l-dx)+texture(depthSun,l+dy)+texture(depthSun,l-dy));
 }
 // Resolve the wider penumbra only for cast shadows several metres away.
 float spread=1.28+.99*(1.-texture(depthSun,l-vec3(0.,0.,.0039)));
 float shade=0.;
 vec2 axis=vec2(.945,.327);
 for(int i=0;i<8;i++){
  vec2 q=axis*sqrt((float(i)+.5)*.125)*spread;
  shade+=texture(depthSun,l+vec3(q*shadowPixel,dot(q,dz)));
  axis=mat2(-.737369,.67549,-.67549,-.737369)*axis;
 }
 return shade*.125;
}
`;function yp(n,e,t,i){let s=Math.min(e.capabilities.maxTextureSize,e.getContext().getParameter(e.getContext().MAX_RENDERBUFFER_SIZE)),r=s>=6144?4096:2*Math.floor(s/3),o=new oi(-1,1,1,-1,10,3800),a=new k(808,52,573),l=new k(923,44,749),c=new k,h=new Yn(r*1.5,r,li);h.compareFunction=fo,h.minFilter=h.magFilter=Et;let u=new bt(r*1.5,r,{depthTexture:h,format:uo,generateMipmaps:!1});u.scissorTest=!0;let f=new pt({side:ln,colorWrite:!1,uniforms:{boughs:{value:null}},vertexShader:`varying vec2 uvLeaf;
   void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
     uvLeaf=uv;p=instanceMatrix*p;
    #else
     uvLeaf=vec2(-1.);
    #endif
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`uniform sampler2D boughs;varying vec2 uvLeaf;
   void main(){
    if(uvLeaf.x>=0.&&texture2D(boughs,uvLeaf).a<.31)discard;
    gl_FragColor=vec4(1.);
   }`});Object.assign(t,{sunView:{value:new Pt},shadowPixel:{value:new Ne(1/(1.5*r),1/r)},depthSun:{value:h},smallCentre:{value:new Ne}});function p(x,v,m,d,_=0,g=0){let y=d*.5;o.left=_-y,o.right=_+y,o.bottom=g-y,o.top=g+y,o.updateProjectionMatrix(),u.scissor.set(x,v,m,m),u.viewport.copy(u.scissor),e.setRenderTarget(u),e.render(n,o)}return function(){o.position.copy(a).addScaledVector(t.sun.value,1800),o.lookAt(a),o.updateMatrixWorld(),t.sunView.value.copy(o.matrixWorldInverse),c.copy(l).applyMatrix4(o.matrixWorldInverse),t.smallCentre.value.set(c.x,c.y),f.uniforms.boughs.value=n.children.find(_=>_.userData.forest)?.material.uniforms.needles.value??null;let v=n.children.filter(_=>_.visible&&(_.material===i||!_.userData.category&&!_.userData.forest)),m=e.getRenderTarget(),d=n.overrideMaterial;try{for(let _ of v)_.visible=!1;n.overrideMaterial=f,p(0,0,r,1116),p(r,0,r/2,2680),p(r,r/2,r/2,292,c.x,c.y)}finally{e.setRenderTarget(m),n.overrideMaterial=d;for(let _ of v)_.visible=!0}}}function Mp(n,e,t,i,s){let r=n-t*.5,o=e-t*.5,a=i/t,l=new Uint8Array(i*i*2).fill(255),c=s*a,h=c*c;function u(v,m,d,_){let g=Math.max(0,Math.ceil(Math.min(v,d)-c)),y=Math.min(i-1,Math.max(v,d)+c),S=Math.max(0,Math.ceil(Math.min(m,_)-c)),w=Math.min(i-1,Math.max(m,_)+c),b=d-v,C=_-m,M=1/Math.max(b*b+C*C,1e-10);for(let T=S;T<=w;T++)for(let P=g;P<=y;P++){let F=Math.max(0,Math.min(1,((P-v)*b+(T-m)*C)*M)),I=P-v-b*F,D=T-m-C*F,U=I*I+D*D;if(U<h){let O=2*(P+T*i);l[O]=Math.min(l[O],Math.sqrt(U)*(255/c)+.5)}}}function f(v,m,d,_,g,y,S,w,b){let C=m/(m-g),M=m/(m-w);u(v+(_-v)*C,d+(y-d)*C,v+(S-v)*M,d+(b-d)*M)}function p(v,m,d,_,g,y,S,w,b){v=(v-r)*a-.5,_=(_-r)*a-.5,S=(S-r)*a-.5,d=(d-o)*a-.5,y=(y-o)*a-.5,b=(b-o)*a-.5;let C=Math.min(v,_,S),M=Math.max(v,_,S),T=Math.min(d,y,b),P=Math.max(d,y,b);if(M<-c||C>=i+c||P<-c||T>=i+c)return;m>=0!=g>=0&&m>=0!=w>=0?f(v,m,d,_,g,y,S,w,b):g>=0!=m>=0&&g>=0!=w>=0?f(_,g,y,v,m,d,S,w,b):w>=0!=m>=0&&w>=0!=g>=0&&f(S,w,b,v,m,d,_,g,y);let F=(_-v)*(b-d)-(S-v)*(y-d);if(Math.abs(F)<1e-7)return;let I=Math.max(0,Math.ceil(C)),D=Math.max(0,Math.ceil(T)),U=Math.min(i-1,M),O=Math.min(i-1,P);for(let V=D;V<=O;V++)for(let j=I;j<=U;j++){let ie=((j-v)*(b-d)-(V-d)*(S-v))/F,ne=((V-d)*(_-v)-(j-v)*(y-d))/F;if(ie<0||ne<0||ie+ne>1)continue;let se=-(m+ie*(g-m)+ne*(w-m));if(se>=0){let Fe=2*(j+V*i)+1;l[Fe]=Math.min(l[Fe],se*(255/20)+.5)}}}let x=new Ii(l,i,i,Ms);return x.minFilter=pi,x.magFilter=Et,x.generateMipmaps=!0,x.needsUpdate=!0,{triangle:p,texture:x,transform:new en(r,o,1/t,s)}}function bp(n,e){let t=Mp(760,540,2560,2048,24),i=Mp(...Ks,120,512,6);for(let s of n.children){let r=s.geometry,o=r?.attributes.position;if(!s.userData.category||!o?.isInterleavedBufferAttribute||!r.index)continue;let a=r.boundingSphere;if(a&&a.center.y-a.radius>e)continue;let l=o.data.array,c=r.index.array,h=o.data.stride;for(let u=0;u<c.length;u+=3){let f=c[u]*h,p=c[u+1]*h,x=c[u+2]*h,v=l[f+1]-e,m=l[p+1]-e,d=l[x+1]-e;Math.min(v,m,d)>0||Math.max(v,m,d)<-20||(t.triangle(l[f],v,l[f+2],l[p],m,l[p+2],l[x],d,l[x+2]),i.triangle(l[f],v,l[f+2],l[p],m,l[p+2],l[x],d,l[x+2]))}}return{coast:{value:t.texture},coastMap:{value:t.transform},slip:{value:i.texture},slipMap:{value:i.transform}}}function e_(){let e=new Uint8Array(262144),t=983,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;for(let r of[0,2]){let o=new Float32Array(65536),a=new Float32Array(256*256);for(let l=0;l<32;l++){let c=5+Math.floor(i()*19),h=Math.round((i()+i()-1)*c*1.11),u=Math.PI*2/256,f=i()*Math.PI*2,p=Math.cos(c*u),x=Math.sin(c*u),v=(.62+i()*.74)/Math.hypot(c,h);for(let m=0,d=0;m<256;m++){let _=Math.cos(m*h*u+f),g=Math.sin(m*h*u+f);for(let y=0;y<256;y++,d++){o[d]+=_*v*c,a[d]+=_*v*h;let S=p*_-x*g;g=p*g+x*_,_=S}}}for(let l=0;l<o.length;l++)e[4*l+r]=Math.min(255,Math.max(0,128+o[l]*11)),e[4*l+r+1]=Math.min(255,Math.max(0,128+a[l]*11))}let s=new Ii(e,256,256);return s.wrapS=s.wrapT=Gi,s.anisotropy=2,s.minFilter=pi,s.magFilter=Et,s.generateMipmaps=!0,s.needsUpdate=!0,s}var t_=`
 varying vec3 pos;
 uniform sampler2D reflection,windMap,coast,slip;
 uniform highp sampler2D mirrorDepth;
 uniform mat4 mirror;
 uniform vec4 coastMap,slipMap;
 uniform vec2 invRange;
 uniform float lakeTime;

 // Slopes are fixed to survey coordinates, so camera motion never drags
 // the wave texture across the water. Long waves outrun short wavelets.
 vec2 slopes(vec2 p,float shelter){
  mat2 wind=mat2(.60,.80,-.80,.60);
  vec2 u=p*wind;
  float t=lakeTime;
  float gust=noise((u-vec2(t*1.7,0.))/vec2(76.,118.));
  vec2 roll=texture2D(windMap,(u-vec2(4.91,.48)*t)/229.).rg-.5;
  vec2 chop=texture2D(windMap,(u-vec2(3.13,-.31)*t+roll*1.52)/104.).ba-.5;
  vec2 ripple=texture2D(windMap,(u-vec2(1.79,.34)*t+roll*1.44)/39.7).rg-.5;
  vec2 fine=texture2D(windMap,(u-vec2(1.02,-.24)*t+chop*.46)/13.75).ba-.5;
  vec2 crosswind=texture2D(windMap,(u.yx-vec2(-.63,.22)*t+ripple*.11)/5.1).gr-.5;
  vec2 slope=roll*.060+chop*.095+ripple*.103+fine*.093+crosswind*.048;
  return wind*slope*(.62+.72*gust)*shelter;
 }

 vec3 reflected(vec3 V,vec3 R,float dist){
  vec4 q=mirror*vec4(pos,1.);
  vec2 uv=q.xy/q.w*.5+.5;
  // Recover the fraction of the ray beyond the lake from the mirror's
  // depth buffer. Reflections stay pinned to piers and hulls at contact.
  float depth=texture2D(mirrorDepth,uv).r;
  float beyond=sat(1.-q.w*mix(invRange.x,invRange.y,depth));
  // Near-horizontal rays are occluded by intervening wavelets. Preserve
  // the vertical structure of reflections across the wide lake, especially
  // the narrow rhythm of the viaduct piers.
  vec3 delta=(R-vec3(-V.x,V.y,-V.z))*.62;
  vec2 side=vec2(V.z,-V.x);
  delta.xz-=side*dot(delta.xz,side)*.68;
  delta.y=max(delta.y,-.68*V.y);
  vec4 bent=q+mirror*vec4(delta*(dist*beyond),0.);
  vec2 sampleUV=clamp(bent.xy/bent.w*.5+.5,.002,.998);
  vec2 spread=vec2(.00041,.0031)*beyond;
  vec3 ref=texture2D(reflection,sampleUV).rgb*.54;
  ref+=(texture2D(reflection,sampleUV+spread).rgb+texture2D(reflection,sampleUV-spread).rgb)*.23;
  ref*=1.+(.29+.72*night)*smoothstep(.08,.42,ref.r-ref.b);
  return ref;
 }

 void main(){
  vec3 V=normalize(cameraPosition-pos);
  float dist=length(cameraPosition-pos);
  vec2 p=pos.xz;
  vec2 uv=(p-coastMap.xy)*coastMap.z,uv2=(p-slipMap.xy)*slipMap.z;
  vec2 terrain=texture2D(coast,uv).rg*vec2(coastMap.w,20.);
  vec2 landing=texture2D(slip,uv2).rg*vec2(slipMap.w,20.);
  float quay=1.-smoothstep(.39,.5,max(abs(uv2.x-.5),abs(uv2.y-.5)));
  vec2 bed=mix(terrain,landing,quay);
  float edge=bed.x,depth=bed.y;
  float shelter=.5+.5*smoothstep(.2,mix(14.,5.8,quay),edge);
  vec2 slope=slopes(p,shelter);
  vec3 N=normalize(vec3(slope.x,1.,slope.y));
  vec3 R=reflect(-V,N);
  vec3 ref=reflected(V,R,dist);
  float direct=motion>.5?sunVisibility(pos):shadow(pos,N);
  float cosV=sat(dot(V,N));
  float fres=.199+.735*pow(1.-cosV,2.88);
  float current=noise(p*.18+slope*1.7);
  float transmittance=exp(-depth*(.17+.091*(1.-cosV)));
  vec3 deep=mix(vec3(.042,.146,.196),vec3(.032,.076,.124),night);
  vec3 shallow=mix(vec3(.193,.338,.307),vec3(.047,.123,.157),night);
  vec3 body=mix(deep,shallow*(.70+.48*current),transmittance);
  body*=.67+.39*direct+.65*slope.y;
  vec3 color=mix(body,ref*vec3(.91,.986,1.01),fres);

  // Broken, shallow run-up where the water meets scree. Calm water in
  // the covered slip stays dark, with only a trace of a moving contact.
  float grains=noise(p*2.83+slope*3.);
  float lap=.44+.29*sin(edge*3.3+lakeTime*1.86+current*8.)+.23*grains;
  float wash=(1.-smoothstep(.07,1.95,edge))*smoothstep(.29,.85,lap);
  color*=.78+.22*smoothstep(.0,1.73,edge);
  color+=vec3(.20,.234,.225)*wash*(1.-.7*quay)*(.42+.58*direct)*(1.-night*.72);

  // The mirror supplies broad sky colour. Add the small, high-radiance
  // source on the facets that actually face the sun or the moon.
  vec3 source=normalize(mix(sun,normalize(vec3(-.918,.145,-.515)),night));
  float shine=sat(dot(R,source));
  vec3 light=mix(vec3(1.,.755,.431),vec3(.48,.69,1.),night);
  float sourceVisibility=mix(direct,smoothstep(.17,.32,ref.b),night);
  color+=light*(pow(shine,425.)*.31+pow(shine,2950.)*.85)*sourceVisibility;
  // Opaque pass. Alpha=0 marks visible water for the idle coverage mask.
  gl_FragColor=vec4(mix(color,mist(color,pos),.59),0.);
 }`;function Sp(n,e,t,i,s){let r=new gn,o=()=>new bt(2,2,{minFilter:Et,depthTexture:new Yn(2,2)}),a=o(),l=o(),c={...t.uniforms,...bp(n,i),lakeTime:{value:0},windMap:{value:e_()},reflection:{value:a.texture},mirrorDepth:{value:a.depthTexture},mirror:{value:new Pt},invRange:{value:new Ne}},h=new Gt(new zn(23e3,23e3),new pt({uniforms:c,vertexShader:`varying vec3 pos;void main(){
   pos=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }`,fragmentShader:s+t_}));h.rotation.x=-Math.PI/2,h.position.set(763,i,540),h.renderOrder=2,n.add(h);let u=new k,f=new k,p=new qn,x=new Pt,v=new k,m=new k,d=2,_=0,g=-1,y=0,S=null,w=-1;function b(M){c.lakeTime.value=M}function C(M,T){if(M.getWorldDirection(u).y>Math.sin(M.fov*Math.PI/360)+.03||M.position.y<i){h.visible=!1;return}h.visible=!0;let F=T?l:a,I=M.aspect,D=Math.min(T?690:1720,Math.max(innerWidth,innerHeight)*1.12),U=Math.max(2,Math.round(Math.min(1,I)*D)),O=Math.max(2,Math.round(Math.min(1,1/I)*D)),V=c.dusk.value+c.night.value;if(S===F&&U===F.width&&O===F.height&&g===V&&v.equals(c.sun.value)&&w===M.layers.mask&&m.equals(c.passage.value)){if(!T&&x.equals(M.projectionMatrix)&&p.angleTo(M.quaternion)<1e-6&&f.distanceToSquared(M.position)<1e-10)return;if(T&&d<2&&I===y&&Math.abs(_-M.fov)<2.6&&p.angleTo(M.quaternion)<.066&&f.distanceTo(M.position)<(M.position.y-i+210)*.094){d++;return}}F.setSize(U,O),c.reflection.value=F.texture,c.mirrorDepth.value=F.depthTexture,f.copy(M.position),p.copy(M.quaternion),x.copy(M.projectionMatrix),v.copy(c.sun.value),m.copy(c.passage.value),d=T?0:2,_=M.fov,g=V,y=I,S=F,w=M.layers.mask,r.copy(M),r.zoom*=T?.85:.93,r.updateProjectionMatrix(),r.position.y=2*i-M.position.y,M.getWorldDirection(u),u.y*=-1,r.up.set(0,1,0).applyQuaternion(M.quaternion),r.up.y*=-1,r.lookAt(u.add(r.position)),r.updateMatrixWorld(),c.mirror.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c.invRange.value.set(1/r.near,1/r.far),h.visible=!1,t.uniforms.under.value=i,e.setRenderTarget(F),e.render(n,r),e.setRenderTarget(null),t.uniforms.under.value=-9999,h.visible=!0}return{prepare:C,surface:h,setTime:b}}var wp=`
 // Jitter shared boundaries, not individual block sizes. Only the two edges
 // beside the sample need evaluating. Return their positions and the stone ID.
 vec3 stoneInterval(float p,float seed,float spread,float count){
  float a=floor(p+.5);
  float ja=count>0.?mod(a,count):a;
  float lo=a+spread*(hash(vec2(seed,ja))-.5);
  float b=a+(p<lo?-1.:1.);
  float jb=count>0.?mod(b,count):b;
  float hi=b+spread*(hash(vec2(seed,jb))-.5);
  return p<lo?vec3(hi,lo,jb):vec3(lo,hi,ja);
 }
 // Integrated joint width, including subpixel mortar at shallow angles.
 float mortarLine(float d,float halfWidth,float pixel){
  return sat((halfWidth-d)/pixel+.5)-sat((-halfWidth-d)/pixel+.5);
 }
 // Rain traces are continuous over corners, buttresses and round towers.
 float runoff(vec3 p){
  vec2 q=vec2(dot(p.xz,vec2(.51,.36)),p.y*.071);
  vec2 r=vec2(dot(p.xz,vec2(-.72,1.13)),p.y*.124);
  vec2 visibility=1.-smoothstep(vec2(.47),vec2(1.31),fwidth(vec2(q.x,r.x)));
  return .5+dot(vec2(.56,.44)*visibility,vec2(noise(q),noise(r))-.5);
 }
`,Tp=`
  bool wall=id==0, wedge=attrib.w<0.;
  float circumference=max(0.,attrib.w);
  vec2 uv=tex;
  if(abs(N.y)<.16){
   // A common bed height across separately modelled wings and buttresses.
   uv.y=pos.y;
   if(circumference==0.)uv.x=dot(pos.xz,vec2(N.z,-N.x)+N.xz*.43);
  }
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec2 footprint=max(vec2(.0001),abs(dx)+abs(dy));
  float detail=1.-smoothstep(.22,1.08,max(footprint.x,footprint.y));
  float rain=runoff(pos);
  vec2 rel,edge,key,jointUV=uv;
  if(wedge){
   float arc=-attrib.w;
   // One unit of arc from one radial joint to the next.
   rel=vec2(fract(arc)-.5,0.);
   edge=vec2(.5-abs(rel.x),1.);
   jointUV=vec2(arc,0.);
   footprint.x=max(.0001,fwidth(arc));
   key=vec2(floor(arc),12.58);
  }else{
   // About 31 cm per bed and 63 cm per stretcher. The deeper cut stones of
   // the mouldings are laid in larger courses with much tighter pointing.
   float pitch=wall?.881:1.49;
   float v=uv.y/pitch+.317;
   vec3 bed=stoneInterval(v,11.035,wall?.29:.12,0.);
   float run=wall?1.51+.53*hash(vec2(bed.z,41.)):2.86;
   float count=circumference>0.?max(1.,floor(circumference/run+.5)):0.;
   if(count>0.)run=circumference/count;
   float u=uv.x/run+hash(vec2(bed.z,8.7))*1.7;
   vec3 span=stoneInterval(u,bed.z+.27,wall?.56:.21,count);
   vec2 middle=vec2(span.x+span.y,bed.x+bed.y)*.5;
   vec2 size=vec2(run,pitch);
   rel=(vec2(u,v)-middle)*size;
   edge=.5*vec2(span.y-span.x,bed.y-bed.x)*size-abs(rel);
   key=vec2(span.z+count*.73,bed.z);
  }
  vec2 seed=vec2(hash(key+1.72),hash(key.yx+3.81));
  // Offset each face within the stone scans. Supply undisturbed derivatives
  // to keep the mip level stable even on the boundary between two blocks.
  vec2 blockPoint=wedge?uv:rel;
  vec2 flip=step(vec2(.5),fract(seed*4.83))*2.-1.;
  vec2 scale=flip*(.161+.105*seed.yx);
  vec2 chip=blockPoint*scale+seed;
  vec3 chipColor=textureGrad(rock,chip,dx*scale,dy*scale).rgb;
  vec3 chipNormal=textureGrad(rockN,chip,dx*scale,dy*scale).rgb*2.-1.;
  chipNormal.xy*=flip;
  vec2 grain=blockPoint*.037+seed.yx;
  vec3 fleck=textureGrad(stone,grain,dx*.037,dy*.037).rgb;
  vec3 grainNormal=textureGrad(stoneN,grain,dx*.037,dy*.037).rgb*2.-1.;
  float grit=lum(chipColor)-.426, stain=lum(fleck)-.342;
  float tool=wall?1.:id==1?.61:.46;
  float wear=tool*(.7+1.17*seed.y);
  vec2 d=edge+(.02*chipNormal.xy+.181*grit+.274*stain)*wear;
  float radius=.072*wear;
  vec2 corner=max(radius-d,0.);
  float dist=max(0.,max(radius,min(d.x,d.y))-length(corner));
  float across=step(d.x,d.y);
  float pixel=mix(footprint.y,footprint.x,across);
  float joint=mortarLine(dist,(wall?.021:.012)*(.76+.43*seed.x),pixel);
  float shoulder=mortarLine(dist,(wall?.054:.034)*(.75+.47*seed.y),pixel);
  vec2 outward=sign(rel)*(length(corner)>.001?corner/max(.001,length(corner)):vec2(across,1.-across));
  float bevel=(1.-smoothstep(.01,.139*tool,dist))*(1.-joint*.85)*(1.-smoothstep(.026,.162,pixel));
  vec3 surface=(chipNormal*.49+grainNormal*.61)*tool*detail;
  N=mapped(N,surface,uv,1.);
  N=mapped(N,vec3(outward*bevel,0.),jointUV,.48);
  // Buff sandstone, with cooler grey beds and more iron in occasional stones.
  vec3 stoneBase=wall?vec3(.567,.533,.465):id==1?vec3(.651,.604,.523):vec3(.681,.643,.567);
  vec3 mineral=(seed.y-.5)*vec3(.047,.012,-.031);
  color=stoneBase+mineral*detail*tool;
  color*=1.+tool*detail*(.73*grit+.98*stain+(seed.x-.5)*.172);
  color*=1.-(.145*joint+.084*shoulder)*detail*(wall||wedge?1.:.53);
  // Deposits and darker water courses are strongest on the retaining walls.
  float footing=1.-smoothstep(-23.,35.,pos.y);
  vec2 trace=vec2(dot(pos.xz,vec2(.046,-.021)),pos.y*.0065);
  float deposits=lum(texture2D(stone,trace).rgb)-.342;
  float seep=smoothstep(.448,.79,patina*.46+rain*.54+.061*shoulder*detail-.66*deposits);
  color*=.738+.49*patina+.089*rain+.79*deposits;
  color*=mix(vec3(1.),vec3(.51,.581,.524),seep*(.25+.61*footing));
  color*=mix(.79,1.,smoothstep(-113.,25.,pos.y));
  // Moss first takes hold in the shallow joints. The waterline darkens the
  // stone unevenly and a narrow band of mineral deposits dries above it.
  float waterHeight=pos.y+159.32+(rain-.5)*3.2+tool*detail*(grit+stain)*4.;
  float moss=smoothstep(.62,.88,.53*rain+.47*patina-deposits+detail*(.14*shoulder-.62*stain));
  color*=mix(vec3(1.),vec3(.447,.635,.426),moss*(.08+.74*footing));
  float wet=1.-smoothstep(.47,6.18,waterHeight);
  color+=vec3(.049,.044,.038)*(1.-smoothstep(.02,1.6,abs(waterHeight-4.17)));
  color*=mix(vec3(1.),vec3(.42,.521,.526),wet);
  spec=.026+.088*wet;
  if(attrib.w< -1000.){
   // Exposed coping stones take a coarser chisel finish than the tracery.
   // Lichen collects in pockets, leaving the worn crown lighter.
   float lichen=smoothstep(.42,.73,grit*.91+.64*stain+rain*.42+patina*.53);
   color*=mix(vec3(.92,.895,.879),vec3(.427,.488,.328),lichen*.82);
   color*=1.+detail*(1.24*stain+1.19*grit);
   N=mapped(N,chipNormal*.43+grainNormal*.53,uv,.68*detail);
   spec=.059-.037*lichen;
  }
 }else if(id==2){
  // Use the intact field of the slate scan, excluding its top lead flashing.
  // Three courses per strip, with cuts made along the photographed lap lines.
  const float gauge=.491;
  const float rowHeight=35.3/1024.;
  float row=tex.y/gauge;
  float strip=floor(row/3.);
  float within=row-3.*strip;
  vec2 offset=vec2(hash(vec2(17.9,strip)),hash(vec2(8.7,strip)));
  vec2 coord=vec2(tex.x/14.2,row*rowHeight);
  vec2 st=vec2(coord.x+offset.x,(within+1.+floor(offset.y*21.))*rowHeight+.001);
  vec2 dx=dFdx(coord),dy=dFdy(coord);
  bool cone=attrib.w>0.;
  vec3 tangent=normalize(vec3(N.z,0.,-N.x)+vec3(.0001,0.,0.));
  vec3 uphill=cross(N,tangent);
  if(cone){
   // Reduce the number of slates as the cone narrows. Use the circumference
   // halfway through this strip so the joints stay upright across the slope.
   float circuit=attrib.w+6.283185*norm.y*gauge*(within-1.5);
   float repeats=max(1.,floor(circuit/14.2+.5));
   st.x=(atan(norm.x,norm.z)*.15915494+.5)*repeats+offset.x;
   dx.x=dot(dFdx(pos),tangent)*repeats/max(.1,circuit);
   dy.x=dot(dFdy(pos),tangent)*repeats/max(.1,circuit);
  }
  vec3 tile=textureGrad(slate,st,dx,dy).rgb;
  vec2 dn=textureGrad(slateN,st,dx,dy).xy*2.-vec2(.875,.894);
  // Fine cleavage and mineral bloom on top of each photographed slate.
  vec2 flake=vec2(6.,4.5);
  vec3 fleck=textureGrad(rock,st*flake,dx*flake,dy*flake).rgb;
  dn+=.196*(textureGrad(rockN,st*flake,dx*flake,dy*flake).xy*2.-1.);
  float rain=runoff(pos);
  float detail=1.-smoothstep(.77,2.54,fwidth(row));
  tile=mix(vec3(.434,.426,.401),tile,detail);
  dn*=detail;
  float tone=lum(tile);
  float mineral=lum(fleck)-.426;
  float lichen=smoothstep(.544,.765,tone+.73*mineral+.07*(rain-.5));
  color=tile*vec3(.644,.796,.971);
  color=mix(color,vec3(.477,.503,.363),lichen*.48);
  float eave=1.-smoothstep(.19,2.31,abs(tex.y)+.42*rain);
  color*=.665+.394*patina+.218*rain+.671*mineral-.114*eave;
  N=cone?normalize(N+.88*(dn.x*tangent+dn.y*uphill)):mapped(N,vec3(dn,1.),coord,.88);
  spec=.102+.061*sat((tone-.35)*6.)-.105*lichen;
 }else if(id==3){
  float rain=runoff(pos);
  vec2 sheet=tex/vec2(1.91,3.65);
  if(attrib.w>0.)sheet.x=tex.x*max(1.,floor(attrib.w/1.91+.5))/attrib.w;
  vec2 dist=fract(sheet+.5)-.5;
  vec2 px=max(vec2(.0001),fwidth(sheet));
  float standing=mortarLine(abs(dist.x),.024,px.x);
  float lap=mortarLine(abs(dist.y),.008,px.y);
  float seam=max(standing,lap);
  // Flaked oxide on the sheltered faces. The raised folds wear back to a
  // warmer metal, with a rounded crest and a shadow on each side.
  vec2 uv=tex*vec2(.742,.228);
  if(attrib.w>0.)uv.x=tex.x*max(1.,floor(.742*attrib.w+.5))/attrib.w;
  vec3 alloy=texture2D(rock,uv).rgb;
  vec3 dent=texture2D(rockN,uv).rgb*2.-1.;
  float oxide=smoothstep(.27,.734,.38*patina+.48*rain+.31*(lum(alloy)-.28));
  color=mix(vec3(.113,.171,.168),vec3(.377,.561,.482),oxide);
  color=mix(color,vec3(.41,.263,.131),.32*seam);
  vec2 radius=abs(dist)/vec2(.024,.008);
  vec2 crest=smoothstep(vec2(0.),vec2(.48),radius)*(1.-smoothstep(vec2(.57),vec2(1.4),radius));
  vec2 lip=sign(dist)*vec2(standing,lap)*crest*(1.-smoothstep(vec2(.016,.005),vec2(.12,.05),px));
  float occl=max(mortarLine(abs(dist.x),.04,px.x),mortarLine(abs(dist.y),.018,px.y))-seam;
  color*=.8+.37*patina+.267*(lum(alloy)-.4)-.167*occl;
  N=mapped(N,dent*.173+vec3(lip*.67,0.),tex,1.);
  spec=.274-.174*oxide+.151*seam;
`;var Ap=`
vec3 rockWeights(vec3 n){
 vec3 w=n*n;
 w*=w;
 return w/dot(w,vec3(1.));
}
vec3 rockMap(sampler2D img,vec3 p,vec3 w){
 if(motion>.5){
  float mip=max(0.,log2(max(.0001,length(fwidth(p))*960.)));
  return textureLod(img,p.zy,mip).rgb*w.x+textureLod(img,p.xz,mip).rgb*w.y+textureLod(img,p.xy,mip).rgb*w.z;
 }
 return texture2D(img,p.zy).rgb*w.x+
        texture2D(img,p.xz).rgb*w.y+
        texture2D(img,p.xy).rgb*w.z;
}
vec3 rockSlopes(sampler2D img,vec3 p,vec3 w){
 if(motion>.5){
  float mip=max(0.,log2(max(.0001,length(fwidth(p))*906.)));
  vec2 x=(textureLod(img,p.zy,mip).rg*2.-1.)*w.x;
  vec2 y=(textureLod(img,p.xz,mip).rg*2.-1.)*w.y;
  vec2 z=(textureLod(img,p.xy,mip).rg*2.-1.)*w.z;
  return vec3(y.x+z.x,x.y+z.y,x.x+y.y);
 }
 vec2 a=(texture2D(img,p.zy).xy*2.-1.)*w.x;
 vec2 b=(texture2D(img,p.xz).xy*2.-1.)*w.y;
 vec2 c=(texture2D(img,p.xy).xy*2.-1.)*w.z;
 return vec3(b.x+c.x,a.y+c.y,a.x+b.y);
}
// Dip the grain by just under 13 degrees along the long axis of the outcrops.
const mat3 bedding=mat3(.7936,.1811,.581,-.2226,.9749,0.,-.5665,-.1294,.8139);
`,Ep=`
  vec3 w=rockWeights(N);
  if(id==13){
   // Broken turf above the tree line, blue schist and remnant snow in corries.
   vec3 fell=rockMap(crag,pos*.0029,w);
   float worn=smoothstep(.48,.96,N.y+(.45-patina)*.24);
   float shade=noise(pos.xz*.00119);
   vec3 stone=vec3(.208,.256,.292)*(.60+1.19*lum(fell));
   vec3 heath=mix(vec3(.172,.237,.265),vec3(.254,.314,.316),shade)*(.51+1.57*lum(fell));
   color=mix(stone,heath,worn);
   color*=.733+.48*shade;
   float snow=pos.y+patina*131.+fell.g*104.+N.y*62.;
   color=mix(color,vec3(.59,.657,.72),smoothstep(831.,968.,snow)*smoothstep(.47,.93,N.y));
   spec=.002;
  }else{
   vec3 p=bedding*pos;
   vec3 grain=rockWeights(bedding*N);
   vec3 detail=rockMap(rock,p/38.,grain);
   vec3 outcrop=rockMap(crag,pos/111.,w);
   vec3 slope=rockSlopes(rockN,p/38.,grain)*bedding;
   vec3 bed=rockSlopes(cragN,pos/111.,w);
   float grainL=lum(detail),massL=lum(outcrop);
   // Sub-centimetre mineral flecks resolve as the camera approaches.
   vec3 small=pos*.129;
   float lod=log2(max(.0001,length(fwidth(small))*690.));
   float close=1.-smoothstep(1.66,4.22,lod);
   if(motion<.5&&close>0.){
    float fine=lum(textureLod(rock,small.zy,lod).rgb*w.x+
                   textureLod(rock,small.xz,lod).rgb*w.y+
                   textureLod(rock,small.xy,lod).rgb*w.z);
    grainL+=close*.52*(fine-.459);
   }
   float weather=noise(warp*.0136);
   float growth=smoothstep(.067,.169,outcrop.g-outcrop.b);
   float waterline=pos.y+${(-nt).toFixed(4)}-3.*(patina-.5)-1.8*(massL-.34);
   float wet=1.-smoothstep(.7,4.3,waterline);
   float dry=smoothstep(1.,27.,waterline+6.*(weather-.5));

   // The same folded seams run across the bedrock and its detached blocks.
   // Dampen narrow fissures when a pixel covers a large area of the cliff.
   float bend=noise(p.xz*.019)*1.36;
   float layer=p.y*.098+bend+patina*.43+massL*.32;
   float joint=noise(vec2(layer,p.z*.023))+.32*noise(vec2(layer*2.1,p.x*.026));
   float px=fwidth(layer);
   float seam=1.-smoothstep(.013,.049+min(.12,px*.25),abs(joint-.65));
   seam*=(1.-smoothstep(.09,.38,px))*smoothstep(.075,.66,weather+grainL-.23);
   // A second, oblique fracture family cuts across the tilted beds.
   float fold=(p.x-.38*p.y)*.038+patina*.26+massL*.18;
   float split=noise(vec2(fold,(p.z+.29*p.y)*.027));
   float trace=abs(split-.51);
   float crack=(1.-smoothstep(.007,.023+min(.05,.22*fwidth(split)),trace))*
               smoothstep(.29,.82,joint)*(1.-smoothstep(.045,.18,px));
   seam=max(seam*.93,crack);
   float hue=smoothstep(.23,.82,weather+massL*.65-.21);
   vec3 mineral=mix(vec3(.691,.783,.905),vec3(.843,.827,.813),hue);
   float density=(grainL*.821+massL*.492-.149)*(.779+.33*patina+.107*joint);
   vec3 stone=mineral*density*(1.-.42*seam);
   stone*=mix(vec3(.73,.785,.796),vec3(1.),dry)*(1.-.36*wet);

   // Moss spills down wetter shelves and breaks up on exposed, steep stone.
   float ledge=N.y+min(.08,attrib.w)*.53+.48*(patina-.5)+.32*(growth-.5);
   float moss=smoothstep(.473,.886,ledge+bed.y*.36+slope.y*.354)*dry;
   vec3 field=rockMap(turf,pos/45.,w);
   vec3 heather=mix(vec3(.596,.852,.944),vec3(.992,.935,.792),smoothstep(.25,.79,weather+patina*.19-.11));
   vec3 grass=mix(outcrop*vec3(.773,.919,.81),field,.63)*heather;
   grass*=.633+.47*patina+.23*massL;
   float bloom=smoothstep(.64,.86,.47*weather+.37*patina+.31*growth-.12*grainL);
   grass=mix(grass,vec3(.382,.251,.286)*(.51+massL*1.16),bloom*.56);
   float lichen=smoothstep(.62,.91,patina*.50+growth*.47+slope.y*.36)*dry;
   stone=mix(stone,vec3(.344,.381,.231)*(.42+grainL*1.26),lichen*.46);
   color=mix(stone,grass,moss);
   float track=smoothstep(.83,1.87,-attrib.w+patina*.24);
   color=mix(color,vec3(.496,.418,.318)*(.36+grainL*.96+massL*.58),track);
   vec3 relief=slope*mix(.94,.40,moss)+bed*mix(.81,.48,moss);
   relief+=seam*.31*sign(joint-.65)*vec3(.181,.975,-.129);
   N=normalize(N+(relief-N*dot(N,relief))*(1.-.34*wet));
   spec=mix(.019,.006,moss)+wet*(.108+.121*massL);
  }
`,Cp=`
 vec3 weights=rockWeights(N);
 if(id==13){
  float fell=lum(texture2D(crag,pos.xz*.0029).rgb);
  float shade=noise(pos.xz*.00119);
  vec3 heath=mix(vec3(.172,.237,.265),vec3(.254,.314,.316),shade);
  color=heath*(.51+1.57*fell)*(.733+.48*shade);
  float snow=pos.y+patina*131.+fell*104.+N.y*62.;
  color=mix(color,vec3(.59,.657,.72),smoothstep(831.,968.,snow)*smoothstep(.47,.93,N.y));
  spec=.002;
 }else{
  vec3 p=bedding*pos;
  vec3 axis=rockWeights(bedding*N);
  vec3 detail=rockMap(rock,p/38.,axis);
  vec3 outcrop=rockMap(crag,pos/111.,weights);
  vec3 slope=rockSlopes(rockN,p/38.,axis)*bedding;
  float grain=lum(detail),mass=lum(outcrop);
  float weather=noise(warp*.0136);
  float wetline=pos.y+${(-nt).toFixed(4)}-3.*(patina-.5)-1.8*(mass-.34);
  float wet=1.-smoothstep(.7,4.3,wetline);
  float dry=smoothstep(1.,27.,wetline+6.*(weather-.5));
  vec3 mineral=mix(vec3(.691,.783,.905),vec3(.843,.827,.813),smoothstep(.23,.82,weather+mass*.65-.21));
  vec3 stone=mineral*(grain*.821+mass*.492-.149)*(.836+.33*patina);
  stone*=mix(vec3(.73,.785,.796),vec3(1.),dry)*(1.-.36*wet);
  float growth=smoothstep(.067,.169,outcrop.g-outcrop.b);
  float ledge=N.y+min(.08,attrib.w)*.53+.48*(patina-.5)+.32*(growth-.5);
  float moss=smoothstep(.474,.895,ledge+slope.y*.354)*dry;
  vec3 field=texture2D(turf,pos.xz/45.).rgb;
  vec3 heather=mix(vec3(.596,.852,.944),vec3(.992,.935,.792),smoothstep(.25,.79,weather+patina*.19-.11));
  vec3 grass=mix(outcrop*vec3(.773,.919,.81),field,.63)*heather*(.633+.47*patina+.23*mass);
  color=mix(stone,grass,moss);
  color=mix(color,vec3(.496,.418,.318)*(.36+grain*.96+mass*.58),smoothstep(.83,1.87,-attrib.w+patina*.24));
  N=normalize(N+(slope-N*dot(N,slope))*mix(1.03,.43,moss));
  spec=mix(.019,.006,moss)+wet*.147;
 }
`;var Mo=`
uniform float dusk,night,under,motion;
uniform bool liveFire;
uniform vec2 section;
uniform vec3 passage;
uniform vec3 sun;
#ifdef LUNAR
uniform sampler2D lunar;
#endif
uniform sampler2D cloudy,evening;
${_p}
float sat(float f){return clamp(f,0.,1.);}
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 uv){
 vec2 a=floor(uv),b=fract(uv);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
}
vec3 sky(vec3 dir){
 vec2 uv=vec2(atan(dir.x,dir.z)*.159155+.098,asin(clamp(dir.y,-1.,1.))*.269+.551);
 // Derivatives of longitude must wrap at the equirectangular seam.
 vec2 du=dFdx(uv),dv=dFdy(uv);
 du.x-=round(du.x);dv.x-=round(dv.x);
 vec3 c=textureGrad(cloudy,uv,du*.616,dv*.616).rgb;
 vec3 b=textureGrad(evening,uv+vec2(.019,.0),du,dv).rgb;
 c=mix(c*vec3(.92,1.,1.05),b*vec3(1.21,1.06,.935),dusk);
 float band=exp(-abs(dir.y-.067)*6.8);
 c=mix(vec3(.83,.814,.789),c,smoothstep(-.122,.236,dir.y));
 c*=mix(vec3(.94,.997,1.06),vec3(1.094,1.,.896),dusk*band);
 c+=vec3(.075,.027,.008)*dusk*band;
 float glow=sat(dot(dir,normalize(vec3(sun.x,sun.y*.49,sun.z))));
 c+=vec3(.43,.27,.12)*pow(glow,12.)*(.35+dusk*.65);
 c=mix(c,vec3(.078,.14,.23)+vec3(.155,.205,.27)*c,night);
 vec2 coords=uv*vec2(1590.,2080.);
 float pixel=clamp(length(fwidth(coords)),.025,1.);
 float starFade=smoothstep(.994,1.,hash(floor(coords)));
 float rStar=length(fract(coords)-.5);
 float stars=starFade*(1.-smoothstep(.015,.079+pixel*.52,rStar))*smoothstep(.012,.39,dir.y);
 c+=night*stars*min(1.,.24/pixel);
 float sunArc=length(dir-sun);
 c+=vec3(.61,.431,.174)*(.75*exp(-sunArc*49.)+.38*exp(-sunArc*12.))*(1.-night);
 #ifdef LUNAR
 if(night>.1){
  vec3 centre=normalize(vec3(-.918,.145,-.515));
  vec3 right=normalize(cross(centre,vec3(0.,1.,0.)));
  vec3 up=cross(right,centre);
  float r=.0198;
  vec2 q=vec2(dot(dir,right),dot(dir,up))/r;
  float l=length(dir-centre)/r;
  float edge=max(.009,fwidth(l));
  float glow=exp(-l*.21)*.146+.22*exp(-l*1.12)+.052*exp(-.037*l);
  c+=vec3(.781,.884,1.)*glow;
  if(l<1.+edge){
   vec3 n=normalize(vec3(q,sqrt(max(.0,1.-dot(q,q)))));
   vec2 uvL=vec2(.5+atan(n.x,n.z)*.159155,.5+asin(n.y)*.31831);
   vec3 albedo=texture2D(lunar,uvL).rgb;
   float face=sat(dot(n,normalize(vec3(-.17,.21,1.))));
   vec3 disc=pow(albedo,vec3(1.34))*vec3(1.17,1.208,1.237)*(.66+.42*sqrt(face))+.19;
   c=mix(c,disc,1.-smoothstep(1.-edge,1.+edge,l));
  }
 }
 #endif
 return c;
}
vec3 mist(vec3 color,vec3 p){
 vec3 eye=p-cameraPosition;
 float d=length(eye);
 float fog=1.-exp(-max(0.,d-255.)*(.000069+.000022*dusk)*exp(-clamp(p.y,-240.,400.)*.0012));
 fog=mix(fog,.91,smoothstep(1530.,6760.,d)*.92);
 vec3 haze=mix(vec3(.705,.772,.827),vec3(.695,.674,.684),dusk);
 haze+=pow(sat(dot(eye/d,sun)),5.)*vec3(.36,.216,.122);
 haze=mix(haze,vec3(.111,.18,.283),night);
 return mix(color,haze,fog);
}
`;function Rp(n,e){return new pt({side:ln,alphaToCoverage:!0,uniforms:{...n.uniforms,needles:{value:e}},vertexShader:`
   attribute vec4 surface;
   varying vec2 tex,tint;
   varying vec3 pos,norm;
   void main(){
    pos=(instanceMatrix*vec4(position,1.)).xyz;
    norm=normalize(mat3(instanceMatrix)*normal);
    tex=uv;
    tint=vec2(surface.y*instanceColor.g,surface.w+instanceColor.r);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }
  `,fragmentShader:Mo+`
   uniform sampler2D needles;
   varying vec2 tex,tint;
   varying vec3 pos,norm;
   void main(){
    vec4 pine=texture2D(needles,tex);
    bool wood=tex.x<0.;
    float mip=smoothstep(.018,.12,max(fwidth(tex.x),fwidth(tex.y)));
    if(pos.y<under||(!wood&&pine.a<mix(.308,.171,mip)))discard;
    vec3 V=normalize(cameraPosition-pos);
    vec3 N=normalize(norm);
    vec3 direct=mix(vec3(1.01,1.,.858),vec3(1.312,.865,.47),dusk);
    direct=mix(direct,vec3(.209,.269,.365),night);
    vec3 ambient=mix(vec3(.495,.596,.709),vec3(.366,.454,.587),dusk);
    ambient=mix(ambient,vec3(.129,.208,.284),night);
    float visibility=sunVisibility(pos+vec3(0.,.32,0.));
    float through=pow(sat(dot(-V,sun)),4.)*(1.-night);
    float lit=sat(.37+.59*dot(N,sun))*(.19+.81*visibility);
    vec3 light=ambient*(.811+.31*N.y)+direct*(lit+.43*through*visibility);
    float pigment=pine.r/max(.107,pine.a);
    float gain=tint.x*(wood?1.:.46+.946*pigment);
    vec3 albedo=mix(vec3(.121,.184,.143),vec3(.259,.287,.162),sat(tint.y));
    if(wood)albedo=vec3(.259,.176,.105)*(.84+.46*noise(pos.xz*4.+pos.y*.51));
    albedo*=gain*(.74+noise(pos.xz*.034)*.46);
    gl_FragColor=vec4(mist(albedo*light,pos),1.);
   }
  `})}var Sa=`
attribute vec4 surface;
varying vec4 attrib;
varying vec3 pos,norm;
varying vec2 tex;
void main(){
 attrib=surface;
 pos=position;
 norm=normal;
 tex=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,wa=Mo+`
uniform sampler2D torches,stone,stoneN,slate,slateN,timber,timberN,floorTex,floorTexN,rock,rockN,crag,cragN,turf;
#ifdef STAIRCASE
uniform sampler2D galleryArt;
#elif defined(WINDOW_FIELD)
uniform highp sampler3D windowGrid;
uniform vec3 gridSize,gridOrigin,probeOrigin,probeSize;
#endif
varying vec3 pos,norm;
varying vec4 attrib;
varying vec2 tex;
vec3 mapped(vec3 N,vec3 detail,vec2 tx, float strength){
 vec3 d1=dFdx(pos),d2=dFdy(pos);
 vec2 a=dFdx(tx),b=dFdy(tx);
 vec3 t1=cross(d2,N),t2=cross(N,d1);
 vec3 T=t1*a.x+t2*b.x,B=t1*a.y+t2*b.y;
 float inv=inversesqrt(max(1.e-13,max(dot(T,T),dot(B,B))));
 return normalize(N+strength*inv*(T*detail.x+B*detail.y));
}
float lum(vec3 c){return dot(c,vec3(.26,.62,.12));}
#ifdef LAND
${Ap}
#else
${wp}
${gp}
#endif
void main(){
 if(pos.y<under)discard;
 // Reveal the room behind the swinging oak leaves. The fixed backing
 // ends at u=78.452, immediately behind the boards and brass hinges.
 if(passage.x>0.){
  vec2 d=pos.xz-vec2(831.,834.5);
  float u=dot(d,vec2(.809017,-.587785)),v=abs(dot(d,vec2(.587785,.809017)));
  float width=5.26*(1.-cos(1.51*passage.x));
  float arch=14.46+10.*sqrt(max(0.,1.-pow(.5+v/10.56,2.)));
  if(u>74.3 && u<78.465 && v<width && pos.y>3.45 && pos.y<arch)discard;
 }
 // A temporary circular section reveals the freestanding portrait stair
 // within the drum. Close it behind the eye once the camera is inside.
 if(passage.y>0. && pos.x>865.8 && pos.x<882. && length(pos.zy-vec2(733.,121.))<11.*passage.y)discard;
 if(passage.z>0.){
  float r=length(pos-cameraPosition);
  if(r<passage.z && r<passage.z*(.81+.19*hash(gl_FragCoord.xy)))discard;
 }
 float distanceToCut=2.;
 if(section.x>1.5){
  float offset=section.x<2.5?dot(pos.xz-vec2(831.,834.5),vec2(.587785,.809017)):pos.z-733.;
  distanceToCut=section.y-offset;
  if(distanceToCut<0.||pos.y< -10.01)discard;
 }
 vec3 V=normalize(cameraPosition-pos),N=normalize(norm);
 if(dot(N,V)<0.)N=-N;
 vec3 baseN=N;
 int id=int(attrib.x+.5);
 float gain=attrib.y,occ=attrib.z;
 vec3 color=vec3(.5),emission=vec3(0.);
 float spec=.035;
 vec2 warp=pos.xz+vec2(pos.y*.29,-pos.y*.87);
 float patina=noise(warp*.047)*.5+noise(warp*.14)*.22+noise(warp*.0085)*.28;
 #ifdef LAND
 {
#ifdef FLYING
${Cp}
#else
${Ep}
#endif
 }
 #else
 if(id==0||id==1||id==11){
${Tp}
 }else if(id==4){
  vec2 grain=tex/vec2(9.37,11.6);
  vec3 wood=texture2D(timber,grain).rgb;
  vec3 grainN=texture2D(timberN,grain).rgb*2.-1.;
  N=mapped(N,grainN,grain,.84);
  float exposed=smoothstep(.323,.73,lum(wood)+.125*patina);
  color=wood*mix(vec3(.701,.503,.367),vec3(.994,.852,.744),exposed);
  color*=.92+.19*noise(warp*.031);
  spec=.044+.046*exposed;
  if(attrib.w>.5){
   // Rubbed oak keeps the long fibres but has a much smoother finish.
   N=normalize(mix(baseN,N,.18));
   color=(wood*.52+.211)*vec3(.824,.526,.317)*(.94+.17*patina);
   spec=.202;
  }
  if(pos.y< -154.){
   float level=pos.y+159.316-.28*noise(warp*3.1)-.36*patina;
   float soaked=1.-smoothstep(.069,.78,level);
   float algae=smoothstep(.37,.85,patina+.21*(exposed-.5))*soaked;
   color=mix(color,color*vec3(.467,.551,.629),soaked);
   color=mix(color,vec3(.094,.117,.057),algae*.74);
   spec+=.22*soaked;
   emission+=vec3(.073,.104,.119)*soaked*(1.-.74*night)*(.46+.49*abs(dot(V,N)));
  }
 }else if(id==32){
  vec2 st=tex/vec2(.864,.432);
  float detail=1.-smoothstep(.15,1.12,max(fwidth(st.x),fwidth(st.y)));
  st.x+=mod(floor(st.y),2.)*.5;
  vec2 edge=(fract(st)-.5)*vec2(2.,1.);
  vec2 gap=abs(edge)-vec2(.873,.38);
  float curb=max(gap.x,gap.y)+.052*noise(tex*7.9);
  float tone=hash(floor(st));
  vec3 flag=texture2D(stone,tex*.14).rgb;
  float bevel=smoothstep(-.061,.105,curb);
  color=vec3(.48,.443,.405)*(.68+.63*lum(flag)+.23*patina);
  color*=mix(.882,(.81+.278*tone)*(1.-bevel*.309),detail);
  N=mapped(N,vec3(edge*bevel,1.),tex,.38*detail);
  spec=.084;
 }else if(id==33){
  vec2 st=tex*.38;
  vec3 chips=texture2D(rock,st).rgb;
  color=vec3(.451,.411,.375)*(.39+lum(chips)*.94+.3*patina);
  N=mapped(N,texture2D(rockN,st).rgb*2.-1.,st,1.08);
  spec=.039;
 }else if(id==5||id==16){
  vec2 road=tex/12.53;
  vec2 offset=mat2(.8,-.6,.6,.8)*road*.617;
  float exposed=noise(warp*.092)*.62+noise(warp*.026)*.38;
  vec3 tileN=texture2D(floorTexN,road).rgb*2.-1.;
  vec3 tile=texture2D(floorTex,road).rgb;
  float worn=lum(texture2D(rock,offset).rgb);
  float stoneTone=lum(tile)*2.48;
  float wet=smoothstep(.472,.72,exposed+.36*(worn-.35));
  color=mix(vec3(stoneTone),tile*2.51,.195)*(.79+.39*patina+.26*(worn-.35));
  N=mapped(N,tileN,road,.94-.32*wet);
  color*=mix(vec3(1.04,1.01,.989),vec3(.831,.866,.91),wet);
  spec=.052+.163*wet;
 }else if(id==6||id==7){
${xp}
 }else if(id==8){color=vec3(.052,.054,.061);spec=0.;
 }else if(id==9){
${vp}
 }else if(id==10){
  color=vec3(.29,.426,.418)*(.6+.55*patina);
  color+=.19*sky(reflect(-V,N));
  spec=.78;
 }else if(id==19){
  color=vec3(.55,.767,.795);emission=vec3(.31,.48,.53)*(.35+night*.53);
  color+=.21*sky(reflect(-V,N));spec=.49;
 }else if(id==34){
  if(liveFire&&distance(cameraPosition,pos)<263.)discard;
  float t=tex.x,heat=sat(.98-t*.73-tex.y*.25+.12*patina+.13*abs(dot(N,V)));
  emission=mix(vec3(1.,.169,.029),vec3(1.21,.776,.208),smoothstep(.1,.84,heat));
  emission+=vec3(.1,.129,.336)*smoothstep(.65,.89,heat);
  emission*=.61+.43*heat+.16*dusk;
  color=vec3(.16,.062,.012);spec=0.;
 }else if(id==20){
  color=vec3(.18,.064,.012);emission=vec3(1.22,.62,.125);gain=1.;
  if(attrib.w>.5){
   vec3 core=mix(vec3(.36,.368,.859),vec3(1.21,.969,.58),smoothstep(.032,.295,tex.x));
   emission=mix(core,vec3(1.09,.354,.045),smoothstep(.41,.98,tex.x));
  }
 }else if(id==21){
  vec2 u=tex*vec2(2.04,1.62);
  vec2 tile=vec2(u.x+u.y,u.x-u.y);
  vec2 f=abs(fract(tile)-.5);
  float visible=1.-smoothstep(.19,1.28,fwidth(tile.x));
  float lead=mix(.73,smoothstep(.013,.068,min(f.x,f.y)),visible);
  float a=hash(floor(tile));
  vec3 jewel=mix(vec3(.241,.451,.651),vec3(.919,.598,.217),smoothstep(.18,.96,a));
  if(a<.095)jewel=vec3(.64,.105,.072);
  float medallion=abs(length(vec2(sin(tex.x*1.257),sin(tex.y*.714)))-.62);
  jewel=mix(jewel,vec3(.884,.554,.158),1.-smoothstep(.041,.081,medallion));
  vec3 cloud=mix(vec3(.682,.812,.961),vec3(.941,.769,.56),dusk);
  float rate=noise(tex*.25);
  emission=mix(cloud,jewel,.29+.39*smoothstep(2.1,2.45,gain))*lead*(.64+rate*.54)*mix(1.,.34,night);
  color=vec3(.098,.125,.159);gain=1.;spec=.08;
 }else if(id==22){
  color=mix(vec3(.347,.091,.073),vec3(.13,.27,.21),step(.52,gain));
  gain=1.;spec=.03;
 }else if(id==23){
  color=vec3(.758,.728,.629)*(.96+.079*patina);spec=.33;
  emission=vec3(.105,.115,.141)*pow(1.-sat(dot(V,N)),3.);
 }else if(id==24){
  vec3 rf=reflect(-V,N);
  float misted=noise(tex*vec2(2.54,.22)+vec2(13.,.71));
  color=vec3(.123,.264,.234)*(.44+.51*misted);
  emission=sky(rf)*vec3(.7,.854,.867)*(.36+.2*gain+.19*patina);
  spec=.76;
 }else if(id==25){
  color=mix(vec3(.089,.208,.08),vec3(.361,.51,.131),.44*patina+.36*gain);
  emission=color*.086;spec=.16;
 }else if(id==26){
  color=vec3(.578,.299,.168)*(.68+patina*.47);
 }else if(id==27){
  color=mix(vec3(.958,.294,.138),vec3(.69,.54,.783),step(.91,gain));spec=.15;
 #ifdef STAIRCASE
 }else if(id==28){
  vec3 paint=texture2D(galleryArt,tex).rgb;
  vec2 edges=.5-abs(fract(tex*6.)-.5);
  float rebate=.7+.3*smoothstep(.003,.049,min(edges.x,edges.y));
  float tooth=noise(tex*1873.);
  color=pow(paint,vec3(.858))*vec3(.946,.914,.773)*rebate*(1.133+.119*tooth);
  spec=.019+.021*tooth;
 }else if(id==29){
  // Veins cut across the treads in the same direction as the stringers.
  vec2 slab=pos.xz+vec2(.42,-.63)*pos.y;
  float thread=dot(slab,vec2(.106,.182))+.459*noise(slab*.304)+.057*noise(slab*1.74);
  float aa=min(.4,fwidth(thread));
  float vein=(1.-smoothstep(.001,.024+aa,abs(fract(thread)-.5)))*.021/(.021+aa);
  vec2 u=tex*.144;
  float crystals=lum(texture2D(rock,u).rgb);
  N=mapped(N,texture2D(rockN,u).rgb*2.-1.,u,.125);
  color=vec3(.814,.773,.705)*(.855+.265*crystals+.133*patina)-vein*vec3(.225,.218,.181);
  spec=.173+.064*crystals;
 }else if(id==30){
  vec2 lime=tex*.056;
  N=mapped(N,texture2D(stoneN,lime).rgb*2.-1.,lime,.138);
  color=vec3(.496,.371,.267)*(.461+.48*patina+.73*lum(texture2D(stone,lime).rgb));
 }else if(id==31){
  float leaf=noise(warp*3.68);
  float wear=smoothstep(.586,.813,.61*leaf+.39*patina);
  color=mix(vec3(.964,.671,.219),vec3(.393,.248,.086),wear)*(.681+.41*patina+.216*leaf);
  spec=.491-.31*wear;
  emission=vec3(.24,.176,.061)*smoothstep(.29,.72,reflect(-V,N).y)*(1.-wear);
 #endif
 }else if(id==15){
  vec2 sod=pos.xz*.124;
  float turfNoise=lum(texture2D(turf,sod).rgb);
  color=mix(vec3(.173,.214,.086),vec3(.449,.491,.214),patina)*(.4+1.21*turfNoise);
  N=mapped(N,texture2D(rockN,sod).rgb*2.-1.,sod,.36);
  spec=.013;
 }else if(id==14){
  color=mix(vec3(.123,.197,.169),vec3(.285,.324,.181),attrib.w)*(.75+patina*.5);spec=.012;
 }
 #endif
 color*=gain;
 float nDot=sat(dot(N,sun));
 float lit=(nDot>0.||id==3||id==6||id==7||id==10)?shadow(pos,baseN):0.;
 float shine=pow(sat(dot(normalize(sun+V),N)),id==10?73.:32.)*spec;
 vec3 direct=mix(vec3(1.06,1.,.852),vec3(1.32,.807,.403),dusk);
 direct=mix(direct,vec3(.219,.292,.426),night);
 vec3 ambient=mix(vec3(.428,.52,.655),vec3(.301,.36,.51),dusk);
 ambient=mix(ambient,vec3(.102,.173,.281),night);
 float hemi=.79+.32*N.y;
 float facing=pow(1.-sat(dot(V,N)),4.);
 vec3 shade=ambient*hemi*occ+direct*nDot*lit;
 #ifdef WINDOW_FIELD
 // Diffuse skylight, independent of screen-space depth. Read into the air
 // on the outward side of the wall, fading to open sky at the grid edge.
 vec3 probe=(pos+baseN*7.4-probeOrigin)/probeSize;
 vec3 edge=abs(probe-.5);
 float confidence=1.-smoothstep(.44,.49,max(edge.x,max(edge.y,edge.z)));
 if(confidence>0.&&section.x<1.){
  vec2 blocked=texture(windowGrid,probe).ba*confidence;
  float skyLoss=sat(blocked.x*1.52-.16);
  float close=sat(blocked.y*1.86-.29);
  float access=1.105-.302*skyLoss-.142*close;
  vec3 earth=mix(vec3(.107,.099,.081),vec3(.101,.081,.064),dusk);
  vec3 bounce=earth*(.83-.54*baseN.y)*(1.-.85*night)*(.39+.67*skyLoss);
  shade=ambient*hemi*occ*access+bounce*(1.-.43*close)+direct*nDot*lit*(1.-.09*close);
 }
 #endif
 #ifdef WINDOW_FIELD
 if(dusk>.1&&id<=11&&id!=9){
  vec3 g=(pos-gridOrigin)/gridSize;
  if(all(lessThan(abs(g-.5),vec3(.494)))){
   vec2 reflected=texture(windowGrid,g).rg;
   shade+=vec3(1.,.516,.144)*mix(reflected.x,reflected.y,night)*(.353+.37*night);
  }
 }
 #endif
 float moonRim=pow(1.-sat(dot(baseN,V)),2.)*sat(dot(baseN,vec3(-.84,.39,-.47)));
 shade+=night*(vec3(.087,.104,.127)*hemi+vec3(.25,.362,.48)*moonRim);
 if(id!=13&&id!=14&&pos.y<270.&&dusk>0.){
  vec2 loc=(pos.xz+vec2(32.,48.))/vec2(1536.,3072.);
  for(int ix=0;ix<2;ix++){
   vec4 lamp=texture2D(torches,loc+vec2(0.,float(ix)*.5));
   vec3 delta=lamp.xyz-pos;
   float dist=length(delta);
   if(dist<lamp.w){
    vec3 L=delta/max(.01,dist);
    float att=sat(1.-dist/lamp.w);
    float energy=att*att*(.23+.92*sat(dot(N,L)))*(1.+.52*exp(-.32*dist));
    float top=1.-.27*smoothstep(.31,.88,baseN.y);
    vec3 fire=vec3(1.,.555,.214)*(dusk*1.14+night*.58)*top;
    shade+=fire*energy;
    float specular=pow(sat(dot(normalize(L+V),N)),id==7?64.:24.);
    emission+=fire*spec*specular*att*att*1.44;
   }
  }
 }
 // Warm pools below the suspended wall braziers and diffuse light from
 // the two banks of leaded windows. Use the nave's own axes for the falloff.
 if(pos.x>755.&&pos.x<920.&&pos.z>766.&&pos.z<895.){
  vec2 delta=pos.xz-vec2(831.,834.5);
  vec3 q=vec3(dot(delta,vec2(.809017,-.587785)),pos.y-3.454,dot(delta,vec2(.587785,.809017)));
  if(q.x>-66.19&&q.x<76.34&&abs(q.z)<17.32&&q.y>-.1&&q.y<102.5-abs(q.z)*2.74){
   float repeatX=mod(q.x+66.16+6.476,12.9525)-6.476;
   vec3 lampVec=vec3(-repeatX,9.2-q.y,sign(q.z)*13.78-q.z);
   mat2 naveToWorld=mat2(.809017,-.587785,.587785,.809017);
   lampVec.xz=naveToWorld*lampVec.xz;
   float fire=exp(-length(lampVec)*.145)*(.49+1.22*sat(dot(N,normalize(lampVec))));
   float ceiling=.41+.59*smoothstep(0.,32.,q.y);
   vec3 indirect=mix(vec3(.441,.487,.571),vec3(.244,.236,.237),dusk);
   float fromWindows=.33+.67*smoothstep(-.3,1.,abs(dot(N,vec3(.5878,0.,.809))));
   shade=indirect*(.66+.58*fromWindows)*ceiling+vec3(1.,.539,.239)*(.145+fire*.925+.105*patina);
   // The first of nine candlesticks is at -35.485 on each long table.
   float wickX=11.48*clamp(floor((q.x+41.225)/11.48),0.,8.)-35.485;
   float wickZ=(q.z<0.?-1.:1.)*(abs(q.z)<8.725?5.19:12.26);
   vec3 wick=vec3(wickX-q.x,4.26-q.y,wickZ-q.z);
   wick.xz=naveToWorld*wick.xz;
   float warm=exp(-.46*length(wick));
   shade+=vec3(1.,.63,.274)*warm*(.28+.61*sat(dot(N,normalize(wick))));
   if(id==7||id==23||id==4)emission+=vec3(1.,.76,.385)*pow(sat(dot(N,normalize(normalize(wick)+V))),31.)*spec*warm*1.7;
   if(id==7){shade+=vec3(.18,.19,.16)*(.8+N.y*.29);color*=.69+pow(1.-sat(dot(V,N)),3.);}
   if(attrib.w>.5&&id==7){
    // Reflect the rhythm of the two window banks in the curved metal.
    vec3 R=reflect(-V,N);
    R.xz=R.xz*naveToWorld;
    float travel=((R.z<0.?-16.66:16.66)-q.z)/max(.018,abs(R.z))*sign(R.z);
    vec2 hit=q.xy+R.xy*travel;
    float bay=abs(fract((hit.x+66.16)/12.9525)-.5);
    float pane=(1.-smoothstep(.153,.364,bay))*smoothstep(1.3,4.9,hit.y)*
     (1.-smoothstep(21.,39.,hit.y))*(1.-smoothstep(56.,72.,abs(hit.x)));
    float rim=smoothstep(.11,.24,R.y)*(1.-smoothstep(.38,.72,R.y));
    float band=pow(sat(dot(R,normalize(lampVec))),6.);
    vec3 reflected=vec3(1.,.748,.391)*(.047+.296*pane+.162*rim)+vec3(1.,.471,.112)*band*.47;
    color*=.615;
    emission=reflected*gain*(.89+.23*patina);
   }
   if(id==4&&attrib.w>.5&&q.y>2.24&&q.y<2.35){
    float dd=mod(q.x-9.,2.87)-1.435;
    float plate=length(vec2(dd,abs(wickZ-q.z)-.932));
    float nearCup=length(vec2(dd-.78*sign(q.z-wickZ),abs(wickZ-q.z)-.512));
    float under=min(smoothstep(.309,.602,plate),smoothstep(.097,.274,nearCup));
    under=min(under,smoothstep(.275,.529,length(wick.xz)));
    shade*=.493+.507*under;
   }
   float bounce=.055+.084*smoothstep(.11,.87,abs(dot(N,V)));
   if(id==4)shade+=vec3(1.,.64,.36)*bounce;
   if(id==4||id==0)shade+=vec3(.09,.105,.148)*smoothstep(20.,62.,q.y);
  }
 }
 vec3 c=color*shade+lit*direct*shine+facing*spec*ambient*.87+emission;
 #ifdef STAIRCASE
 vec3 q=pos-vec3(838.,0.,733.);
 float z=mod(q.y+1.,8.635);
 float a=mod(q.x+18.,18.)-9.;
 float b=abs(q.z)-9.;
 float d=min(length(vec3(a,b,z-4.)),length(vec3(a,b,12.635-z)));
 float nearLight=exp(-d*.23);
 float rimLight=smoothstep(21.,31.,abs(q.x))*(1.-smoothstep(.03,10.,abs(q.z)));
 vec3 glow=vec3(1.,.542,.208)*nearLight*(.34+1.47*sat(dot(N,normalize(vec3(-a,4.-z,-sign(q.z)*b)))));
 vec3 skylight=mix(vec3(.77,.86,1.),vec3(.162,.25,.421),night)*(.16+.61*rimLight+.18*sat(N.y));
 skylight+=vec3(.975,.741,.48)*(.22+.14*sat(N.y)+.091*patina);
 float tint=1.-.29*smoothstep(68.,160.,length(cameraPosition-pos));
 c=color*(skylight+glow)*tint*occ+spec*(.12+facing*.28+rimLight*.29)+emission;
 if(id==21)c*=vec3(.88,1.,1.19);
 if(id==31||id==7)c+=vec3(.16,.094,.016)*(.6+N.y*.4);
 if(id==20)c=vec3(1.1,.814,.392);
 c=mix(c,vec3(.441,.325,.241)*mix(.94,.41,night),smoothstep(12.,166.,length(cameraPosition-pos))*.48);
 #endif
 if(id==13){
   c=mix(c,vec3(.327,.429,.508)*mix(1.,.38,night),.22);
   c=mix(c,vec3(.563,.668,.75)*mix(1.,.25,night),.19*(1.-smoothstep(-160.,195.,pos.y)));
  }
 if(section.x>1.5){
  c+=color*(.13+.06*N.y);
  float accent=1.-smoothstep(.03,.14+min(.49,fwidth(distanceToCut)),distanceToCut);
  c=mix(c,vec3(.983,.74,.372),accent*.9);
 }
 float alpha=id==24?clamp(.27+.45*facing+.14*patina+.57*(gain-.93),.23,.82):1.;
 // A gentle shoulder before storage preserves colour around bright lamps
 // and stops white clipping from erasing the grain of the sunlit stone.
 float peak=max(max(c.r,c.g),c.b);
 if(peak>.68&&id!=9&&id!=20&&id!=21&&id!=34){
  c*=(.68+.347*(1.-exp(-2.88*(peak-.68))))/peak;
 }
 gl_FragColor=vec4(mist(c,pos),alpha);
}
`;async function Pp(n,e){let t=new ia,i={liveFire:{value:!1},motion:{value:0},under:{value:-9999},dusk:{value:.56},night:{value:0},sun:{value:new k(.206,.426,1).normalize()}};i.section={value:new Ne},i.passage={value:new k};let s={cloudy:"kloppenheim_03_puresky",evening:"belfast_sunset_puresky",stone:"medieval_wall_02",slate:"roof_slates_03",timber:"medieval_wood",floorTex:"slate_floor",rock:"rock_face_03",crag:"aerial_rocks_04",turf:"rocky_terrain_02",galleryArt:"portrait_gallery",lunar:"lroc_color_2k"};for(let p of["stone","slate","rock","crag","timber","floorTex"])s[p+"N"]=s[p]+"_n";await Promise.all(Object.entries(s).map(async([p,x])=>{let v=await t.loadAsync(globalThis.embeddedMedia?.[x+".jpg"]??"assets/"+x+".jpg");v.wrapS=v.wrapT=Gi,v.anisotropy=4,i[p]={value:v}})),i.galleryArt.value.anisotropy=6;let r=new pt({uniforms:i,vertexShader:Sa,fragmentShader:wa,defines:{WINDOW_FIELD:1,LAND:1},side:si}),o=new pt({uniforms:i,vertexShader:Sa,fragmentShader:wa,defines:{WINDOW_FIELD:1,LAND:1,FLYING:1},side:si}),a=new pt({uniforms:i,vertexShader:Sa,fragmentShader:wa,defines:{STAIRCASE:1},side:ln}),l=new pt({uniforms:i,vertexShader:Sa,fragmentShader:wa,defines:{WINDOW_FIELD:1},side:ln}),c=new pt({uniforms:i,vertexShader:Sa,fragmentShader:wa,side:si,transparent:!0,depthWrite:!1}),h=new Gt(new ta(1,32,20),new pt({uniforms:i,depthWrite:!1,side:xn,defines:{LUNAR:1},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}",fragmentShader:Mo+"varying vec3 dir;void main(){gl_FragColor=vec4(sky(normalize(dir)),1.);}"}));h.frustumCulled=!1,h.renderOrder=50,n.add(h);let u=new Gt(new zn(2,2),new pt({depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;void main(){
   float s=length((v-vec2(.5,.535))*vec2(.93,1.));
   vec3 c=mix(vec3(.171,.237,.282),vec3(.048,.079,.12),smoothstep(.01,.72,s));
   gl_FragColor=vec4(c,1.);
  }`}));u.frustumCulled=!1,u.renderOrder=50,u.layers.set(2),u.layers.enable(3),n.add(u);let f=yp(n,e,i,c);return{uniforms:i,material:l,glass:c,terrain:r,travelling:o,stairs:a,bake:f,sky:h}}function Ip(n,e,t,i){return Sp(n,e,t,i,Mo)}function n_(n){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.lineCap="round";function i(r,o=1){return"rgb("+r.map(a=>Math.round(a*o)).join(",")+")"}for(let r=0;r<4;r++){t.save(),t.translate(512*(r%2),512*(1-(r>>1))),t.beginPath(),t.rect(6,6,500,501),t.clip();let o=r>0;for(let a=0;a<(o?54:172);a++){let l=256+n(-139,139),c=(l-256)/139,h=500-n(0,25),u=(1-c*c*.46)*n(142,456),f=n(-68,68)+c*75,p=n(.73,1.21),x=n(2,8);if(!o){let _=n(0,1)>.71,g=t.createLinearGradient(l,h,l+f,h-u);g.addColorStop(0,i([47,49,19],p)),g.addColorStop(.64,i(_?[132,106,59]:[101,106,45],p)),g.addColorStop(1,i(_?[201,176,117]:[162,160,91],p)),t.fillStyle=g;let y=n(-38,38);t.beginPath(),t.moveTo(l-x,h),t.quadraticCurveTo(l+y-x,h-u*.72,l+f,h-u),t.quadraticCurveTo(l+y+x,h-u*.72,l+x,h),t.fill(),_&&n(0,1)>.36&&(t.strokeStyle=i([191,158,94],p),t.lineWidth=3.8,t.beginPath(),t.moveTo(l+f,h-u),t.lineTo(l+f*1.08,h-u-19),t.stroke());continue}let v=n(-16,16),m=_=>[l+f*_*_+v*Math.sin(4*_),h-u*_];t.strokeStyle=i([84,70,39],p),t.lineWidth=x*.81,t.beginPath(),t.moveTo(l,h);for(let _=1;_<=8;_++)t.lineTo(...m(_/8));t.stroke();let d=[[93,109,43],[98,89,52],[72,83,48]][r-1];for(let _=0;_<8;_++){let g=.12+_*.1,y=_%2?1:-1,[S,w]=m(g),b=y*n(19,60)*(1-.39*g),C=n(25,65);for(let M=0;M<11;M++){let T=M/11,P=S+b*T,F=w-C*T,I=Math.max(.5,.49+.38*g+.37*T);t.strokeStyle=i(d,p*I*n(.79,1.22)),t.lineWidth=n(2,6),t.beginPath(),t.moveTo(P,F),t.lineTo(P+b*.13+(M%2?8:-8),F-n(7,18)),t.stroke(),g>.43&&T>.61&&r<3&&n(0,1)>(r===1?.82:.42)&&(t.fillStyle=i(r===1?[201,146,49]:[169,92,136],n(.69,1.26)*p),t.beginPath(),t.ellipse(P,F-5,n(2,4.4),n(3,7),.23*y,0,Math.PI*2),t.fill())}}}t.restore()}let s=new xr(e);return s.anisotropy=2,s}function i_(){let n=[],e=[],t=[],i=[];for(let r=0;r<6;r++){let o=r*2.4,a=Math.sin(o),l=Math.cos(o),c=.71+.26*Math.sin(r*1.36)**2,h=r<4?.604:.26,u=n.length/3;for(let[f,p]of[[0,0],[1,0],[1,1],[0,1]]){let x=(f-.5)*(p?1.41:.8),v=p?h:.126;n.push(a*x+l*v,p?c:-.19,l*x-a*v),t.push(l*.62,.785,-a*.62),e.push(f,p)}i.push(u,u+1,u+2,u,u+2,u+3)}let s=new wn;return s.setAttribute("position",new cn(n,3)),s.setAttribute("normal",new cn(t,3)),s.setAttribute("uv",new cn(e,2)),s.setIndex(i),s}function s_(n,e){return new pt({side:ln,uniforms:{...n.uniforms,stems:{value:e}},vertexShader:`
   varying vec2 u,shade;
   varying vec3 pos,norm;
   void main(){
    pos=(instanceMatrix*vec4(position,1.)).xyz;
    norm=normalize(mat3(instanceMatrix)*normal);
    u=.5*(uv+vec2(mod(instanceColor.b,2.),floor(instanceColor.b*.5)));
    shade=vec2(instanceColor.r,uv.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }
  `,fragmentShader:Mo+`
   uniform sampler2D stems;
   varying vec2 u,shade;
   varying vec3 pos,norm;
   void main(){
    vec4 leaf=texture2D(stems,u);
    if(leaf.a<.265||pos.y<under)discard;
    vec3 N=normalize(norm);
    float light=sunVisibility(pos+vec3(0.,.19,0.));
    float wrap=.45+.55*sat(dot(N,sun));
    vec3 day=mix(vec3(1.01,.95,.836),vec3(1.181,.781,.426),dusk);
    vec3 skyLight=mix(vec3(.47,.54,.628),vec3(.339,.386,.486),dusk);
    vec3 illum=mix(skyLight+day*light*wrap,vec3(.135,.189,.306)+vec3(.122,.171,.251)*light*wrap,night);
    vec3 tint=leaf.rgb*(.38+.632*shade.y)*shade.x;
    gl_FragColor=vec4(mist(tint*illum,pos),1.);
   }
  `})}function Lp(n,e,t,i){let s=28811,r=(u,f)=>u+(f-u)*((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),o=s_(e,n_(r)),a=i_(),l=new Map,c=new Fn,h=0;for(let{name:u,category:f,buffer:p,index:x}of t){if(f!=="land"||u==="Highlands"||u==="Standing stones")continue;let v=!u.startsWith("Crags");for(let m=0;m<x.length;m+=3){let d=x[m]*12,_=x[m+1]*12,g=x[m+2]*12;if(p[d+1]<=nt+1||p[d+4]<.52||p[d+11]<-.58||v&&r(0,1)<.91)continue;let y=p[d],S=p[d+2];if(y<12||y>1590||S<61||S>1110)continue;let w=p[d+4]+p[_+4]+p[g+4];if(w<1.53)continue;let b=En(.027*y,.027*S)+.51*En(.081*y,.081*S)+.36*(w/3),C=y>650&&S>668||y>1039&&S>280;if(b<r(-.11,1.52)+(C?0:.39))continue;let M=(C?1:0)+1+Math.floor(r(0,2.87)),T=En(y*.014,S*.014+4),P=T>.53?2:T>.19?1:T<-.39?3:0;for(let F=0;F<M;F++){let I=r(0,1),D=r(0,1);I+D>1&&(I=1-I,D=1-D);let U=1-I-D,O=U*y+I*p[_]+D*p[g],V=U*S+I*p[_+2]+D*p[g+2],j=U*p[d+1]+I*p[_+1]+D*p[g+1];if(j<=nt+.48||i.height(O,V)>j+12||i.occupied(O,V)||O>505&&O<1090&&V>191&&V<875&&j>-.8)continue;let ie=r(0,1)<.77?P:0,ne=r(.42,1.54)*[1.06,1.98,1.61,2.15][ie]*(v?.77:1),se=Math.floor(O/394)+Math.floor(V/367)*10;l.has(se)||l.set(se,[]),l.get(se).push([O,j,V,ne,ie]),h++}}}for(let u of l.values()){let f=new ys(a,o,u.length);f.name="Heath and grasses",f.renderOrder=1,u.forEach(([p,x,v,m,d],_)=>{let g=m*r(.83,1.73);c.position.set(p,x-.086,v),c.rotation.set(r(-.09,.09),r(0,6.2832),r(-.12,.12)),c.scale.set(g,m,g),c.updateMatrix(),f.setMatrixAt(_,c.matrix),f.setColorAt(_,new ht(r(.8,1.27),0,d))}),n.add(f)}return h}function Dp(n,e,t,i,s){let r=n.getContext(),o=e.surface,a=matchMedia("(prefers-reduced-motion: reduce)"),l=performance.now(),c=0,h=0,u=!1,f=!1,p=s.has("still")?Number(s.get("t"))||0:null;function x(){return p===null&&!a.matches&&!s.has("raw")}function v(b){x()&&(c+=Math.min(.18,Math.max(0,b-l)*.001)),l=b,e.setTime(p??c),t.setTime(p??c)}function m(b){let C=null,M=!1,T=!1;function P(){C&&r.deleteQuery(C),C=null,T=!1}b.onBeforeRender=()=>{!f||C||(C=r.createQuery(),C&&(r.beginQuery(r.ANY_SAMPLES_PASSED,C),M=!0))},b.onAfterRender=()=>{M&&(r.endQuery(r.ANY_SAMPLES_PASSED),M=!1)};function F(){return C&&r.getQueryParameter(C,r.QUERY_RESULT_AVAILABLE)&&(T=!!r.getQueryParameter(C,r.QUERY_RESULT),r.deleteQuery(C),C=null),T}return{read:F,reset:P,get visible(){return T}}}let d=m(o),_=m(t.mesh);function g(b){d.reset(),_.reset(),u=f=!b&&x(),h=performance.now(),v(h)}function y(){f=!1}function S(b){if(!u||!x()||document.hidden||b-h<31.5)return;let C=o.visible&&d.read(),M=t.active&&_.read();!(C||M)||document.querySelector("dialog[open]")||(h=b,v(b),i.lake(C?o:null,M))}function w(b){b===null?(p=null,l=performance.now()):Number.isFinite(b)&&(p=b),v(performance.now())}return{begin:g,end:y,update:S,setTime:w,get time(){return p??c},get visible(){return d.visible},get flames(){return _.visible}}}var rs=(n,e)=>{let[t,i]=Ni(n,0);return[t,e,i]},Qs=[[600,5.84,267,66.8,"Approach the gates"],[327,5.64,142,29.4,"Cross the court"],[165,5.38,94,17.8,"Step into the porch"],[97,8.79,78.4,11.93,"Enter Great Hall"]],bo=[["Sunset","sunset",.61,0],["Night","moon",1,1],["Daylight","sun",0,0]],Zt=[["Black Lake",[1750,151,1483],[835,29,632],[617,923]],["Boathouse",[1430,-90,946],[1226,-115,806],[1256,813]],["Great Hall",[1011,103,1096],[829,43,835],[800,859]],["Entrance Court",[1065,85,655],[925,15,761],[971,741]],["Grand Staircase",[1286,249,1223],[831,167,707],[838,733]],["Viaduct",[1444,127,850],[1024,19,573],[1177,586]],["Bell Towers",[1420,216,-17],[941,112,315],[961,271]],["Greenhouses",[1188,128,164],[967,13,289],[1041,391]],["Astronomy Tower",[739,338,823],[832,208,424],[835,419]],["Clock Tower",[210,114,728],[565,72,662],[563,662]],["Wooden Bridge",[335,106,1126],[284,-25,658],[315,662]],["Owlery",[61,202,535],[292,133,331],[289,335]],["West Grounds",[-337,305,1006],[722,50,579],[673,390]],["Inside the Hall",[883.6,10.68,796.29],[811.32,25.36,848.81],[861,812],"hall"],["Bridge Passage",[220.8,2.68,659.31],[298,4.07,662.72],[181,662],"bridge"],["Aerial View",[705,1410,575],[705,0,550],[730,624]],["Observatory",[842,239.2,428],[831,241.5,469],[817,345],"observatory"],["Headmaster\u2019s Office",[674,296,746],[808,264,726],[747,688]],["Marble Staircase",[838,123,732],[820,86,742],[916,670],"stairs"],["Great Hall section",[1100,111,941],[832,53,834],null,null,2],["Tower section",[1107,212,1405],[838,148,733],null,null,3],["Viaduct walk",rs(Qs[0][0],Qs[0][1]),rs(Qs[0][2],Qs[0][3]),[1311,486],"approach"]],Np=Array.from(Zt.keys()),ci=Object.freeze([...Np.filter(n=>Zt[n][3]),...Np.filter(n=>!Zt[n][3])]),Fp=(n,e,t)=>[n,n.map((i,s)=>i+t*(e[s]-i))],zc=[["skiff","Moorings",1,[[1281.15,-149.34,849.3],[1267.83,-158.54,835.19]]],["cliff","Lakeshore",0,[[1123,-151,1121],[1008,-126,1002]]],["stone","Stonework",2,[[874,28,908],[844,29,847]]],["slate","Roof slates",2,[[881,127,964],[845,78,851]]],["torch","Viaduct fire",21,Fp([1311.47,5.76,489.52],[1309.78,5.88,496.53],9)],["table","Candlelight",13,Fp([871.6,8.83,808.71],[870.456,6.86,812.249],12)]];var{max:Ta,min:Aa,ceil:Up,floor:So,round:Vu}=Math;function Op(n,e,t,i,s,r,o){let a=t*s,l=new Int32Array(a*i),c=(w,b,C)=>w+C*t+b*a,h=w=>new k(w%t,So(w/a),So(w/t)%s).multiplyScalar(r).add(e),u=(w,b,C)=>c(Ta(0,Aa(t-1,Vu(w))),Ta(0,Aa(i-1,Vu(b))),Ta(0,Aa(s-1,Vu(C)))),f=w=>w.clone().sub(e).divideScalar(r),p=new zi,x=new k,v=new k,m=(w,b,C)=>Ta(0,Up(Aa(w,b,C)-o)),d=(w,b,C,M)=>Aa(M-1,So(Ta(w,b,C)+o));for(let{buffer:w,index:b}of n)for(let C=0;C<b.length;C+=3){let M=p.a.fromArray(w,b[C]*12).sub(e).divideScalar(r),T=p.b.fromArray(w,b[C+1]*12).sub(e).divideScalar(r),P=p.c.fromArray(w,b[C+2]*12).sub(e).divideScalar(r),F=m(M.x,T.x,P.x),I=d(M.x,T.x,P.x,t);if(F>I)continue;let D=m(M.z,T.z,P.z),U=d(M.z,T.z,P.z,s);if(D>U)continue;let O=m(M.y,T.y,P.y),V=d(M.y,T.y,P.y,i);for(let j=O;j<=V;j++)for(let ie=D;ie<=U;ie++)for(let ne=F;ne<=I;ne++){let se=c(ne,j,ie);l[se]||(x.set(ne,j,ie),p.closestPointToPoint(x,v).distanceToSquared(x)<o**2&&(l[se]=-1))}}function _(w,b){let{x:C,y:M,z:T}=f(w),P=u(C,M,T);if(l[P]>b)return P;let F=P,I=1/0;for(let D=0;D<l.length;D++)if(l[D]>b){let U=(D%t-C)**2+(So(D/a)-M)**2+(So(D/t)%s-T)**2;U<I&&(I=U,F=D)}return F}function g(w,b){let C=new Int32Array(l.length),M=_(w,-1);l[M]=M+1,C[0]=M;let T=1;function P(F,I){l[F]===0&&(l[F]=I+1,C[T++]=F)}for(let F=0;F<T;F++){let I=C[F],D=I%t,U=So(I/t)%s;if(b&&b(h(I)))return h(I);I>=a&&P(I-a,I),I<l.length-a&&P(I+a,I),D>0&&P(I-1,I),D<t-1&&P(I+1,I),U>0&&P(I-t,I),U<s-1&&P(I+t,I)}}function y(w,b){let C=Up(w.distanceTo(b)*3/r);for(let M=1;M<C;M++)if(x.lerpVectors(w,b,M/C).sub(e).divideScalar(r),l[u(x.x,x.y,x.z)]<0)return!1;return!0}function S(w){let b=[w];for(let M=_(w,0);l[M]>0&&(b.push(h(M)),l[M]!==M+1);M=l[M]-1);let C=[];for(let M=0;M<b.length-1;){let T=b.length-1;for(;T>M+1&&!y(b[M],b[T]);)T--;T<b.length-1&&C.push(b[T]),M=T}return C}return{search:g,route:S}}function Bp(n){let e=new k(...Zt[18][1]),t;return i=>i.distanceToSquared(e)<1?[]:(t||(t=Op(n,new k(808,-6,721),61,175,25,1,1.36),t.search(e)),t.route(i))}function kp(n,e,t){let i=e.clone().sub(new k(48,12,48)),s=Op(n,i,49,33,49,2,1.23),r=s.search(e,o=>o.y>t(o.x,o.z)+8);return r?[...s.route(r).reverse(),r]:[]}function zp(){let n=[],{min:s,max:r,ceil:o,floor:a}=Math,l=new Float32Array(800*800).fill(-250),c=new Uint8Array(800*800);function h(v,m,d){if(d!=="castle"&&d!=="land"&&d!=="glass")return;let _=d!=="land",g=v,y=w=>(g[w]+480)/3,S={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0,buffer:v,index:m};for(let w=0;w<g.length;w+=12)S.x0=s(S.x0,g[w]),S.x1=r(S.x1,g[w]),S.z0=s(S.z0,g[w+2]),S.z1=r(S.z1,g[w+2]);n.push(S);for(let w=0;w<m.length;w+=3){let b=m[w]*12,C=m[w+1]*12,M=m[w+2]*12;if(g[b+2]>g[C+2]){let ie=b;b=C,C=ie}if(g[C+2]>g[M+2]){let ie=C;C=M,M=ie}if(g[b+2]>g[C+2]){let ie=b;b=C,C=ie}let T=y(b+2),P=y(C+2),F=y(M+2);if(T>=800||F<0)continue;let I=y(b),D=y(C),U=y(M),O=r(g[b+1],g[C+1],g[M+1]),V=r(0,a(T)),j=s(799,a(F));if(V===j){let ie=s(799,a(r(I,D,U)));for(let ne=r(0,a(s(I,D,U)));ne<=ie;ne++){let se=ne+V*800;O>l[se]&&(l[se]=O),_&&(c[se]=1)}continue}for(let ie=V;ie<=j;ie++){let ne=r(ie,T),se=s(ie+1,F),Fe=I+(U-I)*(ne-T)/(F-T),Ve=I+(U-I)*(se-T)/(F-T),ot=ne<=P?I+(D-I)*(ne-T)/(P-T||1):D+(U-D)*(ne-P)/(F-P||1),ut=se>=P?U+(D-U)*(F-se)/(F-P||1):D+(I-D)*(P-se)/(P-T||1),Q=P>=ne&&P<=se?D:Fe,oe=r(0,a(s(Fe,Ve,ot,ut,Q))),Re=s(799,a(r(Fe,Ve,ot,ut,Q)));for(let Ke=oe;Ke<=Re;Ke++){let Pe=Ke+ie*800;O>l[Pe]&&(l[Pe]=O),_&&(c[Pe]=1)}}}}function u(v,m){let d=a((v+480)/3),_=a((m+480)/3);if(d<1||_<1||d>=799||_>=799)return!1;let g=d+_*800;for(let y=-1;y<=1;y++){let S=g+800*y;if(c[S]||c[S-1]||c[S+1])return!0}return!1}function f(v,m){let d=a((v+480)/3),_=a((m+480)/3);if(d<1||_<1||d>=799||_>=799)return-250;let g=d+_*800;return r(l[g],l[g+1],l[g-1],l[g+800],l[g-800],l[g-800-1],l[g-800+1],l[g+800-1],l[g+800+1])}function p(v){let{x:m,y:d,z:_}=v;if(f(m,_)<d+2)return null;let g=n.filter(y=>y.x0<m+52&&y.x1>m-52&&y.z0<_+52&&y.z1>_-52);return kp(g,v,f)}function x(v){let m=0,d=1,_=0;for(let g=1;g<v.length;g++){let y=v[g-1].eye,S=v[g].eye,w=r(1,o(Math.hypot(S.x-y.x,S.z-y.z)/3));for(let b=0;b<=w;b++){let C=b/w,M=f(y.x+C*(S.x-y.x),y.z+C*(S.z-y.z))+6-(y.y+C*(S.y-y.y));if(M<=0)continue;let T=(g-1+C)/(v.length-1);m=r(M,m),d=s(d,T),_=r(_,T)}}return{lift:m,first:d,last:_,escape:d===0?p(v[0].eye):null}}return{add:h,clearance:x,height:f,occupied:u}}function Vp(n,e){let t=n.array,i=n.stride,s=new Map,r=[Ni(78.49,-5.27),Ni(78.49,5.27)],o=t.length,a=0,l=0;for(let h=0;h<e.length;h+=3){let u=e[h]*i,f=t[u+8];if(f!==q&&f!==me&&f!==de)continue;let p=e[h+1]*i,x=e[h+2]*i,[v,m]=yi((t[u]+t[p]+t[x])/3,(t[u+2]+t[p+2]+t[x+2])/3);if(v<78.39||v>79.12||Math.abs(m)>5.4||t[u+1]>24)continue;let d=m>0?1:-1,[_,g]=r[+(m>0)];for(let y of[u,p,x])s.set(y,{k:y,x:_,z:g,side:d,dx:t[y]-_,dz:t[y+2]-g,nx:t[y+3],nz:t[y+5]}),o=Math.min(o,y),a=Math.max(a,y+6)}let c=Array.from(s.values());return h=>{if(h===l)return;l=h;let u=1.51*h,f=Math.cos(u),p=Math.sin(u);for(let{k:x,x:v,z:m,side:d,dx:_,dz:g,nx:y,nz:S}of c){let w=d*p;t[x]=v+f*_-w*g,t[x+2]=m+w*_+f*g,t[x+3]=f*y-w*S,t[x+5]=w*y+f*S}n.clearUpdateRanges(),n.addUpdateRange(o,a-o),n.needsUpdate=!0}}var{sin:Ra,cos:Ca,atan2:Vc,PI:Gc,abs:Ts,hypot:wo,min:Fi,max:Kn,sqrt:Ea}=Math,os=(n,e,t)=>n+t*(e-n),Hc=(n,e=0,t=1)=>Fi(t,Kn(e,n)),Ir=(n,e=0,t=1)=>(n=Hc((n-e)/(t-e)),n*n*(3-2*n)),Ia=(n,e)=>Vc(Ra(e-n),Ca(e-n)),Wp=(n,e,t)=>new k(Ra(n)*Ca(e)*t,Ra(e)*t,Ca(n)*Ca(e)*t),Dr=n=>Wp(n.yaw,n.pitch,-n.range).add(n.eye);function La(n,e,t,i){let{x:s,y:r,z:o}=n.clone().sub(e);return{eye:n,yaw:Vc(s,o),pitch:Vc(r,wo(s,o)),range:wo(s,r,o),fov:t,near:.7,room:"",lane:"",station:0,door:0,port:0,opening:0,cut:0,amount:0,depth:0,...i}}function er(n,e,t){if(e)return{fov:(n<.85?79:63)+(e==="stairs"?13:0)-(e==="approach"?10:0),fit:1};let i=Kn(1,(t===3?.285:1.08)/n);return{fov:360/Gc*Math.atan(Math.tan(39*Gc/360)*i**.62),fit:i**.38}}function Wc(n,e,t){let[,i,s,,r="",o=0]=Zt[n],{fit:a,fov:l}=er(e,r||"",o),c=new k(...t?.[1]??s),h=new k(...t?.[0]??i).sub(c).multiplyScalar(a).add(c);return h.y=Kn(h.y,nt+1.76),La(h,c,l,{room:r,cut:o,near:r?.08:.7,amount:+!!o,depth:o===2?.454:.533})}function r_(n,e,t){let i=Dr(n),s=Dr(e),r=i.distanceTo(s),o=Ia(n.yaw,e.yaw),a=Ts(o),l=Kn(n.range,e.range),c=Hc(r/450+a*.5+Ts(n.pitch-e.pitch)+Ts(n.range-e.range)/560,.16,1),h=Kn(l*(1+.165*c),Fi(940,218+320*c+r*.69)),u=Ea(Fi(h,Kn(2450,l)))-(Ea(n.range)+Ea(e.range))*.5,f=[];for(let y=0;y<=160;y++){let S=y/160,w=4*S*(1-S),b=Ir(S,.1,.9),C=i.clone().lerp(s,b),M=(os(Ea(n.range),Ea(e.range),S)+w*u)**2,T=n.yaw+o*b,P=os(n.pitch,e.pitch,b),F=os(P,Kn(P,.35+.27*c),Ra(Gc*S)**2),I=C.add(Wp(T,F,M));I.y=Kn(I.y,nt+1.76);let D=os(n.fov,e.fov,Ir(S))+(3+6*c)*w,U=n.amount*(1-Ir(S,0,.4))+e.amount*Ir(S,.6,1),O=S<.5?n.cut:e.cut,V=S<.5?n.depth:e.depth;f.push({...n,eye:I,range:M,yaw:T,pitch:F,fov:D,near:os(n.near,e.near,S),opening:n.opening*(1-Ir(S,0,.14)),amount:U,cut:O,depth:V})}if(f[0]=n,f[f.length-1]=e,!t)return f;let{lift:p,first:x,last:v,escape:m}=t(f);if(!p)return f;let d=x<.11?0:x-.05,_=v>.89?1:v+.05,g=f.map((y,S)=>{let w=S/(f.length-1),b=(p+9)*(d?Ir(w,0,d):1)*(_<1?Ir(1-w,0,1-_):1);if(b===0)return y;let C=y.eye.clone();C.y+=b;let M=y.range*Ca(y.pitch),T=y.range*Ra(y.pitch)+b;return{...y,eye:C,range:wo(M,T),pitch:Vc(T,M)}});if(m?.length){let y=m.at(-1);g[0].eye.x=y.x,g[0].eye.z=y.z,g.unshift(...m.map(S=>({...n,eye:S})))}else if(m){let y=g[0],S=y.eye.y-n.eye.y;y.opening=0;let w=Nr(n,y,Fi(.1,.55/S)),b=Nr(n,y,1-Fi(.24,10/S));w.opening=b.opening=12,g.unshift(w,b)}return d||g.unshift(n),_===1&&g.push(e),g}var Gn=(n,e,t,i)=>La(new k(...n),new k(...e),t,{near:.08,...i}),Lr=(n,e,t,i,s,r)=>Gn(rs(n,e),rs(t,i),s,r),Pa=n=>yi(n.eye.x,n.eye.z)[0];function Gu(n,e){let t=e<.85?15:0,i;switch(n){case"hall":i=[Lr(71,10.9,-5,22,65,{room:"hall",door:1}),Lr(84,10.5,15,21,68,{door:1}),Lr(97,8.79,78.4,11.93,58,{room:"approach",door:.26}),Lr(128,13,78,21,53,{room:"approach"}),Lr(205,62,80,23,46,{near:.7})];break;case"bridge":i=[Gn([219.6,2.65,660.4],[245,2.6,643],71,{room:n}),Gn([219.55,2.72,664.5],[225,2.6,638],73),Gn([219.55,3.82,671],[221,1.8,656],68),Gn([225,13,703],[221,1.7,659],56),Gn([257,74,879],[260,-6,661],46,{near:.7})];break;case"observatory":i=[Gn([838,243,437],[860,244,445],72,{room:n}),Gn([833,245.7,447],[848,245,426],68),Gn([831,247,467],[835,245,433],60),Gn([790,289,601],[833,246,448],44,{near:.7})];break;case"stairs":i=[Gn([854,121,733],[822,107,733],76,{room:n,port:.5}),Gn([879,122,733],[831,117,733],69,{port:1}),Gn([920,137,733],[836,121,733],59,{port:1}),Gn([999,176,733],[838,133,733],49),Gn([1095,214,733],[838,132,733],43,{near:.7})];break;default:return[]}return i.map((s,r)=>({...s,fov:s.fov+t,lane:r===i.length-1?"":n,station:r+1}))}function Gp(n,e){let t=n.lane||n.room;if(!t)return[n];if(t==="approach"){let s=Pa(n),r=[n];s<105&&r.push(Lr(114,10,75,16,62,{lane:t,room:t}));let o=Kn(156,s+36);return r.push(Lr(o,98,Kn(100,o-168),8,e<.85?62:46,{near:.7})),r}let i=Gu(t,e);return[n,...i.filter(s=>s.station>n.station+.001)]}var Hu=["pitch","range","fov","near","door","port","opening"];function Nr(n,e,t){let i={...t<.5?n:e,eye:n.eye.clone().lerp(e.eye,t),yaw:n.yaw+t*Ia(n.yaw,e.yaw)};for(let s of Hu)i[s]=os(n[s],e[s],t);return i.amount=os(n.amount,e.amount,t),(n.lane||e.lane)&&(i.lane=n.lane||e.lane,i.station=os(n.station,e.station,t)),n.cut!==e.cut&&(i.cut=n.cut||e.cut),i.cut&&(i.depth=i.cut===n.cut?n.depth:e.depth),i}function Hp(n,e,t){let i=[],s=n.room==="approach"&&e.room==="approach",r=s?Fi(4,n.eye.distanceTo(e.eye)*.025):0;for(let o=0;o<=60;o++){let a=o/60,l=Nr(n,e,a),c=4*a*(1-a);if(!t&&(l.fov+=c*Fi(10,101-Kn(n.fov,e.fov)),l.eye.y+=r*c,s)){let[h,u]=rs(11*c*(1-a),0),[f,p]=rs(0,0);l.eye.x+=h-f,l.eye.z+=u-p}i.push(l)}return i}function o_(n,e,t){let i=[n];if(n.room==="bridge"){let s=l=>yo((l-94)/372),r=s(n.eye.x),o=s(e.eye.x),a=Math.ceil(Math.abs(n.eye.x-e.eye.x)/6);for(let l=1;l<a;l++){let c=l/a,h=Nr(n,e,c),[,u,f]=s(h.eye.x);h.eye.y=u+os(n.eye.y-r[1],e.eye.y-o[1],c),h.eye.z=f+os(n.eye.z-r[2],e.eye.z-o[2],c),i.push(h)}}else if(t){let s=t(n.eye);for(let[r,o]of s.entries())i.push({...Nr(n,e,(r+1)/(s.length+1)),eye:o})}return i.push(e),i}function Xp(n,e,t,i,s,r){if(i)return Hp(n,e,!0);if(!n.lane&&(n.room==="stairs"||n.room==="bridge")){let h=Wc(n.room==="stairs"?18:14,t);if(n.eye.distanceTo(h.eye)>4){let u=o_(n,h,s);return e.room===n.room?u:[...u.slice(0,-1),...Xp(h,e,t,!1,s,r)]}}if(n.room&&n.room===e.room&&!n.lane&&!e.lane)return Hp(n,e,!1);let o=Gp(n,t),a=Gp(e,t),l=(h,u)=>[h,...Gu("hall",t).slice(0,2).reverse(),u];if(n.room==="approach"&&Pa(n)<199&&e.room==="hall")return l(n,e);if(e.room==="approach"&&Pa(e)<199&&n.room==="hall")return l(e,n).reverse();if(n.lane&&n.lane===e.room)return[n,...Gu(n.lane,t).filter(h=>h.station<n.station-.001).reverse(),e];let c=r_(o.pop(),a.pop(),r);return[...o,...c,...a.reverse()]}function a_(n,e){let t=Kn(16,(n.range+e.range)/2),i=n.room||n.lane||e.room||e.lane,s=n.eye.distanceTo(e.eye)/(i?Fi(150,25+t*.52):40+t*.83),r=wo(Ia(n.yaw,e.yaw),n.pitch-e.pitch),o=Ts(n.door-e.door),a=o&&(Pa(n)+Pa(e))*.5>78?1.24:.32;return wo(s,(i?1.54:1.14)*r,Ts(n.fov-e.fov)*.024,Ts(n.amount-e.amount)*.82,o*a,Ts(n.port-e.port)*.36,Ts(n.opening-e.opening)*.007)}function l_(n,e){let t=[0];for(let r=1;r<n.length;r++)t.push(t.at(-1)+a_(n[r-1],n[r]));let i=t.at(-1),s=[n[0]];for(let r=1,o=1;r<e;r++){let a=i*r/e;for(;o<t.length-1&&t[o]<a;)o++;s.push(Nr(n[o-1],n[o],(a-t[o-1])/(t[o]-t[o-1]||1)))}return s.push(n.at(-1)),{frames:s,distance:i}}function c_(n,e){return n.map((t,i)=>{let s=Fi(e,i,n.length-1-i);if(!s)return t;let r={...t,eye:new k};for(let a of Hu)r[a]=0;let o=0;for(let a=-s;a<=s;a++){let l=n[i+a],c=(s+1-Ts(a))/((s+1)*(s+1));r.eye.addScaledVector(l.eye,c),o+=c*Ia(t.yaw,l.yaw);for(let h of Hu)r[h]+=c*l[h]}return r.yaw+=o,r})}var h_=n=>n<.22?n*n/.3432:n>.78?1-(1-n)**2/.3432:(n-.11)/.78;function qp(n,e,t,{focus:i=!1,previous:s=null,guide:r=null,clearance:o=null}={}){let a=s?Fi(155,2*(s.duration-s.elapsed)):0,l=_=>s.at((s.elapsed+a*.5*_*(2-_))/s.duration),c=Xp(a?l(1):n,e,t,i,r,o),{frames:h,distance:u}=l_(c,320),f=c_(h,Hc(Math.round(60/(u||1)),6,27)),p=0;for(let _=1;_<f.length;_++){let g=f[_-1],y=f[_];p=Kn(p,wo(Ia(g.yaw,y.yaw),y.pitch-g.pitch))}let x=153*Gc/18e4,v=p*(f.length-1)/(.78*x),m=a+(i?550:Kn(v,Hc(775+u*350,1100,6350)));function d(_){if(_<=0)return n;if(_>=1)return e;let g=_*m;if(g<a)return l(g/a);let y=h_((g-a)/(m-a))*(f.length-1),S=Fi(f.length-2,Math.floor(y));return Nr(f[S],f[S+1],y-S)}return{start:n,goal:e,duration:m,at:d}}function Yp({camera:n,controls:e,canvas:t,rooms:i,ui:s,request:r,stop:o,guide:a,clearance:l}){let c=document.querySelector("#depth"),h=0,u=0,f,p,x,v,m=0,d=0,_=I=>I.cut===Zt[u][5]?+c.value/1e3:I.depth;function g(){if(p)return f;let I=La(n.position.clone(),e.target,n.fov,{near:n.near,room:i.mode,cut:f.cut,depth:_(f),amount:f.amount,lane:f.lane,station:f.station,door:f.door,port:f.port,opening:f.opening});return I.room&&(I.range=f.range),I}function y(I){f=I,n.position.copy(I.eye),e.target.copy(Dr(I)),n.lookAt(e.target),n.fov=I.fov,n.near=I.near,n.updateProjectionMatrix(),s.compass(I.yaw),r()}function S(I){p=null,m&&(d=performance.now()+650),y(I),e.enabled=!0,e.maxPolarAngle=Math.PI*.71,i.enter(I.room,I.fov),n.near=I.near,n.updateProjectionMatrix(),e.update(),s.approach()}function w(I,D,U=!1){if(o(),v=null,!I||I.eye.distanceToSquared(D.eye)<1e-9&&Dr(I).distanceToSquared(Dr(D))<1e-9&&Math.abs(I.fov-D.fov)<.001&&I.cut===D.cut&&I.depth===D.depth){S(D);return}p||(e.enableDamping=!1,e.update(),e.enableDamping=!0),e.enabled=!1,y(I),p={...qp(I,D,n.aspect,{focus:U,previous:p,guide:a,clearance:l}),last:performance.now(),elapsed:0,focus:U}}function b(I,D,U=0){let O=Number.isSafeInteger(I)?(I%Zt.length+Zt.length)%Zt.length:0;m=U;let V=f?g():null,j=Wc(O,n.aspect,D);if(p&&O===h&&j.eye.distanceToSquared(p.goal.eye)<1e-8&&!p.focus){s.close(),s.arrows(h,m);return}h=u=O,x=D,s.display(O,u,m),w(V,j),s.approach(j.eye)}function C(I){let D=ci.indexOf(h),U=D+m+I;U<0||U>=ci.length||(p||m?(m=U-D,s.close(),s.arrows(h,m)):b(ci[U]))}function M({eye:I,aim:D,fov:U}){let O=g(),V={...O,...La(I,D,U),room:O.room,near:O.near,cut:O.cut,depth:O.depth,amount:O.amount,door:O.door,port:O.port,opening:O.opening,lane:O.lane,station:O.station};O.room&&(V.range=O.range),w(O,V,!0)}function T(){if(m&&(m=0,s.arrows(h,0)),!p)return;let I={...f,depth:_(f)};I.room==="approach"&&I.eye.y>13&&(I.room="");let D=I.amount>=.5?I.cut:0;I.opening>0||I.amount>0&&I.amount<1?v={from:I.amount,to:+!!D,time:performance.now(),opening:I.opening}:I.cut=D;let U={13:2,14:10,16:8,18:4,19:2,20:4,21:5},O=I.room?Zt.findIndex(V=>V[4]===I.room):D?Zt.findIndex(V=>V[5]===D):U[h]??h;O!==u&&(u=O,s.display(h,u,0)),I.cut&&(c.value=I.depth*1e3),S(I)}function P(I){if(f){if(p){if(!p.focus)w(f,Wc(h,n.aspect,x));else if(!p.goal.room){let D=er(I,"",f.cut),U=er(n.aspect,"",f.cut),O={...p.goal,fov:U.fov},V=Dr(O);O.range*=U.fit/D.fit,O.eye=O.eye.clone().sub(V).multiplyScalar(U.fit/D.fit).add(V),O.eye.y=Math.max(nt+1.76,O.eye.y),w(f,O,!0)}return}if(!i.active){let D=er(I,"",f.cut),U=er(n.aspect,"",f.cut);n.fov=U.fov,n.position.sub(e.target).multiplyScalar(U.fit/D.fit).add(e.target),n.position.y=Math.max(nt+1.76,n.position.y)}}}function F(){let I=performance.now();if(!p&&m&&I>=d&&!document.hidden&&!document.querySelector("dialog[open]")){let U=Math.sign(m);b(ci[ci.indexOf(h)+U],void 0,m-U)}if(v){let U=Math.min(1,(I-v.time)/210);f.opening=v.opening*(1-U),f.amount=v.from+(v.to-v.from)*U*U*(3-2*U),U>=1&&(v.to||(f.cut=0),v=null),r()}if(!p)return!1;p.elapsed+=Math.min(I-p.last,50),p.last=I;let D=p.elapsed/p.duration;return D>=1?S(p.goal):y(p.at(D)),!0}for(let I of["pointerdown","wheel"])t.addEventListener(I,T,{capture:!0,passive:!0});return addEventListener("keydown",I=>{!p&&!m||I.metaKey||I.altKey||I.ctrlKey||document.querySelector("dialog[open]")||["escape","w","a","s","d","q","e"].includes(I.key.toLowerCase())&&T()},!0),{setView:b,increment:C,focus:M,step:F,resize:P,get current(){return h},get queued(){return m},get flight(){return p},get pose(){return f},get depth(){return _(f)}}}function bi(n,e,t,i,s){let r=[[-n/2,0]],o=e-t,a=s?Ee/3:Te,l=ue(a);for(let c=0;c<=i;c++){let h=a*Math.min(c,i-c)*2/i;r.push([(c<i/2?-1:1)*.5*n*(ue(h)-l)/(1-l),o+t*he(h)/he(a)])}return r.push([n/2,0]),r}function tr(n,e,t,i,s,r,o,a=0,l=!1){let c=(h,u,f)=>[n+h[u][0],e+h[u][1],t+f];for(let h=1;h<s.length;h++){let u=c(i,h-1,0),f=c(i,h,0),p=(r===N||r===K)&&h>1&&h<s.length-1?[-h,-h-1,-h-1,-h]:0;re(u,f,c(s,h,a),c(s,h-1,a),r,l?o*le(.88,1.08):o,null,1,p)}}function lt(n,e,t,i,s,r,o=N,a=1,l=!0,c=10,h=0){let u=Math.min(s*.9,i*(l?.84:.5));tr(n,e,t,bi(i,s,u,c,l),bi(i+2*r,s+r,u+r,c,l),o,a,h)}function kt(n,e,t,i,s,r,o,a,l=xe,c=1,h=!0,u=.9,f=16){let p=Math.min(s*.94,i*(h?.84:.5)),x=bi(i,s,p,f,h),v=(d,_)=>[n+x[d][0],e+x[d][1],t+_*r/2];for(let d=1;d<x.length;d++)if(re(v(d-1,-1),v(d-1,1),v(d,1),v(d,-1),l,c*.72),d>1&&d<x.length-1)for(let _ of[-1,1]){let g=v(d-1,_),y=v(d,_);re(g,y,[y[0],e+a,y[2]],[g[0],e+a,g[2]],l,c)}let m=(o-i)/2;if(m>0)for(let d of[-1,1])E(n+d*(i+m)/2,e,t,m,a,r,l,c);if(u>0)for(let d of[-1,1])tr(n,e,t+d*(r/2+.055),x,bi(i+2*u,s+u,p+u,f,h),N,.95,d*.24,!0)}function Ge(n,e,t,i,s,r=0,o=!0,a=-1,l=!1,c=0){let h=c||i>9?16:i>4?10:6,u=Math.min(i*.14,1.1),f=Math.min(s*.8,i*(o?.82:.49)),p=bi(i,s,f,h,o),x=bi(i+u*2,s+u,f+u,h,o),v=a===-2?gi:a>=2?Qd:es,m=a<0?le():a;v===es&&Ou(n,e,t,i,s,m);let d=g=>[p[g][0]+n,p[g][1]+e,t+.042],_=h+2;for(let g=0;g<=h/2;g++)re(d(g),d(_-g),d(_-g-1),g===h/2?null:d(g+1),v,m);if(tr(n,e,t+.04,p,x,N,.68,u*.72),i>3.3){let g=bi(i+u*2.8,s+u*1.5,f+u*1.5,h,o);if(tr(n,e,t+.04+u*.72,x,g,K,1.06,-u*.71),c){let y=b=>bi(i+u*2.8+2*b,s+u*1.5+b,f+u*1.5+b,h,o),S=y(c*.62),w=y(c);tr(n,e,t+.04+u*.01,g,S,N,.96,.28),tr(n,e,t+.32+u*.01,S,w,K,.94,-t-.33-u*.01)}E(n,e-u*.72,t+u*.55,i+u*3.4,u*.79,u*1.65,N)}else xi(n,e-u*.75,t+.1,i+u*2,u*.8,N,1.24);if(r>0){let g=i/(r+1),y=s-f,S=Math.min(.58,g*.115);for(let w=1;w<=r;w++){let b=n-i*.5+g*w;l||i>8?E(b,e,t+u*.24,S,y+(c?.05*S:.2),u*.53,K,.96):xi(b,e,t+.085,S,y,K)}if(c){let D=function(U,O,V){ls(U,O,M,[[V,-.04],[.946*V,.029],[.807*V,.05],[.74*V,-.041]],K,24);let j=ie=>Array.from({length:41},(ne,se)=>{let Fe=ue(se*He/40),Ve=he(se*He/40),ot=.372*Math.max(Math.abs(Fe),Math.abs(Ve)),ut=V*(ot+Math.sqrt(ie*ie-.372*.372+ot*ot));return[Fe*ut,Ve*ut]});tr(U,O,M-.024,j(.27),j(.419),K,.98,.046)},w=g-S,b=.84*w,C=e+y,M=t+u*.43,T=bi(w,b,b,10,!0).slice(1,-1),P=bi(g,b+S*.5,b+S*.5,10,!0).slice(1,-1);for(let U=0;U<=r;U++)tr(n-i/2+g*(U+.5),C-.02,M,T,P,K,1,.048);let F=b-S*.16;lt(n,C+F,M+.03,g*r-S,f*.88-F,S*.79,K,1,!0,16,.062);let I=C+b+S*.09;if(r===2)D(n,I+.18*i,.18*i);else{let U=.126*i,O=.163*i;for(let V of[-1,1])D(n+g*V,I+U,U);D(n,I+U+Math.sqrt((O+U-S*.16)**2-g**2),O)}}else if(l||i>=3.5){for(let b=0;b<=r;b++)lt(n-i/2+g*(b+.5),e+y-.75*g,t+.16,g-S,1.19*g,S*.79,K,1,!0,6,.04);let w=r>2?2:1;for(let b=0;b<w;b++){let C=Math.min(f*.21,i/(w*5.4)),M=n+(b-(w-1)*.5)*C*2.24,T=e+s-f*(w===1?.48:.53);if(xt(M,T,t+.18,C,C*.79,K,12),l)for(let P=0;P<4;P++)xt(M+ue(P*Te)*C*.435,T+he(P*Te)*C*.435,t+.19,C*.356,C*.248,N,8)}r>=2&&lt(n,e+y-i*.2,t+.19,i*.55,f*.94,S,K,1,!0,10)}for(let w=5.5;w<y;w+=5.5)xi(n,e+w,t+.12,i,w%11===0?S*.91:.12,w%11===0?N:me)}}function mt(n,e,t,i=1.5,s=4,r=-1){let o=Math.min(.36,i*.21);xi(n,e-.12,t+.018,i+o*1.8,s+o*1.8,N,.67);let a=r<0?le():r;if(xi(n,e,t+.047,i,s,es,a),Ou(n,e,t,i,s,a),i>=1.7&&s>=3.4){for(let l of[-1,1]){let c=n+i*.5*l,h=n+(i*.5+o*.91)*l;re([c,e,t+.054],[h,e-.18,t+.25],[h,e+s+.16,t+.25],[c,e+s,t+.054],N,.68)}E(n,e+s,t+.13,i+o*2.21,o*.81,.51,N,1.08),E(n,e-o*.75,t+.14,i+o*2.4,o*.76,.71,K)}else xi(n,e+s,t+.08,i+o*2.4,o*.91,K,1.13),xi(n,e-o*.72,t+.14,i+o*2.4,o*.77,K,1.06);i>=1.7&&xi(n,e,t+.09,.145,s,N)}function hn(n,e,t,i,s,r=3,o=!1){let a=Math.min(i*.075,1.4),l=i>=9,c=Math.min(s*.8,i*(o?.49:.82)),h=s-c;Ge(n,e,t,i,s,0,!o,-2);for(let x=0;x<r;x++){let v=(x+.7)*a;lt(n,e,t+.15+x*.27,i+v*2,s+v,a*.71,K,x%2?.73:1.11,!o,16,.15);for(let m of[-1,1]){let d=n+m*(i/2+v+a*.38),_=t+x*.24+.16;if(ee(d,e,_,a*.42,a*.42,h,N,8),!!l)for(let[g,y,S,w]of[[0,.62,.78,.78],[.62,.24,.78,.54],[.87,.09,.55,.55],[h-1,.28,.43,.68],[h-.72,.24,.69,.62],[h-.48,.41,.74,.74]])ee(d,e+g,_,a*S,a*w,y,K,8,.95,!1)}if(l){let m=Math.min((s+v)*.9,(i+v*2)*(o?.5:.84)),d=bi(i+v*2,s+v,m,24,!o),_=bi(i+v*2+a*1.42,s+v+a*.71,m+a*.71,24,!o),g=(y,S)=>[n+y[0],e+y[1],t+.15+x*.27+S];for(let y=2;y<26;y++)x%2===0&&W(g(d[y-1],.026),g(d[y],.026),.17,.18,N),y%2===1&&re(g(d[y-1],.011),g(d[y],.011),g(_[y],.16),g(_[y-1],.16),K,x%2?.85:1.02)}}let u=x=>{let v=Math.min(1,Math.abs(x)*2/i),m=o?v:.5+.5*v;return e+h+c*Math.sqrt(1-m*m)/(o?1:Math.sqrt(.75))},f=i/12;for(let x=-6;x<6;x++){let v=x*f+f*.012,m=v+f*.976,d=le(.61,.82),_=(g,y,S,w)=>re([n+g,e,t+S],[n+y,e,t+S],[n+y,u(y),t+S],[n+g,u(g),t+S],q,w);if(_(v,m,.07,d),l){_(v+.044,m-.044,.089,d*1.04);let g=n+v+.057;W([g,e,t+.088],[g,u(v+.057),t+.088],.056,.06,q,d*1.22)}}let p=Math.min(1,i/13);for(let x of[-1,1]){let v=n+x*.069*i,m=e+Math.min(3.87,h*.48);for(let d of[.13,.53,.93]){let _=e+h*d;if(E(n+x*i*.295,_-p*.19,t+.16,i*.39,.38*p,.128,me),!!l){ee(n+x*i*.468,_-.54,t+.256,.18,.18,1.08,me,10);for(let g=0;g<5;g++)xt(n+x*i*(.142+g*.071),_,t+.236,.074,0,de,8,.74);for(let g of[-1,1]){let y=(w,b)=>[n+x*i*w,_+p*b*g,t+.21],S=y(.397,0);for(let[w,b]of[[.329,.27],[.288,.72],[.262,1.03],[.227,1.14],[.197,.99],[.194,.75],[.213,.64]]){let C=y(w,b);W(S,C,.13,.128,me,1.13),S=C}xt(...S,.139,0,me,9),re(y(.155,0),y(.106,.391),y(.055,0),null,me)}}}if(l){E(n+x*.136,e,t+.15,.192,s-.42,.14,q,.64),lt(n,e,t+.17,i-.52,s-.3,.26,q,.91,!o,24,.07);for(let d=0;d<3;d++){let _=s*(.63+d*.119),g=Math.max(0,1.85*(1-_/s));E(n+x*i*g*.31,e+_,t+.135,i*g*.52,.21,.086,q,1.27)}xt(v,m+.42,t+.176,.369,0,me,8),xt(v,m+.42,t+.19,.273,.126,de,12,.8),E(v,m+.26,t+.288,.186,.326,.31,de),ls(v,m,t+.401,[[.49,-.066],[.51,0],[.457,.08],[.36,.078],[.312,0],[.359,-.07],[.49,-.066]],de,22)}else xt(v,m,t+.239,i*.034,i*.021,de,12)}}function St(n,e,t,i=7,s=.51,r=st){let o=i>=12?10:6;if(ee(n,e,t,1.46*s,s,i*.34,r,o),ee(n,e+i*.34,t,s*1.55,s*.21,i*.6,r,o),ee(n,e+i*.92,t,s*.55,0,i*.08,r,o),i>7)for(let[a,l]of[[.2,2.12],[.44,1.48],[.7,1.05]])ee(n,e+a*i,t,s*l*.64,s*l,s*.94,r,o),ee(n,e+a*i+s*.94,t,s*l,s*l*.48,s*.87,r,o)}function As(n,e,t,i=12,s=2,r=N){E(n,e,t,s,i*.37,s,r),E(n,e+i*.31,t,s*1.34,i*.05,s*1.34,K),vi(n,e+i*.37,t,s*1.27,s*1.27,i*.53,r),ee(n,e+i*.9,t,s*.19,0,i*.13,r,5)}function sn(n,e,t,i,s,r,o=3,a=0){let l=r/o;for(let c=0;c<o;c++){let h=s*(1-c*.18),u=i*(1-c*.08),f=e+l*c;E(n,f,t+h*.5,u,l,h,xe,.99),E(n,f+l-.85,t+h*.5,u+.62,.85,h+.8,K);for(let p of[-1,1]){let x=n+p*u*.5;re([x,f+l,t+h],[x,f+l+1.35,t],[x,f+l,t],null,N)}re([n-u*.5,f+l,t+h],[n+u*.5,f+l,t+h],[n+u*.5,f+l+1.35,t],[n-u*.5,f+l+1.35,t],N)}a&&As(n,e+r+.1,t+s*.25,a,i*.71)}function To(n,e,t,i=Math.round(n/5),s=1.8,r=2.3){E(0,t,e,n,1.92,s,N),E(0,t+1.78,e,n,.34,s+.37,K);for(let o=0;o<i;o++){let a=n*((o+.5)/i-.5),l=n*.57/i;E(a,t+2,e,l,r,s,N),E(a,t+r+1.93,e,l+.34,.37,s+.35,K)}}function Mn(n,e,t,i=3.6,s=6,r=5){E(n,e,t-r/2,i,s*.56,r,N),Y(n,e+s*.55,t-r/2,Te,()=>nn(0,0,0,r+.25,i+.65,s*.45)),re([n-i/2,e+s*.55,t+.14],[n+i/2,e+s*.55,t+.14],[n,e+s,t+.14],null,N),mt(n,e+.24,t+.12,i*.49,s*.53);for(let o of[-1,1])W([n+o*i*.56,e+s*.54,t+.22],[n,e+s*1.03,t+.22],.38,.41,K)}function Xc(n,e,t,i=14,s=3){E(n,e,t,s,i,s,xe,.86),E(n,e+i-1.8,t,s+1.2,.76,s+1.2,N),E(n,e+i-.52,t,s+.48,.67,s+.48,K),E(n,e+i,t,s*.73,.66,s*.73,gi)}function et(n,e,t,i,s=1,r=32,o=N,a=1){ee(n,e,t,i,i,s,o,r,a)}function Ui(n,e,t,i,s,r=3,o=0,a=!1){o=o||Math.ceil(He*i/r),Y(n,e,t,0,()=>{ee(0,0,0,i,i+.63*s,s,xe,o,.52,!a),yt(o,i,()=>{let l=i*He/o*.54;E(0,s*.55,s*.34,l,s*.52,s*.75,N),re([-l/2,0,.13],[l/2,0,.13],[l/2,s*.62,s*.72],[-l/2,s*.62,s*.72],N)}),ee(0,s,0,i+s*.78,i+s*.78,.72,N,o,1,!a)})}function un(n,e,t,i,s,r,o={}){let{levels:a=2,flared:l=!0,n:c=i>11?40:i>5?24:14,top:h=0,base:u=!0,windowCount:f=Math.max(3,Math.round(i*.86)),tip:p=i*.89,lip:x=.86}=o;Y(n,e,t,0,()=>{let v=s-h,m=l?i*.127:0,d=i+m;ee(0,0,0,i,i,v,xe,c),u&&Yt(0,0,0,[[0,i*1.15],[s*.2,i*1.08],[s*.2+1.4,i]],N,c);let _=l?i*.18:1.2;l&&Ui(0,v-_,0,i,_,Math.min(2.7,i*.43)),h&&(ee(0,v,0,d,d,h,xe,c),yt(Math.max(4,Math.round(d*.85)),d-.014,()=>mt(0,v+h*.25,.03,Math.min(1.55,i*.23),h*.41)));for(let g=0;g<a;g++){let y=(g+.62)*v/(a+.34);yt(f,i,()=>mt(0,y,0,Math.min(2,i*.32),Math.min(4.8,i*.78,v/(a+1)*.53)))}et(0,s-.78,0,d+x*.67,.82,c),r&&(ee(0,s,0,d+x,.14,r,It,c),St(0,s+r-.1,0,p,Math.max(.19,i*.061)))})}function Da(n,e,t,i,s,r=0,o=!1,a=0){yt(t,n,()=>Ge(0,e,0,i,s,r,o),a)}function as(n,e,t){for(let i=0;i<4;i++){let s=i%2?e:n,r=(i%2?n:e)/2;Y(-he(i*Te)*r,0,ue(i*Te)*r,i*Te,()=>t(s,i))}}function Wu(n,e,t,i,s=3,r=4,o=8,a=1,l=!0){let c=n/t;for(let h=0;h<t;h++)for(let u=0;u<i;u++){let f=(h-(t-1)/2)*c,p=s+u*e/i;Ge(f,p,0,r,o,a,l)}}function Ao(n,e,t,i,s=13,r=6,o=!0){let a=n/i;for(let l=0;l<i;l++){let c=(l+.5)*a-n*.5;if(kt(c,e,t,a*.79,s-1.6,r,a,s,N,.95,!0,.58,10),l>0)for(let h of[-1,1]){let u=c-a*.5;E(u,e,t+h*r*.5,1.68,s-2.3,1.18,N),E(u,e+.1,t+h*r*.5,2.16,1.27,1.54,K),E(u,e+s-2.6,t+h*r*.5,1.85,.84,1.4,K),l%2===1&&As(u,e+s,t+h*r*.5,6.2,1.25)}}E(0,e+s,t,n,.85,r+.8,K),o&&nn(0,e+s+.84,t,n+.1,r+.63,r*.45)}function ls(n,e,t,i,s=N,r=56){let o=(a,[l,c])=>[n+l*ue(a),e+l*he(a),t+c];for(let a=0;a<r;a++){let l=He*a/r,c=He*(a+1)/r;for(let h=1;h<i.length;h++){let u=i[h-1],f=i[h];re(o(l,u),o(c,u),o(c,f),o(l,f),f[2]??s,f[3]??1)}}}function Xu(n,e,t,i=.94,s=.078){ee(n,e,t,s,s*.936,i,ga,14,.98);let r=e+i;ee(n,r-.047,t,s*.974,s*1.03,.054,ga,14,1.054);for(let a=0;a<3;a++){let l=n*.76+a*2.4+t*.49,c=n+s*ue(l)*.961,h=t+s*he(l)*.961,u=s*(1.77+.97*he(l*3.17));ee(c,r-u,h,s*.113,s*.206,u,ga,5,1.08)}ee(n,r,t,s*.114,s*.092,.098,me,5);let o=[];for(let[a,l]of[[0,.11],[.19,.66],[.38,.75],[.62,.49],[.83,.185],[1,.017]]){let c=[],h=.048*a*a*he(n*5.13+t*.76+3*a);for(let u=0;u<7;u++){let f=He*u/7;c.push(mi([n+h+s*l*ue(f),r+.036+a*.403,t+s*l*he(f)+.038*a*a],[ue(f),.33,he(f)],a,l,Fc,1,1,1))}if(o.length)for(let u=0;u<7;u++)ts(o[u],c[u],c[(u+1)%7],o[(u+1)%7]);o=c}}function qc(n,e,t,i,s,r=de){let o=[];for(let a=0;a<i.length;a++){let[l,c,h=1]=i[a],u=[],[f,p]=i[Math.max(0,a-1)],[x,v]=i[Math.min(a+1,i.length-1)],m=Math.hypot(x-f,p-v),d=(p-v)/m,_=(x-f)/m;for(let g=0;g<=s;g++){let y=He*g/s,S=he(y),w=ue(y);u.push(mi([n+c*S,e+l,t+c*w],[S*_,d,w*_],y*.32,l,r,h,1,1)),g&&a&&ts(o[g-1],o[g],u[g],u[g-1])}o=u}}function jp(n,e,t){qc(n,e,t,[[0,.125],[.016,.128],[.044,.066],[.066,.031],[.195,.022],[.216,.044],[.24,.031],[.265,.036],[.294,.096],[.332,.138],[.429,.152],[.518,.153],[.538,.165],[.549,.154],[.541,.142,.84],[.345,.123,.58],[.314,.075,.49],[.31,0,.41]],18)}function u_(n){qc(n,2.31,0,[[0,.34],[.041,.36],[.074,.346],[.081,.284],[.152,.183],[.172,.115],[.213,.107],[.272,.164],[.33,.119],[.405,.088],[.483,.142],[.543,.288],[.57,.302],[.596,.287],[.562,.169],[.58,.143],[.712,.153],[.752,.185],[.772,.158],[.759,.109]],26)}function Jp(n,e,t){qc(n,e,t,[[0,.265],[.02,.338],[.066,.425],[.073,.463],[.088,.456],[.086,.392],[.051,.332],[.031,.288],[.031,0]],22,ga),qc(n,e,t,[[.086,.45],[.09,.439],[.089,.427]],22);let i=t>=0?1:-1;for(let s of[-1,1]){let r=n+.585*i*s;if(E(r,e,t+.149*i,.047,.03,.412,de),E(r,e+.003,t+.32*i,.065,.031,.084,de,.88),s===1){E(r,e+.006,t-.095*i,.096,.022,.106,de);for(let o=-1;o<=1;o++)E(r+.039*o,e+.01,t-.229*i,.018,.014,.205,de)}else E(r+.026*i,e+.006,t-.19*i,.083,.019,.36,de)}}function Zp(n,e,t,i,s){let r=t/2,o=.016,a=n-r,l=n+r;E(0,e-.216,n,i,.197,t,q,.982);let c=12,h=-i/2;for(let u=0;u<c;u++){let f=s*73.21+u*7.8,p=u===c-1?i/2:-i/2+(u+1+.26*he(f))*i/c,x=(.099+.2*((u*3+s)%5))*9.37,v=.371,m=x-v,d=x+v,_=(u+s)%2?.314:.609,g=11.6*_,y=11.6*(_+(_<.5?.129:.201)),S=h+.006,w=p-.006,b=1.09+.09*ue(f*11),C=(M,T,P,F,I,D)=>re([S,P,M],[S,F,T],[w,F,T],[w,P,M],q,D,I,1,1);C(a+o,l-o,e,e,[m,g,d,g,d,y,m,y],b),C(a,a+o,e-.019,e,[m-.017,g,m,g,m,y,m-.017,y],b*.87),C(l-o,l,e,e-.019,[d,g,d+.017,g,d+.017,y,d,y],b*.87),h=p}}function f_(n){Y(9,0,n,0,()=>{let i=103.32000000000001,s=10+Math.round(n*.57);for(let r=-2;r<=2;r++)Zp(r*.62,2.31,.61,i,s+r);E(0,1.82,0,i,.34,2.73,q,.88);for(let r=-6;r<=6;r++){let o=r*8.48;E(o,0,0,.54,.27,2.87,q,.89),E(o,.27,0,.46,1.63,1.11,q);for(let a of[-1,1])W([o,.35,0],[o,1.84,1.21*a],.35,.32,q),E(o,0,2.25*a,.42,1.36,.71,q)}for(let r of[-1,1])Zp(2.23*r,1.45,.98,i,s+r*2);for(let r=0;r<36;r++){let o=(r+.5-18)*2.87;for(let a of[-1,1])Jp(o,2.308,.932*a),jp(o+.78*a,2.31,.512*a);r%4===2&&(u_(o),Xu(o,3.05,0,le(.73,1.46),.114))}})}function d_(){for(let n=0;n<4;n++)E(-58-n*.42,.37*n,0,16.71-n*.84,.386,33.67-n*.66,N);E(-55.13,3.71,0,3.61,.27,28.28,q),E(-54.53,1.49,0,.51,2.26,27.93,q);for(let n=-5;n<=5;n++)Y(-59,1.48,n*2.69,0,()=>{let e=n===0?7.23:4.87;E(0,1.36,0,2.07,.34,2.21,q),E(-1,1.33,0,.28,e-1.58,2.15,q),E(-.786,1.79,0,.24,e-2.56,1.72,Iu,.02);for(let t of[-1,1])E(-1,0,t,.28,e,.28,q),E(.91,0,t,.26,2.33,.26,q),E(.01,2.32,t,2.21,.22,.32,q),St(-1,e,t,1.31,.104,de),W([-1,e-.28,t],[-1,e+.61,0],.22,.29,q);Jp(3.72,2.51,0),jp(4.4,2.51,.71),n%2===0&&Xu(4.59,2.51,-.86,1.17),E(4.79,.1,0,.18,2,1.88,Iu,.05)});Y(-48.79,0,0,0,()=>{Yt(0,0,0,[[0,1.08],[.24,.89],[.43,.49],[2.64,.21],[2.92,.58],[3.65,.4]],de,12),E(0,3.73,0,1.49,.16,3.33,q);for(let n of[-1,1])for(let e=0;e<12;e++){let t=1.4+.15*e;W([.28,2.57-.025*e,.35*n],[.05,2.63+e*.162,t*n],.09,.148,de)}})}function p_(){tn(703);for(let n=0;n<156;n++){let e=le(-52,63),t=le(-14.3,14.3),i=le(14.5,39.5);Xu(e,i,t,le(.88,1.81),le(.085,.13))}for(let n of[-1,1])for(let e=0;e<10;e++){let t=-66.16+(e+1)*12.9525;Y(t,0,16.66*n,n>0?Ee:0,()=>{W([0,8.78,0],[0,11.46,2.39],.4,.59,me),E(0,11.15,1.63,.43,.47,3.02,me);for(let i of[-1,1])for(let s=0;s<5;s++){let r=i*(1.62+s*.43);W([0,11.16,1.75],[r,11.63+s*.47,1.37],.3,.29,de),W([r,11.63+s*.47,1.37],[r*.92,10+s*.62,1.45],.26,.21,de)}for(let i=0;i<6;i++)W([1.26*ue(i*He/6),8.38,2.86+he(i*He/6)*1.26],[0,11.6,2.86],.046,.052,me);Yt(0,7.67,2.86,[[0,.21],[.54,1.17],[.71,1.37],[.92,1.33]],de,14),Bc(0,8.55,2.86,1.18),Di(0,9.04,2.97,.78)})}}function Kp(){for(let n of[-12.26,-5.19,5.19,12.26])f_(n);d_(),p_(),Je("Great Hall \xB7 tables, benches, lectern & candlelight","interior")}var hi=15*.8635,us=20*.8635,qu=21.23,Si=-66.16,hs=Si+11*hi,In=54.18,Es=107.35,cs=hs-Si,Eo=(hs+Si)*.5;function m_(n,e,t){Y(n,e,t,0,()=>{E(0,0,0,2.73,2.76,2.73,N),E(0,2.47,0,3.94,.81,3.94,K);for(let i=0;i<4;i++)Y(0,0,0,i*Te,()=>{ee(1.29,3,1.29,.42,.39,5.15,N,8);for(let s of[3.37,7.22])et(1.29,s,1.29,.54,.42,8,N);lt(0,7.01,1.34,1.91,2.37,.44,K,.93,!0,6)});E(0,8.93,0,4,.59,4,N),E(0,9.5,0,4.44,.36,4.44,K),vi(0,9.82,0,3.91,3.91,10.88,N);for(let i=0;i<6;i++){let s=1.87-i*.287;for(let r of[-1,1])for(let o of[-1,1])E(s*r,10.38+i*1.68,s*o,.53,.41,.53,K)}St(0,19.22,0,4.92,.48,N)})}function nr(n,e,t,i,s,r,o){Ge(n,e,t,i,s,r,!0,o,!0,.27);let a=s-Math.min(s*.8,i*.82),l=t+.04+.72*Math.min(i*.14,1.1);for(let c of[-1,1]){let h=n+c*(i*.5+.41);E(h,e-.47,l-.257,.5,a+.25,.55,N),E(h,e+a-.244,l-.23,.67,.128,.712,N),E(h,e+a-.13,l-.21,.91,.27,.806,K)}}function g_(){E(2,-93,0,164,87.52,69.4),E(2,-5.59,0,165.87,7.61,72.99,N),E(2,1.94,0,166.46,1.49,73.5,Qe);for(let n of[-1,1])Y(2,0,36.24*n,n===1?0:Ee,()=>{E(0,.61,0,166,.87,2.12,N),E(0,1.36,.13,166.46,.38,2.56,K);for(let e=0;e<41;e++){let t=(e-20)*4.03;E(t,-13,-1.56,1.51,11.42,3.16,N);for(let i=0;i<4;i++)E(t,-5.2+1.23*i,-1.03+i*.35,2.19,1.25,2.29,N);if(!(n===1&&Math.abs(t+22.5)<14||t>73)){for(let i of[-1,1]){let s=t+i*1.01;kt(s,3.43,0,1.33,1.95,.61,2.02,2.16,N,.96,!0,.11,6),E(s,5.54,0,2.02,.35,1.04,K)}e%5===0&&Bt(t,3.39,-1,4.55,.46)}}});Y(-80.33,0,0,Te,()=>{E(0,3.41,0,72.43,.43,1.25,N);for(let n=0;n<36;n++)kt((n-17.5)*2,3.83,0,1.43,1.65,.86,2,1.81,N,1,!0,.09,6);E(0,5.55,0,72,.41,1.21,K)}),Y(-20.77,0,52*.8635,0,()=>{ee(0,-62,0,18.37,15.95,61,xe,48),ee(0,-1,0,15.95,15.43,11.61,xe,48),et(0,10.27,0,15.72,.57,48,N),ee(0,10.83,0,16.09,.45,20.57,It,48),ee(0,30.31,0,1.21,.29,2.78,st,18),St(0,32.42,0,9.12,.55),yt(6,15.94,()=>mt(0,4.26,-.19,1.08,3.84,-2)),yt(6,16.29,()=>mt(0,-9.32,-.02,1.03,3.73,-2),-.23),Y(0,0,-15.73,Ee,()=>hn(0,3.41,.15,3.42,5.38,1))}),Je("South terrace & pepperpot")}function x_(){E(Eo,-5,0,cs,5.15,42.17,Qe),E(Si-.96,0,0,2.06,In,42.46),E(hs+.96,0,0,2.06,In,42.46);for(let n of[-1,1]){let e=n*(qu+us)/2;E(Eo,0,e,cs,In,qu-us);let t=[Si-1.99,In,n*21.96],i=[hs+2,In,n*21.96],s=[hs+2,Es,0],r=[Si-1.99,Es,0];re(t,i,s,r,It,1,[0,0,cs+4,0,cs+4,57.47,0,57.47]),re([Si,In-.5,n*us],[hs,In-.5,n*us],[hs,Es-5,0],[Si,Es-5,0],q,.82),re(t,i,[hs+2,In-.38,n*16.9],[Si-2,In-.38,n*16.9],N);for(let o of[0,5.46,27.91,47.21]){let a=n*21.86*(1-o/(Es-In));E(Eo,In+o,a,cs+4,.31,.49,st)}Y(Eo,0,n*qu,n>0?0:Ee,()=>{for(let o of[1.23,52.76])E(0,o,.38,cs+3.9,.54,1.61,K);for(let o of[-1,1]){let a=o*(cs/2+1.95),l=n*4.5*hi+o*3.17;E((a+l)/2,29.93,.38,Math.abs(a-l),.54,1.61,K)}E(0,53.57,0,cs+4,1.13,2.74,N);for(let o=0;o<=11;o++){let a=(o-5.5)*hi;if(o!==(n===1?10:1)&&(sn(a,.1,.01,3.98,3.53,53.57,2),E(a,27.5,1.19,3.79,2.61,2.55,xe),m_(a,52.9,1.47)),o===11)continue;let l=a+hi/2,c=n===1?o:10-o;c<9?(nr(l,4.25,.06,5.11,22.05,2,le(.41,.99)),nr(l,32.46,.06,5.01,11.53,2,le(.39,.99))):c===9&&(nr(l+n*hi*.5,4.28,.06,10.41,25.61,4,.69),Ge(l+n*hi*.5,37.11,.06,5.21,6.27,2,!0,.46));for(let h=0;h<3;h++){let u=7.32+14.77*h;Mn(l,54.31+u,1.67-u*.413,3.32,6.18,4.65)}}for(let o=0;o<34;o++)E((o-16.5)*4.22,54.15,.09,2.42,2.51,1.48,N)})}for(let n of[-1,1])Y(n>0?hs+2.05:Si-2.05,0,0,-Te*n,()=>{re([-21.89,In-.31,0],[21.89,In-.31,0],[0,Es+.02,0],null,xe);for(let e of[-1,1]){W([e*22.01,In,.44],[0,Es+.85,.44],1.57,1.65,N);for(let t=0;t<16;t++){let i=(21.28-t*1.32)*e;E(i,In+3.21*t,.4,1.58,3.68,1.55,N),E(i,In+3.21*t+3.33,.49,1.74,.52,1.87,K)}}St(0,Es+.73,.34,7.96,.59),n<0&&nr(0,4,.12,24.47,44.38,6,.93),Ge(0,65,.17,5.72,13.54,2,!0,.67,!0);for(let e of[85,94])mt(0,e,.19,1.56,3.82)});E(Eo,Es-.25,0,cs+4,.76,1.33,K),et(0,97.79,0,4.09,13.69,8,N),yt(8,3.97,()=>Ge(0,106,.2,1.86,5.62,1,!0,.84)),ee(0,111.56,0,4.72,.17,18.6,It,8),St(0,129.97,0,5.41,.41),Je("Great Hall \xB7 dressed stone, three tiers of dormers & lantern")}function v_(){for(let n of[-1,1]){let e=[n*us,53.52,0];W(e,[0,102.42,0],1.07,1.32,q),W([n*(us-.73),53.41,0],[0,100.36,0],.77,.65,q),W([n*17.21,53.45,0],[n*9.07,53.45,0],1.05,.95,q),W([n*9.71,53.27,0],[n*9.71,74.49,0],.73,.93,q),ee(n*9.69,52.18,0,.11,.83,1.48,q,8);let i=[];for(let s=0;s<=8;s++){let r=s/8,o=[n*(17.37-7.54*(1-ue(r*Te))),44.38+8.94*he(r*Te),0],a=[n*(9.72*ue(r*Te)),53.84+15.53*he(r*Te),0],l=[n*17.03*(1-r),44.46+24.96*(2*r-r*r),0];if(s)for(let[c,h,u]of[[i[0],o,.51],[i[1],a,.64],[i[2],l,.78]])W(c,h,u,u,q);i=[o,a,l]}for(let s=0;s<4;s++){let r=11.61+s*1.15,o=99.7-r*2.75;o>54.1&&W([r*n,53.74,0],[r*n,o,0],.21,.21,q)}}for(let[n,e,t]of[[70.41,22.53,16],[85.08,12.62,10]]){W([-e/2,n,0],[e/2,n,0],1,.85,q);for(let i=0;i<=t;i++){let s=(i/t-.5)*e,r=Math.min(n+14.69,100.4-Math.abs(s)*2.74);r>n+.12&&E(s,n,0,.23,r-n,.31,q),i<t&&r>n+4&&lt(s+e/t/2,r-2.35,0,e/t-.22,2.13,.12,q,1,!0,6)}}}function __(){for(let n=0;n<=11;n++){let e=Si+hi*n;if(Y(e,0,0,Te,v_),n!==11)for(let t of[-1,1])Y(e+hi*.5,0,t*us,t>0?Ee:0,()=>{nr(0,3.94,.13,5.24,22.02,2,2.12+.08*(n%4)),nr(0,32.47,.13,5.12,11.87,2,2.1+.08*(n%4)),E(0,0,.21,hi,3.58,.49,q);for(let s=-4;s<=4;s++){let r=s*1.37;E(r,0,.5,.17,3.56,.21,q,.78),lt(r-.68,1,.53,1.04,2.03,.12,q,1.13)}for(let s of[.33,3.43,29.84,53.41])E(0,s,.38,hi,.55,.97,s>20?N:q);let i=hi*.5;E(i,0,.13,1.39,44.61,1.01,xe);for(let s of[-1,1])ee(i+.57*s,3.69,.68,.29,.29,40.34,N,8);for(let s of[3.72,29.64,43.69])E(i,s,.28,2.15,.86,2.01,K);for(let s of[44.3,69.94,84.16]){let r=Math.max(.53,(s-53.2)/2.73);lt(0,s,r,hi-1.08,8.16,.47,q,1,!0,14),E(0,s+8.02,r,hi,.46,.49,q)}})}for(let n of[-1,1]){Y(n<0?Si+.19:hs-.15,0,0,n*Te,()=>{re([-us,53.39,0],[us,53.39,0],[0,102.45,0],null,xe),n<0?nr(0,5.39,.05,23.44,43.82,6,2.47):(hn(0,0,.03,13.62,24,6),nr(0,28.38,.11,14.76,20.18,4,2.22));for(let e of[-1,1])E(e*14.79,0,.46,1.75,45,1.66,N),n<0&&hn(e*13.81,1.76,1.21,4.19,9.38,2);Ge(0,64,.05,5.77,14.17,2,!0,2.2,!0)});for(let e of[0,6,12,18,25,32,39,46]){let t=us*(1-e/48.66);E(Eo,In+e-.81,n*t,cs,.69,.83,q,1.27)}}Je("Great Hall \xB7 hammerbeam trusses & panelling","interior")}function $p(){tn(340),Y(ns,0,is,yn,()=>{g_(),Y(0,_i,0,0,()=>{x_(),__(),Kp()})})}function Cs(n,e,t,i=4.2,s=1.1){Y(n,e,t,0,()=>{Yt(0,0,0,[[0,s*.82],[.095,s*.82],[.145,s*.758],[.24,s*.736],[.287,s*.68,de,.77],[.346,s*.613],[.39,s*.527],[.53,s*.513],[.62,s*.442],[.674,s*.452,de],[.76,s*.328],[.799,s*.29],[i-.94,s*.221],[i-.879,s*.297,de,.67],[i-.79,s*.248],[i-.72,s*.248],[i-.56,s*.38],[i-.47,s*.395],[i-.411,s*.38,de],[i-.38,s*.28],[i-.28,s*.31],[i-.16,s*.687],[i,s*.934],[i+.069,s],[i+.117,s*1.032,de,.71],[i+.19,s],[i+.228,s*1.046],[i+.283,s*1.043,de,.76],[i+.29,s*.851]],me,16),Bc(0,i+.244,0,s);for(let r=0;r<12;r++){let o=r*Ee/6,a=he(o)*s,l=ue(o)*s;W([.33*a,i-.284,.33*l],[.689*a,i-.181,.689*l],.072,.074,de,.71),W([.689*a,i-.181,.689*l],[.95*a,i+.008,.95*l],.072,.074,de,.71),W([.284*a,.794,.284*l],[.211*a,i-.926,.211*l],.048,.049,me,1.71),ee(.612*a,.309,.612*l,.065,.033,.085,de,6,.88),!(r%2)&&(W([.939*a,i+.039,.939*l],[a,i+.54,l],.077,.077,me),Yt(a,i+.494,l,[[0,.049],[.047,.088],[.104,.054,me],[.16,.096],[.32,.004]],de,6,.78))}Di(0,i+.71,0,1.43)})}function Yu(n,e,t,i,s,r,o){let a=he(o*15.74),l=.061+a*.014,c=.982+.056*he(o*33.189),h=-1000.5-Math.abs(o);function u(p,x){let v=i*.5-x,m=r*.5-x;return[[n-v,e+p,t-m],[n-v,e+p,t+m],[n+v,e+p,t+m],[n+v,e+p,t-m]]}let f=u(0,.055);for(let[p,x,v]of[[.067,.012,.7],[.096,.026,.79],[.12,0,.94],[s-l,.006,1],[s,l,1.034]]){let m=u(p,x);for(let d=0;d<4;d++){let _=(d+1)%4;re(f[d],f[_],m[_],m[d],N,v*c,null,1,h)}f=m}re(...f,N,c,null,1,h)}function Qp(n,e,t){let i=t?13.52:9.67,s=8.16;Y(n,0,0,e===1?0:Ee,()=>{E(10,-38,0,20,38,16.55),E(9.9,-.46,0,20,.49,16.77,Qe);for(let r of[-1,1]){let o=(a,l)=>[i*(1-ue(a)),l,r*(s+i*(1-he(a)))];for(let a=0;a<15;a++){let l=a*Te/15,c=(a+1)*Te/15,h=o(l,0),u=o(c,0);re(h,u,[u[0],0,0],[h[0],0,0],Qe);let f=i*l,p=i*c;re(o(l,-38),o(c,-38),u,h,xe,1,[f,-38,p,-38,p,0,f,0],1,2*Ee*i),W(h,u,1.21,.65,N),W(o(l,1.52),o(c,1.52),1.07,2.91,N),W(o(l,3.01),o(c,3.01),1.259,.412,N,.68),Jn(h[0],h[2],u[0],u[2],x=>Yu(0,2.79,0,x-.014,.5,1.44,271+a)),a%3===0&&W(o(l,.12),o(l,3.18),1.14,1.24,N)}}})}function em(){Y(ns,0,is,yn,()=>{let n=17.5*.8635,e=16.62,t=427.5,i=t-10*n,s=t+10*n,r=i-n*.5,o=s+n*.5;for(let a=0;a<=20;a++){let l=i+a*n,c=n*.341,h=-18.12;for(let f of[-1,1])re([l-3.29,-184,f*9.5],[l+3.29,-184,f*9.5],[l+c/2,h,f*e/2],[l-c/2,h,f*e/2],xe),re([l+3.29*f,-184,-9.5],[l+3.29*f,-184,9.5],[l+c/2*f,h,e/2],[l+c/2*f,h,-e/2],xe,.86);if(E(l,h-.78,0,c+.82,.91,e+.69,N),E(l,h-.16,0,c+1.07,.35,e+.92,K),a===20)break;let u=l+n*.5;kt(u,h,0,n-c,5.06,e,n,8.68,xe,.94,!1,.73,16);for(let f of[-1,1])lt(u,h,f*(e*.5+.21),n-c+1.7,5.93,.57,N,1.06,!1,16,f*.17)}for(let a=0;a<42;a++){let l=r+(a+.5)*n*.5;kt(l,-9.5,0,4.96,8.12,e,n*.5,9.12,xe,.98,!1,.57,12);for(let c of[-1,1]){let h=c*e/2;E(l-n*.25,-4.4,h,3.12,.44,.74,N),E(l,-9.57,h,n*.5,.51,.76,K)}}for(let a of[r,s]){E(a+n*.25,-25.77,0,n*.5,16.31,e);for(let l of[-1,1])W([a,-33,l*7.9],[a+n*.5,-20,l*7.9],.78,.94,N)}E(t,-.98,0,347,1,e+.12,Qe);for(let a of[-1,1]){E(t,.021,a*6.34,318,.038,.76,N,.81),E(t,.022,a*5.92,318,.021,.118,me,.76);for(let l=-20;l<=20;l++){let c=t+l*n*.5;if(E(c,.06,a*6.34,.056,.011,.775,me,1.15),l%5===0){E(c,.06,a*6.34,1.87,.035,.693,me);for(let h=-3;h<=3;h++)E(c+h*.231,.094,a*6.34,.12,.029,.653,me,1.91)}}}for(let a of[-1,1])Y(t,0,a*8,a>0?0:Ee,()=>{E(0,-1.32,0,320,.47,1.78,K),E(0,-9.98,.14,302.6,.57,1.45,K),E(0,0,0,319,.49,1.45,N),E(0,2.78,0,319,.554,1.348,N,.784);let l=-159.5;for(let u=0;u<106;u++){let f=u===105?159.5:(u+1-53)*319/106+.255*he(4.31*u);Yu((l+f)*.5,2.78,0,f-l-.023,.61+.011*ue(u*4.71),1.46+.026*he(u*8.43),u+1),l=f}E(0,2.57,0,319,.24,1.08,N);let c=196,h=21*n/c;for(let u=0;u<c;u++){let f=(u+.5-c/2)*h;kt(f,.47,0,h*.689,1.92,.79,h,2.22,N,1,!0,.09,6)}for(let u of[-10.49,-9,-7,-5,-3,-1,1,3,5,7,9,10.49]){let f=u*n;E(f,-10,.12,2.24,13.39,1.62,xe);for(let p of[-9.6,-1.16])E(f,p,.12,2.82,.62,2.13,K);Yu(f,2.968,.12,2.82,.622,2.13,Math.round(512+u*5)),Cs(f,3.56,.07,3.69,.89)}});Qp(254,1,!1),Qp(601,-1,!0)}),Je("Viaduct \xB7 twenty spans & paired arcades")}function Yc(n,e,t=13.8){let i=n/e;for(let s of[-1,1])Y(0,0,s*t/2,s>0?0:Ee,()=>{let r=i*.788;for(let o=0;o<e;o++){let a=i*(o+.5)-n/2;kt(a,0,0,r,13.84,1.36,i,15.91,N,.92,!0,.43,12);let l=3.2;E(a,0,0,r,l,1.02,xe),E(a,l-.34,0,r+.15,.41,1.37,K);for(let c=-1;c<=1;c++){let h=a+r/3*c;lt(h,l,.06,r*.29,6.84,.301,K,1,!0,8,.09),lt(h,l,-.11,r*.29,6.84,.301,N,1,!0,8,-.09),c<1&&E(h+r/6,l,0,.41,5.61,.77,N)}for(let c of[-1,1])lt(a+c*r*.176,8.22,.14,r*.33,3.44,.34,K,1,!0,8),xt(a+c*r*.164,10.38,.18,.55,.31,N,12);if(xt(a,11.82,.06,.79,.51,K,16),o<e-1){let c=a+i*.5;E(c,0,.3,1.67,14.82,1.91,N);for(let[h,u,f]of[[0,2.54,1.39],[1.39,2.19,.48],[8.56,2.33,.51],[14.65,2.34,.91]])E(c,h,.31,u,f,u,K);ee(c,.71,-1,.59,.47,14.61,N,8),o%2===1&&s===1&&As(c,16.13,.11,8.66,1.78)}}E(0,14.93,0,n,.77,1.96,K),E(0,15.78,0,n,.55,2.18,N),E(0,16.19,0,n,.38,2.52,K)});E(0,15.61,0,n,.64,t,N),E(0,16.28,0,n,.23,t-.56,Qe);for(let s=0;s<=e;s++){let r=s*i-n/2;E(r,15.07,0,.75,.6,t,q);for(let o of[-1,1])W([r,11.85,o*(t*.5-.61)],[r,15.31,o*3.57],.36,.44,q)}}function y_(n){Y(239.67,0,18.2*n,0,()=>{for(let e of[-1,1])Y(e*9.26,0,0,-e*Te,()=>{kt(0,0,0,5.28,11.84,1.57,11.42,20.6,xe,1,!0,.67),mt(0,13.18,.87,1.28,4.39),re([-5.72,20.45,.83],[5.72,20.45,.83],[0,31.49,.83],null,xe),E(0,18.78,.88,1.33,5.87,.72,N);for(let t of[-1,1])W([t*5.97,20.41,1.01],[0,32.1,1.01],.74,.91,K),sn(t*4.68,0,.84,1.76,1.25,19.73,3,5);St(0,31.51,1.01,5.44,.43,N)}),Y(0,0,5.07*e,e===1?0:Ee,()=>{kt(0,0,0,10,14.29,1.26,17.1,19.9,xe,1,!0,.81),lt(0,0,.96,10.57,14.74,.76,K,.97,!0,16,.18),E(0,19.39,.41,18.53,.83,1.58,K);for(let t of[-1,1])ee(5.57*t,0,.91,.49,.49,6.17,N,10),E(5.57*t,5.2,.91,1.4,.59,1.31,K)});nn(0,20.05,0,19.53,12.18,11.7);for(let e of[-1,1])Cs(231.3-239.67,0,e*6.44,5.52,.87)})}function tm(){Y(ns,0,is,yn,()=>{E(162,-91,0,184,89,147.21),E(162,-2.3,0,184.6,1.94,148.07,N),E(162,-.45,0,184.68,.45,148.23,Qe),E(165.55,.002,0,126.2,.019,90.58,np);let n=(53+7/12)*.8635,e=(22+2/12)*.8635;for(let i of[-1,1]){for(let s of[-1,1]){let r=165.56+i*(e+n)/2,o=(i<0?32.75:33+4/12)*.8635,a=s*(i<0?12.38:12+8/12)*.8635,l=r-n/2,c=r+n/2,h=a+o*s,u=[[l,a],[c,a],[c,h],...i===-1&&s===-1?[[l+7.23,h],[l,h+7.92]]:[[l,h]]];for(let f=0;f<u.length;f++){let[p,x]=u[f],[v,m]=u[(f+1)%u.length];re([p,.044,x],[v,.044,m],[r,.044,(h+a)*.5],null,ip),W([p,.041,x],[v,.041,m],.277,.071,N,.9)}}for(let s=0;s<73;s++)E(103.38+s*1.727,.018,i*46.082,1.683,.038,1.726,N,.83+s%5*.022);for(let s=-26;s<=26;s++)E(165.55+i*63.93,.017,s*1.727,1.72,.037,1.69,N,.81+s%3*.022)}let t=_i/11;for(let i=0;i<10;i++){let s=(i+1)*t,r=(43+8/12-2*i)*.8635,o=93.9+(9.5-i)*.8635;E(o,0,0,.8635+.01,s,r,N),E(o+.8635/2,s-.097,0,.11,.12,r+.09,K)}E(93.85,0,0,.37,10*t,20.79,N),E(88,10*t-.042,0,.19,t+.05,13.98,K),Y(163.84,0,59.29,0,()=>Yc(158.21,15)),Y(177.17,0,-59.29,Ee,()=>Yc(123.5,12));for(let i of[-1,1]){Y(239.7,0,38.26*i,Te,()=>Yc(29.74,3,13.91)),y_(i),Y(86.5,0,37.86*i,Te,()=>Yc(i===1?29.01:25.81,3,12.88));for(let s=0;s<5;s++){let r=119.9+s*23.3;Bt(r,0,50.11*i,6.12,.54)}for(let s of[27,49])Bt(230,0,i*s,5.22,.54);for(let s of[85.3,242.67])As(s,16.21,i*66.19,12.87,2.39)}for(let i of[-1,1])Y(162,0,73.64*i,i===1?0:Ee,()=>{for(let s=0;s<49;s++){let r=(s-24)*3.737;E(r,-5.36,.16,1.79,3.47,1.68,N),E(r,-3.78,.44,2.12,1.6,1.78,K),!(i===1&&Math.abs(r-77.3)<5||i===-1&&r>45)&&(E(r,0,.04,3.74,1.62,1.46,N),E(r,1.61,.05,3.21,1.71,1.55,N),E(r,3.27,.05,3.26,.24,1.63,K))}E(0,-7,.24,183,.69,1.43,N);for(let s=-3;s<=3;s++)sn(s*26,-70,.04,3.71,3.19,62.91,2)});for(let i of[-1,1])Y(253.94,0,i*44.78,-Te,()=>{E(0,0,0,58,1.58,1.41,N);for(let s=0;s<16;s++)E((s-7.5)*3.62,1.55,0,3.26,1.91,1.47,N)}),Cs(239.3+i*4.48,0,73.42,5.31,.92)}),Je("Main courtyard \xB7 tracery, paired gatehouses & terraces")}function Na(n,e,t,i,s=12,r=!1){xt(n,e,t,i,0,gi,48),xt(n,e,t+.08,i,i*.89,K,48),xt(n,e,t+.15,i*.85,i*.806,de,48);for(let o=0;o<s;o++){let a=o*He/s,l=ue(a),c=he(a);r?W([n+l*i*.65,e+c*i*.65,t+.22],[n+l*i*.78,e+c*i*.78,t+.22],i*.04,.17,de):(xt(n+i*.61*l,e+i*.61*c,t+.16,i*.177,0,es,14,.91),xt(n+i*.61*l,e+i*.61*c,t+.18,i*.186,i*.15,N,14),W([n+l*i*.23,e+c*i*.23,t+.21],[n+l*i*.45,e+c*i*.45,t+.21],.21,.2,N))}if(xt(n,e,t+.2,i*.33,i*.276,de,28),r)for(let o of[.84,2.71])W([n-i*.14*ue(o),e-i*.14*he(o),t+.4],[n+i*.67*ue(o),e+i*.67*he(o),t+.4],i*.04,.23,de);xt(n,e,t+.55,.12*i,0,de,16)}function M_(){Y(ns,0,is,yn,()=>{Y(78.36,0,0,-Te,()=>{hn(0,_i,.05,10.56,19.67,2),E(0,-.24,15.54*.5,24,_i-.07,15.54,Qe),E(0,_i-.46,4.813,16,.46,9.626,Qe);for(let[e,t,i,s]of[[9.58,0,14.1,28],[10.42,9.58,14.9,28],[11.37,10.42,15.94,28],[12.46,11.37,17.68,28],[13.86,12.46,19.01,28],[15.54,13.86,20.78,28]]){let r=16.3+i*.495;kt(0,0,(t+e)*.5,i,r,e-t,s,40.53,xe,.91,!0,0,22),lt(0,0,e+.018,i,r,.46,N,.84,!0,22,.23),lt(0,0,e+.052,i+.77,r+.37,.32,K,1,!0,22,.15);for(let o of[-1,1]){let a=o*(i*.5+.33);ee(a,0,e+.12,.32,.32,r-.84*i,N,10);for(let[l,c,h]of[[.06,.69,3.02],[3.07,.55,.5],[r-.84*i-.57,.55,.59]])et(a,l,e+.12,c,h,8,K)}}for(let e of[-1,1]){E(e*19.12,0,5.98,10.46,40.32,11.95);for(let t of[2.36,7.85]){let i=e*6.78;E(i,3.27,t,.93,.67,1.77,N),ee(i,3.86,t,.41,.41,10.41,N,10),et(i,13.92,t,.59,.72,10,N)}Bt(e*6.03,_i,4.96,5.58,.597)}nn(0,39.91,6.47,49.87,18.73,17,6.96)}),Y(93.9,0,0,-Te,()=>{Na(0,30.86,.4,3.49,12,!0);for(let n of[-1,1]){Bt(n*13.45,0,4.24,8.06,.84),sn(n*12.39,0,0,3.57,3,39.6,3,13),Ge(n*17.55,9,-3.51,4,20,1),W([12.6*n,33,1],[0,58,1],1.37,1.35,N);for(let e=0;e<9;e++)E(n*(12-e*1.4),33+e*2.76,.19,1.55,3.62,1.08,N)}re([-12,34.1,.26],[12,34.1,.26],[0,57.5,.26],null,xe),Na(0,44,.39,4.68),St(0,57.5,1,8,.59);for(let n of[-1,1])un(n*23,0,-5.31,2.94,41,18,{levels:3})})}),Je("Entrance Hall")}function b_(){Y(838,0,733,0,()=>{ee(0,-99,0,39.7+6,39.7,91,xe,96,1,!1),ee(0,-8,0,39.7,39.7,164,xe,96,1,!1),Yt(0,0,0,[[59,39.66],[60,41.3],[61.3,41.3],[61.8,39.64],[63,39.64],[63.55,40.6],[64.27,40.6],[64.6,39.7]],N,96),yt(64,39.7,()=>E(0,60.8,1.16,1.82,.78,1.3,N,.8));for(let t=0;t<10;t++){let i=t===3?71:t===0?25:27+t*13;yt(26,39.7,s=>{t===1||t===2||(t===0||t===3)&&s%2||mt(0,i,.045,t===0?2.75:1.82,t===0?7:4.65)},.14)}Ui(0,154,0,39.7,6.7,3.9,64,!0),ee(0,160.5,0,44.78,44.78,27,xe,96,1,!1),yt(28,44.76,()=>mt(0,169,.04,2.05,4.6)),Yt(0,0,0,[[185,44.78],[186,45.4],[186.9,45.4],[187.6,46.6],[188.8,46.6]],N,96),ee(0,188.55,0,48.25,.79,138.45,It,96,.94,!1);for(let t=0;t<10;t++){let i=194+t*11.43,s=48.25-(i-188.55)*.343,r=3.66-t*.154;yt(8,s+.49,()=>Mn(0,i,.1,r,r*1.58,r*1.27),-.4)}ee(0,314,0,5.3,1.4,15,st,48),St(0,325,0,39,1.57),Y(0,361.41,0,-.55,()=>{W([-4.34,0,0],[4.48,0,0],.15,.15,de);for(let t of[-1,1])W([-4.39,0,0],[-2.56,1.17*t,0],.19,.16,de),re([1.76,0,0],[2.88,1.19*t,0],[4.42,.94*t,0],[3.79,0,0],st);xt(-.98,0,0,.78,.52,de,20)}),Y(0,0,0,1.89,()=>{ee(0,204,26.03,9.48,9.19,59.86,xe,40),et(0,262.36,26.03,9.49,1.68,40,N),ee(0,264.03,26.03,9.78,.14,21.88,It,40),St(0,285.46,26.03,4.27,.31),t();for(let i=-1;i<=1;i++)Y(i*6.65,i?239.71:248.17,i?32.38:36.9,0,()=>{let s=i?4.49:4.73,r=i?25.31:25.63;Yt(0,0,0,[[0,.12],[1.64,.88],[2,1.31],[2.37,1.13],[3.61,2.45],[3.88,2.79],[4.31,2.54],[5.69,s],[6.11,s+.22],[6.47,s]],N,24),ee(0,6.43,0,s,s,r,xe,32);for(let o of[7.42,7.96,19.75,6.41+r-1.49])et(0,o,0,s+.16,.27,32,N);yt(8,s,(o,a)=>{ue(a)<-.26||(mt(0,11,.083,1.39,5.14),Ge(0,21.5,.02,1.62,5.81,1,!0,o%3===0?.77:.12))}),Ui(0,r+5.4,0,s,1.21,1.41,22),ee(0,r+7.3,0,s+1.14,.14,i?13.86:16.02,It,32),St(0,r+(i?21.08:23.15),0,4.91,.27)});function t(){Y(0,0,26.03,0,()=>yt(14,9.3,(i,s)=>{if(!(ue(s)<.17))for(let r of[239,249])mt(0,r,.052,1.33,4.47)}))}})}),Je("Grand Staircase Tower & Headmaster\u2019s Office")}function nm(){tn(183),$p(),tn(183),M_(),b_(),tm(),em()}function Fa(n,e,t,i,s=0){Jn(n,e,t,i,r=>{E(0,s,0,r,2.84,1.15,N),E(0,s+2.81,0,r+.16,.34,1.54,K),E(0,s-.88,0,r,.88,1.85,K);let o=Math.round(r/3.44);for(let a=0;a<o;a++){let l=r*((a+.5)/o-.5);lt(l,s+.13,.63,r/o*.69,2.28,.26,K,.93,!1,8,.11),E(l,s-3.45,.37,.89,2.66,1.74,N),E(l,s-2,.67,1.44,.97,1.55,K)}})}function S_(n,e,t=5.18){ee(n,-86,e,t+2.36,t,72,xe,24),ee(n,-14,e,t,t,14,xe,24),et(n,-8.23,e,t+.18,.61,24),et(n,-2,e,t+.52,1.37,24),et(n,-.63,e,t+.76,.69,24,Qe);for(let i=-2;i<=2;i++)Y(n,0,e,i*Ee/5,()=>mt(0,-6.46,t+.08,1.18,3.55,-2))}function im(){let n=18*.8635,e=581.14,t=574.23;E(939,-104,566.22,134.68,103.41,29.84,xe),E(939,-.59,566.22,134.68,.59,29.84,Qe);for(let o=0;o<6;o++)E(939,0,569.46-1.06*o,24.8-.32*o,.36*(o+1),1.14,N),E(939,.36*(o+1)-.14,570.01-1.06*o,24.93-.32*o,.15,.22,K);ee(939,-103,t,n*.67,n*.56,68,xe,48),Yt(939,0,t,[[-35,.56*n],[-30,.58*n],[-27,.62*n],[-16,.97*n],[-15,n],[-.56,n]],xe,48),et(939,-.67,t,n+.06,.69,48,Qe);for(let o of[-16,-15,-4.58,-2.98,-1.04])et(939,o,t,n+(o===-16?.08:.57),.61,48);let i=Math.acos((e-t)/n),s=n*he(i);for(let o=0;o<14;o++){let a=i*(o/7-1),l=a+i/7;Fa(939+he(a)*n,t+ue(a)*n,939+he(l)*n,t+ue(l)*n),o%2===0&&Y(939,0,t,-(a+l)/2,()=>mt(0,-12.22,n+.05,1.36,4.51,-2))}for(let o of[-1,1]){let a=939+o*67;S_(a,e),Fa(939+o*s,e,a,e),Cs(a,0,e,5.72,1.04),Cs(939+o*s,0,e,5,.82);for(let l=0;l<3;l++){let c=939+o*(20.4+l*16.5);E(c,-91,e,3.4,87.96,3.22,N);for(let h of[-25,-5])E(c,h,e,4.31,1.03,4.07,K)}}Fa(1006,e,1006,568);let r=(155+10/12-184.5)*.8635;E(839,-73,614,15.91,73+r,38,xe),E(839,r-.28,614,16,.33,38,Qe),Y(839.05,r,615,-Te,()=>hn(0,0,0,5.73,12.74,3)),Fa(846.6,607,846.6,632,r),Fa(846.6,632,838.8,632,r),Jn(842,604,873.3,577,o=>{let l=o/42,c=-r/42;kt(0,-84,0,o*.78,54,7.47,o,84+r,xe,.86,!1,.82,18);for(let h=0;h<42;h++){let u=r+(h+1)*c,f=-o*.5+l*(h+.5);E(f,r-.12,0,l+.012,u-r+.12,7.5,xe),E(f,u-.32,0,l+.15,.33,7.6,N);for(let p of[-1,1])E(f,u-.5,p*3.62,l+.02,3.02,1.04,N)}for(let h of[-1,1])for(let u of[-1.5,2.52])W([-o*.5,r+u,h*3.62],[o*.5,u,h*3.62],1.45,.51,K)}),Je("E and F \xB7 stepped link, terrace & lookout")}function sm(n,e,t,i){Y(n,e,t,i,()=>{for(let h=0;h<3;h++)Y(0,0,0,h*He/3,()=>{W([0,.16,2.53],[0,4,.49],.26,.35,q),W([0,1.27,1.98],[0,1.44,0],.12,.13,de),ee(0,0,2.53,.26,.15,.37,de,8)});Yt(0,0,0,[[1.25,.21],[3.24,.23],[3.43,.72],[3.56,.75],[3.78,.41],[4.03,.49],[4.28,.49],[4.39,.37],[5.33,.24]],de,18);for(let h of[-1,1])Y(.8*h,5.74,0,-h*Te,()=>{W([0,-1.58,-.42],[0,0,0],.21,.28,de),ls(0,0,0,[[1.18,0],[1.17,.16],[.99,.21],[.98,-.08]],de,36),ls(0,0,0,[[.395,0],[.31,.37],[.08,.39]],de,24);for(let u=0;u<8;u++)W([0,0,.11],[1.08*ue(u*Ee/4),1.08*he(u*Ee/4),.11],.076,.06,de);W([0,0,.23],[0,0,-.81],.25,.25,me)});let s=.389,r=[0,he(s),ue(s)],o=[1,0,0],a=[0,ue(s),-he(s)],l=(h,u,f)=>wr(wr(wr([0,5.74,0],Ar(r,h)),Ar(o,u)),Ar(a,f));function c(h,u,f,p,x,v=0){for(let m=0;m<24;m++){let d=(_,g,y)=>l(_,ue(y*He/24)*g,v+he(y*He/24)*g);re(d(h,f,m),d(h,f,m+1),d(u,p,m+1),d(u,p,m),x)}}c(-5.83,-3.12,.144,.251,de),c(-3.23,5.87,.446,.645,st);for(let h of[-3.25,-2.79,-.62,.41,4.64,5.22,5.61]){let u=.59+.021*(h+3.26);c(h-.06,h,u-.14,u,de),c(h,h+.17,u,u,de),c(h+.17,h+.25,u,u-.14,de)}c(5.76,6.55,.743,.825,de),c(6.55,6.7,.825,.68,me),c(6.7,6.34,.68,.64,de),c(6.34,6.4,.64,0,vo),c(-6.12,-5.73,.26,.26,me),c(-6.12,-6.19,.26,.012,gi);for(let h of[-1,1])W(l(1.83+h,0,.47),l(1.83+h,0,1.02),.09,.12,de);c(.21,3.38,.1,.162,de,1.03),c(3.38,3.47,.162,.01,gi,1.03)})}function w_(){let i=[[26.74,224],[26.74,235],[0,322],[-26.74,235],[-26.74,224]],s=Array.from({length:96},(l,c)=>c*He/96);for(let[l,c]of i)s.push((Qi(c-246,l)+He)%He);let r=[...new Set(s)].sort((l,c)=>l-c),o=(l,c,h)=>[ue(l)*c,246+he(l)*c,h];function a(l,c){let h=he(l),u=Math.abs(ue(l)),f=h+u*87/26.74,p=Math.min(26.74/u,h<0?-22/h:1e3,f>0?76/f:1e3);return o(l,p,c)}for(let l=0;l<r.length;l++){let c=r[l],h=r[(l+1)%r.length];if(!(h-c<1e-6&&h>c)){for(let u of[28.49,28.49-2.93])re(o(c,13.45,u),a(c,u),a(h,u),o(h,13.45,u),xe,u===28.49?1:.63);re(o(c,13.45,28.49),o(h,13.45,28.49),o(h,13.45,28.49-2.93),o(c,13.45,28.49-2.93),N,l%3===1?.79:.66)}}ls(0,246,28.49,[[15.04,-.07],[15.03,.49],[14.64,.85],[14.49,1.16],[14.05,1.16],[13.84,.92],[13.49,.89],[13.43,0,me,.66]],N,96),ls(0,246,28.49-2.93,[[14.61,0],[14.45,-.71],[13.64,-.71],[13.41,0]],q,96);for(let l=0;l<48;l++){let c=(l+.5)*He/48;W(o(c,14.12,28.49+1.18),o(c,14.58,28.49+1.18),.062,.071,me),W(o(c,13.462,28.49+.76),o(c,13.462,28.49-2.94),.04,.035,me)}}function T_(){let e=(t,i,s)=>[ue(t)*s,i,-3.36-he(t)*s];for(let t=0;t<36;t++){let i=t*Ee/36,s=(t+1)*Ee/36;re(e(i,226.55,30.23),e(s,226.55,30.23),e(s,237.35,30.23),e(i,237.35,30.23),xe),re(e(i,237.18,31.82),e(s,237.18,31.82),e(s,319,.15),e(i,319,.15),It,.99,[t*3.31,0,t*3.31+3.31,0,t*3.31+3.31,88,t*3.31,88])}for(let t of[-1,1])re([t*31.82,237.18,-3.36],[t*27.21,235,28.42],[t*.22,322,28.42],[t*.15,319,-3.36],It,.93,[0,0,31.8,0,31.8,91,0,88]),re([t*30.23,226.55,-3.36],[t*26.74,224,28.49],[t*26.74,235,28.49],[t*30.23,237.35,-3.36],xe),W([t*30.13,236.82,-3.36],[t*26.86,234.7,28.45],1.27,1.62,N),W([t*26.28,225.76,-3.4],[t*26.74,224.1,28.45],2.66,1.68,N);W([0,319,-3.36],[0,322,28.89],1.61,1.22,st);for(let t=0;t<=3;t++){let i=23.72-8.37*t;for(let s of[-1,1])W([s*25,231,i],[0,308,i],1.23,1.06,q),W([s*23.4,235,i],[s*8.29,263,i],.71,.71,q),W([0,258,i],[s*12,268,i],.74,.73,q),W([s*17.71,259.8,i],[s*17.71,259.8,i-8.37],.76,.74,q);E(0,262.86,i,35.7,.81,1.3,q),E(0,257,i,.87,39,.99,q)}E(0,229.8,11.64,51.77,1.97,33.02,N);for(let t=-12;t<=12;t++)E(t*2.01,231.76,10,1.985,.16,30.99,q,1.16);E(0,231.87,-2.16,53,9,1.5,q,.45);for(let t of[-1.41,-2.91])re([-26.5,240.87,t],[26.5,240.87,t],[0,317.5,t],null,q,.45);for(let t=-2;t<=2;t++){lt(t*10.6,232.1,-1.26,9.4,21,.84,q,1.12,!0,12,.37),E(t*9.84+4.92,232,-.88,1.2,76-Math.abs(t*9.84+4.92)*2.72,1.1,q);for(let i=0;i<2;i++)mt(t*10.6-1.7+i*3.4,240,-1.26,1.56,7.53,t===0?.74:.18)}for(let t of[-1,1])Bt(t*10.72,231.94,18.24,6.28,.53),E(t*16.1,231.91,10,3.6,2.74,15,q);for(let t=-5;t<=5;t++)ee(t*1.57,231.92,25.13,.092,.082,3.92,me,8);for(let t of[233.3,235.81])E(0,t,25.13,16.3,.15,.17,t<234?me:de);sm(1.6,231.94,17.52,.47)}function rm(){T_(),w_()}function om(){Y(19,0,-15,0,()=>{ee(0,135,0,.76,16.73,16,N,36),ee(0,151,0,16.73,16.73,77,xe,36);for(let t=0;t<4;t++)yt(13,16.77,(i,s)=>{(he(s)<0||ue(s)<0)&&mt(0,165+t*14,.045,1.6,4)});Ui(0,222,0,16.71,5.16,2.18),et(0,227,0,20.8,4,40),et(0,231,0,21.2,.94,40),et(0,231.95,0,20.34,.18,40,Qe),sm(12.3,232.13,-5.18,1.96);let n=18.87,e=2*n*Math.tan(Ee/8);yt(8,n,(t,i)=>{kt(0,231.86,0,e-3.37,16.34,1.94,e,18.66,N,1,!0,.46,14),lt(0,232.01,1.21,e-4.39,15.82,.41,K,.79,!0,18,.39);for(let s of[-1,1]){for(let r=0;r<2;r++)ee(s*(5.68+r*.72),232.03,1.35,.31,.26,6.67,N,10),ee(s*(5.68+r*.72),238.11,1.35,.29,.61,.57,K,10);W([s*7.47,241.5,1.09],[0,252.61,1.07],.79,.8,N)}if(As(e/2,248,.49,15,1.65),t===3||t===4||t===6||t===7){E(0,231.65,2.25,10.91,.49,5.74,N);for(let s of[-1,1]){W([s*3.21,227,1.06],[s*3.21,231.74,4.77],.77,.86,N);for(let r=0;r<=3;r++){let o=s*5.27*r/3;ee(o,232.11,5.03,.076,.072,3.17,me,8),ee(o,235.26,5.03,.14,.11,.24,de,8)}for(let r of[233.31,234.22,235.25])W([0,r,5.03],[s*5.32,r,5.03],.109,.105,me),W([s*5.32,r,5.03],[s*5.32,r,1.02],.111,.109,me)}}}),Y(0,0,0,-3*Ee/4,()=>{Y(0,0,22.3,Te,()=>{kt(0,225.38,0,7.98,5.63,4.2,10,6.51,xe,1,!1,.44),E(0,231.87,0,10,.35,4.41,Qe);for(let t of[-1,1]){E(0,232.19,2.11*t,10,1.81,.73,N);for(let i=-2;i<=2;i++)E(i*2,234,2.11*t,1.31,1.29,.77,K)}}),Y(0,232.19,24.23,Ee,()=>hn(0,0,.04,3.41,8.6,2))}),Di(0,239,0,1.57),et(0,250,0,20.54,1.26,36),ee(0,251,0,21.3,.26,57,It,36),yt(8,18.76,()=>Mn(0,259,.28,4.22,8.2,5.12)),St(0,307,0,14,.7)})}function A_(n,e){Y(n,0,e,0,()=>{ee(0,-135,0,23,13.25,131,xe,36),ee(0,-4,0,13.25,13.25,73,xe,36);for(let t of[-5,16.5,38.5,60,65.5])Yt(0,t,0,[[-.5,13.24],[0,14],[.85,14],[1.17,13.24]],N,36);Da(13.25,24,10,2.6,5.9,0,!0,.15),Da(13.25,45,10,2.6,5.9,0,!0,.15),Ui(0,67,0,13.33,4.5,2.51),et(0,71.26,0,16.87,12.7,40,xe),yt(16,16.87,()=>mt(0,75,.03,1.9,3.5)),et(0,83.6,0,17.7,1.04,40,N),ee(0,84.5,0,18.1,.27,46.5,It,40),yt(6,16.6,()=>Mn(0,87,.04,3.34,6.1,4.7)),St(0,130,0,13.3,.8)})}function E_(){Y(939,0,537,0,()=>{E(0,-103,0,134,102.8,40),E(0,0,0,135,53,40),nn(0,52.72,0,137,43,17.5,17),E(0,70,0,104,.87,1.53,K);for(let n of[-1,1])Y(0,0,n*20,n>0?0:Ee,()=>{for(let e of[-41,-27,27,41]){sn(e,-5,0,4,4.3,58,3,14);for(let t of[-1,1])Ge(e+t*4.12,13,.12,3,34,1)}for(let e of[11.6,34,52])E(0,e,.12,104,.97,2,N);E(0,-7,3,37.5,61,6.4),hn(0,n===1?2.17:0,6.24,13.75,21.7,5,!0);for(let e of[-4.5,4.5])Ge(e,28,6.21,6.6,16,2,!0);E(0,25.25,6.29,34,.82,1.82,N),E(0,48.5,6.28,32,1.5,1.86,N);for(let e of[-16,16])Bt(e*.76,0,10,6.8,.9),sn(e,-6,6,5.7,4.4,59,3),un(e,50,8,2.45,5,17,{n:8,levels:0,flared:!1});Y(0,0,-9.8,Te,()=>nn(0,50,0,33,30,21)),re([-15,50,6.8],[15,50,6.8],[0,71,6.8],null,xe),Na(0,57,6.91,4.28);for(let e of[-1,1])W([e*15.6,50,6.98],[0,72,6.98],1.33,1.36,N);St(0,71.41,6.91,9.3,.47)});for(let n of[-1,1])A_(67*n,20),un(67*n,-39,-19,9.5,95,39,{top:9,levels:5})}),Je("Viaduct Entrance \xB7 twin drums and west door"),im()}function lm(n,e,t,i,s){Y(n,0,e,0,()=>{let r=i/2,o=s?110:82;E(0,t,0,i,27,i),E(0,t-.2,0,i+2,1.7,i+2,N),E(0,t+26,0,i+1.1,1.4,i+1.1,N),vi(0,t+27,0,i+.8,i+.8,o),St(0,t+26+o,0,13,.64),as(i,i,(a,l)=>{let c=i*.237;if(re([-c,t+23,.08],[c,t+23,.08],[0,t+44,.08],null,xe),Ge(0,t+4,.23,i*.318,28,s?3:2,!0,s?.76:-2,!0),!s)for(let h=0;h<10;h++)E(0,t+6+h*1.85,.66,i*.291,.46,1.02,q);for(let h of[-1,1])W([h*(c+.32),t+23,.64],[0,t+44.8,.64],.76,1.1,N),sn((c+.42)*h,t,0,1.96,1.4,24,3,6),W([h*r,t+27,0],[0,t+27+o,-r],.49,.49,st);Mn(0,t+54,-r*27/o+.29,5.97,11.77,4),s&&Mn(0,t+88,-r*61/o+.31,3.91,8.73,3.8)});for(let a of[-1,1])for(let l of[-1,1]){let c=a*(r-2.51),h=l*(r-2.51);un(c,t+1,h,4.29,29,s?40:29,{n:8,flared:!1,levels:3,tip:6})}})}function C_(){Y(938,0,457,0,()=>{E(0,-59,0,46,178,46);for(let n of[45,63,89,117])E(0,n,0,47.65,1.4,47.65,N);as(46,46,n=>{for(let e=-1;e<=1;e++){for(let t=0;t<3;t++)mt(e*11,55+t*20,.05,2.33,5.15);Ge(e*10,101,.05,2.85,8,1)}for(let e of[-1,1])sn(e*21,-18,.02,4.06,2.62,136,5)})}),lm(938,457,119,46,!0),Je("Central Tower")}function am(n,e){Y(n,0,e,0,()=>{E(0,-79,0,35,193,35);for(let t of[-2,19,48,65,82,99,107,112])E(0,t,0,36.7,1.09,36.7,N);as(35,35,t=>{for(let i of[-1,1])sn(i*15,-23,0,4.3,3.24,138,6),Ge(i*6.2,4,.1,5.3,11,1,!1);Ge(0,27,.1,5.9,13,1,!0),Ge(0,52,.1,4.3,10,1,!0);for(let i=-1;i<=1;i++)Ge(i*7.1,67.4,.12,5.78,13,1,!1,-2);for(let i=-2;i<=2;i++)Ge(i*4.8,85,.12,3.15,11.4,0,!1,-2);for(let i=-4;i<=4;i++)Ge(i*2.68,101,.12,1.75,5,0,!1,-2);E(0,108,.11,30,.87,1.47,K)})}),lm(n,e,114,35,!1)}function R_(){Y(938,0,368,Te,()=>{E(0,-49,0,179,115,41),nn(0,66,0,180,43,18.8,12),E(0,84.48,0,156,.77,1.8,K);for(let n of[-1,1])Y(0,0,20.5*n,n===1?0:Ee,()=>{E(0,-49,9,179,86,18),re([-89.5,36.8,19.4],[89.5,36.8,19.4],[89.5,47,0],[-89.5,47,0],It);for(let e of[0,17.5,35.6])E(0,e,18,170,1.04,1.5,N);for(let e of[48,65.2])E(0,e,0,170,.79,1.65,N);for(let e=0;e<10;e++){let t=-71+e*15.43;Ge(t,51,.04,4.6,10.1,0,!1),Ge(t,3.5,18.03,5.4,10.5,0,!1),Ge(t,21.5,18.03,4.4,8.4,0,!1);for(let i of[-1,1])lt(t+i*3.45,-14,18.12,5.45,12,.78,N,.95,!1);sn(t-7.66,-18,18,2.91,2.06,54.55,3),sn(t-7.66,46,0,2.72,1.66,20.3,1)}})}),Y(938,0,278,0,()=>{E(0,-55,0,65,121,35),nn(0,66,0,65,36,18,6),Y(0,0,-17.6,Ee,()=>{hn(0,0,0,11,19,4),Ge(0,28,0,16,32,4,!0,-1,!0)})}),am(904,278),am(972,278),Je("Long Gallery & Bell Towers")}function P_(){Y(938,0,490,Te,()=>{E(0,-74,0,57,133,44),nn(0,59,0,57,44,17)}),Y(986,0,469,-Te,()=>{E(0,-67,0,61,140,47),nn(0,73,0,61.5,49,18),Y(0,0,23.8,0,()=>{for(let n of[-1,1])sn(n*15,-29,0,4.05,4.05,103,5,10),Ge(n*22,9,.06,4,13,1,!1),Ge(n*22,38,.06,4.2,13.5,0,!1),un(n*29,-28,-.6,4.1,102,30,{n:10,levels:5,top:6});E(0,-38,1,29,105,3.15),Ge(0,29,2.6,19.7,33.5,5,!0,.23,!0),Ge(0,7,2.6,6.5,15.75,1,!1);for(let n of[3,25.7,65.6])E(0,n,2,31,.98,3,N);for(let n=-1;n<=1;n++)Ge(6*n,-10,2.61,4.9,9,1,!1,-2);re([-15,66,2.68],[15,66,2.68],[0,83.3,2.68],null,xe);for(let n of[-1,1])W([n*15.3,66,2.72],[0,84,2.72],1.08,1.12,N);Na(0,71,2.75,3.6)});for(let n of[-1,1])Y(n*30.5,0,0,n>0?-Te:Te,()=>{for(let e of[-13,0,13])Ge(e,40,0,6,13,1,!1),Ge(e,56,0,4,8,0,!1),sn(e+6.5,-9,0,2.6,2.3,82,4)})}),Je("Transept & east rose window")}function I_(){E(828,-51,377,177,48.8,219),E(828,-2.28,375,169,1.93,214,Qe),E(833,-.45,368,76,.57,73,Zs);for(let n of[-1,1])for(let e of[-1,1])E(833+n*19,-.52,368+e*18.35,36.5,.7,34.8,Zs,le(.81,1.05));for(let n=0;n<4;n++)Y(833,0,369,n*Te,()=>Y(0,0,0,0,()=>{let e=n%2?125:136,t=n%2?71:76;E(0,-35,t,e,94,32),nn(0,59,t,e+1,34,16.5,12),E(0,75.2,t,e-22,.82,1.1,K),n!==0&&Ao(94,0,t-20.2,11,15,8.72);for(let i of[-1,1])Y(0,0,t+16*i,i===1?0:Ee,()=>{for(let s=0;s<9;s++){let r=(s-4)*12;Ge(r,21,.06,5.2,12.5,1,!1),Ge(r,39,.06,5.2,12.5,1,!1),i>0&&Ge(r,4,.06,4.78,11.4,1,!1),sn(r+6,0,.01,2.22,1.8,59,3)}for(let s of[18,36,57.7])E(0,s,.09,e,.73,1.56,K)})}));for(let n=0;n<4;n++)Y(833,0,368,n*Te,()=>{E(0,.16,27,4,.19,31,Qe),Bt(31.7,.1,31.4,5,.52),E(13.6,1.58,37,8,.41,1.83,N);for(let e of[-1,1])E(13.6+e*2.9,.12,37,.88,1.51,1.67,N)});et(833,.14,368,11.5,.43,16,Qe),et(833,.57,368,6.55,1.32,12,N),et(833,1.86,368,5.93,.19,12,vo),ee(833,2.04,368,1.65,.67,4.28,N,12),ee(833,6.3,368,1.12,3.49,1.27,N,12),St(833,7.2,368,4.64,.55,N),E(747,-72,363,29,125,150),Y(747,0,363,Te,()=>{nn(0,52.83,0,152,30,16,12);for(let n=-5;n<=5;n++)Ge(n*12,17,14.53,4.1,11,1),Ge(n*12,35,14.53,3.8,10,1)});for(let[n,e,t,i]of[[746,287,14,78],[739,455,13,70],[779,480,9,81]])un(n,-24,e,t,i+24,43,{levels:5,top:13});E(759,-60,464,73,130,54),nn(759,70,464,76,57,22,17),Y(759,0,491,0,()=>{hn(0,0,0,14,28,4);for(let n=-2;n<=2;n++)Ge(n*12,44,.1,6,17,1);for(let n of[-1,1])sn(n*19,-14,0,4,3.3,84,4,16)}),Jn(684,470,736,470,n=>{kt(0,-51,0,29,49,7,n,59,N,.84,!1),To(n,0,8)}),E(684,-69,470,26,117,26),L_(),Je("Transfiguration courtyard & training grounds")}function L_(){Y(684,0,470,0,()=>{as(26,26,()=>{To(27,0,48);for(let n of[-6,0,6])for(let e of[13,28,39])mt(n,e,.03)});for(let n of[-1,1])for(let e of[-1,1])un(n*12,24,e*12,2.71,30,13,{levels:2})})}function D_(){Y(833,0,420,0,()=>{let n=[[-11,34,35],[58,29,31],[118,25.8,28],[221,25.8,28],[224,26.74,28.49]];function e([i,s,r]){return[[s,i,r],[-s,i,r],...Array.from({length:33},(o,a)=>[-s*ue(a*Ee/32),i,-s*he(a*Ee/32)])]}for(let i=0;i<n.length-1;i++){let s=e(n[i]),r=e(n[i+1]);for(let o=0;o<s.length;o++){let a=(o+1)%s.length;re(s[o],s[a],r[a],r[o],xe)}}for(let i=0;i<11;i++){let s=89+12.4*i,r=s<118?28+(118-s)/20:28.08;for(let o=-2;o<=2;o++)mt(o*9.5,s,r+.13,2.13,5.63);for(let o of[-1,1])Y(o*(25.81+Math.max(0,118-s)*.054),0,12,-Te*o,()=>{i%3===0&&mt(0,s,.21,2.22,5.02)})}for(let i=0;i<8;i++)yt(11,25.86,(s,r)=>{Math.cos(r)<-.02&&s%2===i%2&&mt(0,125+i*12.05,.1,1.91,4.9)});Ui(0,221,-2.5,25.62,5.75,3.31),rm();for(let i of[-1,1])W([i*27.14,235,29],[0,322,29],1.46,1.2,K);for(let i of[-1,1])W([i*24.68,235,28.83],[0,317.5,28.83],.8,.9,N),Ge(i*15,217,28.06,2.25,5.13,0,!0);Ge(0,271,28.64,2.5,6.2,0,!0),St(0,319,28.34,19,.84);function t(i,s,r,o,a,l,c){ee(i,s,r,.22,o,12,N,c),un(i,s+12,r,o,a-12,l,{top:6,n:c,levels:5,base:!1,flared:!1})}t(-24,166,26,7.9,92,35,18),t(40.21,186,-36.21,5.71,116,39,8),om()}),Je("Astronomy Tower \xB7 observation gallery")}function cm(){tn(194),E_(),C_(),R_(),P_(),I_(),D_()}function Zc(n,e,t,i,s,r,o,a=0,l=!1){Y(n,0,e,t,()=>{E(0,-104,0,i,r+104,s),nn(0,r,0,i+.1,s+1.48,o,a?0:s*.41),E(0,r+o-.36,0,i-(a?0:.82*s),.91,1.43,K);for(let c of[-1,1])Y(0,0,c*s/2,c>0?0:Ee,()=>{let h=Math.floor(i/12.7),u=(i-12)/h;for(let f=0;f<h;f++){let p=(f-(h-1)*.5)*u;for(let x=0;x<3;x++)for(let v of[-1,1])mt(p+v*1.65,7+x*15,.07,1.84,4.13);l||Ge(p,r-23,.07,4.78,14.1,2,!0),a&&Mn(p,r+4,s*.5*(-4/o)+1.02,3.39,5.92,5.27)}E(0,r-1.19,0,i,1.19,2.13,N),To(i,.01,r-.31,Math.round(i/4.4),1.21,1.56)});if(a)for(let c of[-1,1])Y(i*c*.5,0,0,-c*Te,()=>{for(let h=0;h<a;h++){let u=s*.5/a;for(let f of[-1,1]){let p=f*((a-h)*u-u*.5),x=r+h*o/a;E(p,x,.33,u,o/a+2.13,1.58,N),E(p,x+o/a+1.86,.31,u+.46,.66,1.94,K)}}Ge(0,r+11,.29,4.7,11.86,1);for(let h=-2;h<=2;h++)for(let u=1;u<=4;u++)mt(h*s*.16,r-u*16.4,.08,2,4.85)})})}function N_(){Zc(657,663,Te,167,34,78,28,0),Zc(719,730,0,158,34,89,35,9),Zc(729,596,0,175,36,81,29,0),E(731,-81,665,137,37,105),E(731,-44.1,665,138,.4,106,Qe);for(let n=0;n<4;n++)Y(733,-43.8,665,Te*n,()=>Ao(n%2?98:118,0,n%2?54:44,n%2?9:11,13.1,8));Y(820,0,657,Te,()=>{E(0,-101,0,139,102,38),kt(0,0,0,24,47,38,139,73,xe,1,!0,1.35,20),nn(0,73,0,140,40.83,29,17);for(let n of[-1,1])Y(0,0,n*19,n>0?0:Ee,()=>{E(0,71.2,0,139,1.97,2.31,N);for(let e=0;e<32;e++)E((e-15.5)*4.29,68,.79,1.42,3.6,1.51,N,.72);To(139,.16,72.7,26,1.6,1.52);for(let e of[-1,1]){Xc(42*e,91,-19,19,5.14);for(let t of[21,33,45,57])for(let i of[11,29,47])mt(e*t,i,.08,2.5,5.6);sn(16*e,0,.03,2.88,2.29,70.8,3)}})});for(let n=0;n<5;n++)Xc(669+n*22,116,728,16,3.16);for(let n of[637,690])Xc(655,94,n,19,4.1);Y(747,0,746,0,()=>{E(0,-35,0,20.1,122,10);for(let n=0;n<6;n++)for(let e of[-1,1])mt(e*2.26,12+n*11.7,5.12,2.44,5.6);vi(0,87,0,21,11,32)}),Je("Quad \xB7 four residential ranges");for(let[n,e,t,i]of[[640,747,15.1,108],[640,578,14.3,133]])Y(n,0,e,0,()=>{ee(0,-108,0,t*1.37,t,100,xe,40),un(0,-8,0,t,i+8,e===747?53:61,{levels:7,top:16,windowCount:12,base:!1});for(let s of[27,63,i-19])et(0,s,0,t+.62,.85,40,N);yt(6,t+1.4,()=>Mn(0,i+3,.06,4.13,7,5.52))});Y(818,0,589,0,()=>{ee(0,-81,0,24,20,117,xe,40),E(-6,-5,6,45,144,46),as(46,46,(n,e)=>{let t=e===0?-6:e===2?6:0,i=[6.09,6.09,-5.85,-5.85][e];for(let s=0;s<6;s++)for(let r=-1;r<=1;r++)mt(t+r*9,42+s*14,i,2.7,5.4)}),E(-6,136,6,54,19,54,N);for(let n=0;n<2;n++){let e=46+4*n;E(-6,129+3.5*n,6,e,3.5,e,N)}Y(-6,0,6,0,()=>as(54,54,()=>{for(let n=-4;n<=4;n++)mt(n*5,142,.05,2.16,5.6),E(n*5,132,-.1,2.27,4.31,1.67,N);E(0,153,0,54,1.48,1.77,K),Mn(0,159,-1.06,4.63,9.5,6.73)})),nn(-6,154,6,56,56,46,23);for(let n of[-1,1])for(let e of[-1,1])un(-6+n*23,139,6+e*23,4.3,25,23.5,{levels:2,top:4,n:12});St(-6,200,6,10,.62)}),un(820,-11,605,12.4,92,57,{levels:4,top:15}),un(838,64,696,8.17,40,40,{top:9,levels:2}),Je("Corner towers & Defence Against the Dark Arts");for(let[n,e,t,i,s]of[[773,581,773,486,11]])Jn(n,e,t,i,r=>{kt(0,s-82,0,r*.69,75,11,r,82,xe,.87,!1,1.22,24),E(0,s,0,r,.33,12,Qe);for(let o of[-1,1]){E(0,s,o*5,r,3.51,1.31,N),E(0,s+3.43,o*5,r,.43,1.75,K);for(let a=0;a<r/4;a++)lt(-r/2+2.1+a*4,s,o*5.87,2.53,2.88,.33,N,.67,!1,6)}});for(let n of[756,790])un(n,13,580,6.2,76,31,{levels:4,top:7.4});Je("Stone Bridge & suspended walks")}function hm(n,e,t,i){let s=i/11.4;function r(a,l){ls(n,e,t,a.map(([c,h,u])=>[c*i,h*s,u]),l,76)}xt(n,e,t,i*1.31,0,gi,80),r([[1.37,-.49],[1.37,.38],[1.34,.59],[1.31,.59],[1.29,.42],[1.26,.44],[1.25,.71],[1.22,.74],[1.2,.32],[1.1,.16]],N),r([[1.13,.13],[1.11,.69],[1.08,.81],[1.04,.81],[1.02,.62],[1,.63],[.98,.84],[.91,.85],[.9,.26]],st),xt(n,e,t+.56*s,i*.95,0,$d,84);for(let[a,l,c]of[[.921,.89,me],[.72,.684,st],[.629,.602,me],[.487,.442,st],[.313,.3,de]])r([[a,.57],[a,.88],[a-.011,1.02],[l,1.01],[l,.58]],c);for(let a=0;a<60;a++){let l=He*a/60,c=ue(l),h=he(l),u=a%5===0?.565:.585;W([n+c*i*u,e+h*i*u,t+.72*s],[n+c*i*.685,e+h*i*.685,t+.72*s],(a%5===0?.125:.068)*s,.082*s,me),a%5===0&&xt(n+c*i*.521,e+h*i*.521,t+.82*s,i*.017,0,de,8)}["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach((a,l)=>{for(let c=0;c<a.length;c++){let h=l*Ee/6+(c-(a.length-1)/2)*.091,u=(p,x)=>[n+he(h+p)*i*x,e+ue(h+p)*i*x,t+.89*s],f=(p,x)=>W(u(p,.724),u(x,.881),i*.015,i*.018,me);a[c]==="I"?f(0,0):a[c]==="V"?(f(0,.036),f(0,-.036)):(f(-.037,.037),f(.037,-.037));for(let p of[.73,.877])W(u(-.039,p),u(.039,p),i*.009,i*.012,me)}});for(let a of[-1,1])xt(n,e+i*.159,t+1.12*s,i*(.332+a*.027),i*(.32+a*.027),st,52);xt(n,e,t+1.25*s,i*.123,0,de,32);for(let[a,l]of[[.513,.801],[2.091,.54]]){let c=(h,u=0)=>[n+i*(h*ue(a)-u*he(a)),e+i*(h*he(a)+u*ue(a)),t+1.42*s];W(c(-.18),c(l),i*.014,i*.023,me);for(let h of[-1,1])W(c(.07,.014*h),c(l*.76,.024*h),i*.013,i*.017,me),W(c(l*.76,.024*h),c(l),i*.014,i*.017,me);xt(...c(-.126),.034*i,.017*i,me,14)}xt(n,e,t+1.67*s,.067*i,0,st,24),xt(n,e,t+1.72*s,.042*i,0,de,24)}function F_(){Y(574,0,662,Te,()=>{E(0,-78,0,84,187,48),nn(0,109,0,84,49.2,38.3);for(let n of[-1,1]){Y(42*n,0,0,-Te*n,()=>{for(let e=0;e<7;e++)for(let t=-2;t<=2;t++)mt(t*7.1,7+e*14,.11,1.94,5.65);for(let e=0;e<2;e++)Ge(0,111+e*16,.09,3.58,9.22,1);for(let e of[-1,1])for(let t=0;t<12;t++){let i=e*(23.74-t*2.02),s=108+3.2*t;E(i,s,.09,2.3,5,1.56,N),E(i,s+4.84,.09,2.65,.49,1.96,K)}});for(let e=-2;e<=2;e++)for(let t=0;t<3;t++)Y(e*15,114+10*t,n*(21.86-t*6.19),n===1?0:Ee,()=>Mn(0,0,0,3.2,5.33,4.27));un(n*39,-69,22,5.6,177,27,{levels:10,top:11}),E(n*29,-6,26,15.6,82,9),vi(n*29,76,26,16,10,17);for(let e of[20,39])sn(n*e,-9,24,3.61,4.2,117,5);for(let e=0;e<22;e++)mt(n*13,e*4.33,34.32,1.3,2.6)}un(0,136,0,3.45,17.71,27,{levels:1,n:8}),E(0,-32,29,34,141,10.2),Y(0,0,16,Te,()=>nn(0,106,0,37,34,38)),re([-17,106,34.84],[17,106,34.84],[0,145,34.84],null,xe);for(let n of[-1,1]){W([n*18.12,106,35],[0,147,35],1.5,1.51,N),sn(n*15.68,-3,34.18,4.2,3.08,111,5);for(let e=0;e<5;e++)E(n*(7.38+.87*e),8,34.63,.42,72-e,1.18,N)}Ge(0,23,34.14,12.45,61,1,!0,-2);for(let n=0;n<4;n++)lt(0,24,34.6+n*.14,13.5+1.5*n,61+n*.84,.55,K,1,!0,20);E(0,59.9,34.54,13,.92,1.12,N),lt(0,23,34.65,11.6,38,1.24,N),W([0,74,34.61],[1.67,33,34.61],.64,.64,de),ls(1.67,33,34.92,[[3.72,0],[3.77,.53],[3.64,.75],[3.41,.93],[3.19,.84],[2.24,1.28],[.39,1.57]],de,56),xt(1.67,33,36.53,.48,0,st,24),xt(1.67,33,35.97,3.09,2.93,me,44);for(let n=0;n<24;n++){let e=n*Ee/12;xt(1.67+2.75*ue(e),33+2.75*he(e),36.13,.094,0,de,8)}Bt(-9,0,37,6.7,.73),Bt(9,0,37,6.7,.73),hn(0,0,34.4,10.45,22.44,5);for(let n of[-1,1])W([n*10,14,36.05],[0,30,36.05],1.07,1.06,K);hm(0,108,35.18,11.4),hm(0,123.5,36.4,4.09),St(0,144,35,11,.81),Y(0,0,-24,Ee,()=>Ge(0,40,.09,23,51,6,!0,.37,!0))}),Je("Clock Tower \xB7 astronomical dial and pendulum"),Jn(594,662,683,662,n=>{kt(0,-24,0,47,96,20,n,99,xe,1,!1,1.1,20),E(0,75,0,n,24,23),nn(0,99,0,n,24,16.24,7);for(let e of[-1,1])Y(0,0,e*11.5,e===1?0:Ee,()=>{Wu(n-6,22,10,1,78,4.56,16,1,!0),E(0,75.5,.11,n,1.29,1.96,K),E(0,98,.04,n,1.04,1.6,K)})}),Zc(733,661,0,95,64,81,36,10,!0);for(let n of[-1,1])Y(734,0,661+n*32,n===1?0:Ee,()=>{Wu(84,23,9,1,57,6,17,2);for(let e=-3;e<=3;e++)Mn(12*e,98,-13.46,3.57,5.78,5.63)});Je("Hospital Wing & high passage")}function U_(){Y(505,0,662,0,()=>{for(let n=0;n<3;n++)et(0,.21+n*.51,0,8.68-n*.63,.53,8,N);for(let n=0;n<4;n++)Y(0,0,0,n*Te,()=>{et(4.54,1.74,4.54,1.22,10.6,10,N),kt(0,1.84,4.54,7.83,10.52,1.26,9.11,12,N,1,!0,.64),re([-5.34,13.83,5.31],[5.34,13.83,5.31],[0,21.44,5.31],null,N);for(let e of[-1,1]){W([e*5.56,13.7,5.5],[0,21.55,5.5],.66,.67,K);for(let t=1;t<6;t++)E(e*5.41*t/6,21.64-t*1.31,5.49,.74,.78,.93,K)}As(4.6,13,4.6,5.49,1.29)});vi(0,13.7,0,10.6,10.6,8.3,N),St(0,22,0,5,.43,N),et(0,1.73,0,3.65,1.36,20,N),et(0,3.07,0,3.25,.04,20,vo)})}function O_(){E(507,-114,662,95,113.94,74),E(507,-.08,662,95,.12,74,Qe);for(let n of[-1,1]){Y(506,0,662+n*31.6,n>0?0:Ee,()=>{Ao(92,0,0,10,16.5,9);for(let e=0;e<10;e++){let t=(e-4.5)*9.2;for(let i of[-1,1])lt(t+i*1.72,0,4.63,2.86,10.4,.46,K),xt(t,10.84,4.66,1.33,1.01,K,14);E(t,0,4.41,.5,9.2,.71,N),sn(t+4.58,0,4.38,1.35,1.08,16,2)}E(0,16.94,4.42,92,1.55,1.35,N)}),Y(466,0,662+n*19.8,Te,()=>Ao(34,0,0,4,16.5,9)),un(461,-44,662+n*34,5.18,64,0,{levels:3,top:5.2});for(let e of[-1,1])Bt(505+e*27,0,662+n*25,5.72,.6);for(let e of[-1,1])E(505+e*14,.04,662+n*13,17,.08,15,Zs)}U_(),Je("Clock Tower courtyard & fountain")}function um(){tn(405),N_(),F_(),O_()}function jc(n,e,t,i,s,r){let o=.49+.064*i;ee(n,e,t,o*.62,o,.81,Lu,9,r),ee(n,e+.71,t,o+.074,o+.067,.16,Lu,9,r*1.12),ee(n,e+.87,t,o*.92,o*.92,.019,gi,9);let a=le(0,He),l=s?8:11;for(let c=0;c<l;c++){let h=a+c*2.4,u=ue(h),f=he(h),p=le(.13,.25)*i,x=le(.68,1.06)*i,v=(S,w,b)=>[n+x*S*u-p*f*b,e+.87+x*w,t+x*S*f+p*u*b],m=le(.7,1.24),d=(c+.3)/l,_=v(.01,.02,0),g=v(.22,.36+.46*d,0),y=v(.75-d*.55,.14+d*.87,0);for(let S of[-1,1]){let w=v(.35,.27+.45*d,S*.58);re(_,w,g,null,Uc,m),re(g,w,y,null,Uc,m)}}if(s){let c=e+i+.99;ee(n,e+.86,t,.036,.023,i+.19,Uc,5),ee(n,c,t,.09,.18,.32,de,6);for(let h=0;h<6;h++){let u=h*Ee/3;re([n,c,t],[n+.33*he(u-.46),c+.18,t+.33*ue(u-.46)],[n+.6*he(u),c+.42,t+.6*ue(u)],[n+.33*he(u+.46),c+.18,t+.33*ue(u+.46)],ep,r)}}}function B_(n,e,t){E(n,2.04,e,t,.22,3.57,q,1.34),E(n,1.8,e,t,.25,3.01,me);for(let i=-3;i<=3;i++)for(let s of[-1,1]){let r=n+(t-1)*i/6;E(r,.11,e+s*1.27,.19,1.89,.21,me),W([r,.45,e+s*1.27],[r,1.84,e],.16,.14,me)}}function fm(n,e){let t=n/Math.round(n/4);E(0,.18,0,n-.16,.11,15.76,Qe);for(let i of[-1,1]){B_(0,i*4.77,n-5.8);let s=Math.floor((n-5.8)/t);for(let r=0;r<s;r++){let o=(r-(s-1)*.5)*t;if(jc(o,2.27,i*4.92,le(2.21,5.24),r%4===e%4,le(.72,1.15)),r%3===0){let a=o+1.73,l=i*3.24;E(a,2.31,l,.08,.74,.09,q),E(a,3.04,l,.76,.46,.055,de)}}for(let r=-2;r<=2;r++){let o=r*n*.207;W([o,9.41,8.06*i],[o,14.81,0],.23,.18,st),W([o,5.3,7.77*i],[o,9.25,5.01*i],.16,.22,st),i===1&&(W([o,9.27,-7.93],[o,9.27,7.93],.2,.25,st),W([o,9.28,0],[o,15.21,0],.16,.16,st))}e%3!==2&&Bt(i*n*.27,.17,-2.44*i,6.77,.61)}}function dm(){tn(1846);for(let n of[-1,1])for(let e=0;e<2;e++)Y(938+n*9.35,0,222+e*23,Te,()=>{E(0,.13,0,15,.71,5,N),E(0,.83,0,14.24,.08,4.17,q,.47);for(let t=-2;t<=2;t++)jc(t*2.72,.87,0,le(1.96,3.57),t%2===0,le(.75,1.08))});for(let n of[286,320,350,384,418])Bt(1025,.12,n,5.22,.63);for(let n of[751,802,846,899,973,1022])Bt(n,.24,231,5.22,.58);for(let n of[-1,1])Bt(938+5.45*n,.19,211.89,5.5,.71);Y(938,9,195,0,()=>{jc(0,0,0,14.81,!1,1),yt(10,9,()=>jc(0,0,0,le(4.54,7.2),!0,1))}),Je("Herbology \xB7 potting gardens, iron stands and palms")}function pm(n){tn(1321);for(let[e,t,i,s]of n)Y(e,0,t,i,()=>{let r=Math.round(s/4);for(let o of[-1,1])Y(0,0,0,o<0?Ee:0,()=>{for(let a=0;a<r;a++){let l=(a/r-.5)*s,c=l+s/r;xi((l+c)*.5,2.89,8,s/r,6.51,ws,le(.83,1.14)),o===1&&a%5===2?(re([l,9.4,8.2],[c,9.4,8.2],[c,12.45,4.1],[l,12.45,4.1],ws,.95),re([l,14.36,4.99],[c,14.36,4.99],[c,15.64,0],[l,15.64,0],ws,1.09)):re([l,9.4,8.2],[c,9.4,8.2],[c,15.5,0],[l,15.5,0],ws,le(.76,1.13))}}),Y(s*.5*o,0,0,-o*Te,()=>{xi(0,2.88,0,16,6.56,ws),re([-8.2,9.4,0],[8.2,9.4,0],[0,15.5,0],null,ws)})});ee(938,9,195,14.4,14.4,8,ws,16,1,!1),Yt(938,0,195,[[17,15.34],[20,15],[23,14],[26,12],[28,9.4],[30,5.43],[31,2.53]],ws,16),Je("Herbology \xB7 glass envelope","glass")}var mm=n=>[6,9,10,11].includes(n)?4.87:3.6;function k_(){for(let n=0;n<ss.length-1;n++){let[e,t,i,s]=ss[n],[r,o,a]=ss[n+1],l=mm(n),c=mm(n+1);ee(e,i-67,t,l+2.8,l,67,xe,24),et(e,i-.28,t,l+.09,.3,24,N),n>0&&![4,6,12,14].includes(n)&&Y(e,i,t,Qi(o-t,r-e),()=>{let h=n%2?1:-1;E(0,0,h*2.94,1.61,2.52,1.5,N),E(0,2.47,h*2.94,1.88,.42,1.77,K),Cs(0,2.85,h*2.94,4.1,.96)}),Jn(e,t,r,o,h=>{let u=-h/2,f=h/2,p=u+Math.min(h*.2,l*.88),x=f-Math.min(h*.2,c*.88);if(s){let v=(x-p)/s;for(let m=0;m<s;m++){let d=Tt(i,a,(m+.5)/s);E(p+v*(m+.5),d-1.71,0,v+.025,1.73,5.3,N,m%3?.99:.915),E(p+v*(m+1),d-.13,0,.119,.15,5.05,K)}}for(let[v,m,d,_]of[[u,p,i,i],[p,x,i,a],[x,f,a,a]]){d===_&&E((v+m)/2,d-1.03,0,m-v+.03,1.06,5.43,Qe);for(let g of[-1,1]){let y=g*3.04,S=[v,d,y],w=[m,_,y];re([v,d-62,y],[m,_-62,y],w,S,xe),W([v,d+.91,y],[m,_+.91,y],1.13,2.68,N),W([v,d+2.12,y],[m,_+2.12,y],1.49,.56,K)}W([v,d-3.15,0],[m,_-3.15,0],6.11,4.62,xe)}})}Je("Boathouse steps \xB7 eleven flights and 318 risers")}function gm(n,e,t,i){Y(n,0,e,t,()=>{let s=(r,o,a)=>{let l=r/16*2-1,c=l*l*l*l;return[l*(6.67+o*.64),-.85+1.91*o+.38*l*l+.83*c*o,a*((.91+1.3*o)*(1-Math.pow(Math.abs(l),2.49))+.048)]};for(let r=0;r<16;r++){for(let o of[-1,1]){for(let a=0;a<4;a++){let l=s(r,a/4,o),c=s(r+1,a/4,o),h=s(r+1,a/4+.25,o),u=s(r,a/4+.25,o),f=.56+1.86*a,p=r*.703+a*3.18;re(l,c,h,u,q,.75+.07*a,[f,p,f,p+.703,f+.54,p+.703,f+.54,p]),W(h,u,a===3?.182:.052,a===3?.139:.054,q,a===3?1.32:.69),a===3&&r%2===0&&ee(u[0],u[1]+.049,u[2],.041,.031,.049,de,7,.73)}r%2===0&&W(s(r,.3,o),s(r,.96,o),.14,.18,q,1.23)}re(s(r,.56,-1),s(r+1,.56,-1),s(r+1,.56,1),s(r,.56,1),q,.81,[-1.72,r*.764,-1.72,(r+1)*.764,1.72,(r+1)*.764,1.72,r*.764])}for(let r of[4,8,12]){let o=s(r,.76,0)[0],a=s(r,.77,1)[2];E(o,.68,0,1.16,.24,a*2,q,1.09);for(let l of[-1,1]){W([o,.296,l*(a-.56)],[o,.745,l*(a-.14)],.213,.17,q);for(let c of[-1,1])ee(o+.384*c,.908,l*(a-.212),.046,.035,.035,me,6)}}for(let r of[-1,1]){let o=r===1?.991:1.238,a=l=>[Tt(-3.37,3.71,l),Tt(o,.991,l),Tt(-.56,.665,l)*r];W(a(0),a(1),.126,.137,q,1.47),W([-4.648,o,-.769*r],a(.016),.34,.13,q,1.29),W(a(.852),a(.882),.147,.16,de,.74),ee(.36,1.06,r*2.23,.138,.081,.22,de,10);for(let l of[-1,1])W([.36,1.24,r*2.23],[.36+.135*l,1.461,r*2.23],.065,.062,de);W(s(r===1?16:0,0,0),s(r===1?16:0,1,0),.21,.22,q)}i&&(E(5.58,1.183,0,.873,.177,1.886,q),Bt(5.58,1.36,0,1.55,.293)),ee(7.29,2.126,0,.129,.111,.32,me,12),ee(7.29,2.413,0,.172,.165,.061,de,12)})}function z_(n){let e=n*8+1.7+7.29*ue(.029),t=n*(20.85+7.29*he(.029)),i=n===1?19:2,s=n*17.56,r=Math.hypot(i-e,s-t),o=(a,l)=>{let c=l+a*He*13;return[Tt(e,i,a)+.036*ue(c)*(s-t)/r,Tt(2.336,2.907,a)-2.65*a*(1-a)+.036*he(c),Tt(t,s,a)-.036*ue(c)*(i-e)/r]};for(let a=0;a<3;a++){let l=He*a/3;for(let c=0;c<89;c++)W(o(c/89,l),o((c+1)/89,l),.064,.061,N,.65+.117*a)}}function Zu(n,e,t,i,s,r){let o=i/r;for(let a=0;a<r;a++){let l=n-i/2+o*(a+.5);E(l-o*.5,e,t,.15,s,.19,me),lt(l,e+s-o*1.41,t,o*.79,o*1.21,.14,me,1,!0,8);for(let c of[-1,1])lt(l+c*o*.201,e+s-o*1.31,t+.032,o*.34,o*.65,.11,me,1,!0,6);for(let c=0;c<8;c++){let h=e+c*(s-o*.61)/8,u=(s-o*.61)/8;for(let f of[-1,1])W([l+f*.5*o,h,t],[l-f*.5*o,h+u,t],.043,.049,me)}}}function V_(){Y(Ks[0],nt,Ks[1],Rr,()=>{E(-21.9,-16,0,20.28,17.35,35.01,xe),E(-21.9,1.31,0,20.34,.41,35.11,Qe);for(let n of[-1,1]){E(6,-14,n*11.28,36,15.37,12.69),E(6,1.35,n*11.28,36,.38,12.69,Qe),re([24,1.72,n*4.96],[24,1.72,n*17.66],[34,-.58,n*17.66],[34,-.58,n*4.96],Qe);for(let e of[4.98,17.59])re([24,1.72,n*e],[24,-11,n*e],[34,-11,n*e],[34,-.58,n*e],xe);E(3.8,1.72,n*8.97,32.5,.85,8.2,N);for(let e of[-13,-5,3,11,19])ee(e,2.57,n*5.69,.31,.25,.59,me,10),ee(e,3.15,n*5.69,.4,.39,.15,me,10);for(let e=-2;e<=2;e++){let t=e*8;Y(t,0,n*12.6,n>0?0:Ee,()=>{E(0,1.72,0,8,3.05,.64,q),Zu(0,4.74,0,8,9.92,4),E(0,14.36,0,8,.6,.9,K),E(0,14.95,0,8,.55,1.02,q)}),Y(t,0,n*5.43,n>0?0:Ee,()=>Zu(0,19.61,.06,8,4.08,4)),E(t,19.46,n*5.43,8,.54,.71,q);for(let i=0;i<4;i++){let s=t-4+2*i;W([s,15.24,13.24*n],[s,19.81,5.52*n],.29,.32,q),W([s,23.8,5.81*n],[s,31.9,0],.35,.33,q)}}for(let e=0;e<=5;e++){let t=-20+8*e;E(t,1.72,12.57*n,.82,13.74,.83,N),E(t,1.72,5.5*n,1.01,22.61,1.03,q);for(let i of[5.5,12.57]){E(t,1.7,n*i,1.43,1.29,1.46,N);for(let s of[12.42,14.49])E(t,s,n*i,1.17,.57,1.13,N)}W([t,14.96,13.18*n],[t,19.7,5.6*n],.87,.81,N),W([t,23.61,5.73*n],[t,31.7,0],.91,.71,N),W([t,9,12.7*n],[t,15.75,9.38*n],.58,.55,q),W([t,13,5.56*n],[t,18.11,8.15*n],.58,.55,q),n===1&&Y(t,0,0,-Te,()=>{lt(0,2.7,0,9.76,21.08,.73,q,1,!0,20),lt(0,3.1,.21,9.48,20.34,.29,N,1,!0,20),E(0,23.82,0,11.43,.61,.81,q)})}for(let[e,t,i,s]of[[13.82,5.27,15.28,19.98],[6.29,0,23.63,32.31]])re([-20.91,i,n*e],[20.91,i,n*e],[20.91,s,n*t],[-20.91,s,n*t],It),E(0,i-.14,n*e,42.01,.45,.43,K);for(let e of[-1,1])Y(20.21*e,0,n*12.57,-Te*e,()=>{E(0,1.72,0,1.19,13.63,1.13,N)}),W([20.89*e,15.2,n*13.98],[20.89*e,20.19,n*5.38],.71,.83,K),W([20.89*e,23.54,n*6.37],[20.89*e,32.69,0],.76,.75,K);Bt(21.26,1.72,n*13.91,5.33,.54),Bt(-22,1.72,n*13.91,5.33,.54)}Y(-20.05,0,0,Te,()=>{G_();for(let n of[-1,1])Zu(n*7.62,2.6,.1,9.35,10.16,4)});for(let n=-6;n<=6;n++)E(20.08,23.84,n*.813,.128,7.26-1.13*Math.abs(n),.169,me);E(0,31.89,0,42,.68,.94,q),Y(10.3,0,0,0,()=>{E(0,27.39,0,7.7,5.45,7.7,N),as(7.1,7.1,()=>kt(0,32.7,0,5.5,7.94,.81,7.55,9,N,1,!0,.41)),E(0,41.67,0,8.23,.55,8.23,K),Yt(0,33.91,0,[[0,1.86],[.123,1.94],[.272,1.937],[.46,1.61],[.86,1.34],[1.02,1.352],[1.08,1.257],[1.64,1.084],[2.54,1.012],[2.65,1.042],[2.77,.976],[3.22,.837],[3.47,.612],[3.68,.324],[3.71,.104]],de,36,.814),Yt(0,33.03,0,[[0,.08],[.215,.34],[.473,.39],[.85,.116]],me,14),E(0,37.924,0,6.61,.495,.924,q);for(let n of[-1,1])E(n*.588,37.47,0,.26,1.145,1.088,me);ee(0,33.47,0,.14,.2,8.56,me,12),vi(0,42.17,0,9.12,9.12,15.63),St(0,57.56,0,6.9,.41),W([-2.82,62,0],[2.93,62,0],.17,.17,de),re([-2,62.86,0],[-3.55,62,0],[-2,61.12,0],null,de)});for(let n of[-1,1]){for(let e of[-15,2,19]){ee(e,-5,n*17.56,.43,.42,8.5,q,14);for(let t=0;t<3;t++)et(e,2.74+.14*t,n*17.56,.493,.121,14,N);for(let t of[.41,2.52,3.31])et(e,t,n*17.56,.453,.107,14,me)}gm(n*8+1.7,n*20.85,n*.029,n===1),z_(n)}gm(8,0,.04,!0),Di(9,6,0,.94)}),Je("Boathouse \xB7 covered slip, belfry & moorings")}function G_(){E(0,1.72,0,5.91,10.72,.37,q),Ge(0,13,.05,8.36,9.23,3,!0,.87,!0);for(let n of[-1,1])E(n*1.32,4,.22,2.45,7.68,.21,N),Ge(n*1.32,5,.37,1.91,6.25,1)}function xm(){k_(),V_()}function H_(n,e,t,i,s){Y(n,0,e,t,()=>{for(let o of[-1,1]){E(0,-.37,o*7.57,i,3.32,1.14,N);for(let a of[-1,1])E(i*.5*o,.02,a*5.34,.93,2.98,5.52,N)}fm(i,s),E(0,15.27,0,i,.6,.49,N);let r=Math.round(i/4);E(0,15.86,0,i,.21,.26,st);for(let o of[-1,1]){for(let a of[3.1,6.3,9.23])E(0,a,o*8.18,i,.32,.42,K);for(let a=1;a<=3;a++)E(0,9.48+1.525*a,(8.3-2.04*a)*o,i,.15,.23,st);E(0,9.18,8.38*o,i,.47,.41,st);for(let a=0;a<=r;a++){let l=i*(a/r-.5);if(E(l,2.53,8.14*o,.28,7.18,.38,K),W([l,9.33,o*8.28],[l,15.73,0],.28,.23,K),a<r&&o===1&&a%5===2){for(let c of[l,l+i*.5/r,l+i/r])W([c,15.69,0],[c,14.37,5.05],.14,.19,st),c!==l+i*.5/r&&W([c,12.44,4.1],[c,14.37,4.89],.083,.096,me);for(let c of[.5,1])E(l+i*.5/r,15.58-1.31*c,5.04*c,i/r+.16,.19,.19,st)}a%4===0&&o>0&&St(l,15.52,0,2.54,.16,st),a<r&&W([l+i*.5/r,9.4,o*8.21],[l+i*.5/r,15.64,0],.12,.16,st),a%4===0&&ee(l,.17,8.58*o,.22,.17,9.03,st,8)}Y(i*.5*o,0,0,-o*Te,()=>{hn(0,.03,.1,4.9,8.61,1);for(let a of[-1,1]){E(5*a,2.68,.02,.42,8.71,.54,N),W([a*8.46,9.38,.12],[0,15.58,.12],.3,.36,st),W([a*7.89,4.13,.14],[3.7*a,9.16,.14],.18,.13,st);for(let l=1;l<=6;l++)E(a*l*1.16,9.48,.17,.11,6.08-l*.86,.11,st)}E(0,9.18,.11,16.46,.52,.53,N),xt(0,11.73,.21,1.62,1.32,st,24);for(let a=0;a<6;a++)W([0,11.73,.2],[1.49*ue(a*Ee/3),11.73+1.49*he(a*Ee/3),.2],.17,.12,st)})}})}function W_(){let n=[];E(896,-76,233,329,75.88,76,xe),E(1021,-62,383,78,61.82,225,xe),E(896,-.16,233,329,.19,76,Zs),E(1021,-.2,383,78,.27,225,Zs);for(let[e,t,i,s]of[[731,270,731,195],[731,195,1047,195],[1047,195,1060,207],[1060,207,1060,495],[1060,495,1007,495]])Jn(e,t,i,s,r=>{E(0,0,0,r,3.5,1.45,N),E(0,3.48,0,r,.55,1.83,K);for(let o=0;o<r;o+=19.5)E(o-r/2,-31,0,2.57,35,2.52,N),E(o-r/2,4,0,3,.51,3,K)});for(let e of[216,243]){for(let[t,i]of[[773,78],[873,85],[1004,86]])n.push([t,e,0,i]);E(889,.09,e+13,311,.18,5.11,Qe)}for(let e of[1012,1038])n.push([e,301,Te,77],[e,386,Te,79]);E(938,.11,233,7,.16,69,Qe),E(1025,.13,359,6,.17,200,Qe),Y(938,0,195,0,()=>{ee(0,-48,0,17,15.5,56,N,8),et(0,8,0,15.8,1,8),ee(0,16.61,0,15.18,15.18,.59,st,16,1,!1),yt(16,14.51,()=>E(0,8,0,.51,9,.61,K));let e=[[17,15.34],[20,15],[23,14],[26,12],[28,9.4],[30,5.43],[31,2.53]];for(let[t,i]of e)ee(0,t,0,i+.18,i+.18,.21,st,16,1,!1);yt(16,0,()=>{for(let t=1;t<e.length;t++)W([0,e[t-1][0],e[t-1][1]],[0,e[t][0],e[t][1]],.31,.31,K)}),et(0,31,0,3,2.69,12),ee(0,33.67,0,3.77,0,4.3,st,12),St(0,37.9,0,4.1,.44)});for(let[e,t]of n.entries())H_(...t,e);Je("Ten greenhouses & domed conservatory"),dm(),pm(n)}function X_(){let e=Array.from({length:41},(o,a)=>yo(a/40));for(let o=0;o<=40;o++){let[a,l,c]=e[o],h=m=>Math.max(1,Math.round(Math.max(7.4-Math.abs(m-12)*.72,5.35-Math.abs(m-31)*.74))),u=h(o);for(let m of[-1,1]){let d=[a,l,c+4.32*m];E(a,l-1.52,c+m*4.32,.52,10.77,.53,q);for(let _ of[-1,1])W([a,l+5.98,d[2]],[a+_*2.76,l+9,d[2]],.31,.42,q);for(let _=0;_<u;_++){let g=l-_*15;E(a,g-15.7,d[2],.55,16.29,.62,q),m>0&&E(a,g-15,c,.6,.58,10.3,q),W([a,g-14,d[2]],[a,g-1,c-4.32*m],.47,.33,q)}}E(a,l+9.06,c,.49,.56,9.88,q),E(a,l+11.32,c,.46,.46,6.32,q),E(a,l+9.56,c,.45,5.46,.48,q);for(let m of[-1,1]){W([a,l+9.1,c+m*4.79],[a,l+15.16,c],.43,.5,q),W([a,l+9.38,c],[a,l+11.43,c+m*3],.28,.31,q);for(let d of[3.21,7.26,8.91])E(a,l+d,c+4.32*m,.64,.26,.66,me)}if(o%6===1){ee(a,l+6.53,c,.39,.53,1.13,es,8,1.17),ee(a,l+6.4,c,.48,.41,.19,me,8),ee(a,l+7.66,c,.66,.11,.65,me,8),E(a,l+8.31,c,.08,.84,.08,me);for(let m=0;m<6;m++){let d=m*He/6,_=he(d),g=ue(d);W([a+.4*_,l+6.51,c+.4*g],[a+.55*_,l+7.73,c+.55*g],.048,.05,me)}Di(a,l+7,c,1.45)}if(o===40)break;let[f,p,x]=e[o+1],v=(m,d,_)=>[m,d,_];for(let m of[-1,1]){let d=(g,y,S=4.3)=>[e[g][0],e[g][1]+y,e[g][2]+m*S];re(d(o,8.92,5.44),d(o+1,8.92,5.44),d(o+1,15.54,0),d(o,15.54,0),It,.79);for(let g of[-1,.1,3.24,8.92,15.56])W(d(o,g,g===15.56?0:4.39),d(o+1,g,g===15.56?0:4.39),.77,.51,q);re(d(o,9.42,4.31),d(o+1,9.42,4.31),d(o+1,14.91,0),d(o,14.91,0),q,.66);for(let g of[10.47,12.11,13.22]){let y=(14.87-g)*.78;W(d(o,g,y),d(o+1,g,y),.26,.27,q)}let _=(g,y)=>[Tt(a,f,g),Tt(l,p,g)+y,Tt(c,x,g)+m*4.34];for(let g of[.25,.5,.75])W(_(g,7.08),_(g,8.93),.14,.19,q),ee(..._(g,6.86),.021,.155,.43,q,6);for(let g=0;g<4;g++){let y=.125+g*.25;for(let S of[-1,1]){let w=_(y+S*.125,7.34),b=_(y+S*.092,7.86),C=_(y,8.53);W(w,b,.16,.19,q),W(b,C,.17,.2,q),W(_(y,8.43),_(y+S*.064,8.89),.1,.12,q)}}u!==h(o+1)&&W(d(o,-15*u,4.36),d(o+1,-15*h(o+1),4.36),.88,.76,q),re(d(o,.05),d(o+1,.05),d(o+1,3.14),d(o,3.14),q,.86);for(let g=0;g<Math.min(u,h(o+1));g++){let y=-15*g;W(d(o,y),d(o+1,y-15),.46,.57,q),W(d(o,y-15),d(o+1,y),.46,.57,q),W(d(o,y-15),d(o+1,y-15),.58,.61,q)}o%11===4&&Y(a,l,c+4.94*m,m===1?0:Ee,()=>{Mn(0,9,.1,4.51,5.26,1.32);for(let g of[-1,1])re([g*2.58,11.89,-1.15],[g*2.58,11.89,-2.27],[0,14.26,-3.58],[0,14.26,-1.15],It),W([g*2.58,11.89,-2.27],[0,14.26,-3.58],.14,.19,me)})}for(let m=0;m<8;m++){let d=(m+.5)/8,_=Tt(a,f,d),g=Tt(l,p,d),y=Tt(c,x,d);E(_,g-.025,y,1.148,.186,8.61,q,.78+Math.sin(o*11+m*23)*.077);for(let S of[-1,1])ee(_,g+.154,y+S*3.56,.081,.074,.018,me,6)}W(v(a,l-.32,c),v(f,p-.32,x),9.11,.78,q)}let[t,i,s]=e[23];et(t,i+12,s,2.12,6,8,q),ee(t,i+18,s,3,0,8.6,It,8),St(t,i+26.5,s,4,.3),ee(382,-163,662,11.41,8.58,89,xe,32),et(382,-78.18,662,9.65,1.46,28,N),et(382,-75.61,662,10.71,1.62,28,N);for(let o of[10,11,12]){let[a,l,c]=e[o];for(let h of[-1,1])ee(a,-119,c+h*4.29,1.72,1.27,121+l-r(o),N,10)}function r(o){return 15*Math.round(7.4-Math.abs(o-12)*.72)}Je("Covered bridge \xB7 forty timber bays")}function q_(){Y(289,100,335,0,()=>{ee(0,-37,0,11.4,9.54,92,xe,24),et(0,8,0,10.86,.66,24,N),et(0,51,0,10.11,.86,24,N),hn(0,-5,10.89,4.44,9.91,2),Bt(4.56,-5,10.96,5,.48);for(let n=0;n<5;n++)E(0,-5.7+n*.12,17-n,6.4,.61,1.21,N);Ui(0,54,0,9.58,3.54,1.84),ee(0,57.48,0,12.35,12.35,15,xe),Da(12.36,59.5,10,3.68,10.42,1,!0),ee(0,72.45,0,13.6,.13,32,It),yt(5,11.04,()=>Mn(0,74,1.34,4.05,6.9,5.75)),St(0,104,0,8.73,.46),un(-7.6,26,-3.6,4.42,63,28,{top:8.2,levels:4});for(let n=0;n<18;n++)Y(0,n*2.97,0,n*1.294,()=>mt(0,0,10.4-n*.04,1.43,3.41,-2))}),Je("Owlery")}function vm(){tn(815),W_(),X_(),xm(),q_()}var _m=[1.2619,1.3329,1.367,1.2262,1.3053,1.2129,1.5238,1.0894,1.2375,1.2733,1.321,1.7149,1.315,1.2619,1.2315,1.4925,1.3287,1.2228,1.3993,1.1982,1.2365,1.497,1.2066,1.2669,1.3385,1.2575,1.3021,1.2661,1.8293,1.241,1.3932,1.4819,1.3381,1.2514,1.2903,1.3889];var wi=10*.8635,ju=16,On=7.6,ym=18-On,Y_=18,Z_=175.8,Co=31.46,Jc=13.46,Ua=[[-27,9],[-27,-9],[-9,-9],[9,-9],[27,-9],[27,9],[9,9],[9,-9],[27,-9],[27,9],[9,9],[9,-9],[27,-9],[27,9],[9,9],[-9,9],[-27,9],[-27,-9],[-9,-9]];function j_(n,e,t,i){let s=[[0,.96],[.27,.96],[.32,.66],[.54,.42],[.93,.83],[1.19,.84],[1.39,.53],[2.02,.34],[2.15,.78],[2.28,.81]];for(let r=0;r<6;r++){let o=r*Ee/3,a=o+Ee/3,l=(c,h)=>[n+ue(h)*i*s[c][1],e+s[c][0],t+he(h)*i*s[c][1]];for(let c=1;c<s.length;c++)re(l(c-1,o),l(c-1,a),l(c,a),l(c,o),K,.86)}}function J_(n,e){E(n,-.28,e,.64,3.17,.64,js);for(let[t,i,s]of[[-.22,.86,.72],[.52,.78,.18],[2.09,.76,.15],[2.73,.83,.28],[2.99,.93,.12]])E(n,t,e,i,s,i,K);for(let t of[-1,1])E(n,.93,e+.314*t,.275,1.01,.03,q,.62);ee(n,3.12,e,.23,.32,.18,N,8),ee(n,3.29,e,.32,.067,.39,N,8)}function Mm(n,e,t,i,s,r,o){let a=(l,c)=>[n+(i-n)*l,e+(s-e)*l+c,t+(r-t)*l];for(let[l,c,h,u]of[[-.165,.59,.68,js],[.21,.57,.18,N],[2.51,.54,.26,K],[2.67,.72,.19,N],[2.82,.65,.13,q]])W(a(0,l),a(1,l),c,h,u);for(let l=0;l<o;l++)j_(...a((l+.5)/o,.22),.231)}function K_(n,e,t){let i=Qi(e[1]-n[1],e[0]-n[0]);Y((n[0]+e[0])/2,t*wi,(n[1]+e[1])/2,i,()=>{let s=-ym*.5,r=ym/ju,o=wi/ju;for(let a=0;a<ju;a++){let l=s+a*r,c=a*o;$_(l,c,r,o),a%2===0&&E(l+.023,c+.17,0,.046,.065,On-.85,N)}W([s-.38,-.74,0],[-s+.29,wi-.74,0],On-.54,1.17,js,.83);for(let a of[-1,1]){let l=a*(On*.5-.29);Mm(s,0,l,-s,wi,l,12),W([s-.56,-1.1,l],[-s+.17,wi-1.1,l],.68,.75,js),W([s-.56,-1.51,l],[-s+.21,wi-1.51,l],.75,.14,N),re([s-.03,-.96,l],[-s,wi-.96,l],[-s,wi,l],[s,0,l],N)}})}function $_(n,e,t,i){let s=On/2-.25;re([n,e,-s],[n,e,s],[n,e+i,s],[n,e+i,-s],js,.78),re([n,e+i,s],[n+t,e+i,s],[n+t,e+i,-s],[n,e+i,-s],js),E(n,e+i-.11,0,.15,.119,On-.46,N,1.07);for(let r of[-1,1])re([n,e,r*s],[n+t,e+i,r*s],[n,e+i,r*s],null,N)}function bm(n,e,t,i=2.6){ee(n,e-i,t,.057,.057,i,me,6),ee(n,e-i-.21,t,.69,.18,.48,de,8),ee(n,e-i-1.19,t,.44,.62,1.04,Fc,8),ee(n,e-i-1.61,t,.11,.53,.48,me,8);for(let s=0;s<6;s++){let r=s*Ee/3;W([n+ue(r)*.48,e-i-1.22,t+he(r)*.48],[n+ue(r)*.68,e-i-.13,t+he(r)*.68],.086,.091,me)}}function Q_(n,e,t,i){let[s,r]=n,o=e*wi;Y(s,o,r,0,()=>{E(0,-1.64,0,On+.05,1.39,On+.05,js),E(0,-.27,0,On+.16,.27,On+.16,Qe,1.14),E(0,-1.74,0,On+.15,.23,On+.15,K);for(let l of[-1,1]){for(let c of[-1,1])J_((On/2-.29)*l,(On/2-.29)*c);for(let c of[-2.36,2.36])W([c,-1.58,1.72*l],[c,-2.21,3.54*l],.32,.55,N)}let a=On*.5-.29;for(let l of[0,Te,Ee,-Te]){let c=s+Math.round(-he(l))*18,h=r+Math.round(ue(l))*18;Math.abs(h)>10||t&&c===t[0]&&h===t[1]||i&&c===i[0]&&h===i[1]||Y(0,0,0,l,()=>Mm(-a,0,a,a,0,a,7))}E(0,-.31,4.04*Math.sign(r),On,.33,.98,Qe),bm(0,-1.72,0,e===0?1.36:2.64)})}var $c=0;function Kc(n,e,t,i,s){let r=($c*11+Math.floor($c/36)*7+4)%36;$c++;let o=_m[r],a=Math.min(s,i*o),l=a/o;e+=(s-a)*.5;let c=r%6/6,h=1-(1+Math.floor(r/6))/6,u=.001;re([n-l/2,e,t+.083],[n+l/2,e,t+.083],[n+l/2,e+a,t+.083],[n-l/2,e+a,t+.083],tp,1,[c+u,h+u,c+1/6-u,h+u,c+1/6-u,h+1/6-u,c+u,h+1/6-u]);let f=l>.3?Math.min(.34,.078*l):.077;for(let p of[-1,1]){for(let[x,v,m,d,_]of[[.51,1,.09,q,.91],[.15,.29,.244,Oc,.88],[.81,.43,.17,Oc,.73]]){let g=v*f;E(n+p*(l/2+f*x),e-f,t+m,g,a+f*2,m*1.04,d,_),E(n,e+.5*a+p*(a*.5+f*x)-g*.5,t+m,l+1.52*f,g,m*1.04,d,_)}if(a>3.6)for(let x of[e,a+e])xt(n+p*(l/2+f*.62),x,t+.31,f*.94,f*.37,Oc,8)}a>4.25&&E(n,e-f*.83,t+.329,.21*l,f*.71,.029,de,.75)}function e3(){let n=Z_+10;E(0,-11.6,0,Co*2+2,1.61,Jc*2+2,Qe);for(let e of[-1,1])Y(0,0,Jc*e,e>0?Ee:0,()=>{E(0,-10,-.44,Co*2,n,.88,Du);for(let t=-3;t<=3;t++)E(t*9,-10,.06,.32,n,.32,N,.82),E(t*9,-10,.28,.13,n,.19,q);for(let t=0;t<=Y_;t++){let i=t*wi,s=Ua[t],r=s[1]===e*9?s[0]*-e:s[0]*e;hn(r,i,.06,4.91,8.19,3),lt(r,i,.04,7.6,9.81,.49,N,1,!0,14,.41);for(let o of[-1,1])E(r+3.68*o,i,.39,.31,5.29,.5,N),E(r+3.68*o,i+4.69,.39,.63,.59,.92,K);for(let o=-3;o<=3;o++){let a=o*9;if(a===r)continue;let l=Ua[t-1],c=l&&(l[1]===e*9?l[0]*-e:l[0]*e)===a,h=i+(c?2.01:.59),u=c?5.32:6.98;if((t*13+o*53+e)%3===0)for(let f of[-1,1])Kc(a+2.03*f,h,.23,3.23,u);else Kc(a,h,.21,6.85,u)}}for(let t=-3;t<=3;t++)Kc(t*9,-8.49,.17,6.77,6.74),Ge(t*9,166.64,.06,5.41,7.84,2,!0,2.27);for(let t of[-9.4,-.38,165.19,174.89])E(0,t,.16,Co*2,.44,.55,K)}),Y(Co*e,0,0,e*Te,()=>{E(0,-10,-.49,Jc*2+1,n,.98,Du);for(let t=-1;t<=1;t++){let i=t*8.67;E(i-4.32,-10,.32,.83,n,.96,N),E(i-3.95,-10,.72,.28,n,.51,K);for(let s=0;s<5;s++){let r=-7.9+s*4*wi;if(t===0){Ge(0,r+.77,.06,6.13,29.86,3,!0,2.05,!0);for(let o=1;o<=3;o++)E(0,r+6.23*o,.26,6.35,.37,.44,N)}else for(let o=0;o<4;o++)Kc(i,r+o*wi+.71,.11,6.41,6.95);E(i,r+33.34,.11,8.68,.91,1.03,K)}Ge(i,166.64,.11,5.67,7.85,2,!0,2.23,!0)}});E(0,175.85,0,Co*2+1,.71,Jc*2+1,q,.67);for(let e=-3;e<=3;e++)Y(e*9,0,0,Te,()=>{lt(0,164.82,0,25.1,10.61,.87,q,1.11,!1,20,.45),E(0,174.32,0,27,.93,.82,q);for(let t of[-1,1])W([t*12.72,168,0],[4.67*t,174.78,0],.49,.72,q);bm(0,174.32,0,3.84)});for(let e=-4;e<=4;e++)E(0,175.31,e*2.97,Co*2,.63,.42,q)}function Sm(){tn(771),$c=0,Y(838,0,733,0,()=>{e3(),Je("Stairwell \xB7 leaded windows, portraits and doorways","stairWall");for(let n=0;n<2;n++)Y(0,0,0,n*Ee,()=>{for(let[e,t]of Ua.entries()){let i=Ua[e+1];Q_(t,e,Ua[e-1],i),i&&K_(t,i,e)}Je(n?"Grand Staircase \xB7 west flights":"Grand Staircase \xB7 east flights","stairs")})})}function wm(){Y(838,0,733,0,()=>{let n=r=>46.1-(r-188)*.343;function e(r,o,a,l,c,h=48){let u=f=>[ue(He*f/h)*o,r,he(He*f/h)*o];for(let f=0;f<h;f++)W(u(f),u(f+1),a,l,c)}function t(r,o,a,l,c,h,u=12,f=.82){let p=[0,r,o];for(let x=1;x<=u;x++){let v=x*Te/u,m=[0,r+(l-r)*he(v),o-(o-c)*(1-ue(v))];W(p,m,f*a,f*h,q,1.31),p=m}}yt(24,0,(r,o)=>{W([0,188,46.1],[0,321,1.06],.89,1.21,q),E(0,172,41,1.19,16.45,1.47,q),W([0,172,40.53],[0,188,0],1.06,1.18,q),t(176.3,40.87,1.12,188,.31,1.13);for(let a=0;a<6;a++){let l=188.2+a*19.2,c=n(l);W([0,l,0],[0,l,c],.86,1.01,q,1.22),r%3===0&&(W([0,l,c-.42],[0,l+19.2,1.27],.86,.91,q),c>20&&W([0,l,1.41],[0,l+19.2,c-7.2],.67,.88,q));let h=he(Ee/12)*(c-6.61),u=ue(Ee/12)*(c-6.61);W([0,l,c],[h,l+19.2,u],.48,.59,q)}for(let a=0;a<4;a++){let l=a*Ee/48;W([he(l)*46.87,188.54,ue(l)*46.87],[he(l)*2.38,319,ue(l)*2.38],.229,.46,q,.86)}}),ee(0,186.82,0,1.51,.41,137.8,q,16);for(let r=0;r<7;r++){let o=188.2+r*19.2,a=n(o);e(o,a,.87,.98,q),ee(0,o-.7,0,1.67-r*.127,1.67-r*.127,1.4,me,12),r<5&&e(o+9.6,a-3.33,.43,.68,q)}for(let r=0;r<49;r++){let o=188.92+2.58*r,a=n(o)+1.26;e(o,a,.21,.29,q)}for(let r of[176.08,182.34,185.71,187.74])e(r,41.4,1.58,1.39,q);let i=[0,Ee*.5,Ee,Ee*1.5];for(let r=0;r<64;r++)i.push(He*(r+.39)/64);for(let r of[-1,1])for(let o of[-1,1])i.push((He+Math.atan2(o*14.21,r*32.29))%He);i.sort((r,o)=>r-o);function s(r,o,a){let l=a?o>157?44.69:39.63:Math.min(32.29/Math.abs(ue(r)),14.21/Math.abs(he(r)));return[l*ue(r),o,l*he(r)]}for(let r=-1;r<=19;r++){let o=r*10*.8635;for(let a=0;a<i.length;a++){let l=i[a],c=i[(a+1)%i.length];re(s(l,o,!1),s(l,o,!0),s(c,o,!0),s(c,o,!1),Qe),re(s(l,o-.67,!1),s(l,o-.67,!0),s(c,o-.67,!0),s(c,o-.67,!1),N,.62),re(s(l,o-.67,!1),s(l,o,!1),s(c,o,!1),s(c,o-.67,!1),N)}yt(12,38.23,()=>{E(0,o,-.07,1.16,8.63,1.86,N),E(0,o+7.29,-.57,1.51,.68,2.94,K)})}ee(0,-10.37,0,39.61,39.61,.46,N,72)}),Je("Staircase Tower \xB7 ring walks and structural roof trusses","framing")}function Tm(){ap(),nm(),cm(),um(),vm(),mp(),Sm(),wm()}function Am(n,e,t,i){let s=new Set,r=new k,o="",a=0,l=0,c=0,h=65;function u(d){n.fov=Vn.clamp(d,15,101),e.rotateSpeed=.348*n.fov/65,n.updateProjectionMatrix(),i()}function f(d,_=n.fov){o=d||"",a=0,s.clear(),e.enablePan=e.enableZoom=!o,e.minDistance=o?.04:3,e.maxDistance=o?.41:2750,n.near=o?.08:.7,o?(r.copy(e.target).sub(n.position).normalize(),e.target.copy(n.position).addScaledVector(r,.12),e.maxPolarAngle=Math.PI-.003,h=er(n.aspect,o).fov,u(_)):(e.rotateSpeed=.61,n.updateProjectionMatrix())}function p(d){a=Vn.clamp(a+d,-1.35,1.35)}function x(){let d=performance.now(),_=Math.min(.055,(d-c)/1e3);if(c=d,!o)return;if(a!==0){let F=a*(Math.abs(a)<35e-5?1:.32);u(n.fov*Math.exp(F)),a-=F}if(!s.size)return;let g=e.target,y=+s.has("w")-s.has("s"),S=+s.has("d")-s.has("a");n.getWorldDirection(r),r.y=0,r.normalize();let w=_*(s.has("shift")?o==="approach"?50:29:12)/Math.max(1,Math.hypot(y,S)),b=g.x+(r.x*y-r.z*S)*w,C=g.z+(r.z*y+r.x*S)*w,M=g.y+(+s.has("e")-s.has("q"))*w,T=g.clone(),P=Vn.clamp;if(o==="hall"){let[F,I]=yi(b,C),[D,U]=Ni(P(F,-62,72),P(I,-15.37,15.37));g.set(D,P(M,8.03,52.31),U)}else if(o==="approach"){let[F,I]=yi(b,C),D=P(F,80.1,600.3),U=D>251?6.61:D>227?10.75:D>106?43.44:D>94?10.17:4.14,[O,V]=Ni(D,P(I,-U,U)),j=ne=>ne<88?_i:_i/11*P(10-(ne-93.9)/.8635,0,10),ie=j(yi(g.x,g.z)[0]);g.set(O,P(M-ie,2.38,12.62)+j(D),V)}else if(o==="stairs")g.set(P(b,808.61,867.39),P(M,-6.03,171.87),P(C,721.27,744.73));else if(o==="observatory")g.set(P(b,820.87,845.31),P(M,234.57,252.57),P(C,425.66,444.38));else{let[F,I,D]=yo(P((b-94)/372,.01,.983));g.set(F,P(M,I+2.19,I+7.08),P(C,D-3.32,D+3.32))}n.position.add(r.copy(g).sub(T)),i()}function v(d,_){return n.updateMatrixWorld(),r.set(d/innerWidth*2-1,1-_/innerHeight*2,.5).unproject(n).sub(n.position).normalize(),{eye:e.target.clone().addScaledVector(r,-.12),aim:e.target.clone(),fov:n.fov<h*.6?h:h*.47}}addEventListener("keydown",d=>{!o||d.metaKey||d.ctrlKey||d.altKey||document.querySelector("dialog[open]")||["w","a","s","d","e","q","shift"].includes(d.key.toLowerCase())&&s.add(d.key.toLowerCase())}),addEventListener("keyup",d=>s.delete(d.key.toLowerCase())),addEventListener("blur",()=>s.clear());let m=d=>Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY);return t.addEventListener("touchstart",d=>{l=d.touches.length===2?m(d.touches):0},{passive:!0}),t.addEventListener("touchmove",d=>{if(!o||d.touches.length!==2)return;let _=m(d.touches);l&&_>0&&u(n.fov*l/_),l=_},{passive:!0}),{enter:f,step:x,lens:p,forwardTo:v,get active(){return!!o},get mode(){return o}}}function Em(n,e,t){let i=t.width,s=t.height,r=new oi(-760,760,485,-485,10,2e3);r.position.set(725,1200,530),r.up.set(0,0,-1),r.lookAt(725,0,530);let o=n.children.filter(v=>v.visible&&(!v.userData.category||v.name==="Highlands"));o.forEach(v=>v.visible=!1);let a=new pt({side:ln,uniforms:{lake:{value:nt}},vertexShader:`
   attribute vec4 surface;
   varying vec4 data;
   void main(){
    data=vec4(position.y,normal.x*.65+normal.z*.35,surface.x,normal.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform float lake;
   varying vec4 data;
   void main(){
    if(data.x<lake)discard;
    float land=step(11.5,data.z)*step(data.z,15.5);
    float height=clamp((data.x+190.)/560.,0.,1.);
    gl_FragColor=vec4(height,.5+data.y*.5,land,1.);
   }`}),l=new bt(i,s,{minFilter:Qt,magFilter:Qt}),c=new bt(i,s,{depthBuffer:!1}),h=e.getClearColor(new ht);e.setClearColor(33023),e.setRenderTarget(l),n.overrideMaterial=a,e.render(n,r),n.overrideMaterial=null,o.forEach(v=>v.visible=!0),e.setClearColor(h);let u=new pt({uniforms:{sheet:{value:l.texture},pixel:{value:new Ne(1/i,1/s)}},vertexShader:`
   varying vec2 v;
   void main(){v=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 v;
    uniform sampler2D sheet;
    uniform vec2 pixel;
    float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    void main(){
     vec3 p=texture2D(sheet,v).rgb;
     float line=0.;
     for(int i=0;i<4;i++){
      vec2 u=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(-1,0):vec2(0,-1);
      vec3 diff=abs(texture2D(sheet,v+pixel*u).rgb-p);
      line=max(line,clamp(diff.r*53.+diff.g*1.15+diff.b,0.,1.));
     }
     float grid=step(.984,max(fract(v.x*30.4),fract(v.y*19.4)));
     float contour=step(.822,fract(p.r*21.12));
     float wave=step(.925,fract(v.y*155.+.22*sin(v.x*147.)));
     vec3 ink=vec3(.91,.826,.628);
     vec3 bg=vec3(.067,.148,.196);
     float paper=hash(gl_FragCoord.xy)*.022;
     float fill=.08+p.r*.35+p.g*.16;
     if(p.b>.5){fill=.037+p.r*.11+contour*.069+line*.1;if(p.r<.024)fill=wave*.054;}
     else fill+=line*.54;
     gl_FragColor=vec4(mix(bg,ink,fill+grid*.055)+paper,1.);
    }`}),f=new Gt(new zn(2,2),u);f.frustumCulled=!1,e.setRenderTarget(c),e.render(f,r),e.setRenderTarget(null);let p=new Uint8Array(i*s*4);e.readRenderTargetPixels(c,0,0,i,s,p);let x=t.getContext("2d");x.putImageData(new ImageData(new Uint8ClampedArray(p.buffer),i,s),0,0),x.save(),x.scale(i/1520,s/970),x.translate(35,-45);for(let[v,m,d,_]of[[817,345,833,434],[747,688,806,722],[916,670,849,718]])x.beginPath(),x.moveTo(v,m),x.lineTo(d,_),x.lineWidth=4,x.strokeStyle="#132733",x.stroke(),x.lineWidth=1.5,x.strokeStyle="#f7e5bc",x.stroke(),x.beginPath(),x.arc(d,_,3.7,0,Math.PI*2),x.fillStyle="#f7e5bc",x.fill();x.restore(),f.geometry.dispose(),l.dispose(),c.dispose(),a.dispose(),u.dispose()}function Cm(n,e,t,i,s=!1){let r=s?185:1520,o=r*i/t,a=new oi(-r*.5,r*.5,o*.5,-o*.5,1,4400),l=s?new k(834,66,832):new k(748,103,563),c=s?-yn:.822,h=new k(Math.sin(c),0,Math.cos(c));a.position.copy(l).addScaledVector(h,2e3),a.lookAt(l),s&&a.layers.set(2);let u=n.children.filter(b=>b.visible&&(!b.userData.category||b.name==="Highlands")),f=n.children.filter(b=>s&&b.layers.isEnabled(2)&&!b.visible&&b.userData.category),p=e.getRenderTarget(),x=e.getClearColor(new ht),v=e.getClearAlpha(),m=n.overrideMaterial,d=new bt(t,i,{minFilter:Qt,magFilter:Qt}),_=new bt(t,i,{depthBuffer:!1}),g=new pt({uniforms:{sectionView:{value:s},direction:{value:h},focus:{value:l},lake:{value:nt}},side:ln,vertexShader:`attribute vec4 surface;
  varying vec3 P,N;
  varying float M;
  void main(){ P=position;N=normal;M=surface.x;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 P,N;varying float M;
  uniform bool sectionView;uniform vec3 direction,focus;uniform float lake;
  void main(){
    if(P.y<lake)discard;
    float v=dot(direction,P-focus);
    if(sectionView&&v>.27)discard;
    float slope=dot(N,vec3(.37,.66,.53));
    float depth=clamp(.5+v/(sectionView?67.:1730.),.001,.999);
    float group=(M>11.5&&M<15.9)?.10:(M==9.||M==21.?.95:(M==2.?.40:.69));
    gl_FragColor=vec4(depth,slope*.46+.5,group,1.);
  }`}),y=new pt({uniforms:{sheet:{value:d.texture},pixel:{value:new Ne(1/t,1/i)},isSection:{value:s}},vertexShader:"varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   varying vec2 v;
   uniform vec2 pixel;
   uniform sampler2D sheet;
   uniform bool isSection;
   void main(){
    vec4 p=texture2D(sheet,v);
    float line=0.;
    for(int i=0;i<4;i++){
     vec2 t=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(-1,0):vec2(0,-1);
     vec4 d=abs(p-texture2D(sheet,v+pixel*t));
     line=max(line,clamp(max(d.a,d.r*31.+d.g*1.38+d.b*.58),0.,1.));
    }
    vec3 paper=vec3(.067,.148,.196),warm=vec3(.93,.855,.69);
    float hatch=step(.802,fract((gl_FragCoord.x+gl_FragCoord.y)/8.));
    float shade=p.b<.2?.064+p.g*.096+.088*hatch:((p.b<.54?.116:.18)+.202*p.g);
    if(p.b>.9)shade=.47;
    if(isSection)shade*=.7;
    float value=clamp(shade*p.a+line*((p.b<.2&&p.a>.1)?.19:.61),0.,1.);
    gl_FragColor=vec4(mix(paper,warm,value),1.);
   }
  `}),S=new Gt(new zn(2,2),y);S.layers.enableAll(),S.frustumCulled=!1;let w=new Uint8Array(t*i*4);try{u.forEach(b=>b.visible=!1),f.forEach(b=>b.visible=!0),n.overrideMaterial=g,e.setClearColor(0,0),e.setRenderTarget(d),e.render(n,a),e.setRenderTarget(_),e.render(S,a),e.readRenderTargetPixels(_,0,0,t,i,w)}finally{e.setRenderTarget(p),e.setClearColor(x,v),u.forEach(b=>b.visible=!0),f.forEach(b=>b.visible=!1),n.overrideMaterial=m,S.geometry.dispose(),d.dispose(),_.dispose(),g.dispose(),y.dispose()}return new ImageData(new Uint8ClampedArray(w.buffer),t,i)}var Rm="#112632",Oi="#f1dfbc",Ti="#d2b581",Qc="#a9bab7";async function Pm(n,e,t,i){await document.fonts.ready;let s=document.createElement("canvas");s.width=3840,s.height=3150;let r=s.getContext("2d",{alpha:!1}),o=(b,C,M,T,P=Oi,F="left",I="Cinzel",D=0)=>{r.fillStyle=P,r.textAlign=F,r.textBaseline="alphabetic",r.font=T+"px "+I+",Georgia,serif",r.letterSpacing=D+"px",r.fillText(b,C,M)},a=(b,C,M,T,P=Ti,F=2)=>{r.strokeStyle=P,r.lineWidth=F,r.beginPath(),r.moveTo(b,C),r.lineTo(M,T),r.stroke()},l=(b,C,M,T,P=Ti,F=1.5)=>{r.strokeStyle=P,r.lineWidth=F,r.strokeRect(b,C,M,T)},c=(b,C,M,T,P)=>{r.beginPath(),r.arc(b,C,M,0,Math.PI*2),r.fillStyle=T,r.fill(),P&&(r.strokeStyle=P,r.lineWidth=2.5,r.stroke())},h=(b,C,M)=>o(b,C,M,29,Ti,"left","Cinzel",2.8),u=b=>String(b+1).padStart(2,"0"),f=(b,C,M,T)=>{let P=M/4;for(let F=0;F<4;F++)F%2===0&&(r.fillStyle=Ti,r.fillRect(b+P*F,C,P,12)),l(b+P*F,C,P,12);for(let F=0;F<=4;F+=2)o(F*T/4+(F===4?" m":""),b+P*F,C-13,24,Oi,"center","Georgia")};r.fillStyle=Rm,r.fillRect(0,0,s.width,s.height),l(38,38,3764,3074,Ti,3),l(51,51,3738,3048,Ti,1);for(let b of[51,3789])for(let C of[51,3099])c(b,C,7,Ti);o("HOGWARTS CASTLE",103,157,78,Oi,"left","Cinzel",9),o("Architectural study",3736,117,42,Oi,"right","Cinzel",4),o("FILM RECONSTRUCTION      /      SHEET   01",3736,165,23,Ti,"right","Cinzel",3),a(96,204,3744,204),a(96,2008,3744,2008),a(2817,221,2817,3060),h("A    \xB7    Site plan",101,258);let p=100,x=291,v=2672,m=Math.round(v*970/1520),d=v/1520;r.drawImage(t,p,x,v,m),l(p,x,v,m,"#a78e65",1.65);for(let b=0;b<i.length;b++){let[C,,,M]=i[b];if(!M)continue;let T=p+(M[0]+35)*d,P=x+(M[1]-45)*d;c(T,P,29,Rm,Oi),o(u(b),T,P+9,26,Oi,"center","Cinzel",-.25)}r.save(),r.translate(2608,474),o("N",0,-87,30,Oi,"center");for(let b=0;b<32;b++){let C=b*Math.PI/16,M=Math.sin(C),T=Math.cos(C),P=b%8?66:94;a(M*56,T*56,M*P,T*P,b%8?Qc:Ti,b%8?1.3:2.1)}r.beginPath(),r.arc(0,0,58,0,2*Math.PI),r.strokeStyle=Ti,r.stroke(),r.beginPath(),r.moveTo(0,-76),r.lineTo(16,19),r.lineTo(0,9),r.lineTo(-16,19),r.closePath(),r.fillStyle=Oi,r.fill(),r.restore(),f(160,1933,100*d*.8635/.3048,100),h("Key    /    Viewpoints",2877,258);for(let b=0;b<i.length;b++){if(!i[b][3])continue;let C=341+b*1476/(i.length-1);o(u(b),2883,C,30,Ti,"left","Cinzel",.78),o(i[b][0],2986,C,39,Oi,"left","Georgia"),b!==i.length-1&&a(2883,C+23,3737,C+23,"#405556",1.29)}a(2883,1882,3737,1882),o("Plan and elevation share one scale.",2885,1936,30,Qc,"left","Georgia"),o("Dimensions are approximate.",2885,1976,30,Qc,"left","Georgia"),h("B    \xB7    Elevation from the Black Lake",101,2065);let _=980,g=2082;r.putImageData(Cm(n,e,v,_),100,g);let y=g+_/2+(103-nt)*d,S=g+_/2+103*d;a(100,y,100+v,y,Ti,2),r.setLineDash([12,8]),a(100,S,630,S,"#9e977e",1.46),a(100,y-184.5*.8635*d,100+v,S,"#b7ac8c77",1.2),r.setLineDash([]),o("COURT   +56.24 m",105,S-18,24,Oi,"left","Cinzel",1.3),o("LAKE   \xB10 m",105,y-15,24,Oi,"left","Cinzel",1.3),h("C    \xB7    Great Hall section",2877,2065),r.putImageData(Cm(n,e,878,791,!0),2870,2102);let w=878/185;return f(2923,2941,20*w*.8635/.3048,20),a(2879,2986,3738,2986),o("Longitudinal section through the nave.",2882,3040,31,Qc,"left","Georgia"),s}var qe=n=>document.querySelector(n),Oa=n=>'<svg><use href="#'+n+'"/></svg>',Ju=n=>String(n+1).padStart(2,"0"),t3=ci.map(n=>Zt[n]).filter(n=>n[3]);function Im(n){let e=n.renderer.domElement,t={2:[13,"Enter Great Hall"],13:[2,"Exit Great Hall"],10:[14,"Enter bridge"],14:[10,"Exit bridge"],8:[16,"Enter observatory"],16:[8,"Exit observatory"],4:[18,"Enter staircase"],18:[4,"Exit staircase"],17:[4,"Grand Staircase"]},i=!1,s,r=0,o=-1;function a(_){if(_===Qs.length)return n.setView(13);let[g,y,S,w]=Qs[_];n.setView(21,[rs(g,y),rs(S,w)])}function l(_){if(r!==21)return;_??=n.controls.target;let g=yi(_.x,_.z)[0],y=g>346?0:g>190?1:g>113?2:3;if(o===y)return;let S=qe("#passage");S.innerHTML=Oa("doorway")+Qs[y][4],S.onclick=()=>a(y+1),o=y}let c=(_,g,y)=>{qe(_).hidden=!y,qe(g).setAttribute("aria-expanded",y)};function h(){c("nav","#views",!1),c("#times","#light",!1),c("#cutmenu","#section",!1);for(let _ of document.querySelectorAll("dialog[open]"))_.close()}function u(_,g=0){let y=ci.indexOf(_),S=y+g;qe("#prev").disabled=S===0,qe("#next").disabled=S===ci.length-1,qe("#count").textContent=Ju(y)+" / "+ci.length,qe("#views").setAttribute("aria-label",Zt[_][0]+", view "+(y+1)+" of "+ci.length)}let f=(_,g=_,y=0)=>{h(),r=g,qe("#views span").textContent=Zt[_][0],u(_,y),qe("#slice").hidden=!Zt[g][5],qe("#depth").value=g===19?454:533;for(let b of document.querySelectorAll("[data-section]"))b.setAttribute("aria-current",+b.dataset.section===(Zt[g][5]?g:0));let S=t[g],w=qe("#passage");w.hidden=!S&&![3,5,21].includes(g),o=-1,S?(w.innerHTML=Oa("doorway")+S[1],w.onclick=()=>n.setView(S[0])):(g===3||g===5)&&(w.innerHTML=Oa("doorway")+(g===3?"Stand in the court":"Walk the viaduct"),w.onclick=()=>a(g===3?2:0));for(let b of document.querySelectorAll("[data-id]"))b.setAttribute("aria-current",+b.dataset.id===_)};function p(_){qe("#light").innerHTML=Oa(bo[_][1]),qe("#light").title=bo[_][0]+" \xB7 Change light (L)",qe("#times").querySelectorAll("button").forEach((g,y)=>g.setAttribute("aria-current",_===y)),c("#times","#light",!1)}function x(){h(),i||(Em(n.scene,n.renderer,qe("#sheet canvas")),i=!0),qe("#plan").showModal()}for(let[_,g]of ci.entries()){let[y,,,S]=Zt[g],w=document.createElement("button");if(w.innerHTML="<b>"+Ju(_)+"</b>"+y,w.dataset.id=g,qe("nav").appendChild(w),w.onclick=()=>n.setView(g),!S)continue;let b=w.cloneNode(!0),C=w.cloneNode(!1);C.title=y,C.ariaLabel=y,C.textContent=Ju(_),C.style.left=(S[0]+35)/15.2+"%",C.style.top=(S[1]-45)/9.7+"%",qe("#pins").appendChild(C),qe("#index").appendChild(b);for(let M of[b,C,w])M.onclick=()=>n.setView(g),M.onmouseenter=()=>{C.classList.add("hot"),b.classList.add("hot")},M.onmouseleave=()=>{C.classList.remove("hot"),b.classList.remove("hot")}}for(let[_,[g,y]]of bo.entries()){let S=document.createElement("button");S.innerHTML=Oa(y)+g,S.onclick=()=>n.setLight(_),qe("#times").appendChild(S)}for(let[_,g,y,S]of zc){let w=document.createElement("button");w.dataset.detail=_,w.textContent=g,w.onclick=()=>n.setView(y,S),qe("#details").appendChild(w)}function v(_){let g={fast:"Lowers resolution as you move for a higher frame rate.",native:"Keeps the same resolution while moving. Shadows and reflections sharpen when you stop.",full:"Keeps every effect at full quality while moving. This can lower the frame rate."};for(let y of document.querySelectorAll("[data-quality]"))y.setAttribute("aria-pressed",String(_===y.dataset.quality));qe("#quality-note").textContent=g[_]}for(let _ of document.querySelectorAll("[data-quality]"))_.onclick=()=>n.setQuality(_.dataset.quality);qe("#views").onclick=()=>{let _=qe("nav").hidden;h(),c("nav","#views",_),_&&qe("nav [aria-current=true]")?.scrollIntoView({block:"nearest"})},qe("#light").onclick=()=>{let _=qe("#times").hidden;h(),c("#times","#light",_)},qe("#section").onclick=()=>{let _=qe("#cutmenu").hidden;h(),c("#cutmenu","#section",_)};for(let _ of document.querySelectorAll("[data-section]"))_.onclick=()=>n.setView(+_.dataset.section);qe("#depth").oninput=n.request,qe("#leave").onclick=()=>n.setView(r===19?2:4),qe("#prev").onclick=()=>n.inc(-1),qe("#next").onclick=()=>n.inc(1),qe("#reset").onclick=()=>n.setView(0),qe("#atlas").onclick=x,qe("#help").onclick=()=>{h(),qe("#guide").showModal()},qe("#save").onclick=async()=>{let _=qe("#save");_.disabled=!0,_.querySelector("span").textContent="Preparing\u2026";try{let g=await Pm(n.scene,n.renderer,qe("#sheet canvas"),t3),y=await new Promise(w=>g.toBlob(w,"image/png")),S=document.createElement("a");S.href=URL.createObjectURL(y),S.download="Hogwarts-plan.png",S.click(),setTimeout(()=>URL.revokeObjectURL(S.href),2e4)}finally{_.disabled=!1,_.querySelector("span").textContent="Save drawing"}},qe("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{let _=qe("#notice");_.textContent="This window does not allow fullscreen. Press H to hide the controls.",_.hidden=!1,clearTimeout(s),s=setTimeout(()=>_.hidden=!0,4100)}},document.addEventListener("fullscreenchange",()=>{qe("#full").setAttribute("aria-pressed",!!document.fullscreenElement),qe("#full").title=document.fullscreenElement?"Exit fullscreen (F)":"Fullscreen (F)"}),document.fullscreenEnabled||(qe("#full").hidden=!0),document.querySelectorAll("dialog").forEach(_=>_.onclick=g=>{(g.target===_||g.target.closest("button.close"))&&_.close()}),document.addEventListener("keydown",_=>{if(_.ctrlKey||_.altKey||_.metaKey||document.getElementById("loading"))return;let g=_.key.toLowerCase();if(!(_.target.id==="depth"&&g.startsWith("arrow"))){if(g==="escape"){h(),qe("#ui").hidden=!1;return}if(g==="m"){qe("#plan").open?h():x();return}document.querySelector("dialog[open]")||(g==="x"&&n.setView(r===19?20:r===20?0:r===4||r===18?20:19),g==="t"&&n.setView(Zt.findIndex(y=>y[4]==="stairs")),g==="o"&&n.setView(Zt.findIndex(y=>y[4]==="observatory")),g==="g"&&n.setView(Zt.findIndex(y=>y[4]==="hall")),g==="v"&&a(0),(g==="r"||g==="home")&&n.setView(0),(g==="arrowright"||g==="arrowleft")&&(_.preventDefault(),_.repeat||n.inc(g==="arrowright"?1:-1)),g==="f"&&qe("#full").click(),g==="l"&&n.nextLight(),g==="h"&&(qe("#ui").hidden=!qe("#ui").hidden,h()),g==="?"&&qe("#help").click())}}),e.addEventListener("pointerdown",h);let m=qe("#bearing svg"),d=_=>m.style.transform="rotate("+_+"rad)";return n.controls.addEventListener("change",()=>{d(n.controls.getAzimuthalAngle()),l()}),d(n.controls.getAzimuthalAngle()),{display:f,arrows:u,quality:v,light:p,close:h,approach:l,compass:d}}var Ku=nt+1.75;function Lm(n,e,t,i,s,r,o){let a=new k,l=new k,c=new Ne,h=new k,u=0,f=!1,p=0,x=0;function v(){u=0,f=!1}function m(g,y){c.set(g/innerWidth,1-y/innerHeight);let S=i(c);n.updateMatrixWorld(),n.getWorldDirection(h),a.set(c.x*2-1,c.y*2-1,.5).unproject(n).sub(n.position).normalize();let w=e.getDistance();return Math.min(S,w*1.64)/a.dot(h)}function d(g){if(g.ctrlKey&&g.deltaY===0)return;g.preventDefault(),g.stopImmediatePropagation();let y=g.ctrlKey?.009:.0017,S=g.deltaY*y*(g.deltaMode===1?16:g.deltaMode===2?360:1);if(r.active)return r.lens(S);if(!f||Math.abs(p-g.clientX)+Math.abs(x-g.clientY)>5){p=g.clientX,x=g.clientY;let w=m(p,x);l.copy(n.position).addScaledVector(a,w),f=!0}u=Vn.clamp(u+S,-1.76,1.76),s()}function _(){let g=e.getDistance();if(e.maxPolarAngle=Math.PI*.5+Math.asin(Vn.clamp((e.target.y-Ku)/g,-.2,.61)),u===0)return!1;let y=u*(Math.abs(u)<35e-5?1:.31);u-=y;let S=l.distanceTo(n.position),w=Vn.clamp(Math.exp(y),Math.max(e.minDistance/g,Math.min(1,3.5/S)),e.maxDistance/g),b=a.copy(l).sub(n.position).multiplyScalar(1-w);return n.position.y+b.y<Ku&&(b.y=Ku-n.position.y),n.position.add(b),n.getWorldDirection(h),e.target.copy(n.position).addScaledVector(h,g*w),e.update(),!0}return t.addEventListener("wheel",d,{passive:!1,capture:!0}),t.addEventListener("pointerdown",v),addEventListener("resize",v),document.querySelector("#depth").addEventListener("input",v),t.addEventListener("dblclick",g=>{if(g.button!==0)return;if(r.active)return o(r.forwardTo(g.clientX,g.clientY));let y=m(g.clientX,g.clientY),S=Vn.clamp(y*.41,5,1250),w=n.position.clone().addScaledVector(a,y);o({eye:w.clone().addScaledVector(a,-S),aim:w,fov:n.fov})}),{step:_,stop:v}}function n3(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d");e.lineCap="round";function t(s,r,o,a,l,c){c=~~c,e.strokeStyle="rgb("+c+","+c+","+c+")",e.lineWidth=l,e.beginPath(),e.moveTo(s,r),e.lineTo(o,a),e.stroke()}for(let s=0;s<4;s++){e.save(),e.translate(s%2*512,(1-(s>>1))*512),e.beginPath(),e.rect(5,5,502,502),e.clip();let r=le(-32,32),o=le(448,475),a=c=>[256+r*he(c*2.7),498-c*o];for(let c=0;c<18;c++)t(...a(c/18),...a((c+1)/18),8-c*.34,87+c*3);let l=13+s;for(let c=0;c<l;c++)for(let h of[-1,1]){let u=(c+le(-.46,.38))/l,[f,p]=a(u),x=(1-Math.max(0,u))**.86*le(125,224),v=x*le(.2,.73)+le(13,32),m=le(-19,22),d=le(.75,1.09),_=y=>[f+h*y*x,p-y*v+he(y*3.1)*m];for(let y=0;y<6;y++)t(..._(y/6),..._((y+1)/6),5-y*.55,114*d);let g=Math.floor(x/9.9);for(let y=0;y<g;y++){let S=y/g,[w,b]=_(S),C=h*le(14,38),M=le(13,42)*(y%2?1:-1)-v*.093,T=d*(141+56*S)*le(.74,1.09);t(w,b,w+C,b+M,3.1,T);for(let P=0;P<12;P++){let F=P/12,I=w+C*F,D=b+M*F,U=le(6.4,16.5),O=(P%2?-.87:.89)+le(-.48,.43)+Math.atan2(M,C);t(I,D,I+U*ue(O),D+U*he(O),le(1.3,3.85),T*le(.69,1.28))}}}e.restore()}let i=new xr(n);return i.anisotropy=2,i}function i3(n){let e=[],t=[],i=[],s=[],r=[],o=(h,u,f,p,x,v,m,d,_,g)=>{e.push(h,u,f),t.push(p,x),i.push(14,_,1,g),s.push(v,m,d)};for(let h=0;h<=6;h++){let u=He*h/6,f=ue(u),p=he(u);o(.019*f,-.25,.019*p,-1,0,f,0,p,.48,.2),o(.003*f,.936,.003*p,-1,0,f,0,p,.75,.12),h&&r.push(h*2-2,h*2-1,h*2,h*2,h*2-1,h*2+1)}let l=55+n*3;for(let h=0;h<l;h++){let u=h/l,f=.095+n*.032,p=f+(1-f)*u,x=2.399*h+le(-.23,.23),v=ue(x),m=he(x),d=le(.142,.247)*Math.pow(1-u,.66),_=d*le(.36,.597)+.008,g=le(.79,.98)+u*.14,y=le(.04,.64),S=le(-.49,.013)+u*.78,w=~~le(0,4),b=le(-.71,.71),C=le(.51,1.13),M=e.length/3;for(let T of[0,1])for(let P of[-1,0,1]){let F=T?1.19:-.049,I=v*F*d-m*_*P,D=m*F*d+v*_*P,U=p+d*S*F+_*P*b-_*C*Math.abs(P)+T*.046;o(I,U,D,((P+1)*.5+w%2)*.5,(T+(w>>1))*.5,.81*v-.49*m*P,.59,.81*m+.49*v*P,g*(T?1.04:.62),y)}r.push(M,M+1,M+3,M+3,M+1,M+4,M+1,M+2,M+4,M+4,M+2,M+5)}let c=new wn;for(let[h,u,f]of[["position",e,3],["normal",s,3],["uv",t,2],["surface",i,4]])c.setAttribute(h,new cn(u,f));return c.setIndex(r),c}function s3(n){let e=new wn;for(let[i,s]of Object.entries(n.attributes))e.setAttribute(i,s);let t=Array.from(n.index.array.subarray(0,36));for(let i=14,s=0;i<n.attributes.position.count;i+=6,s++)s%4!==2&&t.push(i,i+2,i+3,i+3,i+2,i+5);return e.setIndex(t),e}function Dm(n,e){tn(37);let t=Rp(e,n3()),i=Array.from({length:4},(h,u)=>i3(u)),s=i.map(s3),r=[];tn(3803935377);let o=new Map,a=new Fn;for(let h=0;h<21e3;h++){let u=le(-384,1770),f=le(-330,951);if(u>435&&u<1090&&f>144&&f<795||u>540&&u<1301&&f>519||u>262&&u<307&&f>299&&f<365||u<178&&Math.abs(f-662)<47||u>100&&u<466&&Math.abs(f-662)<23||u>1294&&Math.abs(f-(489-(u-1314)*.66))<24)continue;let p=En(u*.008,f*.0115)+En(u*.024,f*.024)*.456,x=u>1098||f>275&&u>154;if(p<le(-.94,.19)+(x?.45:0)||Ma(u,f)[0]<14)continue;let v=ba(u,f);if(v<-102||v>128||Math.abs(ba(u+4,f)-v)+Math.abs(ba(u,f+4)-v)>9.36)continue;let d=~~le(0,4),_=[Math.floor(u/581),Math.floor(f/568),d].join(":"),g=le(13,46)*(.89+.22*p)*Ct(-184,-82,v)*(x?.8:1);u>964&&f>373&&(g*=.75),o.has(_)||o.set(_,{type:d,items:[]}),o.get(_).items.push([u,v,f,g])}let l=0;for(let{items:h,type:u}of o.values()){let f=new ys(i[u],t,h.length);f.name="Scots pines",f.userData.forest=!0,f.renderOrder=1,h.forEach(([p,x,v,m],d)=>{let _=m*le(.77,1.22);a.position.set(p,x-2.2,v),a.rotation.set(le(-.076,.076),le(0,He),le(-.073,.073)),a.scale.set(_,m,_),a.updateMatrix(),f.setMatrixAt(d,a.matrix),f.setColorAt(d,new ht(le(-.27,.37),le(.86,1.41),0))}),l+=h.length,f.computeBoundingSphere(),r.push({mesh:f,type:u}),n.add(f)}function c(h,u){for(let{mesh:f,type:p}of r){let x=f.boundingSphere;f.geometry=u&&x.center.distanceTo(h.position)>x.radius+136?s[p]:i[p]}}return{total:l,detail:c}}var Nm=`
uniform mat4 eyeToWorld,sunView;
uniform highp sampler2DShadow depthSun;
uniform vec3 sun;
float h(vec2 v){
 vec3 p=fract(vec3(v.xyx)*.1031);p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float weather(vec2 p){
 vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(u),h(u+vec2(1,0)),f.x),mix(h(u+vec2(0,1)),h(u+1.),f.x),f.y);
}
void main(){
 vec3 ray=mat3(eyeToWorld)*vec3((v*2.-1.)*vec2(size.x/size.y,1.)/fov,-1.);
 float farZ=depth(v);
 float dist=min(2450.,farZ*length(ray));
 ray=normalize(ray);
 float span=dist/float(STEPS);
 vec3 cam=eyeToWorld[3].xyz;
 float offset=interleaved(gl_FragCoord.xy);
 float density=0.,lit=0.;
 vec3 delta=ray*span;
 vec3 p=cam+delta*offset;
 vec3 sh=(sunView*vec4(p,1.)).xyz;
 vec3 stepLight=mat3(sunView)*delta;
 // The mist is deepest in the trough of the loch. Keep the upper towers
 // clear and stop the integration as soon as the ray rises out of the bank.
 for(int i=0;i<STEPS;i++){
  float y=max(0.,p.y+153.);
  float m=.086+.314*exp(-y*.0075)+1.23*exp(-y*.044);
  if(p.y>493.)m=0.;
  if(p.y<48.){
   float ridge=weather(p.xz*vec2(.0042,.0079)+p.y*.0096);
   m*=.28+1.49*ridge;
  }
  float visibility=1.;
  if(max(abs(sh.x),abs(sh.y))<1335.){
   vec2 atlas=vec2(.83333333,.25)+sh.xy*vec2(1./3.,.5)/2680.;
   visibility=texture(depthSun,vec3(atlas,(-sh.z-10.6)/3790.));
  }
  density+=m;lit+=m*visibility;
  p+=delta;sh+=stepLight;
 }
 float forward=pow(max(0.,dot(ray,sun)),8.);
 float factor=span*.00048;
 gl_FragColor=vec4(vec2(density,lit)*factor,forward,sqrt(min(1.,farZ/2400.)));
}
`,Fm=`
uniform sampler2D airMap;
uniform float airGain;
vec3 inscatter(vec3 c,float z){
 if(airGain<.001||z<11.)return c;
 vec4 air=texture2D(airMap,v);
 float limit=sqrt(min(1.,z/2400.));
 // Reject background light extrapolated onto nearby silhouettes.
 float valid=1.-smoothstep(.025,.25,abs(air.a-limit));
 float trans=(1.-exp(-.393*air.x))*valid*airGain;
 vec3 fog=mix(vec3(.442,.549,.652),vec3(.432,.465,.537),dusk);
 vec3 warm=mix(vec3(.323,.323,.28),vec3(.518,.354,.207),dusk);
 float lit=air.y/max(air.x,.002);
 vec3 scatter=fog+warm*lit*(.716+.93*air.z);
 scatter=mix(scatter,vec3(.133,.211,.323)*(.74+.51*lit),night);
 return mix(c,scatter,trans);
}
`;var r3="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Ba=`
 varying vec2 v;
 uniform sampler2D beauty,depthMap,aoMap,lightsMap;
 uniform vec2 size;
 uniform vec2 nearFar;
 uniform float fov,night,dusk;
 float depth(vec2 u){
   float d=texture2D(depthMap,u).x;
   return nearFar.x*nearFar.y/(nearFar.y-(nearFar.y-nearFar.x)*d);
 }
 vec3 point(vec2 u){
  return vec3((u*2.-1.)*vec2(size.x/size.y,1.)/fov,-1.)*depth(u);
 }
 float interleaved(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
`,o3=Ba+`
void main(){
 vec2 texel=1./size;
 vec2 uv=(floor(v*size)+.5)*texel;
 vec3 p=point(uv);
 if(p.z < -3100.){gl_FragColor=vec4(1.);return;}
 vec3 a=point(uv+vec2(texel.x,0.))-p,b=p-point(uv-vec2(texel.x,0.));
 vec3 c=point(uv+vec2(0.,texel.y))-p,d=p-point(uv-vec2(0.,texel.y));
 vec3 norm=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
 float spin=interleaved(gl_FragCoord.xy)*6.283;
 float rad=clamp(.5*fov*size.y*38./(-p.z),17.,130.);
 float fall=clamp(-p.z*.055,9.,85.);
 float occ=0.;
 vec2 dir=vec2(cos(spin),sin(spin));
 for(int j=0;j<22;j++){
  float t=(float(j)+.71)/22.;
  vec2 offset=round(dir*(1.26+rad*t*t));
  vec3 delta=point(uv+offset*texel)-p;
  float len=length(delta);
  float cosine=dot(norm,delta)/max(.001,len);
  float o=max(0.,cosine-.081)*max(0.,1.-len/fall);
  occ+=o;
  dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
 }
 float vis=clamp(exp(-occ*.120),.33,1.);
 gl_FragColor=vec4(vis,0.,0.,1.);
}
`,a3=Ba+`
void main(){
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){
  vec3 s=texture2D(beauty,v+(vec2(i%2,i/2)-.5)*1.6/size).rgb;
  float shine=smoothstep(.52,.98,s.r)*max(0.,s.r-s.b)*1.9;
  c+=s*(shine+.13*smoothstep(.62,1.,dot(s,vec3(.3,.6,.1))))*.25;
 }
 gl_FragColor=vec4(c,1.);
}
`,l3=Ba+Fm+`
uniform bool animateLake;
uniform float motion;
uniform sampler2D waves;
void main(){
 float z=depth(v);
 vec4 surface=texture2D(beauty,v);
 vec3 c=surface.rgb;
 vec2 delta=vec2(.768)/size;
 vec3 subpx=.25*(texture2D(beauty,v+delta).rgb+texture2D(beauty,v-delta).rgb+texture2D(beauty,v+vec2(delta.x,-delta.y)).rgb+texture2D(beauty,v+vec2(-delta.x,delta.y)).rgb);
 if(motion>.5){
  // Blend across hard silhouettes without smearing the grain inside a wall.
  vec3 diff=abs(c-subpx);
  float edge=smoothstep(.041,.194,max(max(diff.r,diff.g),diff.b));
  c+=clamp((c-subpx)*.223,vec3(-.021),vec3(.021))*(1.-edge);
  c=mix(c,subpx,edge*.34);
 }
 else{
  float edge=1.-smoothstep(.003,.063,fwidth(z)/max(4.,z));
  c+=clamp((c-subpx)*.32,vec3(-.028),vec3(.028))*edge;
 }
 // The water writes zero to alpha. MSAA resolves the coverage of slivers
 // between the pilings. Keep the static samples at the dry side of the edge.
 if(animateLake&&surface.a<.995){
  c=mix(c,texture2D(waves,v).rgb,smoothstep(.18,.99,1.-surface.a));
 }
 if(z<3100.){
  float wsum=0.,sum=0.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   vec2 u=v+vec2(i,j)*1.53/size;
   float w=1./(1.+abs(depth(u)-z)*49./max(13.,z));
   sum+=texture2D(aoMap,u).x*w;wsum+=w;
  }
  float f=mix(sum/wsum,1.,smoothstep(1600.,3100.,z));
  c*=mix(vec3(f*f,f*f,f),vec3(1.),.24);
 }
 c=inscatter(c,z);
 vec3 glow=vec3(0.);
 for(int j=1;j<6;j++)glow+=textureLod(lightsMap,v,float(j)).rgb;
 c+=glow*(.181+night*.287)*mix(.32,1.,smoothstep(23.,161.,z));
 c=max(vec3(0.),c-vec3(.031,.027,.017)*(1.-night*.82));
 c=pow(c,vec3(.974,1.,1.008))*vec3(1.114,1.099,1.068);
 c=mix(c,vec3(1.)-exp(-c*1.62),smoothstep(.66,1.32,max(c.r,max(c.g,c.b)))*.65);
 vec3 x=clamp(c,0.,1.);
 c+=(x-.442)*x*(1.-x)*(.247-.18*night);
 float value=dot(c,vec3(.259,.636,.105));
 c=mix(vec3(value),c,1.052-.061*night);
 c+=vec3(.002,.009,.016)*(1.-smoothstep(.065,.41,value))*(1.-.52*night);
 float fall=pow(dot(v-.5,v-.5)*1.77,1.39);
 c*=1.-.259*fall;
 c+=(interleaved(gl_FragCoord.xy)-.5)*.009;
 gl_FragColor=vec4(c,1.);
}
`;function $u(n,e,t,i,s,r=!1){let o=new Gt(new zn(2,2)),a=new oi(-1,1,1,-1,0,1),l=new bt(2,2,{samples:r?0:4,depthTexture:new Yn(2,2),minFilter:Et}),c=new bt(2,2,{depthBuffer:!1}),h=new bt(2,2,{minFilter:eu,generateMipmaps:!0,depthBuffer:!1}),u={...i.uniforms,beauty:{value:l.texture},depthMap:{value:l.depthTexture},aoMap:{value:c.texture},lightsMap:{value:h.texture},size:{value:new Ne},nearFar:{value:new Ne},fov:{value:0}},f=new bt(2,2,{depthBuffer:!1,minFilter:Et});u.waves={value:f.texture},u.animateLake={value:!1};let p=I=>new pt({uniforms:u,vertexShader:r3,fragmentShader:I,depthTest:!1,depthWrite:!1}),x=new bt(2,2,{depthBuffer:!1});u.airMap={value:x.texture},u.airGain={value:1},u.eyeToWorld={value:e.matrixWorld};let v=p("#define STEPS "+(r?10:32)+`
`+Ba+Nm),m=p(o3),d=p(a3),_=p(l3),g=(I,D)=>{n.setRenderTarget(I),o.material=D,n.render(o,a)},y=new bt(2,2,{minFilter:Et,depthBuffer:!1});u.resolved={value:y.texture};let S=p("varying vec2 v; uniform sampler2D resolved; void main(){gl_FragColor=texture2D(resolved,v);}"),w=new bt(2,2,{depthBuffer:!1});u.outside={value:w.texture},u.reveal={value:1};let b=p(`varying vec2 v;
  uniform sampler2D outside,resolved;
  uniform float reveal;
  void main(){gl_FragColor=mix(texture2D(outside,v),texture2D(resolved,v),reveal);}`),C=new bt(1,1,{depthBuffer:!1}),M=new Uint8Array(4);u.pointer={value:new Ne};let T=p(Ba+`
  uniform vec2 pointer;
  void main(){
   float d=floor(clamp(depth(pointer)*256.,0.,16777215.));
   gl_FragColor=vec4(mod(d,256.),mod(floor(d/256.),256.),floor(d/65536.),255.)/255.;
  }
 `);function P(I){return u.pointer.value.copy(I),g(C,T),n.readRenderTargetPixels(C,0,0,1,1,M),n.setRenderTarget(null),(M[0]+256*M[1]+65536*M[2])/256}function F(I,D){if(!I){g(null,S),D&&s.draw(l.depthTexture);return}let U=u.size.value,O=Math.min(1,Math.sqrt(33e5/(U.x*U.y)));f.setSize(Math.ceil(U.x*O),Math.ceil(U.y*O)),n.setRenderTarget(f),n.render(I,e),u.animateLake.value=!0,g(null,_),u.animateLake.value=!1,D&&s.draw(l.depthTexture)}return{depthAt:P,lake:F,get resolution(){return[l.width,l.height]},draw(I=1,D=!1){let U=n.getDrawingBufferSize(u.size.value),O=r&&D,j=Math.min(Math.sqrt((O?106e4:68e5)/(U.x*U.y)),O?1:Math.max(1,1.55/n.getPixelRatio()));U.multiplyScalar(j).floor(),u.nearFar.value.set(e.near,e.far),u.fov.value=e.projectionMatrix.elements[5];let ie=r?O?.5:.32:.8;if(l.setSize(U.x,U.y),c.setSize(Math.ceil(U.x*ie),Math.ceil(U.y*ie)),h.setSize(Math.ceil(U.x/3),Math.ceil(U.y/3)),n.setRenderTarget(l),n.render(t,e),g(c,m),g(h,d),u.airGain.value=u.section.value.x>0||e.layers.mask===2?0:1,u.airGain.value){let ne=r?O?.169:.118:.265;x.setSize(Math.ceil(U.x*ne),Math.ceil(U.y*ne)),g(x,v)}if(I===0)w.setSize(U.x,U.y),g(w,_);else if(I<1)u.reveal.value=I,y.setSize(U.x,U.y),g(y,_),g(null,b);else if(O&&j<.89)y.setSize(U.x,U.y),g(y,_),g(null,S);else if(!r&&s.active){let ne=n.getDrawingBufferSize(new Ne);y.setSize(ne.x,ne.y),g(y,_),g(null,S)}else g(null,_);s.draw(l.depthTexture)}}}var Um={type:"change"},ef={type:"start"},Bm={type:"end"},eh=new so,Om=new di,c3=Math.cos(70*Vn.DEG2RAD),bn=new k,$n=2*Math.PI,zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qu=1e-6,th=class extends sa{constructor(e,t=null){super(e,t),this.state=zt.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new qn,this._lastTargetPosition=new k,this._quat=new qn().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ao,this._sphericalDelta=new ao,this._scale=1,this._panOffset=new k,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new k,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u3.bind(this),this._onPointerDown=h3.bind(this),this._onPointerUp=f3.bind(this),this._onContextMenu=_3.bind(this),this._onMouseWheel=m3.bind(this),this._onKeyDown=g3.bind(this),this._onTouchStart=x3.bind(this),this._onTouchMove=v3.bind(this),this._onMouseDown=d3.bind(this),this._onMouseMove=p3.bind(this),this._interceptControlDown=y3.bind(this),this._interceptControlUp=M3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Um),this.update(),this.state=zt.NONE}update(e=null){let t=this.object.position;bn.copy(t).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$n:i>Math.PI&&(i-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),t.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=bn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(eh.origin.copy(this.object.position),eh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eh.direction))<c3?this.object.lookAt(this.target):(Om.setFromNormalAndCoplanarPoint(this.object.up,this.target),eh.intersectPlane(Om,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qu||this._lastTargetPosition.distanceToSquared(this.target)>Qu?(this.dispatchEvent(Um),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bn.setFromMatrixColumn(t,0),bn.multiplyScalar(-e),this._panOffset.add(bn)}_panUp(e,t){this.screenSpacePanning===!0?bn.setFromMatrixColumn(t,1):(bn.setFromMatrixColumn(t,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(e),this._panOffset.add(bn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function h3(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function u3(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function f3(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bm),this.state=zt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function d3(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=zt.DOLLY;break;case Gs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=zt.ROTATE}break;case Gs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=zt.PAN}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(ef)}function p3(n){switch(this.state){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function m3(n){this.enabled===!1||this.enableZoom===!1||this.state!==zt.NONE||(n.preventDefault(),this.dispatchEvent(ef),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Bm))}function g3(n){this.enabled!==!1&&this._handleKeyDown(n)}function x3(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=zt.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=zt.TOUCH_PAN;break;default:this.state=zt.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=zt.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=zt.TOUCH_DOLLY_ROTATE;break;default:this.state=zt.NONE}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(ef)}function v3(n){switch(this._trackPointer(n),this.state){case zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=zt.NONE}}function _3(n){this.enabled!==!1&&n.preventDefault()}function y3(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function M3(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sf=n=>document.querySelector(n),Bi=new Jo,mn=new gn(39,innerWidth/innerHeight,.7,18e3),Cn=new Ic({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),Ur=Cn.domElement;sf("#stage").appendChild(Ur);Ur.addEventListener("webglcontextlost",n=>{n.preventDefault();let e=document.createElement("div");e.id="loading",e.className="error",e.textContent="The graphics connection was interrupted. Trying to reconnect\u2026",document.body.appendChild(e)});Ur.addEventListener("webglcontextrestored",()=>location.reload());var Hn=new th(mn,Ur);Hn.minDistance=3;Hn.maxDistance=2750;Hn.maxPolarAngle=Math.PI*.583;Hn.enableDamping=!0;Hn.dampingFactor=.157;Hn.zoomSpeed=1.38;Hn.zoomToCursor=!0;Hn.rotateSpeed=.61;var rf,of=!0,lh=!1,Ps=()=>{of=!0},ka=Am(mn,Hn,Ur,Ps);function km(){let n=mn.aspect;Cn.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(81e5/(innerWidth*innerHeight)))),Cn.setSize(innerWidth,innerHeight,!1),mn.aspect=innerWidth/innerHeight,ir.resize(n),mn.updateProjectionMatrix(),Ps()}var Rs=new URLSearchParams(location.search),za=["fast","full"].includes(Rs.get("quality"))?Rs.get("quality"):"native";function zm(n){["fast","native","full"].includes(n)&&(za=n,ch.quality(n),Ps())}Hn.addEventListener("change",Ps);var Fr=0,sh=(n,e)=>ir.setView(n,e),ch=Im({scene:Bi,renderer:Cn,controls:Hn,setView:sh,setLight:rh,setQuality:zm,request:Ps,inc:n=>ir.increment(n),nextLight:()=>rh(Fr+1)});ch.quality(za);var Vm=[],af=zp(),ir=Yp({camera:mn,controls:Hn,canvas:Ur,rooms:ka,ui:ch,request:Ps,guide:Bp(Vm),clearance:af.clearance,stop:()=>rf?.stop()});km();addEventListener("resize",km);var tf=zc.find(([n])=>n===Rs.get("detail"));tf?sh(tf[2],tf[3]):sh(parseInt(Rs.get("v"),10)||0);var jt=await Pp(Bi,Cn);function rh(n){let e=Fr;Fr=Number.isSafeInteger(n)?(n%3+3)%3:0;let[,,t,i]=bo[Fr];e===2!=(Fr===2)&&(jt.uniforms.sun.value.set(...Fr===2?[1,1.23,.267]:[.206,.426,1]).normalize(),lh&&jt.bake()),jt.uniforms.dusk.value=t,jt.uniforms.night.value=i,ch.light(Fr),Ps()}Tm();jt.uniforms.torches={value:lp()};var lf=rp();Object.assign(jt.uniforms,cp(lf));var cf=0,Gm,Hm=[],oh=[],hf=[];for(let{buffer:n,index:e,name:t,category:i}of lf){af.add(n,e,i);let s=new wn,r=new Ko(n,12);t==="Entrance Hall"&&(Gm=Vp(r.setUsage(au),e));for(let[l,c,h]of[["position",3,0],["normal",3,3],["uv",2,6],["surface",4,8]])s.setAttribute(l,new $o(r,c,h));s.setIndex(new Rn(e,1)),s.computeBoundingSphere();let o=i.startsWith("stair");i==="stairs"&&Vm.push({buffer:n,index:e});let a=new Gt(s,o?jt.stairs:i==="glass"?jt.glass:i==="land"?jt.terrain:jt.material);a.name=t,a.userData.category=i,Bi.add(a),cf+=e.length/3,i==="land"?(hf.push(a),a.renderOrder=t==="Highlands"?4:1):i==="interior"&&Hm.push(a),t.startsWith("Great Hall")&&a.layers.enable(2),t.startsWith("Grand Staircase Tower")&&a.layers.enable(3),i==="framing"&&a.layers.set(3),o&&(oh.push(a),a.layers.set(1),a.layers.enable(3),a.visible=!1)}rh(parseInt(Rs.get("light"),10)||0);Rs.has("hide")&&(sf("#ui").hidden=!0);var Wm=Dm(Bi,jt),b3=Wm.total,S3=Lp(Bi,jt,lf,af);jt.bake();var nh=Ip(Bi,Cn,jt,nt),hh=hp(Cn,mn,jt),uh=$u(Cn,mn,Bi,jt,hh),w3=$u(Cn,mn,Bi,jt,hh,!0),Va=Dp(Cn,nh,hh,uh,Rs);function T3(){let n=new gn(76,1,.08,1200);n.position.set(865,123,733),n.lookAt(817,122,733),n.layers.set(1),n.layers.enable(3);let e=new bt(8,8);for(let i of oh)i.visible=!0;Cn.setRenderTarget(e),Cn.render(Bi,n),Cn.setRenderTarget(null);for(let i of oh)i.visible=!1;let t=hf[0];t.material=jt.travelling,n.layers.set(0),Cn.setRenderTarget(e),Cn.render(t,n),Cn.setRenderTarget(null),t.material=jt.terrain,e.dispose()}T3();var ah=uh;rf=Lm(mn,Hn,Ur,n=>ah.depthAt(n),Ps,ka,ir.focus);var ih=0;function nf(n=!1){let e=n&&za!=="full";for(let u of hf)u.material=e?jt.travelling:jt.terrain;Wm.detail(mn,e),jt.uniforms.motion.value=e?1:0,Va.begin(e),ah=e?w3:uh,mn.updateMatrixWorld();let t=Math.hypot(mn.position.x-831,mn.position.z-834.5)<170&&mn.position.y<147,{room:i,cut:s,amount:r,door:o,port:a,opening:l}=ir.pose,c=o*o*(3-2*o);Gm(c),jt.uniforms.passage.value.set(c,a,l);function h(u,f=1){let p=ir.depth,x=i==="stairs";for(let v of Hm)v.visible=t||u===2||o>0;for(let v of oh)v.visible=x||u===3||a>0;mn.layers.set(u||(x&&a<=0?1:0)),!u&&a>0&&mn.layers.enable(1),jt.uniforms.section.value.set(u,u===2?p*45-19.48:p*79.4-29.54),jt.uniforms.liveFire.value=!1,u||i==="hall"||x?nh.surface.visible=!1:nh.prepare(mn,e),hh.prepare(!u&&!x&&f===1&&!Rs.has("raw")),jt.uniforms.under.value=nh.surface.visible?nt-.05:-9999,Rs.has("raw")?Cn.render(Bi,mn):ah.draw(f,za==="fast")}s&&r>1e-4&&r<.9999?(h(0,0),h(s,r)):h(r>.5?s:0),Va.end(),of=!1,ih=e?performance.now()+109:0}function Xm(n){ir.step()||(ka.active?ka.step():rf.step(),Hn.update()),of?nf(lh):ih&&performance.now()>ih?nf():ih||Va.update(n),requestAnimationFrame(Xm)}Xm();sf("#loading").remove();lh=!0;window.study={setTime:Va.setTime,ripples:Va,scene:Bi,camera:mn,controls:Hn,renderer:Cn,setView:sh,setLight:rh,render:nf,request:Ps,scenes:Zt,total:cf,trees:b3,shrubs:S3,ready:lh,composite:uh,rooms:ka,travel:ir,setQuality:zm,get quality(){return za},get resolution(){return ah.resolution}};console.log("Model ready",cf,"triangles");
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
