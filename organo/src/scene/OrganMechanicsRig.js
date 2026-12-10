/**
 * OrganMechanicsRig — Real-Time 100% Mechanically Linked 3D Cathedral Pipe Organ
 * Loads the exact Blender 5.2 PBR meshes (`organ_static.glb`, `organ_moving_parts.glb`)
 * + `organ_manifest.json` and drives ALL 890+ moving parts in real time at <18 draw calls:
 *  - 215 Playable Keys (3x61 Manuals + 32 Concave-Radial Pedals)
 *  - 215 Vertical Tracker Rods (exact 1:1 linkage to keys)
 *  - 215 Rotating Rollerboard Iron Rollers + Input/Output Arms
 *  - 215 Hinged Leather-Sealed Windchest Pallet Valves
 *  - 16 Turned Ebony/Ivory Drawstops + 16 Moving Mahogany Windchest Sliders
 *  - 14 Animated Swell Box Shutters + Balanced Brass Swell Pedal
 *  - 2 Breathing Weighted Double-Rise Leather Bellows
 *  - 735 Speaking Pipe Mouth Acoustic Shimmer Visualizers
 *  - Smooth X-Ray Cutaway mode exposing every hidden mechanical part live!
 */
import * as THREE from 'three';

const _dummy = new THREE.Object3D();
const _mat4 = new THREE.Matrix4();
const _color = new THREE.Color();

export class OrganMechanicsRig {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'Giant_Cathedral_Organ_Root';
    this.manifest = null;

    // Static Blender groups
    this.staticScene = null;
    this.outerCaseMeshes = [];
    this.internalStaticMeshes = [];

    // Instanced moving parts
    this.keyMeshes = {
      whiteManual: null,
      blackManual: null,
      whitePedal: null,
      blackPedal: null,
    };
    // Maps: `${meshKey}:${instanceId}` -> keyRecord
    this.instanceToKey = new Map();
    // Maps: `${div}:${midi}` -> keyRecord
    this.keyLookup = new Map();
    // All 215 key records indexed by uid
    this.keysByUid = [];

    this.trackersMesh = null;
    this.rollersMesh = null;
    this.palletsMesh = null;
    this.drawstopsMesh = null;
    this.drawstopFacesMesh = null;
    this.slidersMesh = null;
    this.shuttersMesh = null;
    this.swellPedalMesh = null;
    this.bellowsMesh = null;
    this.pipeGlowMesh = null;

    // Animation state arrays (smooth spring interpolation)
    this.keyTarget = null;
    this.keyAnim = null;
    this.stopTarget = null;
    this.stopAnim = null;
    this.swellTarget = 0.78;
    this.swellAnim = 0.78;
    this.bellowsAnim = 0.0;
    this.xrayLevel = 0.0;
    this.pipeGlowEnabled = true;

    // Practice guide highlight: Set of `${div}:${midi}` target keys illuminated in bright Emerald Green!
    this.guidedTargetKeys = new Set();
    this._guidedDirty = false;

    // Pipe lookup: `${div}:${midi}` -> array of { pipeIdx, rank }
    this.pipesByNote = new Map();
    this.pipeGlowAnim = null;
    this.pipeBaseScale = null;

    // Raycastable interactive targets for PC Mouse, Mobile Touch & WebXR Controllers
    this.interactiveKeyMeshes = [];
    this.interactiveStopMeshes = [];
    this.interactiveSwellMeshes = [];

