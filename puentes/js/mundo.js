// El valle: relieve, río con reflejos, cielo, hierba, rocas y árboles.
import { THREE, V, clamp, lerp, sm, smt, azar, ruido, fbm, tex, uni, M, malla, roca, Piezas, comun, Lote, palo, cil } from './base.js';

/* ---------------------------------------------------------------- cielo */
const cieloFS = `
varying vec3 vD; uniform vec3 uS,uCen,uHor,uSolC,uSue; uniform float uCob,uDen,uEsc,uSem;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21)+uSem);p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*vn(p);p=m*p*2.03+7.1;a*=.5;}return s;}
void main(){vec3 d=normalize(vD);float h=max(d.y,0.);float mu=max(dot(d,uS),0.);
 vec3 c=mix(uHor,uCen,1.-exp(-h*4.2));c+=uSolC*(.10*pow(mu,6.)+.28*pow(mu,60.)+1.6*pow(mu,900.));
 if(d.y>.008){vec2 p=d.xz/(d.y+.10)*uEsc;vec2 w=vec2(fb(p*.7+3.),fb(p*.7+9.));float n=fb(p+w*.9);float k=smoothstep(uCob,uCob+.30,n);
  float n2=fb(p+w*.9+uS.xz*.22);float lz=clamp(.55+(n-n2)*2.6,0.,1.);float gr=clamp((n-uCob)*2.2,0.,1.);
  vec3 so=mix(uHor,uCen,.35)*.82+.06,lu=vec3(1.)*mix(vec3(1.),uSolC,.35)*1.25;vec3 nb=mix(lu,so,clamp(gr*.75+(1.-lz)*.55,0.,1.));nb+=uSolC*pow(mu,10.)*.35*(1.-gr);
  float ci=smoothstep(.55,.9,fb(p*vec2(.35,1.3)+20.))*.35; c=mix(c,lu*.95,ci*smoothstep(.05,.4,d.y));
  c=mix(c,nb,k*uDen*smoothstep(.008,.16,d.y));}
 c=mix(c,uHor,exp(-h*26.)*.75);
 if(d.y<0.)c=mix(uHor,uSue,smoothstep(0.,-.12,d.y));
 gl_FragColor=vec4(c,1.);}`;
export function cielo(renderer, e) {
  const s = new THREE.Scene(), u = { uS: { value: e.dir }, uCen: { value: new THREE.Color(e.cenit) }, uHor: { value: new THREE.Color(e.horizonte) }, uSolC: { value: new THREE.Color(e.solColor) }, uSue: { value: new THREE.Color(e.suelo || 0x6b6a4c) }, uCob: { value: e.cobertura ?? .5 }, uDen: { value: e.densidad ?? .9 }, uEsc: { value: e.escala ?? .9 }, uSem: { value: (e.sem || 0) * .137 } };
  for (const k of ['uCen', 'uHor']) u[k].value.multiplyScalar(e.brillo ?? 1);
  const m = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: cieloFS }));
  s.add(m); const rt = new THREE.WebGLCubeRenderTarget(e.res || 1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; new THREE.CubeCamera(1, 100, rt).update(renderer, s); renderer.toneMapping = tm;
  const p = new THREE.PMREMGenerator(renderer), env = p.fromCubemap(rt.texture); p.dispose(); m.geometry.dispose(); m.material.dispose();
  return { fondo: rt.texture, env: env.texture, rt, prt: env, niebla: u.uHor.value.clone() };
}

/* ---------------------------------------------------------------- relieve */
export function relieve(S) {
  const { ancho: A, fondo: F, meandro = 40 } = S.rio, B = S.borde, se = S.semilla * 13.7;
  const eje = z => { const a = Math.max(0, Math.abs(z) - (S.recto || 70)); return meandro * (1 - Math.exp(-a * a / 40000)) * Math.sin(z / 260 + se) * 1.6; };
  const planos = S.planos || [], cam = S.caminos || [];
  const base = (x, z) => {
    const fin = 1 - smt(Math.abs(z), 70, 190), lejB = smt(Math.abs(z), S.recto2 || 16, 60), lad = x > eje(z) ? 1 : -1, d0 = Math.abs(x - eje(z)), lej = smt(Math.hypot(x, z), 60, 260); let h;
    const d = d0 - lejB * (d0 > A * .45 ? 1 : 0) * smt(d0, A * .5, A) * (S.borde.ondula ?? 9) * (fbm(x * .022 + se, z * .022, lad * 3, fin > 0 ? 4 : 2) * 1.6 + .6 * fin * fbm(x * .07, z * .07 + se, lad * 5, 3) + .12);
    const irr = 1 + .12 * ruido(z * .05 + se, x > 0 ? 3.3 : 8.1) + .06 * fin * ruido(z * .21, x > 0 ? 1.3 : 6.1); const fA = S.rio.factor ? S.rio.factor(z) : 1, BA = B.alto * (S.borde.factor ? S.borde.factor(z) : 1), a = A * irr * fA;
    if (d < a) h = -F * (1 - Math.pow(d / a, 2.6)) + .16 * F * ruido(x * .35, z * .22, 2) * sm(1 - d / a);
    else { const t0 = (d - a) / B.ancho, t = Math.max(0, t0 + fin * (B.roca || 0) * .055 * Math.sin(t0 * 17 + 3 * ruido(z * .06, x * .06, 4)) * smt(t0, 0, .25) * (1 - smt(t0, .9, 1.4))), e = 1 - Math.exp(-Math.pow(t, B.pend || 1) * 2.6); h = BA * lerp(e, sm(Math.min(1, t)), .5) * (1 + .10 * ruido(z * .03 + se, x > 0 ? 11 : 21) * lej); h += Math.min(1, t * 2) * (.28 * fbm(x * .09, z * .09, se, 4) * (B.rug || 1) + (B.roca || 0) * .9 * Math.max(0, fbm(x * .28, z * .28, se, 4)) * Math.max(0, 1 - Math.abs(t - .5) * 1.7)); }
    const C = S.colinas; if (C) { const q = smt(d, C.desde, C.hasta); h += q * C.alto * (.55 + .9 * fbm(x * .0045 + se, z * .0045, 1, 5)) + q * 1.5 * ruido(x * .03, z * .03, se); const mq = smt(Math.hypot(x, z * .8), C.montes || 600, 1500); h += mq * (C.montesAlto || 160) * (.5 + 1.1 * Math.max(-.3, fbm(x * .0023 + se, z * .0023, 4, 5))) * smt(d, 60, 420); }
    return h;
  };
  // vías: caminos con cota propia que salen del puente y se funden con el terreno sin pasar de una pendiente razonable
  const vias = (S.vias || []).map(v => { const c = new THREE.CatmullRomCurve3(v.p.map(q => V(q[0], 0, q[1])), false, 'centripetal'), n = Math.max(8, Math.round(c.getLength() / (v.paso || 4))), P = c.getSpacedPoints(n).map(q => [q.x, q.z]), ds = c.getLength() / n, me = i => { let q = 0; for (let k = -2; k <= 2; k++) { const e = P[clamp(i + k, 0, n)]; q += base(e[0], e[1]); } return q / 5; }; let y = v.y; const Y = P.map((_, i) => { if (i * ds > (v.llano ?? 6)) y += clamp(me(i) - y, -(v.pen || .07) * ds, (v.pen || .07) * ds); return y; }); const i0 = Math.ceil((v.llano ?? 6) / ds); for (let k = 0; k < 6; k++) for (let i = i0; i < n; i++) Y[i] = (Y[i - 1] + 2 * Y[i] + Y[i + 1]) / 4; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return { ...v, P, Y, ds, caja: [x0 - 60, x1 + 60, z0 - 60, z1 + 60] }; });
  const enVia = (v, x, z) => { if (x < v.caja[0] || x > v.caja[1] || z < v.caja[2] || z > v.caja[3]) return null; let m = 1e9, y = 0, s = 0, al = 0; const P = v.P; for (let i = 0; i < P.length - 1; i++) { const ax = P[i][0], az = P[i][1], bx = P[i + 1][0] - ax, bz = P[i + 1][1] - az, t = clamp(((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz)), dx = x - ax - t * bx, dz = z - az - t * bz, d = dx * dx + dz * dz; if (d < m) { m = d; y = lerp(v.Y[i], v.Y[i + 1], t); s = (i + t) / (P.length - 1); } } m = Math.sqrt(m); if (s <= 0) { const bx = P[1][0] - P[0][0], bz = P[1][1] - P[0][1], l = Math.hypot(bx, bz); al = Math.max(0, -((x - P[0][0]) * bx + (z - P[0][1]) * bz) / l); m = Math.abs((x - P[0][0]) * bz - (z - P[0][1]) * bx) / l; } return [m, y, s, al]; };
  const plano = (p, x, z, h, f) => { const dx = Math.max(0, Math.abs(x - p.x) - p.rx), dz = Math.max(0, Math.abs(z - p.z) - p.rz), d = Math.hypot(dx, dz); if (d > 60) return 0; return 1 - smt(Math.max(0, d - (p.ru ?? (p.cab ? 0 : 1.6)) * (.5 + .9 * ruido(x * .16 + 3, z * .16, p.x))), 0, p.cab ? Math.min(f, 3) : Math.max(f, Math.abs(h - p.y) * 1.25)); };
  const pone = (p, x, z, h) => { const k = plano(p, x, z, h, p.f || 4); return k > 0 ? lerp(h, p.y + (p.px || 0) * (x - p.x) + .05 * ruido(x * .5, z * .5, 3), k) : h; };
  const alt = (x, z) => { let h = base(x, z); for (const p of planos) if (!p.cab) h = pone(p, x, z, h); for (const v of vias) { const q = enVia(v, x, z); if (q) { const k = (1 - smt(q[0] - v.w * .5 - .5, 0, Math.max(v.f || 4, Math.abs(h - q[1]) * 1.5))) * (1 - smt(q[3], .5, 4.5)); if (k > 0) h = lerp(h, q[1], k); } } for (const p of planos) if (p.cab) h = pone(p, x, z, h); return h; };
  const pisado = (x, z) => { let k = 0; const n1 = ruido(x * .7, z * .7, 6), n2 = ruido(x * .19, z * .19, 2); for (const p of planos) if (p.t !== 0) { const dx = Math.max(0, Math.abs(x - p.x) - p.rx), dz = Math.max(0, Math.abs(z - p.z) - p.rz); k = Math.max(k, (p.t ?? .8) * (1 - smt(Math.hypot(dx, dz) + 1.1 * n1 + 2.4 * n2, 0, 2.6))); }
    const huella = (d, w) => { const r = w > 2 ? Math.min(Math.abs(d - .78), d > 1.1 ? 9 : 9) : 9; return Math.max((1 - smt(d + .5 * n1 + .4 * n2, w * .38, w * .62)) * (w > 2 ? .62 : .95), w > 2 ? 1 - smt(r + .16 * n1, .2, .5) : 0); };
    for (const v of vias) { if (v.t === 0) continue; const q = enVia(v, x, z); if (q && q[0] < v.w * 1.4 && q[3] < 1) k = Math.max(k, huella(q[0], v.w)); }
    for (const c of cam) for (let i = 0; i < c.p.length - 1; i++) { const [ax, az] = c.p[i], [bx, bz] = c.p[i + 1], l2 = (bx - ax) ** 2 + (bz - az) ** 2, t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l2), d = Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)) + .8 * ruido(x * .11, z * .11, 9); if (d < c.w * 1.4) k = Math.max(k, huella(Math.abs(d), c.w)); } return k; };
  return { alt, eje, pisado, vias, enVia };
}
function ejeCoord(paso, n1, max, n2) { const c = [0]; let r = 1.02; for (let k = 0; k < 60; k++) { const s = paso * (Math.pow(r, n2) - 1) / (r - 1) * r; r += s < max - paso * n1 ? .004 : -.002; } let s = paso; for (let i = 0; i < n1; i++) c.push(c[c.length - 1] + paso); for (let i = 0; i < n2; i++) { s *= r; c.push(c[c.length - 1] + s); } return [...c.slice(1).reverse().map(v => -v), ...c]; }

