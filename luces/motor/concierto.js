var Zt=r=>(r%16+16)%16;function Up(r,e,t,n){let i=t+(e?0:5),a=e?-n:n;if(r>=50){let s=e?t:n,o=e?n:t;return Zt(r===59?Math.floor((s+12)*16/25)-8:[s,0,e?2*s:2*o+1,s+o,Math.abs(s)+Math.abs(o),s-o,t,(s&3)+4*(o&3),Math.floor(Math.hypot(s,o))][r-50])}return r<16?Zt(n+3*t)%8+(e?0:8):r<=31?Zt(a):[35,36,37,47].includes(r)?Zt(a+2*i):[38,39,45,46].includes(r)?Zt(a+i):r===40?Zt(i):r===41?Zt(Math.floor(a*.5)+i):[42,43,49].includes(r)?Zt(a+Math.abs(t)):Zt(r===44?Math.floor(Math.hypot(t,n-.5)):r===48?Math.abs(a)+Math.abs(t):a)}function Rh(r,e,t,n){let i=r.getContext("2d"),a=e.fila[0];i.clearRect(0,0,656,416);let s=new Float32Array(16),o=new Float32Array(16);for(let c=0;c<16;c++)for(let l=0;l<2;l++){let h=0,u=0;for(let d=0;d<128;d++){if(d>>4===4!=!!l)continue;let p=t[c*128+d]/255*n[d>>4]*.01*e.wings[d>>3&1];h+=p,u=Math.max(u,p)}(l?o:s)[c]=.51*u+Math.sqrt(h/128)*.75}for(let c of[!0,!1]){i.fillStyle=c?"#ffd18a":"#64e0e3";for(let l=-12;l<=12;l++)for(let h=-19;h<=20;h++){if(c?l===12:h===20)continue;let u=c?l:h,d=c?h:l,p=Up(a,c,u,d),m=a>=16&&a<=31?Zt(p+2*u+(c?0:10)):p,_=s[m]+o[p];i.globalAlpha=.064+.936*Math.min(1,_*1.35);let f=(h+20)*16,g=(l+13)*16;c?i.fillRect(f-2,g+2,4,12):i.fillRect(f+2,g-2,12,4)}}i.globalAlpha=1,i.translate(320+e.eye[2]*2.5,208+e.eye[0]*2.5),i.rotate(Math.atan2(e.front[0],e.front[2])),i.fillStyle="white",i.lineWidth=2,i.strokeStyle="#15141b",i.beginPath(),i.moveTo(12,0),i.lineTo(-7,7),i.lineTo(-4,0),i.lineTo(-7,-7),i.closePath(),i.stroke(),i.fill(),i.resetTransform()}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var eu=0,ql=1,tu=2;var Yl=1,nu=2,kn=3,Br=0,tn=1,Gn=2,Vn=0,Fa=1,Zl=2,Jl=3,Kl=4,iu=5,zr=100,ru=101,au=102,su=103,ou=104,lu=200,cu=201,hu=202,uu=203,du=204,pu=205,fu=206,mu=207,gu=208,vu=209,_u=210,xu=211,yu=212,bu=213,Mu=214,_o=0,xo=1,yo=2,Oa=3,bo=4,Mo=5,So=6,To=7,Su=0,Tu=1,wu=2,ai=0,Eu=1,Au=2,Cu=3,Ru=4,Iu=5,Lu=6,Pu=7;var $l=300,kr=301,Zi=302,wo=303,Eo=304,Ba=306,Ar=1e3,Ti=1001,Cs=1002,Bn=1003,Du=1004;var za=1005;var jt=1006,Ao=1007;var si=1008;var dn=1009,Ql=1010,ec=1011,Gr=1012,Co=1013,Ji=1014,Hn=1015,Ei=1016,Ro=1017,Io=1018,Vr=1020,tc=35902,nc=35899,Uu=1021,Nu=1022,nn=1023,ka=1026,Ga=1027,Va=1028,Lo=1029,Fu=1030,ic=1031;var rc=1033,Po=33776,Do=33777,Uo=33778,No=33779,ac=35840,sc=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,pc=37809,fc=37810,mc=37811,gc=37812,vc=37813,_c=37814,xc=37815,yc=37816,bc=37817,Mc=37818,Sc=37819,Tc=37820,wc=37821,Ec=36492,Ac=36494,Cc=36495,Rc=36283,Ic=36284,Lc=36285,Pc=36286;var ha=2300,Rs=2301,As=2302,Bl=2400,zl=2401,kl=2402;var Ou=3201;var Bu=0,zu=1,Ki="",$t="srgb",Vi="srgb-linear",ua="linear",ct="srgb";var ki=7680;var ku=512,Gu=513,Vu=514,Dc=515,Hu=516,Wu=517,Xu=518,ju=519,Gl=35044;var Ha="300 es",ii=2e3,da=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,wr=Math.PI/180,Cr=180/Math.PI;function $i(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Nt[255&r]+Nt[r>>8&255]+Nt[r>>16&255]+Nt[r>>24&255]+"-"+Nt[255&e]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[63&t|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[255&n]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ke(r,e,t){return Math.max(e,Math.min(t,r))}function Vl(r,e){return(r%e+e)%e}function oa(r,e,t){return(1-t)*r+t*e}function Tr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var oi={DEG2RAD:wr,RAD2DEG:Cr,generateUUID:$i,clamp:Ke,euclideanModulo:Vl,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:oa,damp:function(r,e,t,n){return oa(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Vl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Ih=r);let e=Ih+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*wr},radToDeg:function(r){return r*Cr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),m=s((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*m,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*m,o*l);break;case"ZYZ":r.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:kt,denormalize:Tr},fe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*i+e.x,this.y=a*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,s,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=a[s+0],p=a[s+1],m=a[s+2],_=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(u!==_||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*_,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,g*v);f=Math.sin(f*w)/T,o=Math.sin(o*w)/T}let y=o*v;if(c=c*f+d*y,l=l*f+p*y,h=h*f+m*y,u=u*f+_*y,f===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,s){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(a/2),d=c(n/2),p=c(i/2),m=c(a/2);switch(s){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-l)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-i)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+s*o+i*l-a*c,this._y=i*h+s*c+a*o-n*l,this._z=a*h+s*l+n*c-i*o,this._w=s*h-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=s*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*i-o*n),h=2*(o*t-a*i),u=2*(a*n-s*t);return this.x=t+c*l+s*u-o*h,this.y=n+c*h+o*l-a*u,this.z=i+c*u+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=i*c-a*o,this.y=a*s-n*c,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new L,Lh=new Mn,Xe=class r{constructor(e,t,n,i,a,s,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,c,l)}set(e,t,n,i,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],f=i[3],g=i[6],v=i[1],x=i[4],y=i[7],T=i[2],w=i[5],N=i[8];return a[0]=s*_+o*v+c*T,a[3]=s*f+o*x+c*w,a[6]=s*g+o*y+c*N,a[1]=l*_+h*v+u*T,a[4]=l*f+h*x+u*w,a[7]=l*g+h*y+u*N,a[2]=d*_+p*v+m*T,a[5]=d*f+p*x+m*w,a[8]=d*g+p*y+m*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-n*a*h+n*o*c+i*a*l-i*s*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*s-o*l,d=o*c-h*a,p=l*a-s*c,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*s)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*a-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-i*l,i*c,-i*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Xe;function Uc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function pa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function qu(){let r=pa("canvas");return r.style.display="block",r}var Ph={};function Rr(r){r in Ph||(Ph[r]=!0,console.warn(r))}function Yu(r,e,t){return new Promise(function(n,i){setTimeout(function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Dh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let r={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(i,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===ct&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,s){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Vi]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),r}var ot=Np();function ni(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Er(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var pr,Is=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=pa("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=255*ni(a[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ni(t[n]/255)):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fp=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(fl(i[s].image)):a.push(fl(i[s]))}else a=fl(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function fl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Is.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,ml=new L,Xt=class r extends ri{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,a=1006,s=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=$i(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=$l,Xt.DEFAULT_ANISOTROPY=1;var gt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],_=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,T=(g+1)/2,w=(h+d)/4,N=(u+_)/4,E=(m+f)/4;return x>y&&x>T?x<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(x),i=w/n,a=N/n):y>T?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=w/i,a=E/i):T<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(T),n=N/a,i=E/a),this.set(n,i,a,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ls=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:n.depth},a=new Xt(i);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ls{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ps=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,xn):xn.fromBufferAttribute(a,s),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),is.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),is.copy(n.boundingBox)),is.applyMatrix4(e.matrixWorld),this.union(is)}let i=e.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),rs.subVectors(this.max,na),fr.subVectors(e.a,na),mr.subVectors(e.b,na),gr.subVectors(e.c,na),gi.subVectors(mr,fr),vi.subVectors(gr,mr),Fi.subVectors(fr,gr);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Fi.y,Fi.x,0];return!!gl(t,fr,mr,gr,rs)&&(t=[1,0,0,0,1,0,0,0,1],!!gl(t,fr,mr,gr,rs)&&(as.crossVectors(gi,vi),t=[as.x,as.y,as.z],gl(t,fr,mr,gr,rs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new L,new L,new L,new L,new L,new L,new L,new L],xn=new L,is=new Sn,fr=new L,mr=new L,gr=new L,gi=new L,vi=new L,Fi=new L,na=new L,rs=new L,as=new L,Oi=new L;function gl(r,e,t,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){Oi.fromArray(r,a);let o=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Bp=new Sn,ia=new L,vl=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let i=0;for(let a=0,s=e.length;a<s;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(ia,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(vl)),this.expandByPoint(ia.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new L,_l=new L,ss=new L,_i=new L,xl=new L,os=new L,yl=new L,Hi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_l.copy(e).add(t).multiplyScalar(.5),ss.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(_l);let a=.5*e.distanceTo(t),s=-this.direction.dot(ss),o=_i.dot(this.direction),c=-_i.dot(ss),l=_i.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*c-o,d=s*o-c,m=a*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+s*d+2*o)+d*(s*u+d+2*c)+l}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(_l).addScaledVector(ss,d),p}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,a=e.radius*e.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||a>i?null:((a>n||isNaN(n))&&(n=a),(s<i||isNaN(i))&&(i=s),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,a){xl.subVectors(t,e),os.subVectors(n,e),yl.crossVectors(xl,os);let s,o=this.direction.dot(yl);if(o>0){if(i)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}_i.subVectors(this.origin,e);let c=s*this.direction.dot(os.crossVectors(_i,os));if(c<0)return null;let l=s*this.direction.dot(xl.cross(_i));if(l<0||c+l>o)return null;let h=-s*_i.dot(yl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class r{constructor(e,t,n,i,a,s,o,c,l,h,u,d,p,m,_,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,c,l,h,u,d,p,m,_,f)}set(e,t,n,i,a,s,o,c,l,h,u,d,p,m,_,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vr.setFromMatrixColumn(e,0).length(),a=1/vr.setFromMatrixColumn(e,1).length(),s=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d-_*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=_-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,_=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=s*c,p=s*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,kp)}lookAt(e,t,n){let i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),xi.crossVectors(n,Jt),xi.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),xi.crossVectors(n,Jt)),xi.normalize(),ls.crossVectors(Jt,xi),i[0]=xi.x,i[4]=ls.x,i[8]=Jt.x,i[1]=xi.y,i[5]=ls.y,i[9]=Jt.y,i[2]=xi.z,i[6]=ls.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],g=n[14],v=n[3],x=n[7],y=n[11],T=n[15],w=i[0],N=i[4],E=i[8],D=i[12],H=i[1],W=i[5],z=i[9],K=i[13],k=i[2],Z=i[6],Q=i[10],ee=i[14],te=i[3],ge=i[7],xe=i[11],Me=i[15];return a[0]=s*w+o*H+c*k+l*te,a[4]=s*N+o*W+c*Z+l*ge,a[8]=s*E+o*z+c*Q+l*xe,a[12]=s*D+o*K+c*ee+l*Me,a[1]=h*w+u*H+d*k+p*te,a[5]=h*N+u*W+d*Z+p*ge,a[9]=h*E+u*z+d*Q+p*xe,a[13]=h*D+u*K+d*ee+p*Me,a[2]=m*w+_*H+f*k+g*te,a[6]=m*N+_*W+f*Z+g*ge,a[10]=m*E+_*z+f*Q+g*xe,a[14]=m*D+_*K+f*ee+g*Me,a[3]=v*w+x*H+y*k+T*te,a[7]=v*N+x*W+y*Z+T*ge,a[11]=v*E+x*z+y*Q+T*xe,a[15]=v*D+x*K+y*ee+T*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*c*u-i*l*u-a*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+a*s*d-i*s*p+i*l*h-a*c*h)+e[11]*(+t*l*u-t*o*p-a*s*u+n*s*p+a*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*s*u-n*s*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],f=e[14],g=e[15],v=u*f*l-_*d*l+_*c*p-o*f*p-u*c*g+o*d*g,x=m*d*l-h*f*l-m*c*p+s*f*p+h*c*g-s*d*g,y=h*_*l-m*u*l+m*o*p-s*_*p-h*o*g+s*u*g,T=m*u*c-h*_*c-m*o*d+s*_*d+h*o*f-s*u*f,w=t*v+n*x+i*y+a*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/w;return e[0]=v*N,e[1]=(_*d*a-u*f*a-_*i*p+n*f*p+u*i*g-n*d*g)*N,e[2]=(o*f*a-_*c*a+_*i*l-n*f*l-o*i*g+n*c*g)*N,e[3]=(u*c*a-o*d*a-u*i*l+n*d*l+o*i*p-n*c*p)*N,e[4]=x*N,e[5]=(h*f*a-m*d*a+m*i*p-t*f*p-h*i*g+t*d*g)*N,e[6]=(m*c*a-s*f*a-m*i*l+t*f*l+s*i*g-t*c*g)*N,e[7]=(s*d*a-h*c*a+h*i*l-t*d*l-s*i*p+t*c*p)*N,e[8]=y*N,e[9]=(m*u*a-h*_*a-m*n*p+t*_*p+h*n*g-t*u*g)*N,e[10]=(s*_*a-m*o*a+m*n*l-t*_*l-s*n*g+t*o*g)*N,e[11]=(h*o*a-s*u*a-h*n*l+t*u*l+s*n*p-t*o*p)*N,e[12]=T*N,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*f+t*u*f)*N,e[14]=(m*o*i-s*_*i-m*n*c+t*_*c+s*n*f-t*o*f)*N,e[15]=(s*u*i-h*o*i+h*n*c-t*u*c-s*n*d+t*o*d)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*s,0,l*c-i*o,h*c+i*s,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,s){return this.set(1,n,a,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,u=o+o,d=a*l,p=a*h,m=a*u,_=s*h,f=s*u,g=o*u,v=c*l,x=c*h,y=c*u,T=n.x,w=n.y,N=n.z;return i[0]=(1-(_+g))*T,i[1]=(p+y)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(p-y)*w,i[5]=(1-(d+g))*w,i[6]=(f+v)*w,i[7]=0,i[8]=(m+x)*N,i[9]=(f-v)*N,i[10]=(1-(d+_))*N,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,a=vr.set(i[0],i[1],i[2]).length(),s=vr.set(i[4],i[5],i[6]).length(),o=vr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);let c=1/a,l=1/s,h=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=l,yn.elements[5]*=l,yn.elements[6]*=l,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,t.setFromRotationMatrix(yn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,i,a,s,o=2e3,c=!1){let l=this.elements,h=2*a/(t-e),u=2*a/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,_;if(c)m=a/(s-a),_=s*a/(s-a);else if(o===ii)m=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(o!==da)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-s/(s-a),_=-s*a/(s-a)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,s,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,_;if(c)m=1/(s-a),_=s/(s-a);else if(o===ii)m=-2/(s-a),_=-(s+a)/(s-a);else{if(o!==da)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(s-a),_=-a/(s-a)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new L,yn=new qe,zp=new L(0,0,0),kp=new L(1,1,1),xi=new L,ls=new L,Jt=new L,Nh=new qe,Fh=new Mn,zn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],s=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Gp=0,Oh=new L,_r=new Mn,$n=new qe,cs=new L,ra=new L,Vp=new L,Hp=new Mn,Bh=new L(1,0,0),zh=new L(0,1,0),kh=new L(0,0,1),Gh={type:"added"},Wp={type:"removed"},xr={type:"childadded",child:null},bl={type:"childremoved",child:null},cn=class r extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new L,t=new zn,n=new Mn,i=new L(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Xe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cs.copy(e):cs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(ra,cs,this.up):$n.lookAt(cs,ra,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),_r.setFromRotationMatrix($n),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};cn.DEFAULT_UP=new L(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new L,Qn=new L,Ml=new L,ei=new L,yr=new L,br=new L,Vh=new L,Sl=new L,Tl=new L,wl=new L,El=new gt,Al=new gt,Cl=new gt,ti=class r{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){bn.subVectors(i,t),Qn.subVectors(n,t),Ml.subVectors(e,t);let s=bn.dot(bn),o=bn.dot(Qn),c=bn.dot(Ml),l=Qn.dot(Qn),h=Qn.dot(Ml),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(s*h-o*c)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ei)!==null&&ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,i,a,s,o,c){return this.getBarycoord(e,t,n,i,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ei.x),c.addScaledVector(s,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(e,t,n,i,a,s){return El.setScalar(0),Al.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(El,a.x),s.addScaledVector(Al,a.y),s.addScaledVector(Cl,a.z),s}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Qn.subVectors(e,t),bn.cross(Qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),.5*bn.cross(Qn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,s,o;yr.subVectors(i,n),br.subVectors(a,n),Sl.subVectors(e,n);let c=yr.dot(Sl),l=br.dot(Sl);if(c<=0&&l<=0)return t.copy(n);Tl.subVectors(e,i);let h=yr.dot(Tl),u=br.dot(Tl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(n).addScaledVector(yr,s);wl.subVectors(e,a);let p=yr.dot(wl),m=br.dot(wl);if(m>=0&&p<=m)return t.copy(a);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(br,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Vh.subVectors(a,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(Vh,o);let g=1/(f+_+d);return s=_*g,o=d*g,t.copy(n).addScaledVector(yr,s).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Rl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Vl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Rl(s,a,e+1/3),this.g=Rl(s,a,e),this.b=Rl(s,a,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=$t){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ot.workingToColorSpace(Ft.copy(this),e),65536*Math.round(Ke(255*Ft.r,0,255))+256*Math.round(Ke(255*Ft.g,0,255))+Math.round(Ke(255*Ft.b,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,i=Ft.g,a=Ft.b,s=Math.max(n,i,a),o=Math.min(n,i,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=h<=.5?u/(s+o):u/(2-s-o),s){case n:c=(i-a)/u+(i<a?6:0);break;case i:c=(a-n)/u+2;break;case a:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=$t){ot.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,i=Ft.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(hs);let n=oa(yi.h,hs.h,t),i=oa(yi.s,hs.s,t),a=oa(yi.l,hs.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new st;st.NAMES=Zu;var Xp=0,Wi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=i(e.textures),s=i(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ga=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lg=jp();function jp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}var Et=new L,us=new fe,qp=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array),a=kt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}};var va=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yp=0,ln=new qe,Il=new cn,Mr=new L,Kt=new Sn,aa=new Sn,Pt=new L,vt=class r extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uc(e)?_a:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Xe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,a=e.length;i<a;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];Kt.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Kt.min,aa.min),Kt.expandByPoint(Pt),Pt.addVectors(Kt.max,aa.max),Kt.expandByPoint(Pt)):(Kt.expandByPoint(aa.min),Kt.expandByPoint(aa.max))}Kt.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)Pt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Pt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.fromBufferAttribute(o,l),c&&(Mr.fromBufferAttribute(e,l),Pt.add(Mr)),i=Math.max(i,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new L,c[E]=new L;let l=new L,h=new L,u=new L,d=new fe,p=new fe,m=new fe,_=new L,f=new L;function g(E,D,H){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,H),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,D),m.fromBufferAttribute(a,H),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let W=1/(p.x*m.y-m.x*p.y);isFinite(W)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(W),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(W),o[E].add(_),o[D].add(_),o[H].add(_),c[E].add(f),c[D].add(f),c[H].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,D=v.length;E<D;++E){let H=v[E],W=H.start;for(let z=W,K=W+H.count;z<K;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new L,y=new L,T=new L,w=new L;function N(E){T.fromBufferAttribute(i,E),w.copy(T);let D=o[E];x.copy(D),x.sub(T.multiplyScalar(T.dot(D))).normalize(),y.crossVectors(w,D);let H=y.dot(c[E])<0?-1:1;s.setXYZW(E,x.x,x.y,x.z,H)}for(let E=0,D=v.length;E<D;++E){let H=v[E],W=H.start;for(let z=W,K=W+H.count;z<K;z+=3)N(e.getX(z+0)),N(e.getX(z+1)),N(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new L,a=new L,s=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let _=0,f=c.length;_<f;_++){p=o.isInterleavedBufferAttribute?c[_]*o.data.stride+o.offset:c[_]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new qe,Bi=new Hi,ds=new Tn,Wh=new L,ps=new L,fs=new L,ms=new L,Ll=new L,gs=new L,Xh=new L,vs=new L,Ot=class extends cn{constructor(e=new vt,t=new ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){gs.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(Ll.fromBufferAttribute(u,e),s?gs.addScaledVector(Ll,h):gs.addScaledVector(Ll.sub(t),h))}t.add(gs)}return t}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(a),Bi.copy(e.ray).recast(e.near),ds.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ds,Wh)===null||Bi.origin.distanceToSquared(Wh)>(e.far-e.near)**2))return;Hh.copy(a).invert(),Bi.copy(e.ray).applyMatrix4(Hh),n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Bi)}}_computeIntersections(e,t,n){let i,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=s[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)i=_s(this,g,e,n,l,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=_s(this,s,e,n,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(s))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=s[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)i=_s(this,g,e,n,l,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);m<_;m+=3)i=_s(this,s,e,n,l,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function _s(r,e,t,n,i,a,s,o,c,l){r.getVertexPosition(o,ps),r.getVertexPosition(c,fs),r.getVertexPosition(l,ms);let h=(function(u,d,p,m,_,f,g,v){let x;if(x=d.side===1?m.intersectTriangle(g,f,_,!0,v):m.intersectTriangle(_,f,g,d.side===0,v),x===null)return null;vs.copy(v),vs.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(vs);return y<p.near||y>p.far?null:{distance:y,point:vs.clone(),object:u}})(r,e,t,n,ps,fs,ms,Xh);if(h){let u=new L;ti.getBarycoord(Xh,ps,fs,ms,u),i&&(h.uv=ti.getInterpolatedAttribute(i,o,c,l,u,new fe)),a&&(h.uv1=ti.getInterpolatedAttribute(a,o,c,l,u,new fe)),s&&(h.normal=ti.getInterpolatedAttribute(s,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};ti.getNormal(ps,fs,ms,d.normal),h.face=d,h.barycoord=u}return h}var Xi=class r extends vt{constructor(e=1,t=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=0,p=0;function m(_,f,g,v,x,y,T,w,N,E,D){let H=y/N,W=T/E,z=y/2,K=T/2,k=w/2,Z=N+1,Q=E+1,ee=0,te=0,ge=new L;for(let xe=0;xe<Q;xe++){let Me=xe*W-K;for(let Ae=0;Ae<Z;Ae++){let re=Ae*H-z;ge[_]=re*v,ge[f]=Me*x,ge[g]=k,l.push(ge.x,ge.y,ge.z),ge[_]=0,ge[f]=0,ge[g]=w>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(Ae/N),u.push(1-xe/E),ee+=1}}for(let xe=0;xe<E;xe++)for(let Me=0;Me<N;Me++){let Ae=d+Me+Z*xe,re=d+Me+Z*(xe+1),ue=d+(Me+1)+Z*(xe+1),le=d+(Me+1)+Z*xe;c.push(Ae,re,le),c.push(re,ue,le),te+=6}o.addGroup(p,te,D),p+=te,d+=ee}m("z","y","x",-1,-1,n,t,e,s,a,0),m("z","y","x",1,-1,n,t,-e,s,a,1),m("x","z","y",1,1,e,n,t,i,s,2),m("x","z","y",1,-1,e,n,-t,i,s,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(r){let e={};for(let t=0;t<r.length;t++){let n=Qi(r[t]);for(let i in n)e[i]=n[i]}return e}function Nc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Ju={clone:Qi,merge:Bt},un=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lr=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new L,jh=new fe,qh=new fe,Wt=class extends Lr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Cr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*wr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Cr*Math.atan(Math.tan(.5*wr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,jh,qh),t.subVectors(qh,jh)}setViewOffset(e,t,n,i,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*wr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*i/c,t-=s.offsetY*n/l,i*=s.width/c,n*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,Ds=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Sr,1,e,t);i.layers=this.layers,this.add(i);let a=new Wt(Sr,1,e,t);a.layers=this.layers,this.add(a);let s=new Wt(Sr,1,e,t);s.layers=this.layers,this.add(s);let o=new Wt(Sr,1,e,t);o.layers=this.layers,this.add(o);let c=new Wt(Sr,1,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Sr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==da)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xa=class extends Xt{constructor(e=[],t=301,n,i,a,s,o,c,l,h){super(e,t,n,i,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Us=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xi(5,5,5),a=new un({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ot(i,a),o=t.minFilter;return t.minFilter===si&&(t.minFilter=jt),new Ds(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(a)}},Gi=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),g=this._getHandJoint(l,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ya=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pg=new L;var Dg=new L,Ug=new L,Ng=new L,Fg=new fe,Og=new fe,Bg=new qe,zg=new L,kg=new L,Gg=new L,Vg=new fe,Hg=new fe,Wg=new fe;var Xg=new L,jg=new L;var qg=new L,Yg=new gt,Zg=new gt,Jg=new L,Kg=new qe,$g=new L,Qg=new Tn,e0=new qe,t0=new Hi;var Dr=class extends Xt{constructor(e=null,t=1,n=1,i,a,s,o,c,l=1003,h=1003,u,d){super(null,s,o,c,l,h,i,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},n0=new qe,i0=new qe;var r0=new qe,a0=new qe;var s0=new Sn,o0=new qe,l0=new Ot,c0=new Tn;var Pl=new L,Jp=new L,Kp=new Xe,Fn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pl.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),i=this.coplanarPoint(Pl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Tn,$p=new fe(.5,.5),xs=new L,ji=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,a=new Fn,s=new Fn){this.planes=[e,t,n,i,a,s]}set(e,t,n,i,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],d=a[6],p=a[7],m=a[8],_=a[9],f=a[10],g=a[11],v=a[12],x=a[13],y=a[14],T=a[15];if(i[0].setComponents(l-s,p-h,g-m,T-v).normalize(),i[1].setComponents(l+s,p+h,g+m,T+v).normalize(),i[2].setComponents(l+o,p+u,g+_,T+x).normalize(),i[3].setComponents(l-o,p-u,g-_,T-x).normalize(),n)i[4].setComponents(c,d,f,y).normalize(),i[5].setComponents(l-c,p-d,g-f,T-y).normalize();else if(i[4].setComponents(l-c,p-d,g-f,T-y).normalize(),t===ii)i[5].setComponents(l+c,p+d,g+f,T+y).normalize();else{if(t!==da)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=$p.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(xs.x=i.normal.x>0?e.max.x:e.min.x,xs.y=i.normal.y>0?e.max.y:e.min.y,xs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Un=new qe,Nn=new ji,Ns=class r{constructor(){this.coordinateSystem=ii}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Nn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Nn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Nn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Nn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Nn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Nn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Nn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Nn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Nn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Nn.containsPoint(e))return!0}return!1}clone(){return new r}};var Hl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},h0=new qe,u0=new st(1,1,1),d0=new ji,p0=new Ns,f0=new Sn,m0=new Tn,g0=new L,v0=new L,_0=new L,x0=new Hl,y0=new Ot;var b0=new L,M0=new L,S0=new qe,T0=new Hi,w0=new Tn,E0=new L,A0=new L;var C0=new L,R0=new L;var I0=new qe,L0=new Hi,P0=new Tn,D0=new L;var ba=class extends Xt{constructor(e,t,n=1014,i,a,s,o=1003,c=1003,l,h=1026,u=1){if(h!==ka&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,a,s,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ma=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fs=class r extends vt{constructor(e=1,t=1,n=4,i=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+a,_=i+1,f=new L,g=new L;for(let v=0;v<=m;v++){let x=0,y=0,T=0,w=0;if(v<=n){let D=v/n,H=D*Math.PI/2;y=-h-e*Math.cos(H),T=e*Math.sin(H),w=-e*Math.cos(H),x=D*u}else if(v<=n+a){let D=(v-n)/a;y=D*t-h,T=e,w=0,x=u+D*d}else{let D=(v-n-a)/n,H=D*Math.PI/2;y=h+e*Math.sin(H),T=e*Math.cos(H),w=e*Math.sin(H),x=u+d+D*u}let N=Math.max(0,Math.min(1,x/p)),E=0;v===0?E=.5/i:v===m&&(E=-.5/i);for(let D=0;D<=i;D++){let H=D/i,W=H*Math.PI*2,z=Math.sin(W),K=Math.cos(W);g.x=-T*K,g.y=y,g.z=T*z,o.push(g.x,g.y,g.z),f.set(-T*K,w,T*z),f.normalize(),c.push(f.x,f.y,f.z),l.push(H+E,N)}if(v>0){let D=(v-1)*_;for(let H=0;H<i;H++){let W=D+H,z=D+H+1,K=v*_+H,k=v*_+H+1;s.push(W,z,K),s.push(z,k,K)}}}this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Os=class r extends vt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new L,h=new fe;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sa=class r extends vt{constructor(e=1,t=1,n=1,i=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,_=[],f=n/2,g=0;function v(x){let y=m,T=new fe,w=new L,N=0,E=x===!0?e:t,D=x===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,f*D,0),d.push(0,D,0),p.push(.5,.5),m++;let H=m;for(let W=0;W<=i;W++){let z=W/i*c+o,K=Math.cos(z),k=Math.sin(z);w.x=E*k,w.y=f*D,w.z=E*K,u.push(w.x,w.y,w.z),d.push(0,D,0),T.x=.5*K+.5,T.y=.5*k*D+.5,p.push(T.x,T.y),m++}for(let W=0;W<i;W++){let z=y+W,K=H+W;x===!0?h.push(K,K+1,z):h.push(K+1,K,z),N+=3}l.addGroup(g,N,x===!0?1:2),g+=N}(function(){let x=new L,y=new L,T=0,w=(t-e)/n;for(let N=0;N<=a;N++){let E=[],D=N/a,H=D*(t-e)+e;for(let W=0;W<=i;W++){let z=W/i,K=z*c+o,k=Math.sin(K),Z=Math.cos(K);y.x=H*k,y.y=-D*n+f,y.z=H*Z,u.push(y.x,y.y,y.z),x.set(k,w,Z).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-D),E.push(m++)}_.push(E)}for(let N=0;N<i;N++)for(let E=0;E<a;E++){let D=_[E][N],H=_[E+1][N],W=_[E+1][N+1],z=_[E][N+1];(e>0||E!==0)&&(h.push(D,H,z),T+=3),(t>0||E!==a-1)&&(h.push(H,W,z),T+=3)}l.addGroup(g,T,0),g+=T})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class r extends Sa{constructor(e=1,t=1,n=32,i=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wi=class r extends vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],s=[];function o(p,m,_,f){let g=f+1,v=[];for(let x=0;x<=g;x++){v[x]=[];let y=p.clone().lerp(_,x/g),T=m.clone().lerp(_,x/g),w=g-x;for(let N=0;N<=w;N++)v[x][N]=N===0&&x===g?y:y.clone().lerp(T,N/w)}for(let x=0;x<g;x++)for(let y=0;y<2*(g-x)-1;y++){let T=Math.floor(y/2);y%2==0?(c(v[x][T+1]),c(v[x+1][T]),c(v[x][T])):(c(v[x][T+1]),c(v[x+1][T+1]),c(v[x+1][T]))}}function c(p){a.push(p.x,p.y,p.z)}function l(p,m){let _=3*p;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function h(p,m,_,f){f<0&&p.x===1&&(s[m]=p.x-1),_.x===0&&_.z===0&&(s[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new L,_=new L,f=new L;for(let g=0;g<t.length;g+=3)l(t[g+0],m),l(t[g+1],_),l(t[g+2],f),o(m,_,f,p)})(i),(function(p){let m=new L;for(let _=0;_<a.length;_+=3)m.x=a[_+0],m.y=a[_+1],m.z=a[_+2],m.normalize().multiplyScalar(p),a[_+0]=m.x,a[_+1]=m.y,a[_+2]=m.z})(n),(function(){let p=new L;for(let m=0;m<a.length;m+=3){p.x=a[m+0],p.y=a[m+1],p.z=a[m+2];let _=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;s.push(_,1-f)}(function(){let m=new L,_=new L,f=new L,g=new L,v=new fe,x=new fe,y=new fe;for(let T=0,w=0;T<a.length;T+=9,w+=6){m.set(a[T+0],a[T+1],a[T+2]),_.set(a[T+3],a[T+4],a[T+5]),f.set(a[T+6],a[T+7],a[T+8]),v.set(s[w+0],s[w+1]),x.set(s[w+2],s[w+3]),y.set(s[w+4],s[w+5]),g.copy(m).add(_).add(f).divideScalar(3);let N=u(g);h(v,w+0,m,N),h(x,w+2,_,N),h(y,w+4,f,N)}})(),(function(){for(let m=0;m<s.length;m+=6){let _=s[m+0],f=s[m+2],g=s[m+4],v=Math.max(_,f,g),x=Math.min(_,f,g);v>.9&&x<.1&&(_<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(a.slice(),3)),this.setAttribute("uv",new Oe(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},zs=class r extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ys=new L,bs=new L,Dl=new L,Ms=new ti,ks=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(wr*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:f,c:g}=Ms;if(_.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Ms.getNormal(Dl),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let x=(v+1)%3,y=u[v],T=u[x],w=Ms[h[v]],N=Ms[h[x]],E=`${y}_${T}`,D=`${T}_${y}`;D in d&&d[D]?(Dl.dot(d[D].normal)<=a&&(p.push(w.x,w.y,w.z),p.push(N.x,N.y,N.z)),d[D]=null):E in d||(d[E]={index0:l[v],index1:l[x],normal:Dl.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:f}=d[m];ys.fromBufferAttribute(o,_),bs.fromBufferAttribute(o,f),p.push(ys.x,ys.y,ys.z),p.push(bs.x,bs.y,bs.z)}this.setAttribute("position",new Oe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,a=n.length,s;s=t||e*n[a-1];let o,c=0,l=a-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-s,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(a-1);let h=n[i];return(i+(s-h)/(n[i+1]-h))/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let s=this.getPoint(i),o=this.getPoint(a),c=t||(s.isVector2?new fe:new L);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],a=[],s=[],o=new L,c=new qe;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new L)}a[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ke(i[p-1].dot(i[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,m))}s[p].crossVectors(i[p],a[p])}if(t===!0){let p=Math.acos(Ke(a[0].dot(a[e]),-1,1));p/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),s[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends en{constructor(e=0,t=0,n=1,i=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new fe){let n=t,i=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(a=s?0:i),this.aClockwise!==!0||s||(a===i?a=-i:a-=i);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gs=class extends Ur{constructor(e,t,n,i,a,s){super(e,t,n,n,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let r=0,e=0,t=0,n=0;function i(a,s,o,c){r=a,e=o,t=-3*a+3*s-2*o-c,n=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){i(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,u){let d=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+u)+(c-o)/u;d*=h,p*=h,i(s,o,d,p)},calc:function(a){let s=a*a;return r+e*a+t*s+n*(s*a)}}}var Ss=new L,Ul=new Fc,Nl=new Fc,Fl=new Fc,Vs=class extends en{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,a=i.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=i[(l-1)%a]:(Ss.subVectors(i[0],i[1]).add(i[0]),o=Ss);let u=i[l%a],d=i[(l+1)%a];if(this.closed||l+2<a?c=i[(l+2)%a]:(Ss.subVectors(i[a-1],i[a-2]).add(i[a-1]),c=Ss),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),Ul.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,_,f),Nl.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,_,f),Fl.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,_,f)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Nl.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Fl.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(Ul.calc(h),Nl.calc(h),Fl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yh(r,e,t,n,i){let a=.5*(n-e),s=.5*(i-t),o=r*r;return(2*t-2*n+a+s)*(r*o)+(-3*t+3*n-2*a-s)*o+a*r+t}function la(r,e,t,n){return(function(i,a){let s=1-i;return s*s*a})(r,e)+(function(i,a){return 2*(1-i)*i*a})(r,t)+(function(i,a){return i*i*a})(r,n)}function ca(r,e,t,n,i){return(function(a,s){let o=1-a;return o*o*o*s})(r,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(r,t)+(function(a,s){return 3*(1-a)*a*a*s})(r,n)+(function(a,s){return a*a*a*s})(r,i)}var Ta=class extends en{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ca(e,i.x,a.x,s.x,o.x),ca(e,i.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hs=class extends en{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ca(e,i.x,a.x,s.x,o.x),ca(e,i.y,a.y,s.y,o.y),ca(e,i.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends en{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends en{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends en{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(la(e,i.x,a.x,s.x),la(e,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends en{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(la(e,i.x,a.x,s.x),la(e,i.y,a.y,s.y),la(e,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,a=(i.length-1)*e,s=Math.floor(a),o=a-s,c=i[s===0?s:s-1],l=i[s],h=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(Yh(o,c.x,l.x,h.x,u.x),Yh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},Xs=Object.freeze({__proto__:null,ArcCurve:Gs,CatmullRomCurve3:Vs,CubicBezierCurve:Ta,CubicBezierCurve3:Hs,EllipseCurve:Ur,LineCurve:wa,LineCurve3:Ws,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Aa,SplineCurve:Ca}),js=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let s=i[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let s=a[i],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xs[i.type]().fromJSON(i))}return this}},Ra=class extends js{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new Ea(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,s){let o=new Ta(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,a,s),this}absarc(e,t,n,i,a,s){return this.absellipse(e,t,n,n,i,a,s),this}ellipse(e,t,n,i,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,a,s,o,c),this}absellipse(e,t,n,i,a,s,o,c){let l=new Ur(e,t,n,i,a,s,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ia=class extends Ra{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ra().fromJSON(i))}return this}};function Qp(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,a=Zh(r,0,i,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(n&&(a=(function(h,u,d,p){let m=[];for(let _=0,f=u.length;_<f;_++){let g=Zh(h,u[_]*p,_<f-1?u[_+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),m.push(lf(g))}m.sort(af);for(let _=0;_<m.length;_++)d=sf(m[_],d);return d})(r,e,a,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return La(a,s,t,o,c,l,0),s}function Zh(r,e,t,n,i){let a;if(i===(function(s,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(s[d]-s[u])*(s[u+1]+s[d+1]),d=u;return h})(r,e,t,n)>0)for(let s=e;s<t;s+=n)a=Jh(s/n|0,r[s],r[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Jh(s/n|0,r[s],r[s+1],a);return a&&Nr(a,a.next)&&(Da(a),a=a.next),a}function qi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Nr(n,n.next)&&xt(n.prev,n,n.next)!==0)n=n.next;else{if(Da(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function La(r,e,t,n,i,a,s){if(!r)return;!s&&a&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=Wl(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,_=1;do{let f,g=p;p=null;let v=null;for(m=0;g;){m++;let x=g,y=0;for(let w=0;w<_&&(y++,x=x.nextZ,x);w++);let T=_;for(;y>0||T>0&&x;)y!==0&&(T===0||!x||g.z<=x.z)?(f=g,g=g.nextZ,y--):(f=x,x=x.nextZ,T--),v?v.nextZ=f:p=f,f.prevZ=v,v=f;g=x}v.nextZ=null,_*=2}while(m>1)})(d)})(r,n,i,a);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(a?tf(r,n,i,a):ef(r))e.push(c.i,r.i,l.i),Da(r),r=l.next,o=l.next;else if((r=l)===o){s?s===1?La(r=nf(qi(r),e),e,t,n,i,a,2):s===2&&rf(r,e,t,n,i,a):La(qi(r),e,t,n,i,a,1);break}}}function ef(r){let e=r.prev,t=r,n=r.next;if(xt(e,t,n)>=0)return!1;let i=e.x,a=t.x,s=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,a,s),u=Math.min(o,c,l),d=Math.max(i,a,s),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&sa(i,o,a,c,s,l,m.x,m.y)&&xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tf(r,e,t,n){let i=r.prev,a=r,s=r.next;if(xt(i,a,s)>=0)return!1;let o=i.x,c=a.x,l=s.x,h=i.y,u=a.y,d=s.y,p=Math.min(o,c,l),m=Math.min(h,u,d),_=Math.max(o,c,l),f=Math.max(h,u,d),g=Wl(p,m,e,t,n),v=Wl(_,f,e,t,n),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=g&&y&&y.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==i&&x!==s&&sa(o,h,c,u,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==s&&sa(o,h,c,u,l,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==i&&x!==s&&sa(o,h,c,u,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==s&&sa(o,h,c,u,l,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nf(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Nr(n,i)&&$u(n,t,t.next,i)&&Pa(n,i)&&Pa(i,n)&&(e.push(n.i,t.i,i.i),Da(t),Da(t.next),t=r=i),t=t.next}while(t!==r);return qi(t)}function rf(r,e,t,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&cf(s,o)){let c=Qu(s,o);return s=qi(s,s.next),c=qi(c,c.next),La(s,e,t,n,i,a,0),void La(c,e,t,n,i,a,0)}o=o.next}s=s.next}while(s!==r)}function af(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function sf(r,e){let t=(function(i,a){let s=a,o=i.x,c=i.y,l,h=-1/0;if(Nr(i,s))return s;do{if(Nr(i,s.next))return s.next;if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let _=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(_<=o&&_>h&&(h=_,l=s.x<s.next.x?s:s.next,_===o))return l}s=s.next}while(s!==a);if(!l)return null;let u=l,d=l.x,p=l.y,m=1/0;s=l;do{if(o>=s.x&&s.x>=d&&o!==s.x&&Ku(c<p?o:h,c,d,p,c<p?h:o,c,s.x,s.y)){let _=Math.abs(c-s.y)/(o-s.x);Pa(s,i)&&(_<m||_===m&&(s.x>l.x||s.x===l.x&&of(l,s)))&&(l=s,m=_)}s=s.next}while(s!==u);return l})(r,e);if(!t)return e;let n=Qu(t,r);return qi(n,n.next),qi(t,t.next)}function of(r,e){return xt(r.prev,r,e.prev)<0&&xt(e.next,r,r.next)<0}function Wl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function lf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ku(r,e,t,n,i,a,s,o){return(i-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(i-s)*(n-o)}function sa(r,e,t,n,i,a,s,o){return!(r===s&&e===o)&&Ku(r,e,t,n,i,a,s,o)}function cf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&$u(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Pa(r,e)&&Pa(e,r)&&(function(t,n){let i=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a})(r,e)&&(xt(r.prev,r,e.prev)||xt(r,e.prev,e))||Nr(r,e)&&xt(r.prev,r,r.next)>0&&xt(e.prev,e,e.next)>0)}function xt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Nr(r,e){return r.x===e.x&&r.y===e.y}function $u(r,e,t,n){let i=ws(xt(r,e,t)),a=ws(xt(r,e,n)),s=ws(xt(t,n,r)),o=ws(xt(t,n,e));return i!==a&&s!==o||!(i!==0||!Ts(r,t,e))||!(a!==0||!Ts(r,n,e))||!(s!==0||!Ts(t,r,n))||!(o!==0||!Ts(t,e,n))}function Ts(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ws(r){return r>0?1:r<0?-1:0}function Pa(r,e){return xt(r.prev,r,r.next)<0?xt(r,e,r.next)>=0&&xt(r,r.prev,e)>=0:xt(r,e,r.prev)<0||xt(r,r.next,e)<0}function Qu(r,e){let t=Xl(r.i,r.x,r.y),n=Xl(e.i,e.x,e.y),i=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Jh(r,e,t,n){let i=Xl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Da(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Xl(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var jl=class{static triangulate(e,t,n=2){return Qp(e,t,n)}},On=class r{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];Kh(e),$h(n,e);let s=e.length;t.forEach(Kh);for(let c=0;c<t.length;c++)i.push(s),s+=t[c].length,$h(n,t[c]);let o=jl.triangulate(n,i);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Kh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function $h(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var qs=class r extends vt{constructor(e=new Ia([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:hf,x,y,T,w,N,E=!1;g&&(x=g.getSpacedPoints(h),E=!0,d=!1,y=g.computeFrenetFrames(h,!1),T=new L,w=new L,N=new L),d||(f=0,p=0,m=0,_=0);let D=o.extractPoints(l),H=D.shape,W=D.holes;if(!On.isClockWise(H)){H=H.reverse();for(let I=0,b=W.length;I<b;I++){let A=W[I];On.isClockWise(A)&&(W[I]=A.reverse())}}function z(I){let b=10000000000000001e-36,A=I[0];for(let O=1;O<=I.length;O++){let P=O%I.length,q=I[P],F=q.x-A.x,G=q.y-A.y,ie=F*F+G*G,pe=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(A.x),Math.abs(A.y));ie<=b*pe*pe?(I.splice(P,1),O--):A=q}}z(H),W.forEach(z);let K=W.length,k=H;for(let I=0;I<K;I++){let b=W[I];H=H.concat(b)}function Z(I,b,A){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(b,A)}let Q=H.length;function ee(I,b,A){let O,P,q,F=I.x-b.x,G=I.y-b.y,ie=A.x-I.x,pe=A.y-I.y,ae=F*F+G*G,_e=F*pe-G*ie;if(Math.abs(_e)>Number.EPSILON){let ve=Math.sqrt(ae),Ce=Math.sqrt(ie*ie+pe*pe),De=b.x-G/ve,$e=b.y+F/ve,de=((A.x-pe/Ce-De)*pe-(A.y+ie/Ce-$e)*ie)/(F*pe-G*ie);O=De+F*de-I.x,P=$e+G*de-I.y;let U=O*O+P*P;if(U<=2)return new fe(O,P);q=Math.sqrt(U/2)}else{let ve=!1;F>Number.EPSILON?ie>Number.EPSILON&&(ve=!0):F<-Number.EPSILON?ie<-Number.EPSILON&&(ve=!0):Math.sign(G)===Math.sign(pe)&&(ve=!0),ve?(O=-G,P=F,q=Math.sqrt(ae)):(O=F,P=G,q=Math.sqrt(ae/2))}return new fe(O/q,P/q)}let te=[];for(let I=0,b=k.length,A=b-1,O=I+1;I<b;I++,A++,O++)A===b&&(A=0),O===b&&(O=0),te[I]=ee(k[I],k[A],k[O]);let ge=[],xe,Me,Ae=te.concat();for(let I=0,b=K;I<b;I++){let A=W[I];xe=[];for(let O=0,P=A.length,q=P-1,F=O+1;O<P;O++,q++,F++)q===P&&(q=0),F===P&&(F=0),xe[O]=ee(A[O],A[q],A[F]);ge.push(xe),Ae=Ae.concat(xe)}if(f===0)Me=On.triangulateShape(k,W);else{let I=[],b=[];for(let A=0;A<f;A++){let O=A/f,P=p*Math.cos(O*Math.PI/2),q=m*Math.sin(O*Math.PI/2)+_;for(let F=0,G=k.length;F<G;F++){let ie=Z(k[F],te[F],q);we(ie.x,ie.y,-P),O===0&&I.push(ie)}for(let F=0,G=K;F<G;F++){let ie=W[F];xe=ge[F];let pe=[];for(let ae=0,_e=ie.length;ae<_e;ae++){let ve=Z(ie[ae],xe[ae],q);we(ve.x,ve.y,-P),O===0&&pe.push(ve)}O===0&&b.push(pe)}}Me=On.triangulateShape(I,b)}let re=Me.length,ue=m+_;for(let I=0;I<Q;I++){let b=d?Z(H[I],Ae[I],ue):H[I];E?(w.copy(y.normals[0]).multiplyScalar(b.x),T.copy(y.binormals[0]).multiplyScalar(b.y),N.copy(x[0]).add(w).add(T),we(N.x,N.y,N.z)):we(b.x,b.y,0)}for(let I=1;I<=h;I++)for(let b=0;b<Q;b++){let A=d?Z(H[b],Ae[b],ue):H[b];E?(w.copy(y.normals[I]).multiplyScalar(A.x),T.copy(y.binormals[I]).multiplyScalar(A.y),N.copy(x[I]).add(w).add(T),we(N.x,N.y,N.z)):we(A.x,A.y,u/h*I)}for(let I=f-1;I>=0;I--){let b=I/f,A=p*Math.cos(b*Math.PI/2),O=m*Math.sin(b*Math.PI/2)+_;for(let P=0,q=k.length;P<q;P++){let F=Z(k[P],te[P],O);we(F.x,F.y,u+A)}for(let P=0,q=W.length;P<q;P++){let F=W[P];xe=ge[P];for(let G=0,ie=F.length;G<ie;G++){let pe=Z(F[G],xe[G],O);E?we(pe.x,pe.y+x[h-1].y,x[h-1].x+A):we(pe.x,pe.y,u+A)}}}function le(I,b){let A=I.length;for(;--A>=0;){let O=A,P=A-1;P<0&&(P=I.length-1);for(let q=0,F=h+2*f;q<F;q++){let G=Q*q,ie=Q*(q+1);M(b+O+G,b+P+G,b+P+ie,b+O+ie)}}}function we(I,b,A){c.push(I),c.push(b),c.push(A)}function Ie(I,b,A){S(I),S(b),S(A);let O=i.length/3,P=v.generateTopUV(n,i,O-3,O-2,O-1);B(P[0]),B(P[1]),B(P[2])}function M(I,b,A,O){S(I),S(b),S(O),S(b),S(A),S(O);let P=i.length/3,q=v.generateSideWallUV(n,i,P-6,P-3,P-2,P-1);B(q[0]),B(q[1]),B(q[3]),B(q[1]),B(q[2]),B(q[3])}function S(I){i.push(c[3*I+0]),i.push(c[3*I+1]),i.push(c[3*I+2])}function B(I){a.push(I.x),a.push(I.y)}(function(){let I=i.length/3;if(d){let b=0,A=Q*b;for(let O=0;O<re;O++){let P=Me[O];Ie(P[2]+A,P[1]+A,P[0]+A)}b=h+2*f,A=Q*b;for(let O=0;O<re;O++){let P=Me[O];Ie(P[0]+A,P[1]+A,P[2]+A)}}else{for(let b=0;b<re;b++){let A=Me[b];Ie(A[2],A[1],A[0])}for(let b=0;b<re;b++){let A=Me[b];Ie(A[0]+Q*h,A[1]+Q*h,A[2]+Q*h)}}n.addGroup(I,i.length/3-I,0)})(),(function(){let I=i.length/3,b=0;le(k,b),b+=k.length;for(let A=0,O=W.length;A<O;A++){let P=W[A];le(P,b),b+=P.length}n.addGroup(I,i.length/3-I,1)})()}this.setAttribute("position",new Oe(i,3)),this.setAttribute("uv",new Oe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xs[i.type]().fromJSON(i)),new r(n,e.options)}},hf={generateTopUV:function(r,e,t,n,i){let a=e[3*t],s=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new fe(a,s),new fe(o,c),new fe(l,h)]},generateSideWallUV:function(r,e,t,n,i,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new fe(s,1-c),new fe(l,1-u),new fe(d,1-m),new fe(_,1-g)]:[new fe(o,1-c),new fe(h,1-u),new fe(p,1-m),new fe(f,1-g)]}},Ys=class r extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zs=class r extends vt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ke(i,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,u=new L,d=new fe,p=new L,m=new L,_=new L,f=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let v=0;v<=t;v++){let x=n+v*h*i,y=Math.sin(x),T=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*T,s.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);let N=c[3*w+0]*y,E=c[3*w+1],D=c[3*w+0]*T;l.push(N,E,D)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let y=x+v*e.length,T=y,w=y+e.length,N=y+e.length+1,E=y+1;a.push(T,w,E),a.push(N,E,w)}this.setIndex(a),this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Js=class r extends wi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Fr=class r extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,s=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],_=[],f=[];for(let g=0;g<h;g++){let v=g*d-s;for(let x=0;x<l;x++){let y=x*u-a;m.push(y,-v,0),_.push(0,0,1),f.push(x/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let x=v+l*g,y=v+l*(g+1),T=v+1+l*(g+1),w=v+1+l*g;p.push(x,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ks=class r extends vt{constructor(e=.5,t=1,n=32,i=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new L,m=new fe;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let g=a+f/n*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let f=_*(n+1);for(let g=0;g<n;g++){let v=g+f,x=v,y=v+n+1,T=v+n+2,w=v+1;o.push(x,y,w),o.push(y,T,w)}}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$s=class r extends vt{constructor(e=new Ia([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;On.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];On.isClockWise(v)===!0&&(m[f]=v.reverse())}let _=On.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];i.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let f=0,g=_.length;f<g;f++){let v=_[f],x=v[0]+u,y=v[1]+u,T=v[2]+u;n.push(x,y,T),c+=3}}this.setIndex(n),this.setAttribute("position",new Oe(i,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let s=t[e.shapes[i]];n.push(s)}return new r(n,e.curveSegments)}},Qs=class r extends vt{constructor(e=1,t=32,n=16,i=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(s+o,Math.PI),l=0,h=[],u=new L,d=new L,p=[],m=[],_=[],f=[];for(let g=0;g<=n;g++){let v=[],x=g/n,y=0;g===0&&s===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(i+w*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(i+w*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(w+y,1-x),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let x=h[g][v+1],y=h[g][v],T=h[g+1][v],w=h[g+1][v+1];(g!==0||s>0)&&p.push(x,y,w),(g!==n-1||c<Math.PI)&&p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},eo=class r extends wi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},to=class r extends vt{constructor(e=1,t=.4,n=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*a,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,g=(i+1)*(p-1)+m,v=(i+1)*p+m;s.push(_,f,v),s.push(f,g,v)}this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},no=class r extends vt{constructor(e=1,t=.4,n=64,i=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:a,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new L,d=new L,p=new L,m=new L,_=new L,f=new L,g=new L;for(let x=0;x<=n;++x){let y=x/n*a*Math.PI*2;v(y,a,s,e,p),v(y+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),_.crossVectors(f,g),g.crossVectors(_,f),_.normalize(),g.normalize();for(let T=0;T<=i;++T){let w=T/i*Math.PI*2,N=-t*Math.cos(w),E=t*Math.sin(w);u.x=p.x+(N*g.x+E*_.x),u.y=p.y+(N*g.y+E*_.y),u.z=p.z+(N*g.z+E*_.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/n),h.push(T/i)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let T=(i+1)*(x-1)+(y-1),w=(i+1)*x+(y-1),N=(i+1)*x+y,E=(i+1)*(x-1)+y;o.push(T,w,E),o.push(w,N,E)}function v(x,y,T,w,N){let E=Math.cos(x),D=Math.sin(x),H=T/y*x,W=Math.cos(H);N.x=w*(2+W)*.5*E,N.y=w*(2+W)*D*.5,N.z=w*Math.sin(H)*.5}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},io=class r extends vt{constructor(e=new Aa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,c=new L,l=new fe,h=new L,u=[],d=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let g=s.normals[f],v=s.binormals[f];for(let x=0;x<=i;x++){let y=x/i*Math.PI*2,T=Math.sin(y),w=-Math.cos(y);c.x=w*g.x+T*v.x,c.y=w*g.y+T*v.y,c.z=w*g.z+T*v.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=i;g++)l.x=f/t,l.y=g/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=i;g++){let v=(i+1)*(f-1)+(g-1),x=(i+1)*f+(g-1),y=(i+1)*f+g,T=(i+1)*(f-1)+g;m.push(v,x,T),m.push(x,y,T)}})()})(),this.setIndex(m),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Xs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ro=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new L,a=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),g=o.getX(p+(_+1)%3);i.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),Qh(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Qh(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qh(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var U0=Object.freeze({__proto__:null,BoxGeometry:Xi,CapsuleGeometry:Fs,CircleGeometry:Os,ConeGeometry:Bs,CylinderGeometry:Sa,DodecahedronGeometry:zs,EdgesGeometry:ks,ExtrudeGeometry:qs,IcosahedronGeometry:Ys,LatheGeometry:Zs,OctahedronGeometry:Js,PlaneGeometry:Fr,PolyhedronGeometry:wi,RingGeometry:Ks,ShapeGeometry:$s,SphereGeometry:Qs,TetrahedronGeometry:eo,TorusGeometry:to,TorusKnotGeometry:no,TubeGeometry:io,WireframeGeometry:ro});var Ua=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ao=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function uf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Yi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let s=0;s!==i;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,s=e+1,o=i[a],c=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case zl:a=e,o=2*t-n;break;case kl:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zl:s=e,c=2*n-t;break;case kl:s=1,c=n+i[1]-i[0];break;default:s=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,f=_*m,g=-d*f+2*d*_-d*m,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*_+.5*m,y=p*f-p*_;for(let T=0;T!==o;++T)a[T]=g*s[h+T]+v*s[l+T]+x*s[c+T]+y*s[u+T];return a}},lo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[c+d]*h;return a}},co=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case As:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return As}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,a=0,s=i-1;for(;a!==i&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(i!==void 0&&uf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===As,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Qt.prototype.ValueTypeName="",Qt.prototype.TimeBufferType=Float32Array,Qt.prototype.ValueBufferType=Float32Array,Qt.prototype.DefaultInterpolation=Rs;var Mi=class extends Qt{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool",Mi.prototype.ValueBufferType=Array,Mi.prototype.DefaultInterpolation=ha,Mi.prototype.InterpolantFactoryMethodLinear=void 0,Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}};ho.prototype.ValueTypeName="color";var uo=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}};uo.prototype.ValueTypeName="number";var po=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Mn.slerpFlat(a,0,s,l-o,s,l,c);return a}},Na=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName="quaternion",Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Qt{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string",Si.prototype.ValueBufferType=Array,Si.prototype.DefaultInterpolation=ha,Si.prototype.InterpolantFactoryMethodLinear=void 0,Si.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}};fo.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,n){let i=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ed=new mo,go=class{constructor(e){this.manager=e!==void 0?e:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var N0=new qe,F0=new L,O0=new L;var B0=new qe,z0=new L,k0=new L;var Or=class extends Lr{constructor(e=-1,t=1,n=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,s=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var G0=new qe,V0=new qe,H0=new qe;var vo=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var W0=new L,X0=new Mn,j0=new L,q0=new L,Y0=new L;var Z0=new L,J0=new Mn,K0=new L,$0=new L;var Oc="\\[\\]\\.:\\/",df=new RegExp("["+Oc+"]","g"),Ol="[^"+Oc+"]",pf="[^"+Oc.replace("\\.","")+"]",ff=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ol)+/(WCOD+)?/.source.replace("WCOD",pf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol)+"$"),mf=["material","materials","bones","map"],pt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(df,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);mf.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=class{constructor(r,e,t){let n=t||pt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);var ev=new qe;var tv=new fe;var nv=new L,iv=new L,rv=new L,av=new L,sv=new L,ov=new L,lv=new L;var cv=new L;var hv=new L,uv=new qe,dv=new qe;var pv=new L,fv=new st,mv=new st;var gv=new L,vv=new L,_v=new L;var xv=new L,yv=new Lr;var bv=new Sn;var Mv=new L;function Bc(r,e,t,n){let i=(function(a){switch(a){case dn:case Ql:return{byteLength:1,components:1};case Gr:case ec:case Ei:return{byteLength:2,components:1};case Ro:case Io:return{byteLength:2,components:4};case Ji:case Co:case Hn:return{byteLength:4,components:1};case tc:case nc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(n);switch(t){case 1021:return r*e;case Va:case Lo:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case nn:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Td(){let r=null,e=!1,t=null,n=null;function i(a,s){t(a,s),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function vf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(s,h),r.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(r.bindBuffer(o,a),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ye={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},ye={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Wn={basic:{uniforms:Bt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Bt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Bt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Bt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Bt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Bt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Bt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Bt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Bt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Bt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Bt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Bt([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Bt([ye.lights,ye.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Wn.physical={uniforms:Bt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Fo={r:0,b:0,g:0},er=new zn,_f=new qe;function xf(r,e,t,n,i,a,s){let o=new st(0),c,l,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function _(f,g){f.getRGB(Fo,Nc(r)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let g=!1,v=m(f);v===null?_(o,h):v&&v.isColor&&(_(v,1),g=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===Ba)?(l===void 0&&(l=new Ot(new Xi(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Qi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),er.copy(g.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_f.makeRotationFromEuler(er)),l.material.toneMapped=ot.getTransfer(v.colorSpace)!==ct,u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ot(new Fr(2,2),new un({name:"BackgroundMaterial",uniforms:Qi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ot.getTransfer(v.colorSpace)!==ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function yf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),a=i,s=!1;function o(g){return r.bindVertexArray(g)}function c(g){return r.deleteVertexArray(g)}function l(g){let v=[],x=[],y=[];for(let T=0;T<t;T++)v[T]=0,x[T]=0,y[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let v=0,x=g.length;v<x;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let x=a.newAttributes,y=a.enabledAttributes,T=a.attributeDivisors;x[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),T[g]!==v&&(r.vertexAttribDivisor(g,v),T[g]=v)}function p(){let g=a.newAttributes,v=a.enabledAttributes;for(let x=0,y=v.length;x<y;x++)v[x]!==g[x]&&(r.disableVertexAttribArray(x),v[x]=0)}function m(g,v,x,y,T,w,N){N===!0?r.vertexAttribIPointer(g,v,x,T,w):r.vertexAttribPointer(g,v,x,y,T,w)}function _(){f(),s=!0,a!==i&&(a=i,o(a.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,v,x,y,T){let w=!1,N=(function(E,D,H){let W=H.wireframe===!0,z=n[E.id];z===void 0&&(z={},n[E.id]=z);let K=z[D.id];K===void 0&&(K={},z[D.id]=K);let k=K[W];return k===void 0&&(k=l(r.createVertexArray()),K[W]=k),k})(y,x,v);a!==N&&(a=N,o(a.object)),w=(function(E,D,H,W){let z=a.attributes,K=D.attributes,k=0,Z=H.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let ee=z[Q],te=K[Q];if(te===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(te=E.instanceColor)),ee===void 0||ee.attribute!==te||te&&ee.data!==te.data)return!0;k++}return a.attributesNum!==k||a.index!==W})(g,y,x,T),w&&(function(E,D,H,W){let z={},K=D.attributes,k=0,Z=H.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let ee=K[Q];ee===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor));let te={};te.attribute=ee,ee&&ee.data&&(te.data=ee.data),z[Q]=te,k++}a.attributes=z,a.attributesNum=k,a.index=W})(g,y,x,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(w||s)&&(s=!1,(function(E,D,H,W){h();let z=W.attributes,K=H.getAttributes(),k=D.defaultAttributeValues;for(let Z in K){let Q=K[Z];if(Q.location>=0){let ee=z[Z];if(ee===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),ee!==void 0){let te=ee.normalized,ge=ee.itemSize,xe=e.get(ee);if(xe===void 0)continue;let Me=xe.buffer,Ae=xe.type,re=xe.bytesPerElement,ue=Ae===r.INT||Ae===r.UNSIGNED_INT||ee.gpuType===Co;if(ee.isInterleavedBufferAttribute){let le=ee.data,we=le.stride,Ie=ee.offset;if(le.isInstancedInterleavedBuffer){for(let M=0;M<Q.locationSize;M++)d(Q.location+M,le.meshPerAttribute);E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let M=0;M<Q.locationSize;M++)u(Q.location+M);r.bindBuffer(r.ARRAY_BUFFER,Me);for(let M=0;M<Q.locationSize;M++)m(Q.location+M,ge/Q.locationSize,Ae,te,we*re,(Ie+ge/Q.locationSize*M)*re,ue)}else{if(ee.isInstancedBufferAttribute){for(let le=0;le<Q.locationSize;le++)d(Q.location+le,ee.meshPerAttribute);E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let le=0;le<Q.locationSize;le++)u(Q.location+le);r.bindBuffer(r.ARRAY_BUFFER,Me);for(let le=0;le<Q.locationSize;le++)m(Q.location+le,ge/Q.locationSize,Ae,te,ge*re,ge/Q.locationSize*le*re,ue)}}else if(k!==void 0){let te=k[Z];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(Q.location,te);break;case 3:r.vertexAttrib3fv(Q.location,te);break;case 4:r.vertexAttrib4fv(Q.location,te);break;default:r.vertexAttrib1fv(Q.location,te)}}}}p()})(g,v,x,y),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let g in n){let v=n[g];for(let x in v){let y=v[x];for(let T in y)c(y[T].object),delete y[T];delete v[x]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let x in v){let y=v[x];for(let T in y)c(y[T].object),delete y[T];delete v[x]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let v in n){let x=n[v];if(x[g.id]===void 0)continue;let y=x[g.id];for(let T in y)c(y[T].object),delete y[T];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function bf(r,e,t){let n;function i(a,s,o){o!==0&&(r.drawArraysInstanced(n,a,s,o),t.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){r.drawArrays(n,a,s),t.update(s,n,1)},this.renderInstances=i,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)i(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,a,0,s,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*c[u];t.update(h,n,1)}}}function Mf(r,e,t,n){let i;function a(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(d){return d===nn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==dn&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Hn&&!p)},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Sf(r){let e=this,t=null,n=0,i=!1,a=!1,s=new Fn,o=new Xe,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=c.value,p!==!0||_===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let v=0,x=d;v!==m;++v,x+=4)s.copy(h[v]).applyMatrix4(g,o),s.normal.toArray(_,x),_[x+3]=s.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||a&&!_)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=a?0:n,v=4*g,x=f.clippingState||null;c.value=x,x=l(p,u,v,d);for(let y=0;y!==v;++y)x[y]=t[y];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Tf(r){let e=new WeakMap;function t(i,a){return a===wo?i.mapping=kr:a===Eo&&(i.mapping=Zi),i}function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===wo||a===Eo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let s=i.image;if(s&&s.height>0){let o=new Us(s.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var td=[.125,.215,.35,.446,.526,.582],Wa=20,zc=new Or,nd=new st,kc=null,Gc=0,Vc=0,Hc=!1,nr=(1+Math.sqrt(5))/2,Hr=1/nr,id=[new L(-nr,Hr,0),new L(nr,Hr,0),new L(-Hr,0,nr),new L(Hr,0,nr),new L(0,nr,-Hr),new L(0,nr,Hr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],wf=new L,zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,a={}){let{size:s=256,position:o=wf}=a;kc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Gc,Vc),this._renderer.xr.enabled=Hc,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Ei,format:nn,colorSpace:Vi,depthBuffer:!1},i=rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,u=s-4+1+td.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>s-4?m=td[d-s+4-1]:d===0&&(m=0),l.push(m);let _=1/(p-2),f=-_,g=1+_,v=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,y=6,T=3,w=2,N=1,E=new Float32Array(T*y*x),D=new Float32Array(w*y*x),H=new Float32Array(N*y*x);for(let z=0;z<x;z++){let K=z%3*2/3-1,k=z>2?0:-1,Z=[K,k,0,K+2/3,k,0,K+2/3,k+1,0,K,k,0,K+2/3,k+1,0,K,k+1,0];E.set(Z,T*y*z),D.set(v,w*y*z);let Q=[z,z,z,z,z,z];H.set(Q,N*y*z)}let W=new vt;W.setAttribute("position",new Gt(E,T)),W.setAttribute("uv",new Gt(D,w)),W.setAttribute("faceIndex",new Gt(H,N)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(Wa),h=new L(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Wa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})})(a,e,t)}return i}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,zc)}_sceneToCubeUV(e,t,n,i,a){let s=new Wt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(nd),l.toneMapping=ai,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new ga({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new Ot(new Xi,d),m=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,m=!0):(d.color.copy(nd),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[f],a.y,a.z)):g===1?(s.up.set(0,0,o[f]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[f],a.z)):(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[f]));let v=this._cubeSize;Oo(i,g*v,f>2?v:0,v,v),l.setRenderTarget(i),m&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===kr||e.mapping===Zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let a=i?this._cubemapMaterial:this._equirectMaterial,s=new Ot(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Oo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=id[(i-a-1)%id.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,i,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",a),this._halfBlur(s,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ot(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,_=isFinite(a)?1+Math.floor(3*m):Wa;_>Wa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],g=0;for(let y=0;y<Wa;++y){let T=y/m,w=Math.exp(-T*T/2);f.push(w),y===0?g+=w:y<_&&(g+=2*w)}for(let y=0;y<f.length;y++)f[y]=f[y]/g;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let x=this._sizeLods[i];Oo(t,3*x*(i>v-4?i-v+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,zc)}};function rd(r,e,t){let n=new hn(r,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function ad(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function sd(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Ef(r){let e=new WeakMap,t=null;function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,s=a===wo||a===Eo,o=a===kr||a===Zi;if(s||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new zo(r)),c=s?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new zo(r)),c=s?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Af(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cf(r,e,t,n){let i={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",s),delete i[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let f=0,g=_.length;f<g;f+=3){let v=_[f+0],x=_[f+1],y=_[f+2];l.push(v,x,x,y,y,v)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let f=0,g=_.length/3-1;f<g;f+=3){let v=f+0,x=f+1,y=f+2;l.push(v,x,x,y,y,v)}}}let p=new(Uc(l)?_a:va)(l,1);p.version=d;let m=a.get(c);m&&e.remove(m),a.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",s),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function Rf(r,e,t){let n,i,a;function s(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*a,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,a=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*a),t.update(c,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function If(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Lf(r,e,t){let n=new WeakMap,i=new gt;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(s);if(u===void 0||u.count!==h){let E=function(){w.dispose(),n.delete(s),s.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let x=s.attributes.position.count*v,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*y*4*h),w=new fa(T,x,y,h);w.type=Hn,w.needsUpdate=!0;let N=4*v;for(let D=0;D<h;D++){let H=_[D],W=f[D],z=g[D],K=x*y*4*D;for(let k=0;k<H.count;k++){let Z=k*N;d===!0&&(i.fromBufferAttribute(H,k),T[K+Z+0]=i.x,T[K+Z+1]=i.y,T[K+Z+2]=i.z,T[K+Z+3]=0),p===!0&&(i.fromBufferAttribute(W,k),T[K+Z+4]=i.x,T[K+Z+5]=i.y,T[K+Z+6]=i.z,T[K+Z+7]=0),m===!0&&(i.fromBufferAttribute(z,k),T[K+Z+8]=i.x,T[K+Z+9]=i.y,T[K+Z+10]=i.z,T[K+Z+11]=z.itemSize===4?i.w:1)}}u={count:h,texture:w,size:new fe(x,y)},n.set(s,u),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Pf(r,e,t,n){let i=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,c=s.geometry,l=e.get(s,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),i.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),i.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var wd=new Xt,od=new ba(1,1),Ed=new fa,Ad=new Ps,Cd=new xa,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),dd=new Float32Array(4);function Xr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,a=ld[i];if(a===void 0&&(a=new Float32Array(i),ld[i]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function Ct(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Rt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Go(r,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Df(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Uf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2fv(this.addr,e),Rt(t,e)}}function Nf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;r.uniform3fv(this.addr,e),Rt(t,e)}}function Ff(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4fv(this.addr,e),Rt(t,e)}}function Of(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;dd.set(n),r.uniformMatrix2fv(this.addr,!1,dd),Rt(t,n)}}function Bf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;ud.set(n),r.uniformMatrix3fv(this.addr,!1,ud),Rt(t,n)}}function zf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;hd.set(n),r.uniformMatrix4fv(this.addr,!1,hd),Rt(t,n)}}function kf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2iv(this.addr,e),Rt(t,e)}}function Vf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;r.uniform3iv(this.addr,e),Rt(t,e)}}function Hf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4iv(this.addr,e),Rt(t,e)}}function Wf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Xf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2uiv(this.addr,e),Rt(t,e)}}function jf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;r.uniform3uiv(this.addr,e),Rt(t,e)}}function qf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4uiv(this.addr,e),Rt(t,e)}}function Yf(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),a;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(od.compareFunction=Dc,a=od):a=wd,t.setTexture2D(e||a,i)}function Zf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ad,i)}function Jf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cd,i)}function Kf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ed,i)}function $f(r,e){r.uniform1fv(this.addr,e)}function Qf(r,e){let t=Xr(e,this.size,2);r.uniform2fv(this.addr,t)}function em(r,e){let t=Xr(e,this.size,3);r.uniform3fv(this.addr,t)}function tm(r,e){let t=Xr(e,this.size,4);r.uniform4fv(this.addr,t)}function nm(r,e){let t=Xr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function im(r,e){let t=Xr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function rm(r,e){let t=Xr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function am(r,e){r.uniform1iv(this.addr,e)}function sm(r,e){r.uniform2iv(this.addr,e)}function om(r,e){r.uniform3iv(this.addr,e)}function lm(r,e){r.uniform4iv(this.addr,e)}function cm(r,e){r.uniform1uiv(this.addr,e)}function hm(r,e){r.uniform2uiv(this.addr,e)}function um(r,e){r.uniform3uiv(this.addr,e)}function dm(r,e){r.uniform4uiv(this.addr,e)}function pm(r,e,t){let n=this.cache,i=e.length,a=Go(t,i);Ct(n,a)||(r.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||wd,a[s])}function fm(r,e,t){let n=this.cache,i=e.length,a=Go(t,i);Ct(n,a)||(r.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Ad,a[s])}function mm(r,e,t){let n=this.cache,i=e.length,a=Go(t,i);Ct(n,a)||(r.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||Cd,a[s])}function gm(r,e,t){let n=this.cache,i=e.length,a=Go(t,i);Ct(n,a)||(r.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||Ed,a[s])}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Df;case 35664:return Uf;case 35665:return Nf;case 35666:return Ff;case 35674:return Of;case 35675:return Bf;case 35676:return zf;case 5124:case 35670:return kf;case 35667:case 35671:return Gf;case 35668:case 35672:return Vf;case 35669:case 35673:return Hf;case 5125:return Wf;case 36294:return Xf;case 36295:return jf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Kf}})(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return $f;case 35664:return Qf;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return sm;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}})(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(e,t[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function pd(r,e){r.seq.push(e),r.map[e.id]=e}function vm(r,e,t){let n=r.name,i=n.length;for(Wc.lastIndex=0;;){let a=Wc.exec(n),s=Wc.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===i){pd(t,l===void 0?new Xc(o,r,e):new jc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new qc(o),pd(t,h)),t=h}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let a=e.getActiveUniform(t,i);vm(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function fd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var _m=0,md=new Xe;function gd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),s)}return i}function xm(r,e){let t=(function(n){ot._getMatrix(md,ot.workingColorSpace,n);let i=`mat3( ${md.elements.map(a=>a.toFixed(4))} )`;switch(ot.getTransfer(n)){case ua:return[i,"LinearTransferOETF"];case ct:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ym(r,e){let t;switch(e){case Eu:t="Linear";break;case Au:t="Reinhard";break;case Cu:t="Cineon";break;case Ru:t="ACESFilmic";break;case Lu:t="AgX";break;case Pu:t="Neutral";break;case Iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new L;function bm(){return ot.getLuminanceCoefficients(Bo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Bo.x.toFixed(4)}, ${Bo.y.toFixed(4)}, ${Bo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xa(r){return r!==""}function vd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _d(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(r){return r.replace(Mm,Tm)}var Sm=new Map;function Tm(r,e){let t=Ye[e];if(t===void 0){let n=Sm.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Yc(t)}var wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(r){return r.replace(wm,Em)}function Em(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function yd(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Am(r,e,t,n){let i=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(W){let z="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===Yl?z="SHADOWMAP_TYPE_PCF":W.shadowMapType===nu?z="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===kn&&(z="SHADOWMAP_TYPE_VSM"),z})(t),l=(function(W){let z="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case kr:case Zi:z="ENVMAP_TYPE_CUBE";break;case Ba:z="ENVMAP_TYPE_CUBE_UV"}return z})(t),h=(function(W){let z="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===Zi&&(z="ENVMAP_MODE_REFRACTION"),z})(t),u=(function(W){let z="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case Su:z="ENVMAP_BLENDING_MULTIPLY";break;case Tu:z="ENVMAP_BLENDING_MIX";break;case wu:z="ENVMAP_BLENDING_ADD"}return z})(t),d=(function(W){let z=W.envMapCubeUVHeight;if(z===null)return null;let K=Math.log2(z)-2,k=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:k,maxMip:K}})(t),p=(function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)})(t),m=(function(W){let z=[];for(let K in W){let k=W[K];k!==!1&&z.push("#define "+K+" "+k)}return z.join(`
`)})(a),_=i.createProgram(),f,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xa).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xa).join(`
`),g.length>0&&(g+=`
`)):(f=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),g=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ai?ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),s=Yc(s),s=vd(s,t),s=_d(s,t),o=Yc(o),o=vd(o,t),o=_d(o,t),s=xd(s),o=xd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+f+s,y=v+g+o,T=fd(i,i.VERTEX_SHADER,x),w=fd(i,i.FRAGMENT_SHADER,y);function N(W){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(_)||"",K=i.getShaderInfoLog(T)||"",k=i.getShaderInfoLog(w)||"",Z=z.trim(),Q=K.trim(),ee=k.trim(),te=!0,ge=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(te=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,T,w);else{let xe=gd(i,T,"vertex"),Me=gd(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+Z+`
`+xe+`
`+Me)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):Q!==""&&ee!==""||(ge=!1);ge&&(W.diagnostics={runnable:te,programLog:Z,vertexShader:{log:Q,prefix:f},fragmentShader:{log:ee,prefix:g}})}i.deleteShader(T),i.deleteShader(w),E=new Wr(i,_),D=(function(z,K){let k={},Z=z.getProgramParameter(K,z.ACTIVE_ATTRIBUTES);for(let Q=0;Q<Z;Q++){let ee=z.getActiveAttrib(K,Q),te=ee.name,ge=1;ee.type===z.FLOAT_MAT2&&(ge=2),ee.type===z.FLOAT_MAT3&&(ge=3),ee.type===z.FLOAT_MAT4&&(ge=4),k[te]={type:ee.type,location:z.getAttribLocation(K,te),locationSize:ge}}return k})(i,_)}let E,D;i.attachShader(_,T),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return E===void 0&&N(this),E},this.getAttributes=function(){return D===void 0&&N(this),D};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(_,37297)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_m++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var Cm=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=Cm++,this.code=e,this.usedTimes=0}};function Rm(r,e,t,n,i,a,s){let o=new ma,c=new Zc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,x,y){let T=x.fog,w=y.geometry,N=f.isMeshStandardMaterial?x.environment:null,E=(f.isMeshStandardMaterial?t:e).get(f.envMap||N),D=E&&E.mapping===Ba?E.image.height:null,H=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let W=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,z=W!==void 0?W.length:0,K,k,Z,Q,ee=0;if(w.morphAttributes.position!==void 0&&(ee=1),w.morphAttributes.normal!==void 0&&(ee=2),w.morphAttributes.color!==void 0&&(ee=3),H){let Ne=Wn[H];K=Ne.vertexShader,k=Ne.fragmentShader}else K=f.vertexShader,k=f.fragmentShader,c.update(f),Z=c.getVertexShaderID(f),Q=c.getFragmentShaderID(f);let te=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),xe=y.isInstancedMesh===!0,Me=y.isBatchedMesh===!0,Ae=!!f.map,re=!!f.matcap,ue=!!E,le=!!f.aoMap,we=!!f.lightMap,Ie=!!f.bumpMap,M=!!f.normalMap,S=!!f.displacementMap,B=!!f.emissiveMap,I=!!f.metalnessMap,b=!!f.roughnessMap,A=f.anisotropy>0,O=f.clearcoat>0,P=f.dispersion>0,q=f.iridescence>0,F=f.sheen>0,G=f.transmission>0,ie=A&&!!f.anisotropyMap,pe=O&&!!f.clearcoatMap,ae=O&&!!f.clearcoatNormalMap,_e=O&&!!f.clearcoatRoughnessMap,ve=q&&!!f.iridescenceMap,Ce=q&&!!f.iridescenceThicknessMap,De=F&&!!f.sheenColorMap,$e=F&&!!f.sheenRoughnessMap,de=!!f.specularMap,U=!!f.specularColorMap,V=!!f.specularIntensityMap,Y=G&&!!f.transmissionMap,ne=G&&!!f.thicknessMap,X=!!f.gradientMap,ce=!!f.alphaMap,me=f.alphaTest>0,Ue=!!f.alphaHash,je=!!f.extensions,R=ai;f.toneMapped&&(te!==null&&te.isXRRenderTarget!==!0||(R=r.toneMapping));let Te={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:k,defines:f.defines,customVertexShaderID:Z,customFragmentShaderID:Q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Me,batchingColor:Me&&y._colorsTexture!==null,instancing:xe,instancingColor:xe&&y.instanceColor!==null,instancingMorph:xe&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?r.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Vi,alphaToCoverage:!!f.alphaToCoverage,map:Ae,matcap:re,envMap:ue,envMapMode:ue&&E.mapping,envMapCubeUVHeight:D,aoMap:le,lightMap:we,bumpMap:Ie,normalMap:M,displacementMap:d&&S,emissiveMap:B,normalMapObjectSpace:M&&f.normalMapType===zu,normalMapTangentSpace:M&&f.normalMapType===Bu,metalnessMap:I,roughnessMap:b,anisotropy:A,anisotropyMap:ie,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:ae,clearcoatRoughnessMap:_e,dispersion:P,iridescence:q,iridescenceMap:ve,iridescenceThicknessMap:Ce,sheen:F,sheenColorMap:De,sheenRoughnessMap:$e,specularMap:de,specularColorMap:U,specularIntensityMap:V,transmission:G,transmissionMap:Y,thicknessMap:ne,gradientMap:X,opaque:f.transparent===!1&&f.blending===Fa&&f.alphaToCoverage===!1,alphaMap:ce,alphaTest:me,alphaHash:Ue,combine:f.combine,mapUv:Ae&&_(f.map.channel),aoMapUv:le&&_(f.aoMap.channel),lightMapUv:we&&_(f.lightMap.channel),bumpMapUv:Ie&&_(f.bumpMap.channel),normalMapUv:M&&_(f.normalMap.channel),displacementMapUv:S&&_(f.displacementMap.channel),emissiveMapUv:B&&_(f.emissiveMap.channel),metalnessMapUv:I&&_(f.metalnessMap.channel),roughnessMapUv:b&&_(f.roughnessMap.channel),anisotropyMapUv:ie&&_(f.anisotropyMap.channel),clearcoatMapUv:pe&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:$e&&_(f.sheenRoughnessMap.channel),specularMapUv:de&&_(f.specularMap.channel),specularColorMapUv:U&&_(f.specularColorMap.channel),specularIntensityMapUv:V&&_(f.specularIntensityMap.channel),transmissionMapUv:Y&&_(f.transmissionMap.channel),thicknessMapUv:ne&&_(f.thicknessMap.channel),alphaMapUv:ce&&_(f.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(M||A),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!w.attributes.uv&&(Ae||ce),fog:!!T,useFog:f.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:y.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ee,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:R,decodeVideoTexture:Ae&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===ct,decodeVideoTextureEmissive:B&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===ct,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:je&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&f.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(g,f),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let x=Wn[g];v=Ju.clone(x.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v;for(let x=0,y=h.length;x<y;x++){let T=h[x];if(T.cacheKey===g){v=T,++v.usedTimes;break}}return v===void 0&&(v=new Am(r,g,f,a),h.push(v)),v},releaseProgram:function(f){if(--f.usedTimes===0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function Im(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Lm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function bd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Md(){let r=[],e=0,t=[],n=[],i=[];function a(s,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:u},r[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=r.length;s<o;s++){let c=r[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Lm),n.length>1&&n.sort(o||bd),i.length>1&&i.sort(o||bd)}}}function Pm(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Md,r.set(e,[i])):t>=n.length?(i=new Md,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Dm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new st};break;case"SpotLight":t={position:new L,direction:new L,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new L,halfWidth:new L,halfHeight:new L}}return r[e.id]=t,t}}}var Um=0;function Nm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Fm(r){let e=new Dm,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new L);let i=new L,a=new qe,s=new qe;return{setup:function(o){let c=0,l=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,d=0,p=0,m=0,_=0,f=0,g=0,v=0,x=0,y=0,T=0;o.sort(Nm);for(let N=0,E=o.length;N<E;N++){let D=o[N],H=D.color,W=D.intensity,z=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=H.r*W,l+=H.g*W,h+=H.b*W;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],W);T++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=D.shadow.matrix,f++}n.directional[u]=k,u++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(H).multiplyScalar(W),k.distance=z,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[p]=k;let Z=D.shadow;if(D.map&&(n.spotLightMap[x]=D.map,x++,Z.updateMatrices(D),D.castShadow&&y++),n.spotLightMatrix[p]=Z.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[p]=Q,n.spotShadowMap[p]=K,v++}p++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(H).multiplyScalar(W),k.halfWidth.set(.5*D.width,0,0),k.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=k,m++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=D.shadow.matrix,g++}n.point[d]=k,d++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(W),k.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[_]=k,_++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let w=n.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===p&&w.rectAreaLength===m&&w.hemiLength===_&&w.numDirectionalShadows===f&&w.numPointShadows===g&&w.numSpotShadows===v&&w.numSpotMaps===x&&w.numLightProbes===T||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,w.directionalLength=u,w.pointLength=d,w.spotLength=p,w.rectAreaLength=m,w.hemiLength=_,w.numDirectionalShadows=f,w.numPointShadows=g,w.numSpotShadows=v,w.numSpotMaps=x,w.numLightProbes=T,n.version=Um++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let g=o[_];if(g.isDirectionalLight){let v=n.directional[l];v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),l++}else if(g.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:n}}function Sd(r){let e=new Fm(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){i.camera=a,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){n.push(a)}}}function Om(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),a;return i===void 0?(a=new Sd(r),e.set(t,[a])):n>=i.length?(a=new Sd(r),i.push(a)):a=i[n],a},dispose:function(){e=new WeakMap}}}function Bm(r,e,t){let n=new ji,i=new fe,a=new fe,s=new gt,o=new ao({depthPacking:Ou}),c=new so,l={},h=t.maxTextureSize,u={[Br]:tn,[tn]:Br,[Gn]:Gn},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let g=this.type;function v(w,N){let E=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(N,null,E,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(N,null,E,p,_,null)}function x(w,N,E,D){let H=null,W=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(W!==void 0)H=W;else if(H=E.isPointLight===!0?c:o,r.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let z=H.uuid,K=N.uuid,k=l[z];k===void 0&&(k={},l[z]=k);let Z=k[K];Z===void 0&&(Z=H.clone(),k[K]=Z,N.addEventListener("dispose",T)),H=Z}return H.visible=N.visible,H.wireframe=N.wireframe,H.side=D===kn?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:u[N.side],H.alphaMap=N.alphaMap,H.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,H.map=N.map,H.clipShadows=N.clipShadows,H.clippingPlanes=N.clippingPlanes,H.clipIntersection=N.clipIntersection,H.displacementMap=N.displacementMap,H.displacementScale=N.displacementScale,H.displacementBias=N.displacementBias,H.wireframeLinewidth=N.wireframeLinewidth,H.linewidth=N.linewidth,E.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(r.properties.get(H).light=E),H}function y(w,N,E,D,H){if(w.visible===!1)return;if(w.layers.test(N.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let z=e.update(w),K=w.material;if(Array.isArray(K)){let k=z.groups;for(let Z=0,Q=k.length;Z<Q;Z++){let ee=k[Z],te=K[ee.materialIndex];if(te&&te.visible){let ge=x(w,te,D,H);w.onBeforeShadow(r,w,N,E,z,ge,ee),r.renderBufferDirect(E,null,z,ge,w,ee),w.onAfterShadow(r,w,N,E,z,ge,ee)}}}else if(K.visible){let k=x(w,K,D,H);w.onBeforeShadow(r,w,N,E,z,k,null),r.renderBufferDirect(E,null,z,k,w,null),w.onAfterShadow(r,w,N,E,z,k,null)}}let W=w.children;for(let z=0,K=W.length;z<K;z++)y(W[z],N,E,D,H)}function T(w){w.target.removeEventListener("dispose",T);for(let N in l){let E=l[N],D=w.target.uuid;D in E&&(E[D].dispose(),delete E[D])}}this.render=function(w,N,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let D=r.getRenderTarget(),H=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Vn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let K=g!==kn&&this.type===kn,k=g===kn&&this.type!==kn;for(let Z=0,Q=w.length;Z<Q;Z++){let ee=w[Z],te=ee.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);let ge=te.getFrameExtents();if(i.multiply(ge),a.copy(te.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/ge.x),i.x=a.x*ge.x,te.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/ge.y),i.y=a.y*ge.y,te.mapSize.y=a.y)),te.map===null||K===!0||k===!0){let Me=this.type!==kn?{minFilter:Bn,magFilter:Bn}:{};te.map!==null&&te.map.dispose(),te.map=new hn(i.x,i.y,Me),te.map.texture.name=ee.name+".shadowMap",te.camera.updateProjectionMatrix()}r.setRenderTarget(te.map),r.clear();let xe=te.getViewportCount();for(let Me=0;Me<xe;Me++){let Ae=te.getViewport(Me);s.set(a.x*Ae.x,a.y*Ae.y,a.x*Ae.z,a.y*Ae.w),z.viewport(s),te.updateMatrices(ee,Me),n=te.getFrustum(),y(N,E,te.camera,ee,this.type)}te.isPointLightShadow!==!0&&this.type===kn&&v(te,E),te.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(D,H,W)}}var zm={[_o]:xo,[yo]:So,[bo]:To,[Oa]:Mo,[xo]:_o,[So]:yo,[To]:bo,[Mo]:Oa};function km(r,e){let t=new function(){let b=!1,A=new gt,O=null,P=new gt(0,0,0,0);return{setMask:function(q){O===q||b||(r.colorMask(q,q,q,q),O=q)},setLocked:function(q){b=q},setClear:function(q,F,G,ie,pe){pe===!0&&(q*=ie,F*=ie,G*=ie),A.set(q,F,G,ie),P.equals(A)===!1&&(r.clearColor(q,F,G,ie),P.copy(A))},reset:function(){b=!1,O=null,P.set(-1,0,0,0)}}},n=new function(){let b=!1,A=!1,O=null,P=null,q=null;return{setReversed:function(F){if(A!==F){let G=e.get("EXT_clip_control");F?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),A=F;let ie=q;q=null,this.setClear(ie)}},getReversed:function(){return A},setTest:function(F){F?ue(r.DEPTH_TEST):le(r.DEPTH_TEST)},setMask:function(F){O===F||b||(r.depthMask(F),O=F)},setFunc:function(F){if(A&&(F=zm[F]),P!==F){switch(F){case _o:r.depthFunc(r.NEVER);break;case xo:r.depthFunc(r.ALWAYS);break;case yo:r.depthFunc(r.LESS);break;case Oa:r.depthFunc(r.LEQUAL);break;case bo:r.depthFunc(r.EQUAL);break;case Mo:r.depthFunc(r.GEQUAL);break;case So:r.depthFunc(r.GREATER);break;case To:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}P=F}},setLocked:function(F){b=F},setClear:function(F){q!==F&&(A&&(F=1-F),r.clearDepth(F),q=F)},reset:function(){b=!1,O=null,P=null,q=null,A=!1}}},i=new function(){let b=!1,A=null,O=null,P=null,q=null,F=null,G=null,ie=null,pe=null;return{setTest:function(ae){b||(ae?ue(r.STENCIL_TEST):le(r.STENCIL_TEST))},setMask:function(ae){A===ae||b||(r.stencilMask(ae),A=ae)},setFunc:function(ae,_e,ve){O===ae&&P===_e&&q===ve||(r.stencilFunc(ae,_e,ve),O=ae,P=_e,q=ve)},setOp:function(ae,_e,ve){F===ae&&G===_e&&ie===ve||(r.stencilOp(ae,_e,ve),F=ae,G=_e,ie=ve)},setLocked:function(ae){b=ae},setClear:function(ae){pe!==ae&&(r.clearStencil(ae),pe=ae)},reset:function(){b=!1,A=null,O=null,P=null,q=null,F=null,G=null,ie=null,pe=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,g=null,v=null,x=null,y=new st(0,0,0),T=0,w=!1,N=null,E=null,D=null,H=null,W=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,k=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=k>=1):Z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=k>=2);let Q=null,ee={},te=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),xe=new gt().fromArray(te),Me=new gt().fromArray(ge);function Ae(b,A,O,P){let q=new Uint8Array(4),F=r.createTexture();r.bindTexture(b,F),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let G=0;G<O;G++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(A,0,r.RGBA,1,1,P,0,r.RGBA,r.UNSIGNED_BYTE,q):r.texImage2D(A+G,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,q);return F}let re={};function ue(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function le(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}re[r.TEXTURE_2D]=Ae(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=Ae(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=Ae(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=Ae(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ue(r.DEPTH_TEST),n.setFunc(Oa),S(!1),B(ql),ue(r.CULL_FACE),M(Vn);let we={[zr]:r.FUNC_ADD,[ru]:r.FUNC_SUBTRACT,[au]:r.FUNC_REVERSE_SUBTRACT};we[su]=r.MIN,we[ou]=r.MAX;let Ie={[lu]:r.ZERO,[cu]:r.ONE,[hu]:r.SRC_COLOR,[du]:r.SRC_ALPHA,[_u]:r.SRC_ALPHA_SATURATE,[gu]:r.DST_COLOR,[fu]:r.DST_ALPHA,[uu]:r.ONE_MINUS_SRC_COLOR,[pu]:r.ONE_MINUS_SRC_ALPHA,[vu]:r.ONE_MINUS_DST_COLOR,[mu]:r.ONE_MINUS_DST_ALPHA,[xu]:r.CONSTANT_COLOR,[yu]:r.ONE_MINUS_CONSTANT_COLOR,[bu]:r.CONSTANT_ALPHA,[Mu]:r.ONE_MINUS_CONSTANT_ALPHA};function M(b,A,O,P,q,F,G,ie,pe,ae){if(b!==Vn){if(d===!1&&(ue(r.BLEND),d=!0),b===iu)q=q||A,F=F||O,G=G||P,A===m&&q===g||(r.blendEquationSeparate(we[A],we[q]),m=A,g=q),O===_&&P===f&&F===v&&G===x||(r.blendFuncSeparate(Ie[O],Ie[P],Ie[F],Ie[G]),_=O,f=P,v=F,x=G),ie.equals(y)!==!1&&pe===T||(r.blendColor(ie.r,ie.g,ie.b,pe),y.copy(ie),T=pe),p=b,w=!1;else if(b!==p||ae!==w){if(m===zr&&g===zr||(r.blendEquation(r.FUNC_ADD),m=zr,g=zr),ae)switch(b){case Fa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zl:r.blendFunc(r.ONE,r.ONE);break;case Jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case Fa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}_=null,f=null,v=null,x=null,y.set(0,0,0),T=0,p=b,w=ae}}else d===!0&&(le(r.BLEND),d=!1)}function S(b){N!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),N=b)}function B(b){b!==eu?(ue(r.CULL_FACE),b!==E&&(b===ql?r.cullFace(r.BACK):b===tu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):le(r.CULL_FACE),E=b}function I(b,A,O){b?(ue(r.POLYGON_OFFSET_FILL),H===A&&W===O||(r.polygonOffset(A,O),H=A,W=O)):le(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ue,disable:le,bindFramebuffer:function(b,A){return c[b]!==A&&(r.bindFramebuffer(b,A),c[b]=A,b===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=A),b===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(b,A){let O=h,P=!1;if(b){O=l.get(A),O===void 0&&(O=[],l.set(A,O));let q=b.textures;if(O.length!==q.length||O[0]!==r.COLOR_ATTACHMENT0){for(let F=0,G=q.length;F<G;F++)O[F]=r.COLOR_ATTACHMENT0+F;O.length=q.length,P=!0}}else O[0]!==r.BACK&&(O[0]=r.BACK,P=!0);P&&r.drawBuffers(O)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:M,setMaterial:function(b,A){b.side===Gn?le(r.CULL_FACE):ue(r.CULL_FACE);let O=b.side===tn;A&&(O=!O),S(O),b.blending===Fa&&b.transparent===!1?M(Vn):M(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let P=b.stencilWrite;i.setTest(P),P&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),I(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ue(r.SAMPLE_ALPHA_TO_COVERAGE):le(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:B,setLineWidth:function(b){b!==D&&(K&&r.lineWidth(b),D=b)},setPolygonOffset:I,setScissorTest:function(b){b?ue(r.SCISSOR_TEST):le(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+z-1),Q!==b&&(r.activeTexture(b),Q=b)},bindTexture:function(b,A,O){O===void 0&&(O=Q===null?r.TEXTURE0+z-1:Q);let P=ee[O];P===void 0&&(P={type:void 0,texture:void 0},ee[O]=P),P.type===b&&P.texture===A||(Q!==O&&(r.activeTexture(O),Q=O),r.bindTexture(b,A||re[b]),P.type=b,P.texture=A)},unbindTexture:function(){let b=ee[Q];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,A){let O=s.get(A);O===void 0&&(O=new WeakMap,s.set(A,O));let P=O.get(b);P===void 0&&(P=r.getUniformBlockIndex(A,b.name),O.set(b,P))},uniformBlockBinding:function(b,A){let O=s.get(A).get(b);a.get(A)!==O&&(r.uniformBlockBinding(A,O,b.__bindingPointIndex),a.set(A,O))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){xe.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),xe.copy(b))},viewport:function(b){Me.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),Me.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Q=null,ee={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,g=null,v=null,x=null,y=new st(0,0,0),T=0,w=!1,N=null,E=null,D=null,H=null,W=null,xe.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Gm(r,e,t,n,i,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,S){return p?new OffscreenCanvas(M,S):pa("canvas")}function _(M,S,B){let I=1,b=Ie(M);if((b.width>B||b.height>B)&&(I=B/Math.max(b.width,b.height)),I<1){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let A=Math.floor(I*b.width),O=Math.floor(I*b.height);u===void 0&&(u=m(A,O));let P=S?m(A,O):u;return P.width=A,P.height=O,P.getContext("2d").drawImage(M,0,0,A,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+A+"x"+O+")."),P}return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),M}return M}function f(M){return M.generateMipmaps}function g(M){r.generateMipmap(M)}function v(M){return M.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?r.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(M,S,B,I,b=!1){if(M!==null){if(r[M]!==void 0)return r[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let A=S;if(S===r.RED&&(B===r.FLOAT&&(A=r.R32F),B===r.HALF_FLOAT&&(A=r.R16F),B===r.UNSIGNED_BYTE&&(A=r.R8)),S===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.R8UI),B===r.UNSIGNED_SHORT&&(A=r.R16UI),B===r.UNSIGNED_INT&&(A=r.R32UI),B===r.BYTE&&(A=r.R8I),B===r.SHORT&&(A=r.R16I),B===r.INT&&(A=r.R32I)),S===r.RG&&(B===r.FLOAT&&(A=r.RG32F),B===r.HALF_FLOAT&&(A=r.RG16F),B===r.UNSIGNED_BYTE&&(A=r.RG8)),S===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.RG8UI),B===r.UNSIGNED_SHORT&&(A=r.RG16UI),B===r.UNSIGNED_INT&&(A=r.RG32UI),B===r.BYTE&&(A=r.RG8I),B===r.SHORT&&(A=r.RG16I),B===r.INT&&(A=r.RG32I)),S===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.RGB8UI),B===r.UNSIGNED_SHORT&&(A=r.RGB16UI),B===r.UNSIGNED_INT&&(A=r.RGB32UI),B===r.BYTE&&(A=r.RGB8I),B===r.SHORT&&(A=r.RGB16I),B===r.INT&&(A=r.RGB32I)),S===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(A=r.RGBA16UI),B===r.UNSIGNED_INT&&(A=r.RGBA32UI),B===r.BYTE&&(A=r.RGBA8I),B===r.SHORT&&(A=r.RGBA16I),B===r.INT&&(A=r.RGBA32I)),S===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(A=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(A=r.R11F_G11F_B10F)),S===r.RGBA){let O=b?ua:ot.getTransfer(I);B===r.FLOAT&&(A=r.RGBA32F),B===r.HALF_FLOAT&&(A=r.RGBA16F),B===r.UNSIGNED_BYTE&&(A=O===ct?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(A=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(A=r.RGB5_A1)}return A!==r.R16F&&A!==r.R32F&&A!==r.RG16F&&A!==r.RG32F&&A!==r.RGBA16F&&A!==r.RGBA32F||e.get("EXT_color_buffer_float"),A}function y(M,S){let B;return M?S===null||S===Ji||S===Vr?B=r.DEPTH24_STENCIL8:S===Hn?B=r.DEPTH32F_STENCIL8:S===Gr&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===Vr?B=r.DEPTH_COMPONENT24:S===Hn?B=r.DEPTH_COMPONENT32F:S===Gr&&(B=r.DEPTH_COMPONENT16),B}function T(M,S){return f(M)===!0||M.isFramebufferTexture&&M.minFilter!==Bn&&M.minFilter!==jt?Math.log2(Math.max(S.width,S.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?S.mipmaps.length:1}function w(M){let S=M.target;S.removeEventListener("dispose",w),(function(B){let I=n.get(B);if(I.__webglInit===void 0)return;let b=B.source,A=d.get(b);if(A){let O=A[I.__cacheKey];O.usedTimes--,O.usedTimes===0&&E(B),Object.keys(A).length===0&&d.delete(b)}n.remove(B)})(S),S.isVideoTexture&&h.delete(S)}function N(M){let S=M.target;S.removeEventListener("dispose",N),(function(B){let I=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(I.__webglFramebuffer[A]))for(let O=0;O<I.__webglFramebuffer[A].length;O++)r.deleteFramebuffer(I.__webglFramebuffer[A][O]);else r.deleteFramebuffer(I.__webglFramebuffer[A]);I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer[A])}else{if(Array.isArray(I.__webglFramebuffer))for(let A=0;A<I.__webglFramebuffer.length;A++)r.deleteFramebuffer(I.__webglFramebuffer[A]);else r.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&r.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let A=0;A<I.__webglColorRenderbuffer.length;A++)I.__webglColorRenderbuffer[A]&&r.deleteRenderbuffer(I.__webglColorRenderbuffer[A]);I.__webglDepthRenderbuffer&&r.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let b=B.textures;for(let A=0,O=b.length;A<O;A++){let P=n.get(b[A]);P.__webglTexture&&(r.deleteTexture(P.__webglTexture),s.memory.textures--),n.remove(b[A])}n.remove(B)})(S)}function E(M){let S=n.get(M);r.deleteTexture(S.__webglTexture);let B=M.source;delete d.get(B)[S.__cacheKey],s.memory.textures--}let D=0;function H(M,S){let B=n.get(M);if(M.isVideoTexture&&(function(I){let b=s.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())})(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){let I=M.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(I.complete!==!1)return void ee(B,M,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+S)}let W={[Ar]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[Cs]:r.MIRRORED_REPEAT},z={[Bn]:r.NEAREST,[Du]:r.NEAREST_MIPMAP_NEAREST,[za]:r.NEAREST_MIPMAP_LINEAR,[jt]:r.LINEAR,[Ao]:r.LINEAR_MIPMAP_NEAREST,[si]:r.LINEAR_MIPMAP_LINEAR},K={[ku]:r.NEVER,[ju]:r.ALWAYS,[Gu]:r.LESS,[Dc]:r.LEQUAL,[Vu]:r.EQUAL,[Xu]:r.GEQUAL,[Hu]:r.GREATER,[Wu]:r.NOTEQUAL};function k(M,S){if(S.type!==Hn||e.has("OES_texture_float_linear")!==!1||S.magFilter!==jt&&S.magFilter!==Ao&&S.magFilter!==za&&S.magFilter!==si&&S.minFilter!==jt&&S.minFilter!==Ao&&S.minFilter!==za&&S.minFilter!==si||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(M,r.TEXTURE_WRAP_S,W[S.wrapS]),r.texParameteri(M,r.TEXTURE_WRAP_T,W[S.wrapT]),M!==r.TEXTURE_3D&&M!==r.TEXTURE_2D_ARRAY||r.texParameteri(M,r.TEXTURE_WRAP_R,W[S.wrapR]),r.texParameteri(M,r.TEXTURE_MAG_FILTER,z[S.magFilter]),r.texParameteri(M,r.TEXTURE_MIN_FILTER,z[S.minFilter]),S.compareFunction&&(r.texParameteri(M,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(M,r.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bn||S.minFilter!==za&&S.minFilter!==si||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(M,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Z(M,S){let B=!1;M.__webglInit===void 0&&(M.__webglInit=!0,S.addEventListener("dispose",w));let I=S.source,b=d.get(I);b===void 0&&(b={},d.set(I,b));let A=(function(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()})(S);if(A!==M.__cacheKey){b[A]===void 0&&(b[A]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,B=!0),b[A].usedTimes++;let O=b[M.__cacheKey];O!==void 0&&(b[M.__cacheKey].usedTimes--,O.usedTimes===0&&E(S)),M.__cacheKey=A,M.__webglTexture=b[A].texture}return B}function Q(M,S,B){return Math.floor(Math.floor(M/B)/S)}function ee(M,S,B){let I=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(I=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(I=r.TEXTURE_3D);let b=Z(M,S),A=S.source;t.bindTexture(I,M.__webglTexture,r.TEXTURE0+B);let O=n.get(A);if(A.version!==O.__version||b===!0){t.activeTexture(r.TEXTURE0+B);let P=ot.getPrimaries(ot.workingColorSpace),q=S.colorSpace===Ki?null:ot.getPrimaries(S.colorSpace),F=S.colorSpace===Ki||P===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let G=_(S.image,!1,i.maxTextureSize);G=we(S,G);let ie=a.convert(S.format,S.colorSpace),pe=a.convert(S.type),ae,_e=x(S.internalFormat,ie,pe,S.colorSpace,S.isVideoTexture);k(I,S);let ve=S.mipmaps,Ce=S.isVideoTexture!==!0,De=O.__version===void 0||b===!0,$e=A.dataReady,de=T(S,G);if(S.isDepthTexture)_e=y(S.format===Ga,S.type),De&&(Ce?t.texStorage2D(r.TEXTURE_2D,1,_e,G.width,G.height):t.texImage2D(r.TEXTURE_2D,0,_e,G.width,G.height,0,ie,pe,null));else if(S.isDataTexture)if(ve.length>0){Ce&&De&&t.texStorage2D(r.TEXTURE_2D,de,_e,ve[0].width,ve[0].height);for(let U=0,V=ve.length;U<V;U++)ae=ve[U],Ce?$e&&t.texSubImage2D(r.TEXTURE_2D,U,0,0,ae.width,ae.height,ie,pe,ae.data):t.texImage2D(r.TEXTURE_2D,U,_e,ae.width,ae.height,0,ie,pe,ae.data);S.generateMipmaps=!1}else Ce?(De&&t.texStorage2D(r.TEXTURE_2D,de,_e,G.width,G.height),$e&&(function(U,V,Y,ne){let X=U.updateRanges;if(X.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,V.width,V.height,Y,ne,V.data);else{X.sort((R,Te)=>R.start-Te.start);let ce=0;for(let R=1;R<X.length;R++){let Te=X[ce],Ne=X[R],tt=Te.start+Te.count,Re=Q(Ne.start,V.width,4),rt=Q(Te.start,V.width,4);Ne.start<=tt+1&&Re===rt&&Q(Ne.start+Ne.count-1,V.width,4)===Re?Te.count=Math.max(Te.count,Ne.start+Ne.count-Te.start):(++ce,X[ce]=Ne)}X.length=ce+1;let me=r.getParameter(r.UNPACK_ROW_LENGTH),Ue=r.getParameter(r.UNPACK_SKIP_PIXELS),je=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,V.width);for(let R=0,Te=X.length;R<Te;R++){let Ne=X[R],tt=Math.floor(Ne.start/4),Re=Math.ceil(Ne.count/4),rt=tt%V.width,at=Math.floor(tt/V.width),Lt=Re;r.pixelStorei(r.UNPACK_SKIP_PIXELS,rt),r.pixelStorei(r.UNPACK_SKIP_ROWS,at),t.texSubImage2D(r.TEXTURE_2D,0,rt,at,Lt,1,Y,ne,V.data)}U.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,me),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,je)}})(S,G,ie,pe)):t.texImage2D(r.TEXTURE_2D,0,_e,G.width,G.height,0,ie,pe,G.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ce&&De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,_e,ve[0].width,ve[0].height,G.depth);for(let U=0,V=ve.length;U<V;U++)if(ae=ve[U],S.format!==nn)if(ie!==null)if(Ce){if($e)if(S.layerUpdates.size>0){let Y=Bc(ae.width,ae.height,S.format,S.type);for(let ne of S.layerUpdates){let X=ae.data.subarray(ne*Y/ae.data.BYTES_PER_ELEMENT,(ne+1)*Y/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,U,0,0,ne,ae.width,ae.height,1,ie,X)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,U,0,0,0,ae.width,ae.height,G.depth,ie,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,U,_e,ae.width,ae.height,G.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?$e&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,U,0,0,0,ae.width,ae.height,G.depth,ie,pe,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,U,_e,ae.width,ae.height,G.depth,0,ie,pe,ae.data)}else{Ce&&De&&t.texStorage2D(r.TEXTURE_2D,de,_e,ve[0].width,ve[0].height);for(let U=0,V=ve.length;U<V;U++)ae=ve[U],S.format!==nn?ie!==null?Ce?$e&&t.compressedTexSubImage2D(r.TEXTURE_2D,U,0,0,ae.width,ae.height,ie,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,U,_e,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?$e&&t.texSubImage2D(r.TEXTURE_2D,U,0,0,ae.width,ae.height,ie,pe,ae.data):t.texImage2D(r.TEXTURE_2D,U,_e,ae.width,ae.height,0,ie,pe,ae.data)}else if(S.isDataArrayTexture)if(Ce){if(De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,_e,G.width,G.height,G.depth),$e)if(S.layerUpdates.size>0){let U=Bc(G.width,G.height,S.format,S.type);for(let V of S.layerUpdates){let Y=G.data.subarray(V*U/G.data.BYTES_PER_ELEMENT,(V+1)*U/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,V,G.width,G.height,1,ie,pe,Y)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,ie,pe,G.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,_e,G.width,G.height,G.depth,0,ie,pe,G.data);else if(S.isData3DTexture)Ce?(De&&t.texStorage3D(r.TEXTURE_3D,de,_e,G.width,G.height,G.depth),$e&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,ie,pe,G.data)):t.texImage3D(r.TEXTURE_3D,0,_e,G.width,G.height,G.depth,0,ie,pe,G.data);else if(S.isFramebufferTexture){if(De)if(Ce)t.texStorage2D(r.TEXTURE_2D,de,_e,G.width,G.height);else{let U=G.width,V=G.height;for(let Y=0;Y<de;Y++)t.texImage2D(r.TEXTURE_2D,Y,_e,U,V,0,ie,pe,null),U>>=1,V>>=1}}else if(ve.length>0){if(Ce&&De){let U=Ie(ve[0]);t.texStorage2D(r.TEXTURE_2D,de,_e,U.width,U.height)}for(let U=0,V=ve.length;U<V;U++)ae=ve[U],Ce?$e&&t.texSubImage2D(r.TEXTURE_2D,U,0,0,ie,pe,ae):t.texImage2D(r.TEXTURE_2D,U,_e,ie,pe,ae);S.generateMipmaps=!1}else if(Ce){if(De){let U=Ie(G);t.texStorage2D(r.TEXTURE_2D,de,_e,U.width,U.height)}$e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ie,pe,G)}else t.texImage2D(r.TEXTURE_2D,0,_e,ie,pe,G);f(S)&&g(I),O.__version=A.version,S.onUpdate&&S.onUpdate(S)}M.__version=S.version}function te(M,S,B,I,b,A){let O=a.convert(B.format,B.colorSpace),P=a.convert(B.type),q=x(B.internalFormat,O,P,B.colorSpace),F=n.get(S),G=n.get(B);if(G.__renderTarget=S,!F.__hasExternalTextures){let ie=Math.max(1,S.width>>A),pe=Math.max(1,S.height>>A);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,A,q,ie,pe,S.depth,0,O,P,null):t.texImage2D(b,A,q,ie,pe,0,O,P,null)}t.bindFramebuffer(r.FRAMEBUFFER,M),le(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,I,b,G.__webglTexture,0,ue(S)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,I,b,G.__webglTexture,A),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(M,S,B){if(r.bindRenderbuffer(r.RENDERBUFFER,M),S.depthBuffer){let I=S.depthTexture,b=I&&I.isDepthTexture?I.type:null,A=y(S.stencilBuffer,b),O=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=ue(S);le(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P,A,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,P,A,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,A,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,O,r.RENDERBUFFER,M)}else{let I=S.textures;for(let b=0;b<I.length;b++){let A=I[b],O=a.convert(A.format,A.colorSpace),P=a.convert(A.type),q=x(A.internalFormat,O,P,A.colorSpace),F=ue(S);B&&le(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,F,q,S.width,S.height):le(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,F,q,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,q,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xe(M,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,M),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(S.depthTexture);B.__renderTarget=S,B.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let I=B.__webglTexture,b=ue(S);if(S.depthTexture.format===ka)le(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,I,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,I,0);else{if(S.depthTexture.format!==Ga)throw new Error("Unknown depthTexture format");le(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,I,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,I,0)}}function Me(M){let S=n.get(M),B=M.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==M.depthTexture){let I=M.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),I){let b=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,I.removeEventListener("dispose",b)};I.addEventListener("dispose",b),S.__depthDisposeCallback=b}S.__boundDepthTexture=I}if(M.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let I=M.texture.mipmaps;I&&I.length>0?xe(S.__webglFramebuffer[0],M):xe(S.__webglFramebuffer,M)}else if(B){S.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[I]),S.__webglDepthbuffer[I]===void 0)S.__webglDepthbuffer[I]=r.createRenderbuffer(),ge(S.__webglDepthbuffer[I],M,!1);else{let b=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer[I];r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,A)}}else{let I=M.texture.mipmaps;if(I&&I.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ge(S.__webglDepthbuffer,M,!1);else{let b=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,A)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Ae=[],re=[];function ue(M){return Math.min(i.maxSamples,M.samples)}function le(M){let S=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function we(M,S){let B=M.colorSpace,I=M.format,b=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||B!==Vi&&B!==Ki&&(ot.getTransfer(B)===ct?I===nn&&b===dn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Ie(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=function(){let M=D;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),D+=1,M},this.resetTextureUnits=function(){D=0},this.setTexture2D=H,this.setTexture2DArray=function(M,S){let B=n.get(M);M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version?ee(B,M,S):t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(M,S){let B=n.get(M);M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version?ee(B,M,S):t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(M,S){let B=n.get(M);M.version>0&&B.__version!==M.version?(function(I,b,A){if(b.image.length!==6)return;let O=Z(I,b),P=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+A);let q=n.get(P);if(P.version!==q.__version||O===!0){t.activeTexture(r.TEXTURE0+A);let F=ot.getPrimaries(ot.workingColorSpace),G=b.colorSpace===Ki?null:ot.getPrimaries(b.colorSpace),ie=b.colorSpace===Ki||F===G?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let X=0;X<6;X++)_e[X]=pe||ae?ae?b.image[X].image:b.image[X]:_(b.image[X],!0,i.maxCubemapSize),_e[X]=we(b,_e[X]);let ve=_e[0],Ce=a.convert(b.format,b.colorSpace),De=a.convert(b.type),$e=x(b.internalFormat,Ce,De,b.colorSpace),de=b.isVideoTexture!==!0,U=q.__version===void 0||O===!0,V=P.dataReady,Y,ne=T(b,ve);if(k(r.TEXTURE_CUBE_MAP,b),pe){de&&U&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,$e,ve.width,ve.height);for(let X=0;X<6;X++){Y=_e[X].mipmaps;for(let ce=0;ce<Y.length;ce++){let me=Y[ce];b.format!==nn?Ce!==null?de?V&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,0,0,me.width,me.height,Ce,me.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,$e,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,0,0,me.width,me.height,Ce,De,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,$e,me.width,me.height,0,Ce,De,me.data)}}}else{if(Y=b.mipmaps,de&&U){Y.length>0&&ne++;let X=Ie(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,$e,X.width,X.height)}for(let X=0;X<6;X++)if(ae){de?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,_e[X].width,_e[X].height,Ce,De,_e[X].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,$e,_e[X].width,_e[X].height,0,Ce,De,_e[X].data);for(let ce=0;ce<Y.length;ce++){let me=Y[ce].image[X].image;de?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,0,0,me.width,me.height,Ce,De,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,$e,me.width,me.height,0,Ce,De,me.data)}}else{de?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ce,De,_e[X]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,$e,Ce,De,_e[X]);for(let ce=0;ce<Y.length;ce++){let me=Y[ce];de?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,0,0,Ce,De,me.image[X]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,$e,Ce,De,me.image[X])}}}f(b)&&g(r.TEXTURE_CUBE_MAP),q.__version=P.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version})(B,M,S):t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(M,S,B){let I=n.get(M);S!==void 0&&te(I.__webglFramebuffer,M,M.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Me(M)},this.setupRenderTarget=function(M){let S=M.texture,B=n.get(M),I=n.get(S);M.addEventListener("dispose",N);let b=M.textures,A=M.isWebGLCubeRenderTarget===!0,O=b.length>1;if(O||(I.__webglTexture===void 0&&(I.__webglTexture=r.createTexture()),I.__version=S.version,s.memory.textures++),A){B.__webglFramebuffer=[];for(let P=0;P<6;P++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[P]=[];for(let q=0;q<S.mipmaps.length;q++)B.__webglFramebuffer[P][q]=r.createFramebuffer()}else B.__webglFramebuffer[P]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let P=0;P<S.mipmaps.length;P++)B.__webglFramebuffer[P]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(O)for(let P=0,q=b.length;P<q;P++){let F=n.get(b[P]);F.__webglTexture===void 0&&(F.__webglTexture=r.createTexture(),s.memory.textures++)}if(M.samples>0&&le(M)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let P=0;P<b.length;P++){let q=b[P];B.__webglColorRenderbuffer[P]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[P]);let F=a.convert(q.format,q.colorSpace),G=a.convert(q.type),ie=x(q.internalFormat,F,G,q.colorSpace,M.isXRRenderTarget===!0),pe=ue(M);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,ie,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.RENDERBUFFER,B.__webglColorRenderbuffer[P])}r.bindRenderbuffer(r.RENDERBUFFER,null),M.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),ge(B.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(A){t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture),k(r.TEXTURE_CUBE_MAP,S);for(let P=0;P<6;P++)if(S.mipmaps&&S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)te(B.__webglFramebuffer[P][q],M,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,q);else te(B.__webglFramebuffer[P],M,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);f(S)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let P=0,q=b.length;P<q;P++){let F=b[P],G=n.get(F),ie=r.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ie=M.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ie,G.__webglTexture),k(ie,F),te(B.__webglFramebuffer,M,F,r.COLOR_ATTACHMENT0+P,ie,0),f(F)&&g(ie)}t.unbindTexture()}else{let P=r.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(P=M.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(P,I.__webglTexture),k(P,S),S.mipmaps&&S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)te(B.__webglFramebuffer[q],M,S,r.COLOR_ATTACHMENT0,P,q);else te(B.__webglFramebuffer,M,S,r.COLOR_ATTACHMENT0,P,0);f(S)&&g(P),t.unbindTexture()}M.depthBuffer&&Me(M)},this.updateRenderTargetMipmap=function(M){let S=M.textures;for(let B=0,I=S.length;B<I;B++){let b=S[B];if(f(b)){let A=v(M),O=n.get(b).__webglTexture;t.bindTexture(A,O),g(A),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(M){if(M.samples>0){if(le(M)===!1){let S=M.textures,B=M.width,I=M.height,b=r.COLOR_BUFFER_BIT,A=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,O=n.get(M),P=S.length>1;if(P)for(let F=0;F<S.length;F++)t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,O.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let q=M.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let F=0;F<S.length;F++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),P){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,O.__webglColorRenderbuffer[F]);let G=n.get(S[F]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,G,0)}r.blitFramebuffer(0,0,B,I,0,0,B,I,b,r.NEAREST),c===!0&&(Ae.length=0,re.length=0,Ae.push(r.COLOR_ATTACHMENT0+F),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Ae.push(A),re.push(A),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),P)for(let F=0;F<S.length;F++){t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,O.__webglColorRenderbuffer[F]);let G=n.get(S[F]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,O.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,G,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let S=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=te,this.useMultisampledRTT=le}function Vm(r,e){return{convert:function(t,n=Ki){let i,a=ot.getTransfer(n);if(t===dn)return r.UNSIGNED_BYTE;if(t===Ro)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Io)return r.UNSIGNED_SHORT_5_5_5_1;if(t===tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===nc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ql)return r.BYTE;if(t===ec)return r.SHORT;if(t===Gr)return r.UNSIGNED_SHORT;if(t===Co)return r.INT;if(t===Ji)return r.UNSIGNED_INT;if(t===Hn)return r.FLOAT;if(t===Ei)return r.HALF_FLOAT;if(t===Uu)return r.ALPHA;if(t===Nu)return r.RGB;if(t===nn)return r.RGBA;if(t===ka)return r.DEPTH_COMPONENT;if(t===Ga)return r.DEPTH_STENCIL;if(t===Va)return r.RED;if(t===Lo)return r.RED_INTEGER;if(t===Fu)return r.RG;if(t===ic)return r.RG_INTEGER;if(t===rc)return r.RGBA_INTEGER;if(t===Po||t===Do||t===Uo||t===No)if(a===ct){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Po)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Do)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Uo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===No)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Po)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Do)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Uo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===No)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ac||t===sc||t===oc||t===lc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===ac)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===sc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===oc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===lc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===cc||t===hc||t===uc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===cc||t===hc)return a===ct?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===uc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===dc||t===pc||t===fc||t===mc||t===gc||t===vc||t===_c||t===xc||t===yc||t===bc||t===Mc||t===Sc||t===Tc||t===wc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===dc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===pc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===fc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===mc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===gc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===vc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===_c)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===xc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===yc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===bc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Mc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Sc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Tc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===wc)return a===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ec||t===Ac||t===Cc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Ec)return a===ct?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Ac)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Cc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Rc||t===Ic||t===Lc||t===Pc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Rc)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Ic)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Lc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Pc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Vr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends ri{constructor(e,t){super();let n=this,i=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",f=new Kc,g={},v=t.getContextAttributes(),x=null,y=null,T=[],w=[],N=new fe,E=null,D=new Wt;D.viewport=new gt;let H=new Wt;H.viewport=new gt;let W=[D,H],z=new vo,K=null,k=null;function Z(re){let ue=w.indexOf(re.inputSource);if(ue===-1)return;let le=T[ue];le!==void 0&&(le.update(re.inputSource,re.frame,l||s),le.dispatchEvent({type:re.type,data:re.inputSource}))}function Q(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",ee);for(let re=0;re<T.length;re++){let ue=w[re];ue!==null&&(w[re]=null,T[re].disconnect(ue))}K=null,k=null,f.reset();for(let re in g)delete g[re];e.setRenderTarget(x),p=null,d=null,u=null,i=null,y=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}function ee(re){for(let ue=0;ue<re.removed.length;ue++){let le=re.removed[ue],we=w.indexOf(le);we>=0&&(w[we]=null,T[we].disconnect(le))}for(let ue=0;ue<re.added.length;ue++){let le=re.added[ue],we=w.indexOf(le);if(we===-1){for(let M=0;M<T.length;M++){if(M>=w.length){w.push(le),we=M;break}if(w[M]===null){w[M]=le,we=M;break}}if(we===-1)break}let Ie=T[we];Ie&&Ie.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ue=T[re];return ue===void 0&&(ue=new Pr,T[re]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(re){let ue=T[re];return ue===void 0&&(ue=new Pr,T[re]=ue),ue.getGripSpace()},this.getHand=function(re){let ue=T[re];return ue===void 0&&(ue=new Pr,T[re]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(N),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,le=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Ga:ka,le=v.stencil?Vr:Ji);let Ie={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:nn,type:dn,depthTexture:new ba(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new hn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await i.requestReferenceSpace(o),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let te=new L,ge=new L;function xe(re,ue){ue===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ue.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let ue=re.near,le=re.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(le=f.depthFar)),z.near=H.near=D.near=ue,z.far=H.far=D.far=le,K===z.near&&k===z.far||(i.updateRenderState({depthNear:z.near,depthFar:z.far}),K=z.near,k=z.far),z.layers.mask=6|re.layers.mask,D.layers.mask=3&z.layers.mask,H.layers.mask=5&z.layers.mask;let we=re.parent,Ie=z.cameras;xe(z,we);for(let M=0;M<Ie.length;M++)xe(Ie[M],we);Ie.length===2?(function(M,S,B){te.setFromMatrixPosition(S.matrixWorld),ge.setFromMatrixPosition(B.matrixWorld);let I=te.distanceTo(ge),b=S.projectionMatrix.elements,A=B.projectionMatrix.elements,O=b[14]/(b[10]-1),P=b[14]/(b[10]+1),q=(b[9]+1)/b[5],F=(b[9]-1)/b[5],G=(b[8]-1)/b[0],ie=(A[8]+1)/A[0],pe=O*G,ae=O*ie,_e=I/(-G+ie),ve=_e*-G;if(S.matrixWorld.decompose(M.position,M.quaternion,M.scale),M.translateX(ve),M.translateZ(_e),M.matrixWorld.compose(M.position,M.quaternion,M.scale),M.matrixWorldInverse.copy(M.matrixWorld).invert(),b[10]===-1)M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let Ce=O+_e,De=P+_e,$e=pe-ve,de=ae+(I-ve),U=q*P/De*Ce,V=F*P/De*Ce;M.projectionMatrix.makePerspective($e,de,U,V,Ce,De),M.projectionMatrixInverse.copy(M.projectionMatrix).invert()}})(z,D,H):z.projectionMatrix.copy(D.projectionMatrix),(function(M,S,B){B===null?M.matrix.copy(S.matrixWorld):(M.matrix.copy(B.matrixWorld),M.matrix.invert(),M.matrix.multiply(S.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=2*Cr*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)})(re,z,we)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(re){c=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(z)},this.getCameraTexture=function(re){return g[re]};let Me=null,Ae=new Td;Ae.setAnimationLoop(function(re,ue){if(h=ue.getViewerPose(l||s),m=ue,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let we=!1;le.length!==z.cameras.length&&(z.cameras.length=0,we=!0);for(let M=0;M<le.length;M++){let S=le[M],B=null;if(p!==null)B=p.getViewport(S);else{let b=u.getViewSubImage(d,S);B=b.viewport,M===0&&(e.setRenderTargetTextures(y,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(y))}let I=W[M];I===void 0&&(I=new Wt,I.layers.enable(M),I.viewport=new gt,W[M]=I),I.matrix.fromArray(S.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(S.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(B.x,B.y,B.width,B.height),M===0&&(z.matrix.copy(I.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),we===!0&&z.cameras.push(I)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let M=u.getDepthInformation(le[0]);M&&M.isValid&&M.texture&&f.init(M,i.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let M=0;M<le.length;M++){let S=le[M].camera;if(S){let B=g[S];B||(B=new Ma,g[S]=B);let I=u.getCameraImage(S);B.sourceTexture=I}}}}for(let le=0;le<T.length;le++){let we=w[le],Ie=T[le];we!==null&&Ie!==void 0&&Ie.update(we,ue,l||s)}Me&&Me(re,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}),this.setAnimationLoop=function(re){Me=re},this.dispose=function(){}}},tr=new zn,Hm=new qe;function Wm(r,e){function t(i,a){i.matrixAutoUpdate===!0&&i.updateMatrix(),a.value.copy(i.matrix)}function n(i,a){i.opacity.value=a.opacity,a.color&&i.diffuse.value.copy(a.color),a.emissive&&i.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(i.map.value=a.map,t(a.map,i.mapTransform)),a.alphaMap&&(i.alphaMap.value=a.alphaMap,t(a.alphaMap,i.alphaMapTransform)),a.bumpMap&&(i.bumpMap.value=a.bumpMap,t(a.bumpMap,i.bumpMapTransform),i.bumpScale.value=a.bumpScale,a.side===tn&&(i.bumpScale.value*=-1)),a.normalMap&&(i.normalMap.value=a.normalMap,t(a.normalMap,i.normalMapTransform),i.normalScale.value.copy(a.normalScale),a.side===tn&&i.normalScale.value.negate()),a.displacementMap&&(i.displacementMap.value=a.displacementMap,t(a.displacementMap,i.displacementMapTransform),i.displacementScale.value=a.displacementScale,i.displacementBias.value=a.displacementBias),a.emissiveMap&&(i.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,i.emissiveMapTransform)),a.specularMap&&(i.specularMap.value=a.specularMap,t(a.specularMap,i.specularMapTransform)),a.alphaTest>0&&(i.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(i.envMap.value=o,tr.copy(c),tr.x*=-1,tr.y*=-1,tr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),i.envMapRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(tr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=a.reflectivity,i.ior.value=a.ior,i.refractionRatio.value=a.refractionRatio),a.lightMap&&(i.lightMap.value=a.lightMap,i.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,i.lightMapTransform)),a.aoMap&&(i.aoMap.value=a.aoMap,i.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,a){a.color.getRGB(i.fogColor.value,Nc(r)),a.isFog?(i.fogNear.value=a.near,i.fogFar.value=a.far):a.isFogExp2&&(i.fogDensity.value=a.density)},refreshMaterialUniforms:function(i,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(i,a):a.isMeshToonMaterial?(n(i,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,a)):a.isMeshPhongMaterial?(n(i,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,a)):a.isMeshStandardMaterial?(n(i,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,a),a.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===tn&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,a,c)):a.isMeshMatcapMaterial?(n(i,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,a)):a.isMeshDepthMaterial?n(i,a):a.isMeshDistanceMaterial?(n(i,a),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,a)):a.isMeshNormalMaterial?n(i,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,a)):a.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,a):a.isShadowMaterial?(i.color.value.copy(a.color),i.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Xm(r,e,t,n){let i={},a={},s=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let _=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=m[f];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return m[f]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let g=f.uniforms,v=0,x=16;for(let T=0,w=g.length;T<w;T++){let N=Array.isArray(g[T])?g[T]:[g[T]];for(let E=0,D=N.length;E<D;E++){let H=N[E],W=Array.isArray(H.value)?H.value:[H.value];for(let z=0,K=W.length;z<K;z++){let k=l(W[z]),Z=v%x,Q=Z%k.boundary,ee=Z+Q;v+=Q,ee!==0&&x-ee<k.storage&&(v+=x-ee),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=k.storage}}}let y=v%x;y>0&&(v+=x-y),f.__size=v,f.__cache={}})(u),p=(function(f){let g=(function(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=r.createBuffer(),x=f.__size,y=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,v),v})(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let _=e.render.frame;a[u.id]!==_&&((function(f){let g=i[f.id],v=f.uniforms,x=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,T=v.length;y<T;y++){let w=Array.isArray(v[y])?v[y]:[v[y]];for(let N=0,E=w.length;N<E;N++){let D=w[N];if(c(D,y,N,x)===!0){let H=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],z=0;for(let K=0;K<W.length;K++){let k=W[K],Z=l(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,H+z,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),a[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);s=[],i={},a={}}}}var ko=class{constructor(e={}){let{canvas:t=qu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),_=new Int32Array(4),f=null,g=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=$t;let w=0,N=0,E=null,D=-1,H=null,W=new gt,z=new gt,K=null,k=new st(0),Z=0,Q=t.width,ee=t.height,te=1,ge=null,xe=null,Me=new gt(0,0,Q,ee),Ae=new gt(0,0,Q,ee),re=!1,ue=new ji,le=!1,we=!1,Ie=new qe,M=new L,S=new gt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function b(){return E===null?te:1}let A,O,P,q,F,G,ie,pe,ae,_e,ve,Ce,De,$e,de,U,V,Y,ne,X,ce,me,Ue,je,R=n;function Te(C,j){return t.getContext(C,j)}try{let C={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",at,!1),R===null){let j="webgl2";if(R=Te(j,C),R===null)throw Te(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function Ne(){A=new Af(R),A.init(),me=new Vm(R,A),O=new Mf(R,A,e,me),P=new km(R,A),O.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),q=new If(R),F=new Im,G=new Gm(R,A,P,F,O,me,q),ie=new Tf(y),pe=new Ef(y),ae=new vf(R),Ue=new yf(R,ae),_e=new Cf(R,ae,q,Ue),ve=new Pf(R,_e,ae,q),ne=new Lf(R,O,G),U=new Sf(F),Ce=new Rm(y,ie,pe,A,O,Ue,U),De=new Wm(y,F),$e=new Pm,de=new Om(A),Y=new xf(y,ie,pe,P,ve,p,c),V=new Bm(y,ve,O),je=new Xm(R,q,O,P),X=new bf(R,A,q),ce=new Rf(R,A,q),q.programs=Ce.programs,y.capabilities=O,y.extensions=A,y.properties=F,y.renderLists=$e,y.shadowMap=V,y.state=P,y.info=q}Ne();let tt=new $c(y,R);function Re(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=q.autoReset,j=V.enabled,$=V.autoUpdate,se=V.needsUpdate,J=V.type;Ne(),q.autoReset=C,V.enabled=j,V.autoUpdate=$,V.needsUpdate=se,V.type=J}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){let j=C.target;j.removeEventListener("dispose",Lt),(function($){(function(se){let J=F.get(se).programs;J!==void 0&&(J.forEach(function(he){Ce.releaseProgram(he)}),se.isShaderMaterial&&Ce.releaseShaderCache(se))})($),F.remove($)})(j)}function an(C,j,$){C.transparent===!0&&C.side===Gn&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,He(C,j,$),C.side=Br,C.needsUpdate=!0,He(C,j,$),C.side=Gn):He(C,j,$)}this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=A.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=A.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C!==void 0&&(te=C,this.setSize(Q,ee,!1))},this.getSize=function(C){return C.set(Q,ee)},this.setSize=function(C,j,$=!0){tt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=C,ee=j,t.width=Math.floor(C*te),t.height=Math.floor(j*te),$===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j))},this.getDrawingBufferSize=function(C){return C.set(Q*te,ee*te).floor()},this.setDrawingBufferSize=function(C,j,$){Q=C,ee=j,te=$,t.width=Math.floor(C*$),t.height=Math.floor(j*$),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Me)},this.setViewport=function(C,j,$,se){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,j,$,se),P.viewport(W.copy(Me).multiplyScalar(te).round())},this.getScissor=function(C){return C.copy(Ae)},this.setScissor=function(C,j,$,se){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,j,$,se),P.scissor(z.copy(Ae).multiplyScalar(te).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){P.setScissorTest(re=C)},this.setOpaqueSort=function(C){ge=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,$=!0){let se=0;if(C){let J=!1;if(E!==null){let he=E.texture.format;J=he===rc||he===ic||he===Lo}if(J){let he=E.texture.type,Se=he===dn||he===Ji||he===Gr||he===Vr||he===Ro||he===Io,Ee=Y.getClearColor(),Pe=Y.getClearAlpha(),ke=Ee.r,Ve=Ee.g,Ge=Ee.b;Se?(m[0]=ke,m[1]=Ve,m[2]=Ge,m[3]=Pe,R.clearBufferuiv(R.COLOR,0,m)):(_[0]=ke,_[1]=Ve,_[2]=Ge,_[3]=Pe,R.clearBufferiv(R.COLOR,0,_))}else se|=R.COLOR_BUFFER_BIT}j&&(se|=R.DEPTH_BUFFER_BIT),$&&(se|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Y.dispose(),$e.dispose(),de.dispose(),F.dispose(),ie.dispose(),pe.dispose(),ve.dispose(),Ue.dispose(),je.dispose(),Ce.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Ln),tt.removeEventListener("sessionend",cr),sn.stop()},this.renderBufferDirect=function(C,j,$,se,J,he){j===null&&(j=B);let Se=J.isMesh&&J.matrixWorld.determinant()<0,Ee=(function(nt,_t,Dt,Je,We){_t.isScene!==!0&&(_t=B),G.resetTextureUnits();let gn=_t.fog,ol=Je.isMeshStandardMaterial?_t.environment:null,ns=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vi,fi=(Je.isMeshStandardMaterial?pe:ie).get(Je.envMap||ol),Pn=Je.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,ur=!!Dt.attributes.tangent&&(!!Je.normalMap||Je.anisotropy>0),Zn=!!Dt.morphAttributes.position,ll=!!Dt.morphAttributes.normal,dr=!!Dt.morphAttributes.color,wh=ai;Je.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(wh=y.toneMapping));let Eh=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,Lp=Eh!==void 0?Eh.length:0,it=F.get(Je),Pp=g.state.lights;if(le===!0&&(we===!0||nt!==H)){let on=nt===H&&Je.id===D;U.setState(Je,nt,on)}let vn=!1;Je.version===it.__version?it.needsLights&&it.lightsStateVersion!==Pp.state.version||it.outputColorSpace!==ns||We.isBatchedMesh&&it.batching===!1?vn=!0:We.isBatchedMesh||it.batching!==!0?We.isBatchedMesh&&it.batchingColor===!0&&We.colorTexture===null||We.isBatchedMesh&&it.batchingColor===!1&&We.colorTexture!==null||We.isInstancedMesh&&it.instancing===!1?vn=!0:We.isInstancedMesh||it.instancing!==!0?We.isSkinnedMesh&&it.skinning===!1?vn=!0:We.isSkinnedMesh||it.skinning!==!0?We.isInstancedMesh&&it.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&it.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&it.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&it.instancingMorph===!1&&We.morphTexture!==null||it.envMap!==fi||Je.fog===!0&&it.fog!==gn?vn=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===U.numPlanes&&it.numIntersection===U.numIntersection?(it.vertexAlphas!==Pn||it.vertexTangents!==ur||it.morphTargets!==Zn||it.morphNormals!==ll||it.morphColors!==dr||it.toneMapping!==wh||it.morphTargetsCount!==Lp)&&(vn=!0):vn=!0:vn=!0:vn=!0:vn=!0:(vn=!0,it.__version=Je.version);let Ni=it.currentProgram;vn===!0&&(Ni=He(Je,_t,We));let Ah=!1,ta=!1,cl=!1,wt=Ni.getUniforms(),mi=it.uniforms;if(P.useProgram(Ni.program)&&(Ah=!0,ta=!0,cl=!0),Je.id!==D&&(D=Je.id,ta=!0),Ah||H!==nt){P.buffers.depth.getReversed()&&nt.reversedDepth!==!0&&(nt._reversedDepth=!0,nt.updateProjectionMatrix()),wt.setValue(R,"projectionMatrix",nt.projectionMatrix),wt.setValue(R,"viewMatrix",nt.matrixWorldInverse);let on=wt.map.cameraPosition;on!==void 0&&on.setValue(R,M.setFromMatrixPosition(nt.matrixWorld)),O.logarithmicDepthBuffer&&wt.setValue(R,"logDepthBufFC",2/(Math.log(nt.far+1)/Math.LN2)),(Je.isMeshPhongMaterial||Je.isMeshToonMaterial||Je.isMeshLambertMaterial||Je.isMeshBasicMaterial||Je.isMeshStandardMaterial||Je.isShaderMaterial)&&wt.setValue(R,"isOrthographic",nt.isOrthographicCamera===!0),H!==nt&&(H=nt,ta=!0,cl=!0)}if(We.isSkinnedMesh){wt.setOptional(R,We,"bindMatrix"),wt.setOptional(R,We,"bindMatrixInverse");let on=We.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),wt.setValue(R,"boneTexture",on.boneTexture,G))}We.isBatchedMesh&&(wt.setOptional(R,We,"batchingTexture"),wt.setValue(R,"batchingTexture",We._matricesTexture,G),wt.setOptional(R,We,"batchingIdTexture"),wt.setValue(R,"batchingIdTexture",We._indirectTexture,G),wt.setOptional(R,We,"batchingColorTexture"),We._colorsTexture!==null&&wt.setValue(R,"batchingColorTexture",We._colorsTexture,G));let hl=Dt.morphAttributes;hl.position===void 0&&hl.normal===void 0&&hl.color===void 0||ne.update(We,Dt,Ni),(ta||it.receiveShadow!==We.receiveShadow)&&(it.receiveShadow=We.receiveShadow,wt.setValue(R,"receiveShadow",We.receiveShadow)),Je.isMeshGouraudMaterial&&Je.envMap!==null&&(mi.envMap.value=fi,mi.flipEnvMap.value=fi.isCubeTexture&&fi.isRenderTargetTexture===!1?-1:1),Je.isMeshStandardMaterial&&Je.envMap===null&&_t.environment!==null&&(mi.envMapIntensity.value=_t.environmentIntensity),ta&&(wt.setValue(R,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&(_n=cl,(Dn=mi).ambientLightColor.needsUpdate=_n,Dn.lightProbe.needsUpdate=_n,Dn.directionalLights.needsUpdate=_n,Dn.directionalLightShadows.needsUpdate=_n,Dn.pointLights.needsUpdate=_n,Dn.pointLightShadows.needsUpdate=_n,Dn.spotLights.needsUpdate=_n,Dn.spotLightShadows.needsUpdate=_n,Dn.rectAreaLights.needsUpdate=_n,Dn.hemisphereLights.needsUpdate=_n),gn&&Je.fog===!0&&De.refreshFogUniforms(mi,gn),De.refreshMaterialUniforms(mi,Je,te,ee,g.state.transmissionRenderTarget[nt.id]),Wr.upload(R,Ui(it),mi,G));var Dn,_n;if(Je.isShaderMaterial&&Je.uniformsNeedUpdate===!0&&(Wr.upload(R,Ui(it),mi,G),Je.uniformsNeedUpdate=!1),Je.isSpriteMaterial&&wt.setValue(R,"center",We.center),wt.setValue(R,"modelViewMatrix",We.modelViewMatrix),wt.setValue(R,"normalMatrix",We.normalMatrix),wt.setValue(R,"modelMatrix",We.matrixWorld),Je.isShaderMaterial||Je.isRawShaderMaterial){let on=Je.uniformsGroups;for(let ul=0,Dp=on.length;ul<Dp;ul++){let Ch=on[ul];je.update(Ch,Ni),je.bind(Ch,Ni)}}return Ni})(C,j,$,se,J);P.setMaterial(se,Se);let Pe=$.index,ke=1;if(se.wireframe===!0){if(Pe=_e.getWireframeAttribute($),Pe===void 0)return;ke=2}let Ve=$.drawRange,Ge=$.attributes.position,Ze=Ve.start*ke,ft=(Ve.start+Ve.count)*ke;he!==null&&(Ze=Math.max(Ze,he.start*ke),ft=Math.min(ft,(he.start+he.count)*ke)),Pe!==null?(Ze=Math.max(Ze,0),ft=Math.min(ft,Pe.count)):Ge!=null&&(Ze=Math.max(Ze,0),ft=Math.min(ft,Ge.count));let Mt=ft-Ze;if(Mt<0||Mt===1/0)return;let Tt;Ue.setup(J,se,Ee,$,Pe);let mt=X;if(Pe!==null&&(Tt=ae.get(Pe),mt=ce,mt.setIndex(Tt)),J.isMesh)se.wireframe===!0?(P.setLineWidth(se.wireframeLinewidth*b()),mt.setMode(R.LINES)):mt.setMode(R.TRIANGLES);else if(J.isLine){let nt=se.linewidth;nt===void 0&&(nt=1),P.setLineWidth(nt*b()),J.isLineSegments?mt.setMode(R.LINES):J.isLineLoop?mt.setMode(R.LINE_LOOP):mt.setMode(R.LINE_STRIP)}else J.isPoints?mt.setMode(R.POINTS):J.isSprite&&mt.setMode(R.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))mt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let nt=J._multiDrawStarts,_t=J._multiDrawCounts,Dt=J._multiDrawCount,Je=Pe?ae.get(Pe).bytesPerElement:1,We=F.get(se).currentProgram.getUniforms();for(let gn=0;gn<Dt;gn++)We.setValue(R,"_gl_DrawID",gn),mt.render(nt[gn]/Je,_t[gn])}else if(J.isInstancedMesh)mt.renderInstances(Ze,Mt,J.count);else if($.isInstancedBufferGeometry){let nt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,_t=Math.min($.instanceCount,nt);mt.renderInstances(Ze,Mt,_t)}else mt.render(Ze,Mt)},this.compile=function(C,j,$=null){$===null&&($=C),g=de.get($),g.init(j),x.push(g),$.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),C!==$&&C.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();let se=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let he=J.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let Ee=he[Se];an(Ee,$,J),se.add(Ee)}else an(he,$,J),se.add(he)}),g=x.pop(),se},this.compileAsync=function(C,j,$=null){let se=this.compile(C,j,$);return new Promise(J=>{function he(){se.forEach(function(Se){F.get(Se).currentProgram.isReady()&&se.delete(Se)}),se.size!==0?setTimeout(he,10):J(C)}A.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pi=null;function Ln(){sn.stop()}function cr(){sn.start()}let sn=new Td;function Qr(C,j,$,se){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ue.intersectsSprite(C)){se&&S.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ie);let he=ve.update(C),Se=C.material;Se.visible&&f.push(C,he,Se,$,S.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ue.intersectsObject(C))){let he=ve.update(C),Se=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),S.copy(C.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),S.copy(he.boundingSphere.center)),S.applyMatrix4(C.matrixWorld).applyMatrix4(Ie)),Array.isArray(Se)){let Ee=he.groups;for(let Pe=0,ke=Ee.length;Pe<ke;Pe++){let Ve=Ee[Pe],Ge=Se[Ve.materialIndex];Ge&&Ge.visible&&f.push(C,he,Ge,$,S.z,Ve)}}else Se.visible&&f.push(C,he,Se,$,S.z,null)}}let J=C.children;for(let he=0,Se=J.length;he<Se;he++)Qr(J[he],j,$,se)}function hr(C,j,$,se){let J=C.opaque,he=C.transmissive,Se=C.transparent;g.setupLightsView($),le===!0&&U.setGlobalState(y.clippingPlanes,$),se&&P.viewport(W.copy(se)),J.length>0&&Le(J,j,$),he.length>0&&Le(he,j,$),Se.length>0&&Le(Se,j,$),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Qa(C,j,$,se){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[se.id]===void 0&&(g.state.transmissionRenderTarget[se.id]=new hn(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Ei:dn,minFilter:si,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let J=g.state.transmissionRenderTarget[se.id],he=se.viewport||W;J.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);let Se=y.getRenderTarget(),Ee=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(J),y.getClearColor(k),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),I&&Y.render($);let ke=y.toneMapping;y.toneMapping=ai;let Ve=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),g.setupLightsView(se),le===!0&&U.setGlobalState(y.clippingPlanes,se),Le(C,$,se),G.updateMultisampleRenderTarget(J),G.updateRenderTargetMipmap(J),A.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ze=0,ft=j.length;Ze<ft;Ze++){let Mt=j[Ze],Tt=Mt.object,mt=Mt.geometry,nt=Mt.material,_t=Mt.group;if(nt.side===Gn&&Tt.layers.test(se.layers)){let Dt=nt.side;nt.side=tn,nt.needsUpdate=!0,ze(Tt,$,se,mt,nt,_t),nt.side=Dt,nt.needsUpdate=!0,Ge=!0}}Ge===!0&&(G.updateMultisampleRenderTarget(J),G.updateRenderTargetMipmap(J))}y.setRenderTarget(Se,Ee,Pe),y.setClearColor(k,Z),Ve!==void 0&&(se.viewport=Ve),y.toneMapping=ke}function Le(C,j,$){let se=j.isScene===!0?j.overrideMaterial:null;for(let J=0,he=C.length;J<he;J++){let Se=C[J],Ee=Se.object,Pe=Se.geometry,ke=Se.group,Ve=Se.material;Ve.allowOverride===!0&&se!==null&&(Ve=se),Ee.layers.test($.layers)&&ze(Ee,j,$,Pe,Ve,ke)}}function ze(C,j,$,se,J,he){C.onBeforeRender(y,j,$,se,J,he),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(y,j,$,se,C,he),J.transparent===!0&&J.side===Gn&&J.forceSinglePass===!1?(J.side=tn,J.needsUpdate=!0,y.renderBufferDirect($,j,se,J,C,he),J.side=Br,J.needsUpdate=!0,y.renderBufferDirect($,j,se,J,C,he),J.side=Gn):y.renderBufferDirect($,j,se,J,C,he),C.onAfterRender(y,j,$,se,J,he)}function He(C,j,$){j.isScene!==!0&&(j=B);let se=F.get(C),J=g.state.lights,he=g.state.shadowsArray,Se=J.state.version,Ee=Ce.getParameters(C,J.state,he,j,$),Pe=Ce.getProgramCacheKey(Ee),ke=se.programs;se.environment=C.isMeshStandardMaterial?j.environment:null,se.fog=j.fog,se.envMap=(C.isMeshStandardMaterial?pe:ie).get(C.envMap||se.environment),se.envMapRotation=se.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,ke===void 0&&(C.addEventListener("dispose",Lt),ke=new Map,se.programs=ke);let Ve=ke.get(Pe);if(Ve!==void 0){if(se.currentProgram===Ve&&se.lightsStateVersion===Se)return ea(C,Ee),Ve}else Ee.uniforms=Ce.getUniforms(C),C.onBeforeCompile(Ee,y),Ve=Ce.acquireProgram(Ee,Pe),ke.set(Pe,Ve),se.uniforms=Ee.uniforms;let Ge=se.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ge.clippingPlanes=U.uniform),ea(C,Ee),se.needsLights=(function(Ze){return Ze.isMeshLambertMaterial||Ze.isMeshToonMaterial||Ze.isMeshPhongMaterial||Ze.isMeshStandardMaterial||Ze.isShadowMaterial||Ze.isShaderMaterial&&Ze.lights===!0})(C),se.lightsStateVersion=Se,se.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.directionalShadowMap.value=J.state.directionalShadowMap,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotShadowMap.value=J.state.spotShadowMap,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMap.value=J.state.pointShadowMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),se.currentProgram=Ve,se.uniformsList=null,Ve}function Ui(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=Wr.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function ea(C,j){let $=F.get(C);$.outputColorSpace=j.outputColorSpace,$.batching=j.batching,$.batchingColor=j.batchingColor,$.instancing=j.instancing,$.instancingColor=j.instancingColor,$.instancingMorph=j.instancingMorph,$.skinning=j.skinning,$.morphTargets=j.morphTargets,$.morphNormals=j.morphNormals,$.morphColors=j.morphColors,$.morphTargetsCount=j.morphTargetsCount,$.numClippingPlanes=j.numClippingPlanes,$.numIntersection=j.numClipIntersection,$.vertexAlphas=j.vertexAlphas,$.vertexTangents=j.vertexTangents,$.toneMapping=j.toneMapping}sn.setAnimationLoop(function(C){pi&&pi(C)}),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(C){pi=C,tt.setAnimationLoop(C),C===null?sn.stop():sn.start()},tt.addEventListener("sessionstart",Ln),tt.addEventListener("sessionend",cr),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(j),j=tt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,j,E),g=de.get(C,x.length),g.init(j),x.push(g),Ie.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ue.setFromProjectionMatrix(Ie,ii,j.reversedDepth),we=this.localClippingEnabled,le=U.init(this.clippingPlanes,we),f=$e.get(C,v.length),f.init(),v.push(f),tt.enabled===!0&&tt.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Qr(he,j,-1/0,y.sortObjects)}Qr(C,j,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(ge,xe),I=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,I&&Y.addToRenderList(f,C),this.info.render.frame++,le===!0&&U.beginShadows();let $=g.state.shadowsArray;V.render($,C,j),le===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=f.opaque,J=f.transmissive;if(g.setupLights(),j.isArrayCamera){let he=j.cameras;if(J.length>0)for(let Se=0,Ee=he.length;Se<Ee;Se++)Qa(se,J,C,he[Se]);I&&Y.render(C);for(let Se=0,Ee=he.length;Se<Ee;Se++){let Pe=he[Se];hr(f,C,Pe,Pe.viewport)}}else J.length>0&&Qa(se,J,C,j),I&&Y.render(C),hr(f,C,j);E!==null&&N===0&&(G.updateMultisampleRenderTarget(E),G.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(y,C,j),Ue.resetDefaultState(),D=-1,H=null,x.pop(),x.length>0?(g=x[x.length-1],le===!0&&U.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,v.pop(),f=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,j,$){let se=F.get(C);se.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),F.get(C.texture).__webglTexture=j,F.get(C.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:$,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){let $=F.get(C);$.__webglFramebuffer=j,$.__useDefaultFramebuffer=j===void 0};let es=R.createFramebuffer();this.setRenderTarget=function(C,j=0,$=0){E=C,w=j,N=$;let se=!0,J=null,he=!1,Se=!1;if(C){let Ee=F.get(C);if(Ee.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(R.FRAMEBUFFER,null),se=!1;else if(Ee.__webglFramebuffer===void 0)G.setupRenderTarget(C);else if(Ee.__hasExternalTextures)G.rebindTextures(C,F.get(C.texture).__webglTexture,F.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ve=C.depthTexture;if(Ee.__boundDepthTexture!==Ve){if(Ve!==null&&F.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(C)}}let Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=!0);let ke=F.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(J=Array.isArray(ke[j])?ke[j][$]:ke[j],he=!0):J=C.samples>0&&G.useMultisampledRTT(C)===!1?F.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[$]:ke,W.copy(C.viewport),z.copy(C.scissor),K=C.scissorTest}else W.copy(Me).multiplyScalar(te).floor(),z.copy(Ae).multiplyScalar(te).floor(),K=re;if($!==0&&(J=es),P.bindFramebuffer(R.FRAMEBUFFER,J)&&se&&P.drawBuffers(C,J),P.viewport(W),P.scissor(z),P.setScissorTest(K),he){let Ee=F.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee.__webglTexture,$)}else if(Se){let Ee=j;for(let Pe=0;Pe<C.textures.length;Pe++){let ke=F.get(C.textures[Pe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Pe,ke.__webglTexture,$,Ee)}}else if(C!==null&&$!==0){let Ee=F.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ee.__webglTexture,$)}D=-1},this.readRenderTargetPixels=function(C,j,$,se,J,he,Se,Ee=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){P.bindFramebuffer(R.FRAMEBUFFER,Pe);try{let ke=C.textures[Ee],Ve=ke.format,Ge=ke.type;if(!O.textureFormatReadable(Ve))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=C.width-se&&$>=0&&$<=C.height-J&&(C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(j,$,se,J,me.convert(Ve),me.convert(Ge),he))}finally{let ke=E!==null?F.get(E).__webglFramebuffer:null;P.bindFramebuffer(R.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,j,$,se,J,he,Se,Ee=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){if(j>=0&&j<=C.width-se&&$>=0&&$<=C.height-J){P.bindFramebuffer(R.FRAMEBUFFER,Pe);let ke=C.textures[Ee],Ve=ke.format,Ge=ke.type;if(!O.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ze),R.bufferData(R.PIXEL_PACK_BUFFER,he.byteLength,R.STREAM_READ),C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(j,$,se,J,me.convert(Ve),me.convert(Ge),0);let ft=E!==null?F.get(E).__webglFramebuffer:null;P.bindFramebuffer(R.FRAMEBUFFER,ft);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Yu(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ze),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,he),R.deleteBuffer(Ze),R.deleteSync(Mt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,j=null,$=0){let se=Math.pow(2,-$),J=Math.floor(C.image.width*se),he=Math.floor(C.image.height*se),Se=j!==null?j.x:0,Ee=j!==null?j.y:0;G.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,Se,Ee,J,he),P.unbindTexture()};let ts=R.createFramebuffer(),sl=R.createFramebuffer();this.copyTextureToTexture=function(C,j,$=null,se=null,J=0,he=null){let Se,Ee,Pe,ke,Ve,Ge,Ze,ft,Mt;he===null&&(J!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=J,J=0):he=0);let Tt=C.isCompressedTexture?C.mipmaps[he]:C.image;if($!==null)Se=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Ve=$.min.y,Ge=$.isBox3?$.min.z:0;else{let Pn=Math.pow(2,-J);Se=Math.floor(Tt.width*Pn),Ee=Math.floor(Tt.height*Pn),Pe=C.isDataArrayTexture?Tt.depth:C.isData3DTexture?Math.floor(Tt.depth*Pn):1,ke=0,Ve=0,Ge=0}se!==null?(Ze=se.x,ft=se.y,Mt=se.z):(Ze=0,ft=0,Mt=0);let mt=me.convert(j.format),nt=me.convert(j.type),_t;j.isData3DTexture?(G.setTexture3D(j,0),_t=R.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(G.setTexture2DArray(j,0),_t=R.TEXTURE_2D_ARRAY):(G.setTexture2D(j,0),_t=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,j.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,j.unpackAlignment);let Dt=R.getParameter(R.UNPACK_ROW_LENGTH),Je=R.getParameter(R.UNPACK_IMAGE_HEIGHT),We=R.getParameter(R.UNPACK_SKIP_PIXELS),gn=R.getParameter(R.UNPACK_SKIP_ROWS),ol=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Tt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Tt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ve),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ge);let ns=C.isDataArrayTexture||C.isData3DTexture,fi=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){let Pn=F.get(C),ur=F.get(j),Zn=F.get(Pn.__renderTarget),ll=F.get(ur.__renderTarget);P.bindFramebuffer(R.READ_FRAMEBUFFER,Zn.__webglFramebuffer),P.bindFramebuffer(R.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let dr=0;dr<Pe;dr++)ns&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,F.get(C).__webglTexture,J,Ge+dr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,F.get(j).__webglTexture,he,Mt+dr)),R.blitFramebuffer(ke,Ve,Se,Ee,Ze,ft,Se,Ee,R.DEPTH_BUFFER_BIT,R.NEAREST);P.bindFramebuffer(R.READ_FRAMEBUFFER,null),P.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||F.has(C)){let Pn=F.get(C),ur=F.get(j);P.bindFramebuffer(R.READ_FRAMEBUFFER,ts),P.bindFramebuffer(R.DRAW_FRAMEBUFFER,sl);for(let Zn=0;Zn<Pe;Zn++)ns?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pn.__webglTexture,J,Ge+Zn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pn.__webglTexture,J),fi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ur.__webglTexture,he,Mt+Zn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ur.__webglTexture,he),J!==0?R.blitFramebuffer(ke,Ve,Se,Ee,Ze,ft,Se,Ee,R.COLOR_BUFFER_BIT,R.NEAREST):fi?R.copyTexSubImage3D(_t,he,Ze,ft,Mt+Zn,ke,Ve,Se,Ee):R.copyTexSubImage2D(_t,he,Ze,ft,ke,Ve,Se,Ee);P.bindFramebuffer(R.READ_FRAMEBUFFER,null),P.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else fi?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(_t,he,Ze,ft,Mt,Se,Ee,Pe,mt,nt,Tt.data):j.isCompressedArrayTexture?R.compressedTexSubImage3D(_t,he,Ze,ft,Mt,Se,Ee,Pe,mt,Tt.data):R.texSubImage3D(_t,he,Ze,ft,Mt,Se,Ee,Pe,mt,nt,Tt):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,he,Ze,ft,Se,Ee,mt,nt,Tt.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,he,Ze,ft,Tt.width,Tt.height,mt,Tt.data):R.texSubImage2D(R.TEXTURE_2D,he,Ze,ft,Se,Ee,mt,nt,Tt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Dt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Je),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,gn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ol),he===0&&j.generateMipmaps&&R.generateMipmap(_t),P.unbindTexture()},this.initRenderTarget=function(C){F.get(C).__webglFramebuffer===void 0&&G.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?G.setTextureCube(C,0):C.isData3DTexture?G.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?G.setTexture2DArray(C,0):G.setTexture2D(C,0),P.unbindTexture()},this.resetState=function(){w=0,N=0,E=null,P.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var qm=new URL("./",import.meta.url);async function Rd(r){let e=await fetch(new URL(r,qm));if(!e.ok)throw Error(r+" \xB7 "+e.status);return e}async function Id(r){let t=(await Rd(r)).body.pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}async function eh(r,e,t){let n=await Rd(r+".webp"),i=await createImageBitmap(await n.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),a=document.createElement("canvas");a.width=e,a.height=i.height;let s=a.getContext("2d",{alpha:!1,willReadFrequently:!0});s.drawImage(i,0,0),i.close();let o=s.getImageData(0,0,e,a.height).data,c=e*t*4;if(r==="filigrana")for(let h=0;h<c;h+=4)o[h+3]=o[h];if(r==="circuitos")for(let h=0;h<c;h+=4)o[h+3]=o[c+h];let l=new Uint8Array(o.buffer,0,c).slice();return a.width=a.height=1,l}var Vo=new Map;function th(r){return Vo.has(r)||Vo.set(r,Ym(r).catch(e=>{throw Vo.delete(r),e})),Vo.get(r)}async function Ym(r){let e=await Id("luz"+r+".bin"),t=new DataView(e.buffer),n=0,i=[];for(let a=0;a<3;a++){let s=t.getUint32(n,!0),o=e[n+4],c=s/o,l=new Uint8Array(s);n+=5;for(let h=0;h<o;h++){let u=e[n++],d=(u>>2)-1,p=u&3,m=0,_=0;for(let f=h;f<s;f+=o){let g=e[n++];p===2&&(g=_=g+_&255),p&&(g=m=g+m&255),l[f]=g+(d<0?0:l[f+d-h])}}i.push(l)}if(n!==e.length)throw Error("Datos de luces incompletos");return i}var[Ld,Pd,Dd,Ud,Zm]=await Promise.all([eh("piedra",1024,1024),eh("filigrana",768,1536),eh("circuitos",2048,2048),th(0),Id("partituras.bin")]),Xn=JSON.parse(new TextDecoder().decode(Zm));var Nd=Xn.solistas;var Fd=Xn.ocho;var Od=Xn.shadd;var kd=[...Nd,Fd,Od],Be=(r,e)=>(r%e+e)%e,qt=r=>Math.min(1,Math.max(0,r)),Bd=2*Math.PI;function ja(r,e){let t=0,n=r.length;for(;t<n;){let i=t+n>>1;r[i][0]<=e?t=i+1:n=i}return t-1}var Jm={p:50,d:52,c:54,t:55,r:58,V:50,H:51,a:51,L:59,S:52,P:53,B:54,A:50,X:55,C:56,G:57,D:53,K:50,O:54,N:57,R:54,W:52,Z:58,Q:56,J:50,T:52,U:55,Y:58,I:50,M:57,E:50,F:53},Km=[[[0,"VHLaVSBG"],[32,"KXBVASHL"],[64,"VPXSCHAG"],[96,"DXCAHGLB"],[128,"SHaXVCDG"],[160,"BXGLSPCA"],[192,"VBOHVLAS"],[224,"SVCPLHaG"],[256,"KVPHXaBG"],[288,"BVSCDHXA"],[320,"GCXHVaLB"],[352,"KDSXGHPV"],[384,"PSLCXHaG"],[416,"KCBGXADH"],[448,"VOBHVALS"],[480,"VSPBXLHG"],[512,"KVHaXBCP"],[544,"SVGHCLAa"],[576,"DPBXSAGH"],[608,"KLXVCaHB"],[640,"GCBASXHL"],[672,"BLCDaAXG"],[704,"VOVBSHLA"],[736,"VBOLHAOV"]],[[0,"NROH"],[16,"AHNVWRBG"],[48,"WPLCHaRO"],[80,"JNSXBWAG"],[112,"KQWJXHRT"],[144,"APLDGCSZ"],[176,"KLSQHZXB"],[208,"XHaP"],[224,"CLGB"],[240,"VAHWSaRB"],[272,"PNGOQWLR"],[304,"VWJHAXCG"],[336,"KRJQaWDT"],[368,"BQLGXHAW"],[400,"NOGRXWZH"],[432,"KLQTCXBH"],[464,"GRSWDaJP"],[496,"KJXQHAPW"],[528,"RCBWDGaH"],[560,"VONHLRBA"],[592,"QRNOGBHW"]],[[0,"UOYN"],[32,"YFUIXMEG"],[64,"KIMYEFDU"],[96,"FMIEYUaG"],[128,"IYDFMEUX"],[160,"MYIFEUDG"],[192,"KDYIFMEU"],[224,"UFIMEYDG"],[256,"OUYVWRNG"],[288,"UYFEaHBP"],[320,"KMIEYFDU"],[352,"FYUIDMEG"],[384,"IEYMFUDG"],[416,"DMIYUEFX"],[448,"IFMYDEUG"],[480,"MYFIDEUG"],[512,"UOYO"],[544,"YOVU"],[576,"UOYa"],[608,"UEYFMIAG"],[640,"KFIYMUED"],[672,"IYUFEMDG"],[704,"MYDIEFUX"],[736,"KFYIMEUD"],[768,"YIFMUEDG"],[800,"DMYFaEUK"],[832,"IYMFDEUG"],[864,"EMIYFUDG"],[896,"DIMYFEUG"],[928,"OUYV"],[960,"KO"]]],$m={2:[38,54],4:[61,79],5:[48,66],6:[61,78],7:[56,72],8:[56,78],10:[40,62],11:[52,77],12:[64,88],13:[52,76]};function nh(r,e){if(r===3){let[a,s]=$m[e[4]];return Math.round(15*qt((e[1]-a)/(s-a)))}let t=e[1],n=r===0?57:r===1?63:59,i=r===0?37:r===1?22:41;return Math.round(15*qt((t-n)/i))}var ih=r=>r*r*(3-2*r);function zd(r,e){if(r.measures||(r.measures=new Map),r.measures.has(e))return r.measures.get(e);let t=kd[r.id].notes,n=60/r.bpm,i=4*e*n,a=ja(t,i+4*n-.032)+1,s=t.slice(ja(t,i-.032)+1,a),o=s.at(-1),c=o?(o[0]-i)/n:-1,l=o&&c>=2.73&&(o[2]>=(r.id===0?72:r.id===1?67:82)||o[3]>.28),h=t[a],u=!l&&h&&Math.abs(h[0]-i-4*n)<.055&&(h[2]>=87||h[3]>n*.81),d=u?(h[0]-i)/n:c>=2.73?c:3.74,p=l||u,m=[0];for(let y=1;y<16;y++){let T=d*y/16,w=T,N=d/16*.44;for(let E of s){let D=(E[0]-i)/n;Math.abs(D-T)<N&&(N=Math.abs(D-T),w=D)}m.push(w)}let _=[];for(let y of s){let T=(y[0]-i)/n;if(T<.11||T>=d-.085)continue;let w=_.at(-1);if(w&&T-w.x<.135)if(w.n[2]<y[2])_.pop();else continue;_.push({x:T,n:y})}_.length>14&&(_.sort((y,T)=>T.n[2]-y.n[2]),_.length=14,_.sort((y,T)=>y.x-T.x));let f=[0],g=[{x:0,n:s[0]},..._,{x:d}],v=0;for(let y=0;y<g.length-1;y++){let{x:T,n:w}=g[y],N=g[y+1].x,E=Math.min(16-(g.length-y-2),Math.max(v+1,Math.round(16*N/d))),D=y?Math.abs(w[1]-g[y-1].n[1]):0,H=y?Math.min(E-v,1+ +(w[2]>=86)+ +(D>=5)):1;for(let W=1;W<E-v;W++)f.push(W<H?T:T+(N-T)*(W-H+1)/(E-v-H+1));y<g.length-2&&f.push(N),v=E}let x={finish:d,cadence:p,changes:m,strokes:_.length?f:m};return r.measures.set(e,x),x}var Ho=(r,e)=>Math.min(Math.abs(r-e),16-Math.abs(r-e)),Qm=r=>["Do","Do\u266F","Re","Mi\u266D","Mi","Fa","Fa\u266F","Sol","La\u266D","La","Si\u266D","Si"][r%12]+(Math.floor(r/12)-1);function Gd(r,e,t,n,i,a,s){let o=r.clockT,c=o*e.bpm/60,l=Math.floor(c/4),h=c-4*l,u=kd[e.id],d=u.notes,p=ja(d,o),m=d[Math.max(p,0)],_=Math.max(0,o-m[0]),f=m[3],g=p>=0&&_<f+.22,v=e.id===3,[x,y]=v?[a,s]:Km[e.id].findLast(de=>de[0]<=c),T=v?u.answers[ja(u.answers,o)]:null,w=v?ja(u.drums,o):-1,N=w<0?null:u.drums[w],E=N?Math.min(1,N[2]/88)*Math.exp(-(o-N[0])/(N[1]===36?.131:.072)):0,D=T&&o-T[0]<T[3]+.09,H=D?15-nh(3,T):-1,W=D?.45+.55*Math.exp(-(o-T[0])/.117):0,z=Math.floor(c*(c>=504&&c<536?6:3)),K=v&&c>=664,k=y[Math.floor((c-x)/4)%y.length],Z=zd(e,l),Q=k==="H"||k==="a"||k==="L",ee=(Q?Z.changes:Z.strokes).findLastIndex(de=>h>=de),te=Math.min(Math.floor(o*150)*2,e.solo.length-2),ge=e.solo[te]/255,xe=e.solo[te+1]/255,[Me,Ae,re,ue,le,we]=t,Ie=qt(g?(ge+xe)*.41+.38*m[2]/112:.65*re+.32*we),M=g?qt(m[2]/103)*Math.exp(-_/(e.id===1?.146:.087)):le*.69,S=v?c>=376&&c<536?3:2:e.id===1?3:e.id===0?2:4,B=Math.floor(c*S),I=K?Math.round(7.5+6.5*Math.sin((c-664)*.37)):g?nh(e.id,m):Math.round(15*(t[10]+t[15])*.5),b=nh(e.id,d[Math.max(0,p-1)]),A=I===b?l&1?1:-1:Math.sign(I-b),O=g?Math.floor(Math.max(0,_-.105)*e.bpm/60*S):0,P=g?p:B,q=Be(P+A*O,16),F=qt(.83*M+.26*Ie+.14*le+.21*E),G=0;for(let de=l-1;de<=l;de++){if(de<0)continue;let U=zd(e,de),V=o-(4*de+U.finish)*60/e.bpm;if(V>=0&&V<.32){let Y=U.cadence?1:de&1?.94:.74;G=Math.max(G,Y*(1-ih(qt((V-(e.id===1?.12:.082))/(i?.19:.084)))))}}let ie=c>=e.demo&&c-e.demo<.45?c-e.demo:k==="K"?c-x:1;ie<.45&&(G=Math.max(G,1-ih(qt((ie-.24)/.21)))),v&&((c<48||c>=264&&c<312||c>=440&&c<472||c>=616)&&(G*=l%4===3?.85:.22),K&&(G=1-ih(qt((c-664-.32)/1.45))));let pe=G*(i?.61:1),ae=qt((e.duration-o)/1.3),_e=1+Math.floor(ee/2),ve=i?.62:1,Ce=qt(_/Math.max(.09,f)),De=l&1?-1:1,$e=[1,15,7,9,3,13,5,11][l%8];for(let de=0;de<16;de++){let U=de+8&15,V=Be(de*3+q,16),Y=Be(A*de+I,16),ne=Be(-A*de+15-I,16),X=Be(q+de*De,16),ce=Be(de+P,2),me=Be(I+De*(de%4),16),Ue=Be(de+ee,8),je=Be(I+P+de,8),R=N?.[1]===36,Te=Be(w+(N?.[1]===37?1:0)+de,2),Ne=Be(de+l,2),tt=Be(z-de,3);for(let Re=0;Re<16;Re++){let rt=Re>=8?1:0,at=Re<8?7-Re:Re-8,Lt=Ho(Re,I),an=Ho(Re,b),pi=Lt===0?1:Lt===1?.52:an===0?.34:0,Ln=1+Math.min(.27,Math.max(-.27,(rt?xe-ge:ge-xe)*.84)),cr=k==="X"||k==="D"?Y:k==="C"?me:k==="S"&&ce?15-I:I,sn=Ho(Re,cr),Qr=15-Re,hr=De>0?Re:Qr,Qa=Be(Re-de*De,16);for(let Le=0;Le<8;Le++){let ze=0,He=0;switch(k){case"p":ze=Be(4*(Le>>1)+2*(at&1)+(rt^ce),16),He=+(Le>>1===(P+de&3))*(Re===I||Re===15-b?1:.64);break;case"d":ze=Be(2*(7-at)+(rt^de&1)+2*Le,16),He=E*(R?+(at>=4):+(rt===Te&&at<5))*1.6;break;case"c":ze=2*(7-at)+(Le+rt+Ne&1),He=(rt===Ne?pi:+(Re===H||Re===15-I))*(.64+.4*Ie);break;case"t":ze=Be(hr+3*Le-de,16),He=+((Le+Re)%3===tt&&(z+de+rt&1)===0);break;case"r":ze=Be(2*at+de+Le,16),He=+(Be(de+at+Le-Math.floor((c-664)*1.5),8)<2);break;case"V":ze=Be((Re-De*Le)*De,16),He=pi;break;case"H":ze=Le*2,He=+(Le===_e-1)*.86;break;case"a":ze=Be(Re*$e,16),He=+(ze===ee);break;case"A":ze=hr,He=+(ze===ee);break;case"P":ze=Be(Re+3*Le+2*de,16),He=+(ze===ee);break;case"B":ze=2*at+(rt^ce),He=+(at===_e-1);break;case"X":ze=Qa,He=+(Re===Y||Re===ne);break;case"D":ze=Be(hr+de+Le,16),He=+(Re===Y);break;case"L":ze=De>0?U:15-U,He=+(ee===ze)*.88;break;case"S":ze=Be(2*at+(l+rt+de&1),16),He=+(ce===rt&&at===je);break;case"C":ze=Be(2*Le+de*De,16),He=+(Re===me);break;case"G":ze=Be(5*Le+Re*3+de,16),He=+(ze===ee);break;case"K":ze=Be(Re+8*rt+Le,16),He=+(Le===je||at===je);break;case"O":ze=Be(2*Le+2*at+rt,16),He=+(Le===4||Re===me)*(.39+.61*Ie);break;case"N":ze=Be((Re^de)+3*Le,16),He=+(Le===4&&Be(Re+P,3)===0);break;case"R":ze=Be(2*Math.abs(at-4)+Le+de,16),He=+(Ue===at);break;case"W":ze=Be(at+8*(rt^de&1)+2*Le,16),He=+(rt===ce&&Re===X);break;case"Z":ze=Be((at^Le)*2+rt+2*de,16),He=+(Le===4&&Be(at+q,2)===0);break;case"Q":ze=Be(2*(7-Le)+de+3*rt,16),He=+(Le===je||Re===V);break;case"J":ze=Be(at*2+rt+4*de,16),He=+(at===je||at===Ue);break;case"T":ze=Be(8*(de+Le+rt&1)+at,16),He=+(rt===ce&&Le===je);break;case"U":ze=Be(Re+de+3*Le,16),He=+((Re&7)===(I&7));break;case"Y":ze=Be(2*(Re&7)+rt+de,16),He=+(Re===I||Re===Be(I+8,16));break;case"I":ze=Be(Le*2+(at&1)+2*de,16),He=Number(P+de>>Le&1)*.74;break;case"M":ze=(Re^de^Le)&15,He=+(((Re^de^P^Le)&7)===0);break;case"E":ze=Be(2*at+(Le&1)+de,16),He=+(at===Math.round(7*t[6+5*rt+Le%4]));break;case"F":ze=(Le^Re^de)*5&15,He=+(ze===ee);break}v&&!Q&&!K&&(D&&Re===H&&Le+Ne&1&&(He=Math.max(He,W)),E>.17&&Le===(R?0:6)&&rt===Te&&(He=Math.max(He,E)));let Ui=ze<=ee,ea=+(Le===4||Le===0||Le===6),es=sn===0?1:sn===1?.69:sn===2&&ea?.49:0,ts=Be(Le-q,8)<2&&Ho(Re,X)<2,sl=g&&ee<14&&ze<ee-1&&(k==="S"&&ce!==rt&&_<.13||k==="W"&&Be(Le+P+de,3)===0||k==="Y"&&rt^P&1&&_<.085||k==="V"&&f<.22&&Be(Le+P,2)===1&&Lt>2||k==="M"&&((Re^Le^P)&3)===1),C=k==="H"||k==="a"?Ui:es>0||He>.08||ts||Ui&&!sl,j=0;if(C){let $=.5+.5*Math.cos(Bd*(Ce+de*.0625-Le*.125)),se=ze===ee||ze===ee-1&&Ui,J=Ui?.22+.16*Ie+.08*$+.07*we+.055*Ae+.1*M:0,he=es*(.64+.16*Ie+.2*M+.1*ea),Se=(ts?.7:0)+He*(.48+.38*F+.14*ue);j=Math.min(.94,Math.max(J,se?.74+.16*F:0,he,Se)*Ln),sn<2&&(j=Math.max(j,.57))}if(K){let $=Be(de+at+Le-(c-664)*1.5,8);j=(.09+.57*(.5+.5*Math.cos(Bd*$/8))**4)*(.76+.24*qt((e.duration-o)/14))}n[de*128+Le*16+8*rt+at]=Math.round(255*ae*(pe+(1-pe)*j*ve))}}}return r.batuta=[c,Ie,F,pe],r.arte[0]=I/15,r.canto=[I,v&&E>.28?Be(w*3,16):q,ee,M],r.show=[(.38+.33*Ie+.17*we+.25*F+.12*G)*ve*ae,.37,x,k==="L"||k==="C"?2:1],r.grade[1]=i?.14:.195+.041*F+.026*G,r.grade[2]=ae*(.72+.28*qt(o/.37))*(K?.64+.36*qt((e.duration-o)/15):1),r.style[1]=e.id===1?.6:.36,{mode:Jm[k],code:k,full:pe,step:_e-1,bar:l,voice:K?c<672?"Gong":"Viento del desierto":g?u.labels[m[4]]:"Respuesta instrumental",pitch:g&&!K?Qm(m[1]):"",index:p,pos:ee}}var Vd=Xn.obras;var yt=2.466666666666667,jn=318.3513378684807,eg=60,Ri=0;function qd(r){yt=r.bpm/60,jn=r.duration,Ri=r.id}var tg=Math.PI,Wo=tg/180,Ai=Math.sin,Ci=Math.cos,Hd=r=>Math.min(1,Math.max(0,r)),sh=(r,e,t)=>r+(e-r)*t,rh=r=>Hd(r)**2*(3-2*Hd(r)),jo=(r,e)=>r.findLastIndex(t=>t[0]<=e);function pn(r,e){let t=Math.min(r.length/16-1.001,Math.max(0,e*150)),n=Math.floor(t),i=t-n;return Array.from({length:16},(a,s)=>sh(r[16*n+s],r[16*n+16+s],i)/255)}var Xo=[[0,"Las mil columnas",[3.2,1.58,5.24,0,13,64]],[32,"Toda la sala",[3.2,1.6,5.83,0,17,68]],[48,"Naves de C\xF3rdoba",[2.33,1.56,2.9,32,14,66]],[64,"El arranque del arco",[2.7,1.45,3.8,-19,20,65]],[80,"Escaleras en todas las naves",[3.2,1.76,6.17,0,15,75]],[96,"M\xE1rmol de Macael",[9.6,.91,-9.6,90,4,65]],[112,"Bombillas de oriente",[4.69,5.75,1.28,0,0,46]],[128,"Canon de plata",[3.2,1.61,18.16,0,10,57]],[160,"El espejo",[-8.26,1.32,-3.2,105,6,62]],[176,"Ronda de zafiro",[1.18,1.81,3.05,52,22,71]],[192,"Interludio de las estrellas",[3.2,1.88,3.2,0,58,77]],[208,"Jard\xEDn suspendido",[4.44,2.32,3.42,-20,29,58]],[224,"Llamada de las naves",[16,1.62,5.01,0,11,45]],[240,"Campanadas",[-1.28,1.45,3.38,-50,21,66]],[256,"Arabescos de \xE1mbar",[3.2,1.51,30.77,0,13,66]],[288,"Contrapunto lateral",[2.12,1.69,9.6,-71,14,60]],[304,"Cascada rub\xED",[-2.63,2.01,4.1,-13,22,68]],[320,"\xC1ngeles de luz",[3.2,2.71,4.8,0,25,46]],[336,"Lacer\xEDa",[2.4,1.64,1.89,45,46,74]],[352,"Diagonal de jade",[-1.22,1.69,-9.6,90,14,62]],[384,"Entre dos espejos",[-16,1.21,6.14,0,3,56]],[400,"P\xF3rticos encadenados",[2.43,1.74,2.74,-32,23,70]],[416,"Cruce de caminos",[9.6,1.59,16.9,0,14,68]],[448,"Noche de invierno",[3.2,1.73,3.2,45,28,66]],[464,"Galer\xEDa de estrellas",[3.2,4.82,5.25,0,-1,62]],[480,"Resplandor en la piedra",[1.88,1.74,4.4,-12,26,64]],[496,"Preludio al fuego",[-3.2,1.65,5.73,0,11,43]],[512,"La gran avenida",[3.2,1.42,31.12,0,13,73]],[544,"Contraluz de granada",[2.18,1.61,-3.2,62,18,65]],[560,"Danza de los astros",[3.2,2.8,3.94,0,31,67]],[576,"Ecos enfrentados",[22.4,1.6,-8.7,0,12,56]],[592,"A trav\xE9s del oro",[-8.7,2.19,3.72,-15,25,70]],[608,"Bosque de lapisl\xE1zuli",[4.11,1.75,3.2,-90,12,58]],[640,"El \xFAltimo canon",[3.2,1.62,18.55,0,15,54]],[672,"Bajo los arcos",[2.31,1.4,2.62,37,32,72]],[704,"Despedida",[3.2,1.69,4.26,0,20,63]],[736,"El \xFAltimo acorde",[3.2,1.58,5.24,0,13,64]]],Wd=[[[1,.45,.048],[.018,.44,1],[1,.086,.011]],[[1,.27,.021],[.005,.84,.83],[1,.018,.033]],[[.085,.5,1],[.64,.077,1],[.013,.55,1]],[[1,.4,.049],[1,.035,.038],[.92,.025,.005]],[[.034,.81,.62],[1,.42,.071],[.05,.11,1]],[[1,.105,.032],[.063,.26,1],[1,.125,.027]],[[1,.61,.192],[.17,.54,1],[1,.21,.03]],[[.59,.069,1],[.015,.73,1],[.98,.034,.31]]],ah=[[0,0,0,.19,.1,.76,0,.82,0,0],[16,0,0,.48,.1,.54,.33,.92,0,0],[32,0,0,.86,.27,.14,.27,.9,0,0],[48,0,4,.72,.44,.49,.5,1,0,.16],[64,1,1,.69,.47,.42,.37,.86,0,0],[80,1,0,.92,.72,.62,.47,1,0,.46],[96,0,3,.78,.42,.33,.45,.93,0,0],[112,6,1,.43,.33,.61,.37,1.21,.43,0],[128,2,0,.91,.98,.9,.63,.88,.4,.75],[144,2,5,.69,.78,.51,.21,1.03,.4,0],[160,7,2,.81,.92,.79,.8,.77,.53,.42],[176,2,4,.83,.44,.38,.32,1.04,.2,0],[192,2,3,.075,.22,.85,.58,1.2,.09,0],[208,6,3,.18,.1,.95,.76,1.29,.19,0],[224,6,5,.52,.57,.97,.62,1.04,.34,.2],[240,3,1,.78,.79,.65,.82,.86,.56,.6],[256,0,0,1.05,.9,.72,.23,1,.23,1],[272,3,5,.86,.7,.54,.4,1.14,.36,.83],[288,3,2,.93,.56,.9,.9,.88,.33,0],[304,5,0,.87,.94,.85,.53,1.04,.46,.88],[320,6,3,.7,.71,.22,.87,1.13,.53,0],[336,1,1,.83,.6,.54,.59,.78,.5,.5],[352,4,2,.84,.84,.63,.42,.94,.19,.76],[368,4,4,.7,.41,.42,.5,1.12,.3,0],[384,1,5,.79,.89,.76,.62,.74,.3,.43],[400,4,0,.87,.8,.82,.58,.81,.3,0],[416,0,3,.96,.53,.35,.29,1.08,.45,.72],[432,0,1,.76,.88,.85,.11,1,.4,.9],[448,6,4,.097,.3,.96,.58,1.26,.15,0],[464,2,1,.21,.31,.89,.77,.88,.31,0],[480,2,3,.62,.72,.79,.38,1.06,.5,.3],[496,7,5,.79,.78,.95,.78,.84,.34,.8],[512,0,0,1.12,.92,.66,.23,1.03,.23,1],[528,1,3,.91,.71,.45,.38,1,.33,.68],[544,5,2,.88,.78,.85,.55,1.02,.37,.96],[560,7,1,.87,.63,.55,.69,1.16,.52,.35],[576,2,5,.99,.97,.84,.43,1.07,.62,.97],[592,6,0,1.03,.4,.18,.12,1.11,.48,1],[608,2,2,.83,.69,.54,.45,.76,.35,0],[624,7,4,.92,.85,.89,.64,.91,.41,.52],[640,0,0,.98,.78,.62,.22,1,.31,1],[656,0,5,.91,.85,.7,.34,.96,.37,.7],[672,0,3,.87,.52,.43,.18,1,.4,.4],[688,6,1,.86,.93,.81,.38,.98,.26,.81],[704,6,4,.21,.37,.87,.43,1.24,.15,0],[720,0,5,.34,.24,.89,.12,1.14,.02,0],[736,0,0,.71,.31,.18,.07,1.12,0,0],[752,0,0,.39,.2,.9,.12,.95,0,0],[768,0,0,.066,.12,.95,.28,.8,0,0]],Xd=[[0,0],[16,11],[32,4],[48,25],[64,14],[88,15],[112,17],[128,13],[144,7],[160,27],[176,3],[192,22],[216,30],[232,16],[248,12],[264,29],[288,11],[312,26],[328,1],[344,19],[360,9],[376,27],[392,24],[408,14],[424,22],[440,7],[456,25],[472,30],[488,16],[504,4],[520,12],[536,17],[552,13],[568,1],[584,19],[592,29],[608,0],[616,15],[640,11],[664,0]],jd=[[0,0],[16,10],[32,1],[64,27],[96,2],[112,15],[128,21],[144,9],[160,10],[176,23],[192,34],[208,25],[224,17],[240,18],[256,4],[272,19],[288,22],[304,16],[320,0],[336,29],[352,20],[368,1],[384,24],[400,6],[416,4],[432,26],[448,3],[464,31],[480,1],[496,7],[512,10],[528,34],[544,35],[576,23],[592,0],[608,36]];function oh(r){let e=r*yt;if(Ri===3)return[...Xo[Xd[jo(Xd,e)][1]][2]];if(Ri===4)return[...Xo[jd[jo(jd,e)][1]][2]];if(Ri===1&&e>=208&&e<304)return[...e<224?[3.2,1.66,5.72,0,25,66]:e<240?[2.52,1.75,4.87,26,21,65]:e<256?[3.2,2.1,5.21,0,28,58]:e<272?[-3.2,1.8,5.42,0,25,65]:e<288?[4.85,1.45,3.2,-90,26,65]:[3.2,2.64,5.63,0,20,62]];let t=Ri===0?jo(Xo,e+.5*yt/eg):Math.floor(e/32),n=Ri===1?[0,10,3,7,9,13,18,4,24,11,22,14,29,21,30,27,19,32,1,0]:[0,8,4,12,16,19,7,28,10,3,27,14,17,30,18,21,24,11,9,7,4,19,27,22,32,14,18,16,8,10,0];return[...Xo[Ri===0?t:n[t%n.length]][2]]}function ng([r,e,t,n,i,a,s=0]){let o=n*Wo,c=i*Wo,l=s*Wo,h=[Ai(o)*Ci(c),Ai(c),-Ci(o)*Ci(c)],u=[-Ai(o)*Ai(c),Ci(c),Ci(o)*Ai(c)],d=[Ci(o),0,Ai(o)];return{eye:[r,e,t],front:h,rightV:d.map((p,m)=>p*Ci(l)+u[m]*Ai(l)),upV:u.map((p,m)=>p*Ci(l)-d[m]*Ai(l)),lens:Math.tan(a*Wo*.5)}}function qo(r,e,t=null,n=!1){let i=pn(e,r),[a,s,o,c,l,h]=i,u=r*yt,d=jo(ah,u),p=ah[d],m=ah[Math.max(0,d-1)],_=rh((u-p[0])/1.35),f=E=>sh(m[E],p[E],_),[g,v,x]=Wd[p[1]].map((E,D)=>E.map((H,W)=>sh(Wd[m[1]][D][W],H,_))),y=.38+.38*h+.19*a+.13*s+.12*l,T=f(3)*y*(n?.68:1),w=.34+.32*h+.42*o+.18*c,N=[.497+.045*(1-h),.266+.026*o,t?1:rh((jn-.54-r)/8)*(.22+.78*rh(r/1.74)),0];return{...ng(t||oh(r)),clockT:r,music:[a,s,o,c],treble:[l,h,w,n?1:0],show:[T,f(4),p[0],p[2]],leftCh:i.slice(6,10),rightCh:i.slice(11,15),pitch:[i[10],i[15]],canto:[8,0,0,l],batuta:[u,o,l,0],arte:[.5,1,1,Ri],fila:[0,-1,0,0],metal:1,manualL:[-1,-1,-1,-1],manualH:[-1,-1,-1,-1],gain:[1,1,1,1],gainH:[1,1,1,1],wings:[1,1],zones:[255,255],marble:[.46,.41,.44,.28],finish:[.69,.68,.44,.75],style:[f(5),f(6),f(7),0],gold:g,ice:v,flame:x,grade:N}}var dt=Xn.peces;var Vt=r=>Math.min(1,Math.max(0,r)),Yn=(r,e)=>(r%e+e)%e,lh=r=>r*r*(3-2*r),At=60/dt.tempo,ch=2*Math.PI,Yd=r=>["Do","Do\u266F","Re","Mi\u266D","Mi","Fa","Fa\u266F","Sol","La\u266D","La","Si\u266D","Si"][r%12]+(Math.floor(r/12)-1);function qn(r,e){let t=0,n=r.length;for(;t<n;){let i=t+n>>1;r[i][0]<=e?t=i+1:n=i}return t-1}var Ii=r=>dt.labels.indexOf(r),Zd=Ii("Guitarra flamenca"),ig=Ii("Viol\xEDn Stradivarius"),hh=Ii("Consola NES"),rg=Ii("Viol\xEDn 2"),qa=Ii("Guitarra 8-bit"),Yo=Ii("Arpegios 8-bit"),ag=Ii("Violines"),sg=Ii("Violonchelos"),En=dt.lead,wn=dt.answer,og=dt.double,dh={};for(let r of dt.acomp)(dh[r[4]]??=[]).push(r);var $d={b:"Burbujas sobre el r\xEDo",f:"Pentagrama de la guitarra",g:"Dos orillas",h:"Ondas del viol\xEDn",i:"Remolino",j:"Corriente",k:"Contracorriente",l:"Lluvia de tr\xE9molo",m:"El viol\xEDn te rodea",n:"Peces de ocho bits",o:"Guitarra contra 8-bit",q:"Rombos hardstyle",s:"Dos voces al un\xEDsono",u:"Tres voces en c\xEDrculo",v:"La guitarra se despide",w:"El \xFAltimo vuelo"},lg={b:58,f:59,g:52,h:58,i:58,j:53,k:55,l:58,m:59,n:57,o:52,q:54,s:51,u:58,v:59,w:58},cg={b:1,f:2,g:5,h:1,i:1,j:4,k:4,l:1,m:2,n:3,o:5,q:3,s:0,u:1,v:2,w:1},hg=[[96,.55],[160,.6],[224,.7],[256,1.15],[288,.55],[320,.95],[416,1.15],[448,.55],[480,.8],[512,.9],[544,.85],[608,3.4]],ug=[[32,96],[96,160],[160,224],[256,320],[320,384],[416,480],[480,512],[512,544]].map(([r,e])=>En.filter(t=>t[0]>=(e-8)*At&&t[0]<e*At&&t[1]%12===4&&t[3]>=.5).at(-1)?.[0]).filter(r=>r!==void 0),Qd=[];dt.kick.forEach((r,e)=>{let t=Yn(r[0]/At,4),n=dt.kick[e+1];Math.abs(t-3.5)<.06&&n&&Math.abs(n[0]-r[0]-.25*At)<.02&&Qd.push(r[0]-.5*At)});var Jd=[[0,1,1,0],[1,1,1,1],[0,1,1,0],[1,0,0,1]],Kd=[[0,.3],[32,.5],[96,.62],[160,.7],[224,.55],[248,.86],[256,.88],[320,.46],[352,.52],[384,.5],[408,.8],[416,.9],[480,.92],[544,.55],[576,.42],[608,.6],[616,.22]],Ko=new Float32Array(2048),Zo=r=>Yn(Math.imul(r+11,2654435761)>>>0,4096)/4096;function li(r,e,t){let n=r.solo.length/12,i=Math.min(n-1.001,Math.max(0,t*150)),a=Math.floor(i),s=i-a;return(r.solo[12*a+e]*(1-s)+r.solo[12*a+12+e]*s)/255}function Qe(r,e,t,n,i){if(n<0||n>7)return;let a=r*128+e*16+t*8+n;i>Ko[a]&&(Ko[a]=i)}function ht(r,e,t,n,i=0,a=.4){let s=7-t,o=Vt(.72-.6*i),c=Vt(.72+.6*i);for(let l=0;l<2;l++){let h=l?c:o,u=n*(.55+.45*h/.72);if(Qe(r,e,l,s,u),Qe(r,e,l,s-1,n*a*h),e===2)for(let d=s+1;d<8;d++)Qe(r,e,l,d,u*(.6-.045*(d-s)));else Qe(r,e,l,s+1,n*a*h)}}function uh(r,e,t,n){t=Yn(Math.round(t),16),Qe(r,e,t<8?0:1,t<8?7-t:t-8,n)}function ci(r,e,t,n,i=t*4){for(let a=qn(r,e);a>=0&&e-r[a][0]<i;a--){let s=e-r[a][0];n(r[a],s,Math.exp(-s/t),a)}}function Jo(r,e,t=.12){let n=qn(r,e);if(n<0)return null;let i=r[n],a=e-i[0];return a<i[3]+t?{e:i,age:a,j:n}:null}function ep(r,e,t,n,i,a,s){let o=r.clockT,c=o/At,l=Math.floor(c/4),h=c-4*l,u=s[Math.floor((c-a)/16)%s.length]||"b",d=lg[u],p=i?.62:1,m=i?1.8:1;Ko.fill(0);let[_,f,g,v,x,y]=t,T=Jo(En,o),w=Jo(wn,o),N=Jo(og,o),E=T?.e,D=T?.age??9,H=li(e,0,o),W=li(e,1,o),z=Math.max(H,W),K=li(e,2,o),k=li(e,3,o),Z=li(e,4,o),Q=li(e,8,o),ee=li(e,11,o),te=(W-H)/Math.max(.05,W+H),ge=E?Vt(E[2]/104)*Math.exp(-D/.1):0,xe=E?Vt(.8+.12*ge+.1*z):0,Me=c*(u==="i"?1:.25);for(let U=0;U<16;U++)for(let V=0;V<2;V++){let Y=Yn(Me*2+U*.5+V*4,8),ne=Math.floor(Me*2)+U;for(let X=0;X<8;X++){let ce=Math.min(Math.abs(X-Y),8-Math.abs(X-Y));Qe(U,0,V,X,(X+V+ne&1?.33:.12)+(.11+.2*Q+.12*ee)*Math.max(0,1-ce/1.5))}}let Ae=dt.raiz[qn(dt.raiz,o)];if(Ae&&c<608)for(let U=0;U<16;U++)for(let V=0;V<8;V++){let Y=Ae[1]===0?.2:Ae[1]===1?V<4?.3:.07:V>=4?.28:.06;Qe(U,5,0,V,Y*(.6+.6*k)),Qe(U,5,1,V,Y*(.6+.6*k))}ci(dt.palmas,o,.07*m,(U,V,Y,ne)=>{for(let X=0;X<16;X++)for(let ce=2;ce<6;ce++)Qe(X,6,ne&1,ce,.46*Y*U[1]/110)}),ci(dt.castanuelas,o,.06*m,(U,V,Y,ne)=>{for(let X=0;X<16;X++)Zo(X*31+ne)<.3&&(Qe(X,6,0,0,.5*Y),Qe(X,6,1,0,.5*Y),Qe(X,6,ne&1,1,.38*Y))}),ci(dt.zapateado,o,.06*m,(U,V,Y,ne)=>{for(let X=0;X<16;X++)Zo(X*17+ne*3)<.45&&Qe(X,6,Zo(ne)<.5?0:1,7,.5*Y*Math.min(1,U[1]+.3))}),ci(dt.cajon,o,.05*m,(U,V,Y)=>{if(U[2]<38&&U[1]>90)for(let ne=0;ne<16;ne++)Qe(ne,0,0,7,.5*Y),Qe(ne,0,1,7,.5*Y)});let re=c>=384&&c<480;ci(dt.kick,o,.1*m,(U,V,Y)=>{for(let ne=0;ne<16;ne++)for(let X=0;X<2;X++)if(re){let ce=Math.floor(V/.21*8);Qe(ne,0,X,ce,.62*Y+.2),Qe(ne,7,X,ce,.45*Y)}else for(let ce=4;ce<8;ce++)Qe(ne,0,X,ce,.62*Y)},.5);for(let[U,V]of dt.reverse){let Y=(o-U)/V;if(Y>0&&Y<1)for(let ne=0;ne<16;ne++)for(let X=0;X<8;X++)Qe(ne,1,0,X,.42*Y*Y),Qe(ne,1,1,X,.42*Y*Y)}ci(dt.burbujas,o,.18,(U,V,Y,ne)=>{let X=U[2],ce=Vt(V/.22),me=Math.round(X*ce),Ue=V>.22?Math.exp(-(V-.22)/.12):.55;for(let je=0;je<16;je++)Zo(je*7+ne*13)<.2&&Qe(je,7,U[3]>0?1:0,7-me,.62*Ue*Math.min(1,U[1]+.25))},.6),ci(dt.redobles,o,.05,(U,V,Y,ne)=>{let X=ne&15;Qe(X,7,0,Yn(ne,8),.5*Y),Qe(X,7,1,Yn(ne+4,8),.5*Y)},.3);let ue=(U,V,Y,ne,X=null)=>{let ce=dh[U];ce&&ci(ce,o,ne,(me,Ue,je,R)=>{let Te=Y*(.55+.45*Math.exp(-Math.min(Ue,me[3])/ne))*(Ue<me[3]?1:Math.exp(-(Ue-me[3])/ne));if(X)X(me,Ue,Te,R);else for(let Ne=0;Ne<16;Ne++)ht(Ne,V,me[5],Te,me[7]/100,.2)},8)},le=0,we=new Set,Ie=E&&E[4]===ig&&D>.3?.9+.1*Math.sin(ch*5.6*D):1,M=xe*Ie*(i?.86:1),S=(U=2,V=4,Y=M)=>{if(E)for(let ne=0;ne<16;ne++)ht(ne,U,E[5],Y,E[7]/100),ht(ne,V,E[5],Y*(E[8]?.95:.7),E[7]/100,0)},B=u==="v"?16:8,I=a+Math.floor((c-a)/B)*B,b=c-I,A=Math.floor((c-a)/B)&1,O=U=>{let V=Math.min(15,Math.max(0,Math.floor(16*U/B)));return A?15-V:V};le=Math.min(15,Math.floor(16*b/B));let P=(U,V,Y,ne,X=.5)=>{for(let ce=qn(U,o);ce>=0&&U[ce][0]>=(I-.35)*At;ce--){let me=U[ce],Ue=Math.max(0,me[0]/At-I),je=Math.min(c,me[0]/At+me[3]/At)-I,R=o-me[0]<me[3]+.08,Te=R?ne*(1+.15*Math.exp(-(o-me[0])/.1)):ne*X;for(let Ne=Math.floor(16*Ue/B);Ne<=Math.min(15,Math.floor(16*Math.max(Ue,je)/B));Ne++){let tt=V(A?15-Ne:Ne);tt<0||(ht(tt,Y,me[5],Te,me[7]/100,.25),R&&Y===2&&ht(tt,4,me[5],Te*.8,me[7]/100,0))}}},q=(U,V,Y,ne,X=-1,ce=16/V)=>{for(let me=qn(U,o);me>=0&&o-U[me][0]<ce*At;me--){let Ue=U[me],je=(o-Ue[0])/At*V,R=Math.floor(je);if(R>15)continue;let Te=ne*Math.exp(-je/14)*(R===0?1.1:1);for(let[Ne,tt]of[[R,1],[R-1,.45]])if(Ne>=0)if(X<0)ht(Ne,Y,Ue[5],Te*tt,Ue[7]/100,.25);else{Qe(Ne,Y,X,7-Ue[5],Te*tt),Qe(Ne,Y,X,6-Ue[5],Te*tt*.35);for(let Re=8-Ue[5];Re<8;Re++)Qe(Ne,Y,X,Re,Te*tt*(Y===2?.6-.045*(Re-7+Ue[5]):Re===8-Ue[5]?.35:0))}}};switch(u){case"b":if(q(En,2.5,2,.9),E)for(let U=0;U<3;U++)ht(U,4,E[5],M*.8,E[7]/100,0);break;case"f":case"v":P(En,U=>U,2,M,u==="v"?.42:.55);for(let U=0;U<2;U++)for(let V=0;V<8;V++)Qe(O(b),7,U,V,.3*(u==="v"?.8:1));u==="v"&&P(wn,U=>U,3,.6,.4);break;case"g":if(P(En,U=>2*(U>>1),2,M),P(wn,U=>2*(U>>1)+1,3,.72,.45),w)for(let U=1;U<16;U+=2)ht(U,4,w.e[5],.5,w.e[7]/100,0);break;case"h":if(q(En,4,2,M),E)for(let U=0;U<2;U++)ht(U,4,E[5],M,E[7]/100,0);q(wn,3,3,.66),ue(Yo,1,.4,.12,(U,V,Y,ne)=>{let X=15-Math.floor(V/At*4);X>=0&&ht(X,1,U[5],Y*1.1,U[7]/100,0)}),we.add(Yo);break;case"i":{let U=qn(dt.rasgueo,o)-qn(dt.rasgueo,224*At),V=dt.rasgueo[qn(dt.rasgueo,o)],Y=U+(V?Vt((o-V[0])/.1):0),ne=1+Math.floor(7*Vt((c-224)/30)),X=1+3*Vt((c-224)/32),ce=c>=254.75&&c<256;for(let me=0;me<16;me++)for(let Ue=1;Ue<=ne;Ue++){if(Ue===2||Ue===4)continue;let je=me*X+Y+Ue*5;uh(me,Ue,je,(ce?.15:.62)*(.6+.4*Z)),uh(me,Ue,je+8,(ce?.1:.42)*(.6+.4*Z)),uh(me,Ue,je-1,.25)}if(E)for(let me=0;me<16;me++){let Ue=M*(.45+.55*z);ht(me,2,E[5],Ue,E[7]/100,.3),ht(me,4,E[5],Ue*.9,E[7]/100,0)}le=Math.floor(16*Vt((c-224)/32));break}case"j":case"k":{if(S(),N)for(let ne=0;ne<16;ne++)ht(ne,5,N.e[5],.48,N.e[7]/100,.3);let U=u==="j"?Zd:Yo,V=dh[U]||[],Y=qn(V,o);if(Y>=0)for(let ne=0;ne<4;ne++){let X=V[Y-ne];if(!X)break;let ce=Yn((u==="j"?1:-1)*(Y-ne),16);ht(ce,1,X[5],.45*(1-ne*.24)*Math.exp(-(o-V[Y][0])/.3),X[7]/100,0),ht(ce,7,X[5],.3*(1-ne*.3),0,0)}we.add(U),q(wn,6,3,.7);break}case"l":if(q(En,2,2,M*.92),E)for(let U=0;U<16;U++)ht(U,4,E[5],M*(.35+.4*Math.exp(-D/.08)),E[7]/100,0);break;case"m":{for(let U=10;U>=0;U--){let V=o-U*.06,Y=li(e,0,V),ne=li(e,1,V),X=(ne-Y)/Math.max(.05,ne+Y),ce=Math.round(7.5+7.5*Math.max(-1,Math.min(1,X*1.7)));E&&ht(ce,2,E[5],M*(1-U*.08)*(U?.6:1),X,.3)}if(E)for(let U=0;U<16;U++)ht(U,4,E[5],M*.35,te,0);q(wn,2,3,.42);break}case"n":{let U=Math.floor(c)*(Math.floor(c/8)&1?-1:1);for(let V=0;V<16;V++){let Y=Jd[V>>2][Yn((V&3)-U,4)];if(Y&&E)ht(V,2,E[5],M,0,.3),ht(V,4,E[5],M,0,0);else if(E)for(let ne=0;ne<2;ne++)Qe(V,1,ne,7-E[5],.22);if(Y)for(let ne=0;ne<2;ne++)Qe(V,7,ne,7,.4+.3*f)}if(w)for(let V=0;V<16;V++)Jd[V>>2][Yn((V&3)-U,4)]&&ht(V,3,w.e[5],.62,0,.2);break}case"o":S(),P(wn,U=>2*(U>>1),3,.7,.35),ue(qa,3,.62,.12,(U,V,Y,ne)=>{let X=2*(ne&7)+1;ht(X,3,U[5],Y,U[7]/100,.2)}),we.add(qa);break;case"q":S(),ci(dt.kick,o,.25,(U,V,Y)=>{let ne=Math.floor(V/At*6);if(ne<16)for(let X=0;X<2;X++)for(let ce=0;ce<8;ce+=2)Qe(ne,7,X,ce,.48*Y)},1.2),q(wn,5,3,.66),ue(qa,3,.6,.12,(U,V,Y,ne)=>{let X=Math.floor(V/At*6);X<16&&ht(X,3,U[5],Y,U[7]/100,.2)}),we.add(qa);break;case"s":for(let[U,V,Y]of[[En,0,2],[wn,1,3]])for(let ne=qn(U,o),X=0;ne>=0&&X<4;ne--,X++){let ce=U[ne],me=o-ce[0]<ce[3]+.08,Ue=(me?.92:.5-.1*X)*(V?.85:1);for(let je=0;je<16;je++)if(Qe(je,Y,V,7-ce[5],Ue),Qe(je,Y,V,6-ce[5],Ue*.35),Qe(je,Y,V,8-ce[5],Ue*.35),me){Qe(je,4,V,7-ce[5],Ue);for(let R=8-ce[5];R<8;R++)Qe(je,Y,V,R,Ue*(.6-.045*(R-7+ce[5])))}}if(N)for(let U=0;U<16;U++)ht(U,5,N.e[5],.4,0,.3);break;case"u":if(q(En,3,2,M,0),q(wn,3,3,.8,1),E)for(let U=0;U<2;U++)ht(U,4,E[5],M,0,0);ue(hh,7,.45,.2,(U,V,Y,ne)=>{let X=15-Math.floor(V/At*3);X>=0&&ht(X,7,U[5],Y,0,0)}),we.add(hh);break;case"w":{q(En,1.5,2,M),q(wn,1.5,3,.5);let U=En.at(-1),V=(o-U[0])/(U[3]*.55);if(V>0&&V<1.4)for(let Y=0;Y<16;Y++){let ne=Math.min(7,Math.floor(V*8));if(ht(Y,2,ne,.95,0,.3),ht(Y,4,ne,.95,0,0),V>1)for(let X=0;X<2;X++)Qe(Y,7,X,0,.9)}break}}let F=[[rg,1,.34,.12],[ag,1,.28,.35],[sg,5,.3,.5],[Yo,1,.3,.08],[qa,3,.48,.1],[hh,7,.42,.15],[Zd,1,.32,.1]];for(let[U,V,Y,ne]of F)we.has(U)||ue(U,V,Y,ne);let G=Jo(dt.screech,o,0);if(G){let U=.5+.25*Math.cos(ch*G.age*7);for(let V=0;V<16;V++)for(let Y=0;Y<8;Y++)Qe(V,6,0,Y,.44*U),Qe(V,6,1,Y,.44*U)}let ie=0;for(let[U,V]of hg){let Y=(c-U)*At;Y>=-.02&&Y<V*m+.5&&(ie=Math.max(ie,1-lh(Vt((Y-.1)/(V*m)))))}for(let U of ug){let V=o-U;V>=0&&V<.5&&(ie=Math.max(ie,1-lh(Vt((V-.05)/(.3*m)))))}let pe=new Float32Array(16);for(let U of Qd){let V=o-U;for(let[Y,ne]of[[0,1/3],[.5*At,2/3],[.75*At,1]]){let X=V-Y;if(X>=0&&X<.4)for(let ce=0;ce<16;ce++)ce<16*ne&&(pe[ce]=Math.max(pe[ce],.85*(1-lh(Vt(X/(.2*m))))))}}let ae=ie*(i?.61:1),_e=c>=608?Vt(1-(c-608)/22):0,ve=Vt((e.duration-o)/1.3);for(let U=0;U<16;U++){let V=Math.max(ae,pe[U]*(i?.61:1));for(let Y=0;Y<8;Y++)for(let ne=0;ne<2;ne++)for(let X=0;X<8;X++){let ce=U*128+Y*16+ne*8+X,me=Ko[ce];_e&&(me=Math.max(me,_e*(.25+.5*(.5+.5*Math.cos(ch*(U+X+Y-(c-608)*1.5)/8))**4))),u==="n"&&(me=Math.round(me*15)/15),n[ce]=Math.round(255*ve*(V+(1-V)*Math.min(.95,me)*p))}}let Ce=Kd[Kd.findLastIndex(U=>U[0]<=c)][1],De=E?E[7]>=0?15-E[5]:E[5]:Math.round(7.5+7*Math.sin(c*.4)),$e=w?w.e[7]>=0?15-w.e[5]:w.e[5]:Yn(De+8,16);r.batuta=[c,z,ge,ae],r.arte[0]=E?E[5]/7:.5,r.canto=[De,$e,le,ge],r.show=[(Ce*(.7+.3*y)+.12*ge+.15*ae)*p*ve,.37+.2*z,a,cg[u]],r.grade[1]=i?.14:.19+.04*ge+.03*ae,r.grade[2]=ve*(.72+.28*Vt(o/.37))*(c>=608?.55+.45*_e:1),r.style[1]=c>=320&&c<384||c>=544?.62:.38;let de=E?dt.labels[E[4]]:w?dt.labels[w.e[4]]:c<608?"El r\xEDo":"Gong";return{mode:d,code:u,full:ae,step:le>>1,bar:l,voice:de,pitch:E?Yd(E[1]):w?Yd(w.e[1]):"",index:T?.j??-1,pos:le}}var Ya=[["Capricho n.\xBA 24","Dark Psy","Violinista",256,[[0,0,"El primer arco","VHLa"],[16,1,"Pregunta y respuesta","SVBH"],[32,2,"Entrada del bajo","KALHSXGV"],[64,0,"Las cuerdas","VHPLSaVB"],[96,1,"Contracanto","CLVXGDBA"],[128,3,"Scherzo","SHPAVCBG"],[160,2,"El espejo","XLHDSGAB"],[192,3,"Canto suspendido","VOVH"],[224,0,"El arco se tensa","VPSHBLAG"],[256,1,"Variaciones de fuego","KVLSPHaB"],[288,1,"Cuerda doble","VBCHXGAL"],[320,0,"Llamada y eco","SLVPOHBA"],[352,2,"Centellas","KACXBVHL"],[384,3,"El pulso oscuro","SGCDHAXL"],[416,1,"La carrera","KBCLXSHA"],[448,3,"Lejan\xEDa","OVHV"],[480,0,"Crescendo","VSLBHPaG"],[512,1,"El gran acorde","KVHLXAPB"],[544,2,"Arpegios","VLSHGBAP"],[576,3,"Vuelo lateral","XaHVCSBL"],[608,1,"Furioso","KLXHVPBA"],[640,0,"Un\xEDsono","GCHAOSXL"],[672,2,"Cadencia","KXPBCAHL"],[704,0,"Recuerdo","VOVH"],[736,0,"\xDAltima respuesta","KVBH"],[752,0,"Resonancia","OVO"]]],["Noche de Paz Oscura","Dark Hard Techno House","Solsticio",384,[[0,4,"Primera vela","NNRO"],[32,4,"La nave azul","WNRZ"],[64,5,"Bronce y campanas","QWJR"],[96,6,"Procesi\xF3n","KJRZWTQN"],[128,4,"C\xEDrculos de hielo","RTNZQWJO"],[160,5,"Campanario","QJWTRZNG"],[192,6,"Medianoche","KZJQRWTJ"],[210,2,"Hilos del viol\xEDn","XHaP"],[224,5,"Las doce","WJRTQNZG"],[240,4,"Noche de paz a medio tiempo","VAHW"],[256,4,"Nieve sobre la piedra","NORW"],[288,4,"Dos coros","NZRQ"],[320,6,"Vuelve el pulso","WQRTJNZG"],[352,5,"El \xF3rgano","JTZRQNWL"],[384,5,"B\xF3veda de oro","KQJRWZTG"],[416,6,"Tinieblas","TQWJZNRO"],[448,4,"Estrellas de invierno","NRZQWJTG"],[480,6,"Bordones","JTQNZRWO"],[512,5,"Las campanas","KRJQWZTG"],[544,5,"Toda la b\xF3veda","QJWRZaTK"],[576,4,"\xDAltima procesi\xF3n","WQZN"],[592,4,"Brasas","NORN"]]],["8-Bit Overdrive","8-Bit","Arcade",640,[[0,7,"Caja de m\xFAsica","UOYU"],[32,8,"Despertar","YFUI"],[64,9,"Arranque","KIMYEFDU"],[96,7,"Registro de ocho","FMIEYUDG"],[128,8,"Carriles de ne\xF3n","IYDFMEUX"],[160,9,"Engranajes","MYIFEUDG"],[192,7,"Canales cruzados","KDYIFMEU"],[224,8,"Arpegio digital","UFIMEYDG"],[256,7,"Reinicio","OUYV"],[288,8,"La subida","UYFE"],[320,9,"Sobrecarga","KMIEYFDU"],[352,8,"Contrafase","FYUIDMEG"],[384,7,"Mosaico","IEYMFUDG"],[416,8,"P\xEDxeles","DMIYUEFX"],[448,9,"Resorte","IFMYDEUG"],[480,9,"Interferencia","MYFIDEUG"],[512,7,"Memoria","UOYO"],[544,7,"Coro de cristal","YOVU"],[576,8,"Hilos de plata","UOYF"],[608,8,"Cuenta atr\xE1s","UEYFMIAG"],[640,9,"Overdrive","KFIYMUED"],[672,7,"Ocho voces","IYUFEMDG"],[704,8,"Laberinto","MYDIEFUX"],[736,9,"L\xEDmite","KFYIMEUD"],[768,7,"Fuga digital","YIFMUEDG"],[800,8,"Octavas","DMYFaEUK"],[832,9,"Desmontaje","IYMFDEUG"],[864,9,"Bits sueltos","EMIYFUDG"],[896,7,"El \xFAltimo pulso","DIMYFEUG"],[928,7,"Vuelve el coro","OUYV"],[960,7,"Fin de partida","KO"]]],["Shadd Araban Oscuro","Dark Techno \xB7 Oud House","Shadd Araban",568,[[0,10,"Taqsim de oud","pOpHpaRp"],[32,11,"El pulso del desierto","pHSp"],[48,12,"Primer viol\xEDn","VSWd"],[64,11,"Oud y darbuka","pdHpdS"],[88,10,"Respuesta del qanun","XpdCaB"],[112,12,"Teslim \xB7 Viol\xEDn \xE1rabe","VSpX"],[128,13,"Espira de \xE1cido","dGXa"],[144,10,"Dos orillas","VdBH"],[160,14,"El bajo canta","KdXtpLBS"],[192,11,"Cuerdas y bajo","pDBdHX"],[216,13,"Teslim \xB7 Orquesta y mizmar","cXCd"],[232,14,"La orquesta responde","LGBc"],[248,13,"Llamada del mizmar","tXHd"],[264,15,"Soprano y qanun","cRcHcZ"],[288,12,"El coro","WcBWcA"],[312,15,"La subida","cHaG"],[328,11,"Teslim \xB7 El regreso","KpBd"],[344,10,"Los violines","VXSL"],[360,14,"El mizmar","tGHd"],[376,13,"Y\xFCr\xFCk semai \xB7 Tresillos","tVdX"],[392,11,"Qanun en tresillos","ptHt"],[408,12,"Entre dos arcos","VtSc"],[424,13,"Espiral","tGXt"],[440,10,"El bajo y el oud","pBpO"],[456,11,"Oud y nay","pHpS"],[472,14,"Regresa el bombo","KtdX"],[488,12,"Las cuerdas","VcHt"],[504,13,"Carrera de semicorcheas","tXGt"],[520,11,"El qanun","tpDX"],[536,12,"Cadencia","cVSW"],[552,14,"Respuesta del bajo","dHaB"],[568,10,"Teslim final \xB7 Toda la sala","KdVH"],[584,11,"El conjunto","pX"],[592,15,"Soprano y orquesta","cZcG"],[608,11,"Al un\xEDsono","HK"],[616,10,"Taqsim final","pSpdOp"],[640,12,"La \xFAltima voz","VRO"],[652,15,"Nay","cOc"],[664,11,"Gong","r"],[672,10,"Viento del desierto","r"]]],["Los Peces Oscuros","Dark Hard Techno \xB7 Flamenco","R\xEDo de noche",256,[[0,16,"El r\xEDo de noche","bb"],[32,17,"La guitarra: la Virgen se est\xE1 peinando","ff"],[64,17,"La guitarra: pero mira c\xF3mo beben","ff"],[96,18,"Entra el viol\xEDn","gg"],[128,18,"Beben y beben","gg"],[160,19,"Ondas en el r\xEDo","hh"],[192,19,"Los peces de la consola","hh"],[224,20,"Subida en remolino","ii"],[256,21,"Drop \xB7 la corriente","jj"],[288,21,"Drop \xB7 contracorriente","kk"],[320,22,"Tr\xE9molo bajo la lluvia","ll"],[352,22,"El viol\xEDn te rodea","mm"],[384,23,"Peces de ocho bits","nn"],[416,24,"Guitarra contra 8-bit","oq"],[448,24,"Hardstyle afinado","oq"],[480,25,"Dos voces al un\xEDsono","ss"],[512,25,"Tres voces en c\xEDrculo","uu"],[544,26,"La guitarra se despide","vv"],[576,26,"El \xFAltimo vuelo","ww"],[608,26,"Remate final","w"]]]],Qo=Vd.map((r,e)=>({...r,id:e,name:Ya[e][0],genre:Ya[e][1],theme:Ya[e][2],demo:Ya[e][3],phrases:Ya[e][4]})),Zr={V:"Trazo de viol\xEDn",H:"Sumar las ocho hojas",a:"Sumar 16 hileras",L:"Hileras de lado a lado",S:"Respuesta en est\xE9reo",P:"Mosaico por sectores",B:"Arcos enfrentados",A:"Abanico de diecis\xE9is",X:"Cruce de costados",C:"Canon por hileras",G:"Suma de fragmentos",D:"Tablero diagonal",K:"Acorde en bloque",O:"Resonancia",N:"Velas y estrellas",R:"Rosetones conc\xE9ntricos",W:"Dos coros",Z:"B\xF3veda estrellada",Q:"Bronce y cristal",J:"\xD3rgano",T:"Campanadas alternas",U:"Arpegio de cristal",Y:"Salto de octava",I:"Contador binario",M:"M\xE1scaras de bits",E:"Barras de espectro",F:"Acumulador"},$o=[["ff983e","62bfff","ff3c18"],["ff5824","ffb540","ec103d"],["00c6ba","ff8439","4251f6"],["597bff","cb6cff","ec4179"],["4a87e9","85ecf0","f6b750"],["ffaa37","fff1a1","dc331d"],["b3122b","4773ff","ff8520"],["499bff","d075ff","40edc0"],["ee2977","08ccff","9054ff"],["00e298","ff367b","643afa"],["16c4a4","ffb739","055581"],["e99133","25dbb8","ea4526"],["653ebc","f98e4c","fb346c"],["058891","b0f649","ee5755"],["d43c2e","eca533","37d4db"],["3656be","ffe5ae","df619f"],["5a7dff","2fe3d6","ffae4a"],["ffb347","5fd0ff","e8442c"],["ffc86b","3fe0b0","ff5a3c"],["a35cff","27d3ff","ff3d7f"],["ff8a2a","fff0c0","ff2a1a"],["ff3b2a","ffd36b","b0102a"],["6a8cff","a8f0ff","ffcf7a"],["39ff8a","ff3df0","3d7bff"],["ff1f2e","4ad8ff","ffe14a"],["ffd24a","ff8a3c","e0203a"],["7a6bff","50c8ff","ffb070"]].map(r=>r.map(e=>[0,2,4].map(t=>(parseInt(e.slice(t,t+2),16)/255)**2.1))),Yt=r=>Math.min(1,Math.max(0,r)),jr=(r,e)=>(r%e+e)%e,ph=Object.keys(Zr);Object.assign(Zr,{p:"Cuerdas dobles del oud",d:"Golpes de darbuka",c:"Canto y respuesta",t:"Trenza de tresillos",r:"Ondas del gong"});Object.assign(Zr,$d);function Yr(r,e){return r.phrases[r.phrases.findLastIndex(t=>e>=t[0])]||r.phrases[0]}var dg={a:51,V:50,H:51,L:59,S:52,P:53,B:54,A:50,X:55,C:56,G:57,D:53,K:50,O:54,N:57,R:54,W:52,Z:58,Q:56,J:50,T:52,U:55,Y:58,I:50,M:57,E:50,F:53};function qr(r,e,t=0){let n=Math.max(0,Math.min((r.tones.length>>2)-1,Math.round(e*75)));return r.tones[4*n+t]/255}function pg(r,e,t){if(r.timings||(r.timings=new Map),r.timings.has(e))return r.timings.get(e);let n=r.bpm/60,i=e*4/n,a=t/n,s=[0];for(let o=1;o<8;o++){let c=a*o/8,l=c,h=.15;for(let u=-4;u<=4;u++){let d=u/75,p=qr(r,i+c+d,3)-.021*u*u;p>h&&(h=p,l=c+d)}s.push(l*n)}return r.timings.set(e,s),s}function tp(r,e,t,n,i="",a=!1){let s=r.clockT,o=s*yt,c=Math.floor(o/4),l=o%4,[h,u,d,p]=Yr(e,o);if(!i){let F=e.phrases[Math.max(0,e.phrases.indexOf(Yr(e,o))-1)][1],G=Yt((o-h)/1.4);return[r.gold,r.ice,r.flame]=$o[u].map((ie,pe)=>ie.map((ae,_e)=>$o[F][pe][_e]*(1-G)+ae*G)),e.id===4?{...ep(r,e,pn(t,s),n,a,h,p),title:d}:{...Gd(r,e,pn(t,s),n,a,h,p),title:d}}let m=p.length===8||p.length===4&&e.phrases[e.phrases.indexOf(Yr(e,o))+1]?.[0]-h===16?4:8,_=i||p[Math.floor((o-h)/m)%p.length],f=pn(t,s),[g,v,x,y,T,w]=f,N=qr(e,s),E=qr(e,s,1),D=qr(e,s,2),H=qr(e,s,3),W=[0,.25,.5,1].map(F=>Math.round(qr(e,s-F/yt)*15)),z=e.ends[c],K=z?z[0]*yt-c*4:4,k=Yt(l/Math.max(2.85,K)),Z=Math.min(15,Math.floor(k*16)),Q=[1,15,7,9][c>>1&3],ee=e.id===0?pg(e,c,K).findLastIndex(F=>l>=F):Math.min(7,Math.floor(k*8)),te=Math.floor(l*2),ge=Math.floor(o*2),xe=0,Me=1,Ae=w<.28&&g<.19;for(let F=Math.max(0,c-1);F<=c;F++){let G=e.ends[F];if(!G)continue;let ie=s-G[0],pe=G[1],ae=e.id===0?pe>=.5||pe>=.39&&F%2===1:e.id===1?pe>.64&&(F%2===1||pe>.8):pe>.68&&(F%2===1||pe>.84);if(Ae&&e.id!==0&&F%4!==3&&(ae=!1),!!ae)if(ie>=0){let _e=e.id===1?.147:.106,ve=a?.29:"aHLGPABFJ".includes(_)?.042:.147,Ce=Yt((ie-_e)/ve);xe=Math.max(xe,1-Ce*Ce*(3-2*Ce))}else ie>-.084&&(Me=a?.91:.64)}let re=(o-h)/yt;(_==="K"||o>=32&&h%32===0&&w>.49)&&(xe=Math.max(xe,Yt(1-Math.max(0,re-.13)/(a?.36:.17)))),w<.055&&E<.055&&(xe=0);let ue=Yt((w*.88+g*.22+E*.4)*1.12),le=Yt((e.duration-s)/2.5)*Math.max(xe,Yt(w*3.1+E*1.25+.045)),we=.5+.5*Yt(f[6]+f[8]),Ie=.5+.5*Yt(f[11]+f[13]),M=Yt(.71*v+.37*T+.49*D),S=a?.58:1,B=a?.48*xe:xe,I=dg[_],b=W[0],A=Math.floor(o*(e.id===2?4:2)),O=.19+.53*ue+.23*D+.3*M;for(let F=0;F<16;F++){let G=F+8&15,ie=jr(G-A,8),pe=F+ge&1,ae=jr(F+c,8),_e=A+3*F&255;for(let ve=0;ve<2;ve++){let Ce=ve?Ie:we,De=ve?11:6,$e=1+Math.max(-.36,Math.min(.36,1.52*(f[De]-f[17-De]))),de=ve===(ge&1);for(let U=0;U<8;U++){let V=ve?8+U:7-U,Y=ve?U:7-U,ne=Math.abs(V-b),X=ne===0?1:ne===1?.35:V===W[1]?.56:V===W[2]?.28:V===W[3]?.12:0,ce=jr(V+(c%2?1:-1)*A+F,16),me=(V*7+F*3+A&15)<2,Ue=c&1?15-V:V,je=Y+F+ve*3&7;for(let R=0;R<8;R++){let Te=0,Ne=R===4,tt=F*128+R*16+ve*8+U,Re=R+(c%2?U:7-U)+ve*3&7,rt=ee>=R,at=ee===R,Lt=[g,f[De+2],E,y,D,x,v,f[De+3]][R],an=.35+.44*Lt+.38*Ce+.27*M;switch(_){case"V":Te=X*(Ne?1.38:R===2||R===5?.96:.44)*(.43+E+.51*D)+(R===0?.12+.25*E:0)+(R===3&&U===(b&7)?.57*D:0);break;case"a":{let Ln=jr((V-(c&1?15:0))*Q,16);Te=Ln<=Z?Ln===Z?1.13:.46+.38*Lt:0;break}case"H":Te=rt?(at?.96:.53+.31*Lt)+.21*X:0;break;case"L":Te=(c%2?15-G:G)<=ee*2+1?.35+.48*an:Ne&&U===b%8?.62:0;break;case"S":Te=de?(je<4?.81:.06)*(Ne||R===(ge&7)?1.36:.73):X*(R%2?.83:.44);break;case"P":Te=ee>=Re?.53+.38*D+.39*+(ee===Re):0;break;case"B":Te=U<=ee?.39+.52*Lt+.24*+(ve===pe):X*.23;break;case"A":Te=Ue<=2*ee+1?.41+.51*an:0;break;case"X":Te=ce<4?.83:jr(15-V-A+F,16)<3?.58:Ne&&X?.78:.016;break;case"C":Te=ie<=2?.83-ie*.2:Ne&&me?.8:R===0?.18:0;break;case"G":Te=(R*5+V*3+F&7)<=ee?.42+.52*an:0;break;case"D":Te=(V+F+ge+R&3)<2?.64+.32*Lt:0;break;case"K":Te=.13+.63*v+.58*D+.27*T+.11*Number(de);break;case"O":Te=Ne||R===5?.28+.89*X+.22*E:R===2||R===1?.11+.47*E:0;break;case"N":Te=Ne?.26+.78*X+.38*Number(me):R===7?.13+.42*E:R===3&&U===ee?.39:0;break;case"R":Te=R===2||R===5||Ne?.35+.54*Math.cos((ae-o)*.7854)**4:Re<=ee?.34:0;break;case"W":Te=ve===(c+F&1)?U<=ee?.86:.22:(.05+.56*X)*(R%2);break;case"Z":Te=Ne||R===6||R===0?.33+.66*+((U+F+te&3)===0):R===2?.8*D:0;break;case"Q":Te=R===7||R===2||R===5?.18+.92*Math.exp(-jr(o-F*.25,2)*2.65):Ne?.4+.32*E:.12*g;break;case"J":Te=(U+2*F)%8<=ee?.36+.56*Lt+.19*Number(de):.045;break;case"T":Te=(R+ve+F&1)===(ge&1)?.44+.42*an:Ne&&me?.6:0;break;case"U":Te=X*(Ne?1.4:R%2?.8:.45)+(R+F+V+te&7?0:.35);break;case"Y":Te=(V+F&7)===(b&7)?1.18:(R===2||Ne)&&(U+A&3)===0?.6:.026;break;case"I":Te=_e>>R&1?(.35+.64*Lt)*(U+_e&1?.6:1):.025;break;case"M":Te=((V^F^A^R)&7)<3?.79:0;break;case"E":Te=U<Math.ceil(Lt*8)?U===0?.94:.48+.38*an:.013;break;case"F":Te=((R^V^F)&7)<=ee?.58+.42*Lt:0;break}if(e.id===0){let Ln=W[F>>1&3],cr=Ne||R===2||R===5;Te>0&&cr&&(Te*=.69+.67*X+.72*E*+(Ln===V)),_==="V"&&Ne&&V===b&&(Te+=.34*H),_==="V"&&Ne&&V===Ln&&(Te+=.58*E)}else e.id===1?Te*=.85+.22*Math.cos(Math.PI*.5*(o-F*.25)+ve*Math.PI)+.24*E:_!=="U"&&_!=="O"&&(Te*=.74+.28*+((R&1)===(A+F&1))+.23*T);let pi=Te*an*O*$e*Me;n[tt]=Math.round(255*Yt(le*(B+(1-B)*Math.min(.87,pi*S*.74))))}}}}let P=e.phrases[Math.max(0,e.phrases.indexOf(Yr(e,o))-1)][1],q=Yt((o-h)/1.6);return[r.gold,r.ice,r.flame]=$o[u].map((F,G)=>F.map((ie,pe)=>$o[P][G][pe]*(1-q)+ie*q)),r.batuta=[o,E,D,B],r.arte[0]=N,r.show=[(.19+.55*ue+.23*M+.26*B)*S*le,.52,h,_==="L"||_==="C"?2:_==="H"||_==="B"?1:I%6],r.style[1]=e.id===1?.64:.43,r.grade[1]=a?.16:.225+.038*E+.042*B,r.grade[2]=Yt((e.duration-s)/2.4)*(.55+.45*Yt(s/.65)),{mode:I,code:_,title:d,full:B,step:ee,bar:c}}var Za=["Pregunta y respuesta","Ajedrez","Canon de estrellas","Lazo de ocho","Roset\xF3n","Contratiempo","Dos melod\xEDas","Arquer\xEDa","Espiral","Espejo roto","Noche","Trenza","Abanicos","Constelaciones","Diagonal","Acorde"],np=[[0,38],[4,16],[5,17],[8,0],[12,7],[16,13],[20,22],[24,18],[28,42],[32,34],[36,0],[40,14],[44,35],[48,7],[52,40],[56,3],[60,37],[64,6],[68,41],[72,9],[76,43],[80,16],[81,35],[84,36],[88,39],[92,34],[96,21],[100,5],[104,12],[108,47],[112,16],[113,20],[116,4],[120,13],[124,42],[128,38],[132,2],[136,1],[140,46],[144,22],[148,37],[152,14],[156,48],[160,3],[164,23],[168,6],[172,41],[176,9],[180,44],[184,15],[188,34],[192,10],[200,4],[204,26],[208,30],[212,13],[216,2],[220,28],[224,24],[228,25],[232,12],[236,42],[240,11],[244,39],[248,8],[252,45],[256,34],[260,0],[264,23],[268,3],[272,14],[276,40],[280,1],[284,43],[288,11],[292,49],[296,8],[300,37],[304,5],[308,26],[312,2],[316,47],[320,4],[324,27],[328,6],[332,46],[336,12],[340,44],[344,13],[348,42],[352,34],[356,17],[360,27],[364,7],[368,9],[372,38],[376,14],[380,36],[384,28],[388,1],[392,5],[396,41],[400,8],[404,19],[408,3],[412,35],[416,34],[420,29],[424,12],[428,47],[432,15],[436,49],[440,11],[444,45],[448,16],[449,22],[452,10],[456,4],[464,13],[468,26],[472,7],[476,21],[480,6],[484,27],[488,0],[492,40],[496,30],[500,8],[504,14],[508,42],[512,34],[516,35],[520,36],[524,49],[528,5],[532,31],[536,1],[540,41],[544,3],[548,38],[552,6],[556,39],[560,4],[564,46],[568,8],[572,45],[576,22],[580,9],[584,12],[588,44],[592,0],[596,14],[600,15],[604,43],[608,34],[612,37],[616,1],[620,40],[624,5],[628,48],[632,7],[636,42],[640,16],[641,35],[644,17],[648,20],[652,8],[656,6],[660,36],[664,0],[668,47],[672,3],[676,49],[680,14],[684,43],[688,12],[692,39],[696,15],[700,34],[704,10],[712,13],[716,29],[720,4],[728,7],[732,42],[736,34],[740,2],[744,19],[748,18],[752,0],[756,30],[760,13],[764,22],[768,4]],ir=r=>Math.min(1,Math.max(0,r)),Fe=(r,e)=>(r%e+e)%e,fh=[0,5,2,7,4,1,6,3];var fg=[[4,1,7,3],[6,1,0,4],[4,2,0,6],[6,3,5,0],[5,4,3,2],[1,0,7,2],[4,7,5,1],[7,4,0,3],[6,5,3,1],[1,6,2,5],[4,2,5,3],[6,7,0,1],[3,4,1,5],[2,4,5,7],[1,7,3,4],[6,4,1,5]],mg=[1,2,1,2,1,2,1,1,2,1,.5,2,1,.5,2,1];function ip(r,e,t,n,i,a,s,o){let c=1-(e&1),l=t===c,h=l?1:0,u=n+(t?8:0),d=Fe(e,8),p=Fe(e+i,8),m=Fe(e+3*t+a,8),_=Fe(n-(l?d:7-d),8),f=Fe(n*3+t*5+e*3+i,8)<3,g=0,v=0,x=0,y=0;switch(r){case 0:g=l?Fe(n-fh[e>>1&7],8)<3+a%3?1.22:.018:0,v=l?0:Fe(n+fh[e-1>>1&7],8)<3?.84:0,x=l&&Fe(n+a,4)==1?.66:0,y=e%4===3&&n<3?.77:0;break;case 1:g=(u+t+p)%2?.018:1,v=1-g,x=f?.52:0,y=Fe(i-e,4)==0?.72:0;break;case 2:if(e<4){g=l?1.54:0;break}g=(Fe(e-(i>>1),2)==t?1.26:0)*(e<6||f?1:.22),v=e>5&&Fe(e+i,4)==t?.84:0,x=l&&e%4==3?.6:0,y=e>=7&&n==p?.72:0;break;case 3:g=f?1.21:.02,v=Fe(n+2*t-e,4)<2?.88:0,x=l&&n<4?.55:0,y=d==3||d==7?.65:0;break;case 4:g=Fe(n+2*t+e,8)<(d<4?3:6)?1.08:.055,v=t==c&&n%2?.56:0,x=Fe(n+p,8)<3?.37:0,y=d==7?.77:0;break;case 5:g=(Fe(3*e+i+2*t,8)<3?1:.1)*(_<5?1:.16),v=l?0:.89,x=Fe(u+e*3,5)<2?1.06:0,y=(e&3)==2&&t==1?.8:0;break;case 6:{let T=Math.abs(n-(t?s:7-s));g=T<=1?1.34:.04,v=T>=5?.83:0,x=n===s||n===7-s?.75:.05,y=l&&f?.74:0;break}case 7:g=Fe(n+2*e+i+3*t,8)<4?1.03:.014,v=(n+t+e)%3===0?.81:0,x=Fe(i+e,3)==0?.82:0,y=l&&n>4?.66:0;break;case 8:{let T=Fe((t?15-n:n)-e*2-i,16);g=T<5?1.24:T<7?.32:0,v=T>8&&T<14?.85:0,x=f?.51:0,y=Fe(e,4)==0?.61:0;break}case 9:g=d<3?1:l?.03:1.04,v=d<3?.04:l?.89:0,x=d>3&&f?.94:0,y=d===7?1.02:0;break;case 10:g=l&&Fe(n+o+i,8)<2?.95:0,v=Fe(i+e,4)==0?.66:.03,x=l&&n<2?.37:0,y=0;break;case 11:g=(n+t*2+i+e)%3==0?1.16:.05,v=Fe(n-t*2-i+e,5)<2?.92:0,x=l&&f?.73:0,y=!l&&_<3?.9:0;break;case 12:g=n<=Fe(e+4*t,8)?1.07:.01,v=n>=7-p&&l?.94:0,x=n==7-d?.95:0,y=e%4==3?.69:0;break;case 13:g=Fe(fh[n]+i+t*3+o,8)<3?1.37:.012,v=Fe(n+i+e+t,5)===0?1.22:.01,x=n===s?.79:0,y=t==c&&p==3?.65:0;break;case 14:g=Fe(n+i*2+4*t-e,8)<4?1.04:0,v=Fe(n-i+t*2+e,8)<3?.96:0,x=(i+e)%4==t?.87:0,y=l&&d==7?.72:0;break;case 15:g=Fe(n+m,8)<(d%4==0?8:5)?.95:.07,v=Fe(e,4)==0?1:f?.71:.13,x=l?.85:.23,y=d%4==0||n==p?.86:.08;break}return[g,v,x,y]}function gg(r,e,t,n,i,a){let s=r*yt,o=mg[n],c=(s-a)*o,l=Math.floor(c+1e-6),h=c-l,u=Math.floor(s/4),d=ir(h/(i?.53:.17)),p=l==0?1:d*d*(3-2*d),m=pn(e,r),_=pn(e,Math.max(0,r-.11)),f=pn(e,Math.min(e.length/2400,(a+(l+.24)/o)/yt)),g=Math.floor(19*f[10]+11*f[15]+f[4]*9+u),v=fg[n];t.fill(0);for(let x=0;x<2;x++){let y=6+5*x,T=m[y],w=m[y+1],N=m[y+2],E=m[y+3],D=f[y+4],H=Math.floor(ir(D*1.14)*7),W=ir((T-_[y])*3+.73*m[4]),z=1+Math.min(.38,Math.max(-.38,2.1*(T-m[17-y]))),K=[.37+m[1]*.83+w*.44,.47+.93*N+.32*m[0],.46+.76*E+.61*W,.46+.75*N+.43*E,.63+.55*E+.42*W,.51+.6*N+.36*m[2],.4+.57*N+.6*w,.44+.72*T+.47*m[1]];for(let k=0;k<16;k++)for(let Z=0;Z<8;Z++){let Q=k%8,ee=k>=8,te=ip(n,l,x,Z,Q,u,H,g),ge=p<1?ip(n,l-1,x,Z,Q,u,H,g):te;for(let xe=0;xe<4;xe++){let Me=v[xe],Ae=ge[xe]+(te[xe]-ge[xe])*p;if(Ae<=0)continue;let re=1+.22*Math.cos((Z-H)*.93),ue=n==2&&l<4?1:ee?.66+.19*Math.cos(.7854*(Q+l)):1,le=Ae*K[Me]*z*re*ue;i&&(le=.56*le+.07),t[k*128+Me*16+x*8+Z]=Math.min(255,Math.round(le*133))}}}return n}var el=["Una por hilera","Diagonal ascendente","Diagonal descendente","Zigzag","Aspas","Espejo alterno","Seno","Pasos coprimos","Fibonacci","C\xF3digo Gray","P\xE9ndulo","Dos voces","Serpiente","Ondas desde el centro","Melod\xEDa","Escalera de acordes"];Za.push(...el);var mh=r=>15-Math.abs(15-Fe(r,30)),vg=[0,1,1,2,3,5,8,13,5,2,7,9,0,9,9,2];function _g(r,e,t,n,i=!1,a={}){n.fill(0);let s=a.step??1,o=a.slot??11,c=e*(a.rate??1),l=Math.floor(c+1e-6),h=c-l,u=Math.round(7.5*(t[10]+t[15])),d=.27*t[1]+.12*t[4]+.17*t[0],p=i?.76:.99;for(let m=0;m<16;m++){let v=function(y,T=1){let w=Fe(Math.round(y),16),N=w<8?7-w:w,E=w<8?6:11,D=.67+.47*t[E]+.22*t[E+3],H=m*128+64+N;n[H]=Math.max(n[H],Math.min(255,Math.round(204*D*g*T)))},_=m*s,f=.5+.5*Math.cos(Math.PI*(m*.133-c*.5)),g=p*(.73+d+.16*f),x=o-11;switch(r){case 16:v(o);break;case 17:v(4+x+_+l);break;case 18:v(12+x-_-l);break;case 19:v(mh(_*2+l+x));break;case 20:v(_+l+x),v(15-_-l-x,.76);break;case 21:v((m+l)%2?15-o:o);break;case 22:v(7.5+7*Math.sin((_-l+x)*Math.PI/8));break;case 23:v(o+[3,5,7,11][l>>2&3]*_+l);break;case 24:v(vg[_+l&15]+x);break;case 25:{let y=_+l&15;v((y^y>>1)+x);break}case 26:v(7.5+7.5*Math.sin(l*Math.PI/6+_*.29));break;case 27:v(7-Fe(l+_+x,8),.6+.5*t[6]),v(8+Fe(_-l-x,8),.6+.5*t[11]);break;case 28:v(mh(_+2*l+x));break;case 29:v(7-Fe(_-l,8)),v(8+Fe(_-l,8));break;case 30:v(u+_+x);break;case 31:for(let y=0;y<3;y++)v(l+_+y*(l%2?5:3)+x,1-y*.21);break}}return r}var gh=["Tutti \xB7 ocho capas","Escalera hacia el fondo","Escalera de regreso","Ida y vuelta","Oleadas de arcos","Carreras enfrentadas","Canon lateral","Bloques alternos","Construir capa a capa","Apertura en abanico","Anillos conc\xE9ntricos","Cascada de cristal","Polirritmo 3 contra 4","Trenes de estrellas","Pulsos en rombos","Gran acorde"];Za.push("Mi dibujo","Sin corriente",...gh);var Li=(r,e)=>Math.exp(-Fe(r,16)/e);function xg(r,e,t,n,i,a){let s=e*(a.rate??1),o=Math.floor(s+1e-5),c=a.step??1,[l,h,u,d,p,m]=t,_=ir(.94*h+.37*l+.4*p),f=ir(.81*p+.42*d),g=.42+.42*m+.11*u,v=.12+.8*_,x=[.44+.65*_,.38+.77*u,.34+.63*u+.32*f,.36+.6*d,.62+.41*f,.34+.73*u,.38+.44*l+.41*d,.44+.65*h],y=s*(r===37?8:4),T=Math.floor(y),w=y-T,N=Math.round(6*(t[10]+t[15]));n.fill(0);for(let E=0;E<16;E++){let D=Fe(T-E,16),H=Fe(T+E,16),W=r===36||r===37&&o>>1&1?H:D,z=Li(W+w,.98),K=Li(W+w+8,1.42),k=.5+.5*Math.cos((E-s*2)*Math.PI/4),Z=Fe(E*c,16),Q=W<8?1:0,ee=Fe(Math.floor(2*s)-E,8);for(let te=0;te<2;te++){let ge=6+5*te,xe=1+Math.max(-.32,Math.min(.32,1.42*(t[ge]-t[17-ge]))),Me=te===(o&1),Ae=.7+.31*t[ge+2]+.32*t[ge+3];for(let re=0;re<8;re++){let ue=te?8+re:7-re,le=Fe(ue-(a.slot??11),16),we=ue===Fe((a.slot??11)+(r===47?o>>1:0),16),Ie=Fe(le-3*Z-Math.floor(s*2),16)<2;for(let M=0;M<8;M++){let S=M===4,B=M*16+te*8+re,I=0;switch(r){case 34:I=(.09+.92*v*v+.18*u)*(.76+.22*Number(Me)+.1*d);break;case 35:case 36:case 37:S?I=we?Q*(.73+1.18*z):0:M===0||M===6?I=.095+.18*v+z*.87+K*.5:M===1||M===3?I=(Q*(re<=(W&7)?.44:0)+.33*K)*Ae:M===5&&(I=.38*(1-Q)*f);break;case 38:I=k**3*(.35+.64*v)+.06+(S&&Ie?.73:0);break;case 39:{let b=Li((te?H:D)+w,1.95);I=(S&&re===(o+E&7)?.72:.034)+b*(M%2?.87:.65)+.39*f*Number(Me&&M===5);break}case 40:I=(M===(Z+o&7)?.79:0)+(.05+.64*Li(2*s-E,2.1))*(re<=(o+E&7)?1:.28);break;case 41:I=E+o&1?M%2?.83:.025:M%2?.025:.93,I*=.44+.72*(M%2?f:v);break;case 42:I=(M<=ee?.26+.52*v:0)+(M===ee?.43:0);break;case 43:I=(re<=mh(2*s+te*5-E)*.52?.24+.67*_:0)+Number(M===0||S)*(.11+.47*k);break;case 44:I=.037+Li(4*s-2*E,2.49)*(.86+.35*v)+(S&&Ie?.56:0);break;case 45:I=.023+.72*Li(y+E-M,1.93)+(re===(E+o&7)&&S?.89:0);break;case 46:{let b=Fe((te?3:4)*s/4-E*.125,1);I=(.06+Math.exp(-b*5))*(M%2===te?.89:.19)+(S&&Ie?.62:0);break}case 47:I=S?we?1.32*(.11+z+K):re===(o+E&7)?.42:0:M===0||M===7?.13+.58*(te?z:K):M===2?.37*v:0;break;case 48:I=Fe(re+Z-Math.floor(s*2),8)<3?.63+.35*f:.015,I*=M===(o+N&7)?1.45:.66;break;case 49:I=.06+.75*_*_+ +((M+E+o&3)===0)*.62+Number(S&&Ie)*.41;break}I>0&&(n[128*E+B]=Math.min(255,Math.round((i?.62*I+.062:I)*x[M]*g*xe*203)))}}}}return r}function rp(r,e){let t=e>=16&&e<=32,n=e>=34,i=ir(.9*r.music[1]+.45*r.treble[0]+.18*r.music[0]);return e>=50?[e,1.62,1,i]:[e,t?2.75:n?1.52:1.75,t?.56:n?1.16:1,i]}function ap(r,e,t,n=-1,i=!1,a={}){let s=r*yt,o=np.findLastIndex(([f])=>f<=s+1e-6),[c,l]=n<0?np[o]:[0,n],h=s-c,u=pn(e,r);if(l>=34)xg(l,h,u,t,i,a);else if(l>=16){if(_g(l,h,u,t,i,a),n<0&&l!==16){let f=(Math.floor(c/4)+l)%4;for(let g=0;g<16;g++){let v=Li(h*4-g,2.32),x=Li(h*4+g,1.76);for(let y=0;y<2;y++)for(let T=0;T<8;T++){let w=g*128+y*8+T,N=Fe(T+g+y*3-Math.floor(2*h),8),E=6+5*y,D=(i?83:125)*(.38+.5*u[5]+.24*u[E]);t[w]=D*(.11+.38*u[1]+.47*v),t[w+16*(1+f%3)]=D*(N<3?.32+.35*u[E+2]+.26*x:0),t[w+16*(f>1?7:6)]=D*(.62*x+.46*u[4]*+(y===(Math.floor(h*2)&1)))}}}}else gg(r,e,t,l,i,c);let d=n<0&&l!==16&&s>=32&&s<704&&Fe(s,16)<.6,p=n<0&&s>750?ir(.025+u[5]*2.05+u[2]*.8):1,m=i?.54:1,_=d?Math.exp(-Fe(s,16)*5)*(.21+.59*u[1]+.43*u[4])*m:0;for(let f=0;f<16;f++){let g=0;for(let v=128*f;v<128*f+128;v++)(d||p<1)&&(t[v]=Math.round(p*Math.max(t[v],Math.min(255,_*178)))),g=Math.max(g,t[v]);if(g<35*p&&l!==16){let v=l>=35&&l<=37?0:4;t[128*f+16*v+(f+Math.floor(s)&15)]=Math.round(p*(55+u[2]*57))}}return l}var lt=r=>document.querySelector(r),An=new Uint8Array(256),vh=[],sp=[],yg=r=>r<8?7-r:r,op=(r,e)=>128*r+64+yg(e),lp="mil-arcos-iv.dibujo",tl=-1,cp=1,be={view:0,pattern:-1,options:{slot:11,step:1,rate:1},metal:1},hp=()=>be.view===2?[4.69,5.75,1.28,0,0,46,0]:[3.2,1.76,6.17,0,15,75,0];function up({activate:r,redraw:e,reset:t,message:n}){let i=lt("#ruta");i.add(new Option("Partitura original",-1)),gh.forEach((l,h)=>i.add(new Option(l,h+34)));for(let l=0;l<16;l++)lt("#paso").add(new Option(l===0?"Igual":"+"+l,l));lt("#paso").value=5,lt("#paso").onchange=e,lt("#planta").ontoggle=e,el.forEach((l,h)=>i.add(new Option(l,h+16))),i.add(new Option("Mi dibujo",32)),i.add(new Option("Sin corriente",33));let a=()=>{i.value=be.pattern,lt("#sky").hidden=be.pattern<16||be.pattern>=33,lt("#carriles").hidden=be.pattern<16||be.pattern===33||be.pattern===32,lt("#paso").disabled=be.pattern>=34&&![35,36,37,47].includes(be.pattern),lt("#mapname").textContent=el[be.pattern-16]||"Mi dibujo",lt("#slotval").textContent=be.options.slot+1+" / 16",sp.forEach((l,h)=>l.setAttribute("aria-pressed",String(h===be.options.slot)));for(let[l,h]of[["fila",16],["diagonal",17],["oscuro",33],["bloque",34],["escalera",35]])lt("#"+l).setAttribute("aria-pressed",String(be.pattern===h));lt("#cerca").setAttribute("aria-pressed",String(be.view===2)),e()},s=(l,h=1)=>{if(l===-1){t();return}be.view=r(h),be.pattern=l,a()};be.reset=()=>{be.view=0,be.pattern=-1,a()},be.detail=()=>{be.options.slot=11,s(16,2)},lt("#normal").onclick=t,lt("#fila").onclick=()=>s(16),lt("#bloque").onclick=()=>s(34),lt("#escalera").onclick=()=>s(35),lt("#diagonal").onclick=()=>s(17),lt("#cerca").onclick=be.detail,lt("#oscuro").onclick=()=>s(33,be.view||2),i.onchange=()=>s(+i.value),lt("#vis").oninput=l=>{be.metal=+l.target.value/100,e()};for(let l=1;l<16;l++)lt("#salto").add(new Option(String(l),l));lt("#salto").onchange=l=>{be.options.step=+l.target.value,be.pattern===16?s(17):e()},lt("#ritmo").onchange=l=>{be.options.rate=+l.target.value,e()};for(let l=0;l<16;l++){let h=document.createElement("button");h.textContent=l+1,h.title="Estrella "+(l+1),h.onclick=()=>{be.options.slot=l,s(16)},sp.push(h),lt("#slots").append(h)}function o(l,h){if(!h||!h.dataset||!h.dataset.index)return;let u=+h.dataset.index;l.type==="pointerdown"&&(be.pattern!==32&&(An.fill(0),s(32)),tl=l.pointerId,cp=1-An[u],lt("#pasillo").setPointerCapture(l.pointerId)),l.pointerId===tl&&(An[u]=cp,e())}for(let l=15;l>=0;l--)for(let h=0;h<16;h++){let u=l*16+h,d=document.createElement("button");d.dataset.index=u,d.title="Puerta "+(l+1)+" \xB7 Estrella "+(h+1),d.setAttribute("aria-label",d.title),d.onpointerdown=p=>o(p,d),d.onclick=p=>{p.detail===0&&(be.pattern!==32&&(An.fill(0),s(32)),An[u]^=1,e())},vh[u]=d,lt("#pasillo").append(d)}lt("#pasillo").onpointermove=l=>{tl===l.pointerId&&o(l,document.elementFromPoint(l.clientX,l.clientY))},lt("#pasillo").onlostpointercapture=()=>tl=-1,lt("#vacio").onclick=()=>{An.fill(0),s(32)},lt("#girar").onclick=()=>{be.pattern!==32&&c();for(let l=0;l<16;l++)An.subarray(l*16,l*16+16).reverse();s(32)};function c(){vh.forEach((l,h)=>An[h]=Number(l.dataset.on||0))}lt("#guardar").onclick=()=>{try{be.pattern!==32&&c(),localStorage.setItem(lp,Array.from(An).join("")),n("Dibujo guardado en este navegador")}catch{n("El navegador no permite guardar el dibujo localmente")}},lt("#cargar").onclick=()=>{try{let l=localStorage.getItem(lp);if(!l||l.length!==256)return n("Todav\xEDa no hay ning\xFAn dibujo guardado");An.set(Array.from(l,Number)),s(32)}catch{n("El navegador no permite acceder al dibujo guardado")}},a()}function dp(r,e,t,n,i){let a=be.pattern,s=n?-1:a>=16?a:e;if(r.fila=rp(r,s),r.metal=be.metal,a>=16&&a!==32&&a!==33&&(r.style[3]=Number(lt("#paso").value)-5),n&&t.every(o=>o===0)&&(r.fila[0]=-2),s===33&&(r.fila[0]=-2,t.fill(0)),s===32){t.fill(0);for(let o=0;o<16;o++)for(let c=0;c<16;c++)An[o*16+c]&&(t[op(o,c)]=Math.min(255,154+63*r.music[1]+35*r.treble[0]))}if(i&&a>=16&&a!==33)for(let o=0;o<16;o++)for(let c=0;c<16;c++){let l=t[op(o,c)]/255,h=vh[o*16+c];h.dataset.on=l>0?1:0,h.style.setProperty("--on",String(.085+.915*Math.min(1,l*1.6)))}}var pp=`
uniform vec2 res;
uniform vec3 eye,front,rightV,upV;
uniform vec4 music,treble,show,style;
uniform vec3 gold,ice,flame;
uniform float lens,clockT;
uniform sampler2D stone,lace;
out vec4 fragColor;
uniform vec4 batuta,arte,canto;
#define beat batuta.x
#define tutti batuta.w
#define bass music.x
#define kick music.y
#define lead music.z
#define high music.w
#define fire treble.x
#define body treble.y
#define breath treble.z
#define powerL show.x
#define dance show.y
#define section show.z
#define waveMode show.w
const float S=6.4,H=10.12;
const float pi=3.14159265, TAU=6.2831853;
const vec2 LO=vec2(-13.,-20.)*S,HI=vec2(13.,21.)*S;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float hash(vec2 p){
vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
p3+=dot(p3,p3.yzx+33.33);
return fract((p3.x+p3.y)*p3.z);
}
float band(float x,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(x));}
float bulb(float x,float w,float aa){return band(x,max(w,.5*aa),aa)*min(1.,1.6*w/max(.0001,aa));}
float pulse(float x){return exp2(-abs(fract(x+.5)-.5)*12.);}
float stripe(float v){return abs(fract(v+.5)-.5);}
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float oct(vec2 p){p=abs(p);return max(max(p.x,p.y),dot(p,vec2(.70710678)));}
float star(vec2 p){p=abs(p);return min(max(p.x,p.y),dot(p,vec2(.70710678)));}
vec3 mist;
float cone;
vec4 rock(vec2 p,float fw){return textureLod(stone,p,log2(max(.001,fw)*900.));}
float delayP(vec2 id){
vec2 a=id-vec2(.5,.5);
if(waveMode<.5)return a.y-.30*a.x;
if(waveMode<1.5)return length(a*.85);
if(waveMode<2.5)return a.x+sin(beat*.27+a.y*.7)*1.1;
if(waveMode<3.5)return abs(a.y)+abs(a.x);
if(waveMode<4.5)return .7*(a.x-a.y);
return -a.y+.55*cos(a.x*2.+beat*.6);
}
vec4 lights(vec2 id){
float k=delayP(id);
float u=beat*.25-k*.084;
float w=.5+.5*cos(TAU*u);
float z=pulse(beat*.5-k*.153);
float c=pulse(beat*.25+k*.119);
float solo=sin(id.x*3.13+id.y*1.63+beat*1.57);
float m=mix(.22+.78*w*w,sat(.13+1.12*z+.24*c+.31*solo),dance);
return vec4(m,w,z,c);
}
vec3 mixLight(vec2 id,vec4 l){
float temp=sin(dot(id,vec2(1.7,-.5))+beat*.395);
return mix(gold,ice,smoothstep(.15,1.1,temp*.75+style.y*.56-.22+l.w*.38));
}
float distHit;
int kind;
vec3 normal=vec3(0.);
vec2 cell=vec2(0.);
float axisHit=0.;
void hit(float t,int k,vec3 n,vec2 id,float ax){
if(t>.00005 && t<distHit){
distHit=t;kind=k;normal=n;cell=id;axisHit=ax;
}
}
void column(vec3 o,vec3 d,vec2 id,float t0,float t1,float y0,float y1,float r,int k,float inv){
float b=-dot(o.xz,d.xz)*inv;
vec2 v=o.xz+b*d.xz;
float h=(r*r-dot(v,v))*inv;
if(h<0.)return;
float root=sqrt(h),ti=b-root,te=b+root;
float ty0=(y0-o.y)/d.y,ty1=(y1-o.y)/d.y;
float t=max(ti,min(ty0,ty1));
if(t>t1||t<t0-.001||t>min(te,max(ty0,ty1)))return;
vec3 n=ti>=min(ty0,ty1)?vec3((o.x+ti*d.x)/r,0.,(o.z+ti*d.z)/r):vec3(0.,-sign(d.y),0.);
hit(t,k,n,id,0.);
}
void pillar(vec3 o,vec3 d,vec2 id,float t0,float t1,float radius,float bottom,float top){
vec3 a=(vec3(-radius,bottom,-radius)-o)/d,b=(vec3(radius,top,radius)-o)/d;
vec3 l=min(a,b),u=max(a,b);
float t=max(max(l.x,l.z),l.y);
if(t<=min(min(u.x,u.z),u.y) && t<=t1 && t>=t0-.001)
hit(t,5,-sign(d)*step(vec3(t),l),id,0.);
}
void vault(vec3 o,vec3 d,vec2 id,float axis,float t0,float t1){
float ne=(-sign(d.z)*.433-o.z)/d.z,ex=(sign(d.z)*.433-o.z)/d.z;
float a=max(ne,t0),b=min(ex,min(t1,distHit));
if(b<a)return;
vec2 u=o.xy+a*d.xy,v=o.xy+b*d.xy;
if(max(u.y,v.y)<3.50)return;
vec3 n=vec3(0.,0.,-sign(d.z));
float best=1e5;
int m=0;
for(int it=0;it<2;it++){
float center=it==0?4.58:6.97;
float ri=it==0?2.56:2.545,ro=it==0?3.07:3.1;
float base=it==0?3.615:6.97;
if(max(u.y,v.y)<base || (it==0&&min(u.y,v.y)>7.66))continue;
vec2 p=u-vec2(0.,center);
float rr=dot(p,p);
if(u.y>=base && rr>=ri*ri && (it==1||rr<=ro*ro)){
if(a<best){best=a;m=it+3;}
break;
}
vec2 vel=d.xy;
float A=dot(vel,vel),B=dot(p,vel);
float t=-1.,sg=1.;
if(rr<ri*ri){t=(-B+sqrt(max(0.,B*B-A*(rr-ri*ri))))/A;sg=-1.;}
else if(it==0 && rr>ro*ro && B<0.){
float disc=B*B-A*(rr-ro*ro);
if(disc>=0.)t=(-B-sqrt(disc))/A;
}
if(t>=0.&&t+a<=b&&t+a<best&&u.y+t*d.y>=base-.0001){
best=a+t;m=3+it;n=vec3(normalize(p+vel*t)*sg,0.);
}
if(u.y<base&&v.y>base){
float tb=(base-u.y)/d.y;
vec2 q=p+tb*vel;
if(dot(q,q)>=ri*ri && (it==1||dot(q,q)<=ro*ro)&&tb+a<best){
best=tb+a;m=it+3;n=vec3(0.,-1.,0.);
}
}
}
if(m>0)hit(best,m,axis<.5?n:n.zyx,id,axis);
}
uniform vec4 manualL,manualH,gain,gainH,marble,finish;
uniform vec2 wings,zones;
uniform sampler2D partes;
uniform vec4 fila;
float gate(int layer,vec2 id,float side,float sector){
int h=side>=0.?1:0;
int i=clamp(int(floor(sector)),0,7);
if((int(zones[h])&(1<<i))==0)return 0.;
bool horizontal=fract(id.x)>.25;
float row=horizontal?id.y:id.x;
float aisle=horizontal?floor(id.x):floor(id.y);
int group=int(mod(row+3.*aisle,8.))+(horizontal?0:8);
if(fila.x< -1.5)return 0.;
int mode=int(fila.x);
int key=8*h+i;
float lane=aisle+(horizontal?0.:5.);
float depth=horizontal?-row:row;
if(mode>=50){
vec2 grid=floor(id);
float x=grid.x,z=grid.y;
float groupId=x;
if(mode==51)groupId=0.;
if(mode==59)groupId=mod(floor((x+12.)*16./25.)-8.,16.);
if(mode==52)groupId=horizontal?2.*x:2.*z+1.;
if(mode==53)groupId=x+z;
if(mode==54)groupId=abs(x)+abs(z);
if(mode==55)groupId=x-z;
if(mode==56)groupId=aisle;
if(mode==57)groupId=mod(x,4.)+4.*mod(z,4.);
if(mode==58)groupId=floor(length(grid));
group=int(mod(groupId,16.));
}else if(mode>=16){
float g=depth;
if(mode<=31||mode==35||mode==36||mode==37||mode==47){
if(layer==4){
int pos=h==0?7-i:8+i;
pos=int(mod(float(pos)-(5.+style.w)*lane,16.));
key=pos<8?7-pos:pos;
}else if(mode<=31)g+=lane*2.;
}
if(mode==35||mode==36||mode==37||mode==47)g+=2.*lane;
if(mode==38||mode==39||mode==45||mode==46)g+=lane;
if(mode==40)g=lane;
if(mode==41)g=floor(depth*.5)+lane;
if(mode==42||mode==43||mode==49)g+=abs(aisle);
if(mode==44)g=floor(length(id-vec2(.5,.5)));
if(mode==48)g=abs(depth)+abs(aisle);
group=int(mod(g,16.));
}
float level=texelFetch(partes,ivec2(16*layer+key,group),0).r*1.9173;
float fix=layer<4?manualL[layer]:manualH[layer-4];
float volume=layer<4?gain[layer]:gainH[layer-4];
float energy=mix(.48+.62*powerL+.15*lead,1.52,tutti);
return wings[h]*volume*(fix<0.?level*energy:fix);
}
uniform sampler2D circuito;
uniform float metal;
const float COLR=.329, SOCKET=.346, BULB=.361, SPAN=.485;
const float TURN=1.04719755;
vec2 starNode(float k){
float a=k*TAU/16.;
return vec2(cos(a),sin(a))*mix(.144,.088,mod(k,2.));
}
float segDist(vec2 x,vec2 a,vec2 b){
vec2 ba=b-a;
return length(x-a-ba*sat(dot(x-a,ba)/dot(ba,ba)));
}
vec3 ledFrame=vec3(0.);
vec3 cableFrame=vec3(0.);
float ledPart=0.;
float columnGate(float k,float row,float panel,vec2 g){
if(fila.x< -1.5||fila.x==32.)return 0.;
float x=mod(k+panel*3.+row*2.+g.x+g.y,16.);
float diff=abs(x-canto.x);
float trail=abs(mod(x-canto.y+8.,16.)-8.);
float a=step(min(diff,16.-diff),1.1);
float b=step(trail,1.1);
float buildup=step(mod(k+row+panel+g.x,16.),canto.z);
float v=max(.77*a+.52*b,.39*buildup)*(.68+.57*batuta.z+.44*batuta.y);
if(fila.x<50.)v=gate(int(mod(row+panel,8.)),g,k<8.?-1.:1.,mod(k,8.));
return arte.y*mix(v,1.43,tutti)*(treble.w>.5?.54:1.);
}
vec3 bulbColor(float k,float row,float panel,vec2 g){
float ch=mod(floor(k*.25)+panel+row+g.x,4.);
vec3 col=mix(gold,ice,step(2.,ch));
return mix(col,vec3(1.,.839,.55),.15+.16*tutti);
}
void columnLED(vec3 o,vec3 d,vec2 id,float ta,float tb,float inv){
float t=-dot(o.xz,d.xz)*inv;
vec2 closest=o.xz+t*d.xz;
float r2=dot(closest,closest);
if(r2>.378*.378||t<0.)return;
float tp=t-sqrt(max(.0,(BULB*BULB-r2)*inv));
if(tp>12.||tp<ta-.15||tp>tb+.16||tp>distHit+.16)return;
vec3 m=o+tp*d;
if(m.y<.51||m.y>2.91)return;
float theta=atan(m.z,m.x);
float panel=floor(theta/TURN+.5),row=floor((m.y-.492)/SPAN);
vec2 p=vec2((theta-panel*TURN)*COLR,m.y-.492-(row+.5)*SPAN);
float q=length(p);
if(q>.215)return;
float base=floor(atan(p.y,p.x)*16./TAU+.5);
for(int j=-2;j<=2;j++){
float k=mod(base+float(j),16.);
vec2 node=starNode(k);
float phi=panel*TURN+node.x/COLR;
vec3 axial=vec3(cos(phi),0.,sin(phi));
vec3 center=axial*BULB+vec3(0.,.492+(row+.5)*SPAN+node.y,0.);
vec3 off=o-center;
float proj=-dot(off,d);
vec3 v=off+proj*d;
float dist=dot(v,v),R=.0156;
if(dist<R*R){
float ts=proj-sqrt(R*R-dist);
if(ts<distHit&&ts>ta&&ts<tb){
vec3 n=(off+ts*d)/R;
hit(ts,9,n,id,0.);
ledFrame=vec3(k,row,panel);
ledPart=0.;cableFrame=axial;
}
}
vec3 q0=off-axial*dot(off,axial),dq=d-axial*dot(d,axial);
float q2=max(.00001,dot(dq,dq));
float h=-dot(q0,dq)/q2;
vec3 radial=q0+h*dq;
float root=(.0125*.0125-dot(radial,radial))/q2;
if(root<=0.)continue;
float ts=h-sqrt(root);
float height=dot(off+ts*d,axial);
if(ts>ta&&ts<min(tb,distHit)&&height>=-.0325&&height<=-.007){
hit(ts,9,normalize(q0+ts*dq),id,0.);
ledPart=-height;ledFrame=vec3(k,row,panel);
cableFrame=axial;
}
}
}
vec3 shadeLED(vec3 d){
vec3 n=normal;
float k=ledFrame.x,row=ledFrame.y,panel=ledFrame.z;
float power=columnGate(k,row,panel,cell);
vec3 tint=bulbColor(k,row,panel,cell);
float incidence=sat(-dot(n,d)),fres=pow(1.-incidence,2.65);
vec3 lightDir=normalize(vec3(.62,.85,.39));
float highlight=pow(sat(dot(reflect(d,n),lightDir)),24.);
float rim=pow(sat(dot(reflect(d,n),normalize(vec3(-.8,.4,-.23)))),14.);
if(ledPart>.001){
float threads=.52+.43*cos(ledPart*1310.);
vec3 brass=vec3(.58,.29,.061)*(.34+.86*sat(dot(lightDir,n)))*threads;
if(ledPart>.026||ledPart<.014)brass=vec3(.045,.037,.031);
return brass+vec3(.57,.48,.35)*highlight+tint*.29*power;
}
vec3 right=vec3(-cableFrame.z,0.,cableFrame.x);
vec3 chip=-cableFrame*.32;
float h=dot(chip-n,d);
vec3 diff=chip-n-h*d;
vec2 lensPt=vec2(dot(diff,right),diff.y);
float led=band(lensPt.x,.30,.055)*band(lensPt.y,.245,.052)*step(length(diff),.54);
float pin=bulb(abs(lensPt.x)-.24,.043,.045)*band(lensPt.y,.53,.04);
float spec=pow(sat(1.-abs(n.y-.56)*14.),3.);
vec3 metalSide=vec3(.4,.27,.12)*(led*.94+pin*.57);
vec3 c=mix(vec3(.058,.049,.043)+metalSide,vec3(.44,.55,.68),fres);
c+=vec3(.89,.97,1.)*(highlight*1.38+rim*.58+.14*spec)+.049*(1.+n.y);
float core=.31+.76*incidence+led;
c+=tint*power*(1.5+3.1*core)+vec3(1.,.94,.76)*power*(led*2.7+.61*pow(incidence,4.));
return c;
}
void wireColumn(float angle,float height,float fw,float range,vec2 g,inout vec3 albedo,inout vec3 emit,inout vec3 spec){
float panel=floor(angle/TURN+.5),row=floor((height-.492)/SPAN);
vec2 p=vec2((angle-panel*TURN)*COLR,height-.492-(row+.5)*SPAN);
float segment=floor(atan(p.y,p.x)*16./TAU);
float k=mod(segment,16.),next=mod(k+1.,16.);
vec2 a=starNode(k),b=starNode(next);
float nearest=length(p-a)<length(p-b)?k:next;
float delta=min(length(p-a),length(p-b));
float turn=.0038*cos(53.*p.y);
float spoke=segDist(p,vec2(0.,.144*sign(p.y)),vec2(0.,.245*sign(p.y)));
float mains=abs(abs(p.x)-TURN*COLR*.5+.011+turn);
float leadIn=max(abs(p.y),.142-abs(p.x));
float line=min(segDist(p,a,b),min(mains,min(leadIn,spoke)));
float width=max(.00035,fw*.75);
float jacket=bulb(line,.0055,width);
float seam=bulb(line-.0022,.00093,width*.67);
float conductor=bulb(abs(mains-.011),.0032,width);
float nod=bulb(delta,.014,width);
float shade=max(0.,1.-line/.013);
vec3 rubber=vec3(.022,.019,.016)+seam*vec3(.108,.105,.093);
float clip=band(abs(p.y)-.186,.006,width)*band(p.x,.011,width);
float metalness=clamp(metal,0.,1.4);
albedo*=1.-.55*shade*min(metalness,1.);
albedo=mix(albedo,rubber,min(1.,max(jacket,conductor)*metalness));
albedo=mix(albedo,vec3(.46,.25,.07),min(1.,clip+nod*.88));
spec+=jacket*vec3(.029,.031,.037)*seam;
float level=columnGate(nearest,row,panel,g);
vec3 tint=bulbColor(nearest,row,panel,g);
vec2 da=p-a,db=p-b;
vec2 glow=exp2(-3600.*vec2(dot(da,da),dot(db,db)));
emit=.92*(glow.x*bulbColor(k,row,panel,g)*columnGate(k,row,panel,g)
+glow.y*bulbColor(next,row,panel,g)*columnGate(next,row,panel,g));
emit+=tint*level*smoothstep(10.,12.5,range)*bulb(delta,.017,width)*5.;
}
vec3 archLED(float angle,float r,float width,float fw,vec2 id,bool upper,inout vec3 paint){
float pitch=width/8.;
float layer=clamp(floor(r/pitch),0.,7.);
float across=r-(layer+.5)*pitch;
float span=upper?1.570796:1.886;
float theta=angle/span;
float row=theta*64.+.5*mod(layer,2.);
float lengthStep=(upper?2.8:2.79)*span/64.;
float gap=(fract(row)-.5)*lengthStep;
float R=length(vec2(gap,across));
float aa=max(.00026,fw*.77);
float cable=bulb(across,.0047,aa)+.72*bulb(across-.008,.0025,aa);
float socket=bulb(R,.022,aa),lens=bulb(R,.0175,aa),core=bulb(R,.009,aa);
float zone=min(7.,floor(abs(theta)*8.));
float power=gate(int(layer),id,angle,zone);
float pos=angle<0.?7.-zone:8.+zone;
float melody=1.-smoothstep(.0,1.74,abs(pos-canto.x));
vec3 base=mix(gold,ice,step(3.5,layer));
vec3 tint=mix(base,vec3(1.,.864,.58),.12+.32*melody);
if(fila.x>=50.){
vec3 soloTone=gold.b>gold.r?vec3(1.,.4,.046):vec3(.09,.89,1.);
tint=mix(tint,soloTone,melody*.88*(1.-tutti));
power*=mix(1.,.86+melody*(.7+.45*canto.w),1.-tutti);
}
paint=mix(paint,vec3(.029,.023,.020),sat(cable*.96*metal));
paint=mix(paint,vec3(.27,.139,.04),sat(socket*.92*metal));
paint=mix(paint,vec3(.14,.155,.16)+.34*bulb(length(vec2(gap+.006,across-.006)),.004,aa),sat(lens));
float halo=exp2(-1630.*R*R);
return power*(tint*(lens*2.1+core*3.1+halo*.74)+vec3(.98,.89,.73)*core*(.65+.54*melody));
}
float passLight;
vec3 hoja(vec2 uv,vec2 id,int j,float rayLength,vec3 ray){
float fw=max(.0004,rayLength*cone);
float x=abs(uv.x),y=uv.y;
vec2 at=vec2(x,y-2.38)*200.;
ivec2 tile=ivec2(j%4,j/4)*ivec2(512,1024);
ivec2 tex=tile+ivec2(floor(at));
vec4 hw=texelFetch(circuito,tex,0);
vec2 center=floor(at)+round(hw.rg*255.)-128.;
vec2 dif=(at-center)*.005;
vec2 p=vec2(x,y-4.58);
float ang=abs(atan(p.x,p.y));
float lod=clamp(log2(200.*fw),0.,5.);
vec2 av=textureLod(circuito,(vec2(tile)+at)/2048.,lod).ba;
if(hw.r<.1&&av.x<.001&&av.y<.001)return vec3(0.);
float wire=smoothstep(.02,.84,av.x)*.81+av.x*.19;
float R=j==4?.0157:.0145;
vec2 q=dif/R;
vec3 v=vec3(ray.x*sign(uv.x),ray.y,ray.z);
float aa=clamp(fw/R,.016,1.25);
float dz=dot(q,v.xy);
float r2=max(0.,dot(q,q)-dz*dz);
float r=sqrt(r2);
float nearGlass=(1.-smoothstep(1.-aa*.58,1.+aa*.58,r))*(1.-smoothstep(1.71,2.2,length(q)));
vec3 normalG=normalize(vec3(q,0.)-v*(dz+sqrt(max(.00001,1.-r2))));
float ndv=sat(-dot(normalG,v));
float fres=.055+.88*pow(1.-ndv,2.7);
float farFade=smoothstep(.43,1.62,fw/R);
float glass=mix(nearGlass,av.y,farFade);
float cap=band(q.x,.42,aa*.42)*band(q.y-1.11,.36,aa*.42)*(1.-farFade);
float boot=band(q.x,.28,aa*.44)*band(q.y-1.48,.13,aa*.45)*(1.-farFade);
if(max(wire,max(glass,max(cap,boot)))<.001)return vec3(0.);
float relief=.29+.58*sqrt(sat(1.-sq(q.x/.48)));
float threads=.82+.17*cos(32.*q.y);
float facet=.45+.55*sat(dot(normalG,vec3(-.41,.84,.35)));
float window=pow(sat(dot(normalG,normalize(vec3(-.41,.72,-sign(v.z)*.59)))),44.);
float streak=pow(sat(dot(normalG,normalize(vec3(.69,.24,-sign(v.z)*.69)))),16.);
float rib=pow(sat(1.-abs(q.y-.31)*4.),6.)*.37;
vec3 ambient=vec3(.69,.54,.35)*(.44+.30*powerL)+ice*.22;
vec3 casing=vec3(.021,.017,.013)*(.67+.47*wire)+vec3(.022,.021,.017)*pow(wire,4.);
vec3 brass=vec3(.43,.236,.069)*relief*threads;
vec3 reflection=ambient*(.145+.11*facet+fres*.62)+vec3(.74,.87,1.)*(window*1.35+.32*streak+rib*.23);
float feed=bulb(abs(q.x)-.185,.029,aa*.48)*band(q.y-.27,.58,aa*.51);
float filament=bulb(q.y+.255-.087*cos(39.*q.x),.046,aa*.45)*band(q.x,.201,aa*.41);
vec3 cold=mix(casing*wire,brass,cap);
cold=mix(cold,vec3(.025,.018,.014),boot);
cold=mix(cold,reflection+vec3(.23,.095,.028)*(feed+filament),glass);
float occ=max(wire*.94,max(cap,boot));
occ=mix(occ,.59+.38*fres,glass);
float zone=ang*4.04;
vec3 tint=gold;
float strength=1.;
if(j==0)tint=mix(gold,vec3(1.,.55,.14),.2);
if(j==1){zone=(7.07-y)*1.84;tint=mix(gold,ice,.19);strength=.8;}
if(j==2){
zone=(x<.74&&abs(y-4.72)<.76)?abs(atan(uv.x,y-4.72))*2.546:(6.82-y)*2.29;
tint=mix(vec3(1.,.895,.75),ice,.19);
}
if(j==3){zone=floor(ang*4.456+.5);tint=mix(ice,gold,.19);}
if(j==4){
vec2 pc=center*.005-vec2(0.,2.2);
zone=floor(abs(atan(pc.x,pc.y))/.242);
tint=mix(vec3(1.,.822,.441),ice,.16);
strength=fila.y;
float tintPhase=.5+.5*cos((fract(id.x)>.25?id.x:id.y)*2.1+.83*section);
if(fila.x>=16.&&fila.x!=32.)tint=mix(mix(gold,vec3(1.,.79,.38),.44),ice,.86*tintPhase);
}
if(j==5){zone=abs(atan(uv.x,y-5.28))*2.546;tint=mix(gold,vec3(1.,.77,.35),.44);}
if(j==6){zone=ang/.248;tint=mix(ice,gold,.15);}
if(j==7){zone=2.*floor(x/.57)+step(y,5.25-.22*floor(x/.57)-.074*sq(floor(x/.57)));tint=mix(gold,flame,.22);}
float level=gate(j,id,uv.x,zone)*strength;
if(fila.x>=50.){
float arcCell=(uv.x<0.?7.:8.)+sign(uv.x)*clamp(floor(zone),0.,7.);
float answer=(1.-smoothstep(.0,1.55,abs(arcCell-canto.x)))*(1.-tutti);
tint=mix(tint,gold.b>gold.r?vec3(1.,.43,.055):vec3(.11,.84,1.),answer*.71);
level*=1.+answer*(.57+.65*canto.w);
}
float core=exp2(-2.44*dot(q,q));
vec3 hot=level*(tint*glass*mix(1.89+4.5*core,4.2,farFade)+
(tint+.32)*glass*(filament*4.+feed*.25)*(1.-farFade));
float clarity=exp2(-.128*rayLength);
cold*=mix(.85,.26,smoothstep(1.7,7.,rayLength));
float shade=clamp(metal,0.,1.5);
vec3 c=passLight*(cold*shade*clarity+hot*(fila.x>=50.?(.58+.18*tutti):1.)*exp2(-(fila.x>=16.&&j==4?.052:.091)*rayLength));
passLight*=1.-min(.96,occ*shade*exp2(-.124*rayLength));
return c;
}
vec3 hanging;
void trace(vec3 o,vec3 d,float depth){
distHit=160.;kind=0;normal=vec3(0.);cell=vec2(0.);axisHit=0.;
hanging=vec3(0.);passLight=1.;
vec2 r=1./d.xz,stepD=sign(d.xz),g=floor(o.xz/S+.5);
vec2 next=((g+stepD*.5)*S-o.xz)*r,dt=abs(r*S);
vec2 wt=(mix(LO,HI,step(vec2(0.),d.xz))-o.xz)*r;
float wall=min(wt.x,wt.y);
hit(wall,7,wt.x<wt.y?vec3(-stepD.x,0.,0.):vec3(0.,0.,-stepD.y),g,0.);
if(d.y>0.)hit((H-o.y)/d.y,6,vec3(0.,-1.,0.),g,0.);
else hit(-o.y/d.y,8,vec3(0.,1.,0.),g,0.);
float inv=1./dot(d.xz,d.xz);
float a=0.;
for(int i=0;i<34;i++){
float b=min(distHit,min(next.x,next.y));
vec3 local=o-vec3(g.x*S,0.,g.y*S);
float yl=o.y+d.y*a,yr=o.y+d.y*b;
float ymin=min(yl,yr),ymax=max(yl,yr);
float perp=local.x*d.z-local.z*d.x;
if(perp*perp*inv<1.53){
if(ymin<3.03)column(local,d,g,a,b,.40,3.04,.329,1,inv);
if(ymin<2.91&&ymax>.52&&a<12.5)columnLED(local,d,g,a,b,inv);
if(ymin<.49){
column(local,d,g,a,b,0.,.20,.564,2,inv);
column(local,d,g,a,b,.20,.335,.47,2,inv);
column(local,d,g,a,b,.335,.49,.39,2,inv);
}
if(ymax>2.91&&ymin<3.69){
column(local,d,g,a,b,2.915,3.105,.395,2,inv);
column(local,d,g,a,b,3.105,3.31,.478,2,inv);
column(local,d,g,a,b,3.31,3.49,.534,2,inv);
column(local,d,g,a,b,3.49,3.655,.613,2,inv);
}
if(ymax>3.43){
pillar(local,d,g,a,b,.506,3.49,H);
if(ymin<3.73){
pillar(local,d,g,a,b,.681,3.435,3.575);
pillar(local,d,g,a,b,.858,3.575,3.72);
}
if(ymax>6.76&&ymin<7.05)pillar(local,d,g,a,b,.738,6.76,7.05);
}
}
if(ymax>3.5){
float sx=sign(local.x+d.x*.5*(a+b)+.00001);
float sz=sign(local.z+d.z*.5*(a+b)+.00001);
vault(local-vec3(sx*3.2,0.,0.),d,g+vec2(.5*sx,0.),0.,a,b);
vault(local.zyx-vec3(sz*3.2,0.,0.),d.zyx,g+vec2(0.,.5*sz),1.,a,b);
}
if(ymax>2.61&&ymin<7.19){
for(int j=0;j<2;j++){
float dz=d.zx[j],z0=local.zx[j];
if(abs(z0+dz*.5*(a+b))>.391+.5*abs(dz)*(b-a))continue;
for(int k=0;k<8;k++){
int sheet=dz>0.?k:7-k;
float t=((float(sheet)-3.5)*.11-z0)/dz;
if(t<a||t>=min(b,distHit))continue;
float z=local.xz[j]+d.xz[j]*t;
vec2 uv=vec2(z-sign(z)*3.2,o.y+t*d.y);
if(abs(uv.x)>2.558||uv.y<2.61||uv.y>7.16)continue;
if(uv.y>=3.60 && length(uv-vec2(0.,4.58))>2.559)continue;
vec2 id=g+(j==0?vec2(sign(z)*.5,0.):vec2(0.,sign(z)*.5));
hanging+=hoja(uv,id,sheet,t+depth,j==0?d:d.zyx);
}
}
}
if(distHit<=b+.0001)break;
a=b;
if(next.x<next.y){g.x+=stepD.x;next.x+=dt.x;}
else{g.y+=stepD.y;next.y+=dt.y;}
}
}
vec3 inlay(vec2 uv,float aa){
vec2 v=fract(uv)-.5;
float m=star(v);
float m2=oct(v);
float a=bulb(m-.316,.014,aa)+bulb(m-.263,.008,aa);
float b=bulb(m2-.192,.012,aa)+bulb(star(v)-.099,.015,aa);
float c=bulb(star(.5-abs(v))-.159,.016,aa);
return vec3(a,b,c);
}
vec3 joya(vec2 uv,float fw,float phase,vec3 tone,float glow){
float radius=length(uv);
float angle=atan(uv.y,uv.x);
float outer=star(uv);
float inner=star(rot(.392699)*uv);
float border=oct(uv);
float foil=bulb(outer-.685,.018,fw)+bulb(inner-.44,.015,fw)+bulb(border-.91,.014,fw);
vec2 arc=rot(floor(angle*1.27324+.5)*.785398)*uv;
float petal=length((arc-vec2(.63,0.))*vec2(.79,1.53));
float tendril=bulb(petal-.218,.015,fw);
float sector=floor(angle*1.27324+.5);
float ring=bulb(radius-.176,.024,fw);
float bead=bulb(length(arc-vec2(.845,0.)),.049,fw)
+bulb(length(arc-vec2(.44,0.)),.046,fw)+bulb(radius,.078,fw);
float wire=foil+tendril+ring;
float a=mod(sector+floor(beat*2.)+phase,8.);
float song=arte.w<.5?1.-smoothstep(.0,1.9,abs(mod(sector+4.,8.)-7.*arte.x)):
arte.w<1.5?.5+.5*cos(TAU*(beat*.125+phase*.0625)):step(.5,mod(sector+floor(beat*4.),2.));
float flick=mix(.17+.5*step(a,1.1)+batuta.z*.64+batuta.y*(.24+song*1.6),1.79,tutti);
float run=mix(.21+.79*step(mod(floor(phase)+sector+floor(beat),4.),1.),1.,tutti);
if(fila.x>=50.){
float pos=mod(sector+floor(phase),8.);
float call=1.-step(1.,abs(pos-mod(canto.x,8.)));
float reply=1.-step(1.,abs(pos-mod(canto.y,8.)));
float lit=step(mod(2.*pos+floor(phase),16.),canto.z);
float lampPower=mix(max(lit,max(call,reply)),1.,tutti);
flick=lampPower*mix(.36+.52*batuta.y+call*(.79+canto.w)+reply*.7,1.79,tutti);
run=lampPower*mix(.44+.54*reply+.32*call,1.,tutti);
glow*=lampPower;
}
vec3 shade=mix(tone,ice,.65*step(4.,mod(phase+sector,8.)));
return vec3(.105,.066,.029)*wire+glow*(
tone*(foil*.85+ring*1.4)*flick+shade*tendril*1.74*run
+mix(shade,vec3(1.,.86,.52),.28)*bead*(1.9+flick*2.3));
}
vec3 surface(vec3 p,vec3 d,float distanceT){
if(kind==9)return shadeLED(d);
float fw=cone*distanceT;
vec2 u=(p.xz-cell*S);
vec4 l=lights(cell);
vec3 tint=mixLight(cell,l);
vec3 n=normal;
float facing=abs(dot(n,d)),rim=pow(1.-sat(facing),3.);
float ao=1.,light=1.;
vec3 albedo=vec3(.39,.26,.16),emit=vec3(0.),spec=vec3(0.);
vec4 m=rock(vec2(p.x+p.z,p.y)*.47,fw*.47);
float pores=m.b*.4+rock(vec2(p.x-p.z,p.y)*2.5,fw*2.5).b*.6;
float swirl=sin(beat*1.57+delayP(cell)*.97);
float e=powerL*(.12+l.x*.78+l.z*.66+kick*.32);
if(fila.x>=50.){
float side=mod(cell.x+floor(beat*2.),6.);
float span=mod(floor(cell.x)+floor(cell.y)+floor(beat),4.);
float sync=batuta.y*.49+batuta.z*.74+.15*lead;
e=mix(powerL*(.17+.54*sync+.5*step(side,1.)+.33*step(span,1.)),1.18,tutti);
}
float awaken=.12+.88*sat(e*1.24+lead*.32+kick*.16);
if(kind==1||kind==2)awaken=.19+.81*sat(.28+e+l.w*.56);
if(kind==1||kind==2){
float angle=atan(n.z,n.x);
float h=p.y;
float a=angle*3.81971863;
float cap=step(2.,h);
float fluted=cos(24.*angle);
float reed=stripe(a);
vec3 ivory=mix(vec3(.077,.092,.102),vec3(.52,.42,.29),m.r);
float veins=m.g;
if(hash(cell)>.56)ivory=mix(vec3(.026,.048,.067),vec3(.11,.18,.18),m.r);
albedo=ivory*(.40+.48*pores)+veins*vec3(.18,.15,.11);
ao=smoothstep(.22,.80,h)*(1.-.77*smoothstep(2.48,3.10,h));
float ring=l.z*.35;
float h1=h-1.715;
float border=band(abs(h1)-1.06,.051,fw);
albedo=mix(albedo,vec3(.54,.26,.064),border);
albedo*=1.-.45*bulb(reed,.042,fw*11.);
float s=pow(.5+.5*cos((angle-.37)*4.),10.);
spec=(.09+.33*rim+.44*s)*mix(tint,ice,.32)*(.125+.33*e)*(.39+pores);
spec+=ice*ring*.079;
if(kind==1)wireColumn(angle,h,fw,distanceT,cell,albedo,emit,spec);
if(kind==2){
vec3 jewel=inlay(vec2(angle*3.8197,p.y*5.5),fw*7.);
float edging=bulb(stripe(h*10.),.069,fw*10.);
float cut=max(edging,jewel.x*.75);
albedo=mix(vec3(.081,.042,.019),vec3(.74,.396,.13),cut+.21*pores);
ao=.64+.29*fluted*sign(h-3.1);
emit=tint*(edging*(.16+1.68*e)+jewel.y*e*1.95)+ice*jewel.z*high;
light=1.5;
if(abs(n.y)>.9){emit*=.085;ao=.42;albedo*=.57;}
}
ao*=.97-.2*pow(max(0.,cos(8.*angle)),4.);
light*=.66+.6*pow(.5+.5*cos(angle*4.),3.);
}else if(kind==3||kind==4){
vec2 uv=vec2(axisHit<.5?u.x:u.y,p.y-(kind==3?4.58:6.97));
float z=axisHit<.5?u.y:u.x;
float frontF=axisHit<.5?abs(n.z):abs(n.x);
float r=length(uv)-(kind==3?2.56:2.545);
float angle=atan(uv.x,uv.y);
float a=angle*(kind==3?8.276:9.231)+.5;
float joints=stripe(a);
float sheet=step(.5,fract(a*.5));
float nu=hash(cell+floor(a));
vec3 cream=vec3(.90,.704,.47);
vec3 red=vec3(.56,.063,.023);
albedo=mix(cream,red,sheet)*(.80+.27*nu+.42*(pores-.5));
albedo*=.45+.55*smoothstep(.004,.04,joints);
float lip=frontF>.5?r:(.433-abs(z));
float width=kind==3?.51:.54;
float edge=frontF>.5?min(r,width-r):.433-abs(z);
float line1=bulb(edge-.037,.012,fw),line2=bulb(edge-.087,.006,fw);
float beads=bulb(edge-.077,.017,fw)*bulb(stripe(a*6.),.19,fw*18.);
float tick=bulb(joints,.016,fw*3.);
float q=frontF>.5?r+.001:z+.433;
vec3 ornament=inlay(vec2(a,q*1.89),fw*2.6);
float center=band(q-.265,.124,fw);
albedo=mix(albedo,vec3(.73,.41,.13),sat(ornament.x*.32+line2));
float rush=pulse(beat*.5-abs(angle)*.64-delayP(cell)*.15);
vec3 colour=kind==3?tint:mix(ice,tint,.2);
float strike=fila.w*fila.w;
float seq=.5+.5*cos((floor(a)-beat*4.)*.87+cell.x*1.6);
emit=colour*((line1+beads*1.11)*(.19+e*1.62+rush*1.95*powerL+strike*.85)
+(tick*center+ornament.y*.43)*e*(.32+seq*1.52))*breath;
emit+=ice*line2*(.22+l.z+high*.91)*powerL;
if(frontF>.5&&r>=0.&&r<=width){
emit=emit*.10+archLED(angle,r,width,fw,cell,kind==4,albedo);
awaken=mix(.89,1.,tutti);
}
if(frontF<.5){
for(int j=0;j<8;j++){
float dz=z-(float(j)-3.5)*.11;
float strip=bulb(dz,.009,fw)+bulb(dz,.024,fw)*bulb(stripe(a*5.),.17,fw*15.);
emit+=strip*mix(gold,ice,float(j)*.142)*gate(j,cell,uv.x,abs(angle)*4.06)*1.55;
}
}
if(kind==4&&r>.54&&frontF>.5){
vec3 tile=inlay(vec2(uv.x,p.y)*1.59,fw*1.59);
albedo=mix(vec3(.14,.075,.031),cream*.77,tile.x*.79+pores*.28);
emit=tint*tile.y*e;
}
ao=.47+.53*smoothstep(0.,.21,lip)+.3*exp2(-abs(edge-.042)*11.);
light=(frontF>.5?1.14:.62)*(.63+e*.55+powerL*rush*.55);
spec=tint*rim*.22*(pores+.13);
}else if(kind==5){
float q=abs(n.x)>.1?u.y:u.x;
vec3 tile=inlay(vec2(q*2.32,p.y*2.32),fw*2.32);
float gild=bulb(abs(q)-.368,.019,fw)+bulb(abs(q)-.302,.008,fw);
albedo=mix(vec3(.18,.078,.03),vec3(.82,.55,.21),tile.x*.53+gild*.41+pores*.3);
emit=tint*(gild*.39+tile.z*.47)*e+ice*tile.y*powerL*.58;
if(p.y<3.72||abs(p.y-6.91)<.15){
albedo=mix(vec3(.81,.645,.461),vec3(.48,.25,.083),tile.x*.53+pores*.28);
emit=tint*bulb(p.y-3.609,.009,fw)*e;
if(abs(n.y)>.8){emit=vec3(0.);albedo*=.77;}
}
ao=.42+.35*smoothstep(3.59,4.0,p.y);
}else if(kind==6){
vec2 w=mod(p.xz,S)-3.2;
vec3 panel=inlay(p.xz*.78,fw*.78);
float r=star(w);
float beam=max(abs(w.x),abs(w.y));
albedo=mix(vec3(.07,.026,.008),vec3(.52,.29,.097),panel.x*.44+pores*.34);
float rib=bulb(stripe(beam*1.32),.041,fw*1.32);
albedo+=vec3(.27,.16,.06)*rib;
emit=(gold*(rib*.61+panel.y*.42)+ice*(bulb(r-1.8,.021,fw)+bulb(r-1.69,.009,fw)))*powerL;
float rose=textureLod(lace,vec2(abs(w.x)/3.2,.5+w.y/6.4),log2(246.*fw)).a;
emit+=mix(gold,ice,.22)*rose*(1.28+2.3*lead+1.1*l.z)*breath*breath;
emit+=gold*bulb(oct(w)-2.87,.023,fw)*breath;
float arg=atan(w.y,w.x);
float spoke=floor(arg*1.27324+.5);
vec2 radial=rot(spoke*.785398)*w;
float k=floor(p.x/S)+floor(p.z/S)*2.;
float glow=powerL*mix(.47+.57*batuta.y+.46*batuta.z,1.43,tutti);
vec3 petals=joya(w/1.49,fw/1.49,k,tint,glow*1.24);
petals+=joya((radial-vec2(2.25,0.))/.656,fw*1.52,spoke+k,mix(ice,gold,.34),glow);
vec2 corner=(abs(w)-2.35)/.594;
petals+=joya(corner,fw*1.68,3.*k,gold,glow*.84);
float wiring=bulb(oct(w)-3.026,.018,fw)+bulb(oct(w)-2.977,.008,fw);
float pearls=bulb(stripe(arg*30.5577),.184,fw*10.);
emit=arte.z*(.54*emit+petals+wiring*(.29+pearls*2.7)*glow*mix(tint,ice,.41));
ao=.78-.64*smoothstep(2.49,3.16,beam);
}else if(kind==7){
float q=abs(n.x)>.1?p.z:p.x;
vec2 w=vec2(mod(q,S)-3.2,p.y-4.58);
vec3 tile=inlay(w*2.34,fw*2.34);
float r=length(w);
float win=max(max(r-2.08,-w.y-1.28),abs(w.x)-1.66);
albedo=vec3(.45,.227,.098)*(.53+tile.z+pores*.5);
emit=ice*(tile.x+.74*tile.z+tile.y*3.2+.22)*smoothstep(.0,.11,-win)*(.48+breath);
emit+=gold*bulb(win-.073,.03,fw)*1.4;
}else return mist;
vec3 ambient=vec3(.182,.157,.129)+ice*.044;
vec3 scatter=(.21+.19*body+.29*l.y)*tint+ice*(.051+.12*l.z);
if(fila.x< -1.5||fila.x==32.){
vec3 fill=vec3(.18,.15,.125)+vec3(.039,.066,.094)*(.7+.3*l.y);
return albedo*ao*fill*(.86+.41*pores)+spec*.29;
}
return albedo*ao*light*(ambient+scatter*(.54+powerL*.72))*(.77+.35*pores)+spec+emit*fila.z*(kind==6?max(awaken,.67):awaken);
}
vec3 pave(vec3 p,vec3 d,float fw,out vec3 refl,out float gloss){
vec2 w=mod(p.xz+3.2,S)-3.2;
vec2 v=mod(p.xz,1.6)-.8;
vec2 tile=floor(p.xz/1.6);
vec2 id=floor(p.xz/S+.5);
vec4 l=lights(id);
vec3 tint=mixLight(id,l);
float k=hash(tile);
vec2 uv=(p.xz+tile*2.34)*.242;
vec4 mar=rock(uv,fw*.242);
vec4 fine=rock(p.xz*.64,fw*.64);
float gr=mar.r*.84+fine.r*.16;
float line=max(abs(v.x),abs(v.y));
float r=length(w);
float border=oct(w);
float rosette=star(w);
float seam=bulb(line-.80,.006,fw);
float banding=band(border-1.26,.105,fw);
float inlay1=bulb(border-1.15,.016,fw)+bulb(border-1.36,.017,fw)+bulb(rosette-.815,.012,fw);
float inlay2=bulb(line-.75,.0065,fw)+bulb(star(.8-abs(v))-.181,.009,fw);
vec3 material=mix(vec3(.192,.155,.119),vec3(.65,.576,.478),gr)*(.86+.14*k)*(.51+finish.y);
material*=1.-mar.g*.39*finish.z;
material+=vec3(.063,.053,.045)*mar.g;
material=mix(material,vec3(.008,.028,.031),banding*.57);
material=mix(material,vec3(.58,.29,.086),sat(inlay1+inlay2)*.59);
float shadow=smoothstep(.43,1.15,r)*(.56+.44*smoothstep(.50,2.4,r));
vec3 c=material*(vec3(.29,.275,.26)+tint*.125*powerL*(.51+l.x))*shadow;
c+=tint*(.088+powerL*l.z*.13)*exp(-1.65*r)*(.71+gr);
vec2 bump=vec2(mar.b-.5,fine.b-.5)*.0032+vec2(fine.g-.05,mar.g-.05)*.002;
bump+=.00095*(vec2(k,hash(tile+84.))-.5);
bump*=marble.w*1.4;
refl=reflect(d,normalize(vec3(bump.x,1.,bump.y)));
refl.y=max(refl.y,.0001);
float fresnel=.054+.72*marble.z*pow(1.-abs(d.y),5.);
gloss=fresnel*marble.x*2.35*(1.-.88*seam)*(.69+.31*shadow)*(.86+.23*gr);
return c*(1.-seam*.85);
}
vec3 fogged(vec3 surfaceC,float t){
float f=exp2(-.058*t);
return mix(mist,surfaceC,f);
}
void main(){
vec2 screen=(2.*gl_FragCoord.xy-res)/res.y;
vec3 d=normalize(front+lens*(screen.x*rightV+screen.y*upV));
d+=step(abs(d),vec3(.000001))*vec3(.000002);
cone=lens*1.75/res.y;
mist=(vec3(.009,.013,.024)+mix(ice,flame,.35)*(.026+.025*body))*(.67+.5*breath);
vec3 col=vec3(0.);
vec3 o=eye;
float depth=0.,scale=1.,rough=0.;
for(int bounce=0;bounce<2;bounce++){
trace(o,d,depth);
vec3 p=o+d*distHit;
col+=scale*hanging;
scale*=passLight;
if(kind!=8){
col+=scale*fogged(surface(p,d,distHit+depth),distHit+depth);
break;
}
depth=distHit;
vec3 rd;float reflectivity;
col+=scale*fogged(pave(p,d,cone*distHit,rd,reflectivity),distHit);
scale*=reflectivity*exp2(-mix(.22,.019,finish.x)*depth);
rough=marble.y*min(1.,.47+depth*.05)*passLight;
if(scale<.00005)break;
o=vec3(p.x,.00015,p.z);d=rd;
cone*=1.+5.*marble.y;
}
fragColor=vec4(min(col,vec3(19.)),rough);
}
`,fp=`uniform sampler2D src;
uniform vec2 res;
out vec4 fragColor;
void main(){
vec2 uv=gl_FragCoord.xy/res;
vec2 r=.67/res;
vec3 c=texture(src,uv).rgb*.25;
c+=(texture(src,uv+r).rgb+texture(src,uv-r).rgb+texture(src,uv+vec2(r.x,-r.y)).rgb+texture(src,uv+vec2(-r.x,r.y)).rgb)*.0625;
c+=(texture(src,uv+vec2(r.x,0)).rgb+texture(src,uv-vec2(r.x,0)).rgb+texture(src,uv+vec2(0,r.y)).rgb+texture(src,uv-vec2(0,r.y)).rgb)*.125;
fragColor=vec4(c,1.);
}
`,mp=`uniform sampler2D src,b1,b2,b3,b4,b5;
uniform vec2 res;
uniform vec4 grade;
out vec4 fragColor;
vec3 film(vec3 x){
return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
void main(){
vec2 uv=gl_FragCoord.xy/res;
vec2 v=uv-.5;
float jitter=fract(52.982*((fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))))-.5;
vec4 info=texture(src,uv);
vec3 raw=info.rgb;
if(info.a>.001){
float t=info.a;
vec3 haze=mix(texture(b1,uv).rgb,texture(b2,uv).rgb,smoothstep(.04,.44,t));
haze=mix(haze,texture(b3,uv).rgb,smoothstep(.36,1.,t));
raw=mix(raw,haze,smoothstep(.0,.56,t)*.92);
}
vec3 glow=texture(b1,uv).rgb*.16+texture(b2,uv).rgb*.23+texture(b3,uv).rgb*.23+
texture(b4,uv).rgb*.24+texture(b5,uv).rgb*.32;
vec3 col=max(vec3(.0),raw-.009)+glow*grade.y;
col*=grade.x*(1.-dot(v,v)*.92);
col=film(col);
col=pow(col,vec3(.4545));
col=mix(vec3(dot(col,vec3(.27,.58,.15))),col,1.08);
fragColor=vec4(clamp(col*grade.z+jitter*.005,0.,1.),1.);
}
`;var oe=r=>document.querySelector(r),$r=r=>document.querySelectorAll(r),Cn=oe("#sala"),et=oe("#musica"),nl=[Ud],St=Qo[0],In=nl[0][0],rr=!1;function _h(r,e,t,n){let i=new Dr(r,e,t,nn,dn);return i.wrapS=i.wrapT=n?Ar:Ti,i.generateMipmaps=!0,i.minFilter=si,i.magFilter=jt,i.needsUpdate=!0,i}var bg="in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}";function Mg(){let r=new ko({canvas:Cn,alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!r.extensions.has("EXT_color_buffer_float"))throw Error("Activa la aceleraci\xF3n de gr\xE1ficos del navegador para utilizar WebGL 2.");r.autoClear=!1,r.debug.onShaderError=(p,m,_,f)=>{throw Error(p.getShaderInfoLog(f)||p.getProgramInfoLog(m))};let e=new Or(-1,1,1,-1,0,1),t=new vt;t.setAttribute("position",new Gt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));function n(p,m){let _=Object.fromEntries(m.map(x=>[x,{value:null}])),f=new Ua({glslVersion:Ha,vertexShader:bg,fragmentShader:`precision highp float;
precision highp int;
precision highp sampler2D;
`+p,uniforms:_,depthTest:!1,depthWrite:!1,blending:Vn}),g=new Ot(t,f);g.frustumCulled=!1;let v=new ya;return v.add(g),{scene:v,uniforms:_}}let i=n(pp,[...Object.keys(qo(1,In)),"res","stone","lace","circuito","partes"]);i.uniforms.stone.value=_h(Ld,1024,1024,!0),i.uniforms.lace.value=_h(Pd,768,1536,!1),i.uniforms.circuito.value=_h(Dd,2048,2048,!1);let a=new Dr(ui,128,16,Va,dn);a.needsUpdate=!0,i.uniforms.partes.value=a;let s=n(fp,["src","res"]),o=n(mp,["src","b1","b2","b3","b4","b5","res","grade"]),c=Array.from({length:6},()=>new hn(1,1,{depthBuffer:!1,stencilBuffer:!1,type:Ei,magFilter:jt,minFilter:jt})),l=new fe;function h(){let p=Number(oe("#quality").value)||1440,m=Math.min(devicePixelRatio,p/innerHeight,p*1.98/innerWidth),_=Math.round(m*innerWidth),f=Math.round(m*innerHeight);l.set(_,f),r.setSize(_,f,!1),c.forEach((g,v)=>g.setSize(Math.max(1,_>>v),Math.max(1,f>>v)))}function u(p,m){r.setRenderTarget(m),r.render(p.scene,e)}function d(p){a.needsUpdate=!0,Object.entries(p).forEach(([m,_])=>i.uniforms[m].value=_),i.uniforms.res.value=l,u(i,c[0]);for(let m=1;m<6;m++)s.uniforms.src.value=c[m-1].texture,s.uniforms.res.value=[c[m].width,c[m].height],u(s,c[m]);for(let m=0;m<6;m++)o.uniforms[m?"b"+m:"src"].value=c[m].texture;o.uniforms.grade.value=p.grade,o.uniforms.res.value=l,u(o,null)}return h(),{size:h,draw:d,renderer:r}}var Pi=new Set,$a,ut="inicio",Ep=performance.now(),gp=0,It=!0,vp=-100,_p,xp,Ht=[3.2,1.64,4.96,0,12,65,0],hi=null,Ka=[0,0];function fn(){document.body.classList.remove("limpio"),clearTimeout(_p),_p=setTimeout(()=>{!et.paused&&!oe("#ajustes").open&&!document.querySelector("#barra:hover")&&document.body.classList.add("limpio")},3300)}function Di(r){oe("#aviso").textContent=r,oe("#aviso").hidden=!1,clearTimeout(xp),xp=setTimeout(()=>oe("#aviso").hidden=!0,4100)}function or(){if(!et.hasAttribute("src")){let r=et.currentTime;et.src="motor/"+St.file,r>0&&(et.currentTime=r)}et.play().catch(r=>{r.name!=="AbortError"&&(Di("No se pudo reproducir la canci\xF3n. Comprueba la conexi\xF3n e int\xE9ntalo de nuevo."),console.error(r))})}function yp(){if(ut==="inicio")return Rn("cine");et.paused?(et.ended&&(et.currentTime=0),or()):et.pause(),fn()}function Ap(){Ht=[3.2,1.64,4.96,0,12,65,0],It=!0}function Rn(r){if(r==="libre"&&be.view&&(be.view=0),ut===r)return;let e=ut==="inicio";if(r==="libre"){if(e)Ap();else{let[t,n,i,a,s,o]=be.pattern>=16?[3.2,1.64,6.17,0,15,75]:oh(et.currentTime);Ht=[t,1.64,i,a,oi.clamp(s,-22,27),oi.clamp(o,52,76),0]}Di(matchMedia("(pointer:coarse)").matches?"Arrastra para mirar \xB7 Mueve el c\xEDrculo para andar":"WASD para caminar  \xB7  Rat\xF3n para mirar  \xB7  L ajustes  \xB7  Esc cursor")}else document.exitPointerLock?.(),oe("#aviso").hidden=!0,Pi.clear();ut=r,document.body.dataset.modo=r,It=!0,oe("#modos").setAttribute("aria-label",r==="libre"?"Volver al concierto":"Caminar libremente"),oe("#modos span").textContent=r==="libre"?"Concierto":"Caminar",e&&or(),r==="libre"&&Mh(),fn()}function Sg(r){let e=p=>Pi.has(p)?1:0,t=Ht[3]*Math.PI/180,n=e("KeyW")+e("ArrowUp")-e("KeyS")-e("ArrowDown")-Ka[1],i=e("KeyD")-e("KeyA")+Ka[0],a=(Pi.has("ShiftLeft")||Pi.has("ShiftRight")?8.3:3.85)/Math.max(1,Math.hypot(n,i));Ht[3]+=(e("ArrowRight")-e("ArrowLeft"))*93*r;let s=Ht[0]+(Math.sin(t)*n+Math.cos(t)*i)*a*r,o=Ht[2]+(-Math.cos(t)*n+Math.sin(t)*i)*a*r,c=Math.round(s/6.4),l=Math.round(o/6.4),h=s-c*6.4,u=o-l*6.4,d=Math.hypot(h,u);d<.87&&Math.abs(c)<=12&&l>=-19&&l<=20&&(s=c*6.4+.87*h/Math.max(1e-4,d),o=l*6.4+.87*u/Math.max(1e-4,d)),Ht[0]=oi.clamp(s,-82.44,82.44),Ht[2]=oi.clamp(o,-127.24,133.64),Ht[1]=1.64}function bp(r,e){let t=.153*Number(oe("#sens").value);Ht[3]+=r*t,Ht[4]=oi.clamp(Ht[4]-e*t,-86,86),It=!0}var Jr=r=>Math.floor(r/60)+":"+String(Math.floor(r%60)).padStart(2,"0");function Tg(){let r=oe("#discos"),e=oe("#pieza");for(let t of Qo){let n=document.createElement("button");n.dataset.index="0"+(t.id+1),n.style.setProperty("--color",["#f6ce83","#8bdfed","#e59bec","#61e4c4","#8fa4ff"][t.id]),n.innerHTML="<strong>"+t.name+"</strong><small>"+t.bpm+" BPM\u3000\xB7\u3000"+Jr(t.duration)+"</small>",n.onclick=()=>il(t.id),r.append(n),e.add(new Option(t.name,t.id))}e.onchange=()=>il(+e.value);for(let t=0;t<8;t++)oe("#medidor").append(document.createElement("span"));oe("#saltar").onclick=()=>{let t=+oe("#frase").value;oe("#normal").click(),ut==="inicio"&&Rn("cine"),ar(t/yt),et.paused&&or(),sr()};for(let t of["columnas","techo"])oe("#"+t).oninput=()=>It=!0;for(let[t,n]of[["verCol",3],["verTecho",4],["verSala",0]])oe("#"+t).onclick=()=>{ut!=="cine"&&Rn("cine"),be.view=n,It=!0,sr()};il(0,!0)}function il(r,e=!1){if(!e&&r===St.id)return;let t=!et.paused;St=Qo[r],qd(St);let n=St,i=oe("#descarga");i.hidden=!0,i.onclick=null,nl[r]?[In,St.tones,St.solo]=nl[r]:(In=null,i.textContent="Cargando luces\u2026",i.hidden=!1,th(r).then(s=>{nl[r]=s,n===St&&([In,St.tones,St.solo]=s,i.hidden=!0,wp(),It=!0)}).catch(s=>{n===St&&(et.pause(),i.textContent="Error al cargar las luces. Pulsa para reintentar.",i.onclick=()=>il(r,!0),console.error(s))})),e||(et.pause(),et.hasAttribute("src")?(et.removeAttribute("src"),et.load()):et.currentTime=0,oe("#normal").click(),t&&or()),oe("#pieza").value=r,$r("#discos button").forEach((s,o)=>s.setAttribute("aria-pressed",String(o===r))),oe("#datos").textContent=St.genre+"  \xB7  "+St.bpm+" BPM  \xB7  "+Jr(jn),oe("#frase").replaceChildren();for(let[s,,o]of St.phrases)oe("#frase").add(new Option(Jr(s/yt)+"   "+o,s));oe("#frase").value=St.demo;let a=[[[4,"Ocho capas"],[12,"16 hileras"],[64,"Viol\xEDn"]],[[210,"1:30 \xB7 Hilos"],[240,"Viol\xEDn"],[384,"B\xF3veda"]],[[64,"Bits"],[512,"Coro"],[640,"Overdrive"]],[[64,"Oud"],[112,"Viol\xEDn"],[264,"Soprano"],[568,"Final"]],[[32,"Guitarra"],[256,"Drop"],[352,"Te rodea"],[384,"8-bit"],[480,"Dos voces"]]][r];oe("#atajos").replaceChildren();for(let[s,o]of a){let c=document.createElement("button");c.textContent=o,c.onclick=()=>{oe("#normal").click(),ut==="inicio"&&Rn("cine"),ar(s/yt),et.paused&&or(),sr()},oe("#atajos").append(c)}oe("#ejemplo").textContent="\u25B6 "+Jr(St.demo/yt)+" \xB7 Cl\xEDmax",oe("#seek").max=jn,oe("#fin").textContent=Jr(jn),document.title="Mil arcos VII \xB7 "+St.name,In?wp():$r(".onda path").forEach(s=>s.removeAttribute("d")),Sh(et.currentTime),It=!0,Ep=performance.now()}function Mh(){if(!(ut!=="libre"||oe("#ajustes").open||document.pointerLockElement===Cn||!matchMedia("(pointer:fine)").matches)){rr=!1;try{Cn.requestPointerLock?.()?.catch(()=>{rr=!1})}catch{}}}function Mp(){return be.view===3?[.52,1.692,.904,-30,0,48,0]:be.view===4?[3.2,3.8,3.2,0,89,68,0]:hp()}function Sh(r){oe("#tiempo").textContent=Jr(r),oe("#seek").value=r,oe("#progreso").style.width=r/jn*100+"%";let e=["","Nave de estrellas","Detalle de bombillas","Lacer\xEDa de la columna","Rosetones de la b\xF3veda"][be.view];oe("#plano").textContent=St.name+"   /   "+(e||(ut==="libre"?"Paseo libre":Yr(St,r*yt)[2]))}var Th=["Contorno","Arabescos","Estrella central","L\xF3bulos","Constelaci\xF3n","Rueda de doce","Lazo de ocho","Faroles"],ui=new Uint8Array(2048),lr=new Uint8Array(128).fill(1),Cp=[],di=0,Ut=-1,xh=-1,al=!1;function wg(r,e){let t=oe("#suave").checked,n=!bt&&be.pattern<16&&(Ut<0||Ut>=100),i=null,a;if(n?(i=tp(e,St,In,ui,Ut>=100?ph[Ut-100]:"",t),a=i.mode):a=ap(r,In,ui,Ut>=100?0:Ut,t,Ut>=16?be.options:{}),e.arte[1]=+oe("#columnas").value*.01,e.arte[2]=+oe("#techo").value*.01,bt){for(let s=0;s<128;s++)ui[s]=lr[s]?121:0;for(let s=1;s<16;s++)ui.copyWithin(s*128,0,128)}if(dp(e,a,ui,bt,oe("#ajustes").open&&(It||performance.now()-xh>67)),e.wings=[di===1?0:1,di===-1?0:1],oe("#ajustes").open&&(It||bt||performance.now()-xh>67)){xh=performance.now(),oe("#planta").open&&Rh(oe("#vista"),e,ui,mn),oe("#escena").textContent=bt?"Dibujo manual":be.pattern===33?"Sin corriente":be.pattern===32?"Mi dibujo":i?Zr[i.code]:Za[a],oe("#guiaNota").textContent=i?.voice?[i.voice,i.pitch].filter(Boolean).join("  \xB7  "):"Dise\xF1o manual",oe("#compas").textContent="Comp\xE1s "+(1+Math.floor(r*yt/4))+" \xB7 "+(1+Math.floor(r*yt)%4)+"/4",oe("#figura").textContent=i&&i.full>.98&&mn.every(s=>s>0)&&di===0?"Ocho hojas al un\xEDsono":oe("#escena").textContent,$r("#medidor span").forEach((s,o)=>{let c=0;for(let l=0;l<16;l++)for(let h=0;h<16;h++)c+=ui[l*128+o*16+h]*e.wings[h>>3];s.style.opacity=.1+.9*Math.min(1,Math.sqrt(c/65280)*mn[o]/100)});for(let s=0;s<128;s++){let o=e.wings[s>>3&1]*ui[s]*mn[s>>4]/15e3;Cp[s].style.setProperty("--lit",String(.058+.94*Math.min(1,o)))}}}function Ja(){al=!1,lr.forEach((r,e)=>lr[e]=rn>>(e>>4)&1)}function Rp(){rn=0,al=!1;for(let r=0;r<8;r++){let e=lr.slice(r*16,r*16+16).reduce((t,n)=>t+n,0);e&&(rn|=1<<r),e&&e<16&&(al=!0)}}function Eg(){ph.forEach((e,t)=>oe("#patron").add(new Option(Zr[e],100+t))),Za.slice(0,16).forEach((e,t)=>oe("#patron").add(new Option(e,t))),oe("#patron").onchange=e=>{be.reset(),bt=!1,Ut=+e.target.value,zt()},["izq","ambos","der"].forEach((e,t)=>oe("#"+e).onclick=()=>{di=t-1,zt()}),oe("#ejemplo").onclick=()=>{be.reset(),bt=!1,Ut=-1,di=0,oe("#patron").value="-1",mn.fill(100),zt(),oe("#ajustes").close(),Rn("cine"),ar(St.demo/yt),et.paused&&or()};let r=oe("#matriz");for(let e=0;e<8;e++){let t=document.createElement("span");t.textContent=e+1,r.append(t);for(let n=0;n<16;n++){let i=n<8?7-n:n;n===8&&r.append(document.createElement("span"));let a=16*e+i,s=document.createElement("button");s.className=n<8?"left":"right",s.title=Th[e]+" \xB7 "+(n<8?"izquierda":"derecha")+" \xB7 "+(1+i%8),s.setAttribute("aria-label",s.title),s.onclick=()=>{be.pattern>=16&&be.reset(),bt||(lr.fill(0),bt=!0),lr[a]^=1,Rp(),zt()},r.append(s),Cp[a]=s}}}var rl={satin:[46,41,44,28,69,68,44],mate:[19,82,24,44,39,76,51],pulido:[85,21,62,15,84,66,33],cristal:[180,0,96,0,99,36,19],off:[0,0,0,0,0,68,44]},Ag=["Intensidad","Rugosidad","\xC1ngulo rasante","Microrrelieve","Alcance","Claridad","Vetas"],bt=!1,rn=255,mn=Array(8).fill(100),Kr=[...rl.satin];function Sp(r){r.gain=mn.slice(0,4).map(e=>e*.01),r.gainH=mn.slice(4).map(e=>e*.01),wg(r.clockT,r),r.marble=Kr.slice(0,4).map(e=>e*.01),r.finish=[...Kr.slice(4).map(e=>e*.01),.75],oe("#suave").checked&&(r.grade[0]*=.86,r.grade[1]=.17,r.treble[3]=1)}function zt(){oe("#auto").setAttribute("aria-pressed",String(!bt)),oe("#manual").setAttribute("aria-pressed",String(bt)),oe("#numero").textContent=al?"\u2727":String(rn).padStart(3,"0"),["izq","ambos","der"].forEach((r,e)=>oe("#"+r).setAttribute("aria-pressed",String(e===di+1))),$r("#controles button").forEach((r,e)=>{bt?r.setAttribute("aria-pressed",String(!!(rn&1<<e))):r.removeAttribute("aria-pressed")}),$r("#mesa .fila input").forEach((r,e)=>{r.value=e<8?mn[e]:Kr[e-8],r.nextElementSibling.textContent=r.value+"%"}),It=!0}function Ip(r){if(be.pattern>=16&&(be.reset(),Ut=-1),!bt)bt=!0,rn=1<<r,Ja();else{let e=rn&1<<r?0:1;lr.fill(e,r*16,r*16+16),Rp()}zt(),Di(bt?Th.filter((e,t)=>rn&1<<t).join(" \xB7 ")||"Hojas apagadas":"Modo musical")}function Cg(){Eg(),up({activate:e=>((ut==="inicio"||e===2)&&Rn("cine"),bt=!1,di=0,Ut=+oe("#ruta").value,oe("#patron").value="-1",mn[4]=100,ut==="libre"?0:e),redraw:()=>{be.pattern>=16?Ut=[32,33].includes(be.pattern)?-1:be.pattern:Ut>=16&&Ut<100&&(Ut=-1),zt()},reset:()=>{bt=!1,di=0,mn.fill(100),be.reset(),Ut=-1,oe("#patron").value="-1",zt()},message:Di});function r(e,t,n,i){let a=document.createElement("div");a.className="fila";let s=document.createElement(i?"button":"span");s.textContent=i?n+1+" \xB7 "+t:t,i&&(s.onclick=()=>Ip(n),s.title="Aislar o alternar la hoja "+(n+1));let o=document.createElement("input");o.type="range",o.min=0,o.max=i||n===0?200:100,o.setAttribute("aria-label",t),o.id=(i?"hoja":"marmol")+n,o.oninput=()=>{i?mn[n]=+o.value:(Kr[n]=+o.value,oe("#preset").value="custom"),zt()},a.append(s,o,document.createElement("output")),oe(e).append(a)}Th.forEach((e,t)=>r("#controles",e,t,!0)),Ag.forEach((e,t)=>r("#reflejos",e,t,!1)),oe("#auto").onclick=()=>{be.pattern>=16&&be.reset(),bt=!1,zt()},oe("#manual").onclick=()=>{be.pattern>=16&&be.reset(),bt=!0,zt()},oe("#todo").onclick=()=>{be.pattern>=16&&be.reset(),rn=255,Ja(),bt=!0,zt()},oe("#nada").onclick=()=>{be.pattern>=16&&be.reset(),rn=0,Ja(),bt=!0,zt()},oe("#siguiente").onclick=()=>{be.pattern>=16&&be.reset(),rn=(rn+1)%256,Ja(),bt=!0,zt()},oe("#preset").onchange=e=>{rl[e.target.value]&&(Kr=[...rl[e.target.value]]),zt()},oe("#restaurar").onclick=()=>{oe("#columnas").value=100,oe("#techo").value=100,oe("#sens").value=1,be.reset(),be.options={step:1,rate:1,slot:11},oe("#salto").value="1",oe("#ritmo").value="1",oe("#paso").value="5",be.metal=1,oe("#vis").value=100,bt=!1,rn=255,Ja(),Ut=-1,di=0,oe("#patron").value="-1",mn.fill(100),Kr=[...rl.satin],oe("#preset").value="satin",zt()},zt()}function bh(r){let e=Math.min(.05,(r-gp)/1e3);gp=r;let t=et.currentTime;if(!In){requestAnimationFrame(bh);return}if(ut==="libre"&&!oe("#ajustes").open&&Sg(e),ut==="inicio"){let n=St.demo/yt+.03+(r-Ep)*12e-5%3,i=qo(n,In,be.view?Mp():[3.2,1.41,4.74,0,9.34,61,0]);i.clockT=n,i.show[0]=.79,i.treble[2]=.87,i.style[1]=.19,Sp(i),$a.draw(i)}else if(!et.paused||It||ut==="libre"){let n=qo(t,In,be.view?Mp():ut==="libre"?Ht:null,oe("#suave").checked);Sp(n),$a.draw(n),It=!1,(r-vp>75||et.paused)&&(Sh(t),vp=r)}requestAnimationFrame(bh)}function yh(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>Di("Utiliza F11 para pantalla completa"))}function ar(r){et.currentTime=oi.clamp(r,0,jn-.01),Sh(et.currentTime),It=!0,fn()}function sr(){let r=oe("#ajustes");r.open?(r.close(),Mh()):(Pi.clear(),document.exitPointerLock?.(),r.showModal()),It=!0,fn()}var Tp=!1;function wp(){Tp||(Tp=!0,new ResizeObserver(e=>oe("#progreso").style.setProperty("--onda",e[0].contentRect.width+"px")).observe(oe("#scrub")));let r="";for(let e=0;e<384;e++){let n=2+Array.from({length:7},(i,a)=>pn(In,jn*(e+a/7)/384)[5]).reduce((i,a)=>i+a,0)/7*11;r+="M"+(e*3+1)+" "+(16-n)+"v"+2*n}$r(".onda path").forEach(e=>e.setAttribute("d",r))}function Rg(){oe("#ver").onclick=()=>Rn("cine"),oe("#andar").onclick=()=>Rn("libre"),oe("#modos").onclick=()=>Rn(ut==="libre"?"cine":"libre"),oe("#inicio").onclick=()=>{be.reset(),et.pause(),ar(0),ut="inicio",document.body.dataset.modo=ut,document.exitPointerLock?.(),oe("#aviso").hidden=!0},oe("#pausa").onclick=yp,oe("#lleno").onclick=yh,oe("#config").onclick=sr,oe("#config2").onclick=sr,oe("#cerrar").onclick=sr,oe("#seek").max=jn,oe("#seek").oninput=n=>ar(Number(n.target.value)),et.volume=.8,oe("#volumen").oninput=n=>{et.volume=Number(n.target.value),et.muted=!1},oe("#ajustes").addEventListener("close",()=>fn()),oe("#quality").onchange=()=>{$a.size(),It=!0},oe("#suave").onchange=()=>It=!0,et.addEventListener("pause",()=>{document.body.classList.add("pausa"),fn()}),et.addEventListener("play",()=>{document.body.classList.remove("pausa"),fn()}),et.addEventListener("seeked",()=>It=!0),et.addEventListener("ended",()=>{ut==="libre"?(ar(0),or()):(fn(),Di("Fin del concierto \xB7 Espacio para volver a verlo"))});let r=()=>{Pi.clear(),hi=null,Ka=[0,0]};window.addEventListener("blur",r),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===Cn?(rr=!1,hi=null):(rr=!0,r(),fn())}),document.addEventListener("pointerlockerror",()=>rr=!1),window.addEventListener("resize",()=>{$a.size(),It=!0}),window.addEventListener("keydown",n=>{if(n.code==="KeyB"&&!n.repeat){be.detail();return}if(n.code==="KeyL"&&!n.repeat){sr();return}if(/^Digit[0-8]$/.test(n.code)&&!n.repeat){n.code==="Digit0"?(oe("#normal").click(),Di("Modo musical")):Ip(+n.code.slice(-1)-1);return}if(oe("#ajustes").open||n.altKey||n.ctrlKey||n.metaKey)return;let i=n.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","KeyA","KeyD"].includes(i)&&n.preventDefault(),!n.repeat&&(Pi.add(i),i==="Space"&&yp(),i==="KeyF"&&yh(),i==="KeyM"&&(et.muted=!et.muted),i==="KeyH"&&ut!=="inicio"&&document.body.classList.toggle("limpio"),i==="KeyC"&&Rn(ut==="libre"?"cine":"libre"),i==="KeyR"&&ut==="libre"&&Ap(),i==="Escape"&&(rr=!0,fn(),document.pointerLockElement&&document.exitPointerLock()),ut==="cine"&&(i==="ArrowRight"||i==="ArrowLeft")&&ar(et.currentTime+(i==="ArrowLeft"?-5:5)),i==="KeyW"&&ut!=="libre"&&Rn("libre"))}),window.addEventListener("keyup",n=>Pi.delete(n.code)),window.addEventListener("pointermove",n=>{if(ut==="libre"&&!oe("#ajustes").open&&n.pointerType==="mouse"&&(document.pointerLockElement===Cn||!rr&&n.target===Cn)){bp(n.movementX,n.movementY);return}if(hi?.id===n.pointerId){bp(n.clientX-hi.x,n.clientY-hi.y),hi.x=n.clientX,hi.y=n.clientY;return}n.pointerType==="mouse"&&fn()}),Cn.addEventListener("pointerdown",n=>{if(fn(),ut==="libre"){if(n.pointerType==="mouse"){Mh();return}Cn.setPointerCapture(n.pointerId),hi={id:n.pointerId,x:n.clientX,y:n.clientY}}}),Cn.addEventListener("lostpointercapture",()=>hi=null),Cn.addEventListener("dblclick",n=>{ut==="cine"&&yh()}),Cn.addEventListener("wheel",n=>{ut==="libre"&&(Ht[5]=oi.clamp(Ht[5]+n.deltaY*.024,33,90),It=!0)},{passive:!0});let e=oe("#joy");function t(n){let i=e.getBoundingClientRect(),a=n.clientX-i.x-i.width/2,s=n.clientY-i.y-i.height/2,o=Math.max(36,Math.hypot(a,s));Ka=[a/o,s/o],e.firstElementChild.style.transform="translate("+36*a/o+"px,"+36*s/o+"px)"}e.onpointerdown=n=>{e.setPointerCapture(n.pointerId),t(n)},e.onpointermove=n=>{e.hasPointerCapture(n.pointerId)&&t(n)},e.onlostpointercapture=()=>{Ka=[0,0],e.firstElementChild.style.transform=""}}try{$a=Mg(),Cg(),Tg(),Rg(),bh(performance.now()),document.body.classList.add("listo"),window.addEventListener("webglcontextlost",()=>Di("Se ha perdido el contexto gr\xE1fico. Vuelve a abrir la sala."))}catch(r){oe("#carga").textContent="No se ha podido iniciar WebGL 2. Prueba en Chrome o Edge con aceleraci\xF3n gr\xE1fica. "+r.message,console.error(r)}
