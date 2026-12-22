// Texturas generadas por código (nada de imágenes que descargar)
import * as T from 'three';
let sem = 7; export const semilla = s => sem = s; export const az = (a = 1, b = 0) => { sem = (sem * 16807) % 2147483647; return b + (a - b) * (sem / 2147483647); };
export function lienzo(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
let ANIS = 4; export const anisotropia = n => ANIS = n;
export function tex(c, { rep, srgb = true, wrap = true } = {}) {
  const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = T.RepeatWrapping;
  if (rep) t.repeat.set(...rep); t.anisotropy = ANIS; return t;
}
/** mapa de relieve a partir de un lienzo de alturas en gris */
export function relieve(c, k = 2, rep) {
  const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, [o, g] = lienzo(w, h), im = g.createImageData(w, h), d = im.data, H = (x, y) => s[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const nx = (H(x - 1, y) - H(x + 1, y)) * k, ny = (H(x, y + 1) - H(x, y - 1)) * k, l = 1 / Math.hypot(nx, ny, 1), i = (y * w + x) * 4; d[i] = (nx * l * .5 + .5) * 255; d[i + 1] = (ny * l * .5 + .5) * 255; d[i + 2] = (l * .5 + .5) * 255; d[i + 3] = 255; }
  g.putImageData(im, 0, 0); return tex(o, { srgb: false, rep });
}
function grano(g, w, h, a, n = w * h / 14, tam = 2) { for (let i = 0; i < n; i++) { const v = az() < .5; g.fillStyle = v ? `rgba(255,255,255,${az(a)})` : `rgba(0,0,0,${az(a)})`; const q = az(tam, .5); g.fillRect(az(w), az(h), q, q); } }
function manchas(g, w, h, col, n, r0, r1) { for (let i = 0; i < n; i++) { const x = az(w), y = az(h), r = az(r1, r0); for (const dx of [0, w, -w]) for (const dy of [0, h, -h]) { if (x + dx + r < 0 || x + dx - r > w || y + dy + r < 0 || y + dy - r > h) continue; const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, col); q.addColorStop(1, 'transparent'); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } } }
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;

