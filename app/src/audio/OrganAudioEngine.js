/**
 * OrganAudioEngine — Real Cathedral Pipe Organ Sound Engine
 * Powered by `spessasynth_lib` (AudioWorklet SoundFont2 engine) + `jeux14.sf2`
 * (Jeux d'Orgues 1.4 — the world's most famous free French cathedral pipe organ sample library, 204 stops!)
 * + 6.2s physically-modeled Gothic Cathedral Convolution Reverb (`cathedral_ir.wav`)
 * + 3D HRTF Spatial Audio Listener synced with Three.js / WebXR head tracking
 * + 16 independent simultaneous stops across 4 divisions + 3 mechanical couplers + Swell Box expression
 * + Mechanical tracker wood-action micro-foley + Web MIDI API keyboard support!
 */
import { WorkletSynthesizer } from 'spessasynth_lib';
import { Vector3 } from 'three';

export const REGISTRATION_PRESETS = {
  pleinJeu: {
    label: '⛪ Plein Jeu (Barroco)',
    stops: [0, 1, 2, 3, 5, 6, 8, 9, 12],
    couplers: { posToGo: true, recToGo: false, goToPed: true },
    swell: 0.72,
  },
  tutti: {
    label: '👑 Grand Chœur (Tutti)',
    stops: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    couplers: { posToGo: true, recToGo: true, goToPed: true },
    swell: 1.0,
  },
  chamade: {
    label: '🎺 Fanfare Chamade',
    stops: [0, 2, 4, 5, 6, 7, 15],
    couplers: { posToGo: false, recToGo: true, goToPed: true },
    swell: 0.92,
  },
  bachToccata: {
    label: '🎼 Bach Toccata BWV 565',
    stops: [0, 1, 2, 3, 5, 6, 7, 8, 9, 15],
    couplers: { posToGo: true, recToGo: true, goToPed: true },
    swell: 0.85,
  },
  meditation: {
    label: '🕯️ Voix Céleste & Flûtes',
    stops: [1, 5, 9, 12, 14],
    couplers: { posToGo: false, recToGo: true, goToPed: false },
    swell: 0.38,
  },
  cromorneSolo: {
    label: '🎶 Cromorne & Cornet',
    stops: [1, 5, 8, 10, 11, 12],
    couplers: { posToGo: false, recToGo: false, goToPed: false },
    swell: 0.55,
  },
};

export class OrganAudioEngine {
  constructor() {
    this.ctx = null;
    this.synth = null;
    this.ready = false;
    this.initializing = false;
    this.stopsSpec = [];
    this.activeStops = new Set();
    this.couplers = { posToGo: true, recToGo: false, goToPed: true };
    this.swellValue = 0.78; // 0 = closed, 1 = fully open
    this.reverbMix = 0.62;
    this.masterVolume = 0.85;
    this.actionFoleyEnabled = true;

    // Track active ref-counts per MIDI channel + note so couplers never cut off held notes prematurely
    this.channelNoteRef = Array.from({ length: 16 }, () => new Map());
    // Track active manual presses (`div:midi` -> count)
    this.activeKeys = new Map();

    // Web Audio nodes
    this.dryGain = null;
    this.wetGain = null;
    this.convolver = null;
    this.panner = null;
    this.masterGain = null;
    this.compressor = null;
    this.blowerGain = null;

    this.onStateChange = null;
  }

  configureStops(stopsSpec) {
    this.stopsSpec = stopsSpec;
    this.activeStops.clear();
    for (const st of stopsSpec) {
      if (st.defaultOn) this.activeStops.add(st.id);
    }
  }

