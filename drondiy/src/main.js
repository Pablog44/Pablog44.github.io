import * as THREE from './three_slim.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { MODELS, FILAMENTS, computeMetrics, getPartWeightG } from './data.js';
import { createBuildPlateTexture } from './textures.js';
import { createMaterialLibrary } from './geometry_common.js';
import { buildNanoCam104, NANOCAM_MOTOR_COORD } from './geometry_nanocam.js';
import { buildMicroFPV75, MICROFPV_MOTOR_COORD } from './geometry_microfpv.js';
import { exportPartToSTL, exportPrintPlateSTL } from './stlExporter.js';
import { AssemblyVideoController } from './assemblyVideo.js';
import { getWiringDiagramHTML } from './wiringModal.js';

// =========================================================================
// ESTADO GLOBAL DE LA APLICACIÓN
// =========================================================================
const state = {
  modelKey: 'nanocam104',
  filament: 'orange',
  viewMode: 'assembled', // 'assembled' | 'exploded' | 'printed' | 'xray'
  explodeAmount: 0,
  targetExplode: 0,
  flying: false,
  callouts: false,
  dark: true,
  panelsOpen: true,
  savedPanelsBeforeVideo: true,
  mobileSheet: null, // null | 'parts' | 'calc'
  selectedPartId: null,
  isolatedPartId: null,
  videoHighlightPartId: null,
  opts: {
    nanocam104: { ...MODELS.nanocam104.defaults },
    microfpv75: { ...MODELS.microfpv75.defaults }
  }
};

const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
const isCompactGPU = window.innerWidth <= 900 || isTouchDevice;
const isMobileLayout = () => window.innerWidth <= 1024;

const $ = (id) => document.getElementById(id);
const stageEl = $('stage');
const calloutSvg = $('callout-svg');
const calloutTags = $('callout-tags');

// =========================================================================
// ESCENA THREE.JS PBR DE ALTA CALIDAD (ESTUDIO CAD)
// =========================================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070b14);
scene.fog = new THREE.FogExp2(0x070b14, 0.00135);

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / Math.max(1, window.innerHeight), 4, 1200);
const getDefaultCam = (key = state.modelKey) => {
  const portrait = window.innerHeight > window.innerWidth;
  const distScale = portrait ? 1.28 : 1.0;
  const base = key === 'nanocam104' ? [148, 102, 162] : [114, 80, 122];
  const tgt = [0, key === 'nanocam104' ? 20 : 15, 0];
  return { pos: base.map(v => v * distScale), target: tgt };
};
{
  const initCam = getDefaultCam(state.modelKey);
  camera.position.set(...initCam.pos);
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: isCompactGPU ? 'default' : 'high-performance'
  });
} catch (err) {
  stageEl.innerHTML = `<div style="padding:84px 20px;color:#f8fafc;text-align:center;max-width:460px;margin:0 auto"><h3>Visor 3D WebGL no disponible</h3><p style="margin-top:8px;color:#94a3b8">Tu dispositivo o navegador tiene WebGL desactivado (${err.message}). Puedes seguir usando la calculadora de coste y el esquema eléctrico.</p></div>`;
  throw err;
}

function updateViewport() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  const aspect = w / h;
  if (aspect < 0.95) {
    const minHFovRad = (46 * Math.PI) / 180;
    const neededVFov = 2 * Math.atan(Math.tan(minHFovRad * 0.5) / aspect) * (180 / Math.PI);
    camera.fov = Math.min(60, Math.max(38, neededVFov));
  } else {
    camera.fov = 38;
  }
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  const dprCap = (w <= 900 || isTouchDevice) ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.setSize(w, h, false);
}

updateViewport();
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stageEl.appendChild(renderer.domElement);

renderer.domElement.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  showToast('⚠ Contexto WebGL pausado por el sistema. Recarga la página si no se restaura.');
});

// Entorno procedural de estudio PBR (cero .hdr externos)
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.76;

// Controles Orbit con amortiguación suave
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.minDistance = 42;
controls.maxDistance = 440;
controls.maxPolarAngle = Math.PI * 0.495;
controls.target.set(0, 20, 0);
controls.update();

// Iluminación de estudio de 3 puntos
const hemiLight = new THREE.HemisphereLight(0xd4ebff, 0x162033, 0.70);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.15);
keyLight.position.set(130, 200, 120);
keyLight.castShadow = true;
const shadowRes = isCompactGPU ? 1024 : 2048;
keyLight.shadow.mapSize.set(shadowRes, shadowRes);
keyLight.shadow.camera.near = 20;
keyLight.shadow.camera.far = 540;
const sBound = 145;
keyLight.shadow.camera.left = -sBound;
keyLight.shadow.camera.right = sBound;
keyLight.shadow.camera.top = sBound;
keyLight.shadow.camera.bottom = -sBound;
keyLight.shadow.bias = -0.0003;
keyLight.shadow.normalBias = 0.025;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.95);
rimLight.position.set(-145, 90, -125);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xfde68a, 0.48);
fillLight.position.set(-95, 42, 135);
scene.add(fillLight);