const terFS = `
 vec2 u0=vWP.xz; vec3 an=abs(normalize(vWN)); an=pow(an,vec3(4.)); an/=an.x+an.y+an.z;
 vec4 a1=texture2D(tSue,u0*.21),a2=texture2D(tSue,u0.yx*.053+.37); vec3 cS=mix(a1.rgb,a2.rgb,.42);
 float man=texture2D(tTie,u0*.011).g,ma2=texture2D(tTie,u0.yx*.0031+.4).g,ma3=texture2D(tTie,u0*.043+.7).g; cS=mix(vec3(dot(cS,vec3(.3,.6,.1))),cS,.80)*mix(uH1,uH2,smoothstep(.36,.62,man+aWv.z*.18));
 float ve=smoothstep(.34,.60,ma2*.55+ma3*.45-aWv.z*.10); cS*=mix(vec3(1.02,.97,.84),vec3(.60,.74,.42),ve)*(.84+.42*ma3);
 vec4 t1=texture2D(tTie,u0*.27),t2=texture2D(tTie,u0.yx*.071+.2); vec3 cT=mix(t1.rgb,t2.rgb,.35)*uT;
 vec3 cR=(texture2D(tRoc,vWP.xy*.16).rgb*an.z+texture2D(tRoc,vWP.zy*.16).rgb*an.x+texture2D(tRoc,u0*.16).rgb*an.y)*uR;
 float lt=dot(t1.rgb,vec3(.33)),lr=dot(cR,vec3(.33));
 float kT=smoothstep(.32,.68,aWv.x+(lt-.4)*.55), kR=smoothstep(.35,.65,aWv.y+(lr-.4)*.5);
 vec3 cc=mix(mix(cS,cT,kT),cR,kR);
 float dn=1.-smoothstep(2.,14.,length(vViewPosition)); if(dn>0.){vec3 d1=texture2D(tSue,u0*1.13).rgb/max(textureLod(tSue,u0,9.).rgb,.03),d2=texture2D(tTie,u0*1.31).rgb/max(textureLod(tTie,u0,9.).rgb,.03);cc*=mix(vec3(1.),clamp(.35+.65*mix(d1,d2,max(kT,kR)),.3,1.8),dn*.8);}
 float hm=1.-smoothstep(uAgua+.02,uAgua+.45,vWP.y); cc*=1.-.45*hm; cc=mix(cc,cc*vec3(.62,.75,.62),smoothstep(uAgua-.1,uAgua-2.5,vWP.y)); if(vWP.y<uAgua){float k1=texture2D(tAn,u0*.23+uT0*.031).x,k2=texture2D(tAn,u0*.19-uT0*.027).y;cc*=1.+1.5*pow(1.-abs(k1-k2)*2.6>0.?1.-abs(k1-k2)*2.6:0.,7.)*smoothstep(uAgua-2.2,uAgua-.1,vWP.y);}
 diffuseColor.rgb=cc*(1.+.06*aWv.z);`;
const terNM = `
 vec3 nS=texture2D(nSue,u0*.21).xyz*2.-1.,nT=texture2D(nTie,u0*.27).xyz*2.-1.;
 vec3 nR=(texture2D(nRoc,vWP.xy*.16).xyz*an.z+texture2D(nRoc,vWP.zy*.16).xyz*an.x+texture2D(nRoc,u0*.16).xyz*an.y)*2.-1.;
 vec3 nn=mix(mix(nS*vec3(.8,.8,1.),nT*vec3(.9,.9,1.),kT),nR*vec3(1.5,1.5,1.),kR);
 vec3 Tx=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),Tz=normalize((viewMatrix*vec4(0.,0.,-1.,0.)).xyz);
 normal=normalize(normal*nn.z+Tx*nn.x+Tz*nn.y);`;

