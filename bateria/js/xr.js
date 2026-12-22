// Gafas: mandos con vibración, manos sin mandos, edición agarrando las piezas y menú flotante
import * as T from 'three';
import * as A from './audio.js';
import { rotulo } from './tex.js';
import { Fisica, Suave } from './fisica.js';
import { crearBaqueta, crearPuno, AGARRE } from './kit.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), F = V(0, 0, -1), q0 = new T.Quaternion(), q1 = new T.Quaternion(), v0 = V(), v1 = V(), v2 = V(), e0 = new T.Euler();
const J = ['wrist', 'thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip', ...['index', 'middle', 'ring', 'pinky'].flatMap(f => ['metacarpal', 'phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'].map(p => `${f}-finger-${p}`))];
const HUESOS = [[0, 1], [1, 2], [2, 3], [3, 4], ...[5, 10, 15, 20].flatMap(b => [[0, b], [b, b + 1], [b + 1, b + 2], [b + 2, b + 3], [b + 3, b + 4]]), [6, 11], [11, 16], [16, 21]];

export class XR {
  constructor(app) {
    Object.assign(this, { app, r: app.renderer, kit: app.kit, on: false, ar: false }); this.jug = new T.Group(); app.escena.add(this.jug); this.lados = []; this.ang = -18; this.tipo = 'madera';
    for (let i = 0; i < 2; i++) {
      const L = { i, g: this.r.xr.getControllerGrip(i), c: this.r.xr.getController(i), h: this.r.xr.getHand(i), f: new Fisica(this.kit), src: null, sp: new Suave(9, 9), sd: new Suave(7, 14), b: {}, pos: V(), dir: V(), ok: false }; this.jug.add(L.g, L.c, L.h);
      L.palo = new T.Group(); L.palo.visible = false; app.escena.add(L.palo); L.rayo = new T.Mesh(new T.CylinderGeometry(.0016, .0016, 1, 6).rotateX(Math.PI / 2).translate(0, 0, -.5), new T.MeshBasicMaterial({ color: 0xffc766, transparent: true, opacity: .8 })); L.rayo.visible = false; app.escena.add(L.rayo);
      L.f.alGolpe = f => this.vibrar(L, Math.min(1, .25 + f * .8), 14 + f * 22);
      L.c.addEventListener('connected', e => { L.src = e.data; L.der = e.data.handedness !== 'left'; L.sp.x = L.sd.x = null; L.f.soltar(); this.vestir(L); }); L.c.addEventListener('disconnected', () => { L.src = null; L.palo.visible = false; L.rayo.visible = false; L.f.soltar(); });
      L.c.addEventListener('selectstart', () => { if (L.src?.hand) this.pulsar(L, true); }); L.c.addEventListener('selectend', () => { if (L.src?.hand) this.soltarPieza(L); }); this.lados.push(L);
    }
    const pad = this.pad = new T.Group(), tp = rotulo('MENÚ', { w: 256, h: 256, col: '#e0a63a', fuente: '800 62px system-ui,sans-serif', brillo: 8, fondo: '#17130f' }); pad.add(new T.Mesh(new T.CylinderGeometry(.052, .056, .02, 32), new T.MeshStandardMaterial({ color: 0x17130f, roughness: .6 })), new T.Mesh(new T.CircleGeometry(.047, 32).rotateX(-Math.PI / 2).translate(0, .0105, 0), new T.MeshBasicMaterial({ map: tp }))); pad.visible = false; pad.rotation.set(.35, .5, 0); app.escena.add(pad);
    const m = new T.MeshStandardMaterial({ color: 0x3a3230, roughness: .7 }); this.falanges = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 8, 1), m, HUESOS.length * 2); this.nudos = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), m, J.length * 2); for (const q of [this.falanges, this.nudos]) { q.frustumCulled = false; q.visible = false; app.escena.add(q); }
    this.r.xr.addEventListener('sessionstart', () => { }); this.r.xr.addEventListener('sessionend', () => this.fin());
  }
  vestir(L) { L.palo.clear(); L.palo.add(crearBaqueta(this.tipo)); if (L.src && !L.src.hand && !this.ar) { const p = crearPuno(L.der); L.palo.add(p); } }
  baquetas(t) { this.tipo = t; for (const L of this.lados) this.vestir(L); }
  async entrar(modo) {
    await A.despertar(); this.ar = modo === 'immersive-ar'; const o = { requiredFeatures: ['local-floor'], optionalFeatures: ['hand-tracking', 'bounded-floor', 'high-refresh-rate'] }; let s; try { s = await navigator.xr.requestSession(modo, o); } catch (e) { this.app.aviso('No se ha podido abrir el modo de gafas: ' + (e.message || e.name)); return; }
    this.r.xr.setReferenceSpaceType('local-floor'); await this.r.xr.setSession(s); this.r.xr.setFoveation(1); this.s = s; this.on = true; this.colocado = 0; const f = [...(s.supportedFrameRates || [])].filter(x => x <= 90).pop(); if (f) s.updateTargetFrameRate?.(f).catch(() => { }); this.pad.visible = true; this.pad.position.set(this.kit.zurdo ? .74 : -.74, .8, -.06); this.app.alEntrarXR(this.ar); for (const L of this.lados) if (L.src) this.vestir(L);
  }
  salir() { this.s?.end(); }
  fin() { this.on = false; this.pad.visible = false; for (const L of this.lados) { L.palo.visible = L.rayo.visible = false; L.f.soltar(); } this.falanges.visible = this.nudos.visible = false; this.jug.position.set(0, 0, 0); this.jug.rotation.set(0, 0, 0); this.app.alSalirXR(); }
  /** pone la batería delante del jugador, mire donde mire y mida lo que mida */
  centrar() { const c = this.r.xr.getCamera(); this.jug.updateMatrixWorld(true); c.getWorldPosition(v0); this.jug.worldToLocal(v0); v1.set(0, 0, -1).applyQuaternion(c.getWorldQuaternion(q0)); const yw = Math.atan2(-v1.x, -v1.z) - this.jug.rotation.y; this.jug.rotation.y = -yw; v0.applyAxisAngle(v2.set(0, 1, 0), -yw); const h = v0.y; this.jug.position.set(-v0.x, this.ar ? 0 : Math.max(-.7, Math.min(.5, 1.22 - h)), .08 - v0.z); this.jug.updateMatrixWorld(true); for (const L of this.lados) L.f.soltar(); }
  vibrar(L, k, ms) { const g = L.src?.gamepad; try { (g?.hapticActuators?.[0])?.pulse?.(k, ms) ?? g?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: k, weakMagnitude: k }); } catch { } }
  poseMano(L, dt) {     // baqueta sujeta entre el pulgar y el índice, apoyada en la palma
    const j = L.h.joints, g = n => j[n]?.visible !== false && j[n] ? j[n].getWorldPosition(V()) : null, w = g('wrist'), t = g('thumb-tip'), i = g('index-finger-phalanx-intermediate'), k = g('index-finger-phalanx-proximal'), me = g('pinky-finger-metacarpal'); if (!w || !t || !i || !me) return false;
    const ful = i.clone().lerp(t, .45), tal = w.clone().lerp(me, .55); v0.subVectors(ful, tal).normalize(); v1.subVectors(k, w).normalize(); v0.lerp(v1, .35).normalize(); L.pos.copy(L.sp.filtrar(ful, dt)); L.dir.copy(L.sd.filtrar(v0, dt)).normalize(); if (this.ang !== -18) L.dir.applyAxisAngle(v1.set(-L.dir.z, 0, L.dir.x).normalize(), (this.ang + 18) * Math.PI / 180); return true;
  }
  poseMando(L) { if (L.g.visible === false && !L.g.matrixWorld) return false; L.g.updateWorldMatrix(true, false); L.c.updateWorldMatrix(true, false); L.g.getWorldPosition(L.pos); L.g.getWorldQuaternion(q0); L.c.getWorldQuaternion(q1); q0.slerp(q1, .55); q1.setFromAxisAngle(v0.set(1, 0, 0), this.ang * Math.PI / 180); L.dir.copy(F).applyQuaternion(q0.multiply(q1)); return true; }
  paso(dt, t) {
    if (!this.on) return; const ahora = A.ctx.currentTime, cam = this.r.xr.getCamera(); if (this.colocado < 12) { if (++this.colocado === 12) this.centrar(); }
    let nm = 0; const ed = this.app.editando;
    for (const L of this.lados) {
      if (!L.src) { L.ok = false; continue; } const mano = !!L.src.hand; L.ok = mano ? L.h.visible !== false && this.poseMano(L, dt) : this.poseMando(L); if (!L.ok) { L.palo.visible = false; L.f.soltar(); continue; }
      const gp = L.src.gamepad; if (!mano && gp) this.botones(L, gp, dt, ahora); else L.suelta = false;
      const pn = this.app.panel, sobre = pn.visible && this.apuntar(L, pn); L.palo.visible = !L.cogida && !(ed && L.cerca);
      if (!ed && !sobre) { L.f.paso(dt, L.pos, L.dir, L.suelta, ahora); L.palo.position.copy(L.f.vis.pos); L.palo.quaternion.setFromUnitVectors(F, L.f.vis.dir); this.torsion(L); } else { L.f.soltar(); L.palo.position.copy(L.pos); L.palo.quaternion.setFromUnitVectors(F, L.dir); if (ed) this.editar(L); }
      const dp = v0.copy(L.pos).addScaledVector(L.dir, AGARRE).sub(this.pad.position).length(); if (dp < .055 && (L.dpad ?? 1) >= .055) { this.app.menuXR(); this.vibrar(L, .6, 30); } L.dpad = dp;
      if (mano && !this.ar) { this.dibujarMano(L, nm++); }
    }
    this.falanges.visible = this.nudos.visible = nm > 0; if (nm) { this.falanges.count = nm * HUESOS.length; this.nudos.count = nm * J.length; this.falanges.instanceMatrix.needsUpdate = this.nudos.instanceMatrix.needsUpdate = true; }
    // sonido según hacia dónde miras
    cam.getWorldPosition(v0); cam.getWorldQuaternion(q0); e0.setFromQuaternion(q0, 'YXZ'); this.oidoEn ||= V(9, 9, 9); if (Math.abs(e0.y - (this.yaw ?? 9)) > .04 || v0.distanceToSquared(this.oidoEn) > .003) { this.yaw = e0.y; this.oidoEn.copy(v0); for (const q of this.kit.piezas) q.panear(v0.x, v0.z, e0.y); A.distancia(Math.hypot(v0.x, v0.z + .3)); }
    const [a, b] = this.lados; if (a.ok && b.ok && !ed) { const d = a.f.punta.distanceTo(b.f.punta); if (d < .022 && (this.dAnt ?? 1) >= .022 && ((this.dAnt - d) / dt) > .5) { const c = this.kit.tipo('caja'); if (c) { A.golpe(c.pista, c.ins, 'x', .5, { tono: 5, vol: .7 }); this.vibrar(a, .4, 15); this.vibrar(b, .4, 15); } } this.dAnt = d; }
  }
  /** gira la baqueta sobre su eje como la mano para que el puño quede natural */
  torsion(L) { const p = L.palo.children[1]; if (!p) return; v0.set(0, 1, 0).applyQuaternion(L.g.getWorldQuaternion(q1)); q1.copy(L.palo.quaternion).invert(); v0.applyQuaternion(q1); p.rotation.z = Math.atan2(-v0.x, v0.y); }
  botones(L, gp, dt, ahora) {
    const b = gp.buttons, B = L.b, val = i => b[i]?.value ?? 0, pul = i => !!b[i]?.pressed, ini = i => { const p = pul(i), r = p && !B[i]; B[i] = p; return r; }; const dom = L.der !== !!this.kit.zurdo;   // mano dominante
    const tr = val(0), vtr = (tr - (B.tr || 0)) / Math.max(dt, .005); B.tr = tr; L.suelta = val(1) > .35; const sobre = this.app.panel.visible && L.enPanel;
    if (dom) { if (tr > .3 && !B.k) { B.k = true; if (sobre) this.pulsar(L); else if (!this.app.editando) this.bombo('K', Math.min(1, .45 + Math.max(0, vtr) * .035)); } else if (tr < .18) B.k = false; }
    else { if (sobre) { if (tr > .5 && !B.k) { B.k = true; this.pulsar(L); } } else if (!this.app.editando) { const a = tr < .06 ? 0 : tr; if (Math.abs(a - (B.hat || 0)) > .01) { this.kit.pisarHat(a, a < .08 && (B.hat || 0) > .3 ? Math.min(1, .35 + Math.max(0, -vtr) * .04) : 0); B.hat = a; } } if (tr < .2) B.k = false; }
    if (ini(4)) { if (this.app.editando) this.app.editar(false); else this.bombo(dom ? 'K' : 'k', .85); } if (ini(5)) this.app.menuXR(); if (ini(3)) this.centrar(); const ax = gp.axes, x = ax[2] ?? ax[0] ?? 0, y = ax[3] ?? ax[1] ?? 0;
    if (this.app.panel.visible && Math.abs(y) > .3) { this.app.panel.desplazar(y * dt * 900); return; } if (Math.abs(x) + Math.abs(y) > .25) { const k = dt * .45; if (L.cogida) { const p = L.cogida.q.p; p.t = Math.max(-40, Math.min(95, p.t + y * dt * 40)); p.giro = (p.giro || 0) + x * dt * 50; } else if (L.der) this.jug.position.y = Math.max(-1, Math.min(1, this.jug.position.y + y * k)); else { v0.set(x * k, 0, y * k).applyAxisAngle(v1.set(0, 1, 0), this.yaw || 0); this.jug.position.add(v0); } }
    if (L.suelta && !B.ch) { B.ch = true; for (const q of this.kit.piezas) if (q.esPlato && q.pista.voces.length) { const h = L.f.altura(q, L.pos, v0); if (Math.abs(h) < .07 && Math.hypot(v0.x, v0.z) < q.R + .06) { this.kit.apagarPlato(q); this.vibrar(L, .3, 20); } } } else if (!L.suelta) B.ch = false;
    if (this.app.editando) { if (L.suelta && !L.cogida && !B.gr) this.coger(L); if (!L.suelta && L.cogida) this.soltarPieza(L); B.gr = L.suelta; }
  }
  bombo(c, v) { const q = this.kit.por(c) || this.kit.por('K') || this.kit.tipo('bombo') || this.kit.tipo('gran'); if (q) this.kit.tocar(q, { v, pie: true }); }
  apuntar(L, p) { L.c.updateWorldMatrix(true, false); L.c.getWorldPosition(v0); v1.copy(F).applyQuaternion(L.c.getWorldQuaternion(q0)); const h = p.rayo(v0, v1); L.enPanel = !!h; if (h) { L.rayo.visible = true; L.rayo.position.copy(v0); L.rayo.quaternion.copy(q0); L.rayo.scale.z = h; p.cursor(L.i); } else { L.rayo.visible = false; } const s = L.pos.clone().addScaledVector(L.dir, AGARRE), d = p.toque(s); if (d != null) { if (d < 0 && (L.dp ?? 1) >= 0) { p.pulsar(); this.vibrar(L, .5, 20); } L.dp = d; if (Math.abs(d) < .12) { L.enPanel = true; return true; } } else L.dp = 1; return !!h; }
  pulsar(L, mano) { const p = this.app.panel; if (p.visible && L.enPanel) { p.pulsar(); this.vibrar(L, .4, 15); } else if (mano && this.app.editando) this.coger(L); }
  buscar(L) { let m = null, md = .5; for (const q of this.kit.piezas) { q.tilt.getWorldPosition(v0); const d = Math.max(0, v0.distanceTo(L.pos) - q.R); if (d < md) { md = d; m = q; } } return md < .16 ? m : null; }
  coger(L) { const q = this.buscar(L); if (!q || this.lados.some(o => o.cogida?.q === q)) return; q.tilt.getWorldPosition(v0); L.cogida = { q, off: v0.clone().sub(L.pos), pit: Math.asin(L.dir.y), t: q.p.t, n: 0 }; this.app.elegir(q); this.vibrar(L, .5, 25); }
  soltarPieza(L) { if (!L.cogida) return; const q = L.cogida.q; L.cogida = null; q.construir(); this.app.guardar(); this.app.elegir(q); }
  editar(L) { const c = L.cogida; if (!c) { L.cerca = !!this.buscar(L); return; } const p = c.q.p; p.x = L.pos.x + c.off.x; p.z = L.pos.z + c.off.z; p.y = Math.max(.15, L.pos.y + c.off.y); if (++c.n % 3 === 0) c.q.construir(); else c.q.colocar(); }
  dibujarMano(L, n) { const o = XR.o ||= new T.Object3D(), P = J.map(k => L.h.joints[k]?.getWorldPosition(V())); if (P.some(p => !p)) return; J.forEach((k, i) => { o.position.copy(P[i]); o.quaternion.identity(); o.scale.setScalar(i === 0 ? .024 : (L.h.joints[k].jointRadius || .008) * (i > 4 && (i - 5) % 5 === 0 ? 1.3 : 1.05)); o.updateMatrix(); this.nudos.setMatrixAt(n * J.length + i, o.matrix); }); HUESOS.forEach(([a, b], i) => { v0.subVectors(P[b], P[a]); const l = v0.length() || .001; o.position.copy(P[a]).addScaledVector(v0, .5); o.quaternion.setFromUnitVectors(v1.set(0, 1, 0), v0.divideScalar(l)); const r = i < 4 ? .0095 : (i - 4) % 5 === 0 || i > 23 ? .0125 : .0082; o.scale.set(r, l, r); o.updateMatrix(); this.falanges.setMatrixAt(n * HUESOS.length + i, o.matrix); }); }
}
