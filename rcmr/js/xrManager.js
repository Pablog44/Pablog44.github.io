// WebXR Manager for Standalone Headsets (Quest 2/3/3S/Pro MR & VR) & PCVR via Link / AirLink / Virtual Desktop
// Handles: immersive-ar (Passthrough + mesh-detection + plane-detection + hit-test), immersive-vr,
// realistic RC Controller mapping (Mode 2 / Mode 1 / Car Pistol-Grip), haptic feedback,
// 3D handheld RC Transmitter, and an interactive floating 3D VR Control Panel!
import * as THREE from 'three';
import { createRCTransmitterModel } from './models.js';

const _v0 = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _q0 = new THREE.Quaternion();
const _raycaster = new THREE.Raycaster();
const _fwd = new THREE.Vector3(0, 0, -1);

/** Interactive 3D Floating Menu Panel inside VR/MR (point with controller laser & pull trigger) */
class VRMenuPanel {
  constructor(app) {
    this.app = app;
    this.width = 0.86;
    this.height = 0.56;
    this.cw = 920;
    this.ch = 600;

    this.canvas = document.createElement('canvas');
    this.canvas.width = this.cw;
    this.canvas.height = this.ch;
    this.ctx = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;

    this.group = new THREE.Group();
    this.group.visible = false;

    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(this.width, this.height),
      new THREE.MeshBasicMaterial({ map: this.tex, transparent: true })
    );
    this.group.add(this.mesh);

    // Cursor dot on panel
    this.cursor = new THREE.Mesh(
      new THREE.CircleGeometry(0.009, 16),
      new THREE.MeshBasicMaterial({ color: 0x35e8ff })
    );
    this.cursor.position.z = 0.003;
    this.cursor.visible = false;
    this.group.add(this.cursor);