/* ---------------------------------------------------------------- agua */
const aguaVS = `#include <common>
#include <shadowmap_pars_vertex>
attribute float prof; attribute vec2 cor; varying float vPr; varying vec2 vCo; varying vec3 vW; varying vec4 vRe; uniform mat4 uRM;
#include <fog_pars_vertex>
void main(){vPr=prof;vCo=cor;vW=position;vRe=uRM*vec4(position,1.);vec4 mvPosition=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
vec4 worldPosition=vec4(position,1.);
#include <shadowmap_vertex>
}`;
const aguaFS = `#include <common>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
uniform sampler2D tN,tRe; uniform samplerCube tCi; uniform float uT,uVel,uCaudal,uConRe; uniform vec3 uS,uSolC,uHondo,uSomero; uniform vec4 uSeco[4]; uniform vec4 uPil[8]; uniform float uPilA[8]; uniform float uOnda;
varying float vPr; varying vec2 vCo; varying vec3 vW; varying vec4 vRe;
#include <fog_pars_fragment>
vec3 nm(vec2 p){return texture2D(tN,p).xyz*2.-1.;}
void main(){
 for(int i=0;i<4;i++){vec4 s=uSeco[i];if(s.z>0.&&abs(vW.x-s.x)<s.z&&abs(vW.z-s.y)<s.w)discard;}
 vec2 q=vCo; float est=0.,esp=0.; float e1=texture2D(tN,q*.31+vec2(uT*.01,-uVel*uT*.07)).x;
 for(int i=0;i<8;i++){vec4 p=uPil[i];if(p.z<=0.)continue;vec2 r=vec2(vW.x-p.x,vW.z-p.y);vec2 dd=max(abs(r)-p.zw,0.);float d=length(dd);
  float pa=abs(uPilA[i]);if(!(uPilA[i]<0.&&(d<=0.||abs(r.y)>p.w)))esp=max(esp,pa*smoothstep(.34+.5*e1,-.02,d+(e1-.5)*.35)); float ab=r.y-p.w; float la=p.z*(1.+max(ab,0.)*.05);
  est=max(est,pa*smoothstep(la+.7,la-.6,abs(r.x))*smoothstep(-.6,.8,ab)*exp(-max(ab,0.)*.10)*.8);
  q.x+=pa*sign(r.x)*exp(-d*.9)*.35*step(ab,1.);}
 float v=uVel; float f1=fract(uT*.18),f2=fract(uT*.18+.5); float w=abs(f1*2.-1.);
 float rap=1.+est*1.2; vec2 b=vec2(0.,-v);
 vec3 na=nm(q*.11+b*f1*.62),nb=nm(q*.11+.37+b*f2*.62); vec3 n1=mix(na,nb,w);
 vec3 nc=nm(q.yx*.33+vec2(-v*uT*.11,uT*.012)),nd=nm(q*.021+vec2(uT*.002,-v*uT*.012));
 vec2 nx=(n1.xy*.55+nc.xy*.45*rap+nd.xy*.5)*uOnda; vec3 N=normalize(vec3(nx.x,1.,-nx.y));
 vec3 E=normalize(cameraPosition-vW); float nv=max(dot(N,E),.02); float dis=length(cameraPosition-vW);
 N=normalize(mix(N,vec3(0.,1.,0.),smoothstep(60.,420.,dis)*.7));
 float F=.02+.98*pow(1.-nv,5.);
 vec3 R=reflect(-E,N);R.y=abs(R.y); vec3 rc=textureCube(tCi,vec3(-R.x,R.yz),1.5).rgb;
 if(uConRe>.5){vec2 ru=vRe.xy/vRe.w+N.xz*vec2(.055,.10)*clamp(18./dis,.25,1.); vec4 rr=textureLod(tRe,clamp(ru,.002,.998),1.35);rc=mix(rc,rr.rgb,.96);}
 float pr=max(vPr,0.); float op=1.-exp(-pr*uCaudal);
 vec3 agu=mix(uSomero,uHondo,1.-exp(-pr*.75));
 float so=getShadowMask()*nube(vW); float dif=mix(.42,.55+.45*max(uS.y,0.),so); agu*=dif;
 vec3 H=normalize(uS+E); float sp=pow(max(dot(N,H),0.),380.)*1.7*so; rc=min(rc,vec3(1.7));
 vec3 col=mix(agu,rc,F); float al=clamp(op+F*.9,0.,1.);
 float te=texture2D(tN,q*.55+b*uT*.10).x*.42+texture2D(tN,q*1.27+vec2(uT*.03,-v*uT*.2)).y*.36+texture2D(tN,q*3.3+vec2(-uT*.04,-v*uT*.26)).x*.24*smoothstep(60.,8.,dis)+.12*smoothstep(8.,60.,dis);
 float or=smoothstep(.34,.02,pr)*step(.001,pr)*.55; float ma=clamp(esp*1.05+est*.40*smoothstep(.35,.65,e1)+or*.9,0.,1.); float es=ma*smoothstep(.46-.10*ma,.74-.06*ma,te); es=mix(es,ma*.32,smoothstep(25.,90.,dis));
 col=mix(col,vec3(.74,.79,.78)*(.45+.6*uS.y)*mix(.5,1.05,so),es*.72); al=max(al,es);
 col+=uSolC*sp*(1.-es); al=clamp(al+sp*.2+(1.-so)*.12*op,0.,1.); al*=smoothstep(-.02,.05,vPr);
 gl_FragColor=vec4(col,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 float ff=1.-exp(-fogDensity*fogDensity*1.5*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor*vec3(.93,.97,1.03),fogColor+uSolF,pow(max(dot(-E,uS),0.),5.)),ff);gl_FragColor.a=max(gl_FragColor.a,ff);
}`;