// Suelo técnico con cama FDM 180×180 mm a escala real 1:1
const floorTexDark = createBuildPlateTexture(true);
const floorTexLight = createBuildPlateTexture(false);
const maxAniso = Math.min(isCompactGPU ? 4 : 8, renderer.capabilities.getMaxAnisotropy());
floorTexDark.anisotropy = maxAniso;
floorTexLight.anisotropy = maxAniso;
const floorMat = new THREE.MeshStandardMaterial({
  map: floorTexDark,
  roughness: 0.84,
  metalness: 0.08
});
const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(340, 340), floorMat);
floorMesh.rotation.x = -Math.PI / 2;
floorMesh.receiveShadow = true;
scene.add(floorMesh);

// Anillos de flujo de aire (downwash) durante simulación de vuelo
const airflowGroup = new THREE.Group();
airflowGroup.visible = false;
scene.add(airflowGroup);
const airflowRings = [];
const airflowBaseMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.24,
  side: THREE.DoubleSide,
  depthWrite: false
});
for (let i = 0; i < 4; i++) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(14, 24, 32), airflowBaseMat.clone());
  ring.rotation.x = -Math.PI / 2;
  airflowGroup.add(ring);
  airflowRings.push(ring);
}

// =========================================================================
// GESTIÓN LIMPIA DE GEOMETRÍAS (SIN FUGAS DE VRAM)
// =========================================================================
const mats = createMaterialLibrary(state.filament);
let currentBuild = null;
const droneHolder = new THREE.Group();
scene.add(droneHolder);

let edgeLines = [];
const edgeMatPrinted = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.24 });
const edgeMatSelected = new THREE.LineBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.88 });
const edgeMatVideo = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 });

function clearEdgeLines() {
  for (const l of edgeLines) {
    if (l.parent) l.parent.remove(l);
    l.geometry.dispose();
  }
  edgeLines = [];
}

function disposeObjectGeometries(obj) {
  obj.traverse(child => {
    if ((child.isMesh || child.isLineSegments || child.isLine) && child.geometry) {
      child.geometry.dispose();
    }
  });
}

function getMotorCoord() {
  return state.modelKey === 'nanocam104' ? NANOCAM_MOTOR_COORD : MICROFPV_MOTOR_COORD;
}

function rebuildDrone() {
  clearEdgeLines();
  while (droneHolder.children.length) {
    const old = droneHolder.children[0];
    disposeObjectGeometries(old);
    droneHolder.remove(old);
  }

  currentBuild = state.modelKey === 'nanocam104'
    ? buildNanoCam104(mats)
    : buildMicroFPV75(mats);

  currentBuild.root.position.y = currentBuild.floorOffset;
  droneHolder.add(currentBuild.root);

  const mCoord = getMotorCoord();
  const rScale = state.modelKey === 'nanocam104' ? 1.0 : 0.72;
  const signs = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
  airflowRings.forEach((ring, i) => {
    ring.position.set(signs[i][0] * mCoord, 4, signs[i][1] * mCoord);
    ring.scale.setScalar(rScale);
  });

  state.selectedPartId = null;
  state.isolatedPartId = null;
  state.videoHighlightPartId = null;

  applyVisibilityAndMode();
  updateCalloutDOM();
  renderAllUI();
}

function applyEdgeHighlights() {
  clearEdgeLines();
  if (!currentBuild) return;
  const isPrintedOnly = state.viewMode === 'printed' && !videoCtrl.active;

  for (const [id, group] of Object.entries(currentBuild.partsMap)) {
    if (!group.visible) continue;
    const isPrinted = !!group.userData.printed;
    let matToUse = null;

    if (videoCtrl.active && id === state.videoHighlightPartId) matToUse = edgeMatVideo;
    else if (!videoCtrl.active && id === state.selectedPartId) matToUse = edgeMatSelected;
    else if (isPrintedOnly && isPrinted) matToUse = edgeMatPrinted;

    if (!matToUse) continue;
    group.traverse(child => {
      if (child.isMesh && !child.userData.isBlurDisc && child.geometry) {
        const eg = new THREE.EdgesGeometry(child.geometry, 32);
        const ls = new THREE.LineSegments(eg, matToUse);
        ls.userData.noExport = true;
        child.add(ls);
        edgeLines.push(ls);
      }
    });
  }
}

function applyVisibilityAndMode() {
  if (!currentBuild) return;
  const mOpts = state.opts[state.modelKey];
  const isPrintedOnly = state.viewMode === 'printed' && !videoCtrl.active;
  const isXray = state.viewMode === 'xray' && !videoCtrl.active;

  const allPrintedMats = [mats.printedPrimary, mats.printedAccent, mats.printedFrontGuard, mats.printedRearGuard, mats.tpuMat];
  for (const pm of allPrintedMats) {
    pm.transparent = isXray;
    pm.opacity = isXray ? 0.24 : 1.0;
    pm.depthWrite = !isXray;
    pm.needsUpdate = true;
  }

  if (!videoCtrl.active) {
    for (const [id, group] of Object.entries(currentBuild.partsMap)) {
      const isPrinted = !!group.userData.printed;
      let visible = true;
      if (id === 'guards' && !mOpts.guards) visible = false;
      if (isPrintedOnly && !isPrinted) visible = false;
      if (state.isolatedPartId && id !== state.isolatedPartId) visible = false;
      group.visible = visible;
    }
  }

  applyEdgeHighlights();
}

