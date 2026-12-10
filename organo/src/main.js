/**
 * Grand Orgue de Cathédrale — Three.js + WebXR (VR Puro & Realidad Mixta MR) + Jeux d'Orgues 1.4 SF2
 * Complete Virtuoso Concert MIDI Repertoire (10 Full Urtext Works), Conservatory Practice Coach,
 * Variable Speed (0.25x..2.00x), and Full PBR Graphics Settings!
 */
import './style.css';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrganAudioEngine } from './audio/OrganAudioEngine.js';
import { MidiScorePlayer } from './audio/MidiScorePlayer.js';
import { PracticeStudio } from './audio/PracticeStudio.js';
import { OrganMechanicsRig } from './scene/OrganMechanicsRig.js';
import { CathedralAtmosphere } from './scene/CathedralAtmosphere.js';
import { InteractionManager } from './input/InteractionManager.js';
import { HudController, GRAPHICS_PRESETS } from './ui/HudController.js';

const GFX_STORAGE_KEY = 'cathedral_organ_gfx_v2';

function loadSavedGraphics() {
  const isMobile = window.innerWidth <= 900;
  const def = {
    preset: isMobile ? 'medium' : 'high',
    ...(isMobile ? GRAPHICS_PRESETS.medium : GRAPHICS_PRESETS.high),
    showFps: false,
  };
  try {
    const raw = localStorage.getItem(GFX_STORAGE_KEY);
    if (raw) return { ...def, ...JSON.parse(raw) };
  } catch {}
  return def;
}

