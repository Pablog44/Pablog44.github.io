/**
 * PracticeStudio — Conservatory Pipe Organ Virtuoso Training & Interactive Wait-for-Note Coach
 * 8 Authentic Pipe Organ Pedagogy Exercises (Pedalboard AGO technique, Bach Pedal-Exercitium,
 * Baroque Finger Articulation, Bach Ornaments & Trills, 3-Manual Trio Independence,
 * French Toccata Alternating Staccato, Cathedral Legato Finger Substitution, Gothic Cadences).
 *
 * Two Modes:
 *  1) ▶ Demostración Virtuosa: Plays with exact conservatory articulation, speed (0.25x..2.00x), loop & metronome!
 *  2) 🎓 Práctica Guiada ("Espérame"): Highlights exact target key(s) in Emerald Green on BOTH the 3D Organ
 *     and On-Screen Keyboard, shows exact fingering/footing hints, waits for the player to press the exact notes,
 *     and tracks live Accuracy (%), Streak, and Step Progress!
 */

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export function midiToName(m) {
  return `${NOTE_NAMES[m % 12]}${Math.floor(m / 12) - 1}`;
}

function makeStepsFromPattern(pattern, bpm, articulation = 0.85) {
  // pattern entries: { beat, dur, notes: [{ div, midi, hint }] }
  const secPerBeat = 60.0 / bpm;
  const steps = [];
  for (const item of pattern) {
    steps.push({
      start: item.beat * secPerBeat,
      end: (item.beat + item.dur * articulation) * secPerBeat,
      beat: item.beat,
      durBeats: item.dur,
      notes: item.notes,
      hint: item.hint || '',
    });
  }
  const duration = steps.reduce((mx, s) => Math.max(mx, s.end), 0) + secPerBeat * 0.5;
  return { steps, duration, bpm };
}