// =========================================================================
// CONTROLADOR DEL VÍDEO EXPLICATIVO DE MONTAJE 3D
// =========================================================================
function setFlyState(on) {
  state.flying = !!on;
  $('btn-fly').classList.toggle('active', state.flying);
  $('btn-fly').textContent = state.flying ? '■ Parar' : '▶ Volar';
  airflowGroup.visible = state.flying;
}

const videoCtrl = new AssemblyVideoController({
  getModelKey: () => state.modelKey,
  getBuild: () => currentBuild,
  getRenderer: () => renderer,
  getCamera: () => camera,
  getControls: () => controls,
  getScene: () => scene,
  setFly: (on) => setFlyState(on),
  showToast: (msg) => showToast(msg),
  setHighlightPart: (partId) => {
    state.videoHighlightPartId = partId;
    applyEdgeHighlights();
  },
  onOpenChange: (isOpen) => {
    $('btn-video').classList.toggle('active', isOpen);
    document.body.classList.toggle('video-mode', isOpen);
    if (isOpen) {
      setMobileSheet(null);
      state.savedPanelsBeforeVideo = state.panelsOpen;
      state.panelsOpen = false;
      document.body.classList.add('panels-hidden');
      $('btn-panels').textContent = 'HUD';
      state.callouts = false;
      $('btn-callouts').classList.remove('active');
      updateCalloutDOM();
      // Reset opacidad por si estaba en Rayos-X
      applyVisibilityAndMode();
    } else {
      state.panelsOpen = state.savedPanelsBeforeVideo;
      document.body.classList.toggle('panels-hidden', !state.panelsOpen);
      $('btn-panels').textContent = state.panelsOpen ? 'Ocultar HUD' : 'HUD';
      state.videoHighlightPartId = null;
      applyVisibilityAndMode();
      const def = getDefaultCam(state.modelKey);
      smoothMoveCamera(def.pos, def.target);
    }
  }
});

// =========================================================================
// CÁMARA SUAVE Y SELECCIÓN POR RAYCASTING
// =========================================================================
let camAnim = null;
function smoothMoveCamera(pos, target) {
  camAnim = {
    t: 0,
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(...pos),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(...target)
  };
}

function focusPart(partId) {
  if (!currentBuild || !currentBuild.partsMap[partId]) return;
  const grp = currentBuild.partsMap[partId];
  const box = new THREE.Box3().setFromObject(grp);
  if (box.isEmpty()) return;
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const dist = Math.max(76, size * 1.48);
  const dir = camera.position.clone().sub(controls.target).normalize();
  if (dir.lengthSq() < 0.01) dir.set(0.7, 0.5, 0.7).normalize();
  smoothMoveCamera(
    [center.x + dir.x * dist, Math.max(18, center.y + dir.y * dist), center.z + dir.z * dist],
    [center.x, center.y, center.z]
  );
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointerdown', (e) => {
  downPos = { x: e.clientX, y: e.clientY };
  camAnim = null;
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (videoCtrl.active) return;
  const tapThresh = e.pointerType === 'touch' ? 11 : 5;
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > tapThresh) return;
  if (!currentBuild) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(currentBuild.root.children, true);
  const valid = hits.find(h => h.object.visible && h.object.userData.partId && !h.object.userData.isBlurDisc);
  if (valid) {
    const pid = valid.object.userData.partId;
    selectPart(pid, false);
    if (isMobileLayout() && !state.mobileSheet) {
      const pInfo = MODELS[state.modelKey].parts.find(x => x.id === pid);
      if (pInfo) {
        const w = getPartWeightG(pInfo, { ...state.opts[state.modelKey], filament: state.filament });
        showToast(`${pInfo.short} (${w.toFixed(1)} g) · Toca "Piezas / STL" para ver detalles`);
      }
    }
  } else if (!state.isolatedPartId) {
    selectPart(null, false);
  }
});

// =========================================================================
// ETIQUETAS 3D (CALLOUTS SVG)
// =========================================================================
let calloutItems = [];

