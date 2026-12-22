// La batería: piezas, acabados, soportes, configuraciones y golpes
import * as T from 'three';
import * as X from './tex.js';
import * as A from './audio.js';

export const CAL = { alta: true, seg: 56 };
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), GR = Math.PI / 180, UP = V(0, 1, 0);
export const ASIENTO = V(0, 0, .12);

// ---------- unión de geometrías por material (menos llamadas de dibujo) ----------
export function unir(gs) {
  let n = 0; gs = gs.map(g => g.index ? g.toNonIndexed() : g); for (const g of gs) n += g.attributes.position.count;
  const o = new T.BufferGeometry(); for (const [k, s] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = new Float32Array(n * s); let i = 0; for (const g of gs) { if (g.attributes[k]) a.set(g.attributes[k].array, i); i += g.attributes.position.count * s; } o.setAttribute(k, new T.BufferAttribute(a, s)); }
  return o;
}
export class Lote {
  constructor() { this.m = new Map(); }
  add(mat, g, m4) { if (m4) g.applyMatrix4(m4); (this.m.get(mat) || this.m.set(mat, []).get(mat)).push(g); return this; }
  tubo(mat, a, b, r, r2 = r, s = 12) { const d = b.clone().sub(a), g = new T.CylinderGeometry(r2, r, d.length(), s, 1); return this.add(mat, g, new T.Matrix4().compose(a.clone().addScaledVector(d, .5), new T.Quaternion().setFromUnitVectors(UP, d.normalize()), V(1, 1, 1))); }
  caja(mat, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return this.add(mat, new T.BoxGeometry(w, h, d), new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(1, 1, 1))); }
  bola(mat, r, x, y, z, s = 12) { return this.add(mat, new T.SphereGeometry(r, s, s * .7 | 0), new T.Matrix4().makeTranslation(x, y, z)); }
  torno(mat, pts, s = CAL.seg, m4) { return this.add(mat, new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), s), m4); }
  poner(padre, sombra = true) { for (const [mat, gs] of this.m) { const q = new T.Mesh(unir(gs), mat); q.castShadow = q.receiveShadow = sombra; padre.add(q); } this.m.clear(); return padre; }
}
// ---------- materiales ----------
export const MAT = {}; let herraje = 'cromo';
export function materiales() {
  const S = o => new T.MeshStandardMaterial({ side: T.DoubleSide, ...o });
  MAT.metal = S({ color: 0xdfe3e8, metalness: 1, roughness: .16 }); MAT.acero = S({ color: 0x9aa0a8, metalness: 1, roughness: .34 }); MAT.negro = S({ color: 0x15161a, metalness: .6, roughness: .42 });
  MAT.goma = S({ color: 0x0d0d0f, roughness: .85 }); MAT.dentro = S({ color: 0x8a6238, roughness: .8, side: T.BackSide }); MAT.cuero = S({ color: 0x17130f, roughness: .55 });
  MAT.fieltro = S({ color: 0xd8d3c6, roughness: 1 }); MAT.cobre = S({ color: 0xe89a68, metalness: .9, roughness: .3, side: T.DoubleSide }); MAT.nogal = S({ map: X.acabado('madera', '#8a5a30'), roughness: .5 }); MAT.palo = S({ color: 0xd9b27a, roughness: .5 });
  MAT.oro = S({ color: 0xe2b65a, metalness: 1, roughness: .25 }); MAT.hilo = S({ color: 0xc8ccd0, metalness: 1, roughness: .4 });
}
export function ponerHerraje(h) { herraje = h; const [c, r] = { cromo: [0xdfe3e8, .16], negro: [0x1b1c21, .32], dorado: [0xe2b65a, .22], mate: [0x7c828a, .45] }[h]; MAT.metal.color.set(c); MAT.metal.roughness = r; }
const cacheAc = {};
function matCasco(a) {
  const k = a.tipo + a.col; if (cacheAc[k]) return cacheAc[k]; const map = X.acabado(a.tipo, a.col), brillo = a.tipo === 'brillo', o = { map, roughness: a.tipo === 'madera' ? .42 : brillo ? .3 : .25, metalness: a.tipo === 'cromo' || a.tipo === 'rayas' ? .95 : brillo ? .45 : .05, envMapIntensity: 1 };
  if (a.tipo === 'cromo') { o.map = null; o.color = a.col; o.roughness = .08; }
  return cacheAc[k] = CAL.alta ? new T.MeshPhysicalMaterial({ ...o, clearcoat: 1, clearcoatRoughness: .06 }) : new T.MeshStandardMaterial(o);
}
const cachePl = {};
const matPlato = t => cachePl[t] ||= (() => { const m = X.plato(t); for (const k in m) m[k].repeat.set(4, 1); return new T.MeshStandardMaterial({ ...m, metalness: 1, roughness: { bronce: .62, brillo: .42, oscuro: .74, crudo: .78 }[t], normalScale: new T.Vector2(.5, .5), side: T.DoubleSide }); })();
// parche con ondulación al golpear (se calcula en la GPU)
const cacheTx = {}; const txParche = (c, t = '', col) => cacheTx[c + t + col] ||= X.parche(c, t, col);
function matParche(capa) {
  const m = new T.MeshStandardMaterial({ color: capa === 'blanco' || capa === 'claro' ? 0xc9c6c0 : 0xe2dfd8, map: txParche(capa), roughness: capa === 'negro' ? .5 : capa === 'claro' ? .25 : .72, side: T.DoubleSide }); m.userData.u = { uA: { value: 0 }, uR: { value: .2 } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, m.userData.u); s.vertexShader = 'uniform float uA,uR;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{float q=clamp(length(position.xz)/uR,0.,1.);transformed.y+=uA*cos(q*4.7)*(1.-q*q);}'); }; m.customProgramCacheKey = () => 'parche'; return m;
}

