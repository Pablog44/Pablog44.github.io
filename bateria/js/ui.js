// Interfaz: el mismo menú se dibuja en HTML (ordenador y móvil) y en un panel 3D (gafas)
import * as T from 'three';
import { lienzo } from './tex.js';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

// ---------- HTML ----------
export class UI {
  constructor(app, menus) { this.app = app; this.menus = menus; this.nav = document.querySelector('#nav'); this.hoja = document.querySelector('#hoja'); this.cuerpo = document.querySelector('#cuerpo'); this.tit = document.querySelector('#titulo'); this.act = null; for (const m of menus) { const b = el('button', '', m.t); b.onclick = () => this.abrir(this.act === m.id ? null : m.id); b.dataset.id = m.id; this.nav.append(b); } document.querySelector('#cerrar').onclick = () => this.abrir(null); }
  abrir(id) { this.act = id; document.body.classList.toggle('abierta', !!id); for (const b of this.nav.children) b.setAttribute('aria-pressed', b.dataset.id === id); if (id !== 'piezas') this.app.editar(false); else this.app.editar(true); if (id) { this.pintar(); this.cuerpo.scrollTop = 0; } this.app.ajustarVista(); }
  refrescar() { if (this.act) this.pintar(); }
  pintar() {
    const m = this.menus.find(q => q.id === this.act); if (!m) return; const y = this.cuerpo.scrollTop, FO = 'button,input', foco = [...this.cuerpo.querySelectorAll(FO)].indexOf(document.activeElement); this.tit.textContent = m.t; this.cuerpo.replaceChildren(); let grupo = this.cuerpo;
    for (const i of m.items()) {
      if (!i) continue; let e;
      if (i.k === 'h') { e = el('h3', '', i.t); }
      else if (i.k === 'tx') { e = el('p', 'nota', i.t); }
      else if (i.k === 'bt') { e = el('button', 'bt' + (i.pri ? ' pri' : '') + (i.mal ? ' mal' : ''), i.t); e.onclick = () => { i.fn(); this.refrescar(); }; }
      else if (i.k === 'li') { e = el('button', 'li' + (i.on ? ' on' : '')); const a = el('span', '', i.t); a.append(el('small', '', i.sub || '')); e.append(a); if (i.tag) e.append(el('b', '', i.tag)); e.onclick = () => { i.fn(); this.refrescar(); }; }
      else if (i.k === 'tg') { e = el('label', 'tg'); const c = el('input'); c.type = 'checkbox'; c.role = 'switch'; c.checked = !!i.get(); c.onchange = () => { i.set(c.checked); this.refrescar(); }; e.append(el('span', '', i.t), c); if (i.sub) e.firstChild.append(el('small', '', i.sub)); }
      else if (i.k === 'sl') { e = el('label', 'sl'); const c = el('input'), v = el('output'), f = i.f || (x => x); c.type = 'range'; c.min = i.min; c.max = i.max; c.step = i.paso; c.value = i.get(); v.textContent = f(+c.value); const pinta = () => c.style.setProperty('--p', (c.value - i.min) / (i.max - i.min) * 100 + '%'); pinta(); c.oninput = () => { i.set(+c.value); v.textContent = f(+c.value); pinta(); }; const s = el('span', '', i.t); s.append(v); e.append(s, c); }
      else if (i.k === 'op') { e = el('fieldset', 'op'); e.append(el('legend', '', i.t)); for (const [v, t] of i.ops) { const b = el('button', '', t); b.setAttribute('aria-pressed', i.get() === v); b.onclick = () => { i.set(v); this.refrescar(); }; e.append(b); } }
      else if (i.k === 'col') { e = el('fieldset', 'op cols'); e.append(el('legend', '', i.t)); for (const c of i.ops) { const b = el('button', 'mu'); b.style.background = c; b.setAttribute('aria-label', 'Color ' + c); b.setAttribute('aria-pressed', i.get() === c); b.onclick = () => { i.set(c); this.refrescar(); }; e.append(b); } const c = el('input'); c.type = 'color'; c.value = i.get(); c.setAttribute('aria-label', 'Otro color'); c.onchange = () => { i.set(c.value); this.refrescar(); }; e.append(c); }
      else if (i.k === 'in') { e = el('label', 'sl'); const c = el('input'); c.type = 'text'; c.maxLength = 14; c.value = i.get(); c.onchange = () => i.set(c.value); c.onkeydown = ev => ev.stopPropagation(); e.append(el('span', '', i.t), c); }
      else if (i.k === 'fi') { e = el('label', 'bt'); e.append(i.t); const c = el('input'); c.type = 'file'; c.accept = i.acc; c.hidden = true; c.onchange = () => { if (c.files[0]) i.fn(c.files[0]); }; e.append(c); }
      grupo.append(e);
    }
    if (foco >= 0) this.cuerpo.querySelectorAll(FO)[foco]?.focus({ preventScroll: true }); this.cuerpo.scrollTop = y;
  }
}

