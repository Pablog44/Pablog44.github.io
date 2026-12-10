/**
 * CathedralAtmosphere — Loads the High French Gothic Cathedral (`cathedral.glb`),
 * synthesizes a rich golden cathedral PMREM PBR Environment Map, builds dramatic
 * Volumetric Stained-Glass God-Ray Sunbeams, 600 floating golden dust motes,
 * flickering Gothic Chandelier Candlelight, and clean Mixed-Reality passthrough toggling!
 */
import * as THREE from 'three';

export class CathedralAtmosphere {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.cathedralGroup = new THREE.Group();
    this.cathedralGroup.name = 'Gothic_Cathedral_Envelope';
    this.scene.add(this.cathedralGroup);

    this.lightsGroup = new THREE.Group();
    this.lightsGroup.name = 'Cathedral_Lights';
    this.scene.add(this.lightsGroup);

    this.candleLights = [];
    this.godRays = [];
    this.facadeKeyLight = null;
    this.internalActionLight = null;
    this.cathedralMeshes = [];
    this.cathedralVisible = true;
    this.graphicsOpts = {
      godRays: true,
      candleFlicker: true,
      fog: true,
    };
    this.time = 0;

    this._setupEnvironmentMap();
    this._setupLighting();
    this._setupVolumetricGodRays();
  }

  _setupEnvironmentMap() {
    // Synthesize a warm, jewel-tinted Gothic Cathedral studio scene & bake it into a PMREM cubemap
    // so our Blender PBR spotted-metal pipes & gilded brass chamades gleam like liquid silver and gold!
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x14121b);

    const panels = [
      { pos: [0, 8, -10], scale: [14, 10, 1], color: 0xffd594, intensity: 4.2 },  // Warm golden nave glow
      { pos: [0, 12, 10], scale: [10, 10, 1], color: 0x7a6cff, intensity: 3.0 },  // West Rose cobalt/violet
      { pos: [-12, 6, 0], scale: [1, 12, 16], color: 0x4580ff, intensity: 2.2 },  // North Clerestory blue
      { pos: [12, 6, 0],  scale: [1, 12, 16], color: 0xffb35c, intensity: 2.6 },  // South Clerestory amber
      { pos: [0, 16, 0],  scale: [14, 1, 14], color: 0xffe4b8, intensity: 1.8 },  // Vault zenith bounce
      { pos: [0, -6, 0],  scale: [16, 1, 16], color: 0x2c241b, intensity: 0.7 },  // Marble floor reflection
    ];
    for (const p of panels) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(p.color).multiplyScalar(p.intensity) })
      );
      m.position.set(...p.pos);
      m.scale.set(...p.scale);
      envScene.add(m);
    }
    const envRT = pmrem.fromScene(envScene, 0.04);
    this.scene.environment = envRT.texture;
    pmrem.dispose();
  }

  _setupLighting() {
    // 1. Cathedral soft hemisphere bounce (warm limestone vault above, dark marble below)
    const hemi = new THREE.HemisphereLight(0xffe8c8, 0x28202c, 0.72);
    this.lightsGroup.add(hemi);

    // 2. Hero Key Directional Light bathing the Giant Organ Facade & Spotted-Metal Pipes in warm golden cathedral light!
    // Remember Three.js coords: Organ stands at Z > 0 facing -Z toward Organist & Nave!
    const facadeKey = new THREE.DirectionalLight(0xffe0ad, 2.35);
    facadeKey.position.set(5.5, 11.5, -14.0);
    facadeKey.target.position.set(0.0, 5.5, 0.5);
    facadeKey.castShadow = true;
    facadeKey.shadow.mapSize.set(2048, 2048);
    facadeKey.shadow.camera.near = 2;
    facadeKey.shadow.camera.far = 42;
    facadeKey.shadow.camera.left = -10;
    facadeKey.shadow.camera.right = 10;
    facadeKey.shadow.camera.top = 16;
    facadeKey.shadow.camera.bottom = -6;
    facadeKey.shadow.bias = -0.0005;
    this.facadeKeyLight = facadeKey;
    this.lightsGroup.add(facadeKey, facadeKey.target);

    // 3. Cool stained-glass rim backlight from West Rose Window
    const roseRim = new THREE.DirectionalLight(0x9b88ff, 0.95);
    roseRim.position.set(-4.0, 17.5, 10.0);
    roseRim.target.position.set(0.0, 4.0, -4.0);
    this.lightsGroup.add(roseRim, roseRim.target);

    // 4. Warm Brass Organist Console Desk Lamp illuminating the 3 manuals, drawstops & Bach score!
    const consoleLamp = new THREE.PointLight(0xffcb78, 2.4, 5.5, 1.6);
    consoleLamp.position.set(0.0, 1.48, -0.94);
    this.lightsGroup.add(consoleLamp);

    // 5. Symmetrical Organ Facade Uplights (make the spotted tin & Chamade gold SHINE!)
    const upL = new THREE.PointLight(0xffd796, 22.0, 22.0, 1.5);
    upL.position.set(-3.8, 5.2, -3.6);
    const upR = new THREE.PointLight(0xffd796, 22.0, 22.0, 1.5);
    upR.position.set(3.8, 5.2, -3.6);
    this.lightsGroup.add(upL, upR);

    // 6. Internal Workshop Inspection Light (illuminates trackers, rollerboards, pallets & bellows in X-Ray mode!)
    this.internalActionLight = new THREE.PointLight(0xffe7b8, 3.0, 14.0, 1.4);
    this.internalActionLight.position.set(0.0, 3.4, 1.6);
    this.lightsGroup.add(this.internalActionLight);

    // 7. Nave Chandelier & High Altar Warm Candlelight (hidden in MR passthrough mode)
    const naveCandlePositions = [
      [-3.6, 5.2, -11.4], [3.6, 5.2, -11.4],
      [-3.6, 5.2, -23.4], [3.6, 5.2, -23.4],
      [0.0, 1.2, -42.0], // High Altar warm sanctuary glow
    ];
    naveCandlePositions.forEach(([x, y, z], idx) => {
      const pl = new THREE.PointLight(0xffb452, idx === 4 ? 38.0 : 20.0, 26.0, 1.6);
      pl.position.set(x, y, z);
      this.cathedralGroup.add(pl);
      this.candleLights.push({ light: pl, base: pl.intensity, phase: idx * 1.73 });
    });
  }

  _setupVolumetricGodRays() {
    // Ethereal additive stained-glass light shafts streaming down into the Gothic Nave!
    const makeRayMat = (hex, opacity) => new THREE.MeshBasicMaterial({
      color: hex,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const shafts = [
      // West Rose Window violet-gold shaft cascading past the Organ into the Nave
      { pos: [0.0, 11.2, -1.8], rot: [0.52, 0.0, 0.0], rTop: 2.2, rBot: 4.8, len: 19.0, col: 0x9970ff, op: 0.042 },
      // Clerestory golden sunbeams cutting diagonally across the Nave
      { pos: [-1.5, 9.2, -12.0], rot: [0.15, 0.0, -0.45], rTop: 1.1, rBot: 3.4, len: 21.0, col: 0xffcc70, op: 0.036 },
      { pos: [-1.5, 9.2, -24.0], rot: [0.15, 0.0, -0.45], rTop: 1.1, rBot: 3.4, len: 21.0, col: 0xffaa66, op: 0.032 },
      // East Rose Window golden morning shaft over the High Altar
      { pos: [0.0, 7.6, -41.5], rot: [-0.55, 0.0, 0.0], rTop: 2.0, rBot: 4.4, len: 18.0, col: 0xffd278, op: 0.048 },
    ];
    for (const s of shafts) {
      const geo = new THREE.CylinderGeometry(s.rTop, s.rBot, s.len, 16, 1, true);
      const mesh = new THREE.Mesh(geo, makeRayMat(s.col, s.op));
      mesh.position.set(...s.pos);
      mesh.rotation.set(...s.rot);
      this.cathedralGroup.add(mesh);
      this.godRays.push({ mesh, baseOp: s.op });
    }
  }

  async loadCathedral(gltfLoader) {
    const gltf = await gltfLoader.loadAsync('/models/cathedral.glb');
    gltf.scene.traverse((child) => {
      if (!child.isMesh) return;
      child.receiveShadow = true;
      this.cathedralMeshes.push(child);
      if (child.material) {
        const mn = child.material.name || '';
        if (mn.includes('Rose_Window') || mn.includes('Lancet_Window')) {
          child.material.emissiveIntensity = 1.65;
        } else if (mn.includes('Candle_Flame')) {
          child.material.emissiveIntensity = 4.5;
        } else if (mn.includes('Gilded_Brass')) {
          child.material.envMapIntensity = 1.6;
        } else {
          child.material.envMapIntensity = 0.85;
        }
      }
    });
    this.cathedralGroup.add(gltf.scene);
  }

  setCathedralVisible(visible) {
    this.cathedralVisible = visible;
    this.cathedralGroup.visible = visible;
    if (visible) {
      this.scene.background = new THREE.Color(0x09080f);
      this.scene.fog = this.graphicsOpts.fog ? new THREE.FogExp2(0x110e18, 0.0115) : null;
    } else {
      // Transparent background for Mixed Reality (immersive-ar) passthrough!
      this.scene.background = null;
      this.scene.fog = null;
    }
  }

  applyGraphicsOptions(opts) {
    this.graphicsOpts = { ...this.graphicsOpts, ...opts };
    // God rays visibility
    for (const r of this.godRays) {
      r.mesh.visible = Boolean(this.graphicsOpts.godRays);
    }
    // Fog toggle
    if (this.cathedralVisible) {
      this.scene.fog = this.graphicsOpts.fog ? new THREE.FogExp2(0x110e18, 0.0115) : null;
    }
    // Metal / PBR EnvMap intensity multiplier
    if (opts.metalReflections !== undefined) {
      const m = opts.metalReflections;
      for (const child of this.cathedralMeshes) {
        if (!child.material) continue;
        const mn = child.material.name || '';
        child.material.envMapIntensity = mn.includes('Gilded_Brass') ? 1.45 * m : 0.78 * m;
      }
    }
    // Shadow map quality
    if (opts.shadows !== undefined && this.facadeKeyLight) {
      const mapSizes = { off: 0, low: 512, medium: 1024, high: 2048, ultra: 4096 };
      const sz = mapSizes[opts.shadows] ?? 2048;
      this.renderer.shadowMap.enabled = sz > 0;
      this.facadeKeyLight.castShadow = sz > 0;
      if (sz > 0 && this.facadeKeyLight.shadow.mapSize.x !== sz) {
        this.facadeKeyLight.shadow.mapSize.set(sz, sz);
        if (this.facadeKeyLight.shadow.map) {
          this.facadeKeyLight.shadow.map.dispose();
          this.facadeKeyLight.shadow.map = null;
        }
      }
      this.renderer.shadowMap.needsUpdate = true;
    }
  }

  setXRayLighting(level) {
    if (this.internalActionLight) {
      this.internalActionLight.intensity = 3.0 + level * 22.0;
    }
  }

  update(dt) {
    this.time += dt;
    // Gentle organic candlelight flicker on Gothic chandeliers (if enabled)
    for (const c of this.candleLights) {
      if (this.graphicsOpts.candleFlicker) {
        const f = Math.sin(this.time * 5.2 + c.phase) * 0.05 + Math.sin(this.time * 11.7 + c.phase * 2) * 0.03;
        c.light.intensity = c.base * (1.0 + f);
      } else {
        c.light.intensity = c.base;
      }
    }
  }
}
