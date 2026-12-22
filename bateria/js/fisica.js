// Física de la baqueta: detecta el golpe entre fotogramas, frena la punta en la superficie y simula el rebote
import * as T from 'three';
import { AGARRE } from './kit.js';
const V = () => new T.Vector3(), a = V(), b = V(), c = V(), REARME = .011, RT = .005, PTS = [0, .055, .11, .165];
export const REBOTE = { modo: 'boton', fuerza: 1, sens: 1 };   // modo: 'no' | 'boton' | 'libre'
const REST = { bombo: .5, caja: .66, tom: .6, timbal: .68, hat: .5, plato: .4, ride: .52, gong: .35, gran: .45 };

export class Fisica {
  constructor(kit) { this.kit = kit; this.punta = V(); this.ant = V(); this.hay = false; this.mano = V(); this.manoAnt = V(); this.dir = new T.Vector3(0, 0, -1); this.dirAnt = V(); this.vel = [V(), V(), V(), V()]; this.nv = 0; this.cap = null; this.reb = { on: false, h: 0, v: 0 }; this.min = 0; this.pico = 0; this.arm = false; this.gracia = 0; this.ult = new Map(); this.vis = { pos: V(), dir: V() }; this.alGolpe = null; }
  /** altura con signo sobre la superficie de la pieza q de un punto del mundo; out = coordenadas locales */
  altura(q, w, out) { out.copy(w).applyMatrix4(q.inv); return out.y - q.prof(Math.hypot(out.x, out.z)) - RT; }
  vn(q, n = 3) { let m = 0; for (let i = 0; i < n; i++) m = Math.min(m, this.vel[(this.nv - 1 - i + 8) % 4].dot(q.normal)); return m; }
  fuerza(v) { return Math.min(1, Math.max(.05, (Math.max(0, v - .25) / (6.2 / REBOTE.sens)) ** .62)); }
  soltar() { this.hay = false; this.cap = null; this.reb.on = false; }
  /** un paso por fotograma. mano/dir en el mundo; suelta = la mano deja botar la baqueta */
  paso(dt, mano, dir, suelta, ahora) {
    this.mano.copy(mano); this.dir.copy(dir); this.punta.copy(mano).addScaledVector(dir, AGARRE);
    if (!this.hay || dt <= 0 || this.punta.distanceToSquared(this.ant) > .36) { this.ant.copy(this.punta); this.manoAnt.copy(mano); this.dirAnt.copy(dir); this.vel.forEach(v => v.set(0, 0, 0)); this.hay = true; this.cap = null; this.colocar(0); return; }
    this.vel[this.nv++ % 4].subVectors(this.punta, this.ant).divideScalar(dt); if (this.nv > 1e6) this.nv = this.nv % 4 + 4;
    let nuevo = false;
    if (this.cap) {
      const q = this.cap, R = q.R + .03; let d = 9, dentro = false; for (const p of PTS) { a.copy(this.punta).addScaledVector(dir, -p); const h = this.altura(q, a, b); if (Math.hypot(b.x, b.z) < R) { dentro = true; if (h < d) d = h; } }
      this.d = d; if (this.gracia > 0) { this.gracia--; this.min = Math.min(this.min, d); if (!dentro) this.cap = null; }
      else if (!dentro) this.cap = null;
      else {
        if (!this.arm) { if (d < this.min) this.min = d; else if (d > this.min + REARME) { this.arm = true; this.pico = d; } }
        if (this.arm) { if (d > this.pico) this.pico = d; const v = this.vn(q, 1);
          if (d > .012) this.cap = null;                                      // la baqueta ha salido por encima
          else if (d < this.pico - Math.max(.009, .38 * (this.pico - this.min)) && v < -.4) { this.altura(q, this.punta, c); nuevo = this.golpear(q, -this.vn(q), ahora, c); this.min = d; } }  // doble golpe sin llegar a levantar
      }
    }
    if (!this.cap && !nuevo) {
      let mej = null, ms = 9, mh = 0, mk = 0; const loc = Fisica.l ||= V();
      for (const q of this.kit.piezas) {
        for (let k = 0; k < PTS.length; k++) {
          const p = PTS[k]; a.copy(this.ant).addScaledVector(this.dirAnt, -p); const h0 = this.altura(q, a, b); a.copy(this.punta).addScaledVector(dir, -p); const h1 = this.altura(q, a, c); let s = 9;
          if (h0 > 0 && h1 <= 0) s = h0 / (h0 - h1); else if (h1 > 0 && h0 > h1) { const v = (h0 - h1) / dt; if (v > 1.1 && h1 / v < dt * .55) s = 1 + h1 / v / dt; }   // predicción: suena justo al llegar
          if (s > 2 || s >= ms) continue; const x = b.x + (c.x - b.x) * s, z = b.z + (c.z - b.z) * s, r = Math.hypot(x, z); if (r > q.R + .014) continue;
          if (k && !q.esPlato) { c.copy(this.punta).applyMatrix4(q.inv); if (r < q.R - .03 && Math.hypot(c.x, c.z) < q.R) continue; }
          mej = q; ms = s; mh = h1; mk = k; loc.set(x, 0, z);
        }
      }
      if (mej) { const v = -this.vn(mej); if (v > .22) { this.golpear(mej, v, ahora + (ms > 1 ? (ms - 1) * dt : 0), loc); this.min = mh; this.gracia = ms > 1 ? 3 : 1; } else { this.cap = mej; this.arm = false; this.min = mh; this.gracia = 1; } this.d = mh; }
    }
    this.rebotar(dt, suelta, ahora); this.colocar(dt); this.ant.copy(this.punta); this.manoAnt.copy(mano); this.dirAnt.copy(dir);
  }
  golpear(q, v, t, loc, eco) {
    const u = this.ult.get(q) || 0, T0 = performance.now(); if (!eco && T0 - u < 26) return false; this.ult.set(q, T0); this.cap = q; this.arm = false; this.loc = this.loc || V(); this.loc.copy(loc); const f = this.fuerza(v);
    this.kit.tocar(q, { v: f, t, loc: this.loc.clone() }); this.alGolpe?.(f, q); if (!eco) { this.reb.on = true; this.reb.h = 0; this.reb.v = Math.min(3.4, v * (REST[q.p.tipo] || .5)) * REBOTE.fuerza; this.reb.n = 0; this.reb.q = q; } return true;
  }
  /** vuelo balístico de la punta tras el golpe; si la mano está suelta, cada caída es otro golpe */
  rebotar(dt, suelta, ahora) {
    const r = this.reb; if (!r.on) return; const libre = REBOTE.modo === 'libre' ? this.d > -.022 || suelta : REBOTE.modo === 'boton' && suelta, pres = Math.max(0, -(this.d || 0)), g = libre ? 24 + Math.min(18, pres * 450) : 42; let t = 0;
    for (let i = 0; i < 6 && r.on; i++) { const rest = dt - t, tc = 2 * r.v / g, hf = r.h + r.v * rest - .5 * g * rest * rest; if (hf > 0) { r.h = hf; r.v -= g * rest; break; }
      const vi = Math.sqrt(Math.max(0, r.v * r.v + 2 * g * r.h)), tt = (r.v + vi) / g; t += Math.min(rest, Math.max(.0005, tt)); r.h = 0; if (libre && this.cap === r.q && vi > .2 && r.n < 60) { r.n++; this.golpear(r.q, vi * 1.25, ahora + t, this.loc, true); r.v = vi * (REST[r.q.p.tipo] || .5) ** .35; if (suelta && pres > .008) r.v = Math.max(r.v, .8); } else r.on = false; if (t >= dt) break; }
  }
  /** pose visible: la punta nunca atraviesa el parche */
  colocar() {
    const o = this.vis; o.pos.copy(this.mano); o.dir.copy(this.dir); const q = this.cap || (this.reb.on ? this.reb.q : null); if (!q) return; this.altura(q, this.punta, a); const r = Math.hypot(a.x, a.z); if (r > q.R + .05) return;
    const h = a.y - q.prof(r) - RT, alt = Math.max(h, this.reb.on ? Math.max(0, this.reb.h) : 0); if (alt <= h) return; a.y += alt - h; a.applyMatrix4(q.tilt.matrixWorld); o.dir.subVectors(a, this.mano).normalize(); o.pos.copy(a).addScaledVector(o.dir, -AGARRE);
  }
}
/** filtro One-Euro: quita el temblor en reposo sin añadir retraso al golpear */
export class Suave { constructor(min = 6, beta = 6) { this.min = min; this.beta = beta; this.x = null; this.dx = V(); } filtrar(p, dt) { if (!this.x) { this.x = p.clone(); return this.x; } const al = f => { const k = 6.2832 * f * dt; return k / (k + 1); }; a.subVectors(p, this.x).divideScalar(Math.max(dt, .001)); this.dx.lerp(a, al(3)); return this.x.lerp(p, al(this.min + this.beta * this.dx.length() * 10)); } }