function updateCalloutDOM() {
  calloutTags.innerHTML = '';
  calloutSvg.innerHTML = '';
  calloutItems = [];
  if (!state.callouts || !currentBuild || videoCtrl.active) return;

  const model = MODELS[state.modelKey];
  const mOpts = { ...state.opts[state.modelKey], filament: state.filament };
  for (const p of model.parts) {
    const grp = currentBuild.partsMap[p.id];
    if (!grp || !grp.visible) continue;

    const w = getPartWeightG(p, mOpts);
    const div = document.createElement('div');
    div.className = `tag3d ${p.printed ? 'tag-printed' : 'tag-elec'}`;
    div.innerHTML = `<b>${p.short}</b><span>${w.toFixed(1)} g · ${p.printed ? '3D Impreso' : 'Comercial'}</span>`;
    calloutTags.appendChild(div);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('stroke', p.printed ? 'rgba(249,115,22,0.72)' : 'rgba(56,189,248,0.65)');
    line.setAttribute('stroke-width', '1.3');
    calloutSvg.appendChild(line);

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '3.2');
    dot.setAttribute('fill', p.printed ? '#fb923c' : '#38bdf8');
    calloutSvg.appendChild(dot);

    calloutItems.push({ part: p, group: grp, div, line, dot });
  }
}

const tmpBox = new THREE.Box3();
const tmpAnchor = new THREE.Vector3();
const tmpLabel = new THREE.Vector3();

function projectCallouts() {
  if (!state.callouts || calloutItems.length === 0 || videoCtrl.active) return;
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (const item of calloutItems) {
    if (!item.group.visible) {
      item.div.style.display = 'none';
      item.line.style.display = 'none';
      item.dot.style.display = 'none';
      continue;
    }
    tmpBox.setFromObject(item.group);
    tmpBox.getCenter(tmpAnchor);
    const off = item.part.calloutOffset || [40, 20, 0];
    tmpLabel.set(
      tmpAnchor.x + off[0] * 0.72,
      tmpAnchor.y + off[1] * 0.72,
      tmpAnchor.z + off[2] * 0.72
    );

    tmpAnchor.project(camera);
    tmpLabel.project(camera);

    if (tmpAnchor.z > 1 || tmpLabel.z > 1) {
      item.div.style.display = 'none';
      item.line.style.display = 'none';
      item.dot.style.display = 'none';
      continue;
    }

    const ax = (tmpAnchor.x * 0.5 + 0.5) * w;
    const ay = (-tmpAnchor.y * 0.5 + 0.5) * h;
    const lx = Math.max(85, Math.min(w - 85, (tmpLabel.x * 0.5 + 0.5) * w));
    const ly = Math.max(76, Math.min(h - 48, (-tmpLabel.y * 0.5 + 0.5) * h));

    item.div.style.display = 'block';
    item.div.style.left = `${lx}px`;
    item.div.style.top = `${ly}px`;

    item.line.style.display = 'block';
    item.line.setAttribute('x1', ax);
    item.line.setAttribute('y1', ay);
    item.line.setAttribute('x2', lx);
    item.line.setAttribute('y2', ly);

    item.dot.style.display = 'block';
    item.dot.setAttribute('cx', ax);
    item.dot.setAttribute('cy', ay);
  }
}

// =========================================================================
// INTERFAZ DE USUARIO (UI + CALCULADORA + STL + MODAL ESQUEMA)
// =========================================================================
function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 3400);
}

function selectPart(partId, doFocus = false) {
  state.selectedPartId = partId;
  if (!partId) state.isolatedPartId = null;
  applyVisibilityAndMode();
  renderPartsList();
  renderSelectedInspector();
  renderBOM();
  if (partId && doFocus) focusPart(partId);
}

function renderFilamentSwatches() {
  const el = $('filament-swatches');
  el.innerHTML = '';
  for (const f of FILAMENTS) {
    const btn = document.createElement('button');
    btn.className = `swatch ${state.filament === f.id ? 'active' : ''}`;
    btn.title = `${f.name} (~${f.eurPerKg} €/kg)`;
    btn.style.background = `#${f.hex.toString(16).padStart(6, '0')}`;
    btn.onclick = () => {
      state.filament = f.id;
      mats.updateFilament(f.id);
      renderFilamentSwatches();
      renderPartsList();
      renderSelectedInspector();
      renderToggles();
      updateCalloutDOM();
      renderCalculator();
    };
    el.appendChild(btn);
  }
  const activeF = FILAMENTS.find(f => f.id === state.filament);
  $('filament-label').textContent = `${activeF.name} · ${activeF.density.toFixed(2)} g/cm³ · ${activeF.eurPerKg} €/kg`;
}

function renderPartsList() {
  const model = MODELS[state.modelKey];
  const mOpts = { ...state.opts[state.modelKey], filament: state.filament };
  const printedWrap = $('parts-printed');
  const elecWrap = $('parts-elec');
  printedWrap.innerHTML = '';
  elecWrap.innerHTML = '';

  for (const p of model.parts) {
    if (p.optionalKey && !mOpts[p.optionalKey]) continue;
    const isSel = state.selectedPartId === p.id;
    const row = document.createElement('div');
    row.className = `part-row ${isSel ? 'selected' : ''}`;

    const w = getPartWeightG(p, mOpts);
    row.innerHTML = `
      <div class="part-info">
        <span class="dot ${p.printed ? 'dot-3d' : 'dot-el'}"></span>
        <div>
          <div class="part-name">${p.short}</div>
          <div class="part-meta">${w.toFixed(1)} g${p.printed ? ` · ${p.volumeCm3.toFixed(2)} cm³ · ${p.printTimeMin} min` : ` · ${p.category}`}</div>
        </div>
      </div>
      ${p.printed ? `<button class="mini-stl" data-stl="${p.id}" title="Descargar archivo .STL en mm">STL</button>` : ''}
    `;

    row.onclick = (e) => {
      if (e.target.dataset.stl) {
        e.stopPropagation();
        downloadSingleSTL(p.id);
        return;
      }
      selectPart(isSel ? null : p.id, !isSel);
    };

    if (p.printed) printedWrap.appendChild(row);
    else elecWrap.appendChild(row);
  }
}

