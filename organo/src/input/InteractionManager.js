/**
 * InteractionManager — Unified VR Puro + Realidad Mixta (MR) + PC (Mouse/Keyboard) + Mobile Multi-Touch
 * - PC Mouse: Left-click & glissando drag on all 215 3D keys, click 16 3D drawstops, drag 3D Swell pedal!
 *   Dragging empty space or Right-drag orbits smoothly around the Organ & Cathedral!
 * - PC Keyboard: 2 full octaves polyphonic (`Z..M` & `Q..I`), manual switcher `1..4`, octave `[`/`]`,
 *   WASD free walk exploration, `Tab` X-Ray toggle!
 * - Mobile Touch: Multi-touch 3D raycast playing + 2-finger pinch/orbit!
 * - WebXR VR Puro (`immersive-vr`) & Mixed Reality (`immersive-ar`):
 *   * Dual VR controllers with gilded laser rays, glissando trigger playing & haptic feedback!
 *   * Bare-Hand Tracking (`XRHand`) direct fingertip physical poking on keys & drawstops!
 *   * Thumbstick smooth locomotion & snap-turn inside the 56m Cathedral!
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { XRControllerModelFactory } from 'three/examples/jsm/webxr/XRControllerModelFactory.js';
import { XRHandModelFactory } from 'three/examples/jsm/webxr/XRHandModelFactory.js';

// Computer Keyboard -> Semitone Offset from base octave (2 full octaves!)
const PC_KEY_MAP = {
  // Lower octave (C..E+)
  KeyZ: 0, KeyS: 1, KeyX: 2, KeyD: 3, KeyC: 4, KeyV: 5,
  KeyG: 6, KeyB: 7, KeyH: 8, KeyN: 9, KeyJ: 10, KeyM: 11, Comma: 12,
  // Upper octave (C+1..F+2)
  KeyQ: 12, Digit2: 13, KeyW: 14, Digit3: 15, KeyE: 16, KeyR: 17,
  Digit5: 18, KeyT: 19, Digit6: 20, KeyY: 21, Digit7: 22, KeyU: 23,
  KeyI: 24, Digit9: 25, KeyO: 26, Digit0: 27, KeyP: 28,
};

export const CAMERA_PRESETS = {
  console: {
    label: '🎹 Consola Organista',
    pos: [0.0, 1.54, -1.78],
    target: [0.0, 0.94, -0.78],
  },
  facade: {
    label: '⛪ Gran Fachada',
    pos: [0.0, 4.6, -15.5],
    target: [0.0, 6.8, 0.4],
  },
  nave: {
    label: '🏛️ Nave Catedral',
    pos: [0.0, 2.2, -3.5],
    target: [0.0, 4.2, -40.0],
  },
  internal: {
    label: '⚙️ Mecánica Interior',
    pos: [2.5, 2.75, -1.2],
    target: [-0.3, 2.85, 1.2],
    xray: 0.92,
  },
  bellows: {
    label: '🌬️ Fuelles y Viento',
    pos: [-2.8, 2.2, 4.6],
    target: [0.4, 1.35, 2.9],
    xray: 0.88,
  },
  aerial: {
    label: '🕊️ Bóvedas Góticas',
    pos: [-5.4, 12.8, -22.0],
    target: [0.0, 6.2, -2.0],
  },
};

export class InteractionManager {
  constructor(renderer, scene, camera, organRig, atmosphere, callbacks) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.organRig = organRig;
    this.atmosphere = atmosphere;
    this.cb = callbacks; // { pressKey, releaseKey, toggleStop, setSwell, setXRay, onModeChange }

    // XR User Rig (holds camera + controllers + hands so we can seat/move the XR player cleanly!)
    this.xrRig = new THREE.Group();
    this.xrRig.name = 'WebXR_User_Rig';
    this.scene.add(this.xrRig);
    this.xrRig.add(this.camera);

    // OrbitControls for PC & Mobile
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxDistance = 54;
    this.controls.minDistance = 0.45;
    this.controls.target.set(...CAMERA_PRESETS.console.target);
    this.camera.position.set(...CAMERA_PRESETS.console.pos);
    this.controls.update();

    // Camera smooth transition target
    this.camAnim = null;

    // Keyboard & playing state
    this.activeManual = 'GO'; // 'POS' | 'GO' | 'REC' | 'PED'
    this.baseOctaveMidi = 48; // C3
    this.walkMode = false;
    this.walkKeys = new Set();
    this.heldPcKeys = new Map(); // code -> { div, midi }

    // Pointer / Multi-Touch 3D playing state
    this.raycaster = new THREE.Raycaster();
    this.pointerHeldKey = new Map(); // pointerId -> { div, midi }
    this.draggingSwellPointer = null;
    this.swellDragStartY = 0;
    this.swellDragStartVal = 0.78;

    // WebXR State
    this.xrSession = null;
    this.xrMode = null; // 'immersive-vr' | 'immersive-ar' | null
    this.xrControllers = [];
    this.xrHands = [];
    this.xrControllerHeldKey = [null, null];
    this.xrHandPressedKeys = new Map(); // `${handIdx}:${joint}` -> { div, midi }
    this.xrSnapCooldown = 0;

    this._bindPointerEvents();
    this._bindKeyboardEvents();
    this._setupWebXRControllersAndHands();
  }

  goToCameraPreset(presetKey) {
    const p = CAMERA_PRESETS[presetKey];
    if (!p) return;
    if (this.xrSession) {
      // In VR, teleport the XR rig to a comfortable standing/seated viewpoint facing the target
      this.xrRig.position.set(p.pos[0], Math.max(-5.2, p.pos[1] - 1.45), p.pos[2]);
      const dx = p.target[0] - p.pos[0];
      const dz = p.target[2] - p.pos[2];
      this.xrRig.rotation.y = Math.atan2(-dx, -dz);
      if (p.xray !== undefined) this.cb.setXRay(p.xray);
      return;
    }
    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(...p.pos),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(...p.target),
      t: 0,
    };
    if (p.xray !== undefined) {
      this.cb.setXRay(p.xray);
    } else if (presetKey === 'console' || presetKey === 'facade' || presetKey === 'nave') {
      this.cb.setXRay(0.0);
    }
  }

  // ============================================================================
  // PC MOUSE + MOBILE MULTI-TOUCH DIRECT 3D RAYCASTING (KEYS, STOPS & SWELL!)
  // ============================================================================
  _raycastPointer(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const targets = [
      ...this.organRig.interactiveKeyMeshes,
      ...this.organRig.interactiveStopMeshes,
      ...this.organRig.interactiveSwellMeshes,
    ];
    const hits = this.raycaster.intersectObjects(targets, false);
    return hits.length > 0 ? hits[0] : null;
  }

  _bindPointerEvents() {
    const dom = this.renderer.domElement;
    dom.style.touchAction = 'none';

    dom.addEventListener('pointerdown', (e) => {
      if (this.xrSession) return;
      // Right-click or middle-click always reserved for OrbitControls
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const hit = this._raycastPointer(e.clientX, e.clientY);
      if (!hit) return;

      const itype = hit.object?.userData?.interactiveType;
      if (itype === 'key') {
        const keyRec = this.organRig.getKeyRecordFromIntersection(hit);
        if (keyRec) {
          this.controls.enabled = false;
          dom.setPointerCapture(e.pointerId);
          this.pointerHeldKey.set(e.pointerId, { div: keyRec.div, midi: keyRec.midi });
          this.cb.pressKey(keyRec.div, keyRec.midi, 112);
        }
      } else if (itype === 'drawstop' && hit.instanceId !== undefined) {
        this.controls.enabled = false;
        this.cb.toggleStop(hit.instanceId);
        setTimeout(() => { this.controls.enabled = true; }, 40);
      } else if (itype === 'swell') {
        this.controls.enabled = false;
        dom.setPointerCapture(e.pointerId);
        this.draggingSwellPointer = e.pointerId;
        this.swellDragStartY = e.clientY;
        this.swellDragStartVal = this.organRig.swellTarget;
      }
    });

    dom.addEventListener('pointermove', (e) => {
      if (this.xrSession) return;
      // Swell pedal vertical drag
      if (this.draggingSwellPointer === e.pointerId) {
        const dy = this.swellDragStartY - e.clientY;
        this.cb.setSwell(Math.max(0, Math.min(1, this.swellDragStartVal + dy / 180)));
        return;
      }
      // Smooth Glissando playing while dragging across 3D organ keys!
      if (this.pointerHeldKey.has(e.pointerId)) {
        const prev = this.pointerHeldKey.get(e.pointerId);
        const hit = this._raycastPointer(e.clientX, e.clientY);
        const nextRec = hit && hit.object?.userData?.interactiveType === 'key'
          ? this.organRig.getKeyRecordFromIntersection(hit)
          : null;
        if (nextRec && (nextRec.div !== prev.div || nextRec.midi !== prev.midi)) {
          this.cb.releaseKey(prev.div, prev.midi);
          this.pointerHeldKey.set(e.pointerId, { div: nextRec.div, midi: nextRec.midi });
          this.cb.pressKey(nextRec.div, nextRec.midi, 108);
        }
      }
    });

    const endPointer = (e) => {
      if (this.draggingSwellPointer === e.pointerId) {
        this.draggingSwellPointer = null;
        this.controls.enabled = true;
      }
      if (this.pointerHeldKey.has(e.pointerId)) {
        const prev = this.pointerHeldKey.get(e.pointerId);
        this.cb.releaseKey(prev.div, prev.midi);
        this.pointerHeldKey.delete(e.pointerId);
        if (this.pointerHeldKey.size === 0) {
          this.controls.enabled = true;
        }
      }
    };
    dom.addEventListener('pointerup', endPointer);
    dom.addEventListener('pointercancel', endPointer);
  }

  // ============================================================================
  // PC COMPUTER KEYBOARD (2 FULL OCTAVES + MANUALS + X-RAY + WASD EXPLORATION!)
  // ============================================================================
  _bindKeyboardEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      // Manual quick switchers 1..4 (only when not playing black keys or with Alt/Shift, OR F1-F4)
      if (e.code === 'F1') { e.preventDefault(); this.activeManual = 'POS'; this.cb.onManualChange('POS'); return; }
      if (e.code === 'F2') { e.preventDefault(); this.activeManual = 'GO'; this.cb.onManualChange('GO'); return; }
      if (e.code === 'F3') { e.preventDefault(); this.activeManual = 'REC'; this.cb.onManualChange('REC'); return; }
      if (e.code === 'F4') { e.preventDefault(); this.activeManual = 'PED'; this.cb.onManualChange('PED'); return; }

      if (e.code === 'Tab') {
        e.preventDefault();
        this.cb.setXRay(this.organRig.xrayLevel > 0.3 ? 0.0 : 0.92);
        return;
      }
      if (e.code === 'BracketLeft' || e.code === 'Minus') {
        this.baseOctaveMidi = Math.max(36, this.baseOctaveMidi - 12);
        this.cb.onOctaveChange(this.baseOctaveMidi);
        return;
      }
      if (e.code === 'BracketRight' || e.code === 'Equal') {
        this.baseOctaveMidi = Math.min(72, this.baseOctaveMidi + 12);
        this.cb.onOctaveChange(this.baseOctaveMidi);
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        this.walkKeys.add(e.code);
        return;
      }
      if (this.walkMode && ['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        this.walkKeys.add(e.code);
        return;
      }

      const semi = PC_KEY_MAP[e.code];
      if (semi !== undefined) {
        const div = this.activeManual;
        const base = div === 'PED' ? 36 : this.baseOctaveMidi;
        const maxMidi = div === 'PED' ? 67 : 96;
        const midi = Math.max(36, Math.min(maxMidi, base + semi));
        this.heldPcKeys.set(e.code, { div, midi });
        this.cb.pressKey(div, midi, 110);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.walkKeys.delete(e.code);
      if (this.heldPcKeys.has(e.code)) {
        const { div, midi } = this.heldPcKeys.get(e.code);
        this.cb.releaseKey(div, midi);
        this.heldPcKeys.delete(e.code);
      }
    });

    window.addEventListener('blur', () => {
      for (const { div, midi } of this.heldPcKeys.values()) {
        this.cb.releaseKey(div, midi);
      }
      this.heldPcKeys.clear();
      this.walkKeys.clear();
    });
  }

  // ============================================================================
  // WEBXR PURE VR (`immersive-vr`) & MIXED REALITY (`immersive-ar`) + HAND TRACKING
  // ============================================================================
  _setupWebXRControllersAndHands() {
    const ctrlFactory = new XRControllerModelFactory();
    const handFactory = new XRHandModelFactory();

    const laserGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -3.5),
    ]);
    const laserMat = new THREE.LineBasicMaterial({
      color: 0xffd278,
      transparent: true,
      opacity: 0.75,
    });

    for (let i = 0; i < 2; i++) {
      const controller = this.renderer.xr.getController(i);
      const laser = new THREE.Line(laserGeo, laserMat.clone());
      laser.name = `XR_Laser_${i}`;
      controller.add(laser);

      controller.addEventListener('selectstart', () => this._onXRSelectStart(i, controller));
      controller.addEventListener('selectend', () => this._onXRSelectEnd(i));
      controller.addEventListener('squeezestart', () => {
        // Grip button toggles X-Ray cutaway (left) or teleports back to Organist Bench (right)!
        if (i === 0) {
          this.cb.setXRay(this.organRig.xrayLevel > 0.3 ? 0.0 : 0.92);
        } else {
          this._seatXRUserAtConsole();
        }
      });

      this.xrRig.add(controller);
      this.xrControllers.push({ controller, laser, index: i });

      // Visual 3D Controller Grip Model
      const grip = this.renderer.xr.getControllerGrip(i);
      grip.add(ctrlFactory.createControllerModel(grip));
      this.xrRig.add(grip);

      // Bare-Hand Tracking (`XRHand`) Model + Joint Collision!
      const hand = this.renderer.xr.getHand(i);
      hand.add(handFactory.createHandModel(hand, 'mesh'));
      this.xrRig.add(hand);
      this.xrHands.push(hand);
    }
  }

  _pulseHaptics(controllerIdx, intensity = 0.35, durationMs = 24) {
    const session = this.renderer.xr.getSession();
    if (!session) return;
    const src = session.inputSources[controllerIdx];
    const act = src?.gamepad?.hapticActuators?.[0];
    if (act && act.pulse) {
      act.pulse(intensity, durationMs).catch(() => {});
    }
  }

  _raycastXRController(controller) {
    const tempMat = new THREE.Matrix4().identity().extractRotation(controller.matrixWorld);
    this.raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
    this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMat);
    const targets = [
      ...this.organRig.interactiveKeyMeshes,
      ...this.organRig.interactiveStopMeshes,
      ...this.organRig.interactiveSwellMeshes,
    ];
    const hits = this.raycaster.intersectObjects(targets, false);
    return hits.length > 0 ? hits[0] : null;
  }

  _onXRSelectStart(idx, controller) {
    const hit = this._raycastXRController(controller);
    if (!hit) return;
    const itype = hit.object?.userData?.interactiveType;
    if (itype === 'key') {
      const rec = this.organRig.getKeyRecordFromIntersection(hit);
      if (rec) {
        this.xrControllerHeldKey[idx] = { div: rec.div, midi: rec.midi };
        this.cb.pressKey(rec.div, rec.midi, 114);
        this._pulseHaptics(idx, 0.35, 22);
      }
    } else if (itype === 'drawstop' && hit.instanceId !== undefined) {
      this.cb.toggleStop(hit.instanceId);
      this._pulseHaptics(idx, 0.65, 40);
    } else if (itype === 'swell') {
      const next = this.organRig.swellTarget > 0.5 ? 0.15 : 0.95;
      this.cb.setSwell(next);
      this._pulseHaptics(idx, 0.45, 30);
    }
  }

  _onXRSelectEnd(idx) {
    const held = this.xrControllerHeldKey[idx];
    if (held) {
      this.cb.releaseKey(held.div, held.midi);
      this.xrControllerHeldKey[idx] = null;
    }
  }

  _seatXRUserAtConsole() {
    // Seat/stand the VR/MR player squarely at the 3-manual Console facing the Giant Organ (+Z in Three.js)!
    const scale = this.organRig.root.scale.x;
    this.xrRig.position.set(0.0, 0.0, -1.68 * scale);
    this.xrRig.rotation.set(0, Math.PI, 0);
  }

  async checkXRSupport() {
    const out = { vr: false, mr: false };
    if (!navigator.xr) return out;
    try { out.vr = await navigator.xr.isSessionSupported('immersive-vr'); } catch {}
    try { out.mr = await navigator.xr.isSessionSupported('immersive-ar'); } catch {}
    return out;
  }

  async enterXR(mode) {
    if (!navigator.xr) {
      alert('WebXR no está disponible en este navegador. Abre esta URL HTTPS desde Meta Quest Browser, Apple Vision Pro, o Chrome Android/VR.');
      return false;
    }
    if (this.xrSession) {
      await this.xrSession.end();
      return false;
    }
    const isMR = mode === 'immersive-ar';
    const sessionInit = {
      optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking', 'layers'],
    };
    try {
      const session = await navigator.xr.requestSession(mode, sessionInit);
      this.xrSession = session;
      this.xrMode = mode;

      // Mixed Reality hides stone cathedral enclosure + makes WebGL alpha transparent for real-world passthrough!
      this.atmosphere.setCathedralVisible(!isMR);
      this.renderer.setClearAlpha(isMR ? 0.0 : 1.0);
      this.controls.enabled = false;

      if (isMR) {
        // Default comfortable MR salon scale (0.45x fits a monumental cathedral organ right in your living room!)
        this.setOrganMRScale(0.55);
      } else {
        this.setOrganMRScale(1.0);
      }
      this._seatXRUserAtConsole();

      session.addEventListener('end', () => {
        this.xrSession = null;
        this.xrMode = null;
        this.atmosphere.setCathedralVisible(true);
        this.renderer.setClearAlpha(1.0);
        this.setOrganMRScale(1.0);
        this.xrRig.position.set(0, 0, 0);
        this.xrRig.rotation.set(0, 0, 0);
        this.controls.enabled = true;
        this.goToCameraPreset('console');
        if (this.cb.onXRModeChange) this.cb.onXRModeChange(null);
      });

      await this.renderer.xr.setSession(session);
      if (this.cb.onXRModeChange) this.cb.onXRModeChange(mode);
      return true;
    } catch (err) {
      console.error('WebXR session failed:', err);
      alert(`No se pudo iniciar ${isMR ? 'Realidad Mixta (MR)' : 'VR Puro'}: ${err.message}`);
      return false;
    }
  }

  setOrganMRScale(scale) {
    const s = Math.max(0.2, Math.min(1.0, scale));
    this.organRig.root.scale.set(s, s, s);
    if (this.xrMode === 'immersive-ar') {
      this._seatXRUserAtConsole();
    }
  }

  _updateXRControllersAndHands(dt) {
    const session = this.renderer.xr.getSession();
    if (!session) return;

    // 1. Controller glissando while holding trigger + laser length highlight + Thumbstick locomotion!
    this.xrSnapCooldown = Math.max(0, this.xrSnapCooldown - dt);
    const sources = Array.from(session.inputSources || []);
    for (let i = 0; i < this.xrControllers.length; i++) {
      const { controller, laser } = this.xrControllers[i];
      const hit = this._raycastXRController(controller);
      if (hit) {
        laser.scale.z = Math.min(1.0, hit.distance / 3.5);
        laser.material.color.setHex(0x66ffbb);
        // Smooth glissando if trigger is currently held on a key
        const held = this.xrControllerHeldKey[i];
        if (held && hit.object?.userData?.interactiveType === 'key') {
          const next = this.organRig.getKeyRecordFromIntersection(hit);
          if (next && (next.div !== held.div || next.midi !== held.midi)) {
            this.cb.releaseKey(held.div, held.midi);
            this.xrControllerHeldKey[i] = { div: next.div, midi: next.midi };
            this.cb.pressKey(next.div, next.midi, 110);
            this._pulseHaptics(i, 0.25, 16);
          }
        }
      } else {
        laser.scale.z = 1.0;
        laser.material.color.setHex(0xffd278);
      }

      // Thumbstick smooth movement (Left) & snap-turn (Right) inside the 56m Gothic Cathedral!
      const gp = sources[i]?.gamepad;
      if (gp && gp.axes && gp.axes.length >= 4) {
        const axX = gp.axes[2] || 0;
        const axY = gp.axes[3] || 0;
        if (sources[i].handedness === 'left' && (Math.abs(axX) > 0.16 || Math.abs(axY) > 0.16)) {
          const fwd = new THREE.Vector3();
          this.camera.getWorldDirection(fwd);
          fwd.y = 0;
          fwd.normalize();
          const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
          const speed = 3.2 * dt;
          this.xrRig.position.addScaledVector(fwd, -axY * speed);
          this.xrRig.position.addScaledVector(right, axX * speed);
        } else if (sources[i].handedness === 'right' && Math.abs(axX) > 0.65 && this.xrSnapCooldown <= 0) {
          this.xrRig.rotation.y -= Math.sign(axX) * (Math.PI / 6);
          this.xrSnapCooldown = 0.30;
        }
      }
    }

    // 2. Bare-Hand Tracking (`XRHand`) direct fingertip physical poking on the 3 manuals!
    const tipJoints = ['index-finger-tip', 'middle-finger-tip', 'ring-finger-tip', 'thumb-tip', 'pinky-finger-tip'];
    const organInv = new THREE.Matrix4().copy(this.organRig.root.matrixWorld).invert();
    const tipLocal = new THREE.Vector3();

    this.xrHands.forEach((hand, hIdx) => {
      if (!hand.joints) return;
      for (const jName of tipJoints) {
        const joint = hand.joints[jName];
        const mapKey = `${hIdx}:${jName}`;
        if (!joint || !joint.visible) {
          if (this.xrHandPressedKeys.has(mapKey)) {
            const old = this.xrHandPressedKeys.get(mapKey);
            this.cb.releaseKey(old.div, old.midi);
            this.xrHandPressedKeys.delete(mapKey);
          }
          continue;
        }
        // Transform fingertip world pos into Organ Local Space (automatically works at ANY MR scale!)
        joint.getWorldPosition(tipLocal).applyMatrix4(organInv);
        // Find closest manual key within finger poke bounding box!
        let foundKey = null;
        for (const k of this.organRig.keysByUid) {
          if (k.isPedal) continue;
          // Visible front key surface lies from z = pivot.z - 0.26 to pivot.z - 0.11
          const dx = Math.abs(tipLocal.x - k.pivot[0]);
          const dy = tipLocal.y - k.pivot[1];
          const dz = tipLocal.z - k.pivot[2];
          if (dx < 0.012 && dy > -0.025 && dy < 0.022 && dz > -0.265 && dz < -0.10) {
            foundKey = k;
            if (k.isSharp) break; // Prefer raised sharp if touching it
          }
        }
        const prev = this.xrHandPressedKeys.get(mapKey);
        if (foundKey && (!prev || prev.div !== foundKey.div || prev.midi !== foundKey.midi)) {
          if (prev) this.cb.releaseKey(prev.div, prev.midi);
          this.xrHandPressedKeys.set(mapKey, { div: foundKey.div, midi: foundKey.midi });
          this.cb.pressKey(foundKey.div, foundKey.midi, 108);
        } else if (!foundKey && prev) {
          this.cb.releaseKey(prev.div, prev.midi);
          this.xrHandPressedKeys.delete(mapKey);
        }
      }
    });
  }

  update(dt) {
    // 1. Smooth Camera Preset Glide
    if (this.camAnim && !this.xrSession) {
      this.camAnim.t = Math.min(1.0, this.camAnim.t + dt * 1.45);
      const e = 1 - Math.pow(1 - this.camAnim.t, 3);
      this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, e);
      this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, e);
      if (this.camAnim.t >= 1.0) this.camAnim = null;
    }

    // 2. Arrow keys / WASD cathedral free exploration
    if (!this.xrSession && this.walkKeys.size > 0) {
      const fwd = new THREE.Vector3();
      this.camera.getWorldDirection(fwd);
      fwd.normalize();
      const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
      const sp = 5.5 * dt;
      const move = new THREE.Vector3();
      if (this.walkKeys.has('ArrowUp') || this.walkKeys.has('KeyW')) move.addScaledVector(fwd, sp);
      if (this.walkKeys.has('ArrowDown') || this.walkKeys.has('KeyS')) move.addScaledVector(fwd, -sp);
      if (this.walkKeys.has('ArrowRight') || this.walkKeys.has('KeyD')) move.addScaledVector(right, sp);
      if (this.walkKeys.has('ArrowLeft') || this.walkKeys.has('KeyA')) move.addScaledVector(right, -sp);
      this.camera.position.add(move);
      this.controls.target.add(move);
    }

    if (!this.xrSession) {
      this.controls.update();
    } else {
      this._updateXRControllersAndHands(dt);
    }
  }
}
