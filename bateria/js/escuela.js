// Escuela: reloj, acompañamiento, demostración, evaluación y guía visual
import * as T from 'three';
import * as A from './audio.js';
import { lienzo } from './tex.js';
export { CURSOS, CANCIONES } from './partituras.js';

const NOTA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return NOTA[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
function acorde(s) { const m = /^([A-G])([#b]?)(m?)(7?)$/.exec(s); if (!m) return null; let r = NOTA[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); r = (r + 12) % 12; const raiz = r < 4 ? 48 + r : 36 + r; return { r: raiz, bajo: raiz - 12, t: m[3] ? 3 : 4, sep: m[4] ? 10 : 12 }; }   // raiz entre E2 y D#3
export const NOMC = { K: 'Bombo', k: 'Bombo 2', S: 'Caja', X: 'Aro', H: 'Charles', P: 'Pie ch.', R: 'Ride', B: 'Campana', C: 'Crash', D: 'Crash 2', N: 'China', 1: 'Tom 1', 2: 'Tom 2', 3: 'Tom 3', 4: 'Tom 4', a: 'Timbal 1', b: 'Timbal 2', e: 'Timbal 3', f: 'Timbal 4', G: 'G. cassa', Z: 'Platos', W: 'Gong', I: 'Triáng.', A: 'Pander.', Q: 'C. china' };
const ORDEN = 'WZCDNIRBHAQ12efSX34baGKkP', PIES = 'KkP', RESP = { k: 'K', D: 'CR', N: 'DC', C: 'ZDR', R: 'HI', B: 'R', H: 'RI', 4: '3f', 3: '42a', 2: '13b', 1: '24e', a: '34', b: '32', e: '21', f: '1', G: 'K', Z: 'C', W: 'C', I: 'BR', Q: 'X', A: 'H', X: 'S', K: 'G', S: 'X', P: 'H' };
export const COL = { D: '#ffb53d', I: '#4cc9ff', P: '#ff6b9a' };

// ---------- estilos de acompañamiento: (beat 0..n, acorde, compás) -> notas ----------
const ESTILO = {
  rock(p, a, n, i, L) { const g = L.limpio ? 'gtr' : 'dist'; for (let k = 0; k < n * 2; k++) p('bass', a.bajo, k / 2, .45, k % 2 ? .62 : .8); if (L.limpio) for (let k = 0; k < n; k++) { p(g, a.r + (k % 2 ? 12 : 0), k, .4, .6); for (const q of [a.t + 12, 19]) p(g, a.r + q, k + .5, .3, .4); } else for (const [t, d] of [[0, 1.4], [1.5, .45], [2, 1.4], [3.5, .45]]) for (const q of [0, 7, 12]) if (t < n) p(g, a.r + q, t, d, .5); },
  balada(p, a, n, i) { p('bass', a.bajo, 0, n * .5 - .1, .75); if (n > 2) p('bass', a.bajo, n / 2, n * .5 - .1, .6); const o = [12, 19, 24, 24 + a.t, 24, 19, 12 + a.t, 19]; for (let k = 0; k < n * 2; k++) p('piano', a.r + o[k % 8], k / 2, .7, k % 4 ? .38 : .52); if (i > 3) for (const q of [0, 7, 12 + a.t]) p('vc', a.r + q, 0, n, .2); },
  shuffle(p, a, n) { for (let k = 0; k < n; k++) { const s = [7, 7, 9, 9][k % 4], b = [0, 7, 9, 7][k % 4]; p('bass', a.bajo + b, k, .6, .82); p('bass', a.bajo + b, k + .667, .28, .55); for (const t of [k, k + .667]) { p('gtr', a.r, t, .3, .5); p('gtr', a.r + s, t, .3, .5); } if (k % 2) for (const q of [12 + a.t, 19, 12 + a.sep]) p('organ', a.r + q, k, .25, .3); } },
  lento(p, a, n, i) { const w = [0, a.t, 7, 9]; for (let k = 0; k < n; k++) p('bass', a.bajo + w[k % 4], k, .9, .8); for (let k = 0; k < n * 3; k++) for (const q of [12 + a.t, 19, 12 + a.sep]) p('piano', a.r + q, k / 3, .28, k % 3 ? .2 : .3); for (const q of [12, 12 + a.t, 19]) p('organ', a.r + q, 0, n - .1, .14); if (n === 4 && i % 4 === 3) { const l = [[0, 27], [.333, 24], [.667, 22], [1, 19], [1.667, 22], [2, 24]]; for (const [t, q] of l) p('gtr', a.r + q, t, .5, .75); } },
  swing(p, a, n, i) { const w = i % 2 ? [0, 7, a.t, -1] : [0, a.t, 7, 9]; for (let k = 0; k < n; k++) p('bass', a.bajo + w[k % 4], k, .92, .82); for (const t of i % 2 ? [.667, 2.667] : [0, 1.667]) for (const q of [12 + a.t, 12 + (a.sep === 12 ? 9 : 10), 26]) p('piano', a.r + q, t, .3, .34); },
  metal(p, a, n, i) { for (let k = 0; k < n * 2; k++) { p('bass', a.bajo, k / 2, .42, .8); const ac = k === 0 || k === 5; for (const q of [0, 7]) p(ac ? 'dist' : 'pm', a.r + q, k / 2, ac ? .48 : .2, ac ? .55 : .7); } },
  galope(p, a, n) { for (let k = 0; k < n; k++) for (const [t, x] of [[0, 1], [.5, 0], [.75, 0]]) { p('bass', a.bajo, k + t, .2, x ? .85 : .65); for (const q of [0, 7]) p(x && !(k % 2) ? 'dist' : 'pm', a.r + q, k + t, x ? .4 : .18, .6); } },
  punk(p, a, n) { for (let k = 0; k < n * 2; k++) { p('bass', a.bajo, k / 2, .45, .8); for (const q of [0, 7, 12]) p('dist', a.r + q, k / 2, .43, k % 2 ? .36 : .5); } },
  unis(p, a, n) { },
  funk(p, a, n) { for (const [t, q, d] of [[0, 0, .4], [.75, 0, .2], [1.5, 12, .2], [2.5, 0, .3], [2.75, a.sep, .2], [3.25, 12, .2], [3.5, 7, .3]]) p('bass', a.bajo + q, t, d, .9); for (const t of [.5, 1.25, 1.5, 2.25, 3, 3.75]) for (const q of [12 + a.t, 19, 12 + a.sep]) p('gtr', a.r + q, t, .1, .42); },
  disco(p, a, n) { for (let k = 0; k < n; k++) { p('bass', a.bajo, k, .4, .8); p('bass', a.bajo + 12, k + .5, .3, .7); for (const q of [12 + a.t, 19, 24]) p('gtr', a.r + q, k + .5, .12, .4); } for (const q of [24, 24 + a.t, 31]) p('vln', a.r + q, 0, n - .1, .3); },
  reggae(p, a, n) { for (const [t, q] of [[0, 0], [.667, 0], [1.333, 7], [2, 0], [3, a.t], [3.667, 7]]) p('bass', a.bajo + q, t, .5, .95); for (let k = 0; k < n; k++) for (const q of [12 + a.t, 19, 24]) { if (k % 2) p('gtr', a.r + q, k, .12, .5); p('organ', a.r + q, k + .667, .12, .16); } },
  bossa(p, a, n) { for (const [t, q] of [[0, 0], [1.5, 7], [2, 7], [3.5, 0]]) p('bass', a.bajo + q, t, .5, .7); for (const t of [0, .5, 1.5, 2.5, 3]) for (const q of [12 + a.t, 12 + (a.sep === 12 ? 11 : 10), 26]) p('gtr', a.r + q, t, .35, .34); },
  orq(p, a, n) { for (let k = 0; k < n * 2; k++) { p('vlns', a.r + [24, 24 + a.t, 31, 24 + a.t][k % 4], k / 2, .3, .5); if (!(k % 2)) p('vcs', a.r, k / 2, .4, .6); } for (const q of [12, 12 + a.t, 19]) p('hn', a.r + q, 0, n - .2, .35); },
  marcha(p, a, n) { for (let k = 0; k < n; k++) { p('vcs', a.r - (k % 2 ? 5 : 0), k, .4, .8); for (const q of [12 + a.t, 19]) p('hn', a.r + q, k + .5, .2, .4); } p('tpt', a.r + 24, 0, .7, .4); p('tpt', a.r + 24, .75, .2, .35); p('tpt', a.r + 24 + a.t, 1, .9, .4); p('tpt', a.r + 31, 2, 1.6, .42); },
  vals(p, a, n) { p('vcs', a.r, 0, .8, .8); for (const k of [1, 2]) for (const q of [12 + a.t, 19, 24]) p('vlns', a.r + q, k, .3, .3); },
  bolero(p, a, n, i, L, f) { p('vcs', 36, 0, .4, .7 * f); p('vcs', 43, 1, .4, .55 * f); p('vcs', 43, 2, .4, .55 * f); if (i % 2) p('vcs', 48, 2.5, .3, .4 * f); if (i > 9) for (const k of [0, 1, 2]) for (const q of [55, 60, 64]) p('vlns', q, k, .3, .32 * f); if (i > 17) for (const q of [36, 48, 55]) p('hn', q, 0, 2.6, .22 * f); },
};

export class Escuela {
  constructor(kit) {
    this.kit = kit; this.on = false; this.modo = 'ver'; this.tempo = 1; this.banda = true; this.metro = true; this.piesAuto = false; this.facil = false; this.guia = true; this.ajuste = 0; this.alAcabar = () => { }; this.alEvento = () => { };
    this.grupo = new T.Group(); this.anillos = []; const g = new T.RingGeometry(.9, 1, 56).rotateX(-Math.PI / 2);
    for (let i = 0; i < 36; i++) { const m = new T.Mesh(g, new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false })); m.visible = false; m.matrixAutoUpdate = false; m.renderOrder = 5; this.anillos.push(m); this.grupo.add(m); }
    [this.cv, this.g] = lienzo(1024, 400); this.textos = []; kit.alGolpear.push(e => this.golpe(e)); setInterval(() => this.tic(), 40);
  }
  /** busca la pieza del kit actual que hace de cada carril */
  pieza(c, prof = 0) { if (c === 'X') { const q = this.kit.por('S'); if (q) return { q, art: 'x' }; } if (c === 'P') { const q = this.kit.tipo('hat'); if (q) return { q, art: 'pe' }; } if (c === 'B') { const q = this.kit.por('R'); if (q) return { q, art: 'b' }; } const q = this.kit.por(c); if (q) return { q }; if (prof > 3) return null; for (const s of RESP[c] || '') { const r = this.pieza(s, prof + 1); if (r) return r; } return null; }
  preparar(L) {
    const bt = L.bt || 4, d = L.d, cancion = !!L.pat, lista = cancion ? [...L.bat].map(k => L.pat[k]) : L.bat, vueltas = cancion ? 1 : Math.max(1, Math.ceil(16 / lista.length)); this.L = L; this.bt = bt; this.d = d; this.compases = [];
    for (let v = 0; v < vueltas; v++) this.compases.push(...lista); const n = this.compases.length, ev = []; let alt = 0;
    this.compases.forEach((c, i) => {
      for (const k in c) for (let s = 0; s < c[k].length; s++) {
        const ch = c[k][s]; if (ch === '.') continue; if (this.facil && (ch === 'g' || (d >= 4 && s % (d / 2)) || (d === 3 && s % 3 === 1))) continue; const pie = PIES.includes(k), mano = pie ? 'P' : L.m && !cancion ? L.m[s % L.m.length] : 0;
        ev.push({ b: i * bt + s / d, i, s, c: k, v: { X: .95, x: .72, g: .24, o: .8, h: .8 }[ch], ab: ch === 'o' ? 1 : ch === 'h' ? .5 : 0, mano, pie, fan: ch === 'g', ac: ch === 'X' });
      }
    });
    ev.sort((a, b) => a.b - b.b || a.pie - b.pie); const po = new Map(); for (const e of ev) if (!e.pie) (po.get(e.b) || po.set(e.b, []).get(e.b)).push(e);
    for (const [b, L2] of po) { if (L2[0].mano) continue; if (L2.length > 1) { const s = L2.find(e => e.c === 'S' || e.c === 'X'); L2.forEach((e, i) => e.mano = s ? (e === s ? 'I' : 'D') : i ? 'I' : 'D'); alt = 0; } else { const e = L2[0]; e.mano = 'HRBIDZWG'.includes(e.c) ? 'D' : (Math.round(b * d) % 2 && d >= 4 || (d === 3 && Math.round(b * d) % 3 === 1)) ? 'I' : 'HR'.split('').some(h => this.compases[e.i][h]) && e.c === 'S' ? 'I' : 'D'; } }
    this.ev = ev.map(e => ({ ...e, ...this.pieza(e.c) })).filter(e => e.q); this.total = n * bt;
    // tiempos (con aceleración opcional)
    const seg = this.seg = [0]; for (let i = 0; i < n; i++) seg.push(seg[i] + bt * 60 / (L.bpm * this.tempo * (L.sube || 1) ** i)); this.t_ = b => { const i = Math.max(0, Math.min(n - 1, b / bt | 0)); return seg[i] + (b - i * bt) * (seg[i + 1] - seg[i]) / bt; }; this.dur = seg[n]; for (const e of this.ev) e.t = this.t_(e.b);
    // banda
    const nt = this.nt = [], ac = L.ac ? L.ac.trim().split(/\s+/) : [], est = ESTILO[L.ban];
    if (est) for (let i = 0; i < n; i++) { const f = L.cresc ? .35 + .65 * i / n : 1; const mete = (a, b0, nb) => a && est((ins, m, b, dd, v) => { if (b < nb) nt.push({ ins, m, b: i * bt + b0 + b, dd, v }); }, a, nb, i, L, f); if (L.ac2) { mete(acorde(ac[(i * 2) % ac.length]), 0, bt / 2); mete(acorde(ac[(i * 2 + 1) % ac.length]), bt / 2, bt / 2); } else mete(acorde(ac[i % ac.length]), 0, bt); }
    for (const pista of [L.mel, L.mel2]) if (pista) { let b = 0; for (const [ins, s] of pista) for (const x of s.trim().split(/\s+/)) { const [q, du = 1] = x.split(':'); if (q !== '-') nt.push({ ins, m: midi(q), b, dd: du * .94, v: (ins === 'lead' ? .62 : ins === 'dist' || ins === 'pm' ? .75 : .95) * (L.cresc ? .45 + .55 * b / this.total : 1) }); b += +du; } }
    nt.forEach(q => { q.t = this.t_(q.b); q.d = this.t_(q.b + q.dd) - q.t; }); nt.sort((a, b) => a.t - b.t); for (const q of nt) A.bandaDe(q.ins); this.carriles = [...ORDEN].filter(c => ev.some(e => e.c === c));
  }
  async empezar(L, modo = this.modo) {
    this.parar(true); await A.despertar(); this.modo = modo; this.preparar(L); await Promise.all([...new Set(this.nt.map(q => A.bandaDe(q.ins)))].map(i => i.promesa));
    this.on = true; this.vuelta = 0; this.t0 = A.ctx.currentTime + .25 + this.bt * 60 / (L.bpm * this.tempo); this.ini(); this.st = { ok: 0, bien: 0, mal: 0, falla: 0, racha: 0, max: 0, des: [], puntos: 0 }; this.paso = 0; this.pend = null; if (modo === 'paso') this.sigPaso(); else for (let k = 0; k < this.bt; k++) A.click(this.t0 - (this.bt - k) * 60 / (L.bpm * this.tempo), !k); this.alEvento('empieza');
  }
  ini() { this.iN = this.iD = this.iM = this.iP = 0; for (const e of this.ev) { e.hecho = 0; } }
  parar(callado) { if (!this.on) return; this.on = false; A.callarBanda(); for (const a of this.anillos) a.visible = false; if (!callado) this.alEvento('para'); }
  /** adelanta la planificación: todo lo que suene se programa con precisión de muestra */
  tic() {
    if (!this.on || this.modo === 'paso') return; const ah = A.ctx.currentTime, lim = ah + .16 - this.t0;
    if (this.banda && this.modo !== 'solo') while (this.iN < this.nt.length && this.nt[this.iN].t < lim) { const q = this.nt[this.iN++]; A.nota(q.ins, q.m, this.t0 + q.t, q.d, q.v); }
    while (this.iD < this.ev.length && this.ev[this.iD].t < lim) { const e = this.ev[this.iD++]; if (this.modo === 'ver' || (e.pie && this.piesAuto)) { e.auto = true; if (this.modo !== 'ver') e.hecho = 4; this.kit.tocar(e.q, { art: e.art, v: e.v * (this.L.cresc ? .4 + .6 * e.b / this.total : 1), t: this.t0 + e.t, abierto: e.ab, fuente: 'auto', pie: e.pie }); } }
    if (this.metro) while (this.t_(this.iM) < lim && this.iM < this.total) { A.click(this.t0 + this.t_(this.iM), this.iM % this.bt === 0); this.iM++; }
    if (ah - this.t0 > this.dur - .1) { if (this.L.pat) { if (ah - this.t0 > this.dur + 1.2) { this.on = false; for (const a of this.anillos) a.visible = false; this.alAcabar(this.resumen()); } } else { this.t0 += this.dur; this.vuelta++; this.ini(); } }
  }
  resumen() { const s = this.st, n = s.ok + s.bien + s.mal + s.falla || 1, p = Math.round((s.ok + s.bien * .7 + s.mal * .3) / n * 100), m = s.des.length ? s.des.reduce((a, b) => a + b, 0) / s.des.length * 1000 : 0; return { ...s, p, est: p >= 92 ? 3 : p >= 75 ? 2 : p >= 50 ? 1 : 0, des: Math.round(m) }; }
  sigPaso() { if (this.paso >= this.ev.length) { this.paso = 0; for (const e of this.ev) e.hecho = 0; } const b = this.ev[this.paso].b; this.pend = this.ev.filter(e => e.b === b); this.pasoB = b; if (this.piesAuto) { const p = this.pend.filter(e => e.pie); if (p.length < this.pend.length) this.pend = this.pend.filter(e => !e.pie); } }
  golpe(e) {
    if (!this.on || e.fuente !== 'yo') return; const vale = x => x.q === e.q && (x.art !== 'pe' || e.art === 'pe') && (e.art !== 'pe' || x.art === 'pe');
    if (this.modo === 'paso') { const x = this.pend.find(x => vale(x) && !x.hecho); if (x) { x.hecho = 1; if (this.pend.every(y => y.hecho)) { const b = this.pasoB; while (this.paso < this.ev.length && this.ev[this.paso].b <= b) this.paso++; this.sigPaso(); this.kitPies(b); } } return; }
    if (this.modo !== 'practicar') return; const t = e.t - A.latencia() - this.ajuste - this.t0; let mj = null, md = .15; for (const x of this.ev) { if (x.t > t + .2) break; if (x.t < t - .2 || x.hecho || !vale(x)) continue; const d = Math.abs(x.t - t); if (d < md) { md = d; mj = x; } }
    if (!mj) return; const d = t - mj.t, s = this.st; mj.hecho = md < .042 ? 1 : md < .085 ? 2 : 3; mj.d = d; s[mj.hecho === 1 ? 'ok' : mj.hecho === 2 ? 'bien' : 'mal']++; s.racha++; s.max = Math.max(s.max, s.racha); s.puntos += [0, 100, 60, 20][mj.hecho] * (1 + Math.min(3, s.racha / 25 | 0)); s.des.push(d); if (s.des.length > 400) s.des.shift(); this.textos.push({ q: e.q, tx: mj.hecho === 1 ? '¡Clavado!' : d < 0 ? 'Pronto' : 'Tarde', col: ['', '#7dff9a', '#ffe066', '#ff8f5a'][mj.hecho], t: performance.now() });
  }
  kitPies(b) { if (this.piesAuto) for (const e of this.ev) if (e.pie && e.b === b) this.kit.tocar(e.q, { art: e.art, v: e.v, fuente: 'auto', pie: true }); }
  /** guía visual sobre los parches: un aro que se cierra justo a tiempo */
  dibujar(cab) {
    if (!this.on) return; let k = 0; const ah = A.oido() - this.t0, V3 = Escuela.v ||= new T.Vector3(), M = Escuela.m ||= new T.Matrix4(); const pon = (e, f, op) => { if (k >= this.anillos.length) return; const a = this.anillos[k++], q = e.q, R = q.p.tipo === 'bombo' ? q.R * .9 : q.R; const s = R * (1 + f * 1.25); a.visible = true; a.material.color.set(COL[e.mano] || '#fff'); a.material.opacity = op; const h = q.p.tipo === 'bombo' ? .05 : q.prof(R * .9) + .012 + f * .05; a.matrix.multiplyMatrices(q.tilt.matrixWorld, M.makeScale(s, 1, s).setPosition(0, h, 0)); };
    if (this.modo === 'paso') { const f = (Math.sin(performance.now() / 170) * .5 + .5) * .16; for (const e of this.pend) if (!e.hecho) pon(e, f, .95); }
    else { while (this.iP < this.ev.length && this.ev[this.iP].t < ah - .16) { const e = this.ev[this.iP++]; if (this.modo === 'practicar' && !e.hecho && !e.auto) { e.hecho = 5; this.st.falla++; this.st.racha = 0; } } if (this.guia && this.modo !== 'solo') { const ad = Math.min(1.1, 2.2 * 60 / (this.L.bpm * this.tempo)); for (let i = this.iP; i < this.ev.length; i++) { const e = this.ev[i], f = (e.t - ah) / ad; if (f > 1) break; if (e.hecho || (e.pie && this.piesAuto)) continue; if (f < 0) { if (f > -.12) pon(e, 0, .9 + f * 7); continue; } pon(e, f, (1 - f) * (e.fan ? .45 : .95)); } } }
    for (; k < this.anillos.length; k++) this.anillos[k].visible = false;
  }
  /** partitura en rejilla */
  pintar(w = 1024, h = 400) {
    const g = this.g; g.clearRect(0, 0, w, h); if (!this.L) return; const paso = this.modo === 'paso', ah = this.on ? A.oido() - this.t0 : 0; let b; if (paso) b = this.pasoB; else { const i = Math.max(0, this.seg.findIndex(x => x > ah) - 1); b = ah < 0 ? ah / (this.seg[1] / this.bt) : i * this.bt + (ah - this.seg[i]) / (this.seg[i + 1] - this.seg[i]) * this.bt; }
    const nc = this.bt * this.d > 13 ? 1 : 2, i0 = Math.max(0, Math.floor(b / this.bt / nc) * nc), x0 = 132, y0 = 64, W = w - x0 - 18, n = this.carriles.length, H = Math.min(44, (h - y0 - 14) / Math.max(n, 1)), X = q => x0 + (q - i0 * this.bt) / (nc * this.bt) * W + 8;
    g.fillStyle = 'rgba(16,13,11,.88)'; g.beginPath(); g.roundRect(0, 0, w, y0 + H * n + 14, 18); g.fill(); g.font = '700 30px system-ui,sans-serif'; g.textBaseline = 'middle'; g.fillStyle = '#f3ead8'; g.textAlign = 'left'; g.fillText(this.L.t, 20, 32, 560); g.textAlign = 'right'; g.font = '600 25px system-ui,sans-serif'; g.fillStyle = '#e0a63a'; const s = this.st; g.fillText(this.modo === 'practicar' && s ? `${s.puntos} puntos   racha ${s.racha}` : `${Math.round(this.L.bpm * this.tempo)} bpm   compás ${Math.min(this.compases.length, i0 + 1 + (b - i0 * this.bt >= this.bt ? 1 : 0))}/${this.compases.length}`, w - 20, 32);
    this.carriles.forEach((c, r) => { const y = y0 + H * (r + .5); g.fillStyle = r % 2 ? 'rgba(255,240,215,.035)' : 'rgba(255,240,215,.08)'; g.fillRect(x0, y - H / 2, W, H); g.fillStyle = '#cfc3ac'; g.textAlign = 'right'; g.font = `600 ${Math.min(23, H * .62)}px system-ui,sans-serif`; g.fillText(NOMC[c], x0 - 12, y, x0 - 20); });
    for (let q = 0; q <= nc * this.bt; q++) { g.fillStyle = q % this.bt ? 'rgba(255,240,215,.16)' : 'rgba(224,166,58,.7)'; g.fillRect(X(i0 * this.bt + q) - 8, y0, q % this.bt ? 1.5 : 3, H * n); }
    for (const e of this.ev) { if (e.i < i0) continue; if (e.i >= i0 + nc) break; const x = X(e.b) + 4, y = y0 + H * (this.carriles.indexOf(e.c) + .5), R = Math.min(H * .4, W / (nc * this.bt * this.d) * .46) * (e.fan ? .55 : e.ac ? 1 : .82), col = e.hecho && this.modo !== 'ver' ? ['', '#7dff9a', '#ffe066', '#ff8f5a', '#9a8f80', '#6b2a26'][e.hecho] : COL[e.mano]; g.globalAlpha = e.fan ? .75 : 1; g.beginPath(); g.arc(x, y, R, 0, 7); if (e.ab) { g.strokeStyle = col; g.lineWidth = 3.5; g.stroke(); } else { g.fillStyle = col; g.fill(); } if (this.L.m && R > 9) { g.fillStyle = '#14100c'; g.textAlign = 'center'; g.font = `800 ${R * 1.2}px system-ui,sans-serif`; g.fillText(e.mano, x, y + 1); } g.globalAlpha = 1; }
    const xp = X(Math.max(b, i0 * this.bt)) + 4; if (xp < w) { g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(xp - 1.5, y0 - 5, 3, H * n + 10); } this.alto = y0 + H * n + 14; if (!this.on || ah > 0 || paso || this.vuelta) return; g.fillStyle = '#ffe9c0'; g.font = '900 120px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(Math.max(1, Math.ceil(this.bt + b + .001)) > this.bt ? '' : Math.floor(this.bt + b) + 1, x0 + W / 2, y0 + H * n / 2);
  }
  /** próximos golpes por mano, para animar las baquetas de la demostración */
  manos(t) { if (!this.on || this.modo !== 'ver') return null; const r = {}; for (const m of 'DI') { let a = null, b = null; for (let i = Math.max(0, this.iP - 24); i < this.ev.length; i++) { const e = this.ev[i]; if (e.mano !== m) continue; if (e.t + this.t0 <= t) a = e; else { b = e; break; } } r[m] = [a, b]; } return r; }
}
