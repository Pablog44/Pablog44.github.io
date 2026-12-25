// Utilidades comunes: azar, ruido, geometría de piedra y madera, materiales y lotes.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.min.js';
export { THREE };
if (!Array.prototype.findLastIndex) Object.defineProperty(Array.prototype, 'findLastIndex', { value(f) { for (let i = this.length - 1; i >= 0; i--) if (f(this[i], i, this)) return i; return -1; } }); // iPhone con iOS 15.0 a 15.3
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replaceAll('interleavedGradientNoise( gl_FragCoord.xy ) * PI2', '.6'); // muestras fijas: el borde de las sombras no tiembla al moverse
{ // sombra de nubes que pasa sobre todo y niebla teñida por el sol y más densa abajo, para todos los materiales
  const C = THREE.ShaderChunk; C.lights_pars_begin = `uniform vec4 uNub;uniform vec3 uSolW,uSolF;
float nbH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nbN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(nbH(i),nbH(i+vec2(1,0)),f.x),mix(nbH(i+vec2(0,1)),nbH(i+vec2(1,1)),f.x),f.y);}
float nube(vec3 w){vec2 p=(w.xz-uSolW.xz/max(uSolW.y,.25)*w.y+uNub.xy)*uNub.w;float n=nbN(p)*.6+nbN(p*2.17+9.)*.28+nbN(p*4.7+3.)*.12;return 1.-uNub.z*smoothstep(.50,.70,n);}
` + C.lights_pars_begin;
  C.lights_fragment_begin = C.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );\ndirectLight.color*=nubF;').replace('IncidentLight directLight;', 'IncidentLight directLight;\nfloat nubF=nube((geometryPosition-viewMatrix[3].xyz)*mat3(viewMatrix));');
  C.fog_fragment = C.fog_fragment.replace('gl_FragColor.rgb = mix(', `vec3 fogC=fogColor;
#ifdef STANDARD
 vec3 nvd=normalize(-vViewPosition)*mat3(viewMatrix);float nyw=((-vViewPosition-viewMatrix[3].xyz)*mat3(viewMatrix)).y;fogFactor=1.-exp(-fogDensity*fogDensity*mix(1.5,.72,smoothstep(0.,80.,nyw))*vFogDepth*vFogDepth);fogC=mix(fogColor*vec3(.93,.97,1.03),fogColor+uSolF,pow(max(dot(nvd,uSolW),0.),5.));
#endif
 gl_FragColor.rgb = mix(`).replace('fogColor, fogFactor', 'fogC, fogFactor'); }

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const tramo = (t, a, b) => clamp((t - a) / (b - a));
export const smt = (t, a, b) => sm(tramo(t, a, b));

export function azar(s) {
  s = (s * 2654435761) >>> 0;
  const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.r = (a, b) => a + (b - a) * f(); f.e = l => l[(f() * l.length) | 0]; f.s = a => (f() * 2 - 1) * a;
  return f;
}
const PM = (() => { const r = azar(99), p = [...Array(256).keys()]; for (let i = 255; i; i--) { const j = (r() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; } return Uint8Array.from([...p, ...p]); })();
const fd = t => t * t * t * (t * (t * 6 - 15) + 10);
const g3 = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return (h & 1 ? -u : u) + (h & 2 ? -v : v); };
export function ruido(x, y, z = 0) {
  let X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z; X &= 255; Y &= 255; Z &= 255;
  const u = fd(x), v = fd(y), w = fd(z), A = PM[X] + Y, AA = PM[A] + Z, AB = PM[A + 1] + Z, B = PM[X + 1] + Y, BA = PM[B] + Z, BB = PM[B + 1] + Z;
  return lerp(lerp(lerp(g3(PM[AA], x, y, z), g3(PM[BA], x - 1, y, z), u), lerp(g3(PM[AB], x, y - 1, z), g3(PM[BB], x - 1, y - 1, z), u), v),
    lerp(lerp(g3(PM[AA + 1], x, y, z - 1), g3(PM[BA + 1], x - 1, y, z - 1), u), lerp(g3(PM[AB + 1], x, y - 1, z - 1), g3(PM[BB + 1], x - 1, y - 1, z - 1), u), v), w);
}
export function fbm(x, y, z = 0, o = 4) { let a = .5, s = 0; for (let i = 0; i < o; i++) { s += a * ruido(x, y, z); x = x * 2.03 + 17; y = y * 2.03 + 5; z *= 2.03; a *= .5; } return s; }

