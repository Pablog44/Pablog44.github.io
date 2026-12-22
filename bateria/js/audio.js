// Motor de sonido: muestras reales por capas de fuerza, salas calculadas y grupo de acompañamiento
export const ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive', sampleRate: 48000 });
const MOVIL = /Android|iPhone|iPad|Quest|OculusBrowser/i.test(navigator.userAgent);
const MAXV = MOVIL ? 40 : 64;
const G = (v = 1) => { const g = ctx.createGain(); g.gain.value = v; return g; };
const F = (type, f, g = 0, q = .7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.gain.value = g; b.Q.value = q; return b; };
const cadena = (...n) => { n.reduce((a, b) => (a.connect(b), b)); return n[0]; };

// ---------- mezclador ----------
export const mix = { bat: G(.85), banda: G(.7), click: G(.5), seco: G(1), envio: G(1), humedo: G(.3), master: G(.9) };
const conv = [ctx.createConvolver(), ctx.createConvolver()], cg = [G(1), G(0)];
const pega = ctx.createDynamicsCompressor();       // compresor suave de mezcla
pega.threshold.value = -14; pega.knee.value = 12; pega.ratio.value = 2.5; pega.attack.value = .012; pega.release.value = .16;
const tope = ctx.createDynamicsCompressor();       // limitador final
tope.threshold.value = -2; tope.knee.value = 0; tope.ratio.value = 20; tope.attack.value = .001; tope.release.value = .06;
const hp = F('highpass', 90);
mix.bat.connect(mix.seco); mix.seco.connect(mix.master);
mix.envio.connect(hp); conv.forEach((c, i) => { hp.connect(c); c.connect(cg[i]); cg[i].connect(mix.humedo); });
mix.humedo.connect(mix.master); mix.banda.connect(mix.master); mix.click.connect(tope);
const envBanda = G(.35); mix.banda.connect(envBanda); envBanda.connect(hp);
cadena(mix.master, pega, tope, ctx.destination);
export const salida = tope;

export const latencia = () => (ctx.outputLatency || ctx.baseLatency || .02);
/** instante de audio que se está OYENDO ahora mismo */
export const oido = () => ctx.currentTime - latencia();
export const despertar = () => ctx.state !== 'running' ? ctx.resume() : Promise.resolve();

// ---------- carga de instrumentos ----------
const cache = new Map();
export const estado = { cargando: 0, total: 0, alCambiar: null };
export function instrumento(id) {
  if (cache.has(id)) return cache.get(id);
  const ins = { id, arts: {}, listo: false, meta: null, ultimo: {} };
  cache.set(id, ins); estado.cargando++; estado.total++; estado.alCambiar?.();
  ins.promesa = (async () => {
    const r = await fetch(`snd/${id}.bin`); if (!r.ok) throw Error(id + ' ' + r.status);
    const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true);
    ins.meta = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
    let o = 4 + n;
    await Promise.all(ins.meta.samples.map(async s => {
      const trozo = b.slice(o, o += s.s), buf = await ctx.decodeAudioData(trozo);
      (ins.arts[s.a] ||= []).push({ buf, l: s.l, n: s.n, f: s.f });
    }));
    for (const k in ins.arts) ins.arts[k].sort((a, b) => ins.meta.samples[0].f ? a.f - b.f : a.l - b.l);
    ins.listo = true;
  })().catch(e => { console.warn('No se pudo cargar', id, e); cache.delete(id); estado.fallo = true; })
    .finally(() => { estado.cargando--; if (!estado.cargando) estado.total = 0; estado.alCambiar?.(); });
  return ins;
}
/** libera de la memoria lo que no usa el kit actual */
export function soltar(enUso) { for (const [k, v] of cache) if (!enUso.has(k) && v.listo && !k.startsWith('band')) cache.delete(k); }

// ---------- pistas (una por pieza) ----------
const voces = [];
export class Pista {
  constructor() {
    this.g = G(1); this.pan = ctx.createStereoPanner(); this.env = G(.5); this.voces = [];
    this.g.connect(this.pan); this.pan.connect(mix.bat); this.pan.connect(this.env); this.env.connect(mix.envio);
  }
  quitar() { this.callar(.05); setTimeout(() => { this.pan.disconnect(); this.env.disconnect(); }, 300); }
  callar(tau = .05, t = ctx.currentTime, menos) {
    for (const v of this.voces) if (v !== menos && v.t < t + .001) { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, tau); try { v.s.stop(t + tau * 7); } catch { } }
    this.voces = this.voces.filter(v => v === menos);
  }
}
const db = x => 10 ** (x / 20);
/**
 * Dispara un golpe. v = fuerza 0..1. Escoge la grabación cuya fuerza natural corresponde y evita repetir la última.
 */