// ---------- panel para las gafas ----------
const W = 1024, H = 1240, TAB = 104;
export class Panel extends T.Group {
  constructor(app, menus) { super(); this.app = app; this.menus = menus; this.act = menus[0].id; [this.cv, this.g] = lienzo(W, H); this.tx = new T.CanvasTexture(this.cv); this.tx.colorSpace = T.SRGBColorSpace; this.tx.generateMipmaps = true; this.tx.anisotropy = 4; this.w = .66; this.h = this.w * H / W; this.m = new T.Mesh(new T.PlaneGeometry(this.w, this.h), new T.MeshBasicMaterial({ map: this.tx, transparent: true, toneMapped: false, side: T.DoubleSide })); this.punto = new T.Mesh(new T.CircleGeometry(.007, 20), new T.MeshBasicMaterial({ color: 0xffd27a, depthTest: false, transparent: true })); this.punto.position.z = .002; this.punto.renderOrder = 9; this.add(this.m, this.punto); this.visible = false; this.y0 = 0; this.zonas = []; this.cur = null; this.inv = new T.Matrix4(); }
  abrir(pos, mira) { this.position.copy(pos); this.lookAt(mira); this.visible = true; this.updateMatrixWorld(true); this.inv.copy(this.matrixWorld).invert(); this.pintar(); }
  cerrar() { this.visible = false; }
  rayo(o, d) { const a = o.clone().applyMatrix4(this.inv), b = d.clone().transformDirection(this.inv); this.hov = null; if (b.z >= 0 || a.z < 0) { return 0; } const t = -a.z / b.z, x = a.x + b.x * t, y = a.y + b.y * t; if (Math.abs(x) > this.w / 2 || Math.abs(y) > this.h / 2) { return 0; } this.tmp = [x, y]; return t; }
  toque(p) { const a = p.clone().applyMatrix4(this.inv); if (Math.abs(a.x) > this.w / 2 || Math.abs(a.y) > this.h / 2 || Math.abs(a.z) > .15) return null; if (a.z < .1) { this.tmp = [a.x, a.y]; this.cursor(); } return a.z; }
  cursor() { const [x, y] = this.tmp; this.punto.position.x = x; this.punto.position.y = y; this.cur = [(x / this.w + .5) * W, (.5 - y / this.h) * H]; }
  pulsar() { if (!this.cur) return; const [x, y] = this.cur, z = this.zonas.find(q => x >= q[0] && x <= q[0] + q[2] && y >= q[1] && y <= q[1] + q[3]); if (z) { z[4]((x - z[0]) / z[2]); if (this.visible) this.pintar(); } }
  desplazar(d) { const y = Math.max(0, Math.min(Math.max(0, this.total - H + 40), this.y0 + d)); if (Math.abs(y - this.y0) > 1) { this.y0 = y; this.pintar(); } }
  pintar() {
    const g = this.g, zs = this.zonas = []; g.clearRect(0, 0, W, H); g.fillStyle = '#17130f'; g.beginPath(); g.roundRect(0, 0, W, H, 36); g.fill(); g.textBaseline = 'middle'; const f = (n, p = 500) => g.font = `${p} ${n}px system-ui,sans-serif`; const m = this.menus.find(q => q.id === this.act); let y = TAB + 26 - this.y0; const X = 44, A = W - 88, caja = (x, y, w, h, c, r = 16) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }, zona = (x, yy, w, h, fn) => { if (yy + h > TAB && yy < H) zs.push([x, Math.max(yy, TAB), w, h - Math.max(0, TAB - yy), fn]); };
    const parte = (t, w) => { const o = []; let l = ''; for (const p of t.split(' ')) { if (g.measureText(l + p).width > w) { o.push(l); l = ''; } l += p + ' '; } o.push(l); return o; };
    for (const i of m.items()) {
      if (!i || i.k === 'in' || i.k === 'fi') continue; g.textAlign = 'left';
      if (i.k === 'h') { y += 14; f(32, 700); g.fillStyle = '#e0a63a'; g.fillText(i.t, X, y + 24); y += 58; }
      else if (i.k === 'tx') { f(27); g.fillStyle = '#b9ad98'; for (const l of parte(i.t, A)) { g.fillText(l, X, y + 18); y += 36; } y += 12; }
      else if (i.k === 'bt') { caja(X, y, A, 72, i.pri ? '#e0a63a' : '#332a21'); f(31, 700); g.fillStyle = i.pri ? '#17130f' : '#f3ead8'; g.textAlign = 'center'; g.fillText(i.t, W / 2, y + 37); zona(X, y, A, 72, i.fn); y += 86; }
      else if (i.k === 'li') { caja(X, y, A, 82, i.on ? '#5a4218' : '#241d17'); f(31, 600); g.fillStyle = '#f3ead8'; g.fillText(i.t, X + 24, y + (i.sub ? 28 : 42), A - 150); if (i.sub) { f(24); g.fillStyle = '#a99d88'; g.fillText(i.sub, X + 24, y + 60, A - 150); } if (i.tag) { f(26, 700); g.fillStyle = '#e0a63a'; g.textAlign = 'right'; g.fillText(i.tag, X + A - 22, y + 42); } zona(X, y, A, 82, i.fn); y += 94; }
      else if (i.k === 'tg') { const v = i.get(); f(31); g.fillStyle = '#f3ead8'; g.fillText(i.t, X, y + 32, A - 130); caja(X + A - 104, y + 6, 104, 52, v ? '#e0a63a' : '#3a3027', 26); g.fillStyle = v ? '#17130f' : '#a99d88'; g.beginPath(); g.arc(X + A - (v ? 26 : 78), y + 32, 19, 0, 7); g.fill(); zona(X, y, A, 64, () => i.set(!i.get())); y += 78; }
      else if (i.k === 'sl') { const v = i.get(), k = (v - i.min) / (i.max - i.min); f(31); g.fillStyle = '#f3ead8'; g.fillText(i.t, X, y + 22); g.textAlign = 'right'; g.fillStyle = '#e0a63a'; g.fillText(String((i.f || (x => x))(v)), X + A, y + 22); caja(X, y + 54, A, 16, '#3a3027', 8); caja(X, y + 54, Math.max(16, A * k), 16, '#e0a63a', 8); g.beginPath(); g.fillStyle = '#f3ead8'; g.arc(X + A * k, y + 62, 19, 0, 7); g.fill(); zona(X - 10, y + 36, A + 20, 52, u => i.set(Math.round((i.min + Math.min(1, Math.max(0, u * (A + 20) / A - 10 / A)) * (i.max - i.min)) / i.paso) * i.paso)); y += 104; }
      else if (i.k === 'op' || i.k === 'col') { f(28); g.fillStyle = '#b9ad98'; g.fillText(i.t, X, y + 18); y += 42; let x = X; f(29, 600); for (const o of i.ops) { const c = i.k === 'col', v = c ? o : o[0], w = c ? 72 : g.measureText(o[1]).width + 44, on = i.get() === v; if (x + w > X + A) { x = X; y += 72; } caja(x, y, w, 60, c ? o : on ? '#e0a63a' : '#332a21', 30); if (c && on) { g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); } if (!c) { g.fillStyle = on ? '#17130f' : '#f3ead8'; g.textAlign = 'left'; g.fillText(o[1], x + 22, y + 31); } zona(x, y, w, 60, () => i.set(v)); x += w + 12; } y += 82; }
    }
    this.total = y + this.y0; g.fillStyle = '#17130f'; g.beginPath(); g.roundRect(0, 0, W, TAB, [36, 36, 0, 0]); g.fill(); const n = this.menus.length + 1, w = W / n; f(29, 700); g.textAlign = 'center'; this.menus.forEach((q, k) => { if (q.id === this.act) caja(k * w + 8, 16, w - 16, TAB - 28, '#e0a63a'); g.fillStyle = q.id === this.act ? '#17130f' : '#f3ead8'; g.fillText(q.t, (k + .5) * w, TAB / 2 + 2, w - 24); zs.unshift([k * w, 0, w, TAB, () => { this.act = q.id; this.y0 = 0; this.app.editar(q.id === 'piezas'); }]); }); g.fillStyle = '#f3ead8'; g.fillText('Cerrar', (n - .5) * w, TAB / 2 + 2, w - 20); zs.unshift([(n - 1) * w, 0, w, TAB, () => { this.cerrar(); this.app.editar(false); }]);
    if (this.total > H) { const k = (H - TAB - 20) / this.total; caja(W - 14, TAB + 10 + this.y0 * k, 7, (H - TAB) * k, '#6b5a40', 4); } this.tx.needsUpdate = true;
  }
}