function buildExercises() {
  const list = [];

  // 1. PEDALERO 1 — Alternancia Pie Izquierdo / Derecho (Escala Do Mayor + Regreso)
  {
    const scale = [36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 53, 52, 50, 48, 47, 45, 43, 41, 40, 38, 36];
    const pat = scale.map((m, i) => ({
      beat: i * 1.0,
      dur: i === scale.length - 1 ? 2.5 : 0.92,
      notes: [{ div: 'PED', midi: m }],
      hint: i % 2 === 0 ? 'Pie Izq. (Punta) — Alternancia limpia' : 'Pie Der. (Punta) — Rodillas juntas',
    }));
    list.push({
      id: 'ex_pedal_scale',
      title: '1. 🦶 Pedalero AGO — Alternancia Pie Izq./Der.',
      level: 'Básico · Pedalero',
      preset: 'pleinJeu',
      camera: 'console',
      manualFocus: 'PED',
      description: 'Escala de Do Mayor en pedalero cóncavo alternando punta izquierda y derecha con precisión de órgano de concierto.',
      ...makeStepsFromPattern(pat, 96, 0.88),
    });
  }

  // 2. PEDALERO 2 — Bach Pedal-Exercitium BWV 598 (Arpegios y Saltos Virtuosos 32')
  {
    const notes = [
      38, 41, 45, 50, 45, 41, 38, 45,
      46, 50, 53, 58, 53, 50, 46, 53,
      43, 46, 50, 55, 50, 46, 43, 50,
      45, 49, 52, 57, 55, 52, 49, 45,
      38, 50, 45, 41, 38,
    ];
    const pat = notes.map((m, i) => ({
      beat: i * 0.5,
      dur: i === notes.length - 1 ? 3.0 : 0.48,
      notes: [{ div: 'PED', midi: m }],
      hint: i % 4 === 0 ? 'Pie Izq. (Punta) — Acento rítmico' : i % 2 === 1 ? 'Pie Der. (Punta/Talón)' : 'Pie Izq. — Movimiento ágil',
    }));
    list.push({
      id: 'ex_pedal_virtuoso',
      title: '2. 🦶 Pedal-Exercitium Virtuoso (Estilo Bach BWV 598)',
      level: 'Virtuoso · Solo Pedalero 32\'',
      preset: 'bachToccata',
      camera: 'console',
      manualFocus: 'PED',
      description: 'Arpegios en Re menor y saltos de octava rápidos al estilo del célebre Pedal-Exercitium de J.S. Bach.',
      ...makeStepsFromPattern(pat, 116, 0.84),
    });
  }

  // 3. AGILIDAD BARROCA — Independencia de Dedos (Articulación Organística Precisa)
  {
    const motif = [0, 4, 5, 7, 9, 7, 5, 4]; // Classic Hanon #1 intervals
    const cMaj = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84];
    const pat = [];
    let b = 0;
    for (let deg = 0; deg < 6; deg++) {
      const seq = [0, 2, 3, 4, 5, 4, 3, 2];
      const fingers = ['1', '2', '3', '4', '5', '4', '3', '2'];
      seq.forEach((off, idx) => {
        const m = cMaj[deg + off];
        pat.push({
          beat: b,
          dur: 0.25,
          notes: [{ div: 'GO', midi: m }, { div: 'GO', midi: m - 12 }],
          hint: `Manos juntas en octava · Dedo MD ${fingers[idx]} · Articulación Barroca nítida`,
        });
        b += 0.25;
      });
    }
    pat.push({ beat: b, dur: 2.0, notes: [{ div: 'GO', midi: 60 }, { div: 'GO', midi: 72 }], hint: 'Resolución final limpia' });
    list.push({
      id: 'ex_baroque_agility',
      title: '3. 🎹 Agilidad Barroca — Independencia en Octavas',
      level: 'Intermedio · Grand-Orgue',
      preset: 'pleinJeu',
      camera: 'console',
      manualFocus: 'GO',
      description: 'Semicorcheas articuladas con precisión quirúrgica para claridad cristalina dentro de la reverberación de 6 segundos.',
      ...makeStepsFromPattern(pat, 100, 0.80),
    });
  }

  // 4. ORNAMENTOS BARROCOS — Mordentes, Trinos y Cadencias (Técnica Bach BWV 565)
  {
    const pat = [
      // Mordente superior estilo BWV 565
      { beat: 0.0, dur: 0.25, notes: [{ div: 'GO', midi: 81 }], hint: 'Mordente Bach: A5 (Dedo 4)' },
      { beat: 0.25, dur: 0.25, notes: [{ div: 'GO', midi: 79 }], hint: 'Nota auxiliar inferior: G5 (Dedo 3)' },
      { beat: 0.5, dur: 1.5, notes: [{ div: 'GO', midi: 81 }], hint: 'Sostener A5 (Dedo 4)' },
      // Trino barroco completo con Nachschlag sobre E5 -> F5 -> E5 -> D5 -> E5 -> F5 -> D5 -> E5 -> F5!
      { beat: 2.25, dur: 0.25, notes: [{ div: 'GO', midi: 77 }], hint: 'Trino Barroco (empieza en nota superior F5)' },
      { beat: 2.50, dur: 0.25, notes: [{ div: 'GO', midi: 76 }], hint: 'E5 (Dedo 2)' },
      { beat: 2.75, dur: 0.25, notes: [{ div: 'GO', midi: 77 }], hint: 'F5 (Dedo 3)' },
      { beat: 3.00, dur: 0.25, notes: [{ div: 'GO', midi: 76 }], hint: 'E5 (Dedo 2)' },
      { beat: 3.25, dur: 0.25, notes: [{ div: 'GO', midi: 77 }], hint: 'F5 (Dedo 3)' },
      { beat: 3.50, dur: 0.25, notes: [{ div: 'GO', midi: 76 }], hint: 'E5 (Dedo 2)' },
      { beat: 3.75, dur: 0.25, notes: [{ div: 'GO', midi: 74 }], hint: 'Nachschlag: D5 (Dedo 1)' },
      { beat: 4.00, dur: 0.25, notes: [{ div: 'GO', midi: 76 }], hint: 'Resolución ascendente: E5 (Dedo 2)' },
      { beat: 4.25, dur: 1.5, notes: [{ div: 'GO', midi: 74 }, { div: 'PED', midi: 38 }], hint: 'Cadencia Re menor + Pedal Re1' },
      // Trino cadencial en La mayor -> Re mayor Picarda
      { beat: 6.0, dur: 0.25, notes: [{ div: 'GO', midi: 74 }], hint: 'Trino cadencial: D5 (nota superior)' },
      { beat: 6.25, dur: 0.25, notes: [{ div: 'GO', midi: 73 }], hint: 'C#5 (Dedo 2)' },
      { beat: 6.50, dur: 0.25, notes: [{ div: 'GO', midi: 74 }], hint: 'D5 (Dedo 3)' },
      { beat: 6.75, dur: 0.25, notes: [{ div: 'GO', midi: 73 }], hint: 'C#5 (Dedo 2)' },
      { beat: 7.00, dur: 0.25, notes: [{ div: 'GO', midi: 71 }], hint: 'Nachschlag B4' },
      { beat: 7.25, dur: 0.25, notes: [{ div: 'GO', midi: 73 }], hint: 'C#5 sensible' },
      { beat: 7.50, dur: 2.5, notes: [{ div: 'GO', midi: 74 }, { div: 'GO', midi: 66 }, { div: 'GO', midi: 69 }, { div: 'PED', midi: 38 }], hint: 'Acorde final Re Mayor + Pedal 32\'' },
    ];
    list.push({
      id: 'ex_ornaments',
      title: '4. 🎹 Trinos, Mordentes y Ornamentos (Estilo Bach)',
      level: 'Intermedio · Ornamentación',
      preset: 'bachToccata',
      camera: 'console',
      manualFocus: 'GO',
      description: 'Domina el mordente icónico y el trino barroco auténtico comenzando en la auxiliar superior con resolución Nachschlag.',
      ...makeStepsFromPattern(pat, 96, 0.88),
    });
  }

  // 5. TRÍO DE BACH — Independencia Total de 3 Extremidades (Récit + Positif + Pedalero!)
  {
    // 4-bar contrapuntal Bach Trio study in C major across 3 separate divisions!
    const rh = [72, 74, 76, 77, 79, 76, 74, 72, 74, 77, 76, 74, 72, 71, 72, 76, 72];
    const lh = [64, 62, 60, 62, 64, 67, 65, 64, 62, 60, 59, 62, 64, 62, 60, 64, 60];
    const pd = [48, 48, 45, 45, 43, 43, 41, 41, 43, 43, 47, 47, 48, 43, 48, 48, 36];
    const pat = rh.map((r, i) => ({
      beat: i * 0.5,
      dur: i === rh.length - 1 ? 2.5 : 0.48,
      notes: [
        { div: 'REC', midi: r },
        { div: 'POS', midi: lh[i] },
        ...(i % 2 === 0 || i === rh.length - 1 ? [{ div: 'PED', midi: pd[i] }] : []),
      ],
      hint: `Trío 3 Divisiones: MD Récit (${midiToName(r)}) · MI Positif (${midiToName(lh[i])})${i % 2 === 0 ? ` · Pedal (${midiToName(pd[i])})` : ''}`,
    }));
    list.push({
      id: 'ex_trio_independence',
      title: '5. 🎹+🦶 Coordinación en Trío (3 Teclados Independientes)',
      level: 'Avanzado · Récit + Positif + Pédale',
      preset: 'cromorneSolo',
      camera: 'console',
      manualFocus: 'REC',
      description: 'La prueba suprema del organista: mano derecha en Récit, izquierda en Positif y bajo independiente en Pedalero.',
      ...makeStepsFromPattern(pat, 84, 0.88),
    });
  }

  // 6. TÉCNICA FRANCESA DE TOCATA — Staccato Rápido Alternado (Estilo Widor / Gigout)
  {
    const chords = [
      { ped: 41, rh: [69, 72, 77, 81], lh: [57, 60, 65] }, // F Major
      { ped: 45, rh: [69, 72, 76, 81], lh: [57, 60, 64] }, // A Minor
      { ped: 46, rh: [70, 74, 77, 82], lh: [58, 62, 65] }, // Bb Major
      { ped: 48, rh: [72, 76, 79, 84], lh: [60, 64, 67] }, // C Major
    ];
    const pat = [];
    let b = 0;
    for (const c of chords) {
      for (let rep = 0; rep < 2; rep++) {
        // Rapid alternating 16th-note staccato fireworks over thunderous pedal!
        pat.push({
          beat: b,
          dur: 0.25,
          notes: [{ div: 'GO', midi: c.rh[3] }, { div: 'GO', midi: c.rh[0] }, ...(rep === 0 ? [{ div: 'PED', midi: c.ped }] : [])],
          hint: 'Staccato francés seco (muñeca suelta) + Pedal 32\' sostenido',
        });
        pat.push({
          beat: b + 0.25,
          dur: 0.25,
          notes: [{ div: 'GO', midi: c.rh[1] }, { div: 'GO', midi: c.rh[2] }],
          hint: 'Alternancia rápida (sin ligar)',
        });
        pat.push({
          beat: b + 0.50,
          dur: 0.25,
          notes: [{ div: 'POS', midi: c.lh[0] }, { div: 'POS', midi: c.lh[2] }],
          hint: 'Respuesta ágil de mano izquierda',
        });
        pat.push({
          beat: b + 0.75,
          dur: 0.25,
          notes: [{ div: 'GO', midi: c.rh[2] }, { div: 'GO', midi: c.rh[3] }],
          hint: 'Impulso brillante hacia el siguiente pulso',
        });
        b += 1.0;
      }
    }
    pat.push({
      beat: b,
      dur: 3.0,
      notes: [{ div: 'GO', midi: 65 }, { div: 'GO', midi: 69 }, { div: 'GO', midi: 72 }, { div: 'GO', midi: 77 }, { div: 'PED', midi: 41 }],
      hint: 'Acorde Tutti de Catedral en Fa Mayor',
    });
    list.push({
      id: 'ex_french_toccata',
      title: '6. ⚡ Técnica de Tocata Francesa (Staccato Widor/Gigout)',
      level: 'Virtuoso · Staccato Rápido',
      preset: 'tutti',
      camera: 'console',
      manualFocus: 'GO',
      description: 'Ejercita la chispa rítmica de las grandes tocatas románticas francesas: muñeca flexible y staccato exacto al 72%.',
      ...makeStepsFromPattern(pat, 118, 0.72),
    });
  }

  // 7. SUSTITUCIÓN DE DEDOS Y LEGATO DE CATEDRAL (Coral Romántico Expresivo)
  {
    const chorale = [
      { notes: [60, 64, 67, 72], ped: 48, hint: 'I (Do M) — Sustituir 5→4 en soprano sin cortar sonido' },
      { notes: [60, 65, 69, 72], ped: 41, hint: 'IV (Fa M) — Mantener Do común ligado (legato perfecto)' },
      { notes: [59, 62, 67, 74], ped: 43, hint: 'V (Sol M) — Enlace suave de voces internas' },
      { notes: [60, 64, 69, 76], ped: 45, hint: 'vi (La m) — Abrir Caja Expresiva (crescendo)' },
      { notes: [62, 65, 69, 74], ped: 38, hint: 'ii (Re m) — Legato absoluto en pedal' },
      { notes: [59, 62, 65, 71], ped: 43, hint: 'V7 (Sol 7) — Tensión armónica cálida' },
      { notes: [60, 64, 67, 72], ped: 36, hint: 'I (Do M) — Resolución serena con 32\' suave' },
    ];
    const pat = chorale.map((ch, i) => ({
      beat: i * 2.0,
      dur: i === chorale.length - 1 ? 3.5 : 2.0,
      notes: [...ch.notes.map((m) => ({ div: 'REC', midi: m })), { div: 'PED', midi: ch.ped }],
      hint: ch.hint,
    }));
    list.push({
      id: 'ex_legato_substitution',
      title: '7. 🔄 Sustitución de Dedos y Legato Romántico',
      level: 'Intermedio · Récit Expressif',
      preset: 'meditation',
      camera: 'console',
      manualFocus: 'REC',
      description: 'Coral legato sin pedal de sustain (como en un órgano real): enlaza cada acorde sustituyendo dedos sin cortes.',
      ...makeStepsFromPattern(pat, 68, 0.98),
    });
  }

  // 8. CADENCIAS GÓTICAS Y PROGRESIONES DE IMPROVISACIÓN (Re menor -> Fa -> Sib -> La7 -> Re M)
  {
    const prog = [
      { notes: [50, 57, 62, 65, 69], ped: 38, hint: 'i (Re menor) — Planta solemne de catedral' },
      { notes: [53, 57, 60, 65, 69], ped: 41, hint: 'III (Fa Mayor) — Apertura luminosa' },
      { notes: [50, 58, 62, 65, 70], ped: 46, hint: 'VI (Si bemol M) — Pleno calor romántico' },
      { notes: [52, 55, 61, 67, 70], ped: 43, hint: 'vii°7/V (Sol# dism) — Clímax dramático gótico' },
      { notes: [52, 57, 61, 64, 69], ped: 45, hint: 'V (La Mayor) — Dominante triunfal con Trompette' },
      { notes: [50, 57, 62, 66, 74], ped: 38, hint: 'I (Re Mayor — Tercera de Picarda) · Final majestuoso' },
    ];
    const pat = prog.map((p, i) => ({
      beat: i * 2.0,
      dur: i === prog.length - 1 ? 4.0 : 1.95,
      notes: [...p.notes.map((m) => ({ div: 'GO', midi: m })), { div: 'PED', midi: p.ped }],
      hint: p.hint,
    }));
    list.push({
      id: 'ex_gothic_cadences',
      title: '8. 🏛️ Improvisación — Cadencias Góticas de Catedral',
      level: 'Básico / Intermedio · Armonía',
      preset: 'chamade',
      camera: 'console',
      manualFocus: 'GO',
      description: 'Domina las progresiones armónicas solemnes con Tercera de Picarda que hacen resonar las bóvedas góticas.',
      ...makeStepsFromPattern(pat, 76, 0.95),
    });
  }

  return list;
}