/* ------------------------------------------------------------------ geometría */
// Construye una geometría indexada suavizando normales entre vértices que comparten 'clave'.
export function malla(P, U, I, G) {
  const n = P.length / 3, N = new Float32Array(n * 3), acc = new Map();
  const cl = i => G ? G[i] : i;
  for (let k = 0; k < I.length; k += 3) {
    const a = I[k] * 3, b = I[k + 1] * 3, c = I[k + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const q of [I[k], I[k + 1], I[k + 2]]) { const g = cl(q); let e = acc.get(g); if (!e) acc.set(g, e = [0, 0, 0]); e[0] += x; e[1] += y; e[2] += z; }
  }
  for (let i = 0; i < n; i++) { const e = acc.get(cl(i)) || [0, 1, 0], l = Math.hypot(...e) || 1; N[i * 3] = e[0] / l; N[i * 3 + 1] = e[1] / l; N[i * 3 + 2] = e[2] / l; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1));
  return g;
}

// Sillar: caja de aristas redondeadas, cara algo irregular y (opcional) almohadillado.
export function bloque(w, h, d, { r = .02, ru = .008, n = 2, seed = 1, abul = 0, torc = 0, esc = 1, redondo = 0 } = {}) {
  const R = azar(seed), P = [], U = [], I = [], G = [], key = new Map(), of = [R() * 9, R() * 9], s0 = R() * 100;
  r = Math.min(r, w * .3, h * .3, d * .3);
  const D = [w, h, d], esq = Array.from({ length: 8 }, () => [R.s(torc) * w, R.s(torc) * h, R.s(torc) * d]);
  const ejes = [[0, 1, 2, 1], [0, 1, 2, -1], [2, 1, 0, -1], [2, 1, 0, 1], [0, 2, 1, -1], [0, 2, 1, 1]];
  for (const [a, b, c, s] of ejes) {
    const L = m => { const o = [-m / 2]; for (let i = 0; i <= n; i++) o.push(-m / 2 + r + (m - 2 * r) * i / n); o.push(m / 2); return o; };
    const A = L(D[a]), B = L(D[b]), i0 = P.length / 3, nx = A.length;
    B.forEach((bv, j) => A.forEach((av, i) => {
      const p = [0, 0, 0]; p[a] = av; p[b] = bv; p[c] = s * D[c] / 2;
      const q = p.map((v, k) => clamp(v, -(D[k] / 2 - r), D[k] / 2 - r)), e = p.map((v, k) => v - q[k]), l = Math.hypot(...e) || 1;
      let f = p.map((v, k) => q[k] + e[k] / l * r);
      if (abul && c === 2 && i > 1 && j > 1 && i < nx - 2 && j < B.length - 2) f[2] += s * abul * (.7 + .5 * ruido(av * 3 + s0, bv * 3));
      if (redondo) { const k = f.map((v, m) => v / (D[m] / 2)), L2 = Math.hypot(...k) || 1; f = f.map(v => lerp(v, v / L2 * 1.12, redondo)); }
      if (torc) { const t = f.map((v, k) => clamp(v / D[k] + .5)); for (let m = 0; m < 3; m++) { let o = 0; for (let q2 = 0; q2 < 8; q2++) o += esq[q2][m] * (q2 & 1 ? t[0] : 1 - t[0]) * (q2 & 2 ? t[1] : 1 - t[1]) * (q2 & 4 ? t[2] : 1 - t[2]); f[m] += o; } }
      if (ru) { const k = 2.2 / Math.max(.35, Math.min(w, h, d)), m = ru * 2.2 * fbm(f[0] * k + s0, f[1] * k, f[2] * k, 3); f = f.map((v, k2) => v + e[k2] / l * m); }
      const kk = p.map(v => Math.round(v * 2000)).join(); let g = key.get(kk); if (g === undefined) key.set(kk, g = key.size);
      P.push(...f); G.push(g); U.push(f[a] * esc + of[0], f[b] * esc + of[1]);
    }));
    for (let j = 0; j < B.length - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const o = i0 + j * nx + i, t = [o, o + 1, o + nx + 1, o, o + nx + 1, o + nx];
      const inv = a === 0 && b === 1 ? s < 0 : s > 0;
      I.push(...(inv ? t.reverse() : t));
    }
  }
  return malla(P, U, I, G);
}

