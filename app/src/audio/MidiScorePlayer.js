/**
 * MidiScorePlayer — Concert-Virtuoso Standard MIDI File Engine for the Giant Cathedral Pipe Organ
 * Features:
 * - Zero-dependency SMF Type 0 / Type 1 binary parser with exact tempo map & multi-movement chaining
 * - Exact per-piece organ division routing (GO / POS / REC / PED) filtering artificial LilyPond octave doubles
 * - Authentic Concert Organist Articulation (re-articulation breaths, Baroque crispness, French Toccata staccato, Romantic legato)
 * - Automatic live Registration & Swell Box Expression choreography (3D drawstops & shutters move live!)
 * - Frame-accurate clock driven by rAF with glitch-free Speed Control (0.25x .. 2.00x), Pause/Resume, Seek & Loop!
 */

export const CONCERT_REPERTOIRE = [
  {
    id: 'bwv565',
    title: 'J.S. Bach — Tocata y Fuga en Re menor, BWV 565',
    composer: 'Johann Sebastian Bach',
    era: 'Barroco · Completa (9:32)',
    difficulty: 'Virtuoso',
    files: ['/midi/bach_bwv565.mid'],
    style: 'baroque',
    defaultTempoScale: 1.08, // Brisk concert performance tempo (authentic ~8:50 concert pacing)
    initialPreset: 'bachToccata',
    trackRoutes: { 1: 'GO', 2: 'GO', 3: 'PED' },
    cues: [
      { at: 0.0, preset: 'bachToccata', swell: 0.88 },
      { at: 0.27, stops: [0, 1, 2, 5, 6, 8, 9, 12], couplers: { posToGo: true, recToGo: false, goToPed: true }, swell: 0.65 }, // Fugue clarity
      { at: 0.62, preset: 'pleinJeu', swell: 0.82 },
      { at: 0.84, preset: 'tutti', swell: 1.0 }, // Grand Recitativo & Final Thunderbolt!
    ],
  },
  {
    id: 'gigout_toccata',
    title: 'E. Gigout — Toccata en Si menor (Dix Pièces)',
    composer: 'Eugène Gigout',
    era: 'Sinfónico Francés · Completa (3:04)',
    difficulty: 'Virtuoso Extremo',
    files: ['/midi/gigout_toccata.mid'],
    style: 'frenchToccata',
    defaultTempoScale: 1.06,
    initialPreset: 'pleinJeu',
    // Exact human hands & feet (filtering +12/-12 LilyPond GM doubling tracks 2, 4, 6, 8)
    trackRoutes: { 1: 'REC', 3: 'GO', 5: 'POS', 7: 'PED' },
    cues: [
      { at: 0.0, stops: [0, 1, 2, 3, 5, 6, 8, 9, 15], couplers: { posToGo: true, recToGo: true, goToPed: true }, swell: 0.58 },
      { at: 0.42, swell: 0.85 },
      { at: 0.68, stops: [0, 1, 2, 3, 5, 6, 7, 8, 9, 13, 15], swell: 0.94 },
      { at: 0.82, preset: 'tutti', swell: 1.0 }, // Blazing Chamade + Bombarde 16' Finale!
    ],
  },
  {
    id: 'bwv542',
    title: 'J.S. Bach — Fantasía y Fuga en Sol menor "La Grande", BWV 542',
    composer: 'Johann Sebastian Bach',
    era: 'Barroco · Completa 2 Movs. (11:09)',
    difficulty: 'Virtuoso Extremo',
    files: ['/midi/bach_bwv542_bwv542.mid', '/midi/bach_bwv542_bwv542-a4-1.mid'],
    style: 'baroque',
    defaultTempoScale: 1.05,
    initialPreset: 'bachToccata',
    perFileRoutes: [
      // Mov I: Fantasia (tracks 1,3 RH -> GO, 2,4 LH -> POS/GO, 5 Pedal)
      { 1: 'GO', 2: 'POS', 3: 'GO', 4: 'POS', 5: 'PED' },
      // Mov II: Great G-Minor Fugue (tracks 1 RH -> GO, 3 LH -> POS, 5 Pedal 36..62)
      { 1: 'GO', 3: 'POS', 5: 'PED' },
    ],
    cues: [
      { at: 0.0, preset: 'bachToccata', swell: 0.88 },
      { at: 0.49, preset: 'pleinJeu', swell: 0.72 }, // Crisp sparkling Fugue entry!
      { at: 0.82, preset: 'tutti', swell: 1.0 },
    ],
  },
  {
    id: 'bwv582',
    title: 'J.S. Bach — Passacaglia y Fuga en Do menor, BWV 582',
    composer: 'Johann Sebastian Bach',
    era: 'Barroco · Completa 20 Vars + Fuga (12:17)',
    difficulty: 'Maestro',
    files: ['/midi/bach_bwv582.mid'],
    style: 'baroque',
    defaultTempoScale: 1.08,
    initialPreset: 'pleinJeu',
    // Exact un-doubled tracks: Track 1 RH -> GO, Track 3 LH -> POS, Track 5 Pedal 36..60 -> PED
    trackRoutes: { 1: 'GO', 3: 'POS', 5: 'PED' },
    cues: [
      { at: 0.0, stops: [0, 1, 5, 6, 8, 9, 12], couplers: { posToGo: false, recToGo: false, goToPed: false }, swell: 0.50 },
      { at: 0.25, stops: [0, 1, 2, 5, 6, 8, 9, 12], couplers: { posToGo: true, recToGo: false, goToPed: true }, swell: 0.68 },
      { at: 0.55, preset: 'pleinJeu', swell: 0.82 },
      { at: 0.78, preset: 'bachToccata', swell: 0.92 },
      { at: 0.90, preset: 'tutti', swell: 1.0 },
    ],
  },
  {
    id: 'buxwv155',
    title: 'D. Buxtehude — Toccata en Re menor, BuxWV 155',
    composer: 'Dietrich Buxtehude',
    era: 'Barroco Norte-Alemán · Completa (8:06)',
    difficulty: 'Virtuoso',
    files: ['/midi/buxtehude_wx155.mid'],
    style: 'baroque',
    defaultTempoScale: 1.12,
    initialPreset: 'pleinJeu',
    trackRoutes: { 1: 'GO', 2: 'POS', 3: 'PED' },
    cues: [
      { at: 0.0, preset: 'pleinJeu', swell: 0.78 },
      { at: 0.55, preset: 'bachToccata', swell: 0.88 },
      { at: 0.86, preset: 'chamade', swell: 1.0 },
    ],
  },
  {
    id: 'bwv544',
    title: 'J.S. Bach — Preludio y Fuga en Si menor "El Grande", BWV 544',
    composer: 'Johann Sebastian Bach',
    era: 'Barroco · Completa 2 Movs. (11:06)',
    difficulty: 'Maestro',
    files: ['/midi/bach_bwv544_bwv544.mid', '/midi/bach_bwv544_bwv544-1.mid'],
    style: 'baroque',
    defaultTempoScale: 1.06,
    initialPreset: 'pleinJeu',
    perFileRoutes: [
      { 1: 'GO', 2: 'POS', 3: 'PED' },
      { 1: 'GO', 2: 'POS', 3: 'PED' },
    ],
    cues: [
      { at: 0.0, preset: 'pleinJeu', swell: 0.75 },
      { at: 0.50, stops: [0, 1, 2, 5, 6, 8, 9, 12], couplers: { posToGo: true, recToGo: false, goToPed: true }, swell: 0.65 },
      { at: 0.85, preset: 'bachToccata', swell: 0.95 },
    ],
  },
  {
    id: 'bwv529',
    title: 'J.S. Bach — Sonata en Trío n.º 5 en Do mayor, BWV 529',
    composer: 'Johann Sebastian Bach',
    era: 'Barroco · Completa 3 Movs. (15:32)',
    difficulty: 'Virtuoso 3 Teclados',
    files: ['/midi/bach_bwv529_bwv529.mid', '/midi/bach_bwv529_bwv529-a4-1.mid', '/midi/bach_bwv529_bwv529-a4-2.mid'],
    style: 'baroque',
    defaultTempoScale: 1.12,
    initialPreset: 'cromorneSolo',
    // True 3-independent-division Trio Sonata: RH on Récit, LH on Positif, Bass on Pedalboard!
    perFileRoutes: [
      { 1: 'REC', 2: 'POS', 3: 'PED' },
      { 1: 'REC', 2: 'POS', 3: 'PED' },
      { 1: 'REC', 2: 'POS', 3: 'PED' },
    ],
    cues: [
      { at: 0.0, stops: [5, 6, 8, 9, 12, 13], couplers: { posToGo: false, recToGo: false, goToPed: false }, swell: 0.82 },
      { at: 0.37, stops: [5, 9, 10, 12, 14], couplers: { posToGo: false, recToGo: false, goToPed: false }, swell: 0.58 }, // Largo expressif
      { at: 0.74, stops: [5, 6, 8, 9, 11, 13, 15], couplers: { posToGo: false, recToGo: false, goToPed: false }, swell: 0.90 }, // Allegro finale
    ],
  },
  {
    id: 'franck_fwv30',
    title: 'C. Franck — Prélude, Fugue et Variation, Op. 18 (FWV 30)',
    composer: 'César Franck',
    era: 'Romántico Cavaillé-Coll · Completa (4:28)',
    difficulty: 'Expresivo',
    files: ['/midi/franck_fwv30.mid'],
    style: 'romantic',
    defaultTempoScale: 1.0,
    initialPreset: 'meditation',
    // Track 1 Solo Hautbois on Récit, Track 3 Accomp on Positif, Track 4 Pedal
    trackRoutes: { 1: 'REC', 3: 'POS', 4: 'PED' },
    cues: [
      { at: 0.0, stops: [1, 5, 8, 9, 12, 13], couplers: { posToGo: false, recToGo: false, goToPed: false }, swell: 0.55 },
      { at: 0.35, swell: 0.80 },
      { at: 0.72, swell: 0.48 },
    ],
  },
  {
    id: 'bwv645',
    title: 'J.S. Bach — "Wachet auf, ruft uns die Stimme", BWV 645',
    composer: 'Johann Sebastian Bach',
    era: 'Coral Schübler · Completa (3:40)',
    difficulty: 'Clásico',
    files: ['/midi/bach_bwv645.mid'],
    style: 'baroque',
    defaultTempoScale: 1.04,
    initialPreset: 'chamade',
    // Track 1 Joyful Violin Melody -> POS, Track 2 Chorale Cantus Firmus -> GO (Chamade/Montre!), Track 3 -> PED
    trackRoutes: { 1: 'POS', 2: 'GO', 3: 'PED' },
    cues: [
      { at: 0.0, stops: [0, 4, 5, 6, 8, 9], couplers: { posToGo: false, recToGo: false, goToPed: false }, swell: 0.75 },
    ],
  },
  {
    id: 'mendelssohn_op65',
    title: 'F. Mendelssohn — Sonata para Órgano n.º 6, Op. 65 (Finale)',
    composer: 'Felix Mendelssohn',
    era: 'Romántico · Completa (1:48)',
    difficulty: 'Lírico',
    files: ['/midi/mendelssohn_op65.mid'],
    style: 'romantic',
    defaultTempoScale: 1.0,
    initialPreset: 'meditation',
    trackRoutes: { 1: 'REC', 2: 'POS', 3: 'PED' },
    cues: [
      { at: 0.0, stops: [1, 5, 6, 8, 9, 12, 14], couplers: { posToGo: false, recToGo: true, goToPed: false }, swell: 0.62 },
      { at: 0.60, swell: 0.85 },
      { at: 0.85, swell: 0.35 },
    ],
  },
];