export const PRACTICE_EXERCISES = buildExercises();

export class PracticeStudio {
  constructor(callbacks) {
    // callbacks: { pressKey, releaseKey, applyPreset, setGuidedKeys, getAudioCtx, selectManual }
    this.cb = callbacks;
    this.activeExercise = null;
    this.mode = null; // 'demo' | 'wait' | null

    // Demo playback state
    this.time = 0;
    this.speed = 1.0;
    this.loop = true;
    this.metronomeEnabled = true;
    this.nextStepIdx = 0;
    this.lastMetronomeBeat = -1;
    this.heldDemoNotes = [];

    // Wait-for-Note Coaching state
    this.waitStepIdx = 0;
    this.waitMatchedNotes = new Set(); // matched `${div}:${midi}` in current step
    this.correctHits = 0;
    this.wrongHits = 0;
    this.streak = 0;
    this.completed = false;

    this.onStateChange = null;
  }

  startDemo(exerciseId) {
    this.stop(false);
    const ex = PRACTICE_EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;
    this.activeExercise = ex;
    this.mode = 'demo';
    this.time = 0;
    this.nextStepIdx = 0;
    this.lastMetronomeBeat = -1;
    this.heldDemoNotes = [];
    this.completed = false;
    if (ex.preset && this.cb.applyPreset) this.cb.applyPreset(ex.preset);
    if (ex.manualFocus && this.cb.selectManual) this.cb.selectManual(ex.manualFocus);
    this.cb.setGuidedKeys([]);
    if (this.onStateChange) this.onStateChange();
  }

