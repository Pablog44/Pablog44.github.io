// Helpers CAD compartidos: materiales PBR, tornillería real M2/M1.4, curvas suaves (64 segs), hélices y cableado
import * as THREE from './three_slim.js';
import {
  createFDMBumpTexture,
  createBrushedMetalTexture,
  createPCBTexture,
  createLiPoTexture
} from './textures.js';
import { FILAMENTS } from './data.js';

export function createMaterialLibrary(filamentId = 'orange') {
  const fil = FILAMENTS.find(f => f.id === filamentId) || FILAMENTS[0];
  const fdmBump = createFDMBumpTexture();
  const brushed = createBrushedMetalTexture();

  const printedPrimary = new THREE.MeshStandardMaterial({
    color: fil.hex,
    roughness: fil.rough,
    metalness: fil.metal,
    bumpMap: fdmBump,
    bumpScale: 0.10
  });

  const printedAccent = new THREE.MeshStandardMaterial({
    color: fil.accent,
    roughness: 0.48,
    metalness: 0.08,
    bumpMap: fdmBump,
    bumpScale: 0.10
  });

  const printedFrontGuard = new THREE.MeshStandardMaterial({
    color: fil.id === 'orange' ? 0xf97316 : (fil.id === 'cyan' ? 0x0ea5e9 : 0xf97316),
    roughness: 0.40,
    metalness: 0.05,
    bumpMap: fdmBump,
    bumpScale: 0.10
  });

  const printedRearGuard = new THREE.MeshStandardMaterial({
    color: 0x262d38,
    roughness: 0.50,
    metalness: 0.08,
    bumpMap: fdmBump,
    bumpScale: 0.10
  });

  const tpuMat = new THREE.MeshStandardMaterial({
    color: fil.hex,
    roughness: 0.56,
    metalness: 0.03,
    bumpMap: fdmBump,
    bumpScale: 0.08
  });

  const stainless = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: brushed,
    roughness: 0.22,
    metalness: 0.92
  });

  const brassInsert = new THREE.MeshStandardMaterial({
    color: 0xd4a02c,
    roughness: 0.28,
    metalness: 0.90
  });

  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x1c232e,
    roughness: 0.32,
    metalness: 0.84
  });

  const anodizedBlue = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.24,
    metalness: 0.88
  });

  const copperCoil = new THREE.MeshStandardMaterial({
    color: 0xc86d3b,
    roughness: 0.30,
    metalness: 0.88
  });

  const goldPad = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.22,
    metalness: 0.92
  });

  const pcbEsp = new THREE.MeshStandardMaterial({
    map: createPCBTexture('esp32cam'),
    roughness: 0.45,
    metalness: 0.12
  });

  const pcbPower = new THREE.MeshStandardMaterial({
    map: createPCBTexture('power_imu'),
    roughness: 0.44,
    metalness: 0.14
  });

  const pcbAio = new THREE.MeshStandardMaterial({
    map: createPCBTexture('aio_fc'),
    roughness: 0.40,
    metalness: 0.18
  });

  const pcbBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.42,
    metalness: 0.12
  });

  const icBlack = new THREE.MeshStandardMaterial({
    color: 0x101318,
    roughness: 0.38,
    metalness: 0.15
  });

  const nylonBlack = new THREE.MeshStandardMaterial({
    color: 0x181c24,
    roughness: 0.62,
    metalness: 0.05
  });

  const lensGlass = new THREE.MeshPhysicalMaterial({
    color: 0x1a2854,
    roughness: 0.04,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0
  });

  const lipoStd = new THREE.MeshStandardMaterial({
    map: createLiPoTexture(false, false),
    roughness: 0.30,
    metalness: 0.65
  });

  const lipoHVTop = new THREE.MeshStandardMaterial({
    map: createLiPoTexture(true, false),
    roughness: 0.38,
    metalness: 0.35
  });

  const lipoHVSide = new THREE.MeshStandardMaterial({
    map: createLiPoTexture(true, true),
    roughness: 0.36,
    metalness: 0.32
  });

  const lipoHVEnd = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.48,
    metalness: 0.25
  });

  // Material multi-cara para LiHV stick: laterales nítidos 1024×160 sin texto estirado!
  const lipoHVBoxMats = [lipoHVSide, lipoHVSide, lipoHVTop, lipoHVTop, lipoHVEnd, lipoHVEnd];

  const kapton = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.25,
    metalness: 0.15,
    transparent: true,
    opacity: 0.88
  });

  const propDark = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    roughness: 0.22,
    metalness: 0.05,
    clearcoat: 0.65
  });

  const propCyan = new THREE.MeshPhysicalMaterial({
    color: 0x06b6d4,
    roughness: 0.18,
    metalness: 0.04,
    transparent: true,
    opacity: 0.84,
    clearcoat: 0.8
  });

  const propOrange = new THREE.MeshPhysicalMaterial({
    color: 0xf97316,
    roughness: 0.20,
    metalness: 0.04,
    transparent: true,
    opacity: 0.88,
    clearcoat: 0.75
  });

  const propBlur = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const wireRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.55 });
  const wireBlack = new THREE.MeshStandardMaterial({ color: 0x181c22, roughness: 0.55 });
  const wireBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.55 });
  const wireWhite = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 });
  const wireYellow = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.55 });
  const connectorWhite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 });
  const foamPad = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.92 });
  const ledGreen = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const ledCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

  return {
    printedPrimary,
    printedAccent,
    printedFrontGuard,
    printedRearGuard,
    tpuMat,
    stainless,
    brassInsert,
    darkMetal,
    anodizedBlue,
    copperCoil,
    goldPad,
    pcbEsp,
    pcbPower,
    pcbAio,
    pcbBlue,
    icBlack,
    nylonBlack,
    lensGlass,
    lipoStd,
    lipoHV: lipoHVTop,
    lipoHVBoxMats,
    kapton,
    propDark,
    propCyan,
    propOrange,
    propBlur,
    wireRed,
    wireBlack,
    wireBlue,
    wireWhite,
    wireYellow,
    connectorWhite,
    foamPad,
    ledGreen,
    ledCyan,
    updateFilament(id) {
      const f = FILAMENTS.find(item => item.id === id) || FILAMENTS[0];
      printedPrimary.color.setHex(f.hex);
      printedPrimary.roughness = f.rough;
      printedPrimary.metalness = f.metal;
      printedAccent.color.setHex(f.accent);
      tpuMat.color.setHex(f.hex);
      printedFrontGuard.color.setHex(f.id === 'graphite' ? 0x38bdf8 : f.hex);
    }
  };
}