// Canto rodado o peñasco.
export function roca(w, h, d, seed = 1, n = 3, ru = .16) { return bloque(w, h, d, { r: Math.min(w, h, d) * .28, ru: ru * Math.min(w, h, d), n, seed, torc: .1, esc: .55, redondo: .25 }); }

// Prisma: polígono (CCW en XY) extruido en Z con aristas matadas. Sirve para dovelas, tímpanos y tajamares.
export function prisma(pol, d, { r = .02, ru = .006, abul = 0, seed = 1, esc = 1, chaflan = true } = {}) {
  const R = azar(seed), of = [R() * 9, R() * 9], s0 = R() * 60; let p = pol;
  let area = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; area += a[0] * b[1] - b[0] * a[1]; }); if (area < 0) p = [...p].reverse();
  if (chaflan) { const q = []; p.forEach((c, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);
      const rec = ((a[0] - c[0]) * (b[0] - c[0]) + (a[1] - c[1]) * (b[1] - c[1])) / (la * lb || 1); if (rec < -.96) { q.push(c); return; }
      const e = Math.min(r, la * .3, lb * .3); q.push([c[0] + (a[0] - c[0]) / la * e, c[1] + (a[1] - c[1]) / la * e], [c[0] + (b[0] - c[0]) / lb * e, c[1] + (b[1] - c[1]) / lb * e]); }); p = q; }
  const m = p.length, met = e => p.map((c, i) => { const a = p[(i + m - 1) % m], b = p[(i + 1) % m]; let n1 = [-(c[1] - a[1]), c[0] - a[0]], n2 = [-(b[1] - c[1]), b[0] - c[0]]; const l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1; n1 = [n1[0] / l1, n1[1] / l1]; n2 = [n2[0] / l2, n2[1] / l2]; const k = Math.max(.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [c[0] + (n1[0] + n2[0]) / k * e, c[1] + (n1[1] + n2[1]) / k * e]; });
  const P = [], U = [], I = [], G = []; let gid = 0;
  const pon = (x, y, z, u, v, g) => { const k = ru * 2 * fbm(x * 3 + s0, y * 3, z * 3, 3); P.push(x + k * .4, y + k * .4, z + Math.sign(z) * k); U.push(u * esc + of[0], v * esc + of[1]); G.push(g); return P.length / 3 - 1; };
  const g0 = gid; gid += m * 6; // anillos: 0 borde frontal,1 borde tras.,2 interior f,3 interior t,4 almoh f,5 almoh t
  const ins = met(r), al = abul ? met(Math.min(.09, r * 4)) : null, z1 = d / 2;
  for (const s of [1, -1]) {
    const o = s > 0 ? 0 : 1, A = p.map((c, i) => pon(c[0], c[1], s * (z1 - r), c[0], c[1], g0 + o * m + i)), B = ins.map((c, i) => pon(c[0], c[1], s * z1, c[0], c[1], g0 + (2 + o) * m + i));
    const C = al ? al.map((c, i) => pon(c[0], c[1], s * (z1 + abul * (.75 + .4 * ruido(c[0] * 4 + s0, c[1] * 4))), c[0], c[1], g0 + (4 + o) * m + i)) : null;
    const aros = C ? [A, B, C] : [A, B], ult = aros[aros.length - 1], cont = (C ? al : ins);
    for (let k = 0; k < aros.length - 1; k++) for (let i = 0; i < m; i++) { const j = (i + 1) % m, t = [aros[k][i], aros[k][j], aros[k + 1][j], aros[k][i], aros[k + 1][j], aros[k + 1][i]]; I.push(...(s > 0 ? t : t.reverse())); }
    const tri = THREE.ShapeUtils.triangulateShape(cont.map(c => new THREE.Vector2(c[0], c[1])), []);
    for (const t of tri) { const q = [ult[t[0]], ult[t[1]], ult[t[2]]]; I.push(...(s > 0 ? q : q.reverse())); }
  }
  let L = 0;
  for (let i = 0; i < m; i++) { const j = (i + 1) % m, a = p[i], b = p[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-5) continue;
    const z = z1 - r, q = [pon(a[0], a[1], z, L, z, g0 + i), pon(b[0], b[1], z, L + l, z, g0 + j), pon(b[0], b[1], -z, L + l, -z, g0 + m + j), pon(a[0], a[1], -z, L, -z, g0 + m + i)];
    I.push(q[1], q[0], q[3], q[1], q[3], q[2]); L += l; }
  // bordes de cara: comparten grupo pero la cara lateral es grande -> normales ponderadas por área
  return malla(P, U, I, G);
}