export function golpe(pista, ins, art, v, o = {}) {
  if (!ins?.listo) return null;
  const L = ins.arts[art] || ins.arts.c || ins.arts.t || ins.arts.cl; if (!L) return null;
  v = Math.min(1, Math.max(.02, v));
  const n = L.length, x = v ** .9 * (n - 1) + (Math.random() - .5) * 1.3;
  let i = Math.min(n - 1, Math.max(0, Math.round(x)));
  if (i === ins.ultimo[art] && n > 1) i = i === n - 1 ? n - 2 : i + (Math.random() < .5 && i ? -1 : 1);
  ins.ultimo[art] = i;
  const m = L[i], t = Math.max(ctx.currentTime, o.t || 0), s = ctx.createBufferSource(), g = G(0);
  s.buffer = m.buf;
  s.playbackRate.value = 2 ** (((o.tono || 0) + (Math.random() - .5) * .08) / 12);
  const amp = m.n * db(-28 * (1 - v) ** 1.1) * (o.vol ?? 1);
  g.gain.setValueAtTime(amp, t);
  const d = o.apagar || 0;                                  // sordina: acorta la resonancia
  if (d > .01) g.gain.setTargetAtTime(0, t + .012 + .05 * (1 - d), .9 * (1 - d) ** 2 + .025);
  let f = null;
  if (o.brillo != null && o.brillo < .98) { f = F('lowpass', 700 * 26 ** o.brillo); s.connect(f); f.connect(g); } else s.connect(g);
  g.connect(pista.g);
  const vz = { s, g, t, p: pista };
  s.onended = () => { g.disconnect(); f?.disconnect(); let k = voces.indexOf(vz); if (k >= 0) voces.splice(k, 1); k = pista.voces.indexOf(vz); if (k >= 0) pista.voces.splice(k, 1); };
  s.start(t, 0); if (d > .01) s.stop(t + 6 * (.9 * (1 - d) ** 2 + .08));
  pista.voces.push(vz); voces.push(vz);
  if (pista.voces.length > 7) matar(pista.voces[0]);
  if (voces.length > MAXV) matar(voces[0]);
  return vz;
}
function matar(v) { const t = ctx.currentTime; v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, .03); try { v.s.stop(t + .2); } catch { } const k = v.p.voces.indexOf(v); if (k >= 0) v.p.voces.splice(k, 1); const j = voces.indexOf(v); if (j >= 0) voces.splice(j, 1); }

// ---------- metrónomo ----------
export function click(t, fuerte) {
  const o = ctx.createOscillator(), g = G(0); o.frequency.value = fuerte ? 1760 : 1175; o.type = 'triangle';
  g.gain.setValueAtTime(fuerte ? .8 : .45, t); g.gain.exponentialRampToValueAtTime(.001, t + .05);
  o.connect(g); g.connect(mix.click); o.start(t); o.stop(t + .06);
}