/* ---------------------------------------------------------------- árboles */
let ARB = null;
export async function cargarArboles() {
  const j = await (await fetch('datos/arboles.json')).json(), b = Uint8Array.from(atob(j.bin), c => c.charCodeAt(0)).buffer; ARB = {};
  for (const k in j.esp) { const e = j.esp[k]; ARB[k] = {};
    for (const n of ['tronco', 'hojas']) { const d = e[n], p16 = new Int16Array(b, d.p, d.n * 3), q = new Int8Array(b, d.q, d.n * 4), P = new Float32Array(d.n * 3), N = new Float32Array(d.n * 3);
      for (let i = 0; i < d.n * 3; i++) P[i] = p16[i] / 16000; for (let i = 0; i < d.n; i++) for (let c = 0; c < 3; c++) N[i * 3 + c] = q[i * 4 + c] / 127;
      if (n === 'hojas') { let y0 = 9, y1 = 0; for (let i = 1; i < P.length; i += 3) { y0 = Math.min(y0, P[i]); y1 = Math.max(y1, P[i]); } const cy = lerp(y0, y1, .42); for (let i = 0; i < d.n; i++) { const v = V(P[i * 3], (P[i * 3 + 1] - cy) * .8, P[i * 3 + 2]).normalize(); v.y += .35; v.normalize(); N[i * 3] = v.x; N[i * 3 + 1] = v.y; N[i * 3 + 2] = v.z; } }
      const g = new THREE.BufferGeometry(); if (n === 'hojas') { let y0 = 9, y1 = 0, rm = 0; for (let i = 0; i < P.length; i += 3) { y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1]); rm = Math.max(rm, Math.hypot(P[i], P[i + 2])); } const cy = (y0 + y1) / 2, C = new Float32Array(d.n * 3); for (let i = 0; i < d.n; i++) { const e = Math.hypot(P[i * 3] / rm, (P[i * 3 + 1] - cy) / (y1 - cy), P[i * 3 + 2] / rm), c = clamp(.38 + .62 * Math.pow(e, 1.4) + .25 * ruido(P[i * 3] * 9, P[i * 3 + 1] * 9, P[i * 3 + 2] * 9)); C[i * 3] = c * 1.04; C[i * 3 + 1] = c; C[i * 3 + 2] = c * .92; } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); } g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(b, d.uv, d.n * 2).slice(), 2)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, d.i, d.t * 3).slice(), 1)); ARB[k][n] = g; } }
}
export function arbolSuelto(k, alto) { const g = new THREE.Group(), t = new THREE.Mesh(ARB[k].tronco, M('corteza')), h = new THREE.Mesh(ARB[k].hojas, matHoja(k)); for (const o of [t, h]) { o.castShadow = o.receiveShadow = true; o.userData.fantasma = 1; o.userData.prestada = 1; g.add(o); } h.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex[hojaDe[k]], alphaTest: .42 }); g.scale.setScalar(alto); return g; }
const VIENTO = (amp, alt) => s => { s.uniforms.uT = uni.tiempo; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 ip=instanceMatrix[3].xyz; float fz=${alt}; transformed.x+=fz*${amp}*(sin(uT*1.7+ip.x*.35+ip.z*.2)+.5*sin(uT*4.1+position.y*9.+ip.z)); transformed.z+=fz*${amp}*.6*cos(uT*1.3+ip.z*.3+position.x*7.);
  #endif`); };
const hojaDe = { roble: 'hoja_roble', roble2: 'hoja_roble', fresno: 'hoja_fresno', pino: 'hoja_pino', mata: 'hoja_fresno' };
const matH = {};
function matHoja(k) { if (!matH[k]) { const m = matH[k] = new THREE.MeshStandardMaterial({ map: tex[hojaDe[k]], alphaTest: .36, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .8, vertexColors: true, color: k === 'pino' ? 0xc8d4a8 : k === 'mata' ? 0xd8dca0 : 0xe6e3a8 }); m.onBeforeCompile = s => { comun(s); VIENTO('.012', 'position.y*position.y')(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;').replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*.16*vec3(1.,1.05,.5);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'hoja'; } return matH[k]; }
const imp = {}; // imágenes de árbol ya capturadas: 4 lados por 3 alturas de mirada
export function olvidarImpostores() { for (const k in imp) delete imp[k]; }
function impostor(renderer, k) {
  if (imp[k]) return imp[k]; const sc = new THREE.Scene(), c = 320, rt = new THREE.WebGLRenderTarget(c * 4, c * 3, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const h = new THREE.Mesh(ARB[k].hojas, new THREE.MeshBasicMaterial({ map: tex[hojaDe[k]], alphaTest: .4, side: THREE.DoubleSide, vertexColors: true })), t = new THREE.Mesh(ARB[k].tronco, new THREE.MeshBasicMaterial({ map: tex.corteza, color: 0xa09080 })); sc.add(h, t);
  const b = new THREE.Box3().setFromObject(h).union(new THREE.Box3().setFromObject(t)), an = Math.max(-b.min.x, b.max.x, -b.min.z, b.max.z, .3), H = Math.hypot(an, .5) * 1.04, cam = new THREE.OrthographicCamera(-H, H, H, -H, .1, 9);
  const old = renderer.getRenderTarget(), ca = renderer.getClearAlpha(), cc = renderer.getClearColor(new THREE.Color()), tm = renderer.toneMapping, ac = renderer.autoClear, sh = renderer.shadowMap.needsUpdate; renderer.toneMapping = THREE.NoToneMapping; renderer.autoClear = false; renderer.shadowMap.needsUpdate = false; renderer.setClearColor(k === 'pino' ? 0x2c3a1c : 0x4a5a22, 0); rt.viewport.set(0, 0, c * 4, c * 3); renderer.setRenderTarget(rt); renderer.clear();
  for (let e = 0; e < 3; e++) for (let a = 0; a < 4; a++) { const el = [0, .65, 1.25][e], az = a * 1.571 + .3; cam.position.set(Math.sin(az) * Math.cos(el) * 4, .5 + Math.sin(el) * 4, Math.cos(az) * Math.cos(el) * 4); cam.lookAt(0, .5, 0); cam.updateMatrixWorld(); rt.viewport.set(a * c, e * c, c, c); renderer.setRenderTarget(rt); renderer.render(sc, cam); }
  rt.viewport.set(0, 0, c * 4, c * 3); renderer.setRenderTarget(old); renderer.setClearColor(cc, ca); renderer.toneMapping = tm; renderer.autoClear = ac; renderer.shadowMap.needsUpdate = sh; return imp[k] = { t: rt.texture, H, px: c };
}
function matImpostor(k, im) { const m = new THREE.MeshStandardMaterial({ alphaTest: .4, alphaToCoverage: true, roughness: .8, color: k === 'pino' ? 0xc8d4a8 : k === 'mata' ? new THREE.Color(0xc4d49a).multiplyScalar(.80) : 0xe6e3a8 }), u = { tIm: { value: im.t }, uH: { value: im.H }, uPx: { value: im.px } };
  m.onBeforeCompile = s => { comun(s); Object.assign(s.uniforms, u); s.vertexShader = 'varying vec4 vU12;varying vec3 vMq,vRv,vUv_,vFv;uniform float uH;\n' + s.vertexShader.replace('#include <project_vertex>', `vec3 ip=instanceMatrix[3].xyz;float es=length(instanceMatrix[1].xyz);vec3 ce=ip+vec3(0.,es*.5,0.);vec3 F=normalize(cameraPosition-ce+vec3(1e-3,0.,1e-3));vec3 Rr=normalize(cross(vec3(0.,1.,0.),F)),Uu=cross(F,Rr);float el=asin(clamp(F.y,0.,1.));float qe=clamp(el<.65?el/.65:1.+(el-.65)/.6,0.,2.);float q0=floor(min(qe,.999+step(1.,qe)));q0=min(q0,1.);
  float ca=floor(fract(ip.x*.37+ip.z*.71)*4.);vec2 u0=clamp(uv,.004,.996);float gi=step(.5,fract(ip.x*1.7+ip.z*.3));if(gi>.5)u0.x=1.-u0.x;vU12=vec4((vec2(ca,q0)+u0)/vec2(4.,3.),(vec2(ca,q0+1.)+u0)/vec2(4.,3.));vMq=vec3(position.xy/uH,smoothstep(0.,1.,qe-q0));
  vRv=(viewMatrix*vec4(Rr,0.)).xyz;vUv_=(viewMatrix*vec4(Uu,0.)).xyz;vFv=(viewMatrix*vec4(F,0.)).xyz;vec4 mvPosition=viewMatrix*vec4(ce+(Rr*position.x+Uu*position.y)*es,1.);gl_Position=projectionMatrix*mvPosition;`);
    s.fragmentShader = 'varying vec4 vU12;varying vec3 vMq,vRv,vUv_,vFv;uniform sampler2D tIm;uniform float uPx;\n' + s.fragmentShader.replace('#include <map_fragment>', `vec4 tc=mix(texture2D(tIm,vU12.xy),texture2D(tIm,vU12.zw),vMq.z);vec2 dx_=dFdx(vU12.xy)*uPx*vec2(4.,3.),dy_=dFdy(vU12.xy)*uPx*vec2(4.,3.);float lod=max(0.,.5*log2(max(dot(dx_,dx_),dot(dy_,dy_))));tc.a*=1.+lod*.22;diffuseColor*=tc;`).replace('#include <normal_fragment_begin>', 'vec2 qn=vMq.xy*1.25;vec3 normal=normalize(vRv*qn.x+vUv_*qn.y+vFv*sqrt(max(.08,1.-dot(qn,qn)))+(viewMatrix*vec4(0.,.4,0.,0.)).xyz);vec3 nonPerturbedNormal=normal;float faceDirection=1.;').replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*.14*vec3(1.,1.05,.5);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'impostor'; return m; }

/* ---------------------------------------------------------------- mundo */
export class Mundo {
  constructor(renderer, S, Q) {
    this.S = S; this.Q = Q; const g = this.g = new THREE.Group(), R = relieve(S); this.alt = R.alt; this.eje = R.eje; this.pisado = R.pisado;
    // relieve
    const paso = S.paso || .55, c = ejeCoord(paso, Q.terreno, 1700, 58), n = c.length, P = new Float32Array(n * n * 3), W = new Float32Array(n * n * 3), I = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = (j * n + i) * 3, x = c[i], z = c[j]; P[o] = x; P[o + 1] = R.alt(x, z); P[o + 2] = z; }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(P, 3)); tg.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1)); tg.computeVertexNormals(); const N = tg.attributes.normal.array;
    for (let o = 0; o < P.length; o += 3) { const x = P[o], y = P[o + 1], z = P[o + 2], ny = N[o + 1], rr = ruido(x * .12, z * .12, 7) * .5 + ruido(x * .5, z * .5, 9) * .3; W[o] = clamp(Math.max(R.pisado(x, z), smt(y, .75 + rr, .1 + rr * .4)) + .12 * rr); W[o + 1] = clamp(smt(ny, .86 + rr * .12, .66 + rr * .1) + (S.borde.roca || 0) * .35 * smt(ny, .97, .8) * (rr + .4)) * (1 - R.pisado(x, z) * .8); W[o + 2] = fbm(x * .02, z * .02, 5, 3) * 2; }
    tg.setAttribute('aW', new THREE.BufferAttribute(W, 3));
    const C = (h, k = 1) => ({ value: new THREE.Color(h).multiplyScalar(k) });
    const tm = new THREE.MeshStandardMaterial({ roughness: .96 }); tm.onBeforeCompile = s => { comun(s); s.uniforms.uT0 = uni.tiempo; s.uniforms.tAn = { value: tex.agua_n }; Object.assign(s.uniforms, { tSue: { value: tex.suelo }, tTie: { value: tex.tierra }, tRoc: { value: tex.roca }, nSue: { value: tex.suelo_n }, nTie: { value: tex.tierra_n }, nRoc: { value: tex.roca_n }, uAgua: uni.agua, uH1: C(S.hierba?.c1 || 0xf0f0d0, 1.05), uH2: C(S.hierba?.c2 || 0xffe9b8, 1.05), uT: C(S.tierraC || 0xe8d8bc), uR: C(S.rocaC || 0xe6dccb, 1.05) });
      s.vertexShader = 'attribute vec3 aW;varying vec3 aWv,vWP,vWN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\naWv=aW;vWP=position;vWN=normal;');
      s.fragmentShader = 'varying vec3 aWv,vWP,vWN;uniform sampler2D tSue,tTie,tRoc,nSue,nTie,nRoc;uniform float uAgua,uT0;uniform sampler2D tAn;uniform vec3 uH1,uH2,uT,uR;\n' + s.fragmentShader.replace('#include <map_fragment>', terFS).replace('#include <normal_fragment_maps>', terNM).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*mix(1.,.45,hm);'); };
    const ter = this.ter = new THREE.Mesh(tg, tm); ter.receiveShadow = true; ter.castShadow = true; ter.frustumCulled = false; g.add(ter);
    this.vias = R.vias; this.enVia = R.enVia; this.altF = R.alt; const ic = v => { let a = 0, b = n - 2; if (v <= c[0]) return 0; if (v >= c[n - 1]) return n - 2; while (a < b) { const m = (a + b + 1) >> 1; c[m] <= v ? a = m : b = m - 1; } return a; };
    this.alt = (x, z) => { const i = ic(x), j = ic(z), u = clamp((x - c[i]) / (c[i + 1] - c[i])), v = clamp((z - c[j]) / (c[j + 1] - c[j])), o = j * n + i, A = P[o * 3 + 1], B = P[(o + 1) * 3 + 1], C = P[(o + n) * 3 + 1], D = P[(o + n + 1) * 3 + 1]; return u + v <= 1 ? A + u * (B - A) + v * (C - A) : D + (1 - u) * (C - D) + (1 - v) * (B - D); }; // misma altura que el triángulo dibujado
    this.troncos = []; this.agua(renderer); this.piedras(); this.hierba(); this.arboles(renderer); this.aves(0, 0, S.aves?.[0] ?? 24, S.aves?.[1] ?? 55);
  }
  agua(renderer) {
    const { S, Q } = this, A = S.rio.ancho * 1.25 + 4, nx = 46, zs = ejeCoord(S.paso ? S.paso * 1.6 : 1, 90, 1500, 40), P = [], D = [], C = [], I = [];
    zs.forEach((z, j) => { for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1, x = this.eje(z) + Math.sign(u) * Math.pow(Math.abs(u), .8) * A; P.push(x, 0, z); D.push(-this.altF(x, z)); C.push(x - this.eje(z), z); } if (j) for (let i = 0; i < nx; i++) { const a = (j - 1) * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('prof', new THREE.Float32BufferAttribute(D, 1)); g.setAttribute('cor', new THREE.Float32BufferAttribute(C, 2)); g.setIndex(I);
    this.rRT = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: Q.reflejo > .4 ? 4 : 0, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const v4 = n => Array.from({ length: n }, () => new THREE.Vector4());
    this.uA = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), tN: { value: tex.agua_n }, tRe: { value: this.rRT.texture }, uNub: uni.nub, uSolW: uni.sol, uSolF: uni.solF, tCi: { value: null }, uT: uni.tiempo, uVel: { value: S.rio.vel ?? 1 }, uCaudal: { value: S.rio.turbio ?? 1.1 }, uConRe: { value: Q.reflejo ? 1 : 0 }, uS: { value: V(0, 1, 0) }, uSolC: { value: new THREE.Color() }, uHondo: { value: new THREE.Color(S.rio.hondo || 0x16302b) }, uSomero: { value: new THREE.Color(S.rio.somero || 0x4d6650) }, uSeco: { value: v4(4) }, uPil: { value: v4(8) }, uPilA: { value: new Array(8).fill(0) }, uRM: { value: new THREE.Matrix4() }, uOnda: { value: S.rio.onda ?? .16 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.uA, vertexShader: aguaVS, fragmentShader: aguaFS, transparent: true, fog: true, lights: true, depthWrite: true });
    this.agu = new THREE.Mesh(g, m); this.agu.receiveShadow = true; this.agu.frustumCulled = false; this.agu.renderOrder = 2; this.g.add(this.agu);
    this.rCam = new THREE.PerspectiveCamera();
  }
  pila(i, x, z, hx, hz, a = 1) { this.uA.uPil.value[i].set(x, z, hx, hz); this.uA.uPilA.value[i] = a; }
  seco(i, x, z, hx, hz) { this.uA.uSeco.value[i].set(x, z, hx, hz); }
  reflejarCon(renderer, scene, cam) { // cámara especular bajo el plano del agua, con recorte oblicuo
    if (!this.Q.reflejo || cam.position.y < .05) return; this.nRe = (this.nRe || 0) + 1; if (this.saltaRe > 1 && this.nRe % this.saltaRe) return; const r = this.rCam, d = renderer.getDrawingBufferSize(new THREE.Vector2()), w = Math.max(16, d.x * this.Q.reflejo | 0), h = Math.max(16, d.y * this.Q.reflejo | 0); if (this.rRT.width !== w || this.rRT.height !== h) this.rRT.setSize(w, h);
    const p = V().setFromMatrixPosition(cam.matrixWorld), dir = V(0, 0, -1).applyQuaternion(cam.getWorldQuaternion(new THREE.Quaternion())), up = V(0, 1, 0).applyQuaternion(cam.getWorldQuaternion(new THREE.Quaternion()));
    r.position.set(p.x, -p.y, p.z); r.up.set(up.x, -up.y, up.z); r.lookAt(p.x + dir.x, -p.y - dir.y, p.z + dir.z); r.near = cam.near; r.far = cam.far; r.updateMatrixWorld(); r.projectionMatrix.copy(cam.projectionMatrix);
    this.uA.uRM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);
    const pl = new THREE.Plane(V(0, 1, 0), -.02).applyMatrix4(r.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), pm = r.projectionMatrix, q = new THREE.Vector4((Math.sign(cp.x) + pm.elements[8]) / pm.elements[0], (Math.sign(cp.y) + pm.elements[9]) / pm.elements[5], -1, (1 + pm.elements[10]) / pm.elements[14]); cp.multiplyScalar(2 / cp.dot(q));
    pm.elements[2] = cp.x; pm.elements[6] = cp.y; pm.elements[10] = cp.z + 1; pm.elements[14] = cp.w; r.projectionMatrixInverse.copy(pm).invert();
    this.agu.visible = false; if (this.hie) this.hie.visible = false; if (this.sAr) this.sAr.visible = false; 
    const o = renderer.getRenderTarget(), tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; renderer.setRenderTarget(this.rRT); renderer.clear(); renderer.render(scene, r); renderer.setRenderTarget(o); renderer.toneMapping = tm; this.agu.visible = true; if (this.hie) this.hie.visible = true; if (this.sAr) this.sAr.visible = true;
  }
  piedras() {
    const { S } = this, R = azar(S.semilla + 5), pz = this.pie = new Piezas('penasco'), G = [1, 2, 3, 4, 5].map(i => roca(1, .72, .86, i, this.Q.nivel === 'baja' ? 2 : 3, .22)), A = S.rio.ancho, ev = S.evitar || (() => false); let n = 0, it = 0;
    const max = S.rocas ?? 150; while (n < max && it++ < max * 9) { const z = R.s(R() < .6 ? 34 : 90), sd = R() < .5 ? -1 : 1, x = this.eje(z) + sd * (A + (R() - .35) * (S.borde.ancho * .8 + 3)), y = this.alt(x, z); if (ev(x, z) || this.pisado(x, z) > .3 || this.enVias(x, z) < 1.5) continue; const s = Math.pow(R(), 3) * (S.rocaMax || 1.6) + .16; if (y > S.borde.alto * .85 && R() < .8) continue; if (y < -.8 && s < .5) continue; n++;
      pz.add(R.e(G), { p: V(x, y + s * .12, z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(R.s(.4), R() * 6.3, R.s(.4))), color: new THREE.Color().setHSL(.09, .06 + R() * .08, .55 + R() * .3) }); }
    // tamaños variados: se aplica la escala en la propia matriz al terminar
    pz.fin(this.g); if (!pz.b) return; const m = new THREE.Matrix4(), R2 = azar(S.semilla + 6); pz.update(0); pz.L.forEach(e => { const s = Math.pow(R2(), 3) * (S.rocaMax || 1.6) + .22; m.compose(e.p, e.q, V(s, s * (.7 + R2() * .4), s)); pz.b.setMatrixAt(e.id, m); });
  }
  hierba() { // dos alfombras de matas que siguen a la cámara; la altura y la densidad salen de un mapa del terreno
    const { S, Q } = this, H = S.hierba || {}, n = Q.hierba * (H.n ?? 1) | 0; if (!n) return; const R = azar(S.semilla + 9), P = [], I = [], C = [], F = [];
    const N = 512, Rm = H.mapa || 128, D = new Uint16Array(N * N * 4), hf = THREE.DataUtils.toHalfFloat, ev = S.evitar || (() => false), A = new Float32Array(N * N), pa = 2 * Rm / N; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) A[j * N + i] = this.alt((i + .5) * pa - Rm, (j + .5) * pa - Rm);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i, x = (i + .5) * pa - Rm, z = (j + .5) * pa - Rm, y = A[o]; let d = 0; if (y > .25 && i > 1 && j > 1 && i < N - 2 && j < N - 2 && !ev(x, z)) { const p = Math.hypot(A[o + 1] - A[o - 1], A[o + N] - A[o - N]) / (2 * pa); d = clamp(.72 + ruido(x * .13, z * .13, 4) * .9 + ruido(x * .031, z * .031, 8) * .6) * (1 - smt(p, .62, 1.1)) * smt(y, .25, .7); if (d > 0) d *= clamp(1 - this.pisado(x, z) * 1.35); } D[o * 4] = hf(y); D[o * 4 + 1] = hf(d); D[o * 4 + 2] = hf(clamp(.42 + ruido(x * .05, z * .05, 8) * 1.1)); D[o * 4 + 3] = hf(clamp(.55 + ruido(x * .09, z * .09, 14) * 1.3)); }
    const tm = this.tMap = new THREE.DataTexture(D, N, N, THREE.RGBAFormat, THREE.HalfFloatType); tm.minFilter = tm.magFilter = THREE.LinearFilter; tm.needsUpdate = true;
    const ba = Q.nivel === 'baja', sg = ba ? 2 : 3; for (let k = 0; k < (ba ? 7 : 9); k++) { const a = R() * 6.28, d = R() * .20, x = Math.cos(a) * d, z = Math.sin(a) * d, b = R() * 6.28, w = (.013 + R() * .010) * (ba ? 1.3 : 1), h = .45 + R() * .55, in_ = .12 + R() * .34, o = P.length / 3, ex = Math.cos(b), ez = Math.sin(b);
      for (let j = 0; j <= sg; j++) { const t = j / sg, ww = w * (1 - t * .95), bx = x + ez * in_ * t * t, bz = z - ex * in_ * t * t, y = h * t * (1 - .12 * t); P.push(bx - ex * ww, y, bz - ez * ww, bx + ex * ww, y, bz + ez * ww); C.push(t, t); F.push(0, 0); if (j) { const q = o + (j - 1) * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
    for (let k = 0; k < (ba ? 1 : 3); k++) { const a = k * 2.1 + .4, x = Math.cos(a) * .09, z = Math.sin(a) * .09, y = .86 + k * .09, o = P.length / 3; P.push(x, y - .012, z); C.push(.9); F.push(1); for (let q = 0; q < 6; q++) { const b = q / 6 * 6.283, r = .021; P.push(x + Math.cos(b) * r, y + .012, z + Math.sin(b) * r); C.push(1); F.push(1); } for (let q = 0; q < 6; q++) I.push(o, o + 1 + (q + 1) % 6, o + 1 + q); }
    this.hie = new THREE.Group(); this.g.add(this.hie); this.uH = [];
    for (const [L, nn, esc, an, sem] of [[H.r1 || 34, n * .62 | 0, 1, 1, 1], [H.r2 || 130, n * .38 | 0, 1.45, 3.1, 2]]) { const g = new THREE.InstancedBufferGeometry(), X = new Float32Array(nn * 4), R2 = azar(S.semilla * 7 + sem); for (let i = 0; i < nn * 4; i++) X[i] = R2() * (i % 4 === 3 ? 6.283 : 1);
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(C, 1)); g.setAttribute('aF', new THREE.Float32BufferAttribute(F, 1)); g.setAttribute('aI', new THREE.InstancedBufferAttribute(X, 4)); g.setIndex(I); g.instanceCount = nn;
      const u = { uCen: { value: new THREE.Vector2() }, uL: { value: L }, uMap: { value: tm }, uRm: { value: Rm }, uAl: { value: (H.h || .34) * esc }, uAn: { value: an }, uB1: { value: new THREE.Color(H.b1 || 0x6f7a34) }, uB2: { value: new THREE.Color(H.b2 || 0xa79a55) }, uFl: { value: sem === 1 ? (H.flor ?? .05) * .6 : 0 }, uFar: { value: sem - 1 }, uT: uni.tiempo }; this.uH.push([u, L]);
      const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .85 }); m.onBeforeCompile = s => { comun(s); Object.assign(s.uniforms, u); s.vertexShader = 'attribute float aT,aF;attribute vec4 aI;uniform vec2 uCen;uniform float uL,uRm,uAl,uAn,uT,uFl,uFar;uniform sampler2D uMap;uniform vec3 uB1,uB2;varying vec3 vGc;\n' + s.vertexShader.replace('#include <begin_vertex>', `
  vec2 b0=aI.xy*uL; vec2 w0=b0+floor((uCen-b0)/uL+.5)*uL; vec4 mp=texture2D(uMap,w0/(2.*uRm)+.5); float r1=fract(aI.z*91.7),r2=fract(aI.z*37.3),r3=fract(aI.z*713.1);
  float borde=max(abs(w0.x-uCen.x),abs(w0.y-uCen.y))/(uL*.5); float ks=step(aI.z,mp.g)*(1.-smoothstep(.70,.97,borde));
  ks*=uFar<.5?1.:smoothstep(9.,15.,distance(w0,cameraPosition.xz)); float flor=step(r3,uFl*2.*mp.a*step(.45,mp.a)); float al=uAl*(.55+.75*r1+.5*mp.a)*ks; float cs=cos(aI.w),sn=sin(aI.w); float kk=(aF>.5?flor:1.)*step(.01,ks);
  vec2 p2=vec2(position.x*cs-position.z*sn,position.x*sn+position.z*cs)*uAn*(.9+.5*r2);
  float vi=aT*aT*al*.22*(sin(uT*1.6+w0.x*.35+w0.y*.22)+.5*sin(uT*3.7+w0.y*.9+r1*6.));
  vec3 transformed=vec3(w0.x+(p2.x+vi)*kk,mp.r-.03+position.y*al*kk*mix(1.,1.0,aF),w0.y+(p2.y+vi*.5)*kk);
  vGc=mix(uB1,uB2,clamp(mp.b+(r2-.5)*.5,0.,1.))*(.8+.4*r1)*mix(.34,1.28,aT); if(aF>.5)vGc=r1<.4?vec3(.95,.93,.85):r1<.7?vec3(.92,.68,.08):vec3(.55,.30,.62);`); s.fragmentShader = 'varying vec3 vGc;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=vGc;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;'); };
      const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; me.userData.fantasma = 1; this.hie.add(me); }
  }
  sigue(cam) { // centra la hierba delante de la cámara
    this.relevo(cam); if (!this.uH) return; const p = V().setFromMatrixPosition(cam.matrixWorld), d = V(0, 0, -1).transformDirection(cam.matrixWorld), a = Math.max(.5, p.y - this.alt(p.x, p.z)), h = Math.hypot(d.x, d.z) || 1e-3; for (const [u, L] of this.uH) { const k = clamp(d.y < -.02 ? a * h / -d.y : 1e3, 0, L * .36 + a * .6) / h; u.uCen.value.set(p.x + d.x * k, p.z + d.z * k); }
  }
  arboles(renderer) {
    const { S, Q } = this, A = S.arboles; if (!A) return; const R = azar(S.semilla + 21), ev = S.evitar || (() => false), por = {}; const up = V(0, 1, 0), M4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    const pon = (k, x, z, h, r) => { (por[k] ||= []).push([x, z, h, r ?? R() * 6.28]); };
    (A.fijos || []).forEach(a => pon(...a)); let n = 0, it = 0; const nc = Math.round((A.cerca ?? 16) * Q.arboles);
    while (n < nc && it++ < 2500) { const a = R() * 6.283, r = lerp(A.r0 || 28, A.r1 || 120, Math.pow(R(), .9)), x = Math.cos(a) * r, z = Math.sin(a) * r * 1.15; if (Math.abs(x - this.eje(z)) < S.rio.ancho + 3.5 || ev(x, z) || this.pisado(x, z) > .08 || (A.no && A.no(x, z)) || this.enVias(x, z) < 3) continue; if (this.alt(x, z) < .6) continue; const k = R.e(A.especies); pon(k, x, z, k === 'mata' ? 1.4 + R() * 1.4 : (A.alto || 10) * (.7 + R() * .6)); n++; }
    for (const k in por) { const L = por[k], t = new THREE.InstancedMesh(ARB[k].tronco, M('corteza'), L.length), h = new THREE.InstancedMesh(ARB[k].hojas, matHoja(k), L.length); L.forEach(([x, z, al, r], i) => { q.setFromAxisAngle(up, r); const e = al * (k === 'pino' ? 1 : 1); M4.compose(V(x, this.alt(x, z) - .1, z), q, V(e * (.9 + .2 * ((i * 7) % 5) / 5), e, e)); t.setMatrixAt(i, M4); h.setMatrixAt(i, M4); if (k !== 'mata') this.troncos.push([x, z, e * .032 + .06]); }); for (const o of [t, h]) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; this.g.add(o); } h.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex[hojaDe[k]], alphaTest: .42 }); }
    // lejanos: imagen del árbol orientada a cámara
    const nl = Math.round((A.lejos ?? 900) * Math.min(1, Q.arboles + .25)), esp = A.especies.filter(e => e !== 'mata');
    for (const k of new Set([...esp, ...(A.especies.includes('mata') ? ['mata'] : [])])) { const bajo = k === 'mata', im = impostor(renderer, k), nn = bajo ? Math.round(nl * .55) : Math.round(nl * esp.filter(e => e === k).length / esp.length), g = new THREE.PlaneGeometry(2 * im.H, 2 * im.H), m = matImpostor(k, im);
      const me = new THREE.InstancedMesh(g, m, nn), c = new THREE.Color(); let i = 0, it2 = 0; const E1 = new THREE.Matrix4(); while (i < nn && it2++ < nn * 22) { const a = R() * 6.283, r = lerp(bajo ? 34 : A.r1 || 120, bajo ? 420 : 1000, Math.pow(R(), bajo ? 1.35 : 1.6)), x = Math.cos(a) * r, z = Math.sin(a) * r; if (this.alt(x, z) < (bajo ? .55 : .9) || Math.abs(x - this.eje(z)) < S.rio.ancho + (bajo ? 1.5 : 6) || (bajo && ev(x, z)) || (bajo ? ruido(x * .034, z * .034, 6) < .14 : fbm(x * .008, z * .008, 6, 3) < (A.claros ?? -.06)) || (A.no && A.no(x, z)) || this.pisado(x, z) > .1 || this.enVias(x, z) < 6) continue; const y = this.alt(x, z); E1.makeScale(1, 1, 1).multiplyScalar(1); const es = bajo ? .7 + Math.pow(R(), 1.6) * 2.6 : (A.alto || 10) * (.65 + R() * .7); M4.makeScale(es, es, es).setPosition(x, y - .04 * es, z); me.setMatrixAt(i, M4); me.setColorAt(i, bajo ? c.setHSL(.17 + R.s(.05), .22, .72 + R() * .28) : c.setHSL(.2 + R.s(.05), .16, .66 + R() * .32)); i++; } me.count = i; me.frustumCulled = false; this.g.add(me); (this.lej ||= []).push({ k, me, n: i, act: new Map() }); }
    this.cercanos(); this.sombrasArbol(); this.orilla();
  }
  cercanos() { // reservas de árboles en 3D que sustituyen a la imagen plana cuando la cámara se acerca
    for (const L of this.lej) { const c = L.cap = L.k === 'mata' ? 24 : 10, t = L.t3 = new THREE.InstancedMesh(ARB[L.k].tronco, M('corteza'), c), h = L.h3 = new THREE.InstancedMesh(ARB[L.k].hojas, matHoja(L.k), c); h.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex[hojaDe[L.k]], alphaTest: .42 }); const cero = new THREE.Matrix4().makeScale(0, 0, 0); for (const o of [t, h]) { for (let i = 0; i < c; i++) o.setMatrixAt(i, cero); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.userData.lod = 1; this.g.add(o); } h.setColorAt(0, new THREE.Color(1, 1, 1)); L.lib = [...Array(c).keys()].reverse(); for (const o of [t, h]) { o.count = 0; o.visible = false; } L.P = []; const m = new THREE.Matrix4(); for (let i = 0; i < L.n; i++) { L.me.getMatrixAt(i, m); const e = m.elements; L.P.push([e[12], e[13], e[14], e[5]]); } }
  }
  relevo(cam) { // cada medio segundo escoge los más próximos
    if (!this.lej || (this.nLod = (this.nLod || 0) + 1) % 14) return; const p = cam.position, f = 45 / cam.fov, m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0), c = new THREE.Color(); for (const L of this.lej) { const R = (L.k === 'mata' ? 34 : 62) * f, C = []; for (let i = 0; i < L.n; i++) { const e = L.P[i], dx = e[0] - p.x, dz = e[2] - p.z, dy = e[1] - p.y, d = Math.sqrt(dx * dx + dz * dz + dy * dy); if (d < R * (L.act.has(i) ? 1.12 : 1)) C.push([d * (L.act.has(i) ? .9 : 1), i]); } C.sort((a, b) => a[0] - b[0]); C.length = Math.min(C.length, L.cap); const S = new Set(C.map(x => x[1])); let cam_ = false;
      for (const [i, h] of L.act) if (!S.has(i)) { L.act.delete(i); L.lib.push(h); L.lib.sort((a, b) => b - a); m.makeScale(0, 0, 0); L.t3.setMatrixAt(h, m); L.h3.setMatrixAt(h, m); const e = L.P[i]; m.makeScale(e[3], e[3], e[3]).setPosition(e[0], e[1], e[2]); L.me.setMatrixAt(i, m); cam_ = true; }
      for (const i of S) if (!L.act.has(i) && L.lib.length) { const h = L.lib.pop(), e = L.P[i]; L.act.set(i, h); q.setFromAxisAngle(up, (e[0] * 1.7 + e[2]) % 6.28); m.compose(V(e[0], e[1] - .1, e[2]), q, V(e[3], e[3], e[3])); L.t3.setMatrixAt(h, m); L.h3.setMatrixAt(h, m); L.me.getColorAt(i, c); L.h3.setColorAt(h, c); m.makeScale(0, 0, 0).setPosition(e[0], e[1], e[2]); L.me.setMatrixAt(i, m); cam_ = true; }
      if (cam_) { const us = Math.max(-1, ...L.act.values()) + 1; for (const o of [L.t3, L.h3]) { o.count = us; o.visible = us > 0; } for (const o of [L.t3, L.h3, L.me]) o.instanceMatrix.needsUpdate = true; L.h3.instanceColor.needsUpdate = true; if (L.k !== 'mata') this.troncosLod = [...(this.lej.filter(l => l.k !== 'mata').flatMap(l => [...l.act.keys()].map(i => { const e = l.P[i]; return [e[0], e[2], e[3] * .032 + .06]; })))]; } }
  }
  sombrasArbol() { // mancha de sombra blanda bajo los árboles que quedan fuera del mapa de sombras
    const s = this.S.sol, dx = -Math.sin(s.az), dz = -Math.cos(s.az), la = Math.min(1.6, 1 / Math.tan(s.el)), T = []; for (const L of this.lej) for (const e of L.P) { const mu = L.k === 'mata' ? .8 : .62; T.push([e[0], e[2], e[3], e[3] * mu * (L.k === 'mata' ? .6 : .5)]); } const g = new THREE.PlaneGeometry(2, 2, 2, 2).rotateX(-Math.PI / 2), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -60, uniforms: { fogDensity: { value: this.S.niebla || .001 } }, vertexShader: 'varying vec2 vQ;varying float vD;void main(){vQ=position.xz;vec4 p=viewMatrix*(instanceMatrix*vec4(position,1.));vD=-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 vQ;varying float vD;uniform float fogDensity;void main(){float r=length(vQ);float a=.52*smoothstep(1.,.25,r)*exp(-fogDensity*fogDensity*vD*vD);if(a<.01)discard;gl_FragColor=vec4(.02,.035,.03,a);}' });
    const im = this.sAr = new THREE.InstancedMesh(g, m, T.length), M4 = new THREE.Matrix4(), X = V(), Y = V(), Z = V(); T.forEach(([x, z, h, r], i) => { const l = r * (1 + la * .55), cx = x + dx * h * la * .42, cz = z + dz * h * la * .42, A = this.altF; Z.set(dx * l, A(cx + dx * l * .7, cz + dz * l * .7) - A(cx - dx * l * .7, cz - dz * l * .7), dz * l); Z.y /= 1.4; X.set(dz * r, (A(cx + dz * r * .7, cz - dx * r * .7) - A(cx - dz * r * .7, cz + dx * r * .7)) / 1.4, -dx * r); Y.set(0, 1, 0); M4.makeBasis(X, Y, Z).setPosition(cx, A(cx, cz) + .12 + r * .03, cz); im.setMatrixAt(i, M4); }); im.frustumCulled = false; im.renderOrder = 1; im.userData.fantasma = 1; this.g.add(im);
  }
  orilla() { // juncos, espadañas y cantos en la línea de agua; troncos caídos y tocones junto al bosque
    const { S, Q } = this, R = azar(S.semilla + 51), ev = S.evitar || (() => false), no = S.arboles?.no || (() => false), sin = S.sinJuncos || (() => false), P = [], N = [], C = [], I = [], M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0), c = new THREE.Color();
    const hoja = (x, z, b, w, h, in_, t0, col) => { const o = P.length / 3, ex = Math.cos(b), ez = Math.sin(b); for (let j = 0; j < 6; j++) { const t = j / 5, ww = w * (1 - Math.pow(t, 2.2)), k = in_ * t * t, y = h * t * (1 - .16 * t * in_ * 2), px = x + ez * k, pz = z - ex * k; for (const s of [-1, 1]) { P.push(px + ex * ww * s, y, pz + ez * ww * s); N.push(ez * .6, .5, -ex * .6); const l = lerp(.35, 1.1, t); C.push(col[0] * l, col[1] * l, col[2] * l); } if (j) { const a = o + (j - 1) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } };
    for (let i = 0; i < 22; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * .34; hoja(Math.cos(a) * d, Math.sin(a) * d, R() * 6.28, .011 + R() * .008, 1.1 + R() * .85, .1 + R() * .5, 0, R() < .25 ? [.62, .55, .28] : [.30 + R() * .1, .42 + R() * .1, .15]); } for (let i = 0; i < 4; i++) { const a = R() * 6.28, d = R() * .25, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 1.7 + R() * .5; hoja(x, z, R() * 6, .006, h, .03, 0, [.45, .45, .2]); const g = cil(.022, .02, .2, { n: 6 }), o = P.length / 3, p = g.attributes.position.array, n = g.attributes.normal.array; for (let j = 0; j < p.length; j += 3) { P.push(p[j] + x, p[j + 1] + h - .14, p[j + 2] + z); N.push(n[j], n[j + 1], n[j + 2]); C.push(.22, .12, .06); } for (const j of g.index.array) I.push(j + o); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8, vertexColors: true }); m.onBeforeCompile = s => { comun(s); VIENTO('.055', 'position.y*position.y*.5')(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;'); }; m.customProgramCacheKey = () => 'junco';
    const L = [], nj = Math.round((S.juncos ?? 420) * Math.min(1.3, .4 + Q.arboles * .6)); let it = 0; while (L.length < nj && it++ < nj * 60) { const z = R.s(S.juncosZ || 130), sd = R() < .5 ? -1 : 1, x = this.eje(z) + sd * (S.rio.ancho * (.72 + R() * .55)), y = this.altF(x, z); if (y < -.42 || y > .30 || ruido(x * .06, z * .06, 31) < .02 || ev(x, z) || no(x, z) && Math.abs(z) < 40 || sin(x, z)) continue; L.push([x, Math.max(y, -.4) - .05, z, .65 + R() * .75]); }
    if (L.length) { const im = this.jun = new THREE.InstancedMesh(g, m, L.length); L.forEach(([x, y, z, e], i) => { q.setFromAxisAngle(up, R() * 6.28); im.setMatrixAt(i, M4.compose(V(x, y, z), q, V(e * 1.15, e, e * 1.15))); im.setColorAt(i, c.setHSL(.16 + R() * .08, .25, .7 + R() * .3)); }); im.receiveShadow = true; im.frustumCulled = false; this.g.add(im); }
    // cantos
    const K = [], nk = Math.round((S.cantos ?? 1500) * Math.min(1.2, .3 + Q.arboles * .7)); it = 0; while (K.length < nk && it++ < nk * 30) { const z = R.s(R() < .6 ? 45 : 120), sd = R() < .5 ? -1 : 1, x = this.eje(z) + sd * S.rio.ancho * (.8 + R() * .42), y = this.altF(x, z); if (y < -.7 || y > .55 + .5 * ruido(x * .2, z * .2, 3) || ev(x, z)) continue; K.push([x, y, z, (.05 + Math.pow(R(), 4) * .3) * (S.cantoMax || 1)]); }
    const gs = [5, 6, 7].map(i => roca(1, .6, .8, i, 1, .2)), por = gs.map((_, j) => K.filter((_, i) => i % 3 === j)); gs.forEach((ge, j) => { const im = new THREE.InstancedMesh(ge, M('penasco'), por[j].length); por[j].forEach(([x, y, z, e], i) => { q.setFromEuler(new THREE.Euler(R.s(.4), R() * 6.3, R.s(.4))); im.setMatrixAt(i, M4.compose(V(x, y + e * .12, z), q, V(e * 2, e * 1.7, e * 2))); im.setColorAt(i, c.setHSL(.08 + R.s(.03), .05 + R() * .12, .45 + R() * .45)); }); im.receiveShadow = true; im.frustumCulled = false; this.g.add(im); });
    // leña vieja
    const pl = [...this.troncos.map(q => [q[0], q[1], .9]), ...(this.lej || []).flatMap(l => l.P.map(e => [e[0], e[2], l.k === 'mata' ? e[3] * .5 + .35 : .9]))], ocupa = (x, z, r = 0) => pl.some(q => Math.abs(q[0] - x) < q[2] + r && Math.abs(q[1] - z) < q[2] + r); const T = new Lote(); let n = 0; it = 0; while (n < (S.lena ?? 14) && it++ < 900) { const a = R() * 6.28, r = lerp((S.arboles?.r0 || 28) + 4, (S.arboles?.r1 || 120) * .8, R()), x = Math.cos(a) * r, z = Math.sin(a) * r, y = this.alt(x, z); if (y < .9 || ev(x, z) || no(x, z) || this.pisado(x, z) > .1 || this.enVias(x, z) < 3 || ocupa(x, z)) continue; n++; if (n % 3 === 0) { T.add('corteza', cil(.30, .23, .5 + R() * .3, { n: 12, ov: .16, seed: n }).translate(x, y - .1, z), 0xb8b0a4); T.add('madera', cil(.215, .21, .02, { n: 12 }).translate(x, y + .39 + 0, z), 0xb8a88c); continue; } const b = R() * 6.28, l = 2 + R() * 3.5, x2 = x + Math.cos(b) * l, z2 = z + Math.sin(b) * l; if ([.25, .5, .75, 1].some(k => ocupa(lerp(x, x2, k), lerp(z, z2, k), .15))) { n--; continue; } const A = V(x, y + .12, z), B = V(x2, this.alt(x2, z2) + .10, z2); T.add('corteza', palo(A, B, .19, .12, { n: 10, seg: 5, ov: .2, seed: n }), new THREE.Color(1.75, 1.66, 1.52)); for (let k = 0; k < 3; k++) { const p = A.clone().lerp(B, .3 + k * .22); T.add('corteza', palo(p, p.clone().add(V(R.s(.5), .35 + R() * .4, R.s(.5))), .05, .02, { n: 6 }), 0x9a9088); } } T.fin(this.g);
  }
  enVias(x, z) { let m = 1e9; for (const v of this.vias) { const q = this.enVia(v, x, z); if (q) m = Math.min(m, Math.hypot(q[0], q[3]) - v.w / 2); } return m; }
  aves(cx = 0, cz = 0, y = 30, r = 60, n = 16) { const R = azar(this.S.semilla + 77), P = [], A = [], I = []; for (let i = 0; i < n; i++) { const a = [R() * 6.28, r * (.4 + R() * .9), y * (.8 + R() * .6), (.09 + R() * .07) * (R() < .5 ? -1 : 1)], o = i * 5; for (const [x, z] of [[0, .38], [0, -.34], [-.85, -.05], [.85, -.05], [0, 0]]) { P.push(x, 0, z); A.push(...a); } I.push(o, o + 2, o + 1, o, o + 1, o + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uT: uni.tiempo, uC: { value: V(cx, 0, cz) } }, vertexShader: 'attribute vec4 aA;uniform float uT;uniform vec3 uC;varying float vS;void main(){float a=aA.x+uT*aA.w,s=sign(aA.w);vec2 d=vec2(cos(a),-sin(a))*s;vec2 l=vec2(d.y,-d.x);vec3 c=uC+vec3(sin(a)*aA.y*(1.+.2*sin(uT*.1+aA.x*3.)),aA.z+3.*sin(uT*.17+aA.x*5.),cos(a)*aA.y);float pl=smoothstep(-.3,.4,sin(uT*.5+aA.x*9.));float w=abs(position.x)*(.10+.55*sin(uT*9.+aA.x*20.)*pl);vec3 p=c+vec3(l.x,0.,l.y)*position.x*.8+vec3(d.x,0.,d.y)*position.z+vec3(0.,w,0.);vS=abs(position.x);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'varying float vS;void main(){gl_FragColor=vec4(mix(vec3(.05),vec3(.16),vS),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.userData.fantasma = 1; this.g.add(me); }
  liberar() { const arb = new Set(Object.values(ARB).flatMap(a => [a.tronco, a.hojas])); this.g.traverse(o => { if (o.isBatchedMesh) { o.dispose(); return; } if (o.isInstancedMesh) o.dispose(); if (o.isMesh && !arb.has(o.geometry)) o.geometry.dispose(); }); this.rRT.dispose(); this.tMap?.dispose(); }
}