// Tornillo real con cabeza cilíndrica, hueco hexagonal Allen, arandela y vástago roscado
export function createDetailedScrew(mats, { headR = 1.65, headH = 1.15, shaftR = 0.92, shaftLen = 6.0, dir = -1 } = {}) {
  const g = new THREE.Group();
  // Arandela de asiento
  const washer = new THREE.Mesh(new THREE.CylinderGeometry(headR * 1.18, headR * 1.18, 0.24, 24), mats.stainless);
  washer.position.y = -dir * 0.14;
  g.add(washer);

  // Cabeza cilíndrica (sobresale en dirección opuesta al vástago)
  const head = new THREE.Mesh(new THREE.CylinderGeometry(headR, headR, headH, 24), mats.stainless);
  head.position.y = -dir * (0.28 + headH * 0.5);
  head.castShadow = true;
  g.add(head);

  // Hueco hexagonal Allen oscuro bien visible en la cima de la cabeza
  const hex = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.52, headR * 0.52, 0.22, 6), mats.darkMetal);
  hex.position.y = -dir * (0.28 + headH + 0.04);
  g.add(hex);

  // Vástago roscado que entra realmente dentro de la pieza/poste (dir = -1 apunta hacia abajo!)
  if (shaftLen > 0) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(shaftR, shaftR, shaftLen, 16), mats.darkMetal);
    shaft.position.y = dir * (shaftLen * 0.5 + 0.04);
    g.add(shaft);
  }
  return g;
}

// Extrusión horizontal suave (64 segmentos para ductos cilíndricos lisos sin facetas!)
export function extrudeFlat(shape, depth, bevel = 0.22, curveSegments = 64) {
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments
  });
  geom.rotateX(-Math.PI / 2);
  return geom;
}

export function roundedRectShape(w, h, r, cx = 0, cy = 0) {
  const s = new THREE.Shape();
  const x = cx - w / 2;
  const y = cy - h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + rr);
  s.lineTo(x + w, y + h - rr);
  s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  s.lineTo(x + rr, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - rr);
  s.lineTo(x, y + rr);
  s.quadraticCurveTo(x, y, x + rr, y);
  return s;
}

export function circlePath(cx, cy, r, cw = true) {
  const p = new THREE.Path();
  p.absarc(cx, cy, r, 0, Math.PI * 2, cw);
  return p;
}