  async init() {
    if (this.ready) {
      if (this.ctx && this.ctx.state === 'suspended') await this.ctx.resume();
      return;
    }
    if (this.initializing) {
      while (this.initializing) {
        await new Promise((r) => setTimeout(r, 40));
      }
      return;
    }
    this.initializing = true;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx({ latencyHint: 'interactive' });
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      // 1. Load SpessaSynth AudioWorklet processor
      await this.ctx.audioWorklet.addModule('/audio/spessasynth_processor.min.js');
      this.synth = new WorkletSynthesizer(this.ctx, { convolverMode: false });

      // 2. Fetch Jeux d'Orgues 1.4 SF2 & Cathedral Impulse Response in parallel!
      const [sfRes, irRes] = await Promise.all([
        fetch('/audio/jeux14.sf2'),
        fetch('/audio/cathedral_ir.wav'),
      ]);
      if (!sfRes.ok) throw new Error(`Failed to load jeux14.sf2 (${sfRes.status})`);
      const [sfBuf, irBuf] = await Promise.all([sfRes.arrayBuffer(), irRes.arrayBuffer()]);

      await this.synth.soundBankManager.addSoundBank(sfBuf, 'jeux14');
      await this.synth.isReady;

      // 3. Build Master Spatial + Cathedral Convolution Acoustic Graph
      this.dryGain = this.ctx.createGain();
      this.wetGain = this.ctx.createGain();
      this.masterGain = this.ctx.createGain();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -10;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 5;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.18;

      // 3D Spatial Panner placed at the monumental Organ Facade Pipes in Three.js coordinates!
      this.panner = this.ctx.createPanner();
      this.panner.panningModel = 'HRTF';
      this.panner.distanceModel = 'inverse';
      this.panner.refDistance = 5.0;
      this.panner.maxDistance = 80.0;
      this.panner.rolloffFactor = 0.42;
      this.panner.positionX.value = 0.0;
      this.panner.positionY.value = 5.8;
      this.panner.positionZ.value = 0.2;

      // Decode real 6.2s Gothic Cathedral Impulse Response into ConvolverNode
      const decodedIR = await this.ctx.decodeAudioData(irBuf);
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = decodedIR;

      // Route: Synth -> [Dry -> Panner] + [Convolver -> Wet] -> Master -> Compressor -> Out
      this.synth.connect(this.dryGain);
      this.dryGain.connect(this.panner);
      this.panner.connect(this.masterGain);

      this.synth.connect(this.convolver);
      this.convolver.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);

      this._updateGainLevels();
      this._startSubtleWindBlowerAmbience();

      // 4. Configure all 16 MIDI channels (1 dedicated channel per real pipe rank stop!)
      for (let ch = 0; ch < 16; ch++) {
        // Disable GM percussion on Channel 9 so all 16 channels play real Jeux14 organ ranks!
        if (this.synth.midiChannels && this.synth.midiChannels[ch]) {
          this.synth.midiChannels[ch].setDrums(false);
        }
      }
      this._applyAllStopPrograms();
      this.setSwell(this.swellValue);