// ---------- baquetas de pantalla (ratón, táctil, teclado y demostración) ----------
export class Palos {
  constructor(kit, mD, mI) { this.kit = kit; this.m = { D: mD, I: mI }; this.s = {}; for (const k of 'DI') this.s[k] = { p: new T.Vector3(k === 'D' ? .12 : -.2, .78, -.34), de: V(), h: .12, vh: 0, t: 9 }; this.turno = 'D'; }
  punto(q, loc, out = V()) { const r = q.p.tipo === 'bombo' ? 0 : 1, x = loc ? loc.x : q.esPlato ? 0 : 0, z = loc ? loc.z : q.esPlato ? q.R * .62 : q.R * .25; out.set(x, 0, z); out.y = q.prof(Math.hypot(x, z)) + RT; return out.applyMatrix4(q.tilt.matrixWorld); }
  golpe(q, loc, v, mano) { if (['bombo'].includes(q.p.tipo) && !loc) return; let m = mano; if (!m) { if (this.uq === q && performance.now() - this.ut < 400) m = this.turno = this.turno === 'D' ? 'I' : 'D'; else m = this.turno = q.p.tipo === 'hat' || q.p.x > .08 ? 'D' : 'I'; } this.uq = q; this.ut = performance.now(); const s = this.s[m]; this.punto(q, loc, s.p); s.t = 0; s.amp = .05 + v * .13; s.n = q.normal.clone(); }
  pose(k, tip, lift) { const m = this.m[k], sx = k === 'D' ? 1 : -1; a.set(tip.x * .52 + sx * .15, Math.max(tip.y + .055, .74), Math.min(tip.z + .27, .02)); b.copy(tip); b.y += lift; c.subVectors(b, a).normalize(); m.position.copy(b).addScaledVector(c, -AGARRE); m.quaternion.setFromUnitVectors(Palos.f, c); m.visible = true; }
  animar(dt, t, demo) {
    for (const k of 'DI') { const s = this.s[k]; if (demo) { const [p, n] = demo.r[k]; const e = n || p; if (!e) { this.pose(k, s.p, .12); continue; } const P0 = p ? this.punto(p.q, null, Palos.x) : s.p, P1 = n ? this.punto(n.q, null, Palos.y) : P0, t0 = p ? p.t + demo.t0 : t - .3, t1 = n ? n.t + demo.t0 : t + 9, D = Math.max(.02, t1 - t0), u = Math.min(1, Math.max(0, (t - t0) / Math.min(D, 1.1))), w = Math.max(0, 1 - (t1 - t) / Math.min(D, .55)), al = Math.min(.24, .03 + D * .42) * (.45 + .55 * (n || p).v); const mv = n ? T.MathUtils.smoothstep(D > .55 ? w : u, 0, .8) : 0; s.p.lerpVectors(P0, P1, mv); const sube = 1 - Math.exp(-(t - t0) * 16), baja = n ? 1 - w ** 5 : .6; this.pose(k, s.p, al * sube * baja); }
      else { s.t += dt; if (s.t > 1.6) s.p.lerp(Palos.x.set(k === 'D' ? .02 : -.2, .72, -.34), Math.min(1, dt * 4)); const lift = .11 + ((s.amp || .1) - .11) * Math.exp(-s.t * 5); this.pose(k, s.p, lift * (1 - Math.exp(-s.t * 26))); } }
  }
}
Palos.f = new T.Vector3(0, 0, -1); Palos.x = V(); Palos.y = V();