export function tablas({ n = 8, tono = 28, sat = 40, luz = 32, var_ = 7, w = 1024, h = 1024 } = {}) {
  const [c, g] = lienzo(w, h), [b, gb] = lienzo(w, h), a = w / n; gb.fillStyle = '#999'; gb.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    let y = -az(h * .5); while (y < h) {
      const L = az(h * .8, h * .4), l = luz + az(var_, -var_), t = tono + az(4, -4); g.fillStyle = hsl(t, sat, l); g.fillRect(i * a, y, a, L);
      g.save(); g.beginPath(); g.rect(i * a, y, a, L); g.clip();
      for (let k = 0; k < 46; k++) { const x = i * a + az(a), v = az() < .6; g.strokeStyle = v ? hsl(t, sat + 5, l - az(13), az(.32)) : hsl(t, sat, l + az(12), az(.22)); g.lineWidth = az(2.4, .4); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + az(7, -7), y + L * .3, x + az(7, -7), y + L * .7, x + az(5, -5), y + L); g.stroke(); }
      if (az() < .4) { const kx = i * a + az(a * .8, a * .2), ky = y + az(L); for (let r = 9; r > 1; r -= 1.6) { g.strokeStyle = hsl(t, sat, l - 14, .35); g.beginPath(); g.ellipse(kx, ky, r, r * 2.1, 0, 0, 7); g.stroke(); } }
      g.restore(); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(i * a, y, a, 2); gb.fillStyle = '#222'; gb.fillRect(i * a, y, a, 3); y += L;
    }
    g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(i * a, 0, 2, h); gb.fillStyle = '#222'; gb.fillRect(i * a, 0, 3, h);
  }
  return { map: c, alt: b };
}
export function hormigon(l = 46, w = 1024, junta = true) {
  const [c, g] = lienzo(w); g.fillStyle = hsl(35, 5, l); g.fillRect(0, 0, w, w);
  manchas(g, w, w, 'rgba(0,0,0,.13)', 26, 40, 210); manchas(g, w, w, 'rgba(255,245,225,.1)', 26, 40, 200); grano(g, w, w, .13);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let i = 0; i < 5; i++) { let x = az(w), y = az(w); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 14; k++) g.lineTo(x += az(38, -38), y += az(40, -8)); g.stroke(); }
  if (junta) { g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, w); } return c;
}
export function ladrillo({ tono = 14, sat = 42, luz = 29, fil = 16, w = 1024 } = {}) {
  const [c, g] = lienzo(w), [b, gb] = lienzo(w), h = w / fil, a = h * 2.6; const nx = Math.round(w / a), aw = w / nx;
  g.fillStyle = hsl(30, 8, luz * .75); g.fillRect(0, 0, w, w); gb.fillStyle = '#333'; gb.fillRect(0, 0, w, w); grano(g, w, w, .12);
  for (let y = 0; y < fil; y++) for (let x = -1; x <= nx; x++) { const X = x * aw + (y % 2) * aw / 2, Y = y * h, l = luz + az(8, -8); g.fillStyle = hsl(tono + az(6, -6), sat + az(8, -8), l); g.fillRect(X + 3, Y + 3, aw - 5, h - 5); gb.fillStyle = `hsl(0,0%,${az(80, 62)}%)`; gb.fillRect(X + 3, Y + 3, aw - 5, h - 5); }
  grano(g, w, w, .16); manchas(g, w, w, 'rgba(0,0,0,.2)', 14, 60, 220); return { map: c, alt: b };
}
export function sillares(luz = 58, fil = 6, w = 1024) {
  const [c, g] = lienzo(w), [b, gb] = lienzo(w), h = w / fil; g.fillStyle = hsl(36, 12, luz * .6); g.fillRect(0, 0, w, w); gb.fillStyle = '#444'; gb.fillRect(0, 0, w, w);
  for (let y = 0; y < fil; y++) { const n = 3, aw = w / n; for (let x = -1; x <= n; x++) { const X = x * aw + (y % 2) * aw / 2, l = luz + az(5, -5); g.fillStyle = hsl(37 + az(5, -5), 15, l); g.fillRect(X + 2, y * h + 2, aw - 4, h - 4); gb.fillStyle = `hsl(0,0%,${az(78, 66)}%)`; gb.fillRect(X + 3, y * h + 3, aw - 6, h - 6); } }
  manchas(g, w, w, 'rgba(60,45,25,.16)', 26, 40, 200); grano(g, w, w, .12); return { map: c, alt: b };
}
export function alfombra(w = 1024, h = 768, base = '#6d1c1d') {
  const [c, g] = lienzo(w, h); g.fillStyle = base; g.fillRect(0, 0, w, h);
  const marco = (m, col, l) => { g.strokeStyle = col; g.lineWidth = l; g.strokeRect(m, m, w - 2 * m, h - 2 * m); };
  marco(14, '#1f2a3d', 26); marco(34, '#c9a565', 4); marco(62, '#2b3a55', 44); marco(90, '#c9a565', 4); marco(102, '#7f2a24', 12);
  const flor = (x, y, r, a, b2, n = 8) => { for (let i = 0; i < n; i++) { const t = i / n * 6.283; g.fillStyle = a; g.beginPath(); g.ellipse(x + Math.cos(t) * r * .6, y + Math.sin(t) * r * .6, r * .42, r * .2, t, 0, 7); g.fill(); } g.fillStyle = b2; g.beginPath(); g.arc(x, y, r * .3, 0, 7); g.fill(); };
  for (let x = 62; x < w; x += 52) { flor(x, 62, 15, '#c9a565', '#8d2f2a', 6); flor(x, h - 62, 15, '#c9a565', '#8d2f2a', 6); } for (let y = 114; y < h - 100; y += 52) { flor(62, y, 15, '#c9a565', '#8d2f2a', 6); flor(w - 62, y, 15, '#c9a565', '#8d2f2a', 6); }
  for (let y = 150; y < h - 120; y += 62) for (let x = 150; x < w - 120; x += 62) flor(x + ((y / 62 | 0) % 2) * 31, y, 11, '#a87a45', '#2b3a55', 4);
  g.save(); g.translate(w / 2, h / 2); g.scale(1.5, 1); for (const [r, q] of [[190, '#2b3a55'], [172, '#c9a565'], [164, '#8d2f2a'], [120, '#d9c08a'], [112, '#2b3a55']]) { g.fillStyle = q; g.beginPath(); for (let i = 0; i <= 64; i++) { const t = i / 64 * 6.283, s = r * (1 + .07 * Math.cos(t * 16)); g.lineTo(Math.cos(t) * s, Math.sin(t) * s); } g.fill(); } g.restore();
  flor(w / 2, h / 2, 100, '#c9a565', '#8d2f2a', 12); flor(w / 2, h / 2, 52, '#7f2a24', '#d9c08a', 8);
  for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(0,0,0,${y % 6 ? .1 : .04})`; g.fillRect(0, y, w, 1); } grano(g, w, h, .12); return c;
}
// ---- batería ----
export function acabado(tipo, col, col2) {
  const w = 1024, h = 256, [c, g] = lienzo(w, h), C = new T.Color(col), H = {}; C.getHSL(H, T.SRGBColorSpace); const [hh, s, l] = [H.h * 360, H.s * 100, H.l * 100]; g.fillStyle = col; g.fillRect(0, 0, w, h);
  if (tipo === 'brillo') { for (let i = 0; i < 26000; i++) { const q = az(3.2, .8); g.fillStyle = hsl(hh + az(14, -14), s, Math.max(4, Math.min(96, l + az(38, -26))), az(.95, .3)); g.fillRect(az(w), az(h), q, q); } }
  else if (tipo === 'perla') { g.lineCap = 'round'; for (let i = 0; i < 900; i++) { const x = az(w), y = az(h), a = az(6.28), r = az(60, 14); g.strokeStyle = hsl(hh + az(8, -8), s, Math.min(97, l + az(24, -20)), az(.3, .05)); g.lineWidth = az(17, 3); for (const d of [0, -w, w]) { g.beginPath(); g.moveTo(x + d, y); g.quadraticCurveTo(x + d + Math.cos(a) * r, y + Math.sin(a) * r, x + d + Math.cos(a + 1.1) * r * 1.6, y + Math.sin(a + 1.1) * r * 1.6); g.stroke(); } } }
  else if (tipo === 'madera') { for (let i = 0; i < 260; i++) { const y = az(h), v = az() < .55; g.strokeStyle = hsl(hh + az(4, -4), s, l + (v ? -az(16) : az(12)), az(.4, .08)); g.lineWidth = az(3, .4); g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / w * 6.283 * 2 + y * .05) * 7 + Math.sin(x / w * 6.283 * 5 + y) * 2); g.stroke(); } }
  else if (tipo === 'llamas') { const q = g.createLinearGradient(0, h, 0, 0); q.addColorStop(0, '#fff0a0'); q.addColorStop(.3, '#ffb020'); q.addColorStop(.65, '#e8380c'); q.addColorStop(1, '#7a0a06'); g.fillStyle = q; for (let k = 0; k < 2; k++) for (let i = 0; i < 16; i++) { const x = i * 64 + k * 32, H2 = az(h * .92, h * .45); for (const d of [0, w]) { g.beginPath(); g.moveTo(x - 46 - d + w, h); g.bezierCurveTo(x - 30 - d + w, h - H2 * .5, x + 34 - d + w, h - H2 * .55, x + 4 - d + w, h - H2); g.bezierCurveTo(x + 62 - d + w, h - H2 * .7, x + 14 - d + w, h - H2 * .3, x + 48 - d + w, h); g.fill(); } } }
  else if (tipo === 'rayas') { for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${az() < .5 ? '255,255,255' : '0,0,0'},${az(.06)})`; g.fillRect(az(w), az(h), az(160, 20), 1); } }
  return tex(c);
}
export function parche(capa = 'blanco', texto = '', col = '#e0a63a') {
  const w = 512, [c, g] = lienzo(w), R = w / 2; const base = { blanco: ['#efece2', '#dcd8cb'], vintage: ['#e9dcbc', '#cdbb90'], negro: ['#15161a', '#0c0d10'], claro: ['#c9cdd0', '#aeb4b8'] }[capa];
  const q = g.createRadialGradient(R, R, R * .2, R, R, R); q.addColorStop(0, base[0]); q.addColorStop(.85, base[0]); q.addColorStop(1, base[1]); g.fillStyle = q; g.fillRect(0, 0, w, w);
  if (capa !== 'negro') { grano(g, w, w, .05, 16000, 1.6); if (!texto) { manchas(g, w, w, 'rgba(70,64,58,.055)', 60, 5, 24); const m = g.createRadialGradient(R, R, 0, R, R, R * .42); m.addColorStop(0, 'rgba(60,56,52,.16)'); m.addColorStop(1, 'transparent'); g.fillStyle = m; g.fillRect(0, 0, w, w); } } else grano(g, w, w, .05, 9000, 1.4);
  if (texto) {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; let p = 118; const f = () => g.font = `900 ${p}px Impact,'Arial Narrow',sans-serif`; f(); while (g.measureText(texto).width > w * .72 && p > 20) { p -= 4; f(); }
    g.strokeStyle = capa === 'negro' ? '#000' : '#1a1512'; g.lineJoin = 'round'; g.lineWidth = p * .13; g.strokeText(texto, R, R); g.fillText(texto, R, R);
    g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.arc(R, R, R * .83, 0, 7); g.stroke();
  }
  return tex(c, { wrap: false });
}
/** plato: color con surcos de torno y martilleado, relieve y rugosidad (coordenadas polares: u=ángulo, v=radio) */
let _pl = {};
export function plato(tono = 'bronce') {
  if (_pl[tono]) return _pl[tono];
  const w = 512, [c, g] = lienzo(w), [b, gb] = lienzo(w), [r, gr] = lienzo(w), P = { bronce: [41, 60, 57], brillo: [45, 66, 68], oscuro: [33, 44, 36], crudo: [30, 30, 30] }[tono];
  g.fillStyle = hsl(...P); g.fillRect(0, 0, w, w); gb.fillStyle = '#808080'; gb.fillRect(0, 0, w, w); gr.fillStyle = '#6a6a6a'; gr.fillRect(0, 0, w, w);
  for (let y = 0; y < w; y++) { const v = az(1, -1), k = tono === 'crudo' ? .5 : 1; g.fillStyle = hsl(P[0] + v * 2, P[1], P[2] + v * 5 * k, .8); g.fillRect(0, y, w, 1); gb.fillStyle = `rgb(${[0, 0, 0].map(() => 128 + v * 60 * k)})`; gb.fillRect(0, y, w, 1); gr.fillStyle = `rgba(${v > 0 ? 200 : 40},${v > 0 ? 200 : 40},0,.18)`; gr.fillRect(0, y, w, 1); }
  for (let i = 0; i < (tono === 'brillo' ? 60 : 260); i++) { const x = az(w), y = az(w * .82), q = az(13, 6); const m = g.createRadialGradient(x, y, 0, x, y, q); m.addColorStop(0, `rgba(30,16,0,${tono === 'brillo' ? .1 : .24})`); m.addColorStop(1, 'transparent'); g.fillStyle = m; g.fillRect(x - q, y - q, 2 * q, 2 * q); const n = gb.createRadialGradient(x, y, 0, x, y, q); n.addColorStop(0, 'rgba(0,0,0,.35)'); n.addColorStop(1, 'transparent'); gb.fillStyle = n; gb.fillRect(x - q, y - q, 2 * q, 2 * q); }
  manchas(g, w, w, 'rgba(90,50,10,.13)', 20, 30, 120); manchas(gr, w, w, 'rgba(230,230,230,.13)', 26, 14, 70);
  return _pl[tono] = { map: tex(c), normalMap: relieve(b, .9), roughnessMap: tex(r, { srgb: false }) };
}
// ---- carteles y vidrieras ----
export function rotulo(txt, { w = 1024, h = 256, col = '#ff3b6b', fuente = "italic 700 170px 'Segoe Script','Brush Script MT',cursive", brillo = 34, fondo = null } = {}) {
  const [c, g] = lienzo(w, h); if (fondo) { g.fillStyle = fondo; g.fillRect(0, 0, w, h); } g.font = fuente; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.shadowColor = col; g.strokeStyle = col; g.lineWidth = 11; for (let i = 0; i < 3; i++) { g.shadowBlur = brillo; g.strokeText(txt, w / 2, h / 2); } g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeText(txt, w / 2, h / 2); return tex(c, { wrap: false });
}
export function vidriera(roseton) {
  const w = 512, h = roseton ? 512 : 1024, [c, g] = lienzo(w, h), P = ['#123c9a', '#0f63c4', '#a3151f', '#d9a514', '#0f7d4d', '#5a1c88', '#c94a12', '#1b87b8']; g.fillStyle = '#050507'; g.fillRect(0, 0, w, h);
  if (roseton) { const R = w / 2; g.translate(R, R); for (const [r0, r1, n] of [[.18, .42, 12], [.44, .7, 12], [.72, .95, 24]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + .88) / n * 6.283; g.fillStyle = P[(i + (r0 * 10 | 0)) % P.length]; g.beginPath(); g.arc(0, 0, R * r1, a, b); g.arc(0, 0, R * r0, b, a, true); g.fill(); } g.fillStyle = '#e8c04a'; g.beginPath(); g.arc(0, 0, R * .15, 0, 7); g.fill(); g.setTransform(1, 0, 0, 1, 0, 0); }
  else { g.save(); g.beginPath(); g.moveTo(24, h); g.lineTo(24, w * .8); g.quadraticCurveTo(40, 120, w / 2, 16); g.quadraticCurveTo(w - 40, 120, w - 24, w * .8); g.lineTo(w - 24, h); g.clip(); const s = 58; for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) { g.fillStyle = P[(az(8) | 0)]; g.beginPath(); const j = ((y / s | 0) % 2) * s / 2 - s / 2; g.moveTo(x + j + s / 2, y + 2); g.lineTo(x + j + s - 2, y + s / 2); g.lineTo(x + j + s / 2, y + s - 2); g.lineTo(x + j + 2, y + s / 2); g.fill(); g.fillStyle = P[(az(8) | 0)]; g.fillRect(x + j - 9, y + s / 2 - 9, 18, 18); } for (const y of [300, 560, 820]) { g.fillStyle = '#050507'; g.beginPath(); g.arc(w / 2, y, 104, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { g.fillStyle = P[(i * 3 + y) % 8]; g.beginPath(); g.moveTo(w / 2, y); g.arc(w / 2, y, 96, i / 8 * 6.283 + .05, (i + 1) / 8 * 6.283 - .05); g.fill(); } g.fillStyle = '#f2d060'; g.beginPath(); g.arc(w / 2, y, 30, 0, 7); g.fill(); } g.fillStyle = '#050507'; g.fillRect(w / 2 - 5, 0, 10, h); g.restore(); }
  grano(g, w, h, .14); return tex(c, { wrap: false });
}
export function degradado(stops, vertical = true) { const [c, g] = lienzo(vertical ? 4 : 256, vertical ? 256 : 4), q = g.createLinearGradient(0, 0, vertical ? 0 : 256, vertical ? 256 : 0); stops.forEach(([p, k]) => q.addColorStop(p, k)); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height); return tex(c, { wrap: false }); }
export function halo(col = '255,255,255', d = .5) { const [c, g] = lienzo(128), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, `rgba(${col},1)`); q.addColorStop(d * .5, `rgba(${col},.42)`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return tex(c, { wrap: false }); }
export function tela(col, rayas) { const [c, g] = lienzo(256); g.fillStyle = col; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 2) { g.fillStyle = `rgba(0,0,0,${az(.2)})`; g.fillRect(i, 0, 1, 256); g.fillStyle = `rgba(255,255,255,${az(.09)})`; g.fillRect(0, i, 256, 1); } if (rayas) for (let i = 0; i < 256; i += 32) { const q = g.createLinearGradient(i, 0, i + 32, 0); q.addColorStop(0, 'rgba(0,0,0,.55)'); q.addColorStop(.5, 'rgba(255,255,255,.1)'); q.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = q; g.fillRect(i, 0, 32, 256); } return c; }
