// Modelo CAD 3D CON MEDIDAS EXACTAS DE DATASHEET Y AGUJEROS REALES IMPRIMIBLES (FDM): MicroFPV-78
// Medidas reales verificadas de componentes comerciales:
// - AIO F411 1S 5A ELRS (Happymodel X12 / BetaFPV F4 1S): 30.0 × 30.0 mm (taladros 25.5 × 25.5 mm, 4.5 g)
// - 4× Motores Brushless 0802 19000KV (EX0802): Ø10.5 × 14.9 mm, patrón 3× M1.4 en Ø6.60 mm (1.75 g c/u)
// - Cámara Caddx Ant Lite (14.0 × 14.0 mm, 1.7 g) + VTX Happymodel OVX300 (14.0 × 15.0 × 3.0 mm, 0.9 g)
// - Batería LiHV 1S 450 mAh Stick (BetaFPV/GNB): 61.0 × 15.5 × 6.7 mm (12.8 g)
// Agujeros reales cortados en la malla STL:
// - Postes FC huecos con agujero Ø3.20 mm para insertos M2 | Orejetas canopy Ø2.35 mm pasante M2
// - Plato motor 0802: 3× agujeros reales Ø1.70 mm en Ø6.60 mm + hueco eje/circlip Ø3.60 mm
// - Mejillas canopy: 2× agujeros reales Ø2.30 mm para tornillos laterales M2 de cámara
// - Cuna batería: 2× orejetas perforadas Ø2.35 mm + 2× agujeros Ø3.20 mm en la cruz central
import * as THREE from './three_slim.js';
import {
  extrudeFlat,
  roundedRectShape,
  circlePath,
  createPropellerGroup,
  createCameraOptics,
  createDetailedScrew,
  createWire
} from './geometry_common.js';

export const MICROFPV_MOTOR_COORD = 27.5;
const MX = MICROFPV_MOTOR_COORD;
const MZ = MICROFPV_MOTOR_COORD;
const MOTOR_POS = [
  { x: -MX, z:  MZ, cw: true,  front: true,  id: 'FL' },
  { x:  MX, z:  MZ, cw: false, front: true,  id: 'FR' },
  { x: -MX, z: -MZ, cw: false, front: false, id: 'RL' },
  { x:  MX, z: -MZ, cw: true,  front: false, id: 'RR' }
];

function makeHollowLug(w, l, h, holeR, holeOffsetX = 0, bevel = 0.10) {
  const s = roundedRectShape(w, l, Math.min(1.4, l * 0.35));
  s.holes.push(circlePath(holeOffsetX, 0, holeR));
  return extrudeFlat(s, h, bevel, 32);
}