function renderSelectedInspector() {
  const box = $('inspector-card');
  const model = MODELS[state.modelKey];
  const p = model.parts.find(item => item.id === state.selectedPartId);
  if (!p) {
    box.innerHTML = `<div class="empty-inspector">Haz clic en cualquier pieza del modelo 3D o de la lista para ver sus cotas exactas de datasheet, volumen STL (cm³), taladros FDM y exportar su <b>.STL</b>.</div>`;
    return;
  }

  const mOpts = { ...state.opts[state.modelKey], filament: state.filament };
  const fil = FILAMENTS.find(f => f.id === state.filament) || FILAMENTS[0];
  const w = getPartWeightG(p, mOpts);
  const isIso = state.isolatedPartId === p.id;

  box.innerHTML = `
    <div class="insp-head">
      <span class="pill ${p.printed ? 'pill-3d' : 'pill-el'}">${p.printed ? 'IMPRESO 3D' : p.category.toUpperCase()}</span>
      <span class="insp-w">${w.toFixed(1)} g</span>
    </div>
    <h4>${p.name}</h4>
    <p class="insp-desc">${p.desc}</p>
    <div class="insp-specs">
      <div><span>Fijación:</span> <b>${p.fastening || 'Encaje mecánico'}</b></div>
      <div><span>Dimensiones:</span> <b>${p.dims}</b></div>
      <div><span>Material:</span> <b>${p.material}</b></div>
      ${p.printed ? `
        <div><span>Volumen STL:</span> <b>${p.volumeCm3.toFixed(2)} cm³ × ${Math.round((p.fillFactor || 0.9) * 100)}% × ${fil.density.toFixed(2)} g/cm³ (${fil.shortMat}) = ${w.toFixed(1)} g</b></div>
        <div><span>Capa / Relleno:</span> <b>${p.layer} · ${p.infill}</b></div>
        <div><span>Soportes:</span> <b>${p.supports}</b></div>
        <div><span>Taladros / Tol.:</span> <b>${p.tolerance}</b></div>
        <div><span>Tiempo FDM:</span> <b>~${p.printTimeMin} min</b></div>
      ` : ''}
    </div>
    <div class="insp-actions">
      <button id="btn-isolate" class="btn-sec ${isIso ? 'active' : ''}">${isIso ? 'Mostrar todo' : 'Aislar pieza'}</button>
      ${p.printed ? `<button id="btn-dl-part" class="btn-pri">⬇ Descargar .STL</button>` : ''}
    </div>
  `;

  $('btn-isolate').onclick = () => {
    state.isolatedPartId = isIso ? null : p.id;
    applyVisibilityAndMode();
    updateCalloutDOM();
    renderSelectedInspector();
    if (!isIso) focusPart(p.id);
  };

  if (p.printed) {
    $('btn-dl-part').onclick = () => downloadSingleSTL(p.id);
  }
}

function downloadSingleSTL(partId) {
  if (!currentBuild || !currentBuild.partsMap[partId]) return;
  const grp = currentBuild.partsMap[partId];
  const wasVis = grp.visible;
  grp.visible = true;
  const fname = `${state.modelKey}_${partId}.stl`;
  const ok = exportPartToSTL(grp, fname);
  grp.visible = wasVis;
  if (ok) showToast(`✓ Descargado ${fname} (escala 1:1 en mm, apoyado en Z=0)`);
}

function downloadFullPlateSTL() {
  if (!currentBuild) return;
  const mOpts = state.opts[state.modelKey];
  const printedGroups = [];
  const prevVis = [];
  for (const [id, g] of Object.entries(currentBuild.partsMap)) {
    if (!g.userData.printed) continue;
    if (id === 'guards' && !mOpts.guards) continue;
    prevVis.push([g, g.visible]);
    g.visible = true;
    printedGroups.push(g);
  }
  const fname = `${state.modelKey}_placa_completa_3D.stl`;
  const ok = exportPrintPlateSTL(printedGroups, fname);
  for (const [g, v] of prevVis) g.visible = v;
  if (ok) showToast(`✓ Placa completa exportada: ${fname} (${printedGroups.length} grupos en Z=0)`);
}