const _Y = V(0, 1, 0);
export function entre(g, a, b) { // coloca una geometría modelada en +Y (0..largo) entre a y b
  const d = b.clone().sub(a), q = new THREE.Quaternion().setFromUnitVectors(_Y, d.clone().normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(a, q, V(1, 1, 1))); return g;
}
export function cil(r0, r1, l, { n = 12, seg = 1, tapas = true, ov = 0, seed = 1, eu = 1, ev = 1 } = {}) { // de y=0 a y=l, veta a lo largo de U
  const P = [], U = [], I = [], G = [], R = azar(seed), o = R() * 9, o2 = R() * 9, s0 = R() * 50; let g = 0;
  for (let j = 0; j <= seg; j++) for (let i = 0; i <= n; i++) { const t = j / seg, a = i / n * Math.PI * 2, r = lerp(r0, r1, t) * (1 + ov * ruido(Math.cos(a) * 1.3 + s0, Math.sin(a) * 1.3, t * l * .8)); P.push(Math.cos(a) * r, t * l, Math.sin(a) * r); U.push(t * l * eu + o, i / n * Math.max(.35, 6.28 * r0) * ev + o2); G.push(j * n + i % n); }
  for (let j = 0; j < seg; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + n + 1, a + n + 2, a, a + n + 2, a + 1); }
  g = (seg + 1) * n;
  if (tapas) for (const s of [0, 1]) { const c = P.length / 3, y = s * l, j = s * seg * (n + 1); P.push(0, y, 0); U.push(o, o2); G.push(g++); for (let i = 0; i <= n; i++) { const k = (j + i) * 3; P.push(P[k], y, P[k + 2]); U.push(o + P[k] * .25, o2 + P[k + 2]); G.push(g + i % n); } g += n; for (let i = 0; i < n; i++) I.push(...(s ? [c, c + 2 + i, c + 1 + i] : [c, c + 1 + i, c + 2 + i])); }
  return malla(P, U, I, G);
}
export const palo = (a, b, r0, r1 = r0, o = {}) => entre(cil(r0, r1, a.distanceTo(b), o), a, b);
export function viga(a, b, w, h = w, { seed = 1, up = null, ru = .004, r = .012, esc = 1 } = {}) { // viga escuadrada, veta a lo largo
  const l = a.distanceTo(b), g = bloque(l, h, w, { r: Math.min(r, w * .2), ru, n: l > 3 ? 2 : 1, seed, esc });
  const x = b.clone().sub(a).normalize(), u = up || (Math.abs(x.y) > .92 ? V(1, 0, 0) : V(0, 1, 0)), z = x.clone().cross(u).normalize(), y = z.clone().cross(x);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(a.clone().add(b).multiplyScalar(.5))); return g;
}
export function cuerda(pts, r = .02, { n = 6, seg = 0, uvr = 4 } = {}) {
  const c = pts.length === 2 ? new THREE.LineCurve3(pts[0], pts[1]) : new THREE.CatmullRomCurve3(pts), l = c.getLength(), s = seg || (pts.length === 2 ? 1 : Math.max(8, Math.ceil(pts.length * 4)));
  const g = new THREE.TubeGeometry(c, s, r, n, false), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * l * uvr, u.getY(i)); return g;
}
export function catenaria(a, b, flecha, n = 14) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, p = a.clone().lerp(b, t); p.y -= 4 * flecha * t * (1 - t); o.push(p); } return o; }
export function torno(perfil, n = 20) { const g = new THREE.LatheGeometry(perfil.map(p => new THREE.Vector2(p[0], p[1])), n); return g; }
export function caja(w, h, d, x = 0, y = 0, z = 0) { const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < u.count; i++) { const ax = Math.abs(n.getX(i)) > .5, ay = Math.abs(n.getY(i)) > .5; u.setXY(i, u.getX(i) * (ax ? d : w), u.getY(i) * (ay ? d : h)); } g.translate(x, y, z); return g; }
export function monton(r, h, seed = 1) { // montón de arena, cal o grava
  const P = [], U = [], I = [], n = 30, m = 9; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = (i % n) / n * 6.2832, u = j / m, k = 1 + .22 * ruido(Math.cos(a) * 1.4 + seed, Math.sin(a) * 1.4, seed), x = Math.cos(a) * r * k * (1 - u), z = Math.sin(a) * r * k * (1 - u); P.push(x, h * (1 - Math.pow(1 - u, 1.5)) * (1 + .25 * ruido(x * 3 / r, z * 3 / r, seed)) - .02, z); U.push(x, z); if (i < n && j < m) { const o = j * (n + 1) + i; I.push(o, o + n + 1, o + 1, o + 1, o + n + 1, o + n + 2); } } return malla(P, U, I, null);
}
export const T = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => { g.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), typeof s === 'number' ? V(s, s, s) : s)); return g; };