// ---------- catálogo ----------
export const SONIDOS = {
  bombo: [['rock-kick', 'Rock 24"'], ['blues-kick', 'Blues 20" abierto'], ['metal-kick', 'Metal con pegada'], ['orq-gran', 'Gran cassa']],
  caja: [['rock-snare', 'Rock 14"'], ['blues-snare', 'Blues / jazz'], ['metal-snare', 'Metal'], ['orq-snare', 'Orquesta']],
  tom: [['rock-tom1', 'Rock agudo 14"'], ['rock-tom2', 'Rock medio 15"'], ['rock-tom3', 'Rock base 18"'], ['blues-tom1', 'Blues agudo 12"'], ['blues-tom3', 'Blues base 14"'], ['metal-tom1', 'Metal 1'], ['metal-tom2', 'Metal 2'], ['metal-tom3', 'Metal 3'], ['metal-tom4', 'Metal base']],
  hat: [['rock-hat', 'Rock 14"'], ['blues-hat', 'Blues'], ['metal-hat', 'Metal']],
  plato: [['rock-crash', 'Crash rock 17"'], ['rock-crash2', 'Crash con remaches'], ['blues-crash', 'Crash blues'], ['metal-crash', 'Crash metal izq.'], ['metal-crash2', 'Crash metal der.'], ['rock-china', 'China 18"'], ['metal-china', 'China metal'], ['orq-susp', 'Suspendido (mazas)'], ['orq-platos', 'Platos de choque']],
  ride: [['rock-ride', 'Ride rock 22"'], ['blues-ride', 'Ride blues'], ['blues-flat', 'Ride plano jazz'], ['metal-ride', 'Ride metal']],
  timbal: [['orq-timp1', 'Timbal grave'], ['orq-timp2', 'Timbal 2'], ['orq-timp3', 'Timbal 3'], ['orq-timp4', 'Timbal agudo']],
  gran: [['orq-gran', 'Gran cassa'], ['rock-kick', 'Bombo rock']], gong: [['orq-gong', 'Gong / tam-tam']], triang: [['orq-triang', 'Triángulo']], pander: [['orq-pander', 'Pandereta']], cajachina: [['orq-caja', 'Caja china']], cencerro: [['cencerro', 'Cencerro']],
};
export const NOMBRES = { bombo: 'Bombo', caja: 'Caja', tom: 'Tom', hat: 'Charles', plato: 'Plato', ride: 'Ride', timbal: 'Timbal', gran: 'Gran cassa', gong: 'Gong', triang: 'Triángulo', pander: 'Pandereta', cajachina: 'Caja china', cencerro: 'Cencerro' };
const NUEVA = { bombo: { d: .56, h: .42, y: .3, t: 90 }, caja: { d: .356, h: .14, y: .66, t: 4 }, tom: { d: .33, h: .24, y: .86, t: 18 }, hat: { d: .356, y: .86, t: 0 }, plato: { d: .43, y: 1.16, t: 12 }, ride: { d: .55, y: .94, t: 12 }, timbal: { d: .6, y: .82, t: 5 }, gran: { d: .8, h: .4, y: .95, t: 78 }, gong: { d: .66, y: 1.35, t: 88 }, triang: { d: .19, y: 1.2, t: 70 }, pander: { d: .25, y: 1.05, t: 20 }, cajachina: { d: .19, y: 1.0, t: 15 }, cencerro: { d: .17, y: .98, t: 15 } };
const VOL = { bombo: 1.05, caja: 1, tom: .95, hat: .4, plato: .62, ride: .42, timbal: 1, gran: 1.1, gong: .85, triang: .34, pander: .45, cajachina: .5, cencerro: .4 };
const TONO_PLATO = { rock: 'bronce', blues: 'oscuro', metal: 'brillo', orquesta: 'bronce' };
let _n = 0; const P = (tipo, snd, x, z, o = {}) => ({ id: 'p' + (++_n), tipo, snd, x, z, ...NUEVA[tipo], vol: 1, tono: 0, apagar: 0, brillo: 1, giro: 0, ...o });
export const nuevaPieza = (tipo, snd) => P(tipo, snd || SONIDOS[tipo][0][0], ...({ gong: [0, -1.4], gran: [.98, .02], timbal: [.74, .16], bombo: [-.36, -.86], ride: [.3, -1.08], plato: [0, -1.06] }[tipo] || [.02, -.52]));
/** letras de los ritmos (c = carril) que toca cada pieza */
export const ESTILOS = {
  rock: () => ({ nombre: 'Rock', estilo: 'rock', acabado: { tipo: 'brillo', col: '#a8101c' }, herraje: 'cromo', parche: 'blanco', frontal: 'negro', texto: 'ROCK', sala: 'garaje', piezas: [
    P('bombo', 'rock-kick', 0, -.80, { d: .61, h: .42, y: .325, c: 'K' }), P('caja', 'rock-snare', -.13, -.36, { h: .165, c: 'S' }), P('hat', 'rock-hat', -.52, -.40, { c: 'H' }),
    P('tom', 'rock-tom1', -.19, -.70, { d: .33, h: .22, y: .91, t: 22, c: '1' }), P('tom', 'rock-tom2', .2, -.70, { d: .356, h: .24, y: .91, t: 22, c: '2' }), P('tom', 'rock-tom3', .45, -.27, { d: .43, h: .4, y: .65, t: 4, c: '3' }),
    P('plato', 'rock-crash', -.56, -.84, { y: 1.2, t: 16, c: 'C' }), P('plato', 'rock-crash2', .5, -.98, { d: .45, y: 1.24, t: 16, c: 'D' }), P('ride', 'rock-ride', .74, -.60, { d: .56, y: .96, t: 16, c: 'R' })] }),
  blues: () => ({ nombre: 'Blues', estilo: 'blues', acabado: { tipo: 'perla', col: '#e6dcc2' }, herraje: 'cromo', parche: 'vintage', frontal: 'vintage', texto: 'BLUES', sala: 'club', piezas: [
    P('bombo', 'blues-kick', .02, -.76, { d: .51, h: .36, y: .275, c: 'K' }), P('caja', 'blues-snare', -.13, -.36, { h: .14, c: 'S' }), P('hat', 'blues-hat', -.51, -.38, { c: 'H' }),
    P('tom', 'blues-tom1', .05, -.68, { d: .305, h: .2, y: .84, t: 20, c: '1' }), P('tom', 'blues-tom3', .43, -.27, { d: .37, h: .36, y: .64, t: 4, c: '3' }),
    P('plato', 'blues-crash', -.48, -.80, { d: .41, y: 1.12, t: 14, c: 'C' }), P('ride', 'blues-ride', .6, -.62, { d: .51, y: .93, t: 14, c: 'R' }), P('ride', 'blues-flat', .32, -1.04, { d: .47, y: 1.14, t: 16, c: 'D' })] }),
  metal: () => ({ nombre: 'Heavy Metal', estilo: 'metal', acabado: { tipo: 'llamas', col: '#0b0b0e' }, herraje: 'negro', parche: 'claro', frontal: 'negro', texto: 'METAL', sala: 'estadio', piezas: [
    P('bombo', 'metal-kick', .31, -.80, { d: .56, h: .46, y: .3, c: 'K' }), P('bombo', 'metal-kick', -.31, -.80, { d: .56, h: .46, y: .3, c: 'k' }), P('caja', 'metal-snare', -.13, -.34, { h: .165, c: 'S' }), P('hat', 'metal-hat', -.54, -.38, { c: 'H' }),
    P('tom', 'metal-tom1', -.33, -.70, { d: .254, h: .2, y: .93, t: 24, c: '1' }), P('tom', 'metal-tom2', -.02, -.74, { d: .305, h: .22, y: .93, t: 24, c: '2' }), P('tom', 'metal-tom3', .31, -.70, { d: .33, h: .24, y: .93, t: 24, c: '3' }), P('tom', 'metal-tom4', .47, -.25, { d: .41, h: .4, y: .65, t: 5, c: '4' }),
    P('plato', 'metal-crash', -.60, -.84, { y: 1.24, t: 18, c: 'C' }), P('plato', 'metal-crash2', .36, -1.06, { d: .46, y: 1.3, t: 18, c: 'D' }), P('ride', 'metal-ride', .76, -.58, { d: .51, y: .98, t: 18, c: 'R' }), P('plato', 'metal-china', .92, -.98, { d: .46, y: 1.3, t: -12, china: 1, c: 'N' })] }),
  orquesta: () => { const pol = (g, r) => [Math.sin(g * GR) * r, -.02 - Math.cos(g * GR) * r]; return { nombre: 'Orquesta', estilo: 'orquesta', acabado: { tipo: 'madera', col: '#8c4a22' }, herraje: 'cromo', parche: 'vintage', frontal: 'vintage', texto: '', sala: 'teatro', piezas: [
    P('timbal', 'orq-timp1', ...pol(-58, .86), { d: .64, c: 'a' }), P('timbal', 'orq-timp2', ...pol(-19, .86), { d: .58, c: 'b' }), P('timbal', 'orq-timp3', ...pol(18, .86), { d: .54, c: 'e' }), P('timbal', 'orq-timp4', ...pol(53, .86), { d: .5, c: 'f' }),
    P('caja', 'orq-snare', ...pol(-100, .52), { y: .8, c: 'S' }), P('gran', 'orq-gran', ...pol(96, .86), { d: .78, h: .38, y: .92, t: 72, c: 'G' }), P('plato', 'orq-platos', ...pol(-40, 1.16), { d: .46, y: 1.26, t: 26, c: 'Z' }), P('plato', 'orq-susp', ...pol(37, 1.16), { d: .44, y: 1.24, t: 22, c: 'C' }),
    P('gong', 'orq-gong', ...pol(-1, 1.32), { d: .66, y: 1.36, t: 88, c: 'W' }), P('triang', 'orq-triang', ...pol(-78, .95), { y: 1.28, c: 'I' }), P('pander', 'orq-pander', ...pol(72, 1.12), { y: 1.2, t: 30, c: 'A' }), P('cajachina', 'orq-caja', ...pol(16, .5), { y: .98, c: 'Q' })] }; },
};