function renderToggles() {
  const model = MODELS[state.modelKey];
  const mOpts = state.opts[state.modelKey];
  const wrap = $('calc-toggles');
  wrap.innerHTML = '';

  for (const t of model.toggles) {
    const label = document.createElement('label');
    label.className = 'toggle-row';
    let titleTxt = t.label;
    if (t.key === 'guards') {
      const gp = model.parts.find(x => x.id === 'guards');
      const fil = FILAMENTS.find(f => f.id === state.filament) || FILAMENTS[0];
      if (gp) titleTxt = `Protectores de hélices 3D (+${getPartWeightG(gp, { ...mOpts, filament: state.filament }).toFixed(1)} g ${fil.shortMat})`;
    }
    label.innerHTML = `
      <input type="checkbox" ${mOpts[t.key] ? 'checked' : ''} />
      <div>
        <div class="t-title">${titleTxt}</div>
        <div class="t-desc">${t.desc}</div>
      </div>
    `;
    const input = label.querySelector('input');
    input.onchange = () => {
      mOpts[t.key] = input.checked;
      applyVisibilityAndMode();
      updateCalloutDOM();
      renderPartsList();
      renderSelectedInspector();
      renderCalculator();
    };
    wrap.appendChild(label);
  }
}

function renderBOM() {
  const mOpts = state.opts[state.modelKey];
  const metrics = computeMetrics(state.modelKey, { ...mOpts, filament: state.filament });
  const body = $('bom-list');
  body.innerHTML = '';

  for (const line of metrics.activeLines) {
    const tr = document.createElement('div');
    const clickable = currentBuild && currentBuild.partsMap[line.id];
    tr.className = `bom-row ${state.selectedPartId === line.id ? 'selected' : ''} ${clickable ? 'clickable' : ''}`;
    tr.innerHTML = `
      <span class="bom-tag ${line.printed ? 't3d' : (line.isExtra ? 'tex' : 'tel')}">${line.printed ? '3D' : (line.isExtra ? '+' : '⚡')}</span>
      <span class="bom-name">${line.name}</span>
      <span class="bom-w">${line.weightG > 0 ? line.weightG.toFixed(1) + 'g' : '—'}</span>
      <span class="bom-p">${line.price.toFixed(2)} €</span>
    `;
    if (clickable) {
      tr.onclick = () => {
        selectPart(line.id, true);
        if (isMobileLayout()) setMobileSheet(null);
      };
    }
    body.appendChild(tr);
  }
}

function renderCalculator() {
  const model = MODELS[state.modelKey];
  const mOpts = state.opts[state.modelKey];
  const metrics = computeMetrics(state.modelKey, { ...mOpts, filament: state.filament });

  $('hero-cost').textContent = `${metrics.totalCost.toFixed(2)} €`;
  const mobPrice = $('mob-price');
  if (mobPrice) mobPrice.textContent = `${metrics.totalCost.toFixed(0)} € · ${metrics.totalWeight}g`;
  $('hero-cost-sub').textContent = metrics.extraCost > 0
    ? `Solo dron: ${metrics.droneOnlyCost.toFixed(2)} € + accesorios: ${metrics.extraCost.toFixed(2)} €`
    : `Incluye todo lo necesario para volar`;

  $('cost-3d').textContent = `${metrics.printedCost.toFixed(2)} €`;
  $('cost-3d-sub').textContent = `${metrics.printedWeight} g ${metrics.filamentShort} (${metrics.printedVolCm3} cm³) · ${Math.floor(metrics.printTimeMin / 60)}h ${metrics.printTimeMin % 60}m`;
  $('cost-elec').textContent = `${metrics.elecCost.toFixed(2)} €`;
  $('cost-elec-sub').textContent = `${metrics.elecWeight} g comercial`;

  $('kpi-weight').textContent = `${metrics.totalWeight} g`;
  $('kpi-thrust').textContent = `${metrics.thrust} g`;
  $('kpi-twr').textContent = `${metrics.twr} : 1`;
  $('kpi-twr').className = `kpi-val ${metrics.twrStatus.cls}`;
  $('kpi-flight').textContent = `${metrics.flightMin} min`;
  $('twr-badge').textContent = `${metrics.twrStatus.label} · Despegue al ${metrics.hoverThrottlePct}% gas`;
  $('twr-badge').className = `twr-badge ${metrics.twrStatus.cls}`;
  $('link-note').textContent = model.linkNote;
  $('clearance-pill').textContent = model.clearanceBadge;

  $('src-ali').classList.toggle('active', mOpts.source === 'ali');
  $('src-local').classList.toggle('active', mOpts.source === 'local');

  renderBOM();
}

function renderAllUI() {
  const model = MODELS[state.modelKey];
  $('model-subtitle').textContent = model.subtitle;
  $('tab-nanocam').classList.toggle('active', state.modelKey === 'nanocam104');
  $('tab-microfpv').classList.toggle('active', state.modelKey === 'microfpv75');

  renderFilamentSwatches();
  renderPartsList();
  renderSelectedInspector();
  renderToggles();
  renderCalculator();
}

// Modal de esquema eléctrico
const wireModal = $('wiring-modal');
function openWiringModal() {
  $('wiring-body').innerHTML = getWiringDiagramHTML(state.modelKey);
  wireModal.classList.add('open');
}
function closeWiringModal() {
  wireModal.classList.remove('open');
}

