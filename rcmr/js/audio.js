// Procedural Web Audio API Sound Engine for RC Car & RC Airplane (0 KB audio assets)
// Synthesizes brushless electric motors, prop blade-pass buzz, tire screech, wind rush,
// landing touchdown chirps, impacts, and stall warnings with live 3D stereo panning.

export class RCAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.started = false;
    this.activeVehicle = 'car';
    this.stallBeepTimer = 0;
  }

  unlock() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});

    // Master chain with spatial panner & soft limiter
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.42;

    this.panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (this.panner) {
      this.panner.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.bus = this.panner;
    } else {
      this.master.connect(this.ctx.destination);
      this.bus = this.master;
    }

    // Shared white-noise buffer for tire screech, airflow & impacts
    const sr = this.ctx.sampleRate;
    this.noiseBuf = this.ctx.createBuffer(1, sr * 2, sr);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // --- 1. Brushless Motor & Prop Oscillator Pair ---
    this.motorOsc1 = this.ctx.createOscillator();
    this.motorOsc2 = this.ctx.createOscillator();
    this.motorOsc1.type = 'sawtooth';
    this.motorOsc2.type = 'triangle';
    this.motorFilter = this.ctx.createBiquadFilter();
    this.motorFilter.type = 'bandpass';
    this.motorFilter.Q.value = 2.6;
    this.motorGain = this.ctx.createGain();
    this.motorGain.gain.value = 0;

    this.motorOsc1.connect(this.motorFilter);
    this.motorOsc2.connect(this.motorFilter);
    this.motorFilter.connect(this.motorGain);
    this.motorGain.connect(this.bus);
    this.motorOsc1.start();
    this.motorOsc2.start();

    // --- 2. Tire Drift Screech / Prop Airflow Noise ---
    this.noiseSrc = this.ctx.createBufferSource();
    this.noiseSrc.buffer = this.noiseBuf;
    this.noiseSrc.loop = true;
    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'bandpass';
    this.noiseFilter.frequency.value = 1400;
    this.noiseFilter.Q.value = 5.5;
    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.value = 0;

    this.noiseSrc.connect(this.noiseFilter);
    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(this.bus);
    this.noiseSrc.start();

    // --- 3. Wind Rush (Airplane Airspeed) ---
    this.windSrc = this.ctx.createBufferSource();
    this.windSrc.buffer = this.noiseBuf;
    this.windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'lowpass';
    this.windFilter.frequency.value = 420;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0;

    this.windSrc.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.bus);
    this.windSrc.start();

    this.started = true;
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.04);
    }
  }

  /** Update spatial stereo pan & distance gain based on vehicle vs listener */
  updateSpatial(vehiclePos, camPos, camRight) {
    if (!this.started || !this.ctx) return;
    const dx = vehiclePos.x - camPos.x;
    const dy = vehiclePos.y - camPos.y;
    const dz = vehiclePos.z - camPos.z;
    const dist = Math.hypot(dx, dy, dz);
    const atten = 1 / (1 + dist * 0.14);
    if (this.master && !this.muted) {
      this.master.gain.setTargetAtTime(0.45 * atten, this.ctx.currentTime, 0.05);
    }
    if (this.panner && dist > 0.05) {
      const pan = Math.max(-0.92, Math.min(0.92, (dx * camRight.x + dy * camRight.y + dz * camRight.z) / dist));
      this.panner.pan.setTargetAtTime(pan, this.ctx.currentTime, 0.04);
    }
  }

  /** Continuous sound update for RC Car */
  updateCar({ rpmNorm = 0, speed = 0, slip = 0 }) {
    if (!this.started || !this.ctx) return;
    const t = this.ctx.currentTime;

    // Classic RC brushless motor gear-mesh whine (180Hz idle -> 1450Hz full throttle)
    const baseFreq = 165 + rpmNorm * 1280;
    this.motorOsc1.type = 'triangle';
    this.motorOsc2.type = 'sawtooth';
    this.motorOsc1.frequency.setTargetAtTime(baseFreq, t, 0.03);
    this.motorOsc2.frequency.setTargetAtTime(baseFreq * 2.015, t, 0.03);
    this.motorFilter.frequency.setTargetAtTime(baseFreq * 1.45, t, 0.04);
    this.motorFilter.Q.setTargetAtTime(3.2, t, 0.05);
    const motorVol = rpmNorm > 0.03 ? (0.04 + rpmNorm * 0.20) : 0.0;
    this.motorGain.gain.setTargetAtTime(motorVol, t, 0.04);

    // Tire drift squeal when sliding fast
    const screech = Math.max(0, slip - 0.12) * Math.min(1, speed * 0.35);
    this.noiseFilter.frequency.setTargetAtTime(1250 + speed * 90, t, 0.04);
    this.noiseFilter.Q.setTargetAtTime(7.5, t, 0.05);
    this.noiseGain.gain.setTargetAtTime(screech * 0.24, t, 0.03);

    // Minimal wind on ground car
    this.windGain.gain.setTargetAtTime(Math.min(0.05, speed * 0.005), t, 0.06);
  }

  /** Continuous sound update for RC Airplane */
  updatePlane({ rpmNorm = 0, airspeed = 0, stalling = false, dt = 0.016 }) {
    if (!this.started || !this.ctx) return;
    const t = this.ctx.currentTime;

    // Electric RC Propeller blade-pass fundamental + brushless outrunner harmonic!
    const propFreq = 58 + rpmNorm * 245;
    this.motorOsc1.type = 'sawtooth';
    this.motorOsc2.type = 'square';
    this.motorOsc1.frequency.setTargetAtTime(propFreq, t, 0.03);
    this.motorOsc2.frequency.setTargetAtTime(propFreq * 3.01, t, 0.03);
    this.motorFilter.frequency.setTargetAtTime(220 + rpmNorm * 1400, t, 0.04);
    this.motorFilter.Q.setTargetAtTime(1.6, t, 0.05);
    const propVol = rpmNorm > 0.02 ? (0.04 + Math.pow(rpmNorm, 0.85) * 0.28) : 0.0;
    this.motorGain.gain.setTargetAtTime(propVol, t, 0.04);

    // Propwash whoosh
    this.noiseFilter.frequency.setTargetAtTime(320 + rpmNorm * 820, t, 0.05);
    this.noiseFilter.Q.setTargetAtTime(1.1, t, 0.05);
    this.noiseGain.gain.setTargetAtTime(rpmNorm * 0.14, t, 0.05);

    // Airframe wind rush
    const windAmt = Math.min(0.24, (airspeed * airspeed) * 0.0022);
    this.windFilter.frequency.setTargetAtTime(260 + airspeed * 70, t, 0.05);
    this.windGain.gain.setTargetAtTime(windAmt, t, 0.05);

    // Authentic RC Telemetry Stall Warning Beep!
    if (stalling) {
      this.stallBeepTimer -= dt;
      if (this.stallBeepTimer <= 0) {
        this.playBeep(1380, 0.055, 0.14);
        this.stallBeepTimer = 0.22;
      }
    } else {
      this.stallBeepTimer = 0;
    }
  }

  /** One-shot collision / suspension impact thud */
  playImpact(strength = 0.5) {
    if (!this.started || !this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const s = Math.max(0.08, Math.min(1, strength));

    // Low impact punch
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115 + s * 60, t);
    osc.frequency.exponentialRampToValueAtTime(32, t + 0.12);
    g.gain.setValueAtTime(0.32 * s, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(g);
    g.connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.15);

    // Plastic/chassis rattle burst
    const nSrc = this.ctx.createBufferSource();
    nSrc.buffer = this.noiseBuf;
    const nf = this.ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 600 + s * 700;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.22 * s, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.10);
    nSrc.connect(nf);
    nf.connect(ng);
    ng.connect(this.bus);
    nSrc.start(t);
    nSrc.stop(t + 0.12);
  }

  /** Subtle rubber tire chirp on airplane landing touchdown */
  playTouchdownChirp(vspeed = 0.5) {
    if (!this.started || !this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1650, t);
    osc.frequency.exponentialRampToValueAtTime(920, t + 0.06);
    g.gain.setValueAtTime(Math.min(0.22, 0.07 + vspeed * 0.12), t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(g);
    g.connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  /** RC Transmitter UI / Trim / Mode-change crisp beep */
  playBeep(freq = 880, dur = 0.05, vol = 0.12) {
    if (!this.started || !this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }
}