// ---------- perfiles de superficie ----------
const perfilPlato = (R, china) => { const rb = R * .2, hb = R * .1, hc = R * .085; return r => { r = Math.min(r, R); let y = r < rb ? hc + hb * Math.sqrt(Math.max(0, 1 - (r / rb) ** 2.2)) : hc * (1 - ((r - rb) / (R - rb)) ** 1.7); if (china && r > R * .8) y += ((r - R * .8) / (R * .2)) ** 1.5 * R * .16; return y; }; };
const perfilTambor = R => r => r > R - .012 ? .011 : 0;

// ---------- pieza ----------
export class Pieza {
  constructor(p, kit) { this.p = p; this.kit = kit; this.root = new T.Group(); this.root.userData.pieza = this; this.pista = new A.Pista(); this.w = [0, 0, 0, 0]; this.onda = 0; this.fase = 0; this.pie = 0; this.sonar(); this.construir(); }
  get R() { return this.p.d / 2; }
  get esPlato() { return ['hat', 'plato', 'ride', 'gong'].includes(this.p.tipo); }
  sonar() { this.ins = A.instrumento(this.p.snd); }
  colocar() {
    const p = this.p, r = this.root; r.position.set(p.x, 0, p.z); r.rotation.y = Math.atan2(ASIENTO.x - p.x, ASIENTO.z - p.z) * (p.tipo === 'bombo' ? .55 : 1) + (p.giro || 0) * GR;
    this.tilt.position.y = p.y; this.tilt.rotation.x = p.t * GR; r.updateMatrixWorld(true); this.inv = this.inv || new T.Matrix4(); this.refrescar(); this.panear();
  }
  refrescar() { this.tilt.updateWorldMatrix(true, false); this.inv.copy(this.tilt.matrixWorld).invert(); this.normal = V(0, 1, 0).transformDirection(this.tilt.matrixWorld); }
  panear(ox = 0, oz = .1, yaw = 0) { const dx = this.p.x - ox, dz = this.p.z - oz, a = Math.atan2(dx, -dz) + yaw; this.pista.pan.pan.setTargetAtTime(Math.max(-.8, Math.min(.8, Math.sin(a) * .8)), A.ctx.currentTime, .03); }
  construir() {
    this.root.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); this.root.clear(); const p = this.p, K = this.kit.conf, tl = this.tilt = new T.Group(), mv = this.mov = new T.Group(); tl.add(mv); this.root.add(tl); this.pedal = null; this.parcheMat = null;
    tl.position.y = p.y; tl.rotation.x = p.t * GR; tl.updateMatrix(); const aRoot = v => v.applyMatrix4(tl.matrix), R = p.d / 2, S = CAL.seg, F = new Lote(), B = new Lote(), casco = matCasco(p.acabado || K.acabado), M = MAT.metal;
    this.prof = this.esPlato && p.tipo !== 'gong' ? perfilPlato(R, p.china) : ['triang', 'gong', 'cajachina', 'cencerro'].includes(p.tipo) ? () => 0 : perfilTambor(R);
    const parche = (y, capa, activo) => { const g = new T.CircleGeometry(R - .002, S, 0, Math.PI * 2); const gg = new T.RingGeometry(0, R - .003, S, 9); gg.rotateX(-Math.PI / 2); g.dispose(); const m = matParche(capa); m.userData.u.uR.value = R; const q = new T.Mesh(gg, m); q.position.y = y; q.receiveShadow = true; mv.add(q); if (activo) this.parcheMat = m; return q; };
    const aro = (y, s = 1, mat = M) => { const q = [[R - .004, -.024], [R + .007, -.024], [R + .008, .008], [R + .014, .011], [R + .012, .014], [R - .001, .012], [R - .004, -.024]].map(([r, k]) => [r, y + k * s]); B.torno(mat, s < 0 ? q.reverse() : q, S); };
    const tambor = (h, n, o = {}) => {
      const cy = new T.CylinderGeometry(R - .004, R - .004, h, S, 1, true); cy.translate(0, -h / 2 - .004, 0); B.add(casco, cy); const din = cy.clone(); din.scale(.985, 1, .985); B.add(MAT.dentro, din);
      const ma = o.aroMadera ? casco : M; aro(0, 1, ma); aro(-h - .008, -1, ma);
      const lug = h > .3 ? .034 : .03; for (let i = 0; i < n; i++) { const a = (i + .5) / n * 6.2832, c = Math.cos(a), s = Math.sin(a), r = R + .006, rr = R + .0125; const ys = h < .17 ? [-h / 2] : [-.062, -h + .054];
        for (const y of ys) { const L = h < .17 ? Math.min(.07, h * .5) : lug * 1.7, g = new T.CapsuleGeometry(.0095, L - .012, 3, 8); g.scale(1, 1, .8); B.add(M, g, new T.Matrix4().makeRotationY(-a).setPosition(c * r, y, s * r)); }
        const y1 = h < .17 ? -h / 2 + .02 : -.04; B.tubo(M, V(c * rr, y1, s * rr), V(c * rr, .014, s * rr), .0026, .0026, 6); B.tubo(M, V(c * rr, .010, s * rr), V(c * rr, .021, s * rr), .0046, .0046, 6); const y2 = h < .17 ? -h / 2 - .02 : -h + .034; B.tubo(M, V(c * rr, y2, s * rr), V(c * rr, -h - .02, s * rr), .0026, .0026, 6); }
      parche(0, p.capa || K.parche, true); B.add(MAT.oro, new T.CylinderGeometry(.013, .013, .003, 16), new T.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, -h * .5, R - .002));
    };
    const tripode = (h, rad = .24, y0 = .3) => { for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + Math.PI / 6, c = Math.cos(a), s = Math.sin(a); for (const d of [-.009, .009]) F.tubo(M, V(c * .014 - s * d, y0, s * .014 + c * d), V(c * rad - s * d, .022, s * rad + c * d), .0055, .0055, 7); F.tubo(M, V(c * .012, y0 - .14, s * .012), V(c * rad * .55, .022 + (y0 - .022) * .45, s * rad * .55), .004, .004, 6); F.bola(MAT.goma, .013, c * rad, .013, s * rad, 9); } F.tubo(M, V(0, y0 - .18, 0), V(0, h, 0), .0125, .0125, 14); F.tubo(MAT.acero, V(0, y0 - .02, 0), V(0, y0 + .025, 0), .019, .019, 12); };
    const abraz = (y, r = .018) => { F.tubo(M, V(0, y - .022, 0), V(0, y + .012, 0), r, r, 12); F.tubo(M, V(0, y - .006, 0), V(.036, y - .006, .012), .0045, .0045, 6); F.caja(M, .022, .008, .005, .043, y - .006, .014); };
    const platoG = (r0, prof, inv) => { const pts = []; for (let i = 0; i <= 26; i++) { const r = r0 * (.03 + .97 * i / 26); pts.push([r, (inv ? -1 : 1) * prof(r)]); } const g = new T.LatheGeometry(pts.map(q => new T.Vector2(...q)), S); return g; };
    const estPlato = () => { const base = V(0, 0, -.09 - R * .28), top = aRoot(V(0, -.012, 0)), y1 = p.y * .52, codo = V(0, Math.max(.5, p.y - .13), base.z); const m = this.root, L = F; const F2 = new Lote(); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a), rad = .27; for (const d of [-.009, .009]) F.tubo(M, V(c * .014 - s * d, .33, base.z + s * .014 + c * d), V(c * rad - s * d, .022, base.z + s * rad + c * d), .0055, .0055, 7); F.tubo(M, V(c * .012, .16, base.z + s * .012), V(c * rad * .55, .17, base.z + s * rad * .55), .004, .004, 6); F.bola(MAT.goma, .013, c * rad, .013, base.z + s * rad, 9); }
      F.tubo(M, V(0, .1, base.z), V(0, y1, base.z), .0135, .0135, 14); F.tubo(M, V(0, y1, base.z), codo, .0095, .0095, 12); for (const y of [.35, y1]) { F.tubo(MAT.acero, V(0, y - .022, base.z), V(0, y + .014, base.z), .019, .019, 12); F.caja(M, .03, .008, .006, .03, y, base.z); }
      F.bola(MAT.acero, .02, codo.x, codo.y, codo.z); const dir = top.clone().sub(codo).normalize(); F.tubo(M, codo.clone().addScaledVector(dir, -.17), top, .0065, .0055, 10); F.bola(M, .014, ...codo.clone().addScaledVector(dir, -.18).toArray()); const pr = this.prof(0); B.tubo(M, V(0, -.03, 0), V(0, pr + .035, 0), .0035, .0035, 8); B.torno(MAT.fieltro, [[.004, pr - .012], [.018, pr - .010], [.018, pr - .002], [.004, pr]], 16); B.torno(MAT.fieltro, [[.004, pr + .001], [.016, pr + .002], [.015, pr + .011], [.004, pr + .012]], 16); B.torno(M, [[.003, pr + .013], [.009, pr + .013], [.008, pr + .024], [.003, pr + .025]], 12); };
    const pieBombo = () => { const g = this.pedal = new T.Group(), q = new Lote(); F.caja(MAT.acero, .11, .008, .3, 0, .012, .2); for (const x of [-.055, .055]) F.tubo(M, V(x, .012, .075), V(x, .13, .075), .006, .006, 8); F.tubo(M, V(-.06, .13, .075), V(.06, .13, .075), .006, .006, 8); F.caja(MAT.negro, .06, .03, .05, 0, .03, .05); const placa = new T.Group(), z = new Lote(); z.caja(MAT.acero, .085, .007, .25, 0, 0, -.125); for (let i = 0; i < 6; i++) z.caja(MAT.goma, .07, .003, .008, 0, .005, -.04 - i * .035); z.poner(placa); placa.position.set(0, .028, .335); placa.rotation.x = .3; this.root.add(placa); this.placa = placa;
      const L = Math.max(.14, p.y - .13 - .02); q.tubo(M, V(0, 0, 0), V(0, L, 0), .0045, .0045, 8); q.add(MAT.fieltro, new T.CylinderGeometry(.024, .024, .045, 18), new T.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, L, 0)); q.tubo(MAT.acero, V(0, -.004, .02), V(0, -.09, .035), .003, .003, 6); q.poner(g); g.position.set(0, .13, .075); g.rotation.x = .75; this.root.add(g); };

    switch (p.tipo) {
      case 'bombo': {
        tambor(p.h, 8, { aroMadera: true }); const tx = K.texto && p.c !== undefined ? K.texto : K.texto; const f = new T.Mesh(new T.CircleGeometry(R - .003, S), new T.MeshStandardMaterial({ map: txParche(K.frontal, tx, K.estilo === 'blues' ? '#7d1f1c' : '#e9b04a'), roughness: .5 }));
        f.applyMatrix4(new T.Matrix4().makeBasis(V(-1, 0, 0), V(0, 0, -1), V(0, -1, 0)).setPosition(0, -p.h - .009, 0)); tl.add(f);
        for (const s of [-1, 1]) { F.tubo(M, V(s * (R - .03), p.y - .06, -p.h * .72), V(s * (R + .1), .015, -p.h * .72 - .1), .007, .007, 9); F.bola(MAT.goma, .014, s * (R + .1), .014, -p.h * .72 - .1, 9); F.caja(M, .03, .06, .03, s * (R + .004), p.y - .04, -p.h * .72); } pieBombo(); break; }
      case 'caja': case 'tom': {
        const caja = p.tipo === 'caja'; tambor(p.h, caja ? 10 : p.d > .38 ? 8 : 6);
        if (caja) { const w = new T.PlaneGeometry(R * 1.75, .042, 1, 1); w.rotateX(Math.PI / 2); B.add(MAT.hilo, w, new T.Matrix4().makeTranslation(0, -p.h - .012, 0)); for (const s of [-1, 1]) B.caja(M, .02, p.h * .62, .05, s * (R + .012), -p.h * .6, 0); B.caja(M, .012, .05, .014, -R - .028, -p.h * .4, .012, 0, 0, .3); }
        if (caja) { const b = aRoot(V(0, -p.h - .035, 0)); tripode(b.y, .22, Math.min(.27, b.y * .6)); abraz(b.y * .8); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + .5, c = Math.cos(a), s = Math.sin(a), e = aRoot(V(c * (R + .014), -p.h - .02, s * (R + .014))), e2 = aRoot(V(c * (R + .016), -p.h + .022, s * (R + .016))); F.tubo(M, b, e, .006, .006, 8); F.tubo(MAT.goma, e, e2, .009, .009, 8); } }
        else if (p.y - p.h < .4) { for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a), t = aRoot(V(c * (R + .018), -p.h * .35, s * (R + .018))), b = V(c * (R + .035), .02, s * (R + .035)); F.tubo(M, t.clone().add(V(0, .06, 0)), V(t.x, b.y + .12, t.z), .0055, .0055, 9); F.tubo(M, V(t.x, .14, t.z), b, .0055, .0055, 9); F.bola(MAT.goma, .014, b.x, .015, b.z, 9); B.caja(M, .032, .05, .024, c * (R + .012), -p.h * .42, s * (R + .012), 0, -a, 0); } }
        else { const z = -R - .11, top = aRoot(V(0, -p.h * .5, -R - .01)), y = Math.max(.35, top.y + .02); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); for (const d of [-.009, .009]) F.tubo(M, V(c * .014 - s * d, .3, z + s * .014 + c * d), V(c * .25 - s * d, .022, z + s * .25 + c * d), .0055, .0055, 7); F.bola(MAT.goma, .013, c * .25, .013, z + s * .25, 9); } F.tubo(M, V(0, .1, z), V(0, y, z), .013, .013, 14); F.tubo(MAT.acero, V(0, y - .06, z), V(0, y - .01, z), .02, .02, 12); F.tubo(M, V(0, y - .03, z), top, .0085, .0085, 10); B.caja(M, .05, .06, .02, 0, -p.h * .5, -R - .004); }
        break; }
      case 'plato': case 'ride': { mv.add(this.malla(platoG(R, this.prof), matPlato(p.metal || TONO_PLATO[K.estilo] || 'bronce'))); estPlato(); const pr = this.prof(0); break; }
      case 'hat': {
        const m = matPlato(p.metal || TONO_PLATO[K.estilo] || 'bronce'), sup = new T.Group(), inf = this.malla(platoG(R, this.prof, true), m); inf.position.y = -.006; tl.add(inf); sup.add(this.malla(platoG(R, this.prof), m)); mv.add(sup); this.sup = sup; const pr = this.prof(0);
        F.tubo(M, V(0, .1, 0), V(0, p.y - pr - .02, 0), .0125, .0125, 14); F.tubo(M, V(0, .05, 0), V(0, p.y + .19, 0), .0035, .0035, 8); F.torno(MAT.fieltro, [[.004, p.y - pr - .02], [.026, p.y - pr - .02], [.024, p.y - pr - .006], [.004, p.y - pr - .004]], 16); const q = new Lote(); q.torno(M, [[.004, pr + .004], [.015, pr + .004], [.013, pr + .034], [.004, pr + .036]], 14); q.torno(MAT.fieltro, [[.004, pr - .001], [.02, pr], [.02, pr + .006], [.004, pr + .007]], 14); q.poner(sup);
        for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a); F.tubo(M, V(c * .014, .3, s * .014), V(c * .25, .022, s * .25), .007, .006, 8); F.bola(MAT.goma, .013, c * .25, .013, s * .25, 9); } F.tubo(MAT.acero, V(0, p.y * .6 - .03, 0), V(0, p.y * .6 + .01, 0), .019, .019, 12);
        const placa = new T.Group(), z = new Lote(); z.caja(MAT.acero, .08, .007, .24, 0, 0, -.12); for (let i = 0; i < 6; i++) z.caja(MAT.goma, .066, .003, .008, 0, .005, -.035 - i * .034); z.poner(placa); placa.position.set(0, .024, .28); placa.rotation.x = .16; this.root.add(placa); this.placa = placa; break; }
      case 'timbal': {
        const H = R * 1.18, pts = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI / 2; pts.push([Math.max(.012, Math.sin(a) ** .72 * (R - .012)), -H * Math.cos(a) ** .85 - .012]); } B.torno(MAT.cobre, pts, S); aro(0); B.torno(M, [[R - .01, -.05], [R + .012, -.05], [R + .012, -.035], [R - .01, -.035]], S); parche(0, 'vintage', true);
        for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 6.2832, c = Math.cos(a), s = Math.sin(a), r = R + .017; B.tubo(M, V(c * r, -.05, s * r), V(c * r, .02, s * r), .004, .004, 7); B.bola(M, .008, c * r, .022, s * r, 8); }
        for (let i = 0; i < 4; i++) { const a = i / 4 * 6.2832 + .785, c = Math.cos(a), s = Math.sin(a), t = aRoot(V(c * (R + .015), -.045, s * (R + .015))); F.tubo(M, t, V(c * R * .62, .12, s * R * .62), .009, .009, 9); F.tubo(M, V(c * R * .62, .12, s * R * .62), V(c * R * .98, .03, s * R * .98), .011, .009, 9); F.add(MAT.goma, new T.CylinderGeometry(.028, .028, .022, 14), new T.Matrix4().makeRotationZ(Math.PI / 2).setPosition(c * R * .98, .028, s * R * .98)); }
        F.torno(M, [[R * .55, .1], [R * .66, .1], [R * .66, .125], [R * .55, .125], [R * .55, .1]], 32); F.caja(MAT.acero, .1, .012, .2, 0, .07, R * .72, .3); break; }
      case 'gran': { tambor(p.h, 10, { aroMadera: true }); for (const s of [-1, 1]) { const c = aRoot(V(s * (R + .03), -p.h / 2, 0)); F.tubo(M, c, V(s * (R + .06), .04, -p.h * .3), .013, .013, 10); F.tubo(M, V(s * (R + .06), .04, -p.h * .3 - .26), V(s * (R + .06), .04, -p.h * .3 + .26), .013, .013, 10); for (const d of [-.26, .26]) F.bola(MAT.goma, .024, s * (R + .06), .024, -p.h * .3 + d, 10); B.tubo(M, V(s * (R - .01), -p.h / 2, 0), V(s * (R + .035), -p.h / 2, 0), .02, .02, 12); } F.tubo(M, V(-R - .06, .06, -p.h * .3), V(R + .06, .06, -p.h * .3), .01, .01, 10); parche(-p.h - .008, 'vintage'); break; }
      case 'gong': { const pts = [[.002, 0], [R * .3, 0], [R * .32, .002], [R * .88, .0], [R * .92, .003], [R * .99, -.004], [R, -.04]]; const g = new T.LatheGeometry(pts.map(q => new T.Vector2(...q)), S); mv.add(this.malla(g, matPlato('oscuro'))); const w = R + .12, top = p.y + R + .13; for (const s of [-1, 1]) { F.tubo(MAT.negro, V(s * w, .03, -.02), V(s * w, top, -.02), .017, .017, 12); F.tubo(MAT.negro, V(s * w, .03, -.28), V(s * w, .03, .22), .017, .017, 12); F.tubo(MAT.negro, V(s * w, .3, -.02), V(s * w, .03, .18), .009, .009, 8); } F.tubo(MAT.negro, V(-w, top, -.02), V(w, top, -.02), .017, .017, 12); for (const s of [-1, 1]) F.tubo(MAT.fieltro, V(s * R * .45, top, -.02), aRoot(V(s * R * .45, -.01, -R * .89)), .002, .002, 5); break; }
      case 'triang': { const L = R * .95, q = [V(0, 0, -L), V(L * .87, 0, L * .5), V(-L * .8, 0, L * .5)]; for (let i = 0; i < 3; i++) { const a = q[i], b = q[(i + 1) % 3]; B.tubo(M, a, i === 2 ? a.clone().lerp(b, .93) : b, .0052, .0052, 10); B.bola(M, .0052, a.x, a.y, a.z, 8); } const g = aRoot(V(0, 0, -L)), y = g.y + .1; tripode(y, .2); F.tubo(M, V(0, y, 0), V(0, y, g.z), .005, .005, 8); F.tubo(MAT.fieltro, V(0, y, g.z), g, .0012, .0012, 5); this.root.position.y = 0; break; }
      case 'pander': { const pts = [[R - .012, -.045], [R, -.045], [R, .002], [R - .012, .002], [R - .012, -.045]]; B.torno(MAT.nogal, pts, S); parche(0, 'vintage', true); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, c = Math.cos(a), s = Math.sin(a); for (const y of [-.018, -.027]) B.add(MAT.oro, new T.CylinderGeometry(.016, .016, .0012, 14), new T.Matrix4().makeTranslation(c * (R - .006), y, s * (R - .006))); } const b = aRoot(V(0, -.05, 0)); tripode(b.y, .2); F.bola(M, .015, b.x, b.y, b.z); F.tubo(M, V(0, b.y - .02, 0), aRoot(V(0, -.045, -R + .01)), .006, .006, 8); break; }
      case 'cajachina': { B.caja(MAT.nogal, .19, .055, .085, 0, -.028, 0); B.caja(MAT.goma, .15, .008, .087, 0, -.018, 0); const b = aRoot(V(0, -.058, 0)); tripode(b.y - .04, .2); F.tubo(M, V(0, b.y - .06, 0), b, .007, .007, 8); break; }
      case 'cencerro': { const g = new T.CylinderGeometry(.036, .058, .17, 4, 1, true); g.rotateY(Math.PI / 4); g.scale(1.25, 1, .72); g.rotateX(-Math.PI / 2); g.translate(0, -.034, 0); const m = MAT.negro.clone(); m.side = T.DoubleSide; B.add(m, g); B.caja(m, .062, .035, .004, 0, -.034, -.085); const b = aRoot(V(0, -.07, -.03)); tripode(b.y - .03, .2); F.tubo(M, V(0, b.y - .05, 0), b, .006, .006, 8); break; }
    }
    B.poner(this.esPlato && p.tipo !== 'gong' ? tl : mv); F.poner(this.root); this.colocar();
  }
  malla(g, m) { const q = new T.Mesh(g, m); q.castShadow = q.receiveShadow = true; return q; }
  /** animación física del golpe */
  sacudir(v, lx = 0, lz = 0) {
    if (this.parcheMat) { this.onda = Math.min(1, this.onda * .4 + v); this.fase = 0; }
    if (this.esPlato || this.p.tipo === 'triang') { const k = v * (this.p.tipo === 'hat' ? .5 : this.p.tipo === 'gong' ? 1 : 2.6) / Math.max(.12, this.R); this.w[2] += lz * k * 9; this.w[3] -= lx * k * 9; if (!lx && !lz) this.w[2] += k * .8; }
    if (this.p.tipo === 'bombo') this.pie = 1;
  }
  animar(dt) {
    if (this.onda > .002) { this.fase += dt; this.onda *= Math.exp(-dt * 11); this.parcheMat.userData.u.uA.value = -this.onda * .0085 * Math.cos(this.fase * 190); } else if (this.onda) { this.onda = 0; this.parcheMat.userData.u.uA.value = 0; }
    const w = this.w; if (Math.abs(w[0]) + Math.abs(w[1]) + Math.abs(w[2]) + Math.abs(w[3]) > .0008) { const n = Math.min(4, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) for (let a = 0; a < 2; a++) { w[a + 2] += (-w[a] * 58 - w[a + 2] * 1.5) * h; w[a] += w[a + 2] * h; if (Math.abs(w[a]) > .5) { w[a] = Math.sign(w[a]) * .5; w[a + 2] *= -.4; } } this.mov.rotation.x = w[0]; this.mov.rotation.z = w[1]; }
    if (this.pedal) { this.pie = Math.max(0, this.pie - dt * 6); const k = this.pie ** 1.6; this.pedal.rotation.x = .75 - k * .93; this.placa.rotation.x = .3 - k * .19; }
    if (this.sup) { const a = this.kit.hat; this.sup.position.y += (a * .032 - this.sup.position.y) * Math.min(1, dt * 28); this.placa.rotation.x = .1 + a * .12; }
  }
  destruir() { this.pista.quitar(); this.root.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); this.root.removeFromParent(); }
}