$('btn-wiring').onclick = openWiringModal;
$('wiring-close').onclick = closeWiringModal;
wireModal.onclick = (e) => { if (e.target === wireModal) closeWiringModal(); };

// =========================================================================
// HOJAS INFERIORES MÓVIL / TABLET (BOTTOM SHEETS)
// =========================================================================
function setMobileSheet(which) {
  state.mobileSheet = which;
  document.body.classList.toggle('sheet-parts', which === 'parts');
  document.body.classList.toggle('sheet-calc', which === 'calc');
  $('mob-parts')?.classList.toggle('active', which === 'parts');
  $('mob-calc')?.classList.toggle('active', which === 'calc');
}

$('mob-parts').onclick = () => setMobileSheet(state.mobileSheet === 'parts' ? null : 'parts');
$('mob-calc').onclick = () => setMobileSheet(state.mobileSheet === 'calc' ? null : 'calc');
$('mob-video').onclick = () => { setMobileSheet(null); $('btn-video').click(); };
$('mob-reset').onclick = () => { setMobileSheet(null); resetIso(); };
$('sheet-backdrop').onclick = () => setMobileSheet(null);
document.querySelectorAll('[data-close-sheet]').forEach(btn => {
  btn.onclick = () => setMobileSheet(null);
});

// =========================================================================
// CONTROLES SUPERIORES Y ATAJOS DE TECLADO
// =========================================================================
function switchModel(key) {
  if (state.modelKey === key) return;
  const wasVideo = videoCtrl.active;
  if (wasVideo) videoCtrl.close();
  state.modelKey = key;
  rebuildDrone();
  if (wasVideo) videoCtrl.open(true);
  else {
    const def = getDefaultCam(key);
    smoothMoveCamera(def.pos, def.target);
  }
}

$('tab-nanocam').onclick = () => switchModel('nanocam104');
$('tab-microfpv').onclick = () => switchModel('microfpv75');

function setViewMode(mode) {
  if (videoCtrl.active) videoCtrl.close();
  state.viewMode = mode;
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === mode));
  if (mode === 'exploded') {
    state.targetExplode = 1.0;
    $('explode-slider').value = 100;
    $('explode-val').textContent = '100%';
  } else if (mode === 'assembled' || mode === 'xray') {
    state.targetExplode = 0.0;
    $('explode-slider').value = 0;
    $('explode-val').textContent = '0%';
  }
  applyVisibilityAndMode();
  updateCalloutDOM();
}

document.querySelectorAll('[data-view]').forEach(btn => {
  btn.onclick = () => setViewMode(btn.dataset.view);
});

$('explode-slider').oninput = (e) => {
  if (videoCtrl.active) videoCtrl.close();
  const v = Number(e.target.value);
  $('explode-val').textContent = `${v}%`;
  state.targetExplode = v / 100;
  if (v > 5 && state.viewMode === 'assembled') {
    state.viewMode = 'exploded';
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === 'exploded'));
  } else if (v === 0 && state.viewMode === 'exploded') {
    state.viewMode = 'assembled';
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === 'assembled'));
  }
};

$('btn-video').onclick = () => {
  if (videoCtrl.active) videoCtrl.close();
  else videoCtrl.open(true);
};

$('btn-fly').onclick = () => {
  if (videoCtrl.active) videoCtrl.close();
  setFlyState(!state.flying);
  if (state.flying && state.targetExplode > 0) setViewMode('assembled');
};

$('btn-callouts').onclick = () => {
  if (videoCtrl.active) return;
  state.callouts = !state.callouts;
  $('btn-callouts').classList.toggle('active', state.callouts);
  updateCalloutDOM();
};

$('btn-theme').onclick = () => {
  state.dark = !state.dark;
  document.body.classList.toggle('light', !state.dark);
  const bg = state.dark ? 0x070b14 : 0xe9eef5;
  scene.background.setHex(bg);
  scene.fog.color.setHex(bg);
  floorMat.map = state.dark ? floorTexDark : floorTexLight;
  floorMat.needsUpdate = true;
  $('btn-theme').textContent = state.dark ? '☀' : '☾';
  const tc = document.querySelector('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', state.dark ? '#070b14' : '#e9eef5');
};

$('btn-panels').onclick = () => {
  if (videoCtrl.active) return;
  state.panelsOpen = !state.panelsOpen;
  document.body.classList.toggle('panels-hidden', !state.panelsOpen);
  $('btn-panels').classList.toggle('active', !state.panelsOpen);
  $('btn-panels').textContent = state.panelsOpen ? 'Ocultar HUD' : 'HUD';
};

$('btn-export-all').onclick = downloadFullPlateSTL;

$('src-ali').onclick = () => { state.opts[state.modelKey].source = 'ali'; renderCalculator(); };
$('src-local').onclick = () => { state.opts[state.modelKey].source = 'local'; renderCalculator(); };

