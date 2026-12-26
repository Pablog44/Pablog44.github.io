// Procedural Web Audio API synthesizer for Bomber3D (SFX + optional arcade BGM)

class SoundEngine {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.sfxGain = null;
        this.bgmGain = null;
        this.sfxEnabled = true;
        this.bgmEnabled = true;
        this.bgmTimer = null;
        this.bgmStep = 0;
        this.bgmTheme = 'menu';
        this.noiseBuffer = null;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            this.ctx = new AudioCtx();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 0.7;
            this.masterGain.connect(this.ctx.destination);

            this.sfxGain = this.ctx.createGain();
            this.sfxGain.gain.value = this.sfxEnabled ? 0.85 : 0;
            this.sfxGain.connect(this.masterGain);

            this.bgmGain = this.ctx.createGain();
            this.bgmGain.gain.value = this.bgmEnabled ? 0.22 : 0;
            this.bgmGain.connect(this.masterGain);

            this._createNoiseBuffer();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return true;
    }

    _createNoiseBuffer() {
        const sr = this.ctx.sampleRate;
        const len = sr * 1.2;
        const buffer = this.ctx.createBuffer(1, len, sr);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        this.noiseBuffer = buffer;
    }

    setSfxEnabled(enabled) {
        this.sfxEnabled = enabled;
        if (this.sfxGain && this.ctx) {
            this.sfxGain.gain.setTargetAtTime(enabled ? 0.85 : 0, this.ctx.currentTime, 0.02);
        }
    }

    setBgmEnabled(enabled) {
        this.bgmEnabled = enabled;
        if (this.bgmGain && this.ctx) {
            this.bgmGain.gain.setTargetAtTime(enabled ? 0.22 : 0, this.ctx.currentTime, 0.04);
        }
        if (enabled && !this.bgmTimer && this.ctx) {
            this.startBgm(this.bgmTheme);
        } else if (!enabled) {
            this.stopBgm();
        }
    }

    _tone(freq, endFreq, duration, type = 'sine', gainVal = 0.3, delay = 0, target = null) {
        if (!this.sfxEnabled && target !== this.bgmGain) return;
        if (!this.init()) return;
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, freq), now);
        if (endFreq !== null && endFreq !== freq) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.015, duration * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(target || this.sfxGain);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    _noise(duration, filterFreq, endFilterFreq, gainVal = 0.35, delay = 0, filterType = 'lowpass') {
        if (!this.sfxEnabled) return;
        if (!this.init() || !this.noiseBuffer) return;
        const now = this.ctx.currentTime + delay;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = filterType;
        filter.frequency.setValueAtTime(filterFreq, now);
        if (endFilterFreq && endFilterFreq !== filterFreq) {
            filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFilterFreq), now + duration);
        }

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        src.start(now);
        src.stop(now + duration + 0.02);
    }

    playUiClick() {
        this._tone(520, 760, 0.065, 'triangle', 0.22);
    }

    playUiBack() {
        this._tone(420, 260, 0.08, 'triangle', 0.2);
    }

    playPlaceBomb() {
        this._tone(210, 95, 0.11, 'sine', 0.38);
        this._tone(420, 260, 0.06, 'triangle', 0.16, 0.02);
    }

    playKick() {
        this._tone(160, 380, 0.09, 'triangle', 0.32);
        this._noise(0.06, 1800, 600, 0.16, 0, 'bandpass');
    }

    playExplosion(chainDepth = 0) {
        const pitchBoost = Math.min(1.4, 1 + chainDepth * 0.08);
        // Punchy sub-bass drop
        this._tone(125 * pitchBoost, 28, 0.42, 'sine', 0.55);
        this._tone(90 * pitchBoost, 34, 0.3, 'sawtooth', 0.18);
        // Roaring blast noise
        this._noise(0.45, 1600 * pitchBoost, 140, 0.45);
        // Sharp crackle transient
        this._noise(0.1, 4200, 900, 0.26, 0, 'highpass');
    }

    playCrateBreak() {
        this._noise(0.14, 1900, 420, 0.22, 0.03, 'bandpass');
        this._tone(320, 140, 0.09, 'square', 0.09, 0.02);
    }

    playPowerup(type) {
        const notes = type === 'shield'
            ? [523, 659, 784, 1046]
            : type === 'kick'
                ? [392, 523, 659, 880]
                : [440, 587, 880];
        notes.forEach((n, idx) => {
            this._tone(n, n * 1.02, 0.12, 'triangle', 0.24, idx * 0.055);
        });
    }

    playShieldHit() {
        this._tone(880, 440, 0.14, 'sine', 0.3);
        this._tone(1320, 660, 0.18, 'triangle', 0.22, 0.03);
        this._noise(0.1, 3200, 1200, 0.14, 0, 'highpass');
    }

    playTeleport() {
        this._tone(300, 1180, 0.18, 'sine', 0.24);
        this._tone(600, 1600, 0.14, 'triangle', 0.14, 0.04);
    }

    playPlayerKO() {
        const seq = [440, 392, 330, 220, 147];
        seq.forEach((f, i) => {
            this._tone(f, f * 0.9, 0.11, 'sawtooth', 0.18, i * 0.065);
        });
        this._noise(0.18, 900, 220, 0.22, 0.02);
    }

    playCountdown(finalGo = false) {
        if (finalGo) {
            this._tone(659, 659, 0.12, 'square', 0.18);
            this._tone(880, 1046, 0.28, 'triangle', 0.3, 0.04);
        } else {
            this._tone(440, 440, 0.12, 'triangle', 0.24);
        }
    }

    playSuddenDeathWarning() {
        for (let i = 0; i < 3; i++) {
            this._tone(580, 820, 0.16, 'sawtooth', 0.16, i * 0.22);
        }
    }

    playBlockDrop() {
        this._tone(140, 52, 0.12, 'sine', 0.3);
        this._noise(0.08, 600, 140, 0.2);
    }

    playVictory() {
        const fanfare = [
            [523.25, 0.00, 0.14],
            [659.25, 0.13, 0.14],
            [783.99, 0.26, 0.14],
            [1046.5, 0.40, 0.45],
            [783.99, 0.56, 0.14],
            [1046.5, 0.70, 0.55],
        ];
        for (const [f, d, dur] of fanfare) {
            this._tone(f, f, dur, 'triangle', 0.26, d);
            this._tone(f * 0.5, f * 0.5, dur, 'sine', 0.16, d);
        }
    }

    playDraw() {
        const notes = [392, 370, 349, 311];
        notes.forEach((f, i) => this._tone(f, f * 0.96, 0.18, 'triangle', 0.22, i * 0.14));
    }

    startBgm(theme = 'battle') {
        this.bgmTheme = theme;
        this.stopBgm();
        if (!this.bgmEnabled) return;
        if (!this.init()) return;

        // Upbeat Bomberman-inspired chiptune groove patterns (Hz)
        const themes = {
            menu: {
                tempoMs: 195,
                lead: [523, 0, 659, 784, 659, 0, 587, 523, 440, 0, 523, 659, 587, 0, 494, 0],
                bass: [131, 131, 196, 131, 147, 147, 196, 147, 110, 110, 165, 110, 123, 123, 147, 196],
            },
            battle: {
                tempoMs: 145,
                lead: [
                    523, 659, 784, 659, 880, 0, 784, 659,
                    587, 659, 698, 587, 784, 0, 659, 0,
                    523, 659, 784, 1046, 880, 784, 659, 587,
                    659, 0, 587, 494, 523, 0, 0, 0,
                ],
                bass: [
                    131, 262, 196, 262, 175, 349, 196, 262,
                    147, 294, 175, 294, 196, 392, 165, 247,
                    131, 262, 165, 262, 175, 349, 147, 294,
                    196, 196, 147, 196, 131, 196, 131, 0,
                ],
            },
            hurry: {
                tempoMs: 112,
                lead: [
                    659, 784, 880, 988, 1046, 0, 988, 880,
                    784, 880, 988, 784, 1175, 0, 1046, 0,
                ],
                bass: [
                    165, 330, 196, 330, 220, 440, 196, 330,
                    147, 294, 196, 392, 220, 440, 165, 330,
                ],
            },
        };

        const data = themes[theme] || themes.battle;
        this.bgmStep = 0;

        this.bgmTimer = setInterval(() => {
            if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
            const i = this.bgmStep % data.lead.length;
            const leadFreq = data.lead[i];
            const bassFreq = data.bass[i % data.bass.length];

            if (leadFreq > 0) {
                this._tone(leadFreq, leadFreq, data.tempoMs / 1000 * 0.8, 'square', 0.22, 0, this.bgmGain);
            }
            if (bassFreq > 0) {
                this._tone(bassFreq, bassFreq * 0.99, data.tempoMs / 1000 * 0.85, 'triangle', 0.34, 0, this.bgmGain);
            }
            this.bgmStep++;
        }, data.tempoMs);
    }

    stopBgm() {
        if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
        }
    }
}

export const sound = new SoundEngine();