export function createPropellerGroup({ radius = 27.5, blades = 2, cw = true, hubR = 2.6, hubH = 4.2, mat, blurMat }) {
  const g = new THREE.Group();

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(hubR * 0.78, hubR, hubH, 28), mat);
  hub.castShadow = true;
  g.add(hub);

  const cap = new THREE.Mesh(new THREE.SphereGeometry(hubR * 0.76, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), mat);
  cap.position.y = hubH * 0.5 - 0.08;
  g.add(cap);

  const segsR = 16;
  const segsC = 8;
  const positions = [];
  const indices = [];
  const pitchSign = cw ? 1 : -1;

  for (let i = 0; i <= segsR; i++) {
    const t = i / segsR;
    const r = hubR * 0.85 + t * (radius - hubR * 0.85);
    const chord = radius * (0.14 + 0.19 * Math.sin(Math.pow(t, 0.72) * Math.PI) * (1 - 0.12 * t));
    const thick = (0.85 - 0.55 * t) * (radius / 27.5);
    const pitch = pitchSign * (0.46 - 0.27 * t);
    const sweep = pitchSign * (Math.sin(t * Math.PI) * radius * 0.045);

    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    for (let j = 0; j <= segsC; j++) {
      const ang = (j / segsC) * Math.PI * 2;
      const u = Math.cos(ang) * chord * 0.5;
      const camber = Math.sin((Math.cos(ang) * 0.5 + 0.5) * Math.PI) * thick * 0.35;
      const v = Math.sin(ang) * thick * 0.5 + camber;

      positions.push(r, u * sinP + v * cosP, u * cosP - v * sinP + sweep);
    }
  }

  const stride = segsC + 1;
  for (let i = 0; i < segsR; i++) {
    for (let j = 0; j < segsC; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const bladeGeom = new THREE.BufferGeometry();
  bladeGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  bladeGeom.setIndex(indices);
  bladeGeom.computeVertexNormals();

  for (let k = 0; k < blades; k++) {
    const bm = new THREE.Mesh(bladeGeom, mat);
    bm.rotation.y = (k / blades) * Math.PI * 2;
    bm.castShadow = true;
    g.add(bm);
  }

  if (blurMat) {
    const disc = new THREE.Mesh(new THREE.RingGeometry(hubR + 1, radius, 48), blurMat);
    disc.rotation.x = -Math.PI / 2;
    disc.userData.isBlurDisc = true;
    disc.userData.noExport = true;
    g.add(disc);
  }

  g.userData.cw = cw;
  return g;
}

export function createCameraOptics(bodyW, barrelR, barrelLen, mats) {
  const g = new THREE.Group();

  const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyW, bodyW * 0.56), mats.icBlack);
  body.name = 'camBody';
  body.castShadow = true;
  g.add(body);

  // Tapa trasera PCB verde de la cámara (con pads de soldadura reales!)
  const backPcb = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.90, bodyW * 0.90, 0.8), mats.pcbPower);
  backPcb.name = 'camBackPcb';
  backPcb.position.z = -(bodyW * 0.28 + 0.45);
  g.add(backPcb);

  const pts = [
    new THREE.Vector2(barrelR * 0.95, 0),
    new THREE.Vector2(barrelR * 0.95, barrelLen * 0.45),
    new THREE.Vector2(barrelR * 1.05, barrelLen * 0.50),
    new THREE.Vector2(barrelR * 1.05, barrelLen * 0.85),
    new THREE.Vector2(barrelR * 0.84, barrelLen),
    new THREE.Vector2(barrelR * 0.68, barrelLen * 0.92),
    new THREE.Vector2(barrelR * 0.68, barrelLen * 0.55)
  ];
  const barrelGeom = new THREE.LatheGeometry(pts, 40);
  barrelGeom.rotateX(Math.PI / 2);
  const barrel = new THREE.Mesh(barrelGeom, mats.darkMetal);
  barrel.name = 'camBarrel';
  barrel.position.z = bodyW * 0.28;
  barrel.castShadow = true;
  g.add(barrel);

  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(barrelR * 0.66, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.42),
    mats.lensGlass
  );
  glass.name = 'camGlass';
  glass.rotation.x = Math.PI / 2;
  glass.position.z = bodyW * 0.28 + barrelLen * 0.52;
  g.add(glass);

  return g;
}

export function createWire(points, radius, mat, wireTag = null) {
  const tubularSegs = Math.max(24, points.length * 7);
  const radialSegs = 10;
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p[0], p[1], p[2])));
  const geom = new THREE.TubeGeometry(curve, tubularSegs, radius, radialSegs, false);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.castShadow = false;
  mesh.name = wireTag ? `wire_${wireTag}` : 'wire';
  mesh.userData.isWire = true;
  mesh.userData.wireTag = wireTag;
  mesh.userData.tubularSegs = tubularSegs;
  mesh.userData.radialSegs = radialSegs;
  mesh.userData.totalIndices = geom.index ? geom.index.count : geom.attributes.position.count;
  mesh.userData.curveEnd = points[points.length - 1];
  return mesh;
}

export function setWireProgress(mesh, t) {
  if (!mesh || !mesh.userData.isWire) return;
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= 0.001) {
    mesh.visible = false;
    mesh.geometry.setDrawRange(0, 0);
    return;
  }
  mesh.visible = true;
  const segsDone = Math.round(clamped * mesh.userData.tubularSegs);
  const idxCount = Math.min(mesh.userData.totalIndices, segsDone * mesh.userData.radialSegs * 6);
  mesh.geometry.setDrawRange(0, idxCount);
}