async function bootstrap() {
  const loaderEl = document.getElementById('loading-screen');
  const loaderBar = document.getElementById('loading-bar-fill');
  const loaderMsg = document.getElementById('loading-msg');

  const setProgress = (pct, msg) => {
    if (loaderBar) loaderBar.style.width = `${pct}%`;
    if (loaderMsg) loaderMsg.textContent = msg;
  };

  const gfxState = loadSavedGraphics();

  // 1. WebGLRenderer (ACESFilmic PBR + WebXR VR & Transparent Mixed Reality)
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, gfxState.pixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = gfxState.exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = gfxState.shadows !== 'off';
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.xr.enabled = true;
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.05, 160);

  // 2. Build Cathedral Atmosphere (zero floating dust particles!) & Organ Mechanical Rig
  setProgress(15, 'Sintetizando iluminación PBR de la Catedral Gótica...');
  const atmosphere = new CathedralAtmosphere(scene, renderer);
  atmosphere.setCathedralVisible(true);

  const organRig = new OrganMechanicsRig();
  scene.add(organRig.root);

  const gltfLoader = new GLTFLoader();

  setProgress(35, 'Cargando Gran Órgano Mecánico (735 tubos, 215 teclas, tracción interior)...');
  const manifest = await organRig.load(gltfLoader);

  setProgress(70, 'Cargando Arquitectura Gótica, Bóvedas y Vidrieras PBR...');
  await atmosphere.loadCathedral(gltfLoader);

  // 3. Configure Real SoundFont Audio Engine (`Jeux d'Orgues 1.4 SF2` + 6.2s Cathedral Reverb IR)
  setProgress(90, 'Preparando motor acústico Jeux d\'Orgues 1.4 (204 registros reales)...');
  const audio = new OrganAudioEngine();
  audio.configureStops(manifest.stops);

  let hud = null;
  let interaction = null;
  let practice = null;

  const pressKey = (div, midi, vel = 110, isUserInput = false) => {
    if (hud) hud.hideAudioBanner();
    organRig.setKeyPressed(div, midi, true, audio.couplers);
    audio.noteOn(div, midi, vel);
    if (isUserInput && practice) {
      practice.onUserNotePressed(div, midi);
    }
    if (hud && hud.touchKeyEls.has(midi) && interaction && interaction.activeManual === div) {
      hud.touchKeyEls.get(midi).classList.add('pressed');
    }
  };

  const releaseKey = (div, midi) => {
    organRig.setKeyPressed(div, midi, false, audio.couplers);
    audio.noteOff(div, midi);
    if (hud && hud.touchKeyEls.has(midi) && interaction && interaction.activeManual === div) {
      hud.touchKeyEls.get(midi).classList.remove('pressed');
    }
  };

  const toggleStop = (stopId) => {
    if (hud) hud.hideAudioBanner();
    audio.init();
    const nextOn = audio.toggleStop(stopId);
    organRig.setStopState(stopId, nextOn);
    if (hud) hud.syncUI();
  };

  const setStopsDirect = (stopIdList, couplers = null) => {
    const set = new Set(stopIdList);
    for (const st of manifest.stops) {
      const want = set.has(st.id);
      audio.toggleStop(st.id, want);
      organRig.setStopState(st.id, want);
    }
    if (couplers) {
      audio.couplers = { ...audio.couplers, ...couplers };
    }
    if (hud) hud.syncUI();
  };

  const applyPreset = async (presetKey) => {
    if (hud) hud.hideAudioBanner();
    await audio.init();
    audio.applyPreset(presetKey);
    for (const st of manifest.stops) {
      organRig.setStopState(st.id, audio.activeStops.has(st.id));
    }
    organRig.setSwell(audio.swellValue);
    if (hud) hud.syncUI();
  };

  const setSwell = (val) => {
    audio.setSwell(val);
    organRig.setSwell(val);
    if (hud) hud.syncUI();
  };

  const setXRay = (level) => {
    organRig.setXRayLevel(level);
    atmosphere.setXRayLighting(level);
    if (hud) hud.syncUI();
  };

  const applyGraphics = (nextGfx) => {
    Object.assign(gfxState, nextGfx);
    try {
      localStorage.setItem(GFX_STORAGE_KEY, JSON.stringify(gfxState));
    } catch {}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, gfxState.pixelRatio));
    renderer.toneMappingExposure = gfxState.exposure;
    atmosphere.applyGraphicsOptions(gfxState);
    organRig.setPipeGlowEnabled(gfxState.pipeGlow);
    organRig.setMetalReflections(gfxState.metalReflections);
  };

  // Apply initial Graphics Settings cleanly!
  applyGraphics(gfxState);

  // External Web MIDI Keyboard integration (works in Free Play AND Practice Wait-Mode!)
  audio.onExternalNote = (div, midi, isDown, vel) => {
    if (isDown) pressKey(div, midi, vel, true);
    else releaseKey(div, midi);
  };
  audio.onExternalSwell = (val) => setSwell(val);

  // 4. Complete Virtuoso Concert MIDI Player (10 Full Urtext Works + Speed 0.25x..2.00x!)
  const midiPlayer = new MidiScorePlayer({
    pressKey: (div, midi, vel) => pressKey(div, midi, vel, false),
    releaseKey,
    applyPreset,
    setStopsDirect,
    setSwell,
  });

  // 5. Conservatory Pipe Organ Practice Studio (8 Exercises + Demo + Wait-for-Note Coach!)
  practice = new PracticeStudio({
    pressKey: (div, midi, vel) => pressKey(div, midi, vel, false),
    releaseKey,
    applyPreset,
    setGuidedKeys: (list) => {
      organRig.setGuidedTargetKeys(list);
      if (hud) hud.syncGuidedTouchKeys();
    },
    getAudioCtx: () => audio.ctx,
    selectManual: (div) => {
      if (interaction) {
        interaction.activeManual = div;
        if (hud) hud.rebuildTouchKeyboard();
      }
    },
  });

  // 6. Unified Multi-Platform Controls (mark user key presses so Practice Wait-Mode works from VR/PC/Mouse/Mobile!)
  interaction = new InteractionManager(renderer, scene, camera, organRig, atmosphere, {
    pressKey: (div, midi, vel) => pressKey(div, midi, vel, true),
    releaseKey,
    toggleStop,
    setSwell,
    setXRay,
    onManualChange: () => {
      if (hud) {
        hud.rebuildTouchKeyboard();
        hud.syncUI();
      }
    },
    onOctaveChange: () => {
      if (hud) hud.rebuildTouchKeyboard();
    },
    onXRModeChange: () => {
      if (hud) hud.syncUI();
    },
  });

  // 7. Luxury Tabbed Console HUD
  hud = new HudController(audio, organRig, interaction, midiPlayer, practice, gfxState, {
    pressKey,
    releaseKey,
    toggleStop,
    applyPreset,
    setSwell,
    setXRay,
    applyGraphics,
  });

  audio.onStateChange = () => hud.syncUI();
  midiPlayer.onStateChange = () => hud.syncUI();
  practice.onStateChange = () => hud.syncUI();

  // Auto-unlock Web Audio on first user interaction
  const autoUnlock = () => {
    audio.init();
    hud.hideAudioBanner();
    window.removeEventListener('pointerdown', autoUnlock);
    window.removeEventListener('keydown', autoUnlock);
  };
  window.addEventListener('pointerdown', autoUnlock, { once: true });
  window.addEventListener('keydown', autoUnlock, { once: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  setProgress(100, '¡Catedral lista! 10 obras completas y 8 ejercicios cargados.');
  setTimeout(() => {
    if (loaderEl) loaderEl.classList.add('fade-out');
  }, 320);

  // 8. WebXR-Compatible Main Frame Loop (Frame-Accurate Concert MIDI + Practice + Physics!)
  const clock = new THREE.Clock();
  let telemetryTimer = 0;
  let frameCount = 0;
  let fpsTimer = 0;
  let currentFps = 60;

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    frameCount++;
    fpsTimer += dt;
    if (fpsTimer >= 0.5) {
      currentFps = Math.round(frameCount / fpsTimer);
      frameCount = 0;
      fpsTimer = 0;
    }

    midiPlayer.update(dt);
    practice.update(dt);
    interaction.update(dt);
    organRig.update(dt, audio);
    atmosphere.update(dt);
    audio.updateSpatialListener(renderer.xr.isPresenting ? renderer.xr.getCamera() : camera);

    renderer.render(scene, camera);

    telemetryTimer += dt;
    if (telemetryTimer > 0.14) {
      telemetryTimer = 0;
      hud.updateLiveProgress(currentFps, renderer.info.render.calls);
    }
  });
}

bootstrap().catch((err) => {
  console.error('Bootstrap failed:', err);
  const msg = document.getElementById('loading-msg');
  if (msg) msg.textContent = `Error al cargar: ${err.message}`;
});