      this.ready = true;
      this._initWebMIDI();
      if (this.onStateChange) this.onStateChange();
    } catch (err) {
      console.error('OrganAudioEngine init failed:', err);
    } finally {
      this.initializing = false;
    }
  }

  _applyAllStopPrograms() {
    if (!this.synth) return;
    for (const st of this.stopsSpec) {
      const ch = st.id;
      // Bank Select MSB (CC 0), LSB (CC 32), then Program Change
      this.synth.controllerChange(ch, 0, st.bank);
      this.synth.controllerChange(ch, 32, 0);
      this.synth.programChange(ch, st.prog);
      // Disable built-in synth reverb/chorus since we use our true 6.2s Gothic Cathedral Convolver!
      this.synth.controllerChange(ch, 91, 0);
      this.synth.controllerChange(ch, 93, 0);
      // Natural stereo pan distribution across pipe towers (Pedale wide, Positif center, GO rich)
      const pan = st.div === 'PED' ? (ch % 2 === 0 ? 44 : 84) : st.div === 'POS' ? 64 : 58 + (ch % 3) * 6;
      this.synth.controllerChange(ch, 10, pan);
      // Balanced stop volume per rank
      const vol = st.rank === 'GO_Chamade8' || st.rank === 'PED_Bombarde16' ? 108 : st.pitch_ft === 32 ? 112 : 94;
      this.synth.controllerChange(ch, 7, vol);
    }
  }

  _startSubtleWindBlowerAmbience() {
    if (!this.ctx || !this.masterGain) return;
    // Ultra-subtle authentic cathedral organ wind-chest breathing noise (-44 dB)
    const sr = this.ctx.sampleRate;
    const len = sr * 2;
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.03 * w) / 1.03;
      data[i] = last * 1.8;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 185;
    this.blowerGain = this.ctx.createGain();
    this.blowerGain.gain.value = 0.018;
    src.connect(lp);
    lp.connect(this.blowerGain);
    this.blowerGain.connect(this.masterGain);
    src.start();
  }

  _playMechanicalKeyClack(isDown, isPedal) {
    if (!this.actionFoleyEnabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = isPedal ? (isDown ? 72 : 58) : (isDown ? 145 : 115);
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.032);
    g.gain.setValueAtTime(isPedal ? 0.045 : 0.020, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  _updateGainLevels() {
    if (!this.ctx || !this.dryGain) return;
    const now = this.ctx.currentTime;
    this.dryGain.gain.setTargetAtTime(1.0 - this.reverbMix * 0.42, now, 0.03);
    this.wetGain.gain.setTargetAtTime(this.reverbMix * 1.18, now, 0.03);
    this.masterGain.gain.setTargetAtTime(this.masterVolume, now, 0.03);
  }

  setReverbMix(v) {
    this.reverbMix = Math.max(0, Math.min(1, v));
    this._updateGainLevels();
  }

  setMasterVolume(v) {
    this.masterVolume = Math.max(0, Math.min(1.3, v));
    this._updateGainLevels();
  }

  setSwell(v) {
    this.swellValue = Math.max(0, Math.min(1, v));
    if (!this.synth) return;
    // Swell Box modulates Expression (CC11) & Filter Brightness (CC74) on all Récit Expressif stops!
    const expr = Math.round(34 + this.swellValue * 93);
    const bright = Math.round(28 + this.swellValue * 99);
    for (const st of this.stopsSpec) {
      if (st.div === 'REC') {
        this.synth.controllerChange(st.id, 11, expr);
        this.synth.controllerChange(st.id, 74, bright);
      }
    }
  }

  updateSpatialListener(camera) {
    if (!this.ctx || !this.ready) return;
    const listener = this.ctx.listener;
    if (!listener || !listener.positionX) return;
    if (!this._tmpPos) this._tmpPos = new Vector3();
    if (!this._tmpFwd) this._tmpFwd = new Vector3();
    const pos = camera.getWorldPosition(this._tmpPos);
    const fwd = camera.getWorldDirection(this._tmpFwd);
    const up = camera.up;
    const t = this.ctx.currentTime;
    listener.positionX.setTargetAtTime(pos.x, t, 0.04);
    listener.positionY.setTargetAtTime(pos.y, t, 0.04);
    listener.positionZ.setTargetAtTime(pos.z, t, 0.04);
    listener.forwardX.setTargetAtTime(fwd.x, t, 0.04);
    listener.forwardY.setTargetAtTime(fwd.y, t, 0.04);
    listener.forwardZ.setTargetAtTime(fwd.z, t, 0.04);
    listener.upX.setTargetAtTime(up.x, t, 0.04);
    listener.upY.setTargetAtTime(up.y, t, 0.04);
    listener.upZ.setTargetAtTime(up.z, t, 0.04);
  }

  toggleStop(stopId, forceState = null) {
    const wasOn = this.activeStops.has(stopId);
    const nextOn = forceState !== null ? Boolean(forceState) : !wasOn;
    if (wasOn === nextOn) return nextOn;

    const st = this.stopsSpec.find((s) => s.id === stopId);
    if (!st) return nextOn;

    if (nextOn) {
      this.activeStops.add(stopId);
      // If keys are already held on this division, speak this newly pulled rank immediately (just like a real slider!)
      if (this.ready && this.synth) {
        for (const [kStr, count] of this.activeKeys.entries()) {
          if (count <= 0) continue;
          const [div, midiStr] = kStr.split(':');
          const midi = Number(midiStr);
          if (this._getCoupledDivisions(div).includes(st.div)) {
            this._channelNoteOn(stopId, midi, 108);
          }
        }
      }
    } else {
      this.activeStops.delete(stopId);
      // Silence currently sounding pipes on this slider cleanly
      if (this.ready && this.synth) {
        for (const midi of Array.from(this.channelNoteRef[stopId].keys())) {
          this.channelNoteRef[stopId].set(midi, 0);
          this.synth.noteOff(stopId, midi);
        }
      }
    }
    this._playMechanicalKeyClack(true, true);
    if (this.onStateChange) this.onStateChange();
    return nextOn;
  }

  applyPreset(presetKey) {
    const p = REGISTRATION_PRESETS[presetKey];
    if (!p) return;
    const set = new Set(p.stops);
    for (const st of this.stopsSpec) {
      this.toggleStop(st.id, set.has(st.id));
    }
    this.couplers = { ...p.couplers };
    this.setSwell(p.swell);
    if (this.onStateChange) this.onStateChange();
  }

  setCoupler(name, enabled) {
    this.couplers[name] = Boolean(enabled);
    if (this.onStateChange) this.onStateChange();
  }

  _getCoupledDivisions(div) {
    const divs = [div];
    if (div === 'GO') {
      if (this.couplers.posToGo) divs.push('POS');
      if (this.couplers.recToGo) divs.push('REC');
    } else if (div === 'PED') {
      if (this.couplers.goToPed) {
        divs.push('GO');
        if (this.couplers.posToGo) divs.push('POS');
      }
    }
    return divs;
  }

  _channelNoteOn(ch, midi, velocity = 108) {
    if (!this.ready || !this.synth) return;
    const m = this.channelNoteRef[ch];
    const prev = m.get(midi) || 0;
    m.set(midi, prev + 1);
    if (prev === 0) {
      this.synth.noteOn(ch, midi, velocity);
    }
  }

  _channelNoteOff(ch, midi) {
    if (!this.ready || !this.synth) return;
    const m = this.channelNoteRef[ch];
    const prev = m.get(midi) || 0;
    if (prev <= 1) {
      m.delete(midi);
      this.synth.noteOff(ch, midi);
    } else {
      m.set(midi, prev - 1);
    }
  }

  async noteOn(div, midi, velocity = 110) {
    if (!this.ready) {
      await this.init();
    } else if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    const keyStr = `${div}:${midi}`;
    const prevCount = this.activeKeys.get(keyStr) || 0;
    this.activeKeys.set(keyStr, prevCount + 1);

    if (prevCount === 0) {
      this._playMechanicalKeyClack(true, div === 'PED');
      const targetDivs = this._getCoupledDivisions(div);
      for (const st of this.stopsSpec) {
        if (this.activeStops.has(st.id) && targetDivs.includes(st.div)) {
          // Pedal notes sit an octave deeper naturally for 32'/16' sub-bass majesty
          const playMidi = st.div === 'PED' && st.pitch_ft === 32 ? Math.max(24, midi - 12) : midi;
          this._channelNoteOn(st.id, playMidi, velocity);
        }
      }
    }
  }

  noteOff(div, midi) {
    const keyStr = `${div}:${midi}`;
    const prevCount = this.activeKeys.get(keyStr) || 0;
    if (prevCount <= 0) return;
    if (prevCount > 1) {
      this.activeKeys.set(keyStr, prevCount - 1);
      return;
    }
    this.activeKeys.delete(keyStr);
    this._playMechanicalKeyClack(false, div === 'PED');

    const targetDivs = this._getCoupledDivisions(div);
    for (const st of this.stopsSpec) {
      if (targetDivs.includes(st.div)) {
        const playMidi = st.div === 'PED' && st.pitch_ft === 32 ? Math.max(24, midi - 12) : midi;
        this._channelNoteOff(st.id, playMidi);
      }
    }
  }

  allNotesOff() {
    this.activeKeys.clear();
    for (let ch = 0; ch < 16; ch++) {
      this.channelNoteRef[ch].clear();
      if (this.synth) {
        this.synth.controllerChange(ch, 123, 0);
      }
    }
  }

  getWindDemand() {
    // Returns normalized wind consumption [0..1] for realistic breathing double-rise bellows animation!
    let pipesSpeaking = 0;
    for (const [kStr, count] of this.activeKeys.entries()) {
      if (count <= 0) continue;
      const [div] = kStr.split(':');
      const targetDivs = this._getCoupledDivisions(div);
      for (const st of this.stopsSpec) {
        if (this.activeStops.has(st.id) && targetDivs.includes(st.div)) {
          pipesSpeaking += st.pitch_ft >= 16 ? 2.2 : 1.0;
        }
      }
    }
    return Math.min(1.0, pipesSpeaking / 42.0);
  }

  getSpeakingPipeCount() {
    let total = 0;
    for (const [kStr, count] of this.activeKeys.entries()) {
      if (count <= 0) continue;
      const [div] = kStr.split(':');
      const targetDivs = this._getCoupledDivisions(div);
      for (const st of this.stopsSpec) {
        if (this.activeStops.has(st.id) && targetDivs.includes(st.div)) {
          total += 1;
        }
      }
    }
    return total;
  }

  _initWebMIDI() {
    if (!navigator.requestMIDIAccess) return;
    navigator.requestMIDIAccess().then((midiAccess) => {
      const bindInput = (input) => {
        input.onmidimessage = (msg) => {
          const [status, note, vel] = msg.data;
          const cmd = status & 0xf0;
          const ch = status & 0x0f;
          const div = ch === 1 ? 'POS' : ch === 2 ? 'REC' : ch === 3 ? 'PED' : 'GO';
          if (cmd === 0x90 && vel > 0) {
            if (this.onExternalNote) this.onExternalNote(div, note, true, vel);
          } else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) {
            if (this.onExternalNote) this.onExternalNote(div, note, false, 0);
          } else if (cmd === 0xb0 && (note === 11 || note === 1)) {
            if (this.onExternalSwell) this.onExternalSwell(vel / 127);
          }
        };
      };
      for (const input of midiAccess.inputs.values()) bindInput(input);
      midiAccess.onstatechange = (e) => {
        if (e.port.type === 'input' && e.port.state === 'connected') bindInput(e.port);
      };
    }).catch(() => {});
  }
}