    this.buttons = [];
    this.hoverIdx = -1;
    this.dirty = true;
  }

  markDirty() { this.dirty = true; }

  /** Rebuild button layout reflecting live app state */
  draw() {
    this.dirty = false;
    const c = this.ctx;
    const W = this.cw, H = this.ch;
    const st = this.app.state;
    this.buttons = [];

    // Rounded glass background
    c.clearRect(0, 0, W, H);
    c.fillStyle = 'rgba(10, 16, 26, 0.93)';
    this._roundRect(c, 6, 6, W - 12, H - 12, 24);
    c.fill();
    c.strokeStyle = 'rgba(56, 210, 255, 0.65)';
    c.lineWidth = 4;
    c.stroke();

    // Header bar
    c.fillStyle = '#38d2ff';
    c.font = '800 30px system-ui, sans-serif';
    c.fillText('RC LAB MR · PANEL DE CONTROL VR', 32, 52);

    const stats = this.app.collision.stats;
    c.fillStyle = '#9bb2c9';
    c.font = '600 18px system-ui, sans-serif';
    const roomTxt = this.app.xr.isAR
      ? `MR Casa: ${stats.xrMeshes} mallas · ${stats.xrPlanes} planos · ${stats.totalTriangles} tris`
      : `Escenario VR: ${st.vrEnv === 'airfield' ? 'Campo RC Exterior' : 'Salón Casa Interior'}`;
    c.fillText(roomTxt, 32, 82);

    const addBtn = (x, y, w, h, label, active, action, accent = '#2196f3') => {
      const idx = this.buttons.length;
      const hover = idx === this.hoverIdx;
      this.buttons.push({ x, y, w, h, action });

      c.fillStyle = active ? accent : (hover ? 'rgba(56,210,255,0.28)' : 'rgba(255,255,255,0.09)');
      this._roundRect(c, x, y, w, h, 12);
      c.fill();
      c.strokeStyle = hover ? '#62eeff' : (active ? '#ffffff' : 'rgba(255,255,255,0.18)');
      c.lineWidth = hover ? 3 : 1.5;
      c.stroke();

      c.fillStyle = '#ffffff';
      c.font = '700 20px system-ui, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, x + w / 2, y + h / 2);
      c.textAlign = 'left';
      c.textBaseline = 'alphabetic';
    };

    const section = (label, y) => {
      c.fillStyle = '#7ea7c9';
      c.font = '700 16px system-ui, sans-serif';
      c.fillText(label, 32, y);
    };

    // Row 1: Vehicle & Models
    section('VEHÍCULO Y MODELO RC', 114);
    addBtn(32, 124, 155, 50, '🚗 Coche RC', st.vehicle === 'car', () => this.app.setVehicle('car'), '#d93829');
    addBtn(197, 124, 155, 50, '✈️ Avión RC', st.vehicle === 'plane', () => this.app.setVehicle('plane'), '#1479db');
    if (st.vehicle === 'car') {
      addBtn(376, 124, 165, 50, 'Buggy 4WD', st.carPreset === 'buggy', () => this.app.setCarPreset('buggy'));
      addBtn(551, 124, 165, 50, 'Drift RWD', st.carPreset === 'drift', () => this.app.setCarPreset('drift'));
      addBtn(726, 124, 162, 50, 'Crawler 4x4', st.carPreset === 'crawler', () => this.app.setCarPreset('crawler'));
    } else {
      addBtn(376, 124, 250, 50, 'Trainer Ala Alta', st.planePreset === 'trainer', () => this.app.setPlanePreset('trainer'));
      addBtn(636, 124, 252, 50, 'Acrobático 3D', st.planePreset === 'acro', () => this.app.setPlanePreset('acro'));
    }

    // Row 2: Flight / Driving Practice Settings
    section(st.vehicle === 'plane' ? 'ESTABILIZACIÓN VUELO Y EMISORA' : 'ASISTENCIA Y POTENCIA COCHE', 206);
    if (st.vehicle === 'plane') {
      addBtn(32, 216, 155, 48, 'SAFE (Fácil)', st.flightMode === 'SAFE', () => this.app.setFlightMode('SAFE'), '#1f9d55');
      addBtn(197, 216, 155, 48, 'AS3X (Medio)', st.flightMode === 'AS3X', () => this.app.setFlightMode('AS3X'), '#d98218');
      addBtn(362, 216, 155, 48, 'ACRO (Real)', st.flightMode === 'ACRO', () => this.app.setFlightMode('ACRO'), '#cc2936');
      addBtn(535, 216, 170, 48, `Emisora: ${st.radioMode}`, false, () => this.app.toggleRadioMode());
      addBtn(715, 216, 173, 48, st.flightEnv === 'indoor' ? 'Vel: Casa' : 'Vel: Exterior', false, () => this.app.toggleFlightEnv());
    } else {
      addBtn(32, 216, 195, 48, `Gyro TSM: ${Math.round(st.carGyro * 100)}%`, st.carGyro > 0, () => this.app.cycleCarGyro(), '#1f9d55');
      addBtn(237, 216, 205, 48, `Potencia: ${Math.round(st.carSpeedLimit * 100)}%`, false, () => this.app.cycleCarSpeedLimit());
      addBtn(452, 216, 205, 48, `Agarre: ${Math.round(st.carGrip * 100)}%`, false, () => this.app.cycleCarGrip());
      addBtn(667, 216, 221, 48, '🔄 Enderezar / Reset', false, () => this.app.resetActiveVehicle(), '#c96f16');
    }

    // Row 3: House Collisions, MR Tools & Props
    section('REALIDAD MIXTA, COLISIONES DE CASA Y OBJETOS', 296);
    addBtn(32, 306, 165, 48, '+ Pista Avión', false, () => this.app.placePropInFront('runway'));
    addBtn(207, 306, 155, 48, '+ Rampa RC', false, () => this.app.placePropInFront('ramp'));
    addBtn(372, 306, 155, 48, '+ Aro Aéreo', false, () => this.app.placePropInFront('hoop'));
    addBtn(537, 306, 175, 48, '+ Pared Virtual', false, () => this.app.placePropInFront('wall'));
    addBtn(722, 306, 166, 48, '🗑️ Limpiar', false, () => this.app.env.clearProps(), '#8c2d2d');

    // Row 4: Room scan visualization, Occlusion, Scale, Environment
    section('ENTORNO, ESCALA Y GRÁFICOS (STANDALONE / PCVR LINK)', 386);
    if (this.app.xr.isAR) {
      addBtn(32, 396, 205, 48, `Malla Casa: ${st.showWire ? 'ON' : 'OFF'}`, st.showWire, () => this.app.toggleWireframe(), '#0e8599');
      addBtn(247, 396, 205, 48, `Oclusión: ${st.occlusion ? 'ON' : 'OFF'}`, st.occlusion, () => this.app.toggleOcclusion(), '#0e8599');
    } else {
      addBtn(32, 396, 205, 48, '🏠 Salón Casa', st.vrEnv === 'room', () => this.app.setVREnv('room'), '#0e8599');
      addBtn(247, 396, 205, 48, '🌤️ Campo RC', st.vrEnv === 'airfield', () => this.app.setVREnv('airfield'), '#0e8599');
    }
    addBtn(462, 396, 205, 48, `Escala: ${Math.round(st.scale * 100)}%`, false, () => this.app.cycleScale());
    addBtn(677, 396, 211, 48, `Emisora 3D: ${st.showTx ? 'ON' : 'OFF'}`, st.showTx, () => this.app.toggleTransmitter3D());

    // Row 5: Quality preset + Reset + Close + Exit VR
    addBtn(32, 466, 195, 50, 'Gafas (Opt.)', st.quality === 'standalone', () => this.app.setQuality('standalone'), '#2b7a4b');
    addBtn(237, 466, 195, 50, 'PCVR Alto', st.quality === 'pcvr_high', () => this.app.setQuality('pcvr_high'), '#1e69b8');
    addBtn(442, 466, 195, 50, 'PCVR Ultra', st.quality === 'pcvr_ultra', () => this.app.setQuality('pcvr_ultra'), '#7b3fe4');
    addBtn(647, 466, 115, 50, 'Cerrar', false, () => this.app.xr.toggleMenu(false), '#44505e');
    addBtn(772, 466, 116, 50, 'Salir XR', false, () => this.app.xr.exitSession(), '#b82525');

    // Controls quick hint footer
    c.fillStyle = '#9bb2c9';
    c.font = '600 16px system-ui, sans-serif';
    c.fillText('Atajos: [A] Reset delante · [X] Coche/Avión · [B/Y] Menú · [Grips] Flaps/Freno/Modo · Stick Izq Y = Gas', 32, 558);

    this.tex.needsUpdate = true;
  }

  _roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  /** Raycast controller ray against menu plane; returns distance if hit */
  hitTestRay(origin, dir) {
    if (!this.group.visible) return null;
    _raycaster.set(origin, dir);
    const hits = _raycaster.intersectObject(this.mesh, false);
    if (!hits.length) {
      if (this.hoverIdx !== -1) { this.hoverIdx = -1; this.dirty = true; }
      this.cursor.visible = false;
      return null;
    }
    const h = hits[0];
    const u = h.uv.x;
    const v = 1 - h.uv.y;
    const cx = u * this.cw;
    const cy = v * this.ch;

    this.cursor.visible = true;
    this.cursor.position.set((u - 0.5) * this.width, (0.5 - v) * this.height, 0.004);

    let found = -1;
    for (let i = 0; i < this.buttons.length; i++) {
      const b = this.buttons[i];
      if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
        found = i;
        break;
      }
    }
    if (found !== this.hoverIdx) {
      this.hoverIdx = found;
      this.dirty = true;
    }
    return h.distance;
  }

  clickHovered() {
    if (this.hoverIdx >= 0 && this.buttons[this.hoverIdx]) {
      this.buttons[this.hoverIdx].action();
      this.dirty = true;
      return true;
    }
    return false;
  }
}