/* ------------------------------------------------------------------ materiales */
export const comun = s => { s.uniforms.uNub = uni.nub; s.uniforms.uSolW = uni.sol; s.uniforms.uSolF = uni.solF; }; THREE.Material.prototype.onBeforeCompile = function (s) { comun(s); };
export const uni = { viejo: { value: 0 }, nub: { value: new THREE.Vector4(0, 0, .5, 1 / 90) }, solF: { value: V(0, 0, 0) }, agua: { value: 0 }, tiempo: { value: 0 }, sol: { value: V(1, 1, 1) } };
export const tex = {};
const carga = new THREE.TextureLoader();
export function cargarTexturas(aviso) {
  const L = [['piedra', 1], ['piedra_n'], ['roca', 1], ['roca_n'], ['madera', 1], ['madera_n'], ['corteza', 1], ['corteza_n'], ['mamposteria', 1], ['mamposteria_n'], ['hormigon', 1], ['hormigon_n'], ['suelo', 1], ['suelo_n'], ['tierra', 1], ['tierra_n'], ['agua_n'], ['cuerda', 1], ['gente', 1, 'webp'], ['hoja_roble', 1, 'webp'], ['hoja_fresno', 1, 'webp'], ['hoja_pino', 1, 'webp']];
  return Promise.all(L.map(async ([n, c, e = 'jpg']) => { const t = await carga.loadAsync(`texturas/${n}.${e}`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (c) t.colorSpace = THREE.SRGBColorSpace; if (n === 'gente') t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; tex[n] = t; aviso(1 / L.length); }));
}
const HUMEDO = `
 vec3 wP=(-vViewPosition-viewMatrix[3].xyz)*mat3(viewMatrix);
 float hm=1.-smoothstep(uAgua+.08,uAgua+.62+.7*(texture2D(map,wP.xz*.11+wP.y*.07).g-.4),wP.y);
 float vd=hm*smoothstep(uAgua-.9,uAgua+.2,wP.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.45),vd*MU_); diffuseColor.rgb*=1.-.42*hm; roughnessFactor*=1.-.5*hm;
#ifdef VIEJO
 if(uVi>0.){vec2 w1=vec2(wP.x+wP.z*.9,wP.y);float ch=texture2D(map,vec2(w1.x*.31,w1.y*.022)).g*.6+texture2D(map,vec2(w1.x*.83,w1.y*.05)+.3).g*.4,ma=texture2D(map,wP.xy*.07+wP.z*.05).g*.6+texture2D(map,wP.zy*.17+wP.x*.05).g*.4,li=texture2D(map,(wP.xy+wP.zz*.7)*.9+.2).g;
  diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.50,.48,.45),vec3(1.02,1.,.97),smoothstep(.30,.62,ch)),uVi*.85*(1.-pow(abs(normalize(cross(dFdx(wP),dFdy(wP))).y),2.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.27,.13),uVi*.55*smoothstep(.55,.72,ma)*smoothstep(.2,.9,abs(fract(wP.y*.5)-.5)+.4));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.62,.62,.55),vec3(.70,.50,.16),step(.5,fract(floor(wP.x*1.7)*.37+floor(wP.y*1.3)*.61))),uVi*.55*smoothstep(.66,.74,li));}
#endif`;
const DETALLE = `
#ifdef USE_NORMALMAP_TANGENTSPACE
 float cer=1.-smoothstep(1.5,9.,length(vViewPosition)); if(cer>0.){vec2 ud=vNormalMapUv*DE_;vec3 nd=texture2D(normalMap,ud).xyz*2.-1.;normal=normalize(normal+(tbn[0]*nd.x+tbn[1]*nd.y)*.55*cer);
 float mg=textureLod(map,vMapUv,9.).g;float dg=texture2D(map,ud+.37).g/max(mg,.02);diffuseColor.rgb*=mix(1.,clamp(.42+.58*dg,.35,1.6),cer*.75);}
#endif`;
function humedo(m, de = '5.3', mu = '.75', vj = 0) { m.onBeforeCompile = s => { comun(s); s.uniforms.uAgua = uni.agua; if (vj) s.uniforms.uVi = uni.viejo; s.fragmentShader = (vj ? '#define VIEJO\nuniform float uVi;\n' : '') + 'uniform float uAgua;\n#define DE_ ' + de + '\n#define MU_ ' + mu + '\n' + s.fragmentShader.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>' + HUMEDO).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + DETALLE); }; m.customProgramCacheKey = () => 'humedo' + de + mu + vj; return m; }
const DEF = {
  granito: () => humedo(new THREE.MeshStandardMaterial({ map: tex.piedra, normalMap: tex.piedra_n, normalScale: new THREE.Vector2(.9, .9), color: new THREE.Color(0xe6dfd0).multiplyScalar(1.3), roughness: .93 }), '5.3', '.75', 1),
  caliza: () => humedo(new THREE.MeshStandardMaterial({ map: tex.piedra, normalMap: tex.piedra_n, normalScale: new THREE.Vector2(.7, .7), color: new THREE.Color(0xeee8da).multiplyScalar(1.28), roughness: .95 })),
  penasco: () => humedo(new THREE.MeshStandardMaterial({ map: tex.roca, normalMap: tex.roca_n, normalScale: new THREE.Vector2(1.1, 1.1), color: new THREE.Color(0xdcd6ca).multiplyScalar(1.15), roughness: .95 })),
  madera: () => humedo(new THREE.MeshStandardMaterial({ map: tex.madera, normalMap: tex.madera_n, normalScale: new THREE.Vector2(.7, .7), color: new THREE.Color(0xc6c6c0).multiplyScalar(1.12), roughness: .88 }), '2.7'),
  mamposteria: () => humedo(new THREE.MeshStandardMaterial({ map: tex.mamposteria, normalMap: tex.mamposteria_n, normalScale: new THREE.Vector2(1.1, 1.1), color: new THREE.Color(1.15, 1.13, 1.08), roughness: .95 }), '4.1'),
  paja: () => humedo(new THREE.MeshStandardMaterial({ map: tex.madera, normalMap: tex.madera_n, normalScale: new THREE.Vector2(1.6, 1.6), color: new THREE.Color(1.5, 1.95, 2.3), roughness: 1 }), '3.1'),
  corteza: () => humedo(new THREE.MeshStandardMaterial({ map: tex.corteza, normalMap: tex.corteza_n, color: 0xc9b8a2, roughness: .95 })),
  cuerda: () => new THREE.MeshStandardMaterial({ map: tex.cuerda, color: 0xc8b088, roughness: .95 }),
  hierro: () => new THREE.MeshStandardMaterial({ color: 0x4a4541, roughness: .55, metalness: .85, normalMap: tex.piedra_n, normalScale: new THREE.Vector2(.25, .25) }),
  oxido: () => new THREE.MeshStandardMaterial({ color: 0x9a6a4e, roughness: .72, metalness: .35, normalMap: tex.piedra_n, normalScale: new THREE.Vector2(.3, .3) }),
  acero: () => new THREE.MeshStandardMaterial({ color: 0xb9bec2, roughness: .32, metalness: .9 }),
  bronce: () => new THREE.MeshStandardMaterial({ color: 0xb87e3c, roughness: .38, metalness: .95 }),
  pintura: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .48, metalness: .15 }),
  mate: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9 }),
  hormigon: () => humedo(new THREE.MeshStandardMaterial({ map: tex.hormigon, normalMap: tex.hormigon_n, normalScale: new THREE.Vector2(.6, .6), color: 0xdedbd4, roughness: .88 }), '5.3', '.12'),
  raya: () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 }),
  asfalto: () => new THREE.MeshStandardMaterial({ map: tex.hormigon, normalMap: tex.piedra_n, normalScale: new THREE.Vector2(.18, .18), color: 0x4a4b4d, roughness: .93, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }),
  tierra: () => new THREE.MeshStandardMaterial({ map: tex.tierra, normalMap: tex.tierra_n, color: 0xd6cfc0, roughness: 1 }),
  cristal: () => new THREE.MeshStandardMaterial({ color: 0x25333b, roughness: .08, metalness: .6 }),
  luz: () => new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe7b0, emissiveIntensity: 2.2 }),
};
const cacheM = {};
export function M(n, vc = false) { const k = n + vc; if (!cacheM[k]) { const m = DEF[n](); if (vc) m.vertexColors = true; m.name = n; cacheM[k] = m; } return cacheM[k]; }