  startWaitPractice(exerciseId) {
    this.stop(false);
    const ex = PRACTICE_EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;
    this.activeExercise = ex;
    this.mode = 'wait';
    this.waitStepIdx = 0;
    this.waitMatchedNotes.clear();
    this.correctHits = 0;
    this.wrongHits = 0;
    this.streak = 0;
    this.completed = false;
    if (ex.preset && this.cb.applyPreset) this.cb.applyPreset(ex.preset);
    if (ex.manualFocus && this.cb.selectManual) this.cb.selectManual(ex.manualFocus);
    this._highlightCurrentWaitStep();
    if (this.onStateChange) this.onStateChange();
  }

  setSpeed(v) {
    this.speed = Math.max(0.25, Math.min(2.0, Number(v) || 1.0));
    if (this.onStateChange) this.onStateChange();
  }

  setLoop(enabled) {
    this.loop = Boolean(enabled);
    if (this.onStateChange) this.onStateChange();
  }

  setMetronome(enabled) {
    this.metronomeEnabled = Boolean(enabled);
    if (this.onStateChange) this.onStateChange();
  }

  stop(notify = true) {
    for (const h of this.heldDemoNotes) {
      this.cb.releaseKey(h.div, h.midi);
    }
    this.heldDemoNotes = [];
    this.mode = null;
    this.activeExercise = null;
    this.completed = false;
    this.cb.setGuidedKeys([]);
    if (notify && this.onStateChange) this.onStateChange();
  }