    this.time = 0;
  }

  async load(gltfLoader) {
    const [manifestRes, staticGltf, movingGltf] = await Promise.all([
      fetch('/models/organ_manifest.json'),
      gltfLoader.loadAsync('/models/organ_static.glb'),
      gltfLoader.loadAsync('/models/organ_moving_parts.glb'),
    ]);
    this.manifest = await manifestRes.json();

    // 1. Add Static Organ Case, Pipes, Windchests, Wind Trunks & Conveyance Tubes
    this.staticScene = staticGltf.scene;
    this.staticScene.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      // Enhance PBR metallic pipes & brass reflections
      if (child.material) {
        const mname = child.material.name || '';
        if (mname.includes('Spotted_Metal') || mname.includes('Gilded_Brass')) {
          child.material.envMapIntensity = 1.65;
        } else {
          child.material.envMapIntensity = 0.95;
        }
      }
      // Track Outer Buffet & Swell Box enclosure meshes for smooth X-Ray transparency!
      const n = child.name || '';
      if (n.includes('Organ_Case_Outer_Buffet') || n.includes('Organ_Swell_Box_Enclosure')) {
        child.userData.origMaterial = child.material;
        this.outerCaseMeshes.push(child);
      } else if (n.includes('Action_') || n.includes('Wind_')) {
        this.internalStaticMeshes.push(child);
      }
    });
    this.root.add(this.staticScene);

    // 2. Extract exact Blender Prototype Geometries & PBR Materials from organ_moving_parts.glb
    const protos = {};
    movingGltf.scene.traverse((child) => {
      if (child.isMesh) {
        const baseName = child.name.replace(/_Mesh$/, '');
        protos[baseName] = { geometry: child.geometry, material: child.material };
      }
    });

    const getProto = (name) => {
      const p = protos[name] || Object.entries(protos).find(([k]) => k.startsWith(name))?.[1];
      if (!p) throw new Error(`Missing Blender prototype mesh: ${name}`);
      return p;
    };

    // 3. Build Playable Key InstancedMeshes (215 keys total across 4 crisp pools!)
    const keys = this.manifest.keys;
    this.keysByUid = new Array(keys.length);
    this.keyTarget = new Float32Array(keys.length);
    this.keyAnim = new Float32Array(keys.length);

    const buckets = {
      whiteManual: [],
      blackManual: [],
      whitePedal: [],
      blackPedal: [],
    };
    for (const k of keys) {
      const bucketName = k.isPedal
        ? (k.isSharp ? 'blackPedal' : 'whitePedal')
        : (k.isSharp ? 'blackManual' : 'whiteManual');
      const idxInBucket = buckets[bucketName].length;
      const rec = { ...k, bucketName, idxInBucket, pressedCount: 0, coupledCount: 0 };
      buckets[bucketName].push(rec);
      this.keysByUid[k.uid] = rec;
      this.keyLookup.set(`${k.div}:${k.midi}`, rec);
    }

    const protoMap = {
      whiteManual: 'Proto_Key_White',
      blackManual: 'Proto_Key_Black',
      whitePedal: 'Proto_Pedal_White',
      blackPedal: 'Proto_Pedal_Black',
    };

    for (const [bName, list] of Object.entries(buckets)) {
      const { geometry, material } = getProto(protoMap[bName]);
      const mat = material.clone();
      mat.envMapIntensity = 1.1;
      const im = new THREE.InstancedMesh(geometry, mat, list.length);
      im.name = `InstancedKeys_${bName}`;
      im.castShadow = true;
      im.receiveShadow = true;
      im.userData.interactiveType = 'key';
      im.userData.bucketName = bName;

      list.forEach((rec, i) => {
        _dummy.position.set(rec.pivot[0], rec.pivot[1], rec.pivot[2]);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(1, 1, 1);
        _dummy.updateMatrix();
        im.setMatrixAt(i, _dummy.matrix);
        im.setColorAt(i, _color.setHex(0xffffff));
        this.instanceToKey.set(`${bName}:${i}`, rec);
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      this.keyMeshes[bName] = im;
      this.interactiveKeyMeshes.push(im);
      this.root.add(im);
    }

    // 4. Build 215 Vertical Tracker Rods, 215 Rotating Rollers, 215 Hinged Pallet Valves!
    const buildActionPool = (name, protoName, items, setupFn) => {
      const { geometry, material } = getProto(protoName);
      const im = new THREE.InstancedMesh(geometry, material.clone(), items.length);
      im.name = name;
      items.forEach((item, i) => {
        setupFn(_dummy, item, 0);
        _dummy.updateMatrix();
        im.setMatrixAt(i, _dummy.matrix);
        im.setColorAt(i, _color.setHex(0xffffff));
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      this.root.add(im);
      return im;
    };

    this.trackersMesh = buildActionPool('Instanced_Trackers', 'Proto_Tracker', this.manifest.trackers, (d, t, a) => {
      d.position.set(t.pos[0], t.pos[1] + a * 0.018, t.pos[2]);
      d.rotation.set(0, 0, 0);
      d.scale.set(1, t.length, 1);
    });

    this.rollersMesh = buildActionPool('Instanced_Rollers', 'Proto_Roller', this.manifest.rollers, (d, r, a) => {
      d.position.set(r.pos[0], r.pos[1], r.pos[2]);
      d.rotation.set(a * 0.28, 0, 0);
      d.scale.set(r.length, 1, 1);
    });

    this.palletsMesh = buildActionPool('Instanced_Pallets', 'Proto_Pallet', this.manifest.pallets, (d, p, a) => {
      d.position.set(p.pos[0], p.pos[1], p.pos[2]);
      d.rotation.set(-a * 0.30, 0, 0);
      d.scale.set(1, 1, 1);
    });

    // 5. Build 16 Physical Drawstop Knobs (+ Ivory Faces) & 16 Windchest Sliders!
    const stops = this.manifest.drawstops;
    this.stopTarget = new Float32Array(stops.length);
    this.stopAnim = new Float32Array(stops.length);
    stops.forEach((ds, i) => {
      const v = ds.defaultOn ? 1.0 : 0.0;
      this.stopTarget[i] = v;
      this.stopAnim[i] = v;
    });

    const dsProto = getProto('Proto_Drawstop');
    const dsFaceProto = getProto('Proto_Drawstop_Face');
    this.drawstopsMesh = new THREE.InstancedMesh(dsProto.geometry, dsProto.material.clone(), stops.length);
    this.drawstopsMesh.name = 'Instanced_Drawstops';
    this.drawstopsMesh.userData.interactiveType = 'drawstop';

    this.drawstopFacesMesh = new THREE.InstancedMesh(dsFaceProto.geometry, dsFaceProto.material.clone(), stops.length);
    this.drawstopFacesMesh.name = 'Instanced_Drawstop_Faces';
    this.drawstopFacesMesh.userData.interactiveType = 'drawstop';

    this.slidersMesh = new THREE.InstancedMesh(getProto('Proto_Slider').geometry, getProto('Proto_Slider').material.clone(), this.manifest.sliders.length);
    this.slidersMesh.name = 'Instanced_Windchest_Sliders';

    this.interactiveStopMeshes.push(this.drawstopsMesh, this.drawstopFacesMesh);
    this.root.add(this.drawstopsMesh, this.drawstopFacesMesh, this.slidersMesh);
    this._updateAllStopsMatrices();

    // 6. Build 14 Animated Swell Shutters & Balanced Brass Swell Pedal
    const shProto = getProto('Proto_Swell_Shutter');
    this.shuttersMesh = new THREE.InstancedMesh(shProto.geometry, shProto.material.clone(), this.manifest.swellShutters.length);
    this.shuttersMesh.name = 'Instanced_Swell_Shutters';
    this.root.add(this.shuttersMesh);

    const spProto = getProto('Proto_Swell_Pedal');
    this.swellPedalMesh = new THREE.Mesh(spProto.geometry, spProto.material.clone());
    this.swellPedalMesh.name = 'Interactive_Swell_Pedal';
    this.swellPedalMesh.userData.interactiveType = 'swell';
    const spp = this.manifest.swellPedal.pos;
    this.swellPedalMesh.position.set(spp[0], spp[1], spp[2]);
    this.interactiveSwellMeshes.push(this.swellPedalMesh);
    this.root.add(this.swellPedalMesh);
    this._updateSwellMatrices();

    // 7. Build 2 Breathing Weighted Double-Rise Bellows Top Assemblies
    const belProto = getProto('Proto_Bellows_Top');
    this.bellowsMesh = new THREE.InstancedMesh(belProto.geometry, belProto.material.clone(), this.manifest.bellows.length);
    this.bellowsMesh.name = 'Instanced_Bellows_Tops';
    this.root.add(this.bellowsMesh);
    this._updateBellowsMatrices(0);

    // 8. Build 735 Speaking Pipe Mouth Acoustic Air-Jet Shimmer Indicators!
    const pipes = this.manifest.pipes;
    this.pipeGlowAnim = new Float32Array(pipes.length);
    this.pipeBaseScale = new Float32Array(pipes.length);

    const glowGeo = new THREE.SphereGeometry(1.0, 10, 8);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xffd27a,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.pipeGlowMesh = new THREE.InstancedMesh(glowGeo, glowMat, pipes.length);
    this.pipeGlowMesh.name = 'Instanced_Pipe_Acoustic_Shimmer';
    this.pipeGlowMesh.frustumCulled = false;

    pipes.forEach((p, i) => {
      const k = `${p.div}:${p.midi}`;
      if (!this.pipesByNote.has(k)) this.pipesByNote.set(k, []);
      this.pipesByNote.get(k).push({ idx: i, rank: p.rank });
      this.pipeBaseScale[i] = Math.max(0.022, Math.min(0.24, p.r * 1.45));
      // Hidden (scale 0) until pipe speaks!
      _dummy.position.set(p.mouth[0], p.mouth[1], p.mouth[2]);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(0, 0, 0);
      _dummy.updateMatrix();
      this.pipeGlowMesh.setMatrixAt(i, _dummy.matrix);
      // Color-code shimmer subtly by pipe family (Brass reeds = warm amber, Metal flues = golden-cyan, Pedale = royal gold)
      const hex = p.rank.includes('Chamade') || p.rank.includes('Bombarde') || p.rank.includes('Trompette')
        ? 0xff9a2e
        : p.div === 'PED'
          ? 0xffcc44
          : p.div === 'REC'
            ? 0x77ccff
            : 0xffe49c;
      this.pipeGlowMesh.setColorAt(i, _color.setHex(hex));
    });
    this.pipeGlowMesh.instanceMatrix.needsUpdate = true;
    if (this.pipeGlowMesh.instanceColor) this.pipeGlowMesh.instanceColor.needsUpdate = true;
    this.root.add(this.pipeGlowMesh);

    return this.manifest;
  }

  getKeyRecordFromIntersection(hit) {
    if (!hit || hit.instanceId === undefined) return null;
    const bName = hit.object?.userData?.bucketName;
    if (!bName) return null;
    return this.instanceToKey.get(`${bName}:${hit.instanceId}`) || null;
  }

  /**
   * Press or release a key visually + mechanically (including physically depressing coupled manuals!)
   */
  setKeyPressed(div, midi, pressed, couplers) {
    const rec = this.keyLookup.get(`${div}:${midi}`);
    if (rec) {
      rec.pressedCount = Math.max(0, rec.pressedCount + (pressed ? 1 : -1));
      this._syncKeyTarget(rec);
    }
    // Mechanical couplers physically pull down the coupled manual's corresponding key & tracker action too!
    if (couplers) {
      const coupledDivs = [];
      if (div === 'GO') {
        if (couplers.posToGo) coupledDivs.push('POS');
        if (couplers.recToGo) coupledDivs.push('REC');
      } else if (div === 'PED' && couplers.goToPed) {
        coupledDivs.push('GO');
        if (couplers.posToGo) coupledDivs.push('POS');
      }
      for (const cd of coupledDivs) {
        const crecord = this.keyLookup.get(`${cd}:${midi}`);
        if (crecord) {
          crecord.coupledCount = Math.max(0, crecord.coupledCount + (pressed ? 1 : -1));
          this._syncKeyTarget(crecord);
        }
      }
    }
  }

  releaseAllKeys() {
    for (const rec of this.keysByUid) {
      rec.pressedCount = 0;
      rec.coupledCount = 0;
      this.keyTarget[rec.uid] = 0;
    }
  }

  _syncKeyTarget(rec) {
    this.keyTarget[rec.uid] = (rec.pressedCount > 0 || rec.coupledCount > 0) ? 1.0 : 0.0;
  }

  setStopState(stopId, isOn) {
    if (stopId >= 0 && stopId < this.stopTarget.length) {
      this.stopTarget[stopId] = isOn ? 1.0 : 0.0;
    }
  }

  setSwell(value) {
    this.swellTarget = Math.max(0, Math.min(1, value));
  }

  setPipeGlowEnabled(enabled) {
    this.pipeGlowEnabled = Boolean(enabled);
    if (this.pipeGlowMesh) {
      this.pipeGlowMesh.visible = this.pipeGlowEnabled;
    }
  }

  setMetalReflections(mult) {
    if (!this.staticScene) return;
    this.staticScene.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const mn = child.material.name || '';
      if (mn.includes('Spotted_Metal') || mn.includes('Gilded_Brass')) {
        child.material.envMapIntensity = 1.6 * mult;
      } else {
        child.material.envMapIntensity = 0.9 * mult;
      }
    });
  }

  setGuidedTargetKeys(keyList) {
    // keyList: array of { div, midi } currently expected by Practice Wait-Mode!
    this.guidedTargetKeys.clear();
    if (keyList) {
      for (const k of keyList) {
        this.guidedTargetKeys.add(`${k.div}:${k.midi}`);
      }
    }
    this._guidedDirty = true;
  }

  setXRayLevel(level) {
    this.xrayLevel = Math.max(0, Math.min(1, level));
    const isXray = this.xrayLevel > 0.02;
    for (const mesh of this.outerCaseMeshes) {
      const mat = mesh.material;
      if (!mat) continue;
      mat.transparent = isXray;
      mat.opacity = 1.0 - this.xrayLevel * 0.88;
      mat.depthWrite = !isXray;
      mat.needsUpdate = true;
    }
  }

  _updateAllStopsMatrices() {
    const stops = this.manifest.drawstops;
    const sliders = this.manifest.sliders;
    for (let i = 0; i < stops.length; i++) {
      const ds = stops[i];
      const pull = this.stopAnim[i]; // 0 = pushed in, 1 = pulled out toward organist (-Z in Three.js!)
      _dummy.position.set(ds.pos[0], ds.pos[1], ds.pos[2] - pull * 0.055);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      this.drawstopsMesh.setMatrixAt(i, _dummy.matrix);
      this.drawstopFacesMesh.setMatrixAt(i, _dummy.matrix);
      // Warm gilded glow tint on pulled ivory drawstop face so active stops are effortlessly legible!
      this.drawstopFacesMesh.setColorAt(i, _color.setHex(pull > 0.5 ? 0xffe08a : 0xd8d2c5));

      // Physically slide the corresponding mahogany slider inside the windchest!
      const sl = sliders[i];
      _dummy.position.set(sl.pos[0] + pull * 0.048, sl.pos[1], sl.pos[2]);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(sl.length, 1, 1);
      _dummy.updateMatrix();
      this.slidersMesh.setMatrixAt(i, _dummy.matrix);
    }
    this.drawstopsMesh.instanceMatrix.needsUpdate = true;
    this.drawstopFacesMesh.instanceMatrix.needsUpdate = true;
    if (this.drawstopFacesMesh.instanceColor) this.drawstopFacesMesh.instanceColor.needsUpdate = true;
    this.slidersMesh.instanceMatrix.needsUpdate = true;
  }

  _updateSwellMatrices() {
    const openAng = this.swellAnim * 1.32; // 0 rad closed -> 75.6 deg wide open
    this.manifest.swellShutters.forEach((sh, i) => {
      _dummy.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
      _dummy.rotation.set(0, openAng, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      this.shuttersMesh.setMatrixAt(i, _dummy.matrix);
    });
    this.shuttersMesh.instanceMatrix.needsUpdate = true;

    if (this.swellPedalMesh) {
      // Tilt balanced Swell pedal forward as Swell opens!
      this.swellPedalMesh.rotation.x = -0.22 + this.swellAnim * 0.44;
    }
  }

  _updateBellowsMatrices(windDemand) {
    // Double-rise bellows settle slightly under heavy 32'/Tutti wind load and breathe gently with blower pressure
    const targetDrop = windDemand * 0.16;
    this.bellowsAnim += (targetDrop - this.bellowsAnim) * 0.06;
    const breath = Math.sin(this.time * 2.1) * 0.008;
    this.manifest.bellows.forEach((b, i) => {
      const phase = Math.sin(this.time * 1.7 + i * 1.9) * 0.006;
      _dummy.position.set(b.pos[0], b.pos[1] - this.bellowsAnim + breath + phase, b.pos[2]);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      this.bellowsMesh.setMatrixAt(i, _dummy.matrix);
    });
    this.bellowsMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Frame tick: smoothly animates all 215 keys, 215 trackers, 215 rollers, 215 pallets,
   * 16 drawstops, 16 sliders, 14 swell shutters, 2 bellows, and 735 speaking pipe mouths!
   */
  update(dt, audioEngine) {
    if (!this.manifest) return;
    this.time += dt;
    const smoothK = Math.min(1.0, dt * 26.0);
    const smoothSlow = Math.min(1.0, dt * 11.0);

    // 1. Update Keys + Linked Trackers + Linked Rollers + Linked Windchest Pallets!
    const dirtyBuckets = { whiteManual: false, blackManual: false, whitePedal: false, blackPedal: false };
    let actionDirty = false;

    const trackers = this.manifest.trackers;
    const rollers = this.manifest.rollers;
    const pallets = this.manifest.pallets;

    for (let uid = 0; uid < this.keysByUid.length; uid++) {
      const target = this.keyTarget[uid];
      const prev = this.keyAnim[uid];
      const rec = this.keysByUid[uid];
      const isGuided = this.guidedTargetKeys.has(`${rec.div}:${rec.midi}`);

      if (Math.abs(target - prev) > 0.001 || this._guidedDirty) {
        const next = prev + (target - prev) * smoothK;
        this.keyAnim[uid] = Math.abs(target - next) < 0.002 ? target : next;
        const a = this.keyAnim[uid];

        // Update Key Mesh Matrix (dip front tip down, lift internal back tail up!)
        const im = this.keyMeshes[rec.bucketName];
        _dummy.position.set(rec.pivot[0], rec.pivot[1], rec.pivot[2]);
        _dummy.rotation.set(rec.isPedal ? a * 0.056 : -a * 0.055, 0, 0);
        _dummy.scale.set(1, 1, 1);
        _dummy.updateMatrix();
        im.setMatrixAt(rec.idxInBucket, _dummy.matrix);
        // Key highlight color: Bright Emerald Green if waiting in Practice Mode, Warm Gold when pressed, Crisp Ivory/Ebony at rest!
        if (isGuided && a <= 0.25) {
          im.setColorAt(rec.idxInBucket, _color.setHex(rec.isSharp ? 0x22cc88 : 0x55ffaa));
        } else if (rec.isSharp) {
          im.setColorAt(rec.idxInBucket, _color.setHex(a > 0.25 ? 0x8b6e35 : 0xffffff));
        } else {
          im.setColorAt(rec.idxInBucket, _color.setHex(a > 0.25 ? 0xffe4a0 : 0xffffff));
        }
        dirtyBuckets[rec.bucketName] = true;

        if (Math.abs(target - prev) > 0.001) {
          // Update Exact Linked Vertical Tracker Rod (lifts +18mm!)
          const tr = trackers[uid];
          _dummy.position.set(tr.pos[0], tr.pos[1] + a * 0.018, tr.pos[2]);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.set(1, tr.length, 1);
          _dummy.updateMatrix();
          this.trackersMesh.setMatrixAt(uid, _dummy.matrix);
          this.trackersMesh.setColorAt(uid, _color.setHex(a > 0.2 && this.xrayLevel > 0.15 ? 0xffcc44 : 0xffffff));

          // Update Exact Linked Horizontal Rollerboard Roller (rotates 16°!)
          const ro = rollers[uid];
          _dummy.position.set(ro.pos[0], ro.pos[1], ro.pos[2]);
          _dummy.rotation.set(a * 0.28, 0, 0);
          _dummy.scale.set(ro.length, 1, 1);
          _dummy.updateMatrix();
          this.rollersMesh.setMatrixAt(uid, _dummy.matrix);
          this.rollersMesh.setColorAt(uid, _color.setHex(a > 0.2 && this.xrayLevel > 0.15 ? 0x55ddff : 0xffffff));

          // Update Exact Linked Hinged Windchest Pallet Valve (swings open -17°!)
          const pal = pallets[uid];
          _dummy.position.set(pal.pos[0], pal.pos[1], pal.pos[2]);
          _dummy.rotation.set(-a * 0.30, 0, 0);
          _dummy.scale.set(1, 1, 1);
          _dummy.updateMatrix();
          this.palletsMesh.setMatrixAt(uid, _dummy.matrix);
          this.palletsMesh.setColorAt(uid, _color.setHex(a > 0.2 && this.xrayLevel > 0.15 ? 0xff8833 : 0xffffff));

          actionDirty = true;
        }
      }
    }
    this._guidedDirty = false;

    for (const [bName, dirty] of Object.entries(dirtyBuckets)) {
      if (dirty) {
        this.keyMeshes[bName].instanceMatrix.needsUpdate = true;
        if (this.keyMeshes[bName].instanceColor) this.keyMeshes[bName].instanceColor.needsUpdate = true;
      }
    }
    if (actionDirty) {
      this.trackersMesh.instanceMatrix.needsUpdate = true;
      this.rollersMesh.instanceMatrix.needsUpdate = true;
      this.palletsMesh.instanceMatrix.needsUpdate = true;
      if (this.trackersMesh.instanceColor) this.trackersMesh.instanceColor.needsUpdate = true;
      if (this.rollersMesh.instanceColor) this.rollersMesh.instanceColor.needsUpdate = true;
      if (this.palletsMesh.instanceColor) this.palletsMesh.instanceColor.needsUpdate = true;
    }

    // 2. Update 16 Drawstops & 16 Windchest Sliders
    let stopsDirty = false;
    for (let i = 0; i < this.stopTarget.length; i++) {
      if (Math.abs(this.stopTarget[i] - this.stopAnim[i]) > 0.002) {
        this.stopAnim[i] += (this.stopTarget[i] - this.stopAnim[i]) * smoothSlow;
        stopsDirty = true;
      }
    }
    if (stopsDirty) this._updateAllStopsMatrices();

    // 3. Update 14 Swell Box Shutters & Balanced Swell Pedal
    if (Math.abs(this.swellTarget - this.swellAnim) > 0.002) {
      this.swellAnim += (this.swellTarget - this.swellAnim) * smoothSlow;
      this._updateSwellMatrices();
    }

    // 4. Update Breathing Weighted Double-Rise Bellows
    const windDemand = audioEngine ? audioEngine.getWindDemand() : 0;
    this._updateBellowsMatrices(windDemand);

    // 5. Update 735 Speaking Pipe Mouth Shimmer Halos!
    if (audioEngine) {
      // Build active ranks set from pulled stops
      const activeRanks = new Set();
      for (const st of this.manifest.stops) {
        if (audioEngine.activeStops.has(st.id)) activeRanks.add(st.rank);
      }
      const pipes = this.manifest.pipes;
      let glowDirty = false;
      const xrayBoost = 1.0 + this.xrayLevel * 0.75;

      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        const keyRec = this.keyLookup.get(`${p.div}:${p.midi}`);
        const isSpeaking = Boolean(
          keyRec && (keyRec.pressedCount > 0 || keyRec.coupledCount > 0) && activeRanks.has(p.rank)
        );
        const target = isSpeaking ? 1.0 : 0.0;
        const cur = this.pipeGlowAnim[i];
        if (target > 0 || cur > 0.005) {
          const next = cur + (target - cur) * Math.min(1.0, dt * (target > cur ? 18.0 : 6.0));
          this.pipeGlowAnim[i] = next < 0.005 ? 0 : next;
          const pulse = 1.0 + Math.sin(this.time * 18.0 + i * 0.9) * 0.14;
          const s = this.pipeBaseScale[i] * this.pipeGlowAnim[i] * pulse * xrayBoost;
          _dummy.position.set(p.mouth[0], p.mouth[1], p.mouth[2]);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.set(s, s * 1.45, s);
          _dummy.updateMatrix();
          this.pipeGlowMesh.setMatrixAt(i, _dummy.matrix);
          glowDirty = true;
        }
      }
      if (glowDirty) {
        this.pipeGlowMesh.instanceMatrix.needsUpdate = true;
      }
    }
  }
}