// ---------- acústica: reflexiones según las medidas de la sala + cola difusa por bandas ----------
export const SALAS_SON = {   // [ancho, alto, fondo] m, rt = segundos graves/medios/agudos, abs = absorción, mez = nivel de sala
  estudio:  { dim: [6, 3, 5],     rt: [.34, .3, .24],  abs: .42, mez: .30 },
  garaje:   { dim: [6.5, 2.7, 5.2], rt: [.75, .85, .6], abs: .13, mez: .27 },
  club:     { dim: [12, 3.6, 9],  rt: [.75, .6, .42],  abs: .3,  mez: .26 },
  teatro:   { dim: [24, 14, 34],  rt: [2.3, 2.0, 1.3], abs: .22, mez: .26 },
  estadio:  { dim: [70, 30, 95],  rt: [3.0, 2.4, 1.1], abs: .35, mez: .27 },
  catedral: { dim: [26, 26, 62],  rt: [5.4, 4.6, 2.1], abs: .1,  mez: .33 },
  casa:     { dim: [4.5, 2.6, 4], rt: [.45, .4, .32],  abs: .3,  mez: .22 },
};
const irs = {};
async function impulso(id) {
  if (irs[id]) return irs[id];
  const S = SALAS_SON[id], sr = ctx.sampleRate, dur = Math.min(4.2, Math.max(...S.rt) * .95 + .1), n = Math.ceil(dur * sr);
  const off = new OfflineAudioContext(2, n, sr), ruido = off.createBuffer(2, n, sr);
  const [W, H, D] = S.dim, pre = Math.min(.05, Math.min(W, H, D) * .9 / 343), vol = W * H * D;
  for (let c = 0; c < 2; c++) { const d = ruido.getChannelData(c); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
  const src = off.createBufferSource(); src.buffer = ruido;
  const bandas = [['lowpass', 260, .5, S.rt[0], 1.5], ['bandpass', 700, .6, (S.rt[0] + S.rt[1]) / 2, 1], ['bandpass', 1900, .6, S.rt[1], .8], ['bandpass', 4800, .7, S.rt[2], .62], ['highpass', 8200, .5, S.rt[2] * .55, .3]];
  for (const [tp, f, q, rt, a] of bandas) {
    const b = off.createBiquadFilter(), g = off.createGain(); b.type = tp; b.frequency.value = f; b.Q.value = q;
    g.gain.setValueAtTime(0, 0); g.gain.setValueAtTime(0, pre); g.gain.linearRampToValueAtTime(a, pre + Math.min(.04, .004 * vol ** (1 / 3)));
    g.gain.setTargetAtTime(0, pre + .042, rt / 6.91); src.connect(b); b.connect(g); g.connect(off.destination);
  }
  src.start(); const buf = await off.startRendering();
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  let e = 0; for (let i = 0; i < n; i++) e += L[i] * L[i] + R[i] * R[i];
  const k = 1 / Math.sqrt(e / 2); for (let i = 0; i < n; i++) { L[i] *= k; R[i] *= k; }
  // método de fuentes imagen: rebotes reales en paredes, techo y suelo
  const s = [W * .5, .9, D * .42], o = [W * .52, 1.3, D * .47], refl = 1 - S.abs, N = 3, m = Math.ceil(.16 * sr), eL = new Float32Array(m), eR = new Float32Array(m);
  for (let x = -N; x <= N; x++) for (let y = -N; y <= N; y++) for (let z = -N; z <= N; z++) {
    const ord = Math.abs(x) + Math.abs(y) + Math.abs(z); if (!ord || ord > 4) continue;
    const px = x % 2 ? (x + 1) * W - s[0] : x * W + s[0], py = y % 2 ? (y + 1) * H - s[1] : y * H + s[1], pz = z % 2 ? (z + 1) * D - s[2] : z * D + s[2];
    const dx = px - o[0], dy = py - o[1], dz = pz - o[2], r = Math.hypot(dx, dy, dz), i0 = Math.round(r / 343 * sr);
    if (i0 >= m - 40) continue;
    const a = refl ** ord * 1.6 / Math.max(1, r) * Math.min(1, .35 + r * .05) * (1 - i0 / m), p = dx / r, lp = .35 + .11 * ord;
    const gl = a * Math.sqrt(.5 - .42 * p), gr = a * Math.sqrt(.5 + .42 * p), sg = ord % 2 ? -1 : 1;
    let v = 1 - lp; for (let j = 0; j < 36; j++) { eL[i0 + j] += sg * gl * v; eR[i0 + j] += sg * gr * v; v *= lp; }
  }
  let ee = 0; for (let i = 0; i < m; i++) ee += eL[i] * eL[i] + eR[i] * eR[i]; const ke = Math.sqrt(1.1 / (ee || 1)); for (let i = 0; i < m && i < n; i++) { L[i] += eL[i] * ke; R[i] += eR[i] * ke; }
  if (id === 'estadio') for (const [t, a] of [[.19, .3], [.31, .22], [.47, .13]]) { const i0 = t * sr | 0; for (let j = 0; j < 900; j++) { const q = a * Math.exp(-j / 220) * (Math.random() * 2 - 1) * .11; L[i0 + j] += q; R[i0 + j + 90] += q * .9; } }
  return irs[id] = buf;
}
let act = 0, salaSon = 'estudio', nivelSala = 1, lejos = 0;
export async function ponerSala(id) {
  salaSon = id; const ir = await impulso(id); if (salaSon !== id) return;
  const nx = 1 - act, t = ctx.currentTime; conv[nx].normalize = false; conv[nx].buffer = ir;
  cg[nx].gain.cancelScheduledValues(t); cg[act].gain.cancelScheduledValues(t);
  cg[nx].gain.setTargetAtTime(1, t, .06); cg[act].gain.setTargetAtTime(0, t, .06);
  const viejo = act; act = nx; setTimeout(() => { if (viejo !== act) conv[viejo].buffer = null; }, 900); aplicarMezcla();
}
function aplicarMezcla() {
  const t = ctx.currentTime, m = SALAS_SON[salaSon].mez;
  mix.humedo.gain.setTargetAtTime(m * nivelSala * (1 + lejos * 1.6) * 2.1, t, .1); mix.seco.gain.setTargetAtTime(1 / (1 + lejos * 1.3), t, .1);
}
export function nivelDeSala(v) { nivelSala = v; aplicarMezcla(); }
/** distancia del oyente a la batería (m): cuanto más lejos, más sala y menos sonido directo */
export function distancia(d) { const k = Math.max(0, Math.min(3, (d - 1.6) / 3)); if (Math.abs(k - lejos) > .03) { lejos = k; aplicarMezcla(); } }

// ---------- grupo de acompañamiento (instrumentos reales) ----------
const curva = (() => { const c = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = i / 1023.5 - 1; c[i] = Math.tanh(x * 9 + .12) * .86 + Math.tanh(x * 2) * .14 - .04; } return c; })();
const amplis = {};
function guitarraDist(sol) {
  if (amplis[sol]) return amplis[sol];
  const e = G(sol ? 3 : 2.4), sh = ctx.createWaveShaper(); sh.curve = curva; sh.oversample = MOVIL ? 'none' : '2x';
  const lados = sol ? [[-.12, 0, 4300], [.3, .24, 2600]] : [[-.75, 0, 3900], [.75, .013, 4500]];
  cadena(e, F('highpass', 130), F('peaking', 750, 5, .7), sh);
  lados.forEach(([p, d, lp], i) => { const pn = ctx.createStereoPanner(), dl = ctx.createDelay(.5); pn.pan.value = p; dl.delayTime.value = d; cadena(sh, dl, F('highpass', 85), F('peaking', 420, -4, 1), F('peaking', 2600, 4, 1), F('lowpass', lp, 0, .8), F('lowpass', lp * 1.15, 0, .7), pn, G(sol ? [.15, .04][i] : .085), mix.banda); });
  return amplis[sol] = e;
}
const buses = {};
function bus(n) { if (buses[n]) return buses[n]; const [v, p] = { bass: [.95, 0], gtr: [.6, -.35], piano: [.55, .35], organ: [.42, .25], vln: [.55, -.4], vlns: [.6, -.35], vc: [.6, .4], vcs: [.7, .35], tpt: [.5, .2], hn: [.5, -.2], fl: [.6, .1] }[n] || [.5, 0]; const g = G(v), pn = ctx.createStereoPanner(); pn.pan.value = p; cadena(g, pn, mix.banda); return buses[n] = g; }
const ORQ = new Set(['vln', 'vlns', 'vc', 'vcs', 'tpt', 'hn', 'fl']);
const notasVivas = new Set();
export const bandaDe = n => instrumento(ORQ.has(n) ? 'band-orq' : 'band-rock');
/** nota(instrumento, midi, instante, duración, fuerza) — 'dist' = guitarra rítmica con distorsión, 'lead' = solista, 'pm' = con la palma apagada */
export function nota(n, midi, t, dur, v = .8) {
  const ele = n === 'dist' || n === 'pm' || n === 'lead', real = ele ? 'gtr' : n, ins = bandaDe(real), L = ins.arts[real]; if (!ins.listo || !L) return;
  const f = 440 * 2 ** ((midi - 69) / 12); let m = L[0]; for (const q of L) if (Math.abs(Math.log(q.f / f)) < Math.abs(Math.log(m.f / f))) m = q;
  const s = ctx.createBufferSource(), g = G(0), rate = f / m.f; s.buffer = m.buf; s.playbackRate.value = rate; t = Math.max(t, ctx.currentTime);
  const arco = ORQ.has(real) || real === 'organ', at = real === 'vln' || real === 'vc' ? .05 : arco ? .02 : .002, max = m.buf.duration / rate - .05; dur = Math.min(dur, max);
  if (n === 'pm') dur = Math.min(dur, .16);
  const a = Math.min(3, m.n) * v * (ele ? .8 : .9), rel = arco ? .09 : n === 'pm' ? .025 : .05;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + at); g.gain.setValueAtTime(a, t + Math.max(at, dur - .01)); g.gain.setTargetAtTime(0, t + Math.max(at, dur), rel);
  let x = s; if (n === 'pm') { const fl = F('lowpass', 900); s.connect(fl); x = fl; }
  x.connect(g); g.connect(ele ? guitarraDist(n === 'lead') : bus(n)); s.start(t); s.stop(t + dur + rel * 6);
  notasVivas.add(s); s._g = g; s.onended = () => { g.disconnect(); notasVivas.delete(s); };
}
export function callarBanda() { const t = ctx.currentTime; for (const s of notasVivas) { s._g.gain.cancelScheduledValues(t); s._g.gain.setTargetAtTime(0, t, .03); try { s.stop(t + .25); } catch { } } }

// ---------- grabar lo que suena ----------
let rec = null;
export function grabarAudio() {
  const d = ctx.createMediaStreamDestination(); tope.connect(d); const trozos = [];
  const tipo = ['audio/webm;codecs=opus', 'audio/mp4', ''].find(t => !t || window.MediaRecorder?.isTypeSupported(t));
  const m = rec = new MediaRecorder(d.stream, tipo ? { mimeType: tipo, audioBitsPerSecond: 192000 } : {}); m.ondataavailable = e => trozos.push(e.data);
  m.fin = new Promise(r => m.onstop = () => { tope.disconnect(d); r(new Blob(trozos, { type: m.mimeType })); }); m.start();
}
export async function pararAudio() { if (!rec) return null; const r = rec; rec = null; r.stop(); return r.fin; }