  _highlightCurrentWaitStep() {
    if (!this.activeExercise || this.mode !== 'wait') {
      this.cb.setGuidedKeys([]);
      return;
    }
    const step = this.activeExercise.steps[this.waitStepIdx];
    if (!step) {
      this.cb.setGuidedKeys([]);
      return;
    }
    const remaining = step.notes.filter((n) => !this.waitMatchedNotes.has(`${n.div}:${n.midi}`));
    this.cb.setGuidedKeys(remaining);
  }

  /**
   * Called whenever the user presses a key (PC Keyboard, Mouse, Mobile Touch, MIDI, or VR Hands!)
   */
  onUserNotePressed(div, midi) {
    if (this.mode !== 'wait' || !this.activeExercise || this.completed) return;
    const step = this.activeExercise.steps[this.waitStepIdx];
    if (!step) return;

    // Match either exact division+note OR exact note pitch (friendly for 1-keyboard PC/Mobile users practicing multi-manual chords!)
    const exactMatch = step.notes.find((n) => n.div === div && n.midi === midi);
    const pitchMatch = exactMatch || step.notes.find((n) => n.midi === midi && !this.waitMatchedNotes.has(`${n.div}:${n.midi}`));

    if (pitchMatch) {
      const keyStr = `${pitchMatch.div}:${pitchMatch.midi}`;
      if (!this.waitMatchedNotes.has(keyStr)) {
        this.waitMatchedNotes.add(keyStr);
        this.correctHits += 1;
        this.streak += 1;
      }
      // Check if ALL notes of the current chord/step have been hit!
      const allDone = step.notes.every((n) => this.waitMatchedNotes.has(`${n.div}:${n.midi}`));
      if (allDone) {
        this.waitStepIdx += 1;
        this.waitMatchedNotes.clear();
        if (this.waitStepIdx >= this.activeExercise.steps.length) {
          this.completed = true;
          this.cb.setGuidedKeys([]);
        } else {
          this._highlightCurrentWaitStep();
        }
      } else {
        this._highlightCurrentWaitStep();
      }
    } else {
      this.wrongHits += 1;
      this.streak = 0;
    }
    if (this.onStateChange) this.onStateChange();
  }