/**
 * Clean Standard MIDI File binary parser (SMF Type 0 & Type 1)
 * Returns { notes: [{ start, end, div, midi, vel }], duration }
 */
export function parseMidiArrayBuffer(buffer, trackRoutes, style = 'baroque') {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  if (
    bytes[0] !== 0x4d || bytes[1] !== 0x54 || bytes[2] !== 0x68 || bytes[3] !== 0x64
  ) {
    throw new Error('Invalid MIDI header');
  }
  const hdrLen = view.getUint32(4);
  const nTracks = view.getUint16(10);
  const division = view.getUint16(12);
  let pos = 8 + hdrLen;

  const readVLQ = (p) => {
    let val = 0;
    let b = 0;
    do {
      b = bytes[p++];
      val = (val << 7) | (b & 0x7f);
    } while (b & 0x80);
    return [val, p];
  };

  const tempos = []; // { tick, usPerBeat }
  const rawNotes = []; // { startTick, endTick, trackIdx, midi, vel }

  for (let ti = 0; ti < nTracks; ti++) {
    if (pos + 8 > bytes.length) break;
    const tlen = view.getUint32(pos + 4);
    const tend = pos + 8 + tlen;
    let p = pos + 8;
    let tick = 0;
    let running = 0;
    const active = new Map(); // `${ch}:${midi}` -> { startTick, vel }

    while (p < tend) {
      let delta;
      [delta, p] = readVLQ(p);
      tick += delta;
      if (p >= tend) break;

      let st = bytes[p];
      if (st < 0x80) {
        st = running;
      } else {
        p++;
        if (st < 0xf0) running = st;
      }

      if (st === 0xff) {
        const mtype = bytes[p++];
        let mlen;
        [mlen, p] = readVLQ(p);
        if (mtype === 0x51 && mlen === 3) {
          const us = (bytes[p] << 16) | (bytes[p + 1] << 8) | bytes[p + 2];
          tempos.push({ tick, us });
        }
        p += mlen;
      } else if (st === 0xf0 || st === 0xf7) {
        let slen;
        [slen, p] = readVLQ(p);
        p += slen;
      } else {
        const cmd = st & 0xf0;
        const ch = st & 0x0f;
        if (cmd === 0xc0 || cmd === 0xd0) {
          p += 1;
        } else {
          const d1 = bytes[p++];
          const d2 = bytes[p++];
          const key = `${ch}:${d1}`;
          if (cmd === 0x90 && d2 > 0) {
            if (active.has(key)) {
              const prev = active.get(key);
              rawNotes.push({ startTick: prev.startTick, endTick: tick, trackIdx: ti, midi: d1, vel: prev.vel });
            }
            active.set(key, { startTick: tick, vel: d2 });
          } else if (cmd === 0x80 || (cmd === 0x90 && d2 === 0)) {
            if (active.has(key)) {
              const prev = active.get(key);
              rawNotes.push({ startTick: prev.startTick, endTick: Math.max(tick, prev.startTick + 10), trackIdx: ti, midi: d1, vel: prev.vel });
              active.delete(key);
            }
          }
        }
      }
    }
    // Close any unclosed notes at track end
    for (const [key, prev] of active.entries()) {
      const midi = Number(key.split(':')[1]);
      rawNotes.push({ startTick: prev.startTick, endTick: Math.max(tick, prev.startTick + 60), trackIdx: ti, midi, vel: prev.vel });
    }
    pos = tend;
  }

  // Build sorted tempo map for exact tick -> seconds conversion
  tempos.sort((a, b) => a.tick - b.tick);
  const tempoSegs = [];
  if (tempos.length === 0 || tempos[0].tick > 0) {
    tempoSegs.push({ tick: 0, sec: 0, us: 500000 });
  }
  for (const tp of tempos) {
    if (tempoSegs.length === 0) {
      tempoSegs.push({ tick: tp.tick, sec: 0, us: tp.us });
    } else {
      const prev = tempoSegs[tempoSegs.length - 1];
      const sec = prev.sec + ((tp.tick - prev.tick) / division) * (prev.us / 1e6);
      if (tp.tick === prev.tick) {
        prev.us = tp.us;
      } else {
        tempoSegs.push({ tick: tp.tick, sec, us: tp.us });
      }
    }
  }

  const tickToSec = (tk) => {
    // Binary search segment
    let lo = 0;
    let hi = tempoSegs.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (tempoSegs[mid].tick <= tk) lo = mid;
      else hi = mid - 1;
    }
    const seg = tempoSegs[lo];
    return seg.sec + ((tk - seg.tick) / division) * (seg.us / 1e6);
  };

  // Route notes to exact Organ Divisions, clamp to physical compass, and apply virtuoso organist articulation!
  const notes = [];
  for (const rn of rawNotes) {
    const div = trackRoutes[rn.trackIdx];
    if (!div) continue; // Skip artificial octave-doubling tracks!

    let midi = rn.midi;
    // Keep within authentic physical compass of our 3 manuals (36..96) & 32-key pedalboard (36..67)
    if (div === 'PED') {
      while (midi < 36) midi += 12;
      while (midi > 67) midi -= 12;
    } else {
      while (midi < 36) midi += 12;
      while (midi > 96) midi -= 12;
    }

    const s = tickToSec(rn.startTick);
    let e = tickToSec(rn.endTick);
    const dur = e - s;

    // Authentic Organist Articulation Shaping!
    if (style === 'frenchToccata') {
      if (div !== 'PED' && dur < 0.28) {
        // Razor-crisp French staccato on rapid 16th-note toccata sparkles (Gigout/Widor style!)
        e = s + Math.max(0.055, dur * 0.72);
      } else if (dur < 0.85) {
        e = s + Math.max(0.07, dur * 0.90);
      }
    } else if (style === 'baroque') {
      if (dur < 0.24) {
        // Detached Baroque articulation so every 16th-note runs crystal clear inside a 6s cathedral reverb!
        e = s + Math.max(0.055, dur * 0.84);
      } else if (dur < 0.65) {
        e = s + Math.max(0.07, dur * 0.91);
      }
    } else {
      // Romantic symphonic legato (slight breath only)
      if (dur < 0.5) e = s + Math.max(0.06, dur * 0.95);
    }

    notes.push({ start: s, end: e, div, midi, vel: Math.max(92, Math.min(122, rn.vel)) });
  }

  // Enforce clean re-articulation breath before repeated identical notes on the same division!
  notes.sort((a, b) => a.start - b.start || a.midi - b.midi);
  const lastByKey = new Map();
  for (const n of notes) {
    const k = `${n.div}:${n.midi}`;
    const prev = lastByKey.get(k);
    if (prev && prev.end > n.start - 0.032) {
      prev.end = Math.max(prev.start + 0.035, n.start - 0.032);
    }
    lastByKey.set(k, n);
  }

  // Trim any leading dead silence > 0.3s so music begins with immediate grandeur!
  const firstStart = notes.length > 0 ? notes[0].start : 0;
  if (firstStart > 0.25) {
    const shift = firstStart - 0.15;
    for (const n of notes) {
      n.start -= shift;
      n.end -= shift;
    }
  }
  const duration = notes.reduce((mx, n) => Math.max(mx, n.end), 0);
  return { notes, duration };
}