export class XRManager {
  constructor(app) {
    this.app = app;
    this.renderer = app.renderer;
    this.scene = app.scene;

    this.session = null;
    this.isActive = false;
    this.isAR = false;
    this.hitTestSource = null;
    this.hitTestRequested = false;

    this.rig = new THREE.Group();
    this.rig.name = 'XR_Player_Rig';
    this.scene.add(this.rig);

    this.controllers = [];
    for (let i = 0; i < 2; i++) {
      const c = this.renderer.xr.getController(i);
      const g = this.renderer.xr.getControllerGrip(i);
      this.rig.add(c, g);

      const ray = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0018, 0.0018, 1, 6).rotateX(Math.PI / 2).translate(0, 0, -0.5),
        new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.8 })
      );
      ray.visible = false;
      c.add(ray);

      const slot = { index: i, c, g, ray, source: null, handedness: i === 0 ? 'left' : 'right', prevBtn: {} };
      c.addEventListener('connected', e => {
        slot.source = e.data;
        slot.handedness = e.data.handedness || (i === 0 ? 'left' : 'right');
      });
      c.addEventListener('disconnected', () => {
        slot.source = null;
        slot.ray.visible = false;
      });
      this.controllers.push(slot);
    }

    // Floating 3D VR Menu Panel
    this.menu = new VRMenuPanel(app);
    this.scene.add(this.menu.group);

    // 3D Handheld RC Transmitter (visible in VR/MR near hands!)
    this.txModel = createRCTransmitterModel();
    this.txModel.group.visible = false;
    this.scene.add(this.txModel.group);

    // Hit-test floor reticle for MR placement
    this.reticle = new THREE.Mesh(
      new THREE.RingGeometry(0.06, 0.09, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x35e8ff, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    this.reticle.visible = false;
    this.scene.add(this.reticle);

    // Persistent plane throttle ratchet (0..1, holds position like a real RC transmitter stick!)
    this.planeThrottle = 0;

    // Session lifecycle hooks
    this.renderer.xr.addEventListener('sessionend', () => this._onSessionEnd());
  }

  /** Query browser capabilities for MR (immersive-ar) & VR/Link (immersive-vr) */
  async checkSupport() {
    if (!navigator.xr) return { ar: false, vr: false };
    const [ar, vr] = await Promise.all([
      navigator.xr.isSessionSupported('immersive-ar').catch(() => false),
      navigator.xr.isSessionSupported('immersive-vr').catch(() => false)
    ]);
    return { ar, vr };
  }

  /** Start WebXR Mixed Reality ('immersive-ar') or VR / PCVR Link ('immersive-vr') */
  async startSession(mode = 'immersive-ar') {
    if (!navigator.xr) {
      this.app.showToast('WebXR no está disponible en este navegador. Abre en Quest Browser o Chrome/Edge con Link.', 'warn');
      return false;
    }

    this.app.audio.unlock();
    const isAR = mode === 'immersive-ar';

    // Apply framebuffer scale factor BEFORE starting session (huge sharpness boost on PCVR Link!)
    const fbScale = this.app.state.quality === 'pcvr_ultra' ? 1.35 : (this.app.state.quality === 'pcvr_high' ? 1.2 : 1.0);
    try { this.renderer.xr.setFramebufferScaleFactor(fbScale); } catch {}

    const sessionInit = isAR
      ? {
          requiredFeatures: ['local-floor'],
          optionalFeatures: ['plane-detection', 'mesh-detection', 'hit-test', 'hand-tracking', 'high-refresh-rate', 'bounded-floor']
        }
      : {
          requiredFeatures: ['local-floor'],
          optionalFeatures: ['hand-tracking', 'high-refresh-rate', 'bounded-floor']
        };

    let session;
    try {
      session = await navigator.xr.requestSession(mode, sessionInit);
    } catch (err) {
      this.app.showToast(`No se pudo iniciar ${isAR ? 'Realidad Mixta' : 'VR'}: ${err.message || err.name}`, 'warn');
      return false;
    }

    this.session = session;
    this.isAR = isAR;
    this.isActive = true;
    this.hitTestSource = null;
    this.hitTestRequested = false;

    this.renderer.xr.setReferenceSpaceType('local-floor');
    await this.renderer.xr.setSession(session);

    // Apply foveation & high refresh rate (90Hz Standalone / up to 120Hz PCVR Link!)
    const foveation = this.app.state.quality === 'pcvr_ultra' ? 0.0 : (this.app.state.quality === 'pcvr_high' ? 0.35 : 1.0);
    try { this.renderer.xr.setFoveation(foveation); } catch {}

    try {
      const rates = [...(session.supportedFrameRates || [])].sort((a, b) => a - b);
      const maxRate = this.app.state.quality === 'standalone' ? 90 : 120;
      const best = rates.filter(r => r <= maxRate).pop();
      if (best && session.updateTargetFrameRate) await session.updateTargetFrameRate(best);
    } catch {}

    this.app.onEnterXR(isAR);
    return true;
  }

  exitSession() {
    if (this.session) this.session.end().catch(() => {});
  }

  _onSessionEnd() {
    this.session = null;
    this.isActive = false;
    this.isAR = false;
    this.hitTestSource = null;
    this.hitTestRequested = false;
    this.menu.group.visible = false;
    this.txModel.group.visible = false;
    this.reticle.visible = false;
    for (const slot of this.controllers) slot.ray.visible = false;
    this.app.onExitXR();
  }

  toggleMenu(force) {
    const show = force !== undefined ? force : !this.menu.group.visible;
    this.menu.group.visible = show;
    if (show) {
      // Place floating menu comfortably 1.25m in front of player's gaze
      const cam = this.renderer.xr.getCamera();
      cam.getWorldPosition(_v0);
      _v1.set(0, 0, -1).applyQuaternion(cam.getWorldQuaternion(_q0));
      _v1.y = 0;
      if (_v1.lengthSq() < 1e-4) _v1.set(0, 0, -1);
      _v1.normalize();
      this.menu.group.position.copy(_v0).addScaledVector(_v1, 1.25);
      this.menu.group.position.y = Math.max(0.85, _v0.y - 0.08);
      this.menu.group.lookAt(_v0.x, this.menu.group.position.y, _v0.z);
      this.menu.markDirty();
      this.app.audio.playBeep(740, 0.04, 0.1);
    }
  }

  pulseHaptics(strength = 0.4, ms = 25, hand = 'both') {
    if (!this.isActive) return;
    for (const slot of this.controllers) {
      if (hand !== 'both' && slot.handedness !== hand) continue;
      const gp = slot.source?.gamepad;
      if (!gp) continue;
      try {
        if (gp.hapticActuators && gp.hapticActuators[0]) {
          gp.hapticActuators[0].pulse(strength, ms);
        } else if (gp.vibrationActuator?.playEffect) {
          gp.vibrationActuator.playEffect('dual-rumble', {
            duration: ms,
            strongMagnitude: strength,
            weakMagnitude: strength * 0.7
          });
        }
      } catch {}
    }
  }

  /** Get a good floor spawn position 1.5m directly in front of the VR user */
  getSpawnPoseInFront(dist = 1.55) {
    const cam = this.renderer.xr.getCamera();
    cam.getWorldPosition(_v0);
    _v1.set(0, 0, -1).applyQuaternion(cam.getWorldQuaternion(_q0));
    _v1.y = 0;
    if (_v1.lengthSq() < 1e-4) _v1.set(0, 0, -1);
    _v1.normalize();
    const pos = new THREE.Vector3(
      _v0.x + _v1.x * dist,
      this.app.collision.floorY,
      _v0.z + _v1.z * dist
    );
    // Face vehicle perpendicular/slightly angled forward for clear takeoff view!
    const yaw = Math.atan2(-_v1.x, -_v1.z);
    return { pos, yaw };
  }

  /**
   * Called every XR frame from main render loop.
   * Updates room mesh/plane collisions, processes VR controller RC inputs, handles 3D VR menu,
   * and updates the 3D handheld RC transmitter visuals.
   */
  update(dt, time, frame) {
    if (!this.isActive) return null;
    const refSpace = this.renderer.xr.getReferenceSpace();

    // 1. Update real-world room meshes & planes in Mixed Reality!
    if (this.isAR && frame && refSpace) {
      this.app.collision.updateFromXRFrame(frame, refSpace);
      this.app.env.syncFloorHeight(this.app.collision.floorY);

      // Request viewer hit-test once if supported (used to calibrate floor height when no planes)
      if (!this.hitTestRequested && this.session?.requestHitTestSource) {
        this.hitTestRequested = true;
        this.session.requestReferenceSpace('viewer').then(viewerSpace => {
          return this.session.requestHitTestSource({ space: viewerSpace });
        }).then(src => {
          this.hitTestSource = src;
        }).catch(() => {});
      }
    }

    // 2. Read Left & Right XR Controllers
    let leftSlot = null, rightSlot = null;
    for (const s of this.controllers) {
      if (s.source && s.handedness === 'left') leftSlot = s;
      if (s.source && s.handedness === 'right') rightSlot = s;
      s.ray.visible = false;
    }

    const readAxes = (slot) => {
      const gp = slot?.source?.gamepad;
      if (!gp || !gp.axes) return { x: 0, y: 0 };
      // Standard xr-standard mapping puts thumbstick at indices [2, 3], fallback [0, 1]
      const x = gp.axes.length >= 4 ? gp.axes[2] : (gp.axes[0] || 0);
      const y = gp.axes.length >= 4 ? gp.axes[3] : (gp.axes[1] || 0);
      const dead = (v) => Math.abs(v) < 0.07 ? 0 : (v - Math.sign(v) * 0.07) / 0.93;
      return { x: dead(x), y: dead(y) };
    };
    const btnVal = (slot, i) => slot?.source?.gamepad?.buttons?.[i]?.value ?? 0;
    const btnPressed = (slot, i) => !!slot?.source?.gamepad?.buttons?.[i]?.pressed;
    const btnJustPressed = (slot, i) => {
      if (!slot) return false;
      const p = btnPressed(slot, i);
      const was = !!slot.prevBtn[i];
      slot.prevBtn[i] = p;
      return p && !was;
    };

    // Quick-action face buttons (A, B, X, Y)
    if (btnJustPressed(rightSlot, 5) || btnJustPressed(leftSlot, 5)) {
      this.toggleMenu(); // B or Y opens/closes 3D VR Menu!
    }
    if (btnJustPressed(rightSlot, 4)) {
      this.app.resetActiveVehicle(); // A = Reset vehicle upright in front of you!
      this.planeThrottle = 0;
      this.pulseHaptics(0.45, 30, 'right');
    }
    if (btnJustPressed(leftSlot, 4)) {
      this.app.setVehicle(this.app.state.vehicle === 'car' ? 'plane' : 'car'); // X = Switch Car <-> Plane!
      this.planeThrottle = 0;
      this.pulseHaptics(0.5, 40, 'left');
    }

    // 3. Handle 3D VR Menu Raycast Interaction when menu is open
    const menuOpen = this.menu.group.visible;
    if (menuOpen) {
      for (const slot of [rightSlot, leftSlot]) {
        if (!slot) continue;
        slot.c.updateWorldMatrix(true, false);
        slot.c.getWorldPosition(_v0);
        _v1.copy(_fwd).applyQuaternion(slot.c.getWorldQuaternion(_q0));
        const d = this.menu.hitTestRay(_v0, _v1);
        if (d !== null) {
          slot.ray.visible = true;
          slot.ray.scale.z = d;
          if (btnJustPressed(slot, 0)) {
            if (this.menu.clickHovered()) {
              this.app.audio.playBeep(1040, 0.04, 0.12);
              this.pulseHaptics(0.5, 22, slot.handedness);
            }
          }
          break;
        }
      }
      if (this.menu.dirty) this.menu.draw();
    }

    // 4. Compute RC Control Outputs (only if menu isn't blocking trigger clicks)
    const L = readAxes(leftSlot);
    const R = readAxes(rightSlot);
    const lTrig = menuOpen ? 0 : btnVal(leftSlot, 0);
    const rTrig = menuOpen ? 0 : btnVal(rightSlot, 0);
    const lGrip = btnVal(leftSlot, 1) > 0.5;
    const rGrip = btnVal(rightSlot, 1) > 0.5;

    // Grip tap toggles for plane flaps & flight mode
    if (this.app.state.vehicle === 'plane') {
      if (btnJustPressed(leftSlot, 1)) {
        this.app.cyclePlaneFlaps();
        this.pulseHaptics(0.3, 20, 'left');
      }
      if (btnJustPressed(rightSlot, 1)) {
        this.app.cycleFlightMode();
        this.pulseHaptics(0.35, 25, 'right');
      }
    }

    // Thumbstick click places a quick prop (ramp for car, runway for plane)
    if (btnJustPressed(leftSlot, 3)) {
      this.app.placePropInFront(this.app.state.vehicle === 'car' ? 'ramp' : 'runway');
      this.pulseHaptics(0.4, 30, 'left');
    }

    // Build Car & Plane input structs
    const carInput = {
      // Pistol-grip natural RC feeling: Right Trigger = Gas, Left Trigger = Brake/Reverse,
      // OR Left Stick Y forward/back also works seamlessly!
      throttle: Math.abs(rTrig - lTrig) > 0.04 ? (rTrig - lTrig) : -L.y,
      // Left Stick X (or Right Stick X if moved more) = Steering!
      steer: Math.abs(R.x) > Math.abs(L.x) ? R.x : L.x,
      handbrake: rGrip || lGrip
    };

    // Airplane Authentic Mode 2 / Mode 1 Mapping:
    // Note: Gamepad Y axis is -1 when pushed UP/FORWARD, +1 when pulled DOWN/BACK!
    const isMode1 = this.app.state.radioMode === 'Modo 1';
    const thrStickY = isMode1 ? -R.y : -L.y;   // +1 pushed UP, -1 pulled DOWN
    const elevStickY = isMode1 ? L.y : R.y;    // +1 pulled DOWN (pitch UP!), -1 pushed UP (pitch DOWN!)
    const rudStickX = L.x;                     // -1 Left, +1 Right
    const ailStickX = R.x;                     // -1 Roll Left, +1 Roll Right

    // Real RC Ratchet Throttle Hold: pushing stick UP raises throttle smoothly and HOLDS it!
    // Pulling stick DOWN lowers throttle smoothly down to 0%. Right trigger gives optional direct analog throttle!
    if (!menuOpen) {
      if (rTrig > 0.08) {
        this.planeThrottle = rTrig;
      } else if (Math.abs(thrStickY) > 0.06) {
        this.planeThrottle = Math.max(0, Math.min(1, this.planeThrottle + thrStickY * dt * 0.85));
      }
      if (lTrig > 0.65) this.planeThrottle = Math.max(0, this.planeThrottle - dt * 2.2); // quick cut & wheel brake
    }

    const planeInput = {
      throttle: this.planeThrottle,
      rudder: rudStickX,
      aileron: ailStickX,
      elevator: elevStickY,
      brake: lTrig > 0.35
    };

    // 5. Position & animate the 3D Handheld RC Transmitter between your hands!
    const showTx = this.app.state.showTx && !menuOpen;
    this.txModel.group.visible = showTx;
    if (showTx) {
      const cam = this.renderer.xr.getCamera();
      cam.getWorldPosition(_v0);
      cam.getWorldQuaternion(_q0);
      if (leftSlot && rightSlot) {
        leftSlot.g.getWorldPosition(_v0);
        rightSlot.g.getWorldPosition(_v1);
        this.txModel.group.position.copy(_v0).lerp(_v1, 0.5);
        this.txModel.group.position.y -= 0.02;
        cam.getWorldPosition(_v1);
        this.txModel.group.lookAt(_v1.x, _v1.y, _v1.z);
        this.txModel.group.rotateX(-0.32);
      } else {
        // Fallback gently below gaze
        _v1.set(0, -0.34, -0.45).applyQuaternion(_q0);
        this.txModel.group.position.copy(_v0).add(_v1);
        this.txModel.group.lookAt(_v0);
      }

      const isCar = this.app.state.vehicle === 'car';
      const phys = isCar ? this.app.carPhys : this.app.planePhys;
      this.txModel.update({
        leftX: isCar ? carInput.steer : rudStickX,
        leftY: isCar ? carInput.throttle : (this.planeThrottle * 2 - 1),
        rightX: isCar ? carInput.steer : ailStickX,
        rightY: isCar ? 0 : -elevStickY,
        title: isCar ? 'RC CAR' : 'RC PLANE',
        mode: isCar ? this.app.state.carPreset.toUpperCase() : this.app.state.flightMode,
        speed: phys.speed * 3.6,
        alt: isCar ? Math.max(0, phys.pos.y - this.app.collision.floorY) : phys.altitudeAGL,
        thr: isCar ? Math.abs(carInput.throttle) : this.planeThrottle,
        stall: !isCar && phys.stalling,
        time
      });
    }

    return { carInput, planeInput };
  }
}
