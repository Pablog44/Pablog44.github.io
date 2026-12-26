// Main Application Controller for RC Lab MR (Three.js + WebXR MR/VR + PCVR Link + Desktop/USB RC Radio)
import * as THREE from 'three';
import { createEnvMap } from './textures.js';
import { createRCCarModel, createRCPlaneModel } from './models.js';
import { WorldCollision } from './worldCollision.js';
import { EnvironmentManager } from './environment.js';
import { RCCarPhysics } from './carPhysics.js';
import { RCPlanePhysics } from './planePhysics.js';
import { RCAudioEngine } from './audio.js';
import { XRManager } from './xrManager.js';

/** Lightweight Instanced/Recycled Particle Pool for tire smoke, dust, impact sparks & wingtip trails */
class ParticleSystem {
  constructor(scene, maxCount = 90) {
    this.maxCount = maxCount;
    this.particles = [];
    this.cursor = 0;

    const geo = new THREE.SphereGeometry(0.025, 6, 5);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false });
    this.mesh = new THREE.InstancedMesh(geo, mat, maxCount);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;

    const dummy = new THREE.Object3D();
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    for (let i = 0; i < maxCount; i++) {
      this.particles.push({ alive: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), age: 0, life: 0.5, size: 1 });
      this.mesh.setMatrixAt(i, dummy.matrix);
    }
    this.dummy = dummy;
    this.color = new THREE.Color();
    scene.add(this.mesh);
  }

  spawn(pos, vel, { life = 0.45, size = 1.0, hex = 0xdce4ee } = {}) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxCount;
    p.alive = true;
    p.pos.copy(pos);
    p.vel.copy(vel);
    p.age = 0;
    p.life = life;
    p.size = size;
    this.color.setHex(hex);
    if (this.mesh.setColorAt) {
      this.mesh.setColorAt(this.cursor === 0 ? this.maxCount - 1 : this.cursor - 1, this.color);
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    }
  }

  update(dt) {
    let any = false;
    for (let i = 0; i < this.maxCount; i++) {
      const p = this.particles[i];
      if (!p.alive) continue;
      any = true;
      p.age += dt;
      if (p.age >= p.life) {
        p.alive = false;
        this.dummy.scale.setScalar(0);
        this.dummy.updateMatrix();
        this.mesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      p.pos.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(Math.max(0, 1 - dt * 2.5));
      const t = p.age / p.life;
      const sc = p.size * (0.4 + t * 1.4) * (1 - t);
      this.dummy.position.copy(p.pos);
      this.dummy.scale.setScalar(Math.max(0.001, sc));
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    if (any) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

class RCLabApp {
  constructor() {
    this.container = document.getElementById('canvas-container');

    // Auto-detect Standalone Mobile VR Headset vs Desktop/PCVR GPU
    const ua = navigator.userAgent || '';
    const isStandaloneHeadset = /OculusBrowser|Quest|Pico|Mobile VR/i.test(ua);

    this.state = {
      vehicle: 'car',          // 'car' | 'plane'
      carPreset: 'buggy',      // 'buggy' | 'drift' | 'crawler'
      planePreset: 'trainer',  // 'trainer' | 'acro'
      flightMode: 'SAFE',      // 'SAFE' | 'AS3X' | 'ACRO'
      flightEnv: 'indoor',     // 'indoor' | 'park'
      radioMode: 'Modo 2',     // 'Modo 2' | 'Modo 1'
      vrEnv: 'room',           // 'room' | 'airfield'
      cameraMode: 'los',       // 'los' (Real RC Pilot Line-of-Sight!) | 'chase' | 'fpv'
      quality: isStandaloneHeadset ? 'standalone' : 'pcvr_high',
      scale: 1.0,
      carGyro: 0.35,
      carSpeedLimit: 0.78,
      carGrip: 1.0,
      showWire: false,
      occlusion: false,
      showTx: true,
      usbRcRadio: false,       // Toggle if user plugs in a real RadioMaster/FrSky/Spektrum USB HID radio!
      desktopPlaying: false
    };

    // --- 1. Three.js WebGLRenderer (alpha: true required for Mixed Reality Passthrough!) ---
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isStandaloneHeadset ? 1.5 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.xr.enabled = true;
    this.container.appendChild(this.renderer.domElement);

    // --- 2. Scene, Lighting & Procedural PBR Reflections ---
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.03, 240);
    this.pilotPos = new THREE.Vector3(0, 1.62, 2.2);
    this.camera.position.copy(this.pilotPos);

    this.scene.environment = createEnvMap(this.renderer, isStandaloneHeadset ? 'low' : 'high');

    this.hemiLight = new THREE.HemisphereLight(0xeef6ff, 0x4b4238, 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff7ea, 2.2);
    this.sunLight.position.set(5.5, 11.0, 4.5);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.015;
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 36;
    const d = 9.5;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.scene.add(this.sunLight, this.sunLight.target);

    // --- 3. Core Subsystems ---
    this.collision = new WorldCollision(this.scene);
    this.env = new EnvironmentManager(this.scene, this.collision);
    this.audio = new RCAudioEngine();
    this.particles = new ParticleSystem(this.scene, isStandaloneHeadset ? 50 : 120);
    this.xr = new XRManager(this);

    // --- 4. RC Vehicles (Models + 120Hz Physics) ---
    this.carPhys = new RCCarPhysics(this.collision, this.state.carPreset);
    this.planePhys = new RCPlanePhysics(this.collision, this.state.planePreset);
    this.carModel = null;
    this.planeModel = null;

    this._rebuildCarModel();
    this._rebuildPlaneModel();
    this.env.setMode(this.state.vrEnv);
    this.setQuality(this.state.quality, true);
    this.setVehicle('car');
    this.resetActiveVehicle();

    // --- 5. Desktop Keyboard & Gamepad / USB RC Radio State ---
    this.keys = new Set();
    this.desktopPlaneThrottle = 0;
    this._bindEvents();
    this._setupUI();

    // --- 6. Start WebXR-compatible Animation Loop ---
    this.clock = new THREE.Clock();
    this.accum = 0;
    this.elapsed = 0;
    this.hudTimer = 0;
    this.fpsFrames = 0;
    this.fpsTimer = 0;
    this.currentFps = 60;
    this.renderer.setAnimationLoop((t, frame) => this._loop(frame));
  }

  _rebuildCarModel() {
    if (this.carModel) this.scene.remove(this.carModel.root);
    const dynLights = this.state.quality !== 'standalone';
    this.carModel = createRCCarModel(this.state.carPreset, dynLights);
    this.carModel.root.scale.setScalar(this.state.scale);
    this.carModel.root.visible = this.state.vehicle === 'car';
    this.scene.add(this.carModel.root);
  }

  _rebuildPlaneModel() {
    if (this.planeModel) this.scene.remove(this.planeModel.root);
    const dynLights = this.state.quality !== 'standalone';
    this.planeModel = createRCPlaneModel(this.state.planePreset, dynLights);
    this.planeModel.root.scale.setScalar(this.state.scale);
    this.planeModel.root.visible = this.state.vehicle === 'plane';
    this.scene.add(this.planeModel.root);
  }

  // --- Public State Setters (shared by 2D HTML UI and 3D In-VR Menu!) ---
  setVehicle(v) {
    this.state.vehicle = v === 'plane' ? 'plane' : 'car';
    if (this.carModel) this.carModel.root.visible = this.state.vehicle === 'car';
    if (this.planeModel) this.planeModel.root.visible = this.state.vehicle === 'plane';
    this.desktopPlaneThrottle = 0;
    this.xr.planeThrottle = 0;
    this.resetActiveVehicle();
    this._syncUI();
    this.showToast(this.state.vehicle === 'car' ? '🚗 Coche RC activo' : '✈️ Avión RC activo — Sube gas para despegar');
  }

  setCarPreset(p) {
    this.state.carPreset = p;
    this.carPhys.setPreset(p);
    this._rebuildCarModel();
    this.resetActiveVehicle();
    this._syncUI();
  }

  setPlanePreset(p) {
    this.state.planePreset = p;
    this.planePhys.setVariant(p);
    this._rebuildPlaneModel();
    this.resetActiveVehicle();
    this._syncUI();
  }

  setFlightMode(m) {
    this.state.flightMode = m;
    this.planePhys.flightMode = m;
    this._syncUI();
    this.audio.playBeep(m === 'SAFE' ? 660 : (m === 'AS3X' ? 880 : 1120), 0.06, 0.12);
    this.showToast(`Modo de vuelo: ${m === 'SAFE' ? 'SAFE (Auto-nivelado)' : m === 'AS3X' ? 'AS3X (Gyro 3 ejes)' : 'ACRO (Manual puro)'}`);
  }

  cycleFlightMode() {
    const order = ['SAFE', 'AS3X', 'ACRO'];
    const next = order[(order.indexOf(this.state.flightMode) + 1) % order.length];
    this.setFlightMode(next);
  }

  cyclePlaneFlaps() {
    const next = this.planePhys.flaps < 0.2 ? 0.5 : (this.planePhys.flaps < 0.8 ? 1.0 : 0.0);
    this.planePhys.flaps = next;
    this.audio.playBeep(520 + next * 320, 0.05, 0.1);
    this.showToast(`Flaps: ${Math.round(next * 100)}%`);
  }

  toggleRadioMode() {
    this.state.radioMode = this.state.radioMode === 'Modo 2' ? 'Modo 1' : 'Modo 2';
    this._syncUI();
    this.showToast(`Emisora: ${this.state.radioMode}`);
  }

  toggleFlightEnv() {
    this.state.flightEnv = this.state.flightEnv === 'indoor' ? 'park' : 'indoor';
    this.planePhys.setFlightEnv(this.state.flightEnv);
    this._syncUI();
    this.showToast(this.state.flightEnv === 'indoor' ? 'Velocidad Micro-RC (Interior Casa)' : 'Velocidad Park-Flyer (Exterior)');
  }

  cycleCarGyro() {
    const vals = [0, 0.35, 0.70];
    const idx = vals.findIndex(v => Math.abs(v - this.state.carGyro) < 0.1);
    this.state.carGyro = vals[(idx + 1) % vals.length];
    this.carPhys.gyroAssist = this.state.carGyro;
    this._syncUI();
  }

  cycleCarSpeedLimit() {
    const vals = [0.55, 0.78, 1.0];
    const idx = vals.findIndex(v => Math.abs(v - this.state.carSpeedLimit) < 0.08);
    this.state.carSpeedLimit = vals[(idx + 1) % vals.length];
    this.carPhys.speedLimit = this.state.carSpeedLimit;
    this._syncUI();
  }

  cycleCarGrip() {
    const vals = [0.65, 1.0, 1.25];
    const idx = vals.findIndex(v => Math.abs(v - this.state.carGrip) < 0.1);
    this.state.carGrip = vals[(idx + 1) % vals.length];
    this.carPhys.surfaceGrip = this.state.carGrip;
    this._syncUI();
  }

  cycleScale() {
    const vals = [0.72, 1.0, 1.28];
    const idx = vals.findIndex(v => Math.abs(v - this.state.scale) < 0.1);
    this.state.scale = vals[(idx + 1) % vals.length];
    this.carPhys.setScale(this.state.scale);
    this.planePhys.setScale(this.state.scale);
    if (this.carModel) this.carModel.root.scale.setScalar(this.state.scale);
    if (this.planeModel) this.planeModel.root.scale.setScalar(this.state.scale);
    this._syncUI();
  }

  toggleWireframe() {
    this.state.showWire = !this.state.showWire;
    this.collision.setShowWireframe(this.state.showWire);
    this.env.setGridVisible(this.state.showWire);
    this._syncUI();
  }

  toggleOcclusion() {
    this.state.occlusion = !this.state.occlusion;
    this.collision.setOcclusion(this.state.occlusion);
    this._syncUI();
  }

  toggleTransmitter3D() {
    this.state.showTx = !this.state.showTx;
    this._syncUI();
  }

  setVREnv(env) {
    this.state.vrEnv = env === 'airfield' ? 'airfield' : 'room';
    if (!this.xr.isAR) {
      this.env.setMode(this.state.vrEnv);
    }
    // Automatically match indoor micro-RC speed to living room & park-flyer speed to airfield!
    this.state.flightEnv = this.state.vrEnv === 'airfield' ? 'park' : 'indoor';
    this.planePhys.setFlightEnv(this.state.flightEnv);
    this.resetActiveVehicle();
    this._syncUI();
  }

  /** Apply Standalone Quest vs PCVR Link Alto vs PCVR Link Ultra graphics settings */
  setQuality(q, silent = false) {
    this.state.quality = q;
    const isStandalone = q === 'standalone';
    const isUltra = q === 'pcvr_ultra';

    const shadowRes = isStandalone ? 1024 : (isUltra ? 4096 : 2048);
    if (this.sunLight.shadow.mapSize.width !== shadowRes) {
      this.sunLight.shadow.mapSize.set(shadowRes, shadowRes);
      if (this.sunLight.shadow.map) {
        this.sunLight.shadow.map.dispose();
        this.sunLight.shadow.map = null;
      }
    }

    if (!this.xr.isActive) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isStandalone ? 1.25 : (isUltra ? 2.0 : 1.5)));
    } else {
      try { this.renderer.xr.setFoveation(isStandalone ? 1.0 : (isUltra ? 0.0 : 0.35)); } catch {}
    }

    const dynLights = !isStandalone;
    if (this.carModel) this.carModel.setHeadlights(dynLights, isUltra ? 3.2 : 2.2);
    if (this.planeModel) this.planeModel.landSpot.intensity = dynLights ? (isUltra ? 3.0 : 2.0) : 0;

    this._syncUI();
    if (!silent) {
      const labels = { standalone: 'Gafas Standalone (90Hz Opt.)', pcvr_high: 'PCVR Link · Alto', pcvr_ultra: 'PCVR Link · Ultra 4K' };
      this.showToast(`Gráficos: ${labels[q] || q}`);
    }
  }

  resetActiveVehicle() {
    let pos, yaw;
    if (this.xr.isActive) {
      const sp = this.xr.getSpawnPoseInFront(this.state.vehicle === 'plane' ? 1.7 : 1.35);
      pos = sp.pos;
      // Place plane sideways across user's view or angled forward-right so takeoff roll is super clear!
      yaw = this.state.vehicle === 'plane' ? sp.yaw - Math.PI * 0.45 : sp.yaw;
    } else if (this.state.vrEnv === 'airfield') {
      pos = new THREE.Vector3(this.state.vehicle === 'plane' ? -9.5 : 0, 0, -3.5);
      yaw = this.state.vehicle === 'plane' ? -Math.PI / 2 : 0; // Runway runs along +X! (-Z rotated by -PI/2 -> +X!)
    } else {
      // Virtual Living Room center open runway strip
      pos = new THREE.Vector3(this.state.vehicle === 'plane' ? -1.4 : 0.2, 0, 0.8);
      yaw = this.state.vehicle === 'plane' ? -Math.PI / 2 : 0.25;
    }

    if (this.state.vehicle === 'car') {
      this.carPhys.reset(pos, yaw);
    } else {
      this.planePhys.reset(pos, yaw);
      this.desktopPlaneThrottle = 0;
      this.xr.planeThrottle = 0;
    }
  }

  placePropInFront(type) {
    let pos, yaw;
    if (this.xr.isActive) {
      const sp = this.xr.getSpawnPoseInFront(2.1);
      pos = sp.pos;
      yaw = sp.yaw;
    } else {
      const active = this.state.vehicle === 'car' ? this.carPhys : this.planePhys;
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(active.quat);
      fwd.y = 0;
      if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, -1);
      fwd.normalize();
      pos = active.pos.clone().addScaledVector(fwd, 2.0);
      pos.y = this.collision.floorY;
      yaw = Math.atan2(-fwd.x, -fwd.z);
    }
    this.env.placeProp(type, pos, yaw);
    this.audio.playBeep(920, 0.05, 0.12);
    const names = { ramp: 'Rampa RC', runway: 'Pista de Aterrizaje', hoop: 'Aro Aéreo', wall: 'Pared Virtual' };
    this.showToast(`Colocado: ${names[type] || type}`);
  }

  onEnterXR(isAR) {
    document.getElementById('lobby-overlay')?.classList.add('hidden');
    document.getElementById('hud-desktop')?.classList.add('hidden');
    if (isAR) {
      this.env.setMode('mr');
      this.state.flightEnv = 'indoor';
      this.planePhys.setFlightEnv('indoor');
    } else {
      this.env.setMode(this.state.vrEnv);
    }
    // Slight delay so local-floor camera pose is settled before placing vehicle in front of player
    setTimeout(() => this.resetActiveVehicle(), 250);
  }

  onExitXR() {
    this.collision.clearBySource('xr-mesh');
    this.collision.clearBySource('xr-plane');
    this.env.setMode(this.state.vrEnv);
    if (this.state.desktopPlaying) {
      document.getElementById('hud-desktop')?.classList.remove('hidden');
    } else {
      document.getElementById('lobby-overlay')?.classList.remove('hidden');
    }
  }

  // --- Desktop Input (Keyboard + Xbox/PS Gamepad + Real USB RC Transmitter via Web Gamepad API!) ---
  _readDesktopInputs(dt) {
    const k = (code) => this.keys.has(code);
    let carThr = (k('KeyW') || k('ArrowUp') ? 1 : 0) - (k('KeyS') || k('ArrowDown') ? 1 : 0);
    let carSteer = (k('KeyD') || k('ArrowRight') ? 1 : 0) - (k('KeyA') || k('ArrowLeft') ? 1 : 0);
    let carHandbrake = k('Space');

    // Airplane Keyboard Mode 2 (W/S throttle hold, A/D rudder, ArrowLeft/Right aileron, ArrowDown pitch UP / ArrowUp pitch DOWN)
    if (k('KeyW')) this.desktopPlaneThrottle = Math.min(1, this.desktopPlaneThrottle + dt * 0.72);
    if (k('KeyS')) this.desktopPlaneThrottle = Math.max(0, this.desktopPlaneThrottle - dt * 0.72);
    if (k('KeyZ') || k('KeyX')) this.desktopPlaneThrottle = 0;

    let pThr = this.desktopPlaneThrottle;
    let pRud = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
    let pAil = (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0);
    let pElev = (k('ArrowDown') ? 1 : 0) - (k('ArrowUp') ? 1 : 0); // Pull Down = Nose UP (real RC!)
    let pBrake = k('KeyB');

    // Merge Gamepad / USB RC Radio Transmitter if connected!
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads && [...pads].find(p => p && p.connected);
    if (gp) {
      const dead = (v, d = 0.06) => Math.abs(v) < d ? 0 : (v - Math.sign(v) * d) / (1 - d);
      const ax0 = dead(gp.axes[0] || 0);
      const ax1 = dead(gp.axes[1] || 0);
      const ax2 = dead(gp.axes[2] || 0);
      const ax3 = dead(gp.axes[3] || 0);

      if (this.state.usbRcRadio) {
        // Real EdgeTX/OpenTX/RadioMaster/FlySky USB Joystick (AETR channel order: 0=Ail, 1=Elev, 2=Thr, 3=Rud)
        // Throttle on real RC radios is full range -1..+1 (not spring centered!) -> maps directly to 0..1!
        pAil = ax0;
        pElev = -ax1;
        pThr = Math.max(0, Math.min(1, ((gp.axes[2] ?? -1) + 1) * 0.5));
        pRud = ax3;
        carSteer = ax0;
        carThr = -ax1;
      } else {
        // Standard Xbox / PlayStation Controller
        const rt = gp.buttons[7]?.value || 0;
        const lt = gp.buttons[6]?.value || 0;
        if (Math.abs(rt - lt) > 0.05) carThr = rt - lt;
        else if (Math.abs(ax1) > 0.08) carThr = -ax1;
        if (Math.abs(ax0) > 0.05) carSteer = ax0;
        if (gp.buttons[0]?.pressed) carHandbrake = true;

        // Plane Mode 2 on Xbox/PS Gamepad
        if (rt > 0.08) this.desktopPlaneThrottle = rt;
        else if (Math.abs(ax1) > 0.08) {
          this.desktopPlaneThrottle = Math.max(0, Math.min(1, this.desktopPlaneThrottle - ax1 * dt * 0.8));
        }
        pThr = this.desktopPlaneThrottle;
        if (Math.abs(ax0) > 0.05) pRud = ax0;
        if (Math.abs(ax2) > 0.05) pAil = ax2;
        if (Math.abs(ax3) > 0.05) pElev = ax3; // Pull right stick down = pitch UP
        if (lt > 0.35) pBrake = true;
      }
    }

    return {
      carInput: { throttle: carThr, steer: carSteer, handbrake: carHandbrake },
      planeInput: { throttle: pThr, rudder: pRud, aileron: pAil, elevator: pElev, brake: pBrake }
    };
  }

  /** Update Desktop Camera (Real RC Pilot LOS, Chase, or FPV!) */
  _updateDesktopCamera(dt) {
    if (this.xr.isActive) return;
    const isCar = this.state.vehicle === 'car';
    const phys = isCar ? this.carPhys : this.planePhys;

    if (!this.state.desktopPlaying) {
      // Slow cinematic showcase orbit in lobby
      const a = this.elapsed * 0.32;
      const dist = isCar ? 0.95 : 1.45;
      this.camera.position.set(
        phys.pos.x + Math.sin(a) * dist,
        phys.pos.y + (isCar ? 0.42 : 0.55),
        phys.pos.z + Math.cos(a) * dist
      );
      this.camera.lookAt(phys.pos.x, phys.pos.y + 0.06, phys.pos.z);
      return;
    }

    if (this.state.cameraMode === 'los') {
      // Authentic RC Line-of-Sight Pilot View! Stand in pilot spot and track vehicle smoothly
      const standPos = this.state.vrEnv === 'airfield'
        ? new THREE.Vector3(0, 1.65, 2.3)
        : new THREE.Vector3(0, 1.58, 3.1);
      this.camera.position.lerp(standPos, Math.min(1, dt * 6));
      this.camera.lookAt(phys.pos);
    } else if (this.state.cameraMode === 'chase') {
      const back = new THREE.Vector3(0, 0, 1).applyQuaternion(phys.quat);
      if (isCar) { back.y = 0; back.normalize(); }
      const targetPos = phys.pos.clone()
        .addScaledVector(back, (isCar ? 0.95 : 1.55) * this.state.scale)
        .add(new THREE.Vector3(0, (isCar ? 0.38 : 0.45) * this.state.scale, 0));
      targetPos.y = Math.max(this.collision.floorY + 0.14, targetPos.y);
      this.camera.position.lerp(targetPos, Math.min(1, dt * 8));
      this.camera.lookAt(phys.pos);
    } else {
      // FPV Camera mounted right on the RC roof / cockpit canopy!
      const offset = isCar ? new THREE.Vector3(0, 0.13, -0.02) : new THREE.Vector3(0, 0.075, -0.06);
      offset.multiplyScalar(this.state.scale).applyQuaternion(phys.quat).add(phys.pos);
      this.camera.position.copy(offset);
      const lookTarget = new THREE.Vector3(0, 0, -5).applyQuaternion(phys.quat).add(offset);
      this.camera.up.set(0, 1, 0).applyQuaternion(phys.quat);
      this.camera.lookAt(lookTarget);
      this.camera.up.set(0, 1, 0);
    }
  }

  /** Main 120Hz physics + render loop (WebXR & Desktop unified) */
  _loop(xrFrame) {
    const dt = Math.min(0.05, this.clock.getDelta() || 0.016);
    this.elapsed += dt;

    // FPS monitor
    this.fpsFrames++;
    this.fpsTimer += dt;
    if (this.fpsTimer >= 0.5) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsTimer);
      this.fpsFrames = 0;
      this.fpsTimer = 0;
    }

    // Gather inputs from XR Controllers OR Desktop Keyboard/Gamepad/USB RC Radio
    let inputs;
    if (this.xr.isActive) {
      inputs = this.xr.update(dt, this.elapsed, xrFrame);
    } else {
      inputs = this._readDesktopInputs(dt);
    }

    // Fixed-timestep physics (120Hz = rock-solid suspension & aerodynamics!)
    const FIXED = 1 / 120;
    this.accum = Math.min(this.accum + dt, 0.06);
    const isCar = this.state.vehicle === 'car';

    while (this.accum >= FIXED) {
      if (isCar) {
        this.carPhys.step(FIXED, inputs.carInput);
      } else {
        this.planePhys.step(FIXED, inputs.planeInput);
      }
      this.accum -= FIXED;
    }

    // Sync 3D Models, Dynamic Shadow Center, Audio, Haptics & Particle FX
    const activePhys = isCar ? this.carPhys : this.planePhys;

    if (isCar) {
      this.carModel.root.position.copy(this.carPhys.pos);
      this.carModel.root.quaternion.copy(this.carPhys.quat);
      this.carModel.updateVisuals(this.carPhys.wheels);
      this.carModel.setBrakeLight(this.carPhys.isBraking, this.carPhys.isReversing);

      // Drift tire dust / smoke puffs
      if (this.carPhys.tireSlip > 0.22 && this.carPhys.speed > 1.2 && Math.random() < (this.state.quality === 'standalone' ? 0.25 : 0.65)) {
        for (let i = 2; i < 4; i++) {
          const w = this.carPhys.wheels[i];
          if (w.grounded) {
            this.particles.spawn(
              w.contactPoint,
              new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.35 + Math.random() * 0.3, (Math.random() - 0.5) * 0.4),
              { life: 0.42, size: 0.75 * this.state.scale, hex: 0xd0d8e0 }
            );
          }
        }
      }

      this.audio.updateCar({
        rpmNorm: this.carPhys.rpmNorm,
        speed: this.carPhys.speed,
        slip: this.carPhys.tireSlip
      });
    } else {
      this.planeModel.root.position.copy(this.planePhys.pos);
      this.planeModel.root.quaternion.copy(this.planePhys.quat);
      this.planeModel.updateVisuals({
        aileron: this.planePhys.ctrl.aileron,
        elevator: this.planePhys.ctrl.elevator,
        rudder: -this.planePhys.ctrl.rudder, // models.js expects +1 left, physics uses +1 right
        flaps: this.planePhys.ctrl.flaps,
        propAngle: this.planePhys.propAngle,
        rpmNorm: this.planePhys.rpmNorm,
        gearComp: this.planePhys.gearComp,
        wheelSpin: this.planePhys.wheelSpin,
        time: this.elapsed
      });

      // PCVR Ultra wingtip condensation trails during high-G turns!
      if (this.state.quality !== 'standalone' && !this.planePhys.onGround && this.planePhys.airspeed > 4.2 && Math.abs(this.planePhys.aoaDeg) > 8 && Math.random() < 0.45) {
        const halfB = this.planePhys.p.wingSpan * 0.48 * this.state.scale;
        for (const s of [-1, 1]) {
          const tip = new THREE.Vector3(s * halfB, 0.05 * this.state.scale, 0).applyQuaternion(this.planePhys.quat).add(this.planePhys.pos);
          this.particles.spawn(tip, new THREE.Vector3(0, 0.05, 0), { life: 0.35, size: 0.42, hex: 0xf0f8ff });
        }
      }

      // Check landing touchdown evaluation!
      if (this.planePhys.lastLanding) {
        const L = this.planePhys.lastLanding;
        this.planePhys.lastLanding = null;
        this.audio.playTouchdownChirp(L.vspeed);
        this.xr.pulseHaptics(Math.min(0.7, 0.2 + L.vspeed * 0.3), 40);
        this.showToast(`${L.rating} (${L.vspeed.toFixed(2)} m/s)`);
      }

      this.audio.updatePlane({
        rpmNorm: this.planePhys.rpmNorm,
        airspeed: this.planePhys.airspeed,
        stalling: this.planePhys.stalling,
        dt
      });
    }

    // Impact audio, haptics & particle puffs (house wall / sofa / floor bump!)
    if (activePhys.lastImpact > 0.08) {
      const imp = activePhys.lastImpact;
      activePhys.lastImpact = 0;
      this.audio.playImpact(imp);
      this.xr.pulseHaptics(Math.min(1, 0.25 + imp * 0.75), 35 + imp * 45);
      const count = this.state.quality === 'standalone' ? 4 : 8;
      for (let i = 0; i < count; i++) {
        this.particles.spawn(
          activePhys.lastImpactPos,
          new THREE.Vector3((Math.random() - 0.5) * 1.8, 0.5 + Math.random() * 1.2, (Math.random() - 0.5) * 1.8),
          { life: 0.38, size: 0.55, hex: 0xffd27d }
        );
      }
    }

    // Follow vehicle with directional shadow frustum so shadows stay ultra-crisp anywhere in the house or airfield!
    this.sunLight.target.position.set(activePhys.pos.x, this.collision.floorY, activePhys.pos.z);
    this.sunLight.position.set(activePhys.pos.x + 4.5, this.collision.floorY + 9.5, activePhys.pos.z + 3.8);
    this.sunLight.target.updateMatrixWorld();

    // Spatial audio update
    const activeCam = this.xr.isActive ? this.renderer.xr.getCamera() : this.camera;
    const camPos = new THREE.Vector3();
    const camRight = new THREE.Vector3(1, 0, 0);
    activeCam.getWorldPosition(camPos);
    camRight.applyQuaternion(activeCam.quaternion);
    this.audio.updateSpatial(activePhys.pos, camPos, camRight);

    this.env.update(dt, this.elapsed);
    this.particles.update(dt);
    this._updateDesktopCamera(dt);

    // Update Desktop Telemetry HUD at 15Hz
    this.hudTimer += dt;
    if (!this.xr.isActive && this.state.desktopPlaying && this.hudTimer > 0.066) {
      this.hudTimer = 0;
      this._updateDesktopHUD(inputs);
    }

    this.renderer.render(this.scene, this.camera);
  }

  _updateDesktopHUD(inputs) {
    const isCar = this.state.vehicle === 'car';
    const elSpeed = document.getElementById('hud-speed');
    const elAlt = document.getElementById('hud-alt');
    const elThr = document.getElementById('hud-thr');
    const elMode = document.getElementById('hud-mode');
    const elWarn = document.getElementById('hud-warn');
    const elFps = document.getElementById('hud-fps');

    if (elFps) elFps.textContent = `${this.currentFps} FPS`;

    if (isCar) {
      if (elSpeed) elSpeed.textContent = `${(this.carPhys.speed * 3.6).toFixed(1)} km/h`;
      if (elAlt) elAlt.textContent = `Ruedas: ${this.carPhys.groundedWheels}/4`;
      if (elThr) elThr.textContent = `${Math.round(Math.abs(inputs.carInput.throttle) * 100)}%`;
      if (elMode) elMode.textContent = this.carPhys.p.name;
      if (elWarn) {
        if (this.carPhys.upsideDownTime > 0.8) {
          elWarn.textContent = 'VOLCADO · PULSA [R] PARA ENDEREZAR';
          elWarn.classList.remove('hidden');
        } else {
          elWarn.classList.add('hidden');
        }
      }
    } else {
      if (elSpeed) elSpeed.textContent = `${(this.planePhys.airspeed * 3.6).toFixed(1)} km/h`;
      if (elAlt) elAlt.textContent = `${this.planePhys.altitudeAGL.toFixed(2)} m · AoA ${this.planePhys.aoaDeg.toFixed(0)}°`;
      if (elThr) elThr.textContent = `${Math.round(this.planePhys.throttle * 100)}% · Flaps ${Math.round(this.planePhys.flaps * 100)}%`;
      if (elMode) elMode.textContent = `${this.state.flightMode} · ${this.state.flightEnv === 'indoor' ? 'Casa' : 'Exterior'}`;
      if (elWarn) {
        if (this.planePhys.crashed) {
          elWarn.textContent = 'IMPACTO · PULSA [R] PARA VOLVER A PISTA';
          elWarn.classList.remove('hidden');
        } else if (this.planePhys.stalling) {
          elWarn.textContent = '⚠️ PÉRDIDA (STALL) · BAJA MORRO / DA GAS';
          elWarn.classList.remove('hidden');
        } else {
          elWarn.classList.add('hidden');
        }
      }
    }
  }

  showToast(msg, type = 'info') {
    const stack = document.getElementById('toast-box');
    if (!stack) return;
    stack.textContent = msg;
    stack.className = `toast-box show ${type}`;
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => stack.classList.remove('show'), 2800);
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', e => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (this.state.desktopPlaying) e.preventDefault();
      }
      this.keys.add(e.code);
      if (!this.state.desktopPlaying) return;
      this.audio.unlock();

      if (e.code === 'KeyR') {
        if (this.state.vehicle === 'car' && this.carPhys.upsideDownTime > 0.5) {
          this.carPhys.flipUpright();
        } else {
          this.resetActiveVehicle();
        }
      }
      if (e.code === 'Tab') {
        e.preventDefault();
        this.setVehicle(this.state.vehicle === 'car' ? 'plane' : 'car');
      }
      if (e.code === 'KeyC') {
        const modes = ['los', 'chase', 'fpv'];
        this.state.cameraMode = modes[(modes.indexOf(this.state.cameraMode) + 1) % modes.length];
        const names = { los: 'Piloto RC (Línea de Vista)', chase: 'Cámara Persecución', fpv: 'Cámara FPV a Bordo' };
        this.showToast(`Cámara: ${names[this.state.cameraMode]}`);
        this._syncUI();
      }
      if (e.code === 'KeyF' && this.state.vehicle === 'plane') this.cyclePlaneFlaps();
      if (e.code === 'KeyG' && this.state.vehicle === 'plane') this.cycleFlightMode();
      if (e.code === 'KeyP') this.placePropInFront(this.state.vehicle === 'car' ? 'ramp' : 'runway');
      if (e.code === 'Escape') {
        this.state.desktopPlaying = false;
        document.getElementById('lobby-overlay')?.classList.remove('hidden');
        document.getElementById('hud-desktop')?.classList.add('hidden');
      }
    });

    window.addEventListener('keyup', e => this.keys.delete(e.code));

    window.addEventListener('gamepadconnected', e => {
      const name = e.gamepad.id || 'Mando USB';
      const looksLikeRC = /radiomaster|frsky|opentx|edgetx|spektrum|flysky|jumper|tbs|betaflight/i.test(name);
      if (looksLikeRC) this.state.usbRcRadio = true;
      this.showToast(`🎮 Conectado: ${name.slice(0, 38)}${looksLikeRC ? ' (Emisora RC)' : ''}`);
      this._syncUI();
    });
  }

  async _setupUI() {
    const $ = id => document.getElementById(id);

    // Check WebXR MR & VR availability
    const sup = await this.xr.checkSupport();
    const badge = $('xr-status-badge');
    if (badge) {
      if (sup.ar && sup.vr) badge.textContent = '✅ WebXR Realidad Mixta (MR) y VR/Link listos';
      else if (sup.vr) badge.textContent = '✅ WebXR VR / PCVR Link listo (MR requiere navegador de gafas o Link Passthrough)';
      else if (sup.ar) badge.textContent = '✅ WebXR Realidad Mixta (MR) listo';
      else badge.textContent = '🖥️ Modo Escritorio activo · Abre esta URL en tus gafas Quest/Pico o Chrome con Link para VR/MR';
    }

    $('btn-enter-mr')?.addEventListener('click', () => this.xr.startSession('immersive-ar'));
    $('btn-enter-vr')?.addEventListener('click', () => this.xr.startSession('immersive-vr'));
    $('btn-enter-desktop')?.addEventListener('click', () => {
      this.audio.unlock();
      this.state.desktopPlaying = true;
      $('lobby-overlay')?.classList.add('hidden');
      $('hud-desktop')?.classList.remove('hidden');
      this.resetActiveVehicle();
    });

    // Lobby selectors
    document.querySelectorAll('[data-vehicle]').forEach(btn => {
      btn.addEventListener('click', () => this.setVehicle(btn.dataset.vehicle));
    });
    document.querySelectorAll('[data-car-preset]').forEach(btn => {
      btn.addEventListener('click', () => this.setCarPreset(btn.dataset.carPreset));
    });
    document.querySelectorAll('[data-plane-preset]').forEach(btn => {
      btn.addEventListener('click', () => this.setPlanePreset(btn.dataset.planePreset));
    });
    document.querySelectorAll('[data-flight-mode]').forEach(btn => {
      btn.addEventListener('click', () => this.setFlightMode(btn.dataset.flightMode));
    });
    document.querySelectorAll('[data-vr-env]').forEach(btn => {
      btn.addEventListener('click', () => this.setVREnv(btn.dataset.vrEnv));
    });
    document.querySelectorAll('[data-quality]').forEach(btn => {
      btn.addEventListener('click', () => this.setQuality(btn.dataset.quality));
    });

    $('btn-usb-rc')?.addEventListener('click', () => {
      this.state.usbRcRadio = !this.state.usbRcRadio;
      this._syncUI();
    });
    $('btn-mute')?.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.setMuted(!this.audio.muted);
      $('btn-mute').textContent = this.audio.muted ? '🔇' : '🔊';
    });

    // Desktop HUD quick buttons
    $('hud-btn-menu')?.addEventListener('click', () => {
      this.state.desktopPlaying = false;
      $('lobby-overlay')?.classList.remove('hidden');
      $('hud-desktop')?.classList.add('hidden');
    });
    $('hud-btn-switch')?.addEventListener('click', () => this.setVehicle(this.state.vehicle === 'car' ? 'plane' : 'car'));
    $('hud-btn-reset')?.addEventListener('click', () => this.resetActiveVehicle());
    $('hud-btn-cam')?.addEventListener('click', () => {
      const modes = ['los', 'chase', 'fpv'];
      this.state.cameraMode = modes[(modes.indexOf(this.state.cameraMode) + 1) % modes.length];
      this._syncUI();
    });
    $('hud-btn-prop')?.addEventListener('click', () => this.placePropInFront(this.state.vehicle === 'car' ? 'ramp' : 'runway'));
    $('hud-btn-mode')?.addEventListener('click', () => {
      if (this.state.vehicle === 'plane') this.cycleFlightMode();
      else this.cycleCarGyro();
    });

    this._syncUI();
  }

  _syncUI() {
    const s = this.state;
    const mark = (sel, attr, val) => {
      document.querySelectorAll(sel).forEach(b => b.classList.toggle('active', b.dataset[attr] === val));
    };
    mark('[data-vehicle]', 'vehicle', s.vehicle);
    mark('[data-car-preset]', 'carPreset', s.carPreset);
    mark('[data-plane-preset]', 'planePreset', s.planePreset);
    mark('[data-flight-mode]', 'flightMode', s.flightMode);
    mark('[data-vr-env]', 'vrEnv', s.vrEnv);
    mark('[data-quality]', 'quality', s.quality);

    document.getElementById('car-opts')?.classList.toggle('hidden', s.vehicle !== 'car');
    document.getElementById('plane-opts')?.classList.toggle('hidden', s.vehicle !== 'plane');

    const usbBtn = document.getElementById('btn-usb-rc');
    if (usbBtn) {
      usbBtn.classList.toggle('active', s.usbRcRadio);
      usbBtn.textContent = s.usbRcRadio ? '📻 Emisora USB RC (AETR): ON' : '🎮 Mando Xbox/PS estándar';
    }

    const camLabels = { los: '👁️ Piloto RC', chase: '🎥 Persecución', fpv: '🥽 FPV' };
    const camBtn = document.getElementById('hud-btn-cam');
    if (camBtn) camBtn.textContent = camLabels[s.cameraMode] || 'Cámara';

    const helpEl = document.getElementById('hud-keys-hint');
    if (helpEl) {
      helpEl.innerHTML = s.vehicle === 'car'
        ? '<kbd>W/S</kbd> Gas/Freno · <kbd>A/D</kbd> Dirección · <kbd>Espacio</kbd> Drift · <kbd>R</kbd> Reset · <kbd>P</kbd> +Rampa · <kbd>Tab</kbd> Avión'
        : '<kbd>W/S</kbd> Gas · <kbd>A/D</kbd> Timón/Rueda · <kbd>↑/↓</kbd> Profundidad · <kbd>←/→</kbd> Alerones · <kbd>F</kbd> Flaps · <kbd>G</kbd> SAFE/ACRO · <kbd>R</kbd> Pista';
    }

    if (this.xr.menu) this.xr.menu.markDirty();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.rcLab = new RCLabApp();
});