export class MidiScorePlayer {
  constructor(callbacks) {
    // callbacks: { pressKey, releaseKey, applyPreset, setStopsDirect, setSwell }
    this.cb = callbacks;
    this.cache = new Map(); // pieceId -> { piece, notes, duration }

    this.currentPiece = null;
    this.notes = [];
    this.duration = 0;
    this.currentTime = 0;
    this.speed = 1.0; // User multiplier: 0.25x .. 2.00x
    this.playing = false;
    this.paused = false;
    this.loop = false;

    this.nextNoteIdx = 0;
    this.activeNotes = []; // currently held { end, div, midi }
    this.appliedCues = new Set();

    this.onStateChange = null;
  }

  async loadPiece(pieceId) {
    if (this.cache.has(pieceId)) return this.cache.get(pieceId);
    const piece = CONCERT_REPERTOIRE.find((p) => p.id === pieceId);
    if (!piece) throw new Error(`Unknown piece: ${pieceId}`);

    const allNotes = [];
    let offsetSec = 0;

    for (let fi = 0; fi < piece.files.length; fi++) {
      const res = await fetch(piece.files[fi]);
      if (!res.ok) throw new Error(`Failed to fetch ${piece.files[fi]} (${res.status})`);
      const buf = await res.arrayBuffer();
      const routes = piece.perFileRoutes ? piece.perFileRoutes[fi] : piece.trackRoutes;
      const parsed = parseMidiArrayBuffer(buf, routes, piece.style);

      // Apply musical concert pacing baseline so every piece sounds natural & virtuosic at 1.00x!
      const baseScale = piece.defaultTempoScale || 1.0;
      for (const n of parsed.notes) {
        allNotes.push({
          start: offsetSec + n.start / baseScale,
          end: offsetSec + n.end / baseScale,
          div: n.div,
          midi: n.midi,
          vel: n.vel,
        });
      }
      offsetSec += parsed.duration / baseScale + 2.2; // 2.2s cathedral breath between movements!
    }

    allNotes.sort((a, b) => a.start - b.start);
    const totalDur = allNotes.reduce((mx, n) => Math.max(mx, n.end), 0);
    const entry = { piece, notes: allNotes, duration: totalDur };
    this.cache.set(pieceId, entry);
    return entry;
  }