// ---------- conjunto ----------
export class Kit extends T.Group {
  constructor() { super(); this.piezas = []; this.hat = 0; this.alGolpear = []; this.alCambiar = () => { }; this.conf = null; this.bomboConCrash = false; }
  cargar(conf, zurdo = this.zurdo) {
    for (const p of this.piezas) p.destruir(); this.conf = conf; this.zurdo = zurdo; ponerHerraje(conf.herraje || 'cromo');
    this.piezas = conf.piezas.map(p => { if (!p.id || /^p\d+$/.test(p.id)) p.id = 'p' + (++_n); return this.nueva(p); }); A.soltar(new Set(conf.piezas.map(p => p.snd))); this.hat = 0; this.alCambiar();
  }
  nueva(p) { const q = new Pieza(p, this); this.add(q.root); return q; }
  agregar(tipo, snd) { const p = nuevaPieza(tipo, snd); this.conf.piezas.push(p); const q = this.nueva(p); this.piezas.push(q); this.alCambiar(); return q; }
  borrar(q) { q.destruir(); this.piezas = this.piezas.filter(x => x !== q); this.conf.piezas = this.conf.piezas.filter(x => x !== q.p); this.alCambiar(); }
  rehacer(q) { (q ? [q] : this.piezas).forEach(x => x.construir()); this.alCambiar(); }
  espejo() { for (const q of this.piezas) { q.p.x *= -1; q.p.giro = -(q.p.giro || 0); q.construir(); } this.zurdo = this.conf.zurdo = !this.zurdo; this.alCambiar(); }
  por(c) { return this.piezas.find(q => q.p.c === c); }
  tipo(t) { return this.piezas.find(q => q.p.tipo === t); }
  /** pie del charles: 0 cerrado, 1 abierto */
  pisarHat(v, fuerza) { const a = this.hat; this.hat = v; if (a > .3 && v < .08 || fuerza && v < .08) { const h = this.tipo('hat'); if (h) this.tocar(h, { art: 'pe', v: fuerza || .55, pie: true }); } }
  zona(q, r, v) {
    const f = r / q.R, t = q.p.tipo, ar = q.ins?.arts || {};
    if (t === 'caja') return f > .87 ? (v > .33 && ar.rs ? 'rs' : 'x') : 'c'; if (t === 'tom' || t === 'timbal' || t === 'bombo') return f > .95 ? 'aro' : 'c';
    if (t === 'ride') return f < .24 && ar.b ? 'b' : f > .86 && ar.e && v > .35 ? 'e' : 't'; if (t === 'hat') return null; return 'c';
  }
  /** toca una pieza: {v fuerza, art, t instante, loc punto local, fuente} */
  tocar(q, o) {
    let { v, art, t = 0, loc, fuente = 'yo', pie } = o; const p = q.p; let tono = p.tono, vol = VOL[p.tipo] * p.vol, ins = q.ins; const cuando = Math.max(A.ctx.currentTime, t);
    if (!art) art = loc ? this.zona(q, Math.hypot(loc.x, loc.z), v) : { ride: 't' }[p.tipo] || 'c';
    if (p.tipo === 'hat') { if (art !== 'pe') { const a = o.abierto ?? this.hat; art = a < .12 ? 'cl' : a < .4 ? (ins.arts.lo ? 'lo' : 'cl') : a < .72 ? 'ha' : 'op'; } if (art !== 'op') q.pista.callar(art === 'ha' ? .09 : .028, cuando); if (art === 'op' || art === 'ha') vol *= 1.15; if (art === 'pe') vol *= .8; }
    if (art === 'aro') { const c = this.tipo('caja'); if (c?.ins.arts.x) { ins = c.ins; art = 'x'; tono -= 3; vol *= .55; } else art = 'c'; }
    if (art === 'b') vol *= 1.15; if (art === 'e') vol *= 1.3; if (art === 'x') vol *= .7;
    // centro más seco, borde más abierto: igual que en un parche real
    let brillo = p.brillo; if (loc && (p.tipo === 'caja' || p.tipo === 'tom' || p.tipo === 'timbal') && art === 'c') { const f = Math.hypot(loc.x, loc.z) / q.R; vol *= 1 - .28 * Math.max(0, f - .4); tono += f > .6 ? .25 : 0; }
    const vz = A.golpe(q.pista, ins, art, v, { t: cuando, tono, vol, apagar: p.apagar, brillo });
    const ev = { q, v, art, t: cuando, fuente, pie }; const eco = () => { q.sacudir(v, loc?.x, loc?.z); for (const f of this.alGolpear) f(ev); }; const espera = cuando - A.ctx.currentTime; espera > .02 ? setTimeout(eco, (espera + A.latencia()) * 1000) : eco();
    if (this.bomboConCrash && fuente === 'yo' && p.tipo === 'plato' && v > .45) { const b = this.tipo('bombo'); if (b) this.tocar(b, { v: v * .9, t, fuente: 'yo', pie: true }); }
    return vz;
  }
  apagarPlato(q) { q.pista.callar(.045); q.w[2] *= .2; q.w[3] *= .2; }
  silencio() { for (const q of this.piezas) q.pista.callar(.05); }
  animar(dt) { for (const q of this.piezas) q.animar(dt); }
}

