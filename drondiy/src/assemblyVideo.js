// Reproductor de Vídeo Explicativo de Montaje 3D con cinemática realista SIN colisiones:
// - Enrutado progresivo real de cables por los pasacables (setDrawRange en TubeGeometry + destellos de soldadura)
// - Entrada coaxial del canopy por el eje óptico de la cámara + basculado trasero sobre raíles/postes
// - Deslizamiento horizontal de la batería dentro de la cuna abierta + conexión trasera posterior
// - Subtítulos + indicador vivo de sub-fase + narración voz ES + grabación real .WEBM
import * as THREE from './three_slim.js';
import { MODELS } from './data.js';
import { setWireProgress } from './geometry_common.js';

function easeOutCubic(x) {
  const t = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(x) {
  const t = Math.max(0, Math.min(1, x));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class AssemblyVideoController {
  constructor(hooks) {
    this.hooks = hooks;
    this.active = false;
    this.playing = false;
    this.currentTime = 0;
    this.speed = 1.0;
    this.voiceEnabled = false;
    this.lastSpokenIdx = -1;
    this.userDragged = false;
    this.activeStepIdx = -1;

    // Grabador .WEBM
    this.recording = false;
    this.recorder = null;
    this.recChunks = [];
    this.recCanvas = null;
    this.recCtx = null;

    // Guía luminosa de trayectoria (eje de inserción de la pieza o eje óptico de la lente)
    const gGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 30, 0)
    ]);
    this.guideLine = new THREE.Line(
      gGeom,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82 })
    );
    this.guideLine.visible = false;
    this.guideLine.userData.noExport = true;
    this.hooks.getScene().add(this.guideLine);

    // 4 indicadores dorados de punto de soldadura (brillan al terminar de enrutar cables de motor)
    this.solderGlowGroup = new THREE.Group();
    this.solderGlowGroup.visible = false;
    this.solderGlowGroup.userData.noExport = true;
    this.solderDots = [];
    const sMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 4; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(1.9, 14, 14), sMat);
      this.solderGlowGroup.add(dot);
      this.solderDots.push(dot);
    }
    this.hooks.getScene().add(this.solderGlowGroup);

    this._camTargetGoal = new THREE.Vector3();
    this._camPosGoal = new THREE.Vector3();
    this._bindUI();
  }

  getSteps() {
    const model = MODELS[this.hooks.getModelKey()];
    const steps = model.videoSteps || [];
    let acc = 0;
    return steps.map((st, idx) => {
      const start = acc;
      acc += st.duration;
      return { ...st, idx, start, end: acc };
    });
  }

  getTotalDuration() {
    const steps = this.getSteps();
    return steps.length ? steps[steps.length - 1].end : 0;
  }

  _bindUI() {
    const $ = (id) => document.getElementById(id);
    this.elOverlay = $('video-overlay');
    this.elTitle = $('vid-step-title');
    this.elPhase = $('vid-phase');
    this.elCaption = $('vid-caption');
    this.elTip = $('vid-tip');
    this.elTime = $('vid-time');
    this.elScrub = $('vid-scrub');
    this.elPlay = $('vid-play');
    this.elPrev = $('vid-prev');
    this.elNext = $('vid-next');
    this.elRestart = $('vid-restart');
    this.elSpeed = $('vid-speed');
    this.elVoice = $('vid-voice');
    this.elRecord = $('vid-record');
    this.elClose = $('vid-close');
    this.elChapters = $('vid-chapters');

    this.elPlay.onclick = () => this.togglePlay();
    this.elRestart.onclick = () => this.seekTo(0, true);
    this.elClose.onclick = () => this.close();

    this.elPrev.onclick = () => {
      const steps = this.getSteps();
      const idx = Math.max(0, this.activeStepIdx - 1);
      if (steps[idx]) this.seekTo(steps[idx].start + 0.01, this.playing);
    };

    this.elNext.onclick = () => {
      const steps = this.getSteps();
      const idx = Math.min(steps.length - 1, this.activeStepIdx + 1);
      if (steps[idx]) this.seekTo(steps[idx].start + 0.01, this.playing);
    };

    this.elScrub.oninput = (e) => {
      const total = this.getTotalDuration();
      const pct = Number(e.target.value) / 1000;
      this.seekTo(pct * total, this.playing);
    };

    const speeds = [0.75, 1.0, 1.5];
    this.elSpeed.onclick = () => {
      const next = speeds[(speeds.indexOf(this.speed) + 1) % speeds.length];
      this.speed = next;
      this.elSpeed.textContent = `${next}×`;
    };

    this.elVoice.onclick = () => {
      this.voiceEnabled = !this.voiceEnabled;
      this.elVoice.classList.toggle('active', this.voiceEnabled);
      this.elVoice.textContent = this.voiceEnabled ? '🔊 Voz ES' : '🔇 Voz';
      if (!this.voiceEnabled) this._stopSpeech();
      else if (this.active && this.activeStepIdx >= 0) {
        this.lastSpokenIdx = -1;
        this._speakStep(this.getSteps()[this.activeStepIdx]);
      }
    };

    this.elRecord.onclick = () => {
      if (this.recording) this.stopRecording();
      else this.startRecording();
    };

    this.hooks.getControls().addEventListener('start', () => {
      if (this.active) this.userDragged = true;
    });
  }

  _renderChapterButtons() {
    const steps = this.getSteps();
    this.elChapters.innerHTML = '';
    for (const st of steps) {
      const b = document.createElement('button');
      b.className = 'vid-chap';
      b.textContent = String(st.idx + 1);
      b.title = st.title;
      b.onclick = () => this.seekTo(st.start + 0.01, true);
      this.elChapters.appendChild(b);
    }
  }

  // Restaura todas las piezas, subpiezas, rotaciones y cables al estado montado completo
  resetBuildPose(build) {
    if (!build) return;
    const mBase = this.hooks.getModelKey() === 'nanocam104' ? 41.5 : 27.5;
    const mY = this.hooks.getModelKey() === 'nanocam104' ? 1.2 : 4.75;

    for (const grp of Object.values(build.partsMap)) {
      grp.position.copy(grp.userData.basePos);
      grp.rotation.set(0, 0, 0);
      grp.visible = true;
      if (grp.userData.radial) {
        for (const mg of grp.children) {
          const [sx, sz] = mg.userData.motorSign || [0, 0];
          mg.position.set(sx * mBase, mY, sz * mBase);
        }
      }
    }

    if (build.subParts) {
      for (const sp of Object.values(build.subParts)) {
        sp.position.set(0, 0, 0);
        sp.rotation.set(0, 0, 0);
        sp.visible = true;
        for (const ch of sp.children) {
          ch.rotation.y = 0;
          if (sp === build.subParts.guardScrews && ch.children[0]) {
            ch.children[0].position.z = 1.88;
            ch.children[0].rotation.y = 0;
          }
        }
      }
    }

    if (build.wireSets) {
      for (const arr of Object.values(build.wireSets)) {
        for (const w of arr) setWireProgress(w, 1.0);
      }
    }
  }

  open(autoPlay = true) {
    this.active = true;
    this.currentTime = 0;
    this.activeStepIdx = -1;
    this.lastSpokenIdx = -1;
    this.userDragged = false;
    this.playing = autoPlay;
    this.elOverlay.classList.add('open');
    this._renderChapterButtons();
    this.elPlay.textContent = this.playing ? '⏸ Pausa' : '▶ Reproducir';
    this.hooks.onOpenChange(true);
    this.applyAtTime(0, 1.0);
  }

  close() {
    if (!this.active) return;
    if (this.recording) this.stopRecording();
    this.active = false;
    this.playing = false;
    this.guideLine.visible = false;
    this.solderGlowGroup.visible = false;
    this._stopSpeech();
    this.elOverlay.classList.remove('open');
    this.hooks.setFly(false);
    this.hooks.setHighlightPart(null);
    this.resetBuildPose(this.hooks.getBuild());
    this.hooks.onOpenChange(false);
  }

  togglePlay() {
    if (!this.active) { this.open(true); return; }
    const total = this.getTotalDuration();
    if (!this.playing && this.currentTime >= total - 0.08) {
      this.currentTime = 0;
      this.activeStepIdx = -1;
      this.lastSpokenIdx = -1;
    }
    this.playing = !this.playing;
    this.elPlay.textContent = this.playing ? '⏸ Pausa' : '▶ Reproducir';
    if (!this.playing) this._stopSpeech();
  }

  seekTo(t, keepPlaying = false) {
    const total = this.getTotalDuration();
    this.currentTime = Math.max(0, Math.min(total, t));
    this.playing = keepPlaying;
    this.elPlay.textContent = this.playing ? '⏸ Pausa' : '▶ Reproducir';
    this.userDragged = false;
    this.lastSpokenIdx = -1;
    this._stopSpeech();
    this.applyAtTime(this.currentTime, 0.25);
  }

  _stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  _speakStep(step) {
    if (!this.voiceEnabled || !step || !this.playing) return;
    if (!('speechSynthesis' in window)) return;
    if (this.lastSpokenIdx === step.idx) return;
    this.lastSpokenIdx = step.idx;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(`${step.title}. ${step.caption}`);
      utter.lang = 'es-ES';
      utter.rate = Math.min(1.4, Math.max(0.85, this.speed * 1.04));
      const voices = window.speechSynthesis.getVoices();
      const esVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('es'));
      if (esVoice) utter.voice = esVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  startRecording() {
    if (typeof MediaRecorder === 'undefined') {
      this.hooks.showToast('Tu navegador no soporta grabación directa de vídeo.');
      return;
    }
    this.recCanvas = document.createElement('canvas');
    this.recCanvas.width = 1280;
    this.recCanvas.height = 720;
    if (typeof this.recCanvas.captureStream !== 'function') {
      this.hooks.showToast('Este navegador móvil no soporta captureStream para grabar.');
      return;
    }
    this.recCtx = this.recCanvas.getContext('2d');

    const stream = this.recCanvas.captureStream(30);
    const candidates = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
    const mime = candidates.find(m => MediaRecorder.isTypeSupported(m)) || '';
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';

    this.recChunks = [];
    try {
      const opts = mime ? { mimeType: mime, videoBitsPerSecond: 4000000 } : { videoBitsPerSecond: 4000000 };
      this.recorder = new MediaRecorder(stream, opts);
    } catch (_) {
      this.hooks.showToast('No se pudo iniciar la grabación de vídeo en este dispositivo.');
      return;
    }
    this.recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) this.recChunks.push(e.data); };
    this.recorder.onstop = () => {
      const blob = new Blob(this.recChunks, { type: mime || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `video_montaje_${this.hooks.getModelKey()}.${ext}`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 3000);
      this.hooks.showToast(`✓ Vídeo guardado: video_montaje_${this.hooks.getModelKey()}.${ext}`);
    };

    this.recording = true;
    this.elRecord.classList.add('recording');
    this.elRecord.textContent = '⏹ Detener';
    this.seekTo(0, true);
    this.recorder.start(200);
    this.hooks.showToast(`⏺ Grabando vídeo 1280×720 (.${ext.toUpperCase()})...`);
  }

  stopRecording() {
    if (!this.recording) return;
    this.recording = false;
    this.elRecord.classList.remove('recording');
    this.elRecord.textContent = '⏺ Grabar';
    if (this.recorder && this.recorder.state !== 'inactive') {
      this.recorder.stop();
    }
  }

  captureFrameIfRecording() {
    if (!this.recording || !this.recCtx) return;
    const renderer = this.hooks.getRenderer();
    const src = renderer.domElement;
    const ctx = this.recCtx;
    const W = 1280, H = 720;
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, W, H);
    // Preservar relación de aspecto sin deformar cuando se graba desde un móvil vertical
    const sRatio = src.width / Math.max(1, src.height);
    const dRatio = W / H;
    let dw = W, dh = H, dx = 0, dy = 0;
    if (sRatio < dRatio) { dw = Math.round(H * sRatio); dx = Math.round((W - dw) * 0.5); }
    else if (sRatio > dRatio) { dh = Math.round(W / sRatio); dy = Math.round((H - dh) * 0.5); }
    ctx.drawImage(src, dx, dy, dw, dh);

    const steps = this.getSteps();
    const st = steps[Math.max(0, this.activeStepIdx)];
    if (!st) return;

    ctx.fillStyle = 'rgba(7, 11, 20, 0.80)';
    ctx.fillRect(0, 0, W, 52);
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 18px Segoe UI, sans-serif';
    ctx.fillText('DRON CÁMARA DIY IMPRESO 3D · MONTAJE REALISTA SIN COLISIONES', 28, 32);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(`${fmtTime(this.currentTime)} / ${fmtTime(this.getTotalDuration())}`, W - 155, 32);

    ctx.fillStyle = 'rgba(7, 11, 20, 0.88)';
    ctx.fillRect(24, H - 144, W - 48, 120);
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.72)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, H - 144, W - 48, 120);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 19px Segoe UI, sans-serif';
    ctx.fillText(st.title, 44, H - 115);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px Segoe UI, sans-serif';
    ctx.fillText(this.elPhase.textContent || '', 44, H - 92);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = '15.5px Segoe UI, sans-serif';
    ctx.fillText(st.caption.slice(0, 122), 44, H - 66);
    if (st.caption.length > 122) {
      ctx.fillText(st.caption.slice(122), 44, H - 46);
    }

    const pct = this.currentTime / Math.max(0.1, this.getTotalDuration());
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.fillRect(24, H - 18, W - 48, 6);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(24, H - 18, (W - 48) * pct, 6);
  }

  _setGuide(ax, ay, az, bx, by, bz) {
    this.guideLine.visible = true;
    const pos = this.guideLine.geometry.attributes.position;
    pos.setXYZ(0, ax, ay, az);
    pos.setXYZ(1, bx, by, bz);
    pos.needsUpdate = true;
  }

  applyAtTime(time, camLerp = 0.08) {
    const build = this.hooks.getBuild();
    if (!build) return;
    const steps = this.getSteps();
    if (!steps.length) return;

    let step = steps[steps.length - 1];
    for (const s of steps) {
      if (time >= s.start && time < s.end) { step = s; break; }
    }

    const localT = Math.max(0, Math.min(1, (time - step.start) / step.duration));
    const stepChanged = step.idx !== this.activeStepIdx;
    if (stepChanged) {
      this.activeStepIdx = step.idx;
      this.userDragged = false;
      this.elTitle.textContent = step.title;
      this.elCaption.textContent = step.caption;
      this.elTip.textContent = `💡 ${step.tip}`;
      const chBtns = this.elChapters.querySelectorAll('.vid-chap');
      chBtns.forEach((b, i) => {
        b.classList.toggle('active', i === step.idx);
        b.classList.toggle('done', i < step.idx);
      });
      this.hooks.setHighlightPart(step.animatePart || null);
      this._speakStep(step);
    }

    // 1. Reset limpio de poses y cables antes de aplicar el estado exacto del paso actual
    this.resetBuildPose(build);
    this.guideLine.visible = false;
    this.solderGlowGroup.visible = false;

    const showSet = new Set(step.showParts);
    for (const [id, grp] of Object.entries(build.partsMap)) {
      grp.visible = showSet.has(id);
    }

    const fy = build.floorOffset;
    let phaseText = (step.phaseLabels && step.phaseLabels[0]) || '';
    const ag = step.animatePart ? build.partsMap[step.animatePart] : null;

    // 2. Cinemática realista específica según el tipo de ensamblaje mecánico
    if (step.animType === 'linear' && ag && step.fromOffset) {
      const mScrews = (step.animatePart === 'motors' && build.subParts && build.subParts.motorScrews)
        ? build.subParts.motorScrews : null;
      const off = step.fromOffset;

      if (mScrews) {
        // Motores brushless: primero bajan los motores (0..52%), luego entran girando los 12 tornillos M1.4 por debajo!
        if (localT < 0.52) {
          const p = easeOutCubic(localT / 0.48);
          ag.position.set(ag.userData.basePos.x + off[0] * (1 - p), ag.userData.basePos.y + off[1] * (1 - p), ag.userData.basePos.z + off[2] * (1 - p));
          mScrews.visible = false;
          phaseText = step.phaseLabels[0];
        } else {
          const p = easeInOutCubic((localT - 0.52) / 0.42);
          ag.position.copy(ag.userData.basePos);
          mScrews.visible = true;
          mScrews.position.set(0, -14 * (1 - p), 0);
          for (const sc of mScrews.children) sc.rotation.y = p * Math.PI * 6;
          phaseText = step.phaseLabels[1] || step.phaseLabels[0];
        }
      } else {
        const p = easeOutCubic(localT / 0.55);
        ag.position.set(
          ag.userData.basePos.x + off[0] * (1 - p),
          ag.userData.basePos.y + off[1] * (1 - p),
          ag.userData.basePos.z + off[2] * (1 - p)
        );
        if (p > 0.02 && p < 0.98) {
          this._setGuide(off[0], fy + off[1] + 10, off[2], 0, fy + 10, 0);
        }
      }
    }

    // === PLACA POTENCIA / AIO + TORNILLOS M1.6 (SI TIENE) + ENRUTADO PROGRESIVO DE CABLES ===
    else if (step.animType === 'board_then_wires' && build.subParts && build.subParts.powerBoard) {
      const pb = build.subParts.powerBoard;
      const pScrews = build.subParts.powerScrews || null;
      const off = step.fromOffset || [0, 30, 0];
      const wires = build.wireSets ? build.wireSets.motorWires : [];
      const tBoard = pScrews ? 0.28 : 0.38;
      const tScrew = pScrews ? 0.50 : 0.38;

      if (localT < tBoard) {
        const p = easeOutCubic(localT / (tBoard - 0.02));
        pb.position.set(off[0] * (1 - p), off[1] * (1 - p), off[2] * (1 - p));
        if (pScrews) pScrews.visible = false;
        for (const w of wires) setWireProgress(w, 0);
        if (p < 0.97) this._setGuide(0, fy + off[1] + 6, 0, 0, fy + 4, 0);
        phaseText = step.phaseLabels[0];
      } else if (pScrews && localT < tScrew) {
        pb.position.set(0, 0, 0);
        const p = easeInOutCubic((localT - tBoard) / (tScrew - tBoard - 0.02));
        pScrews.visible = true;
        pScrews.position.set(0, 14 * (1 - p), 0);
        for (const sc of pScrews.children) sc.rotation.y = p * Math.PI * 6;
        for (const w of wires) setWireProgress(w, 0);
        phaseText = step.phaseLabels[1];
      } else {
        pb.position.set(0, 0, 0);
        if (pScrews) { pScrews.visible = true; pScrews.position.set(0, 0, 0); }
        const wp = easeInOutCubic((localT - tScrew) / (0.94 - tScrew));
        for (const w of wires) setWireProgress(w, wp);
        phaseText = step.phaseLabels[pScrews ? 2 : 1] || step.phaseLabels[0];

        if (wp > 0.82) {
          const mC = this.hooks.getModelKey() === 'nanocam104' ? 41.5 : 27.5;
          const mY = this.hooks.getModelKey() === 'nanocam104' ? (fy - 10.8) : (fy + 2.2);
          const signs = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
          const pulse = 0.75 + 0.55 * Math.sin(localT * 36);
          this.solderGlowGroup.visible = true;
          this.solderDots.forEach((dot, i) => {
            dot.position.set(signs[i][0] * mC, mY, signs[i][1] * mC);
            dot.scale.setScalar(pulse);
          });
        }
      }
    }

    // === CÁMARA FPV + VTX Y ENRUTADO PROGRESIVO DE ANTENA / VÍDEO ===
    else if (step.animType === 'cam_then_wires' && build.subParts && build.subParts.camCore) {
      const cc = build.subParts.camCore;
      const off = step.fromOffset || [0, 28, 0];
      const wires = build.wireSets ? build.wireSets.extraWires : [];
      if (localT < 0.45) {
        const p = easeOutCubic(localT / 0.42);
        cc.position.set(off[0] * (1 - p), off[1] * (1 - p), off[2] * (1 - p));
        for (const w of wires) setWireProgress(w, 0);
        phaseText = step.phaseLabels[0];
      } else {
        cc.position.set(0, 0, 0);
        const wp = easeInOutCubic((localT - 0.45) / 0.48);
        for (const w of wires) setWireProgress(w, wp);
        phaseText = step.phaseLabels[1] || step.phaseLabels[0];
      }
    }

    // === CUNA VERTICAL + ATORNILLADO M2 + BATERÍA HORIZONTAL + CONECTOR TRASERO ===
    else if (step.animType === 'cradle_slide_plug') {
      const cradle = build.partsMap.cradle;
      const cScrews = build.subParts && build.subParts.cradleScrews;
      const batCell = build.subParts && build.subParts.batCell;
      const batPlug = build.subParts && build.subParts.batPlug;
      const bWires = build.wireSets ? build.wireSets.batWires : [];
      const cOff = step.cradleFromOffset || [0, -26, 0];
      const slideZ = step.cellSlideZ || -44;

      if (localT < 0.24) {
        // Fase 1: sube la cuna a ras del chasis
        const p = easeOutCubic(localT / 0.22);
        if (cradle) cradle.position.set(cOff[0] * (1 - p), cOff[1] * (1 - p), cOff[2] * (1 - p));
        if (cScrews) cScrews.visible = false;
        if (batCell) batCell.visible = false;
        if (batPlug) batPlug.visible = false;
        for (const w of bWires) setWireProgress(w, 0);
        phaseText = step.phaseLabels[0];
      } else if (localT < 0.46) {
        // Fase 2: los tornillos M2 inox suben girando y atornillan la cuna a los insertos del chasis!
        const p = easeInOutCubic((localT - 0.24) / 0.20);
        if (cScrews) {
          cScrews.visible = true;
          cScrews.position.set(0, -14 * (1 - p), 0);
          for (const sc of cScrews.children) sc.rotation.y = p * Math.PI * 6;
        }
        if (batCell) batCell.visible = false;
        if (batPlug) batPlug.visible = false;
        for (const w of bWires) setWireProgress(w, 0);
        phaseText = step.phaseLabels[1];
      } else if (localT < 0.74) {
        // Fase 3: celda LiPo desliza HORIZONTALMENTE por la entrada trasera de la cuna!
        const p = easeOutCubic((localT - 0.46) / 0.25);
        if (cScrews) { cScrews.visible = true; cScrews.position.set(0, 0, 0); }
        if (batCell) {
          batCell.visible = true;
          batCell.position.set(0, 0, slideZ * (1 - p));
        }
        if (batPlug) batPlug.visible = false;
        for (const w of bWires) setWireProgress(w, 0);
        if (p < 0.96) this._setGuide(0, fy - 7, slideZ, 0, fy - 7, 0);
        phaseText = step.phaseLabels[2];
      } else {
        // Fase 4: conector JST/BT2.0 encaja en el clip trasero y cables suben a la placa!
        const p = easeInOutCubic((localT - 0.74) / 0.23);
        if (cScrews) { cScrews.visible = true; cScrews.position.set(0, 0, 0); }
        if (batCell) { batCell.visible = true; batCell.position.set(0, 0, 0); }
        if (batPlug) {
          batPlug.visible = true;
          batPlug.position.set(0, 0, -14 * (1 - easeOutCubic(p * 1.4)));
        }
        for (const w of bWires) setWireProgress(w, p);
        phaseText = step.phaseLabels[3] || step.phaseLabels[2];
      }
    }

    // === CANOPY: APROXIMACIÓN + ENHEBRADO COAXIAL POR LA LENTE + ATORNILLADO M2 (0 COLISIONES!) ===
    else if (step.animType === 'canopy_coaxial_hinge' && ag) {
      const axis = ag.userData.coaxialAxis || [0, 0.26, 0.97];
      const liftAng = ag.userData.pivotLiftAngle || 0.24;
      const distMax = step.coaxialDist || 32;
      const alignDist = this.hooks.getModelKey() === 'nanocam104' ? 9.5 : 8.5;
      const bp = ag.userData.basePos;
      const canScrews = build.subParts && build.subParts.canopyScrews;

      const tA = canScrews ? 0.36 : 0.48;
      const tB = canScrews ? 0.72 : 1.00;

      if (localT < tA) {
        const p = easeInOutCubic(localT / (tA - 0.02));
        const d = distMax + (alignDist - distMax) * p;
        const rot = liftAng * (1 - p);
        const extraLiftY = 5.0 * (1 - p);
        ag.position.set(bp.x + axis[0] * d, bp.y + axis[1] * d + extraLiftY, bp.z + axis[2] * d);
        ag.rotation.set(rot, 0, 0);
        if (canScrews) canScrews.visible = false;
        this._setGuide(
          bp.x + axis[0] * (distMax + 8), fy + bp.y + axis[1] * (distMax + 8), bp.z + axis[2] * (distMax + 8),
          bp.x, fy + bp.y, bp.z
        );
        phaseText = step.phaseLabels[0];
      } else if (localT < tB) {
        const p = easeOutCubic((localT - tA) / (tB - tA - 0.02));
        const d = alignDist * (1 - p);
        ag.position.set(bp.x + axis[0] * d, bp.y + axis[1] * d, bp.z + axis[2] * d);
        ag.rotation.set(0, 0, 0);
        if (canScrews) canScrews.visible = false;
        if (p < 0.96) {
          this._setGuide(
            bp.x + axis[0] * (alignDist + 6), fy + bp.y + axis[1] * (alignDist + 6), bp.z + axis[2] * (alignDist + 6),
            bp.x, fy + bp.y, bp.z
          );
        }
        phaseText = step.phaseLabels[1];
      } else if (canScrews) {
        // Fase 3: los 4 tornillos M2 Allen bajan girando y fijan el canopy + AIO sobre los insertos de latón!
        const p = easeInOutCubic((localT - tB) / (1 - tB - 0.04));
        ag.position.copy(bp);
        ag.rotation.set(0, 0, 0);
        canScrews.visible = true;
        canScrews.position.set(0, 16 * (1 - p), 0);
        for (const sc of canScrews.children) sc.rotation.y = p * Math.PI * 6;
        phaseText = step.phaseLabels[2] || step.phaseLabels[1];
      }
    }

    // === PROTECTORES + APRIETE ABRAZADERA M1.6 + HÉLICES 55 mm ===
    else if (step.animType === 'guards_then_props') {
      const guards = build.partsMap.guards;
      const gScrews = build.subParts && build.subParts.guardScrews;
      const props = build.partsMap.props;
      const gOff = step.guardsFromOffset || [0, 26, 0];
      const pOff = step.fromOffset || [0, 34, 0];

      if (localT < 0.34) {
        const p = easeOutCubic(localT / 0.31);
        if (guards) guards.position.set(gOff[0] * (1 - p), gOff[1] * (1 - p), gOff[2] * (1 - p));
        if (gScrews) gScrews.visible = false;
        if (props) props.visible = false;
        phaseText = step.phaseLabels[0];
      } else if (gScrews && localT < 0.62) {
        const p = easeInOutCubic((localT - 0.34) / 0.25);
        gScrews.visible = true;
          for (const wrap of gScrews.children) {
            const sc = wrap.children[0];
            if (sc) { sc.position.z = 1.88 + 9.0 * (1 - p); sc.rotation.y = p * Math.PI * 6; }
          }
          if (props) props.visible = false;
          phaseText = step.phaseLabels[1];
        } else {
          if (gScrews) {
            gScrews.visible = true;
            for (const wrap of gScrews.children) {
              const sc = wrap.children[0];
              if (sc) { sc.position.z = 1.88; sc.rotation.y = 0; }
            }
          }
        const p = easeOutCubic((localT - 0.62) / 0.34);
        if (props) {
          props.visible = true;
          props.position.set(pOff[0] * (1 - p), pOff[1] * (1 - p), pOff[2] * (1 - p));
        }
        phaseText = step.phaseLabels[2] || step.phaseLabels[1];
      }
    }

    // === HÉLICES TRIPALA + DESPEGUE FPV ===
    else if (step.animType === 'props_then_fly') {
      const props = build.partsMap.props;
      const pOff = step.fromOffset || [0, 28, 0];
      if (localT < 0.45) {
        const p = easeOutCubic(localT / 0.40);
        if (props) props.position.set(pOff[0] * (1 - p), pOff[1] * (1 - p), pOff[2] * (1 - p));
        phaseText = step.phaseLabels[0];
      } else {
        phaseText = step.phaseLabels[1];
      }
    }

    if (this.elPhase) this.elPhase.textContent = phaseText;

    // 3. Encender motores y estacionario en el paso final
    const shouldFly = !!step.fly || (step.flyAfter !== undefined && localT >= step.flyAfter);
    this.hooks.setFly(shouldFly);

    // 4. Coreografía suave de cámara (adaptada a vertical en móvil para no tapar el dron con los subtítulos)
    if (!this.userDragged) {
      const cam = this.hooks.getCamera();
      const ctrl = this.hooks.getControls();
      const drift = (localT - 0.5) * 0.24;
      const [cx, cy, cz] = step.camPos;
      const [tx, ty, tz] = step.camTarget;
      const portrait = typeof window !== 'undefined' && window.innerHeight > window.innerWidth;
      const distMul = portrait ? 1.26 : 1.0;
      const yShift = portrait ? -11 : 0;
      const dx = (cx - tx) * distMul;
      const dy = (cy - ty) * distMul;
      const dz = (cz - tz) * distMul;
      const cos = Math.cos(drift), sin = Math.sin(drift);

      this._camPosGoal.set(tx + dx * cos - dz * sin, (ty + yShift) + dy, tz + dx * sin + dz * cos);
      this._camTargetGoal.set(tx, ty + yShift, tz);

      cam.position.lerp(this._camPosGoal, camLerp);
      ctrl.target.lerp(this._camTargetGoal, camLerp);
    }

    const total = this.getTotalDuration();
    this.elTime.textContent = `${fmtTime(time)} / ${fmtTime(total)}`;
    this.elScrub.value = Math.round((time / Math.max(0.01, total)) * 1000);
  }

  update(dt) {
    if (!this.active) return;
    const total = this.getTotalDuration();
    if (this.playing) {
      this.currentTime += dt * this.speed;
      if (this.currentTime >= total) {
        this.currentTime = total;
        this.playing = false;
        this.elPlay.textContent = '↻ Ver de nuevo';
        if (this.recording) this.stopRecording();
      }
    }
    this.applyAtTime(this.currentTime, Math.min(1, dt * 4.2));
  }
}