/* ------------------------------------------------------------------ lotes y piezas */
const _c = new THREE.Color();
export class Lote { // junta geometrías estáticas por material: pocas llamadas de dibujo
  constructor() { this.g = {}; }
  add(mat, g, color = 0xffffff) { (this.g[mat] ||= []).push([g, _c.set(color).clone()]); return this; }
  fin(padre, { sombra = true } = {}) {
    const gr = new THREE.Group();
    for (const m in this.g) { const me = new THREE.Mesh(fusion(this.g[m]), M(m, true)); me.castShadow = sombra; me.receiveShadow = true; gr.add(me); }
    padre && padre.add(gr); return gr;
  }
}
export function fusion(L) {
  let n = 0, k = 0; for (const [g] of L) { n += g.attributes.position.count; k += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Float32Array(n * 3), I = new Uint32Array(k); let o = 0, q = 0;
  for (const [g, c] of L) { const a = g.attributes, m = a.position.count; P.set(a.position.array.subarray(0, m * 3), o * 3); N.set(a.normal.array.subarray(0, m * 3), o * 3); U.set(a.uv.array.subarray(0, m * 2), o * 2);
    const ti = g.userData.tinte; for (let i = 0; i < m; i++) { const j = i * 3, k3 = (o + i) * 3; C[k3] = ti ? c.r * ti[j] : c.r; C[k3 + 1] = ti ? c.g * ti[j + 1] : c.g; C[k3 + 2] = ti ? c.b * ti[j + 2] : c.b; }
    if (g.index) { const x = g.index.array; for (let i = 0; i < x.length; i++) I[q++] = x[i] + o; } else for (let i = 0; i < m; i++) I[q++] = i + o; o += m; }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3)); r.setAttribute('uv', new THREE.BufferAttribute(U, 2)); r.setAttribute('color', new THREE.BufferAttribute(C, 3)); r.setIndex(new THREE.BufferAttribute(I, 1)); return r;
}