// ---------- baquetas ----------
export const BAQUETAS = { madera: 'Madera 5B', nailon: 'Punta de nailon', roja: 'Rojas', negra: 'Negras', maza: 'Mazas de fieltro' };
export const LARGO = .405, AGARRE = .275;     // largo total y distancia del agarre a la punta
export function crearBaqueta(tipo = 'madera', fantasma) {
  const g = new T.Group(), L = new Lote(), col = { madera: 0xd9b27a, nailon: 0xd4a869, roja: 0xb01520, negra: 0x1a1a1d, maza: 0xc79a62 }[tipo], m = new T.MeshStandardMaterial({ color: col, roughness: .42 }), rot = new T.Matrix4().makeRotationX(-Math.PI / 2), z = v => -v;
  if (fantasma) { m.transparent = true; m.opacity = .42; m.emissive.set(0xe0a63a); m.emissiveIntensity = .5; m.depthWrite = false; }
  const a = AGARRE, b = AGARRE - LARGO, pts = tipo === 'maza' ? [[.0001, b], [.006, b + .004], [.006, a - .03], [.0045, a]] : [[.0001, b], [.006, b + .003], [.0075, b + .012], [.0075, a - .11], [.0058, a - .045], [.0035, a - .014], [.0034, a - .012]];
  L.torno(m, pts, 14, rot); const mp = tipo === 'nailon' ? new T.MeshStandardMaterial({ color: 0xf5f5f0, roughness: .3 }) : tipo === 'maza' ? new T.MeshStandardMaterial({ color: 0xefe9dc, roughness: 1 }) : m;
  L.torno(mp, tipo === 'maza' ? [[.004, a - .034], [.017, a - .03], [.021, a - .017], [.017, a - .004], [.0001, a]] : [[.0034, a - .013], [.0052, a - .008], [.0048, a - .003], [.0001, a]], 14, new T.Matrix4().makeRotationX(-Math.PI / 2)); L.poner(g, !fantasma); return g;
}
/** puño que sujeta la baqueta (para los mandos en realidad virtual) */
export function crearPuno(der) {
  const g = new T.Group(), L = new Lote(), m = new T.MeshStandardMaterial({ color: 0x2a2320, roughness: .75 }), s = der ? 1 : -1, cap = (r, l, x, y, z, rx, ry, rz) => { const c = new T.CapsuleGeometry(r, l, 4, 10); L.add(m, c, new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(1, 1, 1))); };
  const pal = new T.SphereGeometry(.036, 18, 12); pal.scale(.62, .95, 1.22); L.add(m, pal, new T.Matrix4().makeTranslation(s * .024, .004, .016)); for (let i = 0; i < 4; i++) { cap(.0088, .026, s * .012, .021 - Math.abs(i - 1.4) * .001, -.022 + i * .02, 0, 0, s * 1.15); cap(.0084, .022, -s * .0135, .006, -.022 + i * .02, 0, 0, -s * .12); cap(.008, .014, -s * .004, -.0125, -.022 + i * .02, 0, 0, s * 1.35); }
  cap(.0098, .034, -s * .004, .017, -.044, 1.25, s * .35, 0); const mu = new T.CylinderGeometry(.026, .029, .05, 18); L.add(new T.MeshStandardMaterial({ color: 0x8f1d1d, roughness: .9 }), mu, new T.Matrix4().makeRotationX(Math.PI / 2).setPosition(s * .026, .006, .072)); L.poner(g); return g;
}
export function crearBanqueta() { const g = new T.Group(), L = new Lote(); L.torno(MAT.cuero, [[.001, .5], [.15, .5], [.168, .485], [.17, .455], [.16, .43], [.001, .43]], 36); L.tubo(MAT.metal, V(0, .12, 0), V(0, .44, 0), .016, .016, 14); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + .5; L.tubo(MAT.metal, V(0, .26, 0), V(Math.cos(a) * .24, .02, Math.sin(a) * .24), .008, .008, 8); L.bola(MAT.goma, .015, Math.cos(a) * .24, .015, Math.sin(a) * .24); } L.poner(g); g.position.set(0, 0, .3); return g; }