  async play(pieceId) {
    this.stop(false);
    const entry = await this.loadPiece(pieceId);
    this.currentPiece = entry.piece;
    this.notes = entry.notes;
    this.duration = entry.duration;
    this.currentTime = 0;
    this.nextNoteIdx = 0;
    this.activeNotes = [];
    this.appliedCues.clear();
    this.playing = true;
    this.paused = false;

    if (this.currentPiece.initialPreset && this.cb.applyPreset) {
      this.cb.applyPreset(this.currentPiece.initialPreset);
    }
    this._checkCues(0);
    if (this.onStateChange) this.onStateChange();
  }

  togglePause() {
    if (!this.currentPiece) return;
    if (!this.playing) {
      this.playing = true;
      this.paused = false;
    } else if (this.paused) {
      this.paused = false;
    } else {
      this.paused = true;
      this._releaseActiveNotes();
    }
    if (this.onStateChange) this.onStateChange();
  }

  setSpeed(val) {
    this.speed = Math.max(0.25, Math.min(2.0, Number(val) || 1.0));
    if (this.onStateChange) this.onStateChange();
  }

  seek(timeSec) {
    if (!this.currentPiece) return;
    this._releaseActiveNotes();
    this.currentTime = Math.max(0, Math.min(this.duration, timeSec));
    // Binary search nextNoteIdx cleanly
    let lo = 0;
    let hi = this.notes.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.notes[mid].start < this.currentTime) lo = mid + 1;
      else hi = mid;
    }
    this.nextNoteIdx = lo;
    // Re-evaluate most recent registration cue before currentTime
    this.appliedCues.clear();
    const frac = this.duration > 0 ? this.currentTime / this.duration : 0;
    let lastCueIdx = -1;
    (this.currentPiece.cues || []).forEach((c, idx) => {
      if (c.at <= frac) {
        this.appliedCues.add(idx);
        lastCueIdx = idx;
      }
    });
    if (lastCueIdx >= 0) this._applyCue(this.currentPiece.cues[lastCueIdx]);
    if (this.onStateChange) this.onStateChange();
  }

  stop(notify = true) {
    this._releaseActiveNotes();
    this.playing = false;
    this.paused = false;
    this.currentTime = 0;
    this.nextNoteIdx = 0;
    this.appliedCues.clear();
    if (notify && this.onStateChange) this.onStateChange();
  }

  _releaseActiveNotes() {
    for (const an of this.activeNotes) {
      this.cb.releaseKey(an.div, an.midi);
    }
    this.activeNotes = [];
  }

  _applyCue(cue) {
    if (!cue) return;
    if (cue.preset && this.cb.applyPreset) {
      this.cb.applyPreset(cue.preset);
    } else if (cue.stops && this.cb.setStopsDirect) {
      this.cb.setStopsDirect(cue.stops, cue.couplers);
    }
    if (cue.swell !== undefined && this.cb.setSwell) {
      this.cb.setSwell(cue.swell);
    }
  }

  _checkCues(frac) {
    const cues = this.currentPiece?.cues;
    if (!cues) return;
    for (let i = 0; i < cues.length; i++) {
      if (!this.appliedCues.has(i) && frac >= cues[i].at) {
        this.appliedCues.add(i);
        this._applyCue(cues[i]);
      }
    }
  }

  update(dt) {
    if (!this.playing || this.paused || !this.currentPiece) return;

    // Advance musical timeline smoothly scaled by user speed (0.25x .. 2.00x)!
    this.currentTime += dt * this.speed;

    // 1. Release finished notes first (prevents overlapping clicks on repeated pitches!)
    for (let i = this.activeNotes.length - 1; i >= 0; i--) {
      if (this.activeNotes[i].end <= this.currentTime) {
        const an = this.activeNotes[i];
        this.cb.releaseKey(an.div, an.midi);
        this.activeNotes.splice(i, 1);
      }
    }

    // 2. Trigger all notes whose start time has arrived!
    while (this.nextNoteIdx < this.notes.length && this.notes[this.nextNoteIdx].start <= this.currentTime) {
      const n = this.notes[this.nextNoteIdx++];
      if (n.end > this.currentTime + 0.01) {
        this.cb.pressKey(n.div, n.midi, n.vel);
        this.activeNotes.push({ end: n.end, div: n.div, midi: n.midi });
      }
    }

    // 3. Apply concert registration & Swell Box cues smoothly
    if (this.duration > 0) {
      this._checkCues(this.currentTime / this.duration);
    }

    // 4. End of piece (or loop)
    if (this.currentTime >= this.duration + 0.6) {
      if (this.loop) {
        this.seek(0);
      } else {
        this.stop(true);
      }
    }
  }
}

export function formatTimeMMSS(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
}