// Piezas con vida propia: cada piedra o madero entra en su momento (t0..t1) y puede salir (s0..s1).
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _p = V(), _s = V();
export class Piezas {
  constructor(mat, { sombra = true } = {}) { this.mat = mat; this.L = []; this.sombra = sombra; }
  add(g, o = {}) { const e = { g, p: V(), q: null, t0: -1, t1: -1, h: .45, d: null, s0: 1e9, s1: 1e9, sd: V(0, -3, 0), color: 0xffffff, via: null, ...o }; this.L.push(e); return e; }
  fin(padre) {
    const gs = new Map(); let nv = 0, ni = 0; for (const e of this.L) if (!gs.has(e.g)) { gs.set(e.g, 0); nv += e.g.attributes.position.count; ni += e.g.index.count; }
    if (!this.L.length) return this;
    const B = this.b = new THREE.BatchedMesh(this.L.length, nv, ni, M(this.mat)); B.sortObjects = false; B.perObjectFrustumCulled = false; B.frustumCulled = false; B.castShadow = this.sombra; B.receiveShadow = true;
    for (const g of gs.keys()) { gs.set(g, B.addGeometry(g)); g.computeBoundingBox(); g.userData.hp = -g.boundingBox.min.y * .9; } for (const e of this.L) e.hp = e.g.userData.hp;
    for (const e of this.L) { e.id = B.addInstance(gs.get(e.g)); B.setColorAt(e.id, _c.set(e.color)); e.est = -1; B.setVisibleAt(e.id, false); }
    for (const g of gs.keys()) g.dispose(); this.t = NaN; padre.add(B); return this;
  }
  update(t) {
    if (!this.b || t === this.t) return; this.t = t; const B = this.b;
    for (const e of this.L) {
      const est = t < e.t0 ? 0 : t < e.t1 ? 1 : t < e.s0 ? 2 : t < e.s1 ? 3 : 0;
      if (est === e.est && (est === 0 || est === 2)) continue;
      if (est === 0) { B.setVisibleAt(e.id, false); e.est = 0; continue; }
      if (e.est <= 0) B.setVisibleAt(e.id, true); e.est = est;
      _p.copy(e.p); e.q ? _q.copy(e.q) : _q.identity(); let k = 1;
      if (est === 1) { const u = tramo(t, e.t0, e.t1);
        if (e.via) { e.via(u, _p, _q); k = e.sale ? 1 : clamp((t - e.t0) * 4, .02, 1); if (e.k0) k *= e.k0(u); } else { const w = 1 - Math.pow(1 - u, 3); if (e.d) _p.addScaledVector(e.d, 1 - w); else _p.y += e.h * (1 - w); k = clamp(u * 6, .02, 1); } }
      else if (est === 3) { const u = tramo(t, e.s0, e.s1); if (e.baja) e.baja(t, _p, _q); else _p.addScaledVector(e.sd, u * u); if (!e.baja) k = clamp((1 - u) * 5, .001, 1); }
      B.setMatrixAt(e.id, _m.compose(_p, _q, _s.setScalar(k)));
    }
  }
}
export function centrar(g) { g.computeBoundingBox(); const c = g.boundingBox.getCenter(V()); g.translate(-c.x, -c.y, -c.z); return c; }