  _playMetronomeClick(accent) {
    if (!this.metronomeEnabled || !this.cb.getAudioCtx) return;
    const ctx = this.cb.getAudioCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1320 : 880, now);
    g.gain.setValueAtTime(accent ? 0.08 : 0.045, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  getCoachSummary() {
    if (!this.activeExercise) return null;
    const total = this.activeExercise.steps.length;
    const totalAttempts = this.correctHits + this.wrongHits;
    const accuracy = totalAttempts > 0 ? Math.round((this.correctHits / totalAttempts) * 100) : 100;
    const step = this.mode === 'wait' ? this.activeExercise.steps[this.waitStepIdx] : this.activeExercise.steps[Math.max(0, this.nextStepIdx - 1)];
    return {
      exercise: this.activeExercise,
      mode: this.mode,
      stepIdx: this.mode === 'wait' ? this.waitStepIdx : Math.min(total, this.nextStepIdx),
      totalSteps: total,
      accuracy,
      streak: this.streak,
      completed: this.completed,
      currentNotes: step ? step.notes.map((n) => `${n.div}:${midiToName(n.midi)}`).join(' + ') : '',
      hint: step ? step.hint : '',
    };
  }

  update(dt) {
    if (this.mode !== 'demo' || !this.activeExercise) return;
    const ex = this.activeExercise;
    this.time += dt * this.speed;

    // Optional crisp Woodblock Metronome synced to exercise BPM!
    const beatNum = Math.floor(this.time / (60.0 / ex.bpm));
    if (beatNum !== this.lastMetronomeBeat && beatNum >= 0) {
      this.lastMetronomeBeat = beatNum;
      this._playMetronomeClick(beatNum % 4 === 0);
    }

    // Release finished demo notes
    for (let i = this.heldDemoNotes.length - 1; i >= 0; i--) {
      if (this.heldDemoNotes[i].end <= this.time) {
        const h = this.heldDemoNotes[i];
        this.cb.releaseKey(h.div, h.midi);
        this.heldDemoNotes.splice(i, 1);
      }
    }

    // Trigger due steps
    while (this.nextStepIdx < ex.steps.length && ex.steps[this.nextStepIdx].start <= this.time) {
      const st = ex.steps[this.nextStepIdx++];
      for (const n of st.notes) {
        this.cb.pressKey(n.div, n.midi, 112);
        this.heldDemoNotes.push({ end: st.end, div: n.div, midi: n.midi });
      }
      if (this.onStateChange) this.onStateChange();
    }

    if (this.time >= ex.duration) {
      if (this.loop) {
        for (const h of this.heldDemoNotes) this.cb.releaseKey(h.div, h.midi);
        this.heldDemoNotes = [];
        this.time = 0;
        this.nextStepIdx = 0;
        this.lastMetronomeBeat = -1;
      } else {
        this.stop(true);
      }
    }
  }
}