export function buildMicroFPV75(mats) {
  const root = new THREE.Group();
  const partsMap = {};
  const propellers = [];
  const leds = [];
  const wireSets = { motorWires: [], batWires: [], extraWires: [] };
  const subParts = {};

  const registerPart = (id, group, printed, explodeDir, radial = false) => {
    group.userData.partId = id;
    group.userData.printed = printed;
    group.userData.basePos = group.position.clone();
    group.userData.explodeDir = new THREE.Vector3(...explodeDir);
    group.userData.radial = radial;
    group.traverse(c => {
      if (c.isMesh) {
        c.userData.partId = id;
        c.userData.printed = printed;
      }
    });
    partsMap[id] = group;
    root.add(group);
  };

  // =========================================================================
  // 1. PIEZA IMPRESA 3D: CHASIS WHOOP-78 ALIGERADO CON AGUJEROS REALES M1.4 / M2
  // =========================================================================
  const frameGroup = new THREE.Group();

  for (const m of MOTOR_POS) {
    // Ducto ultraligero 2 perímetros FDM (pared 0.95 mm, Ø43.0 mm interior -> 1.5 mm libres con hélice 40 mm!)
    const ductShape = new THREE.Shape();
    ductShape.absarc(0, 0, 22.45, 0, Math.PI * 2, false);
    ductShape.holes.push(circlePath(0, 0, 21.50));
    const duct = new THREE.Mesh(extrudeFlat(ductShape, 10.0, 0.08, 64), mats.printedPrimary);
    duct.name = 'whoopDuct';
    duct.position.set(m.x, 0, m.z);
    duct.castShadow = true;
    duct.receiveShadow = true;
    frameGroup.add(duct);

    // Plato motor 0802 con 3× AGUJEROS REALES Ø1.70 mm en círculo Ø6.60 mm + hueco central circlip Ø3.60 mm!
    const podShape = new THREE.Shape();
    podShape.absarc(0, 0, 5.4, 0, Math.PI * 2, false);
    podShape.holes.push(circlePath(0, 0, 1.80)); // Ø3.60 mm eje/circlip libre
    for (let k = 0; k < 3; k++) {
      const a = k * ((Math.PI * 2) / 3) + 0.5;
      // extrudeFlat rota -PI/2 en X (y_shape -> -z_world), así que y_shape = -sin(a)*3.3 -> z_world = +sin(a)*3.3!
      podShape.holes.push(circlePath(Math.cos(a) * 3.3, -Math.sin(a) * 3.3, 0.85)); // Ø1.70 mm paso M1.4!
    }
    const pod = new THREE.Mesh(extrudeFlat(podShape, 1.65, 0.05, 48), mats.printedPrimary);
    pod.name = 'motorPod';
    pod.position.set(m.x, 0, m.z);
    frameGroup.add(pod);

    const baseA = Math.atan2(-m.z, -m.x);
    for (let k = 0; k < 3; k++) {
      const a = baseA + k * ((Math.PI * 2) / 3);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(17.4, 1.50, 1.55), mats.printedPrimary);
      strut.name = 'spiderStrut';
      strut.position.set(m.x + Math.cos(a) * 13.5, 0.80, m.z + Math.sin(a) * 13.5);
      strut.rotation.y = -a;
      strut.castShadow = true;
      frameGroup.add(strut);
    }

    const diagA = Math.atan2(m.z, m.x);
    const diagRib = new THREE.Mesh(new THREE.BoxGeometry(15.6, 1.80, 2.20), mats.printedPrimary);
    diagRib.name = 'diagRootRib';
    diagRib.position.set(Math.cos(diagA) * 9.5, 0.92, Math.sin(diagA) * 9.5);
    diagRib.rotation.y = -diagA;
    diagRib.castShadow = true;
    frameGroup.add(diagRib);
  }

  for (const pos of [
    { x: 0, z: MZ, ry: 0 },
    { x: 0, z: -MZ, ry: 0 },
    { x: MX, z: 0, ry: Math.PI / 2 },
    { x: -MX, z: 0, ry: Math.PI / 2 }
  ]) {
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(11.6, 4.0, 1.9), mats.printedPrimary);
    bridge.name = 'ductBridge';
    bridge.position.set(pos.x, 2.0, pos.z);
    bridge.rotation.y = pos.ry;
    bridge.castShadow = true;
    frameGroup.add(bridge);
  }

  // Cruz central aligerada con 6× AGUJEROS REALES Ø3.20 mm pasantes (2× cuna en ±12.8 + 4× postes FC en ±18.0!)
  const cW = 2.10, cL = 27.6;
  const crossShape = new THREE.Shape();
  crossShape.moveTo(-cW, -cL);
  crossShape.lineTo( cW, -cL);
  crossShape.lineTo( cW, -cW);
  crossShape.lineTo( cL, -cW);
  crossShape.lineTo( cL,  cW);
  crossShape.lineTo( cW,  cW);
  crossShape.lineTo( cW,  cL);
  crossShape.lineTo(-cW,  cL);
  crossShape.lineTo(-cW,  cW);
  crossShape.lineTo(-cL,  cW);
  crossShape.lineTo(-cL, -cW);
  crossShape.lineTo(-cW, -cW);
  crossShape.closePath();
  // 2× Ø3.20 mm para insertos M2 de cuna en (±12.80, 0) -> +0.95 mm despejados de los postes FC en ±18.0!
  crossShape.holes.push(circlePath(-12.8, 0, 1.60));
  crossShape.holes.push(circlePath( 12.8, 0, 1.60));
  // 4× Ø3.20 mm pasantes alineados bajo los 4 postes FC (evita fondo ciego al fundir el inserto M2!)
  crossShape.holes.push(circlePath(0,  18.0, 1.60));
  crossShape.holes.push(circlePath(0, -18.0, 1.60));
  crossShape.holes.push(circlePath( 18.0, 0, 1.60));
  crossShape.holes.push(circlePath(-18.0, 0, 1.60));

  const centralCross = new THREE.Mesh(extrudeFlat(crossShape, 1.80, 0.08, 32), mats.printedPrimary);
  centralCross.name = 'centralCross';
  centralCross.castShadow = true;
  centralCross.receiveShadow = true;
  frameGroup.add(centralCross);

  // 2× Jefes circulares Ø5.5 mm + Insertos latón M2 en la cruz para la cuna (pared 1.15 mm alrededor del inserto!)
  const crossBossShape = new THREE.Shape();
  crossBossShape.absarc(0, 0, 2.75, 0, Math.PI * 2, false);
  crossBossShape.holes.push(circlePath(0, 0, 1.60));
  const crossBossGeom = extrudeFlat(crossBossShape, 1.80, 0.08, 28);

  for (const sx of [-1, 1]) {
    const cb = new THREE.Mesh(crossBossGeom, mats.printedPrimary);
    cb.name = 'crossM2Boss';
    cb.position.set(sx * 12.80, 0, 0);
    frameGroup.add(cb);

    const insC = new THREE.Shape();
    insC.absarc(0, 0, 1.58, 0, Math.PI * 2, false);
    insC.holes.push(circlePath(0, 0, 0.98));
    const im = new THREE.Mesh(extrudeFlat(insC, 1.80, 0, 24), mats.brassInsert);
    im.userData.noExport = true;
    im.position.set(sx * 12.80, 0, 0);
    frameGroup.add(im);
  }

  // 4× Postes HUECOS pasantes 25.5×25.5 mm desde y=0 hasta y=10.95 (Ø5.3 mm ext / Ø3.20 mm inserto M2!)
  const postCoords = [[0, 18.0], [0, -18.0], [18.0, 0], [-18.0, 0]];
  const postShape = new THREE.Shape();
  postShape.absarc(0, 0, 2.65, 0, Math.PI * 2, false);
  postShape.holes.push(circlePath(0, 0, 1.60)); // Ø3.20 mm pasante real para inserto latón M2×3×3.2 mm!
  const postGeom = extrudeFlat(postShape, 10.95, 0.06, 36);

  const brassPostShape = new THREE.Shape();
  brassPostShape.absarc(0, 0, 1.58, 0, Math.PI * 2, false);
  brassPostShape.holes.push(circlePath(0, 0, 0.98));
  const brassPostGeom = extrudeFlat(brassPostShape, 3.0, 0, 24);

  for (const [px, pz] of postCoords) {
    const post = new THREE.Mesh(postGeom, mats.printedPrimary);
    post.name = 'fcStandoff';
    post.position.set(px, 0.0, pz);
    post.castShadow = true;
    frameGroup.add(post);

    const insert = new THREE.Mesh(brassPostGeom, mats.brassInsert);
    insert.name = 'brassInsertM2';
    insert.userData.noExport = true;
    insert.position.set(px, 8.0, pz);
    frameGroup.add(insert);
  }

  // Clip trasero compacto para el conector BT2.0 (soldado al puente trasero en z = -27.5!)
  const btHolder = new THREE.Mesh(new THREE.BoxGeometry(8.2, 3.6, 4.2), mats.printedPrimary);
  btHolder.name = 'bt20Holder';
  btHolder.position.set(0, 0.2, -29.8);
  frameGroup.add(btHolder);

  registerPart('frame', frameGroup, true, [0, 0, 0]);

  // =========================================================================
  // 2. PIEZA IMPRESA 3D: CANOPY FPV 20° ALIGERADO (PARED 1.05 mm) + AGUJEROS M2 REALES
  // =========================================================================
  const canopyGroup = new THREE.Group();
  const CANOPY_PIVOT = [0, 21.6, 6.4];
  canopyGroup.position.set(...CANOPY_PIVOT);

  const canopyInner = new THREE.Group();
  canopyInner.position.set(-CANOPY_PIVOT[0], -CANOPY_PIVOT[1], -CANOPY_PIVOT[2]);
  canopyGroup.add(canopyInner);

  const domeShape = new THREE.Shape();
  domeShape.moveTo(-15.0, 13.6);
  domeShape.quadraticCurveTo(-14.4, 27.4, -3.5, 29.8);
  domeShape.quadraticCurveTo(4.8, 30.3, 9.6, 26.8);
  domeShape.lineTo(10.2, 25.7);
  domeShape.quadraticCurveTo(4.4, 29.0, -4.4, 28.6);
  domeShape.quadraticCurveTo(-13.2, 26.8, -13.9, 13.6);
  domeShape.closePath();

  const dGeom = new THREE.ExtrudeGeometry(domeShape, {
    depth: 18.0,
    bevelEnabled: true,
    bevelSize: 0.14,
    bevelThickness: 0.14,
    bevelSegments: 2,
    curveSegments: 32
  });
  dGeom.translate(0, 0, -9.0);
  dGeom.rotateY(-Math.PI / 2);
  const dome = new THREE.Mesh(dGeom, mats.tpuMat);
  dome.name = 'fpvDome';
  dome.castShadow = true;
  canopyInner.add(dome);

  // Mejillas laterales pared 1.05 mm con AGUJERO REAL PASANTE Ø2.30 mm para tornillos M2 de Caddx Ant Lite 14×14!
  for (const sx of [-1, 1]) {
    const cheekShape = new THREE.Shape();
    cheekShape.moveTo(-14.2, 13.6);
    cheekShape.lineTo(-13.6, 22.0);
    cheekShape.quadraticCurveTo(-5.5, 28.4, 8.6, 26.6);
    cheekShape.lineTo(10.6, 18.0);
    cheekShape.lineTo(8.4, 14.4);
    cheekShape.lineTo(2.4, 14.4);
    cheekShape.lineTo(0.4, 13.6);
    cheekShape.closePath();

    // Ventana de ventilación VTX ampliada
    const vent = new THREE.Path();
    vent.moveTo(-11.0, 16.0);
    vent.lineTo(-2.6, 16.0);
    vent.lineTo(-4.0, 23.8);
    vent.lineTo(-11.4, 22.8);
    vent.closePath();
    cheekShape.holes.push(vent);

    // AGUJERO REAL Ø2.30 mm (R = 1.15) en (z = 6.4, y = 21.6) para el tornillo M2 lateral de la cámara!
    cheekShape.holes.push(circlePath(6.4, 21.6, 1.15));

    const cGeom = new THREE.ExtrudeGeometry(cheekShape, {
      depth: 1.05,
      bevelEnabled: true,
      bevelSize: 0.06,
      bevelThickness: 0.06,
      bevelSegments: 1,
      curveSegments: 28
    });
    cGeom.rotateY(-Math.PI / 2);
    const cheek = new THREE.Mesh(cGeom, mats.tpuMat);
    cheek.name = 'canopyCheek';
    cheek.position.x = sx > 0 ? 9.10 : -8.05; // interior ±8.05 mm para cámara 14.0 mm (±7.0 -> +1.05 mm/lado!)
    cheek.castShadow = true;
    canopyInner.add(cheek);

    const camScrew = createDetailedScrew(mats, { headR: 1.45, headH: 0.9, shaftR: 0.92, shaftLen: 3.4, dir: -1 });
    camScrew.name = 'camPivotScrew';
    camScrew.rotation.z = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    camScrew.position.set(sx * 9.20, 21.6, 6.4);
    camScrew.traverse(c => { c.userData.noExport = true; });
    canopyInner.add(camScrew);
  }

  const shroudGroup = new THREE.Group();
  shroudGroup.position.set(0, 21.6, 6.4);
  shroudGroup.rotation.x = -0.35;

  const shShape = roundedRectShape(18.2, 15.0, 2.6);
  shShape.holes.push(circlePath(0, 0, 5.15));
  const shGeom = new THREE.ExtrudeGeometry(shShape, {
    depth: 1.8,
    bevelEnabled: true,
    bevelSize: 0.12,
    bevelThickness: 0.12,
    bevelSegments: 2,
    curveSegments: 40
  });
  shGeom.translate(0, 0, 4.35);
  const shMesh = new THREE.Mesh(shGeom, mats.printedAccent);
  shMesh.name = 'fpvShroud';
  shMesh.castShadow = true;
  shroudGroup.add(shMesh);
  canopyInner.add(shroudGroup);

  // 4× Orejetas HUECAS (Ø5.5 mm ext / AGUJERO PASANTE REAL Ø2.35 mm para tornillo M2×10 mm!)
  const earShape = new THREE.Shape();
  earShape.absarc(0, 0, 2.75, 0, Math.PI * 2, false);
  earShape.holes.push(circlePath(0, 0, 1.175)); // Ø2.35 mm paso libre M2!
  const earGeom = extrudeFlat(earShape, 1.35, 0.06, 32);

  for (const [px, pz] of postCoords) {
    const ear = new THREE.Mesh(earGeom, mats.tpuMat);
    ear.name = 'canopyEar';
    ear.position.set(px, 12.95, pz);
    canopyInner.add(ear);

    if (px !== 0) {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.25, 3.6), mats.tpuMat);
      tab.name = 'canopyTabSide';
      tab.position.set(Math.sign(px) * 12.2, 13.62, 0);
      canopyInner.add(tab);
    } else if (pz < 0) {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.15, 3.6), mats.tpuMat);
      tab.name = 'canopyTabRear';
      tab.position.set(0, 13.78, -14.8);
      canopyInner.add(tab);
    } else {
      for (const sx of [-1, 1]) {
        const legCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx * 1.4, 13.62, 16.0),
          new THREE.Vector3(sx * 6.0, 13.62, 14.8),
          new THREE.Vector3(sx * 8.55, 14.05, 8.6)
        ]);
        const leg = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 14, 0.78, 10, false), mats.tpuMat);
        leg.name = 'canopyTabFront';
        canopyInner.add(leg);
      }
    }
  }

  const canopyScrewsSub = new THREE.Group();
  canopyScrewsSub.name = 'canopyScrewsSub';
  canopyInner.add(canopyScrewsSub);
  subParts.canopyScrews = canopyScrewsSub;

  for (const [px, pz] of postCoords) {
    const s = createDetailedScrew(mats, { headR: 1.70, headH: 1.25, shaftR: 0.95, shaftLen: 5.8, dir: -1 });
    s.name = 'm2BoltCanopy';
    s.position.set(px, 14.40, pz);
    s.traverse(c => { c.userData.noExport = true; });
    canopyScrewsSub.add(s);
  }

  const clipShape = new THREE.Shape();
  clipShape.absarc(0, 0, 1.85, -Math.PI * 0.22, Math.PI * 1.22, false);
  clipShape.absarc(0, 0, 0.95, Math.PI * 1.22, -Math.PI * 0.22, true);
  clipShape.closePath();
  const antClip = new THREE.Mesh(extrudeFlat(clipShape, 5.4, 0.08, 32), mats.printedAccent);
  antClip.name = 'antennaCClip';
  antClip.position.set(-4.8, 25.8, -12.6);
  antClip.rotation.x = -0.32;
  canopyInner.add(antClip);

  canopyGroup.userData.coaxialAxis = [0, Math.sin(0.35), Math.cos(0.35)];
  canopyGroup.userData.pivotLiftAngle = 0.24;
  registerPart('canopy', canopyGroup, true, [0, 40, 4]);

  // =========================================================================
  // 3. PIEZA IMPRESA 3D: CUNA ALIGERADA BATERÍA REAL (61×15.5×6.7 mm) + 2× M2 REALES
  // =========================================================================
  const cradleGroup = new THREE.Group();

  // Canal U pared fina 1.15 mm para stick 15.5×6.7 mm -> interior 16.4×7.8 mm (paredes ±8.2..±9.35)
  const uShape = new THREE.Shape();
  uShape.moveTo(-9.35, -0.08);
  uShape.lineTo(-9.35, -9.60);
  uShape.quadraticCurveTo(-9.35, -10.80, -8.15, -10.80);
  uShape.lineTo( 8.15, -10.80);
  uShape.quadraticCurveTo( 9.35, -10.80,  9.35, -9.60);
  uShape.lineTo( 9.35, -0.08);
  uShape.lineTo( 8.20, -0.08);
  uShape.lineTo( 8.20, -9.65);
  uShape.lineTo(-8.20, -9.65);
  uShape.lineTo(-8.20, -0.08);
  uShape.closePath();

  const uGeom = new THREE.ExtrudeGeometry(uShape, {
    depth: 16.4,
    bevelEnabled: true,
    bevelSize: 0.08,
    bevelThickness: 0.08,
    bevelSegments: 2
  });
  uGeom.translate(0, 0, -8.2);
  const uMesh = new THREE.Mesh(uGeom, mats.printedAccent);
  uMesh.name = 'whoopCradle';
  uMesh.castShadow = true;
  cradleGroup.add(uMesh);

  // 2× Orejetas CON AGUJERO PASANTE REAL Ø2.35 mm en (±12.80, 0) + 2× tornillos M2!
  const cradleScrewsSub = new THREE.Group();
  cradleGroup.add(cradleScrewsSub);
  subParts.cradleScrews = cradleScrewsSub;

  for (const sx of [-1, 1]) {
    const flange = new THREE.Mesh(makeHollowLug(6.2, 5.0, 1.70, 1.175, sx * 0.70, 0.08), mats.printedAccent);
    flange.name = 'cradleFlange';
    flange.position.set(sx * 12.10, -1.86, 0); // suelda en 9.0, exterior 15.2, agujero exacto en sx * 12.80!
    cradleGroup.add(flange);

    const screw = createDetailedScrew(mats, { headR: 1.50, headH: 1.0, shaftR: 0.90, shaftLen: 3.8, dir: 1 });
    screw.name = 'm2BoltCradle';
    screw.position.set(sx * 12.80, -1.96, 0);
    screw.traverse(c => { c.userData.noExport = true; });
    cradleScrewsSub.add(screw);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 16.4), mats.printedAccent);
    foot.name = 'whoopFoot';
    foot.position.set(sx * 9.2, -10.95, 0);
    cradleGroup.add(foot);
  }

  registerPart('cradle', cradleGroup, true, [0, -28, 0]);

  // =========================================================================
  // 4. ELECTRÓNICA REAL: AIO F411 1S 5A ELRS (30.0 × 30.0 mm, taladros 25.5×25.5 mm)
  // =========================================================================
  const aioGroup = new THREE.Group();

  const aioBoardSub = new THREE.Group();
  aioGroup.add(aioBoardSub);
  subParts.powerBoard = aioBoardSub;

  const aioBoard = new THREE.Mesh(new THREE.BoxGeometry(27.0, 1.3, 27.0), mats.pcbAio);
  aioBoard.name = 'aioPcb';
  aioBoard.position.y = 11.80;
  aioBoard.rotation.y = Math.PI / 4;
  aioBoard.castShadow = true;
  aioBoardSub.add(aioBoard);

  for (const [px, pz] of postCoords) {
    const grommet = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.92, 14, 28), mats.wireBlue);
    grommet.name = 'rubberGrommet';
    grommet.rotation.x = Math.PI / 2;
    grommet.position.set(px, 11.85, pz);
    aioBoardSub.add(grommet);
  }

  const usbc = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.3, 5.2), mats.stainless);
  usbc.name = 'usbcPort';
  usbc.position.set(-11.4, 13.72, 0);
  aioBoardSub.add(usbc);

  const elrsAnt = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.6, 2.0), mats.wireRed);
  elrsAnt.name = 'elrsAntenna';
  elrsAnt.position.set(10.6, 14.87, -1.8);
  aioBoardSub.add(elrsAnt);

  const fcLed = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 1.0), mats.ledCyan);
  fcLed.name = 'fcLed';
  fcLed.position.set(4.5, 12.85, 8.8);
  aioBoardSub.add(fcLed);
  leds.push(fcLed);

  const pwrLed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 1.0), mats.ledGreen);
  pwrLed.name = 'pwrLed';
  pwrLed.position.set(-4.5, 12.85, 8.8);
  aioBoardSub.add(pwrLed);

  const motorWiresSub = new THREE.Group();
  aioGroup.add(motorWiresSub);

  for (const m of MOTOR_POS) {
    const sx = Math.sign(m.x);
    const sz = Math.sign(m.z);
    for (const [k, wMat] of [[0, mats.wireBlack], [1, mats.wireBlue], [2, mats.wireYellow]]) {
      const off = (k - 1) * 0.68;
      const w = createWire([
        [sx * (9.4 + off), 11.1, sz * (9.4 - off)],
        [sx * (11.6 + off), 4.8, sz * (11.6 - off)],
        [sx * (12.2 + off), -0.45, sz * (12.2 - off)],
        [sx * (14.6 + off), -0.45, sz * (14.6 - off)],
        [sx * (17.2 + off), 1.9, sz * (17.2 - off)],
        [m.x - sx * 5.1, 2.2, m.z - sz * 5.1]
      ], 0.27, wMat, 'motor');
      motorWiresSub.add(w);
      wireSets.motorWires.push(w);
    }
  }

  registerPart('aio_fc', aioGroup, false, [0, 16, 0]);

  // =========================================================================
  // 5. VÍDEO REAL: CADDX ANT LITE (14.0×14.0 mm) + VTX OVX300 (14.0×15.0 mm)
  // =========================================================================
  const camGroup = new THREE.Group();

  const camCoreSub = new THREE.Group();
  camGroup.add(camCoreSub);
  subParts.camCore = camCoreSub;

  // Caddx Ant Lite real: 14.0 × 14.0 mm con barril compacto 4.6 mm!
  const fpvCam = createCameraOptics(13.8, 4.3, 4.6, mats);
  fpvCam.name = 'microFpvCam';
  fpvCam.position.set(0, 21.6, 6.4);
  fpvCam.rotation.x = -0.35;
  camCoreSub.add(fpvCam);

  // 2× Soportes de goma + 2× tornillos M1.6 fijando el VTX OVX300 (14.0 × 15.0 mm real)
  for (const sx of [-1, 1]) {
    const vGrom = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.72, 14), mats.wireBlue);
    vGrom.name = 'vtxRubberMount';
    vGrom.position.set(sx * 5.2, 12.86, -4.8);
    camCoreSub.add(vGrom);

    const vScrew = createDetailedScrew(mats, { headR: 1.0, headH: 0.65, shaftR: 0.55, shaftLen: 2.2, dir: -1 });
    vScrew.name = 'm16BoltVtx';
    vScrew.position.set(sx * 5.2, 14.12, -4.8);
    camCoreSub.add(vScrew);
  }

  // OVX300 Nano VTX real (14.0 × 13.0 × 2.8 mm con escudo)
  const vtxPcb = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.90, 12.2), mats.pcbPower);
  vtxPcb.name = 'vtxPcb';
  vtxPcb.position.set(0, 13.66, -4.8);
  camCoreSub.add(vtxPcb);

  const vtxShield = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.85, 7.2), mats.stainless);
  vtxShield.name = 'vtxShield';
  vtxShield.position.set(0, 14.64, -4.8);
  camCoreSub.add(vtxShield);

  const ufl = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.80, 14), mats.goldPad);
  ufl.position.set(-4.2, 14.50, -9.2);
  camCoreSub.add(ufl);

  const vidW1 = createWire([[2.0, 19.6, 2.2], [2.2, 16.8, 1.6], [2.1, 14.18, 0.8]], 0.34, mats.wireYellow, 'extra');
  const vidW2 = createWire([[0.0, 19.6, 2.2], [0.0, 16.8, 1.6], [0.0, 14.18, 0.8]], 0.34, mats.wireBlack, 'extra');
  const vidW3 = createWire([[-2.0, 19.6, 2.2], [-2.2, 16.8, 1.6], [-2.1, 14.18, 0.8]], 0.34, mats.wireRed, 'extra');

  const antW = createWire([
    [-4.2, 14.9, -9.2],
    [-4.8, 22.8, -11.8],
    [-4.8, 32.0, -14.8],
    [-4.8, 41.5, -17.6]
  ], 0.46, mats.wireBlack, 'extra');
  const tipW = createWire([
    [-4.8, 41.5, -17.6],
    [-4.8, 50.5, -20.2]
  ], 0.36, mats.goldPad, 'extra');

  camGroup.add(antW, tipW, vidW1, vidW2, vidW3);
  wireSets.extraWires.push(vidW1, vidW2, vidW3, antW, tipW);

  registerPart('fpv_cam', camGroup, false, [0, 26, 12]);

  // =========================================================================
  // 6. PROPULSIÓN REAL: 4× EX0802 19000KV (Ø10.5 mm, 12× M1.4 en Ø6.60 mm)
  // =========================================================================
  const motorsGroup = new THREE.Group();
  const motorScrewsSub = new THREE.Group();
  motorsGroup.add(motorScrewsSub);
  subParts.motorScrews = motorScrewsSub;

  for (const m of MOTOR_POS) {
    const mg = new THREE.Group();
    mg.position.set(m.x, 4.85, m.z);
    mg.userData.motorSign = [Math.sign(m.x), Math.sign(m.z)];

    const base = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.2, 1.1, 32), mats.darkMetal);
    base.name = 'statorBase';
    base.position.y = -2.40;
    mg.add(base);

    const coils = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.0, 3.0, 28), mats.copperCoil);
    coils.name = 'statorCoils';
    coils.position.y = -0.25;
    mg.add(coils);

    const bell = new THREE.Mesh(new THREE.CylinderGeometry(5.25, 5.25, 3.9, 40, 1, true), mats.anodizedBlue);
    bell.name = 'rotorBell';
    bell.position.y = 0.25;
    bell.material.side = THREE.DoubleSide;
    bell.castShadow = true;
    mg.add(bell);

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(4.75, 5.25, 0.95, 40), mats.anodizedBlue);
    crown.name = 'rotorCrown';
    crown.position.y = 2.68;
    mg.add(crown);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 3.7, 16), mats.stainless);
    shaft.name = 'motorShaft';
    shaft.position.y = 5.05;
    mg.add(shaft);

    motorsGroup.add(mg);

    // 3× Tornillos M1.4 alineados EXACTAMENTE en el patrón Ø6.60 mm (R = 3.30 mm) de los agujeros del motorPod!
    for (let k = 0; k < 3; k++) {
      const a = k * ((Math.PI * 2) / 3) + 0.5;
      const ms = createDetailedScrew(mats, { headR: 1.05, headH: 0.75, shaftR: 0.68, shaftLen: 2.4, dir: 1 });
      ms.name = 'm14MotorScrew';
      ms.position.set(m.x + Math.cos(a) * 3.3, -0.05, m.z + Math.sin(a) * 3.3);
      motorScrewsSub.add(ms);
    }
  }

  registerPart('motors', motorsGroup, false, [0, -8, 0], true);

  // =========================================================================
  // 7. PROPULSIÓN REAL: 4× GEMFAN 40 mm 1635 TRIPALA (0.52 g c/u = 2.1 g)
  // =========================================================================
  const propsGroup = new THREE.Group();

  for (const m of MOTOR_POS) {
    const p = createPropellerGroup({
      radius: 20.0,
      blades: 3,
      cw: m.cw,
      hubR: 2.2,
      hubH: 2.8,
      mat: mats.propCyan,
      blurMat: mats.propBlur
    });
    p.position.set(m.x, 9.0, m.z);
    propsGroup.add(p);
    propellers.push(p);
  }

  registerPart('props', propsGroup, false, [0, 30, 0]);

  // =========================================================================
  // 8. ENERGÍA REAL: BATERÍA LiHV 1S 450 mAh STICK (61.0 × 15.5 × 6.7 mm, 12.8 g)
  // =========================================================================
  const batGroup = new THREE.Group();

  const batCellSub = new THREE.Group();
  batGroup.add(batCellSub);
  subParts.batCell = batCellSub;

  const stick = new THREE.Mesh(new THREE.BoxGeometry(15.5, 6.7, 61.0), mats.lipoHVBoxMats);
  stick.name = 'lipoStick';
  stick.position.set(0, -5.85, 0);
  stick.castShadow = true;
  batCellSub.add(stick);

  const batPlugSub = new THREE.Group();
  batGroup.add(batPlugSub);
  subParts.batPlug = batPlugSub;

  const bt2 = new THREE.Mesh(new THREE.BoxGeometry(7.0, 3.8, 6.8), mats.wireBlue);
  bt2.name = 'bt20Plug';
  bt2.position.set(0, -1.8, -33.2);
  batPlugSub.add(bt2);

  const bw1 = createWire([[1.8, -5.6, -30.5], [2.0, -4.0, -32.4], [1.8, -2.4, -33.2]], 0.60, mats.wireRed, 'bat');
  const bw2 = createWire([[-1.8, -5.6, -30.5], [-2.0, -4.0, -32.4], [-1.8, -2.4, -33.2]], 0.60, mats.wireBlack, 'bat');
  const bw3 = createWire([[1.8,  0.1, -33.2], [3.2, 9.0, -32.0], [2.4, 11.4, -15.5]], 0.56, mats.wireRed, 'bat');
  const bw4 = createWire([[-1.8,  0.1, -33.2], [-3.2, 9.0, -32.0], [-2.4, 11.4, -15.5]], 0.56, mats.wireBlack, 'bat');
  batGroup.add(bw1, bw2, bw3, bw4);
  wireSets.batWires.push(bw1, bw2, bw3, bw4);

  registerPart('battery', batGroup, false, [0, -18, 0]);

  return { root, partsMap, propellers, leds, wireSets, subParts, floorOffset: 11.60 };
}