// Vistas rápidas de cámara
const resetIso = () => {
  const def = getDefaultCam(state.modelKey);
  smoothMoveCamera(def.pos, def.target);
};
$('cam-iso').onclick = resetIso;
$('cam-top').onclick = () => smoothMoveCamera([0, 225, 8], [0, 16, 0]);
$('cam-front').onclick = () => smoothMoveCamera([0, 36, 175], [0, 18, 0]);
$('cam-bot').onclick = () => smoothMoveCamera([88, 16, -130], [0, 8, 0]);

// Atajos de teclado intuitivos
window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (e.code === 'Escape') {
    if (wireModal.classList.contains('open')) closeWiringModal();
    else if (state.mobileSheet) setMobileSheet(null);
    else if (videoCtrl.active) videoCtrl.close();
    else selectPart(null, false);
  } else if (e.code === 'Space') {
    e.preventDefault();
    if (videoCtrl.active) videoCtrl.togglePlay();
    else $('btn-fly').click();
  } else if (e.key === 'v' || e.key === 'V') {
    $('btn-video').click();
  } else if (e.key === 'e' || e.key === 'E') {
    setViewMode(state.viewMode === 'exploded' ? 'assembled' : 'exploded');
  } else if (e.key === 'r' || e.key === 'R') {
    resetIso();
  }
});

let resizeTimer = null;
const onViewportChange = () => {
  updateViewport();
  if (!isMobileLayout() && state.mobileSheet) setMobileSheet(null);
};
window.addEventListener('resize', onViewportChange);
window.addEventListener('orientationchange', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(onViewportChange, 120);
});

// =========================================================================
// BUCLE DE RENDERIZADO (60 FPS + AHORRO DE BATERÍA EN SEGUNDO PLANO)
// =========================================================================
const clock = new THREE.Clock();
let spinSpeed = 0;
let rafId = null;

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    clock.stop();
  } else {
    clock.start();
    if (rafId === null) rafId = requestAnimationFrame(animate);
  }
});

function animate() {
  rafId = requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (currentBuild) {
    if (videoCtrl.active) {
      videoCtrl.update(dt);
    } else {
      // Interpolación suave de vista explosionada (solo fuera de vídeo)
      state.explodeAmount += (state.targetExplode - state.explodeAmount) * Math.min(1, dt * 8);
      const ex = state.explodeAmount;
      const mBase = getMotorCoord();
      const mY = state.modelKey === 'nanocam104' ? 1.2 : 4.75;

      for (const grp of Object.values(currentBuild.partsMap)) {
        const base = grp.userData.basePos;
        const dir = grp.userData.explodeDir;
        grp.position.set(base.x + dir.x * ex, base.y + dir.y * ex, base.z + dir.z * ex);

        if (grp.userData.radial) {
          for (const mg of grp.children) {
            const [sx, sz] = mg.userData.motorSign || [0, 0];
            mg.position.set(sx * (mBase + ex * 16), mY, sz * (mBase + ex * 16));
          }
        }
      }
    }

    // Simulación de hélices + estacionario + LEDs
    const targetSpin = state.flying ? 54.0 : 0.0;
    spinSpeed += (targetSpin - spinSpeed) * Math.min(1, dt * 4.5);

    if (spinSpeed > 0.1) {
      for (const p of currentBuild.propellers) {
        p.rotation.y += (p.userData.cw ? -1 : 1) * spinSpeed * dt;
      }
      mats.propBlur.opacity = Math.min(0.28, (spinSpeed / 54) * 0.28);
    } else {
      mats.propBlur.opacity = 0;
    }

    const targetHoverY = state.flying ? 26 + Math.sin(t * 2.6) * 2.8 : 0;
    droneHolder.position.y += (targetHoverY - droneHolder.position.y) * Math.min(1, dt * 3.8);
    droneHolder.rotation.z = state.flying ? Math.sin(t * 1.9) * 0.024 : droneHolder.rotation.z * 0.9;
    droneHolder.rotation.x = state.flying ? Math.cos(t * 2.3) * 0.019 : droneHolder.rotation.x * 0.9;

    if (airflowGroup.visible) {
      airflowRings.forEach((r, i) => {
        const phase = (t * 2.4 + i * 0.25) % 1;
        r.position.y = 22 * (1 - phase) + 1.5;
        r.material.opacity = Math.sin(phase * Math.PI) * 0.28;
      });
    }

    // LED Wi-Fi/ELRS fijo en reposo (sin parpadeo molesto al inspeccionar la placa); pulso suave solo en vuelo
    const ledHex = state.flying
      ? (Math.sin(t * 10) > 0 ? 0x38bdf8 : 0x0284c7)
      : 0x38bdf8;
    mats.ledCyan.color.setHex(ledHex);
  }

  if (camAnim && !videoCtrl.active) {
    camAnim.t = Math.min(1, camAnim.t + dt * 2.6);
    const e = 1 - Math.pow(1 - camAnim.t, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, e);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, e);
    if (camAnim.t >= 1) camAnim = null;
  }

  controls.update();
  renderer.render(scene, camera);
  videoCtrl.captureFrameIfRecording();
  projectCallouts();
}

rebuildDrone();
animate();
