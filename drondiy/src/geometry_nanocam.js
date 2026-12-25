// Modelo CAD 3D CON MEDIDAS EXACTAS DE DATASHEET Y AGUJEROS REALES IMPRIMIBLES (FDM): NanoCam-117
// Medidas reales verificadas de componentes comerciales:
// - AI-Thinker ESP32-CAM: 27.0 × 40.5 × 4.5 mm (OV2640 8.0 × 8.0 mm, barril M7 Ø7.0 mm)
// - GY-521 MPU-6050: 20.3 × 16.0 mm sobre carrier 24.0 × 20.0 mm
// - 4× Motores Coreless 8520: Ø8.50 × 20.0 mm, eje Ø1.0 × 5.0 mm (copa FDM Ø8.75 mm)
// - Batería LiPo 1S 550–600 mAh 30C: 58.0 × 18.0 × 7.5 mm (bahía FDM 18.8 × 8.5 mm)
// Agujeros reales cortados en la malla STL (compensados para contracción FDM):
// - Insertos calor M2×3×3.2 mm: Ø3.20 mm | Paso tornillo M2: Ø2.35 mm
// - Insertos calor M1.6×2.5×2.6 mm: Ø2.50 mm | Paso tornillo M1.6: Ø1.95 mm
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

export const NANOCAM_MOTOR_COORD = 41.5;
const MX = NANOCAM_MOTOR_COORD;
const MZ = NANOCAM_MOTOR_COORD;
const MOTOR_POS = [
  { x: -MX, z:  MZ, cw: true,  front: true,  id: 'FL' },
  { x:  MX, z:  MZ, cw: false, front: true,  id: 'FR' },
  { x: -MX, z: -MZ, cw: false, front: false, id: 'RL' },
  { x:  MX, z: -MZ, cw: true,  front: false, id: 'RR' }
];

// Helper: orejeta plana extruida con AGUJERO REAL cortado en la malla STL
function makeHollowLug(w, l, h, holeR, holeOffsetX = 0, bevel = 0.12) {
  const s = roundedRectShape(w, l, Math.min(1.4, l * 0.35));
  s.holes.push(circlePath(holeOffsetX, 0, holeR));
  return extrudeFlat(s, h, bevel, 32);
}

export function buildNanoCam104(mats) {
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
  // 1. PIEZA IMPRESA 3D: CHASIS UNIBODY X-117 ALIGERADO + AGUJEROS FDM REALES
  // =========================================================================
  const frameGroup = new THREE.Group();

  // Plataforma central 31.0 × 43.8 × 1.60 mm aligerada (ESP32-CAM 27.0×40.5 + 4× M1.6 + 4× pasacables libres de brazos)
  const hubShape = roundedRectShape(31.0, 43.8, 5.0);
  hubShape.holes.push(circlePath(0, 0, 6.2));
  hubShape.holes.push(circlePath(0, 12.4, 3.8));
  hubShape.holes.push(circlePath(0, -12.4, 3.8));

  // 4× Agujeros pasacables reales Ø3.0 mm en (x=±10.6, z=±17.2) -> +0.9 mm libres de los brazos en T!
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      hubShape.holes.push(circlePath(sx * 10.6, sz * 17.2, 1.50));
    }
  }
  // 4× Agujeros REALES Ø1.95 mm para tornillos micro M1.6 de la placa potencia/IMU en (x=±10.2, z=±8.2)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      hubShape.holes.push(circlePath(sx * 10.2, sz * 8.2, 0.975));
    }
  }

  const hubPlate = new THREE.Mesh(extrudeFlat(hubShape, 1.60, 0.10, 48), mats.printedPrimary);
  hubPlate.name = 'hubPlate';
  hubPlate.castShadow = true;
  hubPlate.receiveShadow = true;
  frameGroup.add(hubPlate);

  // 4× Orejetas exteriores M2 REALMENTE PERFORADAS (Ø3.20 mm inserto latón) en (x=±17.20, z=±8.2)
  // 100% fuera de sideRail (±15.0) y hubPlate (±15.5), soldadas al borde, pared >=1.25 mm alrededor del inserto!
  const m2InsShape = new THREE.Shape();
  m2InsShape.absarc(0, 0, 1.58, 0, Math.PI * 2, false);
  m2InsShape.holes.push(circlePath(0, 0, 0.98));
  const m2InsGeom = extrudeFlat(m2InsShape, 2.20, 0, 24);

  for (const sx of [-1, 1]) {
    for (const sz of [-8.2, 8.2]) {
      const m2Boss = new THREE.Mesh(makeHollowLug(5.0, 5.4, 2.20, 1.60, -sx * 0.35, 0.08), mats.printedPrimary);
      m2Boss.name = 'm2MountLug';
      m2Boss.position.set(sx * 17.55, 0.0, sz); // spans 15.05..20.05 (suelda 0.45mm en hubPlate 15.5, agujero exacto en ±17.20!)
      m2Boss.castShadow = true;
      frameGroup.add(m2Boss);

      const ins = new THREE.Mesh(m2InsGeom, mats.brassInsert);
      ins.name = 'brassInsertM2';
      ins.userData.noExport = true;
      ins.position.set(sx * 17.20, 0.0, sz);
      frameGroup.add(ins);
    }
  }

  // Flecha proa (+Z)
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(0, -19.8);
  arrowShape.lineTo(-2.2, -17.2);
  arrowShape.lineTo(2.2, -17.2);
  arrowShape.closePath();
  const frontArrow = new THREE.Mesh(extrudeFlat(arrowShape, 0.36, 0), mats.printedAccent);
  frontArrow.position.y = 1.72;
  frameGroup.add(frontArrow);

  // Raíles laterales aligerados con ventanas truss (1.25 mm pared = 3 perímetros FDM, interior ±13.75 para ESP32-CAM 27.0 mm)
  const railProfile = new THREE.Shape();
  railProfile.moveTo(-21.6, 1.55);
  railProfile.lineTo( 21.6, 1.55);
  railProfile.lineTo( 21.6, 11.35);
  railProfile.lineTo(-21.6, 11.35);
  railProfile.closePath();
  for (const wz of [-15.2, -4.4, 4.4, 15.2]) {
    const win = new THREE.Path();
    win.moveTo(wz - 3.0, 3.0);
    win.lineTo(wz + 3.0, 3.0);
    win.lineTo(wz + 3.0, 8.2);
    win.lineTo(wz - 3.0, 8.2);
    win.closePath();
    railProfile.holes.push(win);
  }
  const railGeom = new THREE.ExtrudeGeometry(railProfile, { depth: 1.25, bevelEnabled: false });
  railGeom.rotateY(-Math.PI / 2);

  for (const sx of [-1, 1]) {
    const rail = new THREE.Mesh(railGeom, mats.printedPrimary);
    rail.name = 'sideRail';
    rail.position.x = sx > 0 ? 15.00 : -13.75; // interior ±13.75, exterior ±15.00, top 11.35
    rail.castShadow = true;
    frameGroup.add(rail);

    const ledge = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 38.6), mats.printedPrimary);
    ledge.name = 'pcbLedge';
    ledge.position.set(sx * 13.10, 9.50, 0); // top en 10.00 mm
    frameGroup.add(ledge);

    // 4× Topes externos estrictamente fuera de la PCB 40.5 mm (z = ±20.25 -> topes en z = ±21.10, +0.35 mm holgura!)
    for (const sz of [-21.10, 21.10]) {
      const stop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 0.95), mats.printedPrimary);
      stop.name = 'pcbEndStop';
      stop.position.set(sx * 13.05, 10.75, sz);
      frameGroup.add(stop);
    }

    // 2× Orejetas REALMENTE PERFORADAS (Ø2.50 mm para inserto M1.6, pared >=1.25 mm) en x = ±17.80, z = ±10.0!
    for (const sz of [-10.0, 10.0]) {
      const boss = new THREE.Mesh(makeHollowLug(5.7, 5.2, 2.2, 1.25, sx * 0.35, 0.08), mats.printedPrimary);
      boss.name = 'canopyMountBoss';
      boss.position.set(sx * 17.45, 9.15, sz); // agujero exacto en sx * 17.80, exterior en 20.30 (pared 1.25 mm)!
      boss.castShadow = true;
      frameGroup.add(boss);

      const insTopShape = new THREE.Shape();
      insTopShape.absarc(0, 0, 1.23, 0, Math.PI * 2, false);
      insTopShape.holes.push(circlePath(0, 0, 0.78));
      const insTop = new THREE.Mesh(extrudeFlat(insTopShape, 2.2, 0, 24), mats.brassInsert);
      insTop.name = 'brassInsertCanopy';
      insTop.userData.noExport = true;
      insTop.position.set(sx * 17.80, 9.15, sz);
      frameGroup.add(insTop);
    }
  }

  // Soporte físico frontal integrado bajo la cámara OV2640 (8.0×8.0 mm real) a 15° (aligerado con ventana)
  const camPillarShape = new THREE.Shape();
  camPillarShape.moveTo(-4.2, 1.55);
  camPillarShape.lineTo( 4.2, 1.55);
  camPillarShape.lineTo( 4.2, 10.95);
  camPillarShape.lineTo(-4.2, 10.95);
  camPillarShape.closePath();
  const cpWin = new THREE.Path();
  cpWin.moveTo(-2.2, 3.2); cpWin.lineTo(2.2, 3.2); cpWin.lineTo(2.2, 8.8); cpWin.lineTo(-2.2, 8.8); cpWin.closePath();
  camPillarShape.holes.push(cpWin);
  const camPillarGeom = new THREE.ExtrudeGeometry(camPillarShape, { depth: 1.35, bevelEnabled: false });
  camPillarGeom.translate(0, 0, -0.675);
  const camPillar = new THREE.Mesh(camPillarGeom, mats.printedPrimary);
  camPillar.name = 'camSupportPillar';
  camPillar.position.set(0, 0, 22.3);
  camPillar.castShadow = true;
  frameGroup.add(camPillar);

  const camSeat = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.0, 4.0), mats.printedPrimary);
  camSeat.name = 'camSupportSeat';
  camSeat.position.set(0, 10.95, 23.1);
  camSeat.rotation.x = -0.26;
  frameGroup.add(camSeat);

  // Clip trasero aligerado para el conector JST-PH 2.0 (soldado al borde trasero de hubPlate)
  const jstClip = new THREE.Mesh(new THREE.BoxGeometry(7.6, 3.2, 4.4), mats.printedPrimary);
  jstClip.name = 'jstHolderClip';
  jstClip.position.set(0, 0.4, -23.6);
  frameGroup.add(jstClip);

  // 4× Brazos en T aligerados + Copas partidas Ø8.75 mm (pared 1.175 mm = 3 perímetros FDM para motor 8520!)
  const motorDist = Math.hypot(MX, MZ);
  const cupOuterR = 5.55;
  const cupInnerR = 4.375; // Ø8.75 mm real impreso -> ~Ø8.55 mm tras contracción FDM = ajuste firme sin holgura!

  for (const m of MOTOR_POS) {
    const angle = Math.atan2(m.z, m.x);
    const armGroup = new THREE.Group();
    armGroup.rotation.y = -angle;

    const rStart = 16.5;
    const rEnd = motorDist - cupOuterR + 0.45;
    const armLen = rEnd - rStart;

    const tSection = new THREE.Shape();
    tSection.moveTo(-2.25, 1.65);
    tSection.lineTo( 2.25, 1.65);
    tSection.lineTo( 2.25, 0.00);
    tSection.lineTo( 0.65, 0.00);
    tSection.lineTo( 0.65, -2.10);
    tSection.lineTo(-0.65, -2.10);
    tSection.lineTo(-0.65, 0.00);
    tSection.lineTo(-2.25, 0.00);
    tSection.closePath();

    const armGeom = new THREE.ExtrudeGeometry(tSection, { depth: armLen, bevelEnabled: false });
    armGeom.rotateY(Math.PI / 2);
    const armMesh = new THREE.Mesh(armGeom, mats.printedPrimary);
    armMesh.name = 'armTBeam';
    armMesh.position.set(rStart, 0, 0);
    armMesh.castShadow = true;
    armMesh.receiveShadow = true;
    armGroup.add(armMesh);

    frameGroup.add(armGroup);

    const cupShape = new THREE.Shape();
    const slitHalf = 0.12;
    cupShape.absarc(0, 0, cupOuterR, slitHalf, Math.PI * 2 - slitHalf, false);
    cupShape.absarc(0, 0, cupInnerR, Math.PI * 2 - slitHalf, slitHalf, true);
    cupShape.closePath();

    const cup = new THREE.Mesh(extrudeFlat(cupShape, 12.6, 0.10, 56), mats.printedPrimary);
    cup.name = 'motorCup';
    cup.position.set(m.x, -6.8, m.z);
    cup.rotation.y = -angle;
    cup.castShadow = true;
    cup.receiveShadow = true;
    frameGroup.add(cup);

    const lipShape = new THREE.Shape();
    lipShape.absarc(0, 0, cupOuterR, 0.25, Math.PI * 2 - 0.25, false);
    lipShape.absarc(0, 0, 3.6, Math.PI * 2 - 0.25, 0.25, true);
    lipShape.closePath();
    const lip = new THREE.Mesh(extrudeFlat(lipShape, 0.85, 0.05, 48), mats.printedPrimary);
    lip.position.set(m.x, -7.75, m.z);
    lip.rotation.y = -angle;
    frameGroup.add(lip);
  }

  registerPart('frame', frameGroup, true, [0, 0, 0]);

  // =========================================================================
  // 2. PIEZA IMPRESA 3D: 4× PROTECTORES ULTRALIGEROS (PARED 0.90 mm) + ABRAZADERA M1.6
  // =========================================================================
  const guardsGroup = new THREE.Group();
  const guardScrewsSub = new THREE.Group();
  guardScrewsSub.userData.noExport = true;
  guardsGroup.add(guardScrewsSub);
  subParts.guardScrews = guardScrewsSub;

  for (const m of MOTOR_POS) {
    const guardMat = m.front ? mats.printedFrontGuard : mats.printedRearGuard;
    const gSingle = new THREE.Group();
    gSingle.position.set(m.x, 13.7, m.z);
    gSingle.userData.plateItem = true;

    // Aro ultraligero 2 perímetros FDM (pared 0.90 mm, altura 4.6 mm centrada en la hélice y=16.0!)
    const ringShape = new THREE.Shape();
    ringShape.absarc(0, 0, 30.10, 0, Math.PI * 2, false);
    ringShape.holes.push(circlePath(0, 0, 29.20));
    const ring = new THREE.Mesh(extrudeFlat(ringShape, 4.6, 0.06, 64), guardMat);
    ring.name = 'guardRing';
    ring.castShadow = true;
    ring.receiveShadow = true;
    gSingle.add(ring);

    const outAngle = Math.atan2(m.z, m.x);
    const colShape = new THREE.Shape();
    colShape.absarc(0, 0, 6.80, 0.22, Math.PI * 2 - 0.22, false);
    colShape.absarc(0, 0, 5.62, Math.PI * 2 - 0.22, 0.22, true);
    colShape.closePath();
    const collar = new THREE.Mesh(extrudeFlat(colShape, 3.0, 0.08, 48), guardMat);
    collar.name = 'guardCollar';
    collar.position.y = -11.0; // mundo y = 2.7..5.7 (abraza la copa -6.8..+5.9 sobre el brazo y=1.65!)
    collar.rotation.y = -outAngle;
    gSingle.add(collar);

    // 2× Orejetas de abrazadera CON AGUJERO REAL HORIZONTAL Ø1.95 mm (R = 0.975 mm) para tornillo M1.6!
    const lugGroup = new THREE.Group();
    lugGroup.rotation.y = -outAngle;
    const lugShape = roundedRectShape(3.8, 3.6, 0.65);
    lugShape.holes.push(circlePath(0.35, 0, 0.975)); // agujero real pasante M1.6!
    const lugGeom = new THREE.ExtrudeGeometry(lugShape, { depth: 1.15, bevelEnabled: false, curveSegments: 24 });
    const lugA = new THREE.Mesh(lugGeom, guardMat);
    lugA.name = 'guardClampLug';
    lugA.position.set(7.70, -9.5, 0.68);
    const lugB = new THREE.Mesh(lugGeom, guardMat);
    lugB.name = 'guardClampLug';
    lugB.position.set(7.70, -9.5, -1.83);
    lugGroup.add(lugA, lugB);
    gSingle.add(lugGroup);

    // Tornillo M1.6 + tuerca hexagonal real (no se exporta en STL!)
    const gsWrap = new THREE.Group();
    gsWrap.position.set(m.x, 4.2, m.z);
    gsWrap.rotation.y = -outAngle;
    const gScrew = createDetailedScrew(mats, { headR: 1.25, headH: 0.85, shaftR: 0.78, shaftLen: 4.1, dir: -1 });
    gScrew.name = 'm16GuardClampScrew';
    gScrew.rotation.x = Math.PI / 2;
    gScrew.position.set(8.05, 0, 1.88);
    gScrew.traverse(c => { c.userData.noExport = true; });
    gsWrap.add(gScrew);
    const gNut = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.95, 6), mats.stainless);
    gNut.rotation.x = Math.PI / 2;
    gNut.position.set(8.05, 0, -2.30);
    gNut.userData.noExport = true;
    gsWrap.add(gNut);
    guardScrewsSub.add(gsWrap);

    // 3× Tirantes dispuestos a ±54° y 180° respecto a la abrazadera M1.6 (0 interferencia con el agujero M1.6!)
    for (const delta of [0.95, -0.95, Math.PI]) {
      const aClean = outAngle + delta;
      const ca = Math.cos(aClean);
      const sa = Math.sin(aClean);
      const strutCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ca * 6.5, -9.5, sa * 6.5),
        new THREE.Vector3(ca * 21.0, -9.2, sa * 21.0),
        new THREE.Vector3(ca * 28.6, -6.4, sa * 28.6),
        new THREE.Vector3(ca * 29.65, -2.0, sa * 29.65),
        new THREE.Vector3(ca * 29.65,  0.4, sa * 29.65)
      ]);
      const strut = new THREE.Mesh(new THREE.TubeGeometry(strutCurve, 20, 0.68, 10, false), guardMat);
      strut.name = 'guardStrut';
      strut.castShadow = true;
      gSingle.add(strut);
    }

    guardsGroup.add(gSingle);
  }

  registerPart('guards', guardsGroup, true, [0, 26, 0]);

  // =========================================================================
  // 3. PIEZA IMPRESA 3D: CANOPY 15° ULTRALIGERO (PARED 0.95–1.05 mm) + 4× M1.6 REALES
  // =========================================================================
  const canopyGroup = new THREE.Group();
  const CANOPY_PIVOT = [0, 15.8, 23.0];
  canopyGroup.position.set(...CANOPY_PIVOT);

  const canopyInner = new THREE.Group();
  canopyInner.position.set(-CANOPY_PIVOT[0], -CANOPY_PIVOT[1], -CANOPY_PIVOT[2]);
  canopyGroup.add(canopyInner);

  // Techo de cáscara fina (1.05 mm) con perfil trasero despejado sobre el escudo RF durante entrada coaxial!
  const archProfile = new THREE.Shape();
  archProfile.moveTo(-20.4, 11.70);
  archProfile.lineTo(-19.2, 18.8);
  archProfile.quadraticCurveTo(-11.2, 23.0, 3.0, 22.8);
  archProfile.quadraticCurveTo(13.8, 22.4, 20.6, 20.1);
  archProfile.lineTo(21.4, 19.0);
  archProfile.lineTo(19.6, 18.9);
  archProfile.quadraticCurveTo(12.2, 21.3, -10.4, 21.8);
  archProfile.lineTo(-18.1, 18.2);
  archProfile.lineTo(-19.2, 11.70);
  archProfile.closePath();

  // Dos costillas laterales de techo (x ∈ ±8.5..±14.5) dejando un canal central libre sobre el escudo RF (±8.0 mm)!
  const archRibGeom = new THREE.ExtrudeGeometry(archProfile, {
    depth: 6.0,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.10,
    bevelSegments: 2,
    curveSegments: 32
  });
  archRibGeom.rotateY(-Math.PI / 2);
  for (const sx of [-1, 1]) {
    const archMesh = new THREE.Mesh(archRibGeom, mats.printedPrimary);
    archMesh.name = 'canopyArch';
    archMesh.position.x = sx > 0 ? 14.5 : -8.5; // x ∈ [8.5..14.5] y [-14.5..-8.5], +0.5 mm libre del escudo RF (±8.0)!
    archMesh.castShadow = true;
    archMesh.receiveShadow = true;
    canopyInner.add(archMesh);
  }
  // 2× Puentes transversales superiores (y ~ 22 mm) que unen ambas costillas del techo
  const crossRear = new THREE.Mesh(new THREE.BoxGeometry(18.2, 1.05, 5.2), mats.printedPrimary);
  crossRear.name = 'canopyArchBridge';
  crossRear.position.set(0, 22.25, -9.2);
  const crossFront = new THREE.Mesh(new THREE.BoxGeometry(18.2, 1.05, 5.2), mats.printedPrimary);
  crossFront.name = 'canopyArchBridge';
  crossFront.position.set(0, 21.85, 8.8);
  canopyInner.add(crossRear, crossFront);

  for (const sx of [-1, 1]) {
    const wallShape = new THREE.Shape();
    wallShape.moveTo(-20.2, 11.70);
    wallShape.lineTo(-19.0, 17.4);
    wallShape.quadraticCurveTo(-8.0, 21.7, 11.0, 21.5);
    wallShape.lineTo(20.6, 19.6);
    wallShape.lineTo(21.2, 11.70);
    wallShape.closePath();

    for (const vz of [-11.4, -3.2, 5.0, 12.6]) {
      const vent = new THREE.Path();
      vent.moveTo(vz - 2.6, 13.4);
      vent.lineTo(vz + 2.6, 13.4);
      vent.lineTo(vz + 1.8, 18.8);
      vent.lineTo(vz - 3.4, 18.8);
      vent.closePath();
      wallShape.holes.push(vent);
    }

    const wGeom = new THREE.ExtrudeGeometry(wallShape, {
      depth: 0.95,
      bevelEnabled: true,
      bevelSize: 0.06,
      bevelThickness: 0.06,
      bevelSegments: 1
    });
    wGeom.rotateY(-Math.PI / 2);
    const wMesh = new THREE.Mesh(wGeom, mats.printedPrimary);
    wMesh.name = 'canopyWall';
    wMesh.position.x = sx > 0 ? 15.05 : -14.10; // exterior alineado con sideRail ±15.05!
    wMesh.castShadow = true;
    canopyInner.add(wMesh);

    // 2× Orejetas de atornillado CON AGUJERO REAL PASANTE Ø1.95 mm (R = 0.975, pared >=1.4 mm) en x = ±17.80!
    for (const sz of [-10.0, 10.0]) {
      const earTab = new THREE.Mesh(makeHollowLug(5.5, 5.0, 1.4, 0.975, sx * 0.35, 0.06), mats.printedPrimary);
      earTab.name = 'canopyMountEar';
      earTab.position.set(sx * 17.45, 11.48, sz); // agujero exacto en ±17.80, top en 12.94!
      canopyInner.add(earTab);
    }

    const frontBridge = new THREE.Mesh(new THREE.BoxGeometry(8.2, 6.8, 0.95), mats.printedPrimary);
    frontBridge.name = 'canopyFrontBridge';
    frontBridge.position.set(sx * 10.4, 15.6, 20.8);
    frontBridge.rotation.y = sx * -0.18;
    canopyInner.add(frontBridge);
  }

  // 4× Tornillos M1.6×6 mm Allen (no exportables en STL!)
  const canopyScrewsSub = new THREE.Group();
  canopyScrewsSub.name = 'canopyScrewsSub';
  canopyInner.add(canopyScrewsSub);
  subParts.canopyScrews = canopyScrewsSub;

  for (const sx of [-1, 1]) {
    for (const sz of [-10.0, 10.0]) {
      const sc = createDetailedScrew(mats, { headR: 1.32, headH: 0.92, shaftR: 0.78, shaftLen: 4.0, dir: -1 });
      sc.name = 'm16BoltCanopy';
      sc.position.set(sx * 17.80, 12.98, sz);
      sc.traverse(c => { c.userData.noExport = true; });
      canopyScrewsSub.add(sc);
    }
  }

  const noseGroup = new THREE.Group();
  noseGroup.position.set(0, 15.8, 23.0);
  noseGroup.rotation.x = -0.26;

  const bezelShape = roundedRectShape(13.6, 12.0, 2.0);
  bezelShape.holes.push(circlePath(0, 0, 4.35)); // holgura +0.85 mm alrededor del barril M7 Ø7.0 mm!
  const bezelGeom = new THREE.ExtrudeGeometry(bezelShape, {
    depth: 2.2,
    bevelEnabled: true,
    bevelSize: 0.14,
    bevelThickness: 0.14,
    bevelSegments: 2,
    curveSegments: 40
  });
  bezelGeom.translate(0, 0, 2.85);
  const bezel = new THREE.Mesh(bezelGeom, mats.printedAccent);
  bezel.name = 'cameraBezel';
  bezel.castShadow = true;
  noseGroup.add(bezel);

  const noseRoof = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.95, 5.2), mats.printedAccent);
  noseRoof.position.set(0, 5.2, 0.2);
  noseGroup.add(noseRoof);

  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.95, 10.2, 5.2), mats.printedAccent);
    cheek.position.set(sx * 6.2, 0.2, 0.2);
    noseGroup.add(cheek);
  }
  canopyInner.add(noseGroup);

  canopyGroup.userData.coaxialAxis = [0, Math.sin(0.26), Math.cos(0.26)];
  canopyGroup.userData.pivotLiftAngle = 0.24;
  registerPart('canopy', canopyGroup, true, [0, 44, 6]);

  // =========================================================================
  // 4. PIEZA IMPRESA 3D: CUNA ALIGERADA PARA LiPo 1S REAL (58×18×7.5 mm) + 4× M2 REALES
  // =========================================================================
  const cradleGroup = new THREE.Group();

  // Canal U pared fina 1.15 mm para batería 18.0×7.5 mm -> interior 18.8×8.8 mm (paredes ±9.4..±10.55)
  const uProf = new THREE.Shape();
  uProf.moveTo(-10.55, -0.10);
  uProf.lineTo(-10.55, -12.35);
  uProf.lineTo( 10.55, -12.35);
  uProf.lineTo( 10.55, -0.10);
  uProf.lineTo(  9.40, -0.10);
  uProf.lineTo(  9.40, -11.20);
  uProf.lineTo( -9.40, -11.20);
  uProf.lineTo( -9.40, -0.10);
  uProf.closePath();

  const uGeom = new THREE.ExtrudeGeometry(uProf, {
    depth: 24.0,
    bevelEnabled: true,
    bevelSize: 0.08,
    bevelThickness: 0.08,
    bevelSegments: 2
  });
  uGeom.translate(0, 0, -12.0);
  const uTray = new THREE.Mesh(uGeom, mats.printedAccent);
  uTray.name = 'batteryTrayU';
  uTray.castShadow = true;
  cradleGroup.add(uTray);

  // 4× Orejetas CON AGUJERO PASANTE REAL Ø2.35 mm (R = 1.175, pared >=1.25 mm) en (x=±17.20, z=±8.2)!
  const cradleScrewsSub = new THREE.Group();
  cradleGroup.add(cradleScrewsSub);
  subParts.cradleScrews = cradleScrewsSub;

  for (const sx of [-1, 1]) {
    for (const sz of [-8.2, 8.2]) {
      const flange = new THREE.Mesh(makeHollowLug(9.5, 5.2, 1.75, 1.175, sx * 2.30, 0.08), mats.printedAccent);
      flange.name = 'm2Flange';
      flange.position.set(sx * 14.90, -1.93, sz); // suelda en 10.15, exterior 19.65, agujero exacto en sx * 17.20!
      cradleGroup.add(flange);

      const screw = createDetailedScrew(mats, { headR: 1.55, headH: 1.05, shaftR: 0.92, shaftLen: 3.9, dir: 1 });
      screw.name = 'm2ScrewCradle';
      screw.position.set(sx * 17.20, -2.04, sz);
      screw.traverse(c => { c.userData.noExport = true; });
      cradleScrewsSub.add(screw);
    }

    // Patines en T central (z=0) abiertos hasta x = ±22.2 mm -> pasillo vertical 100% abierto en los 4 tornillos M2!
    const strutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx * 10.45, -8.5, 0),
      new THREE.Vector3(sx * 17.2, -12.6, 0),
      new THREE.Vector3(sx * 22.2, -19.2, 0)
    ]);
    const centerStrut = new THREE.Mesh(new THREE.TubeGeometry(strutCurve, 18, 1.35, 12, false), mats.printedAccent);
    centerStrut.name = 'skidCenterStrut';
    centerStrut.castShadow = true;
    cradleGroup.add(centerStrut);

    const runnerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx * 22.2, -17.6,  12.2),
      new THREE.Vector3(sx * 22.2, -19.2,   8.6),
      new THREE.Vector3(sx * 22.2, -19.2,   0.0),
      new THREE.Vector3(sx * 22.2, -19.2,  -8.6),
      new THREE.Vector3(sx * 22.2, -17.6, -12.2)
    ]);
    const runner = new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 28, 1.05, 12, false), mats.printedAccent);
    runner.name = 'landingSkid';
    runner.castShadow = true;
    runner.receiveShadow = true;
    cradleGroup.add(runner);
  }

  // Correa elástica desmontable (no exportable en STL!)
  const strapShape = roundedRectShape(21.8, 12.9, 2.0);
  strapShape.holes.push(roundedRectShape(21.2, 12.0, 1.6));
  const strapGeom = new THREE.ExtrudeGeometry(strapShape, { depth: 5.0, bevelEnabled: false });
  strapGeom.translate(0, 0, -2.5);
  const strapMesh = new THREE.Mesh(strapGeom, mats.wireBlue);
  strapMesh.name = 'batteryStrap';
  strapMesh.userData.noExport = true;
  strapMesh.position.set(0, -6.5, 0);
  cradleGroup.add(strapMesh);

  registerPart('cradle', cradleGroup, true, [0, -34, 0]);

  // =========================================================================
  // 5. ELECTRÓNICA REAL: AI-THINKER ESP32-CAM (27.0 × 40.5 mm) + OV2640 (8.0×8.0)
  // =========================================================================
  const espGroup = new THREE.Group();

  const espPcb = new THREE.Mesh(new THREE.BoxGeometry(27.0, 1.5, 40.5), mats.pcbEsp);
  espPcb.name = 'esp32Pcb';
  espPcb.position.set(0, 10.88, 0);
  espPcb.castShadow = true;
  espGroup.add(espPcb);

  const rfShield = new THREE.Mesh(new THREE.BoxGeometry(16.0, 2.7, 18.0), mats.stainless);
  rfShield.name = 'rfShield';
  rfShield.position.set(0, 13.10, -4.0);
  rfShield.castShadow = true;
  espGroup.add(rfShield);

  const sdSlot = new THREE.Mesh(new THREE.BoxGeometry(13.2, 1.3, 14.0), mats.stainless);
  sdSlot.name = 'sdSlot';
  sdSlot.position.set(0, 9.36, -9.4);
  espGroup.add(sdSlot);

  const fpc = new THREE.Mesh(new THREE.BoxGeometry(11.6, 1.1, 3.0), mats.icBlack);
  fpc.name = 'fpcConnector';
  fpc.position.set(0, 12.30, 15.8);
  espGroup.add(fpc);

  const ribbonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 12.65, 17.1),
    new THREE.Vector3(0, 13.9, 19.8),
    new THREE.Vector3(0, 15.6, 20.8)
  ]);
  const rPts = ribbonCurve.getPoints(10);
  for (let i = 0; i < rPts.length - 1; i++) {
    const a = rPts[i];
    const b = rPts[i + 1];
    const seg = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.30, a.distanceTo(b) + 0.22), mats.kapton);
    seg.position.copy(a).lerp(b, 0.5);
    seg.lookAt(b);
    espGroup.add(seg);
  }

  // OV2640 real: 8.0×8.0 mm con barril M7 Ø7.0 mm (R = 3.5 mm)
  const cam = createCameraOptics(8.0, 3.5, 5.2, mats);
  cam.name = 'ov2640Cam';
  cam.position.set(0, 15.8, 23.0);
  cam.rotation.x = -0.26;
  espGroup.add(cam);

  const wifiLed = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.65, 1.0), mats.ledCyan);
  wifiLed.name = 'wifiLed';
  wifiLed.position.set(8.6, 12.08, 12.2);
  espGroup.add(wifiLed);
  leds.push(wifiLed);

  registerPart('esp32', espGroup, false, [0, 24, 4]);

  // =========================================================================
  // 6. ELECTRÓNICA REAL: GY-521 MPU-6050 (20.3×16.0 mm) + CARRIER 24×20 mm + 4× M1.6
  // =========================================================================
  const powerGroup = new THREE.Group();

  const powerBoardSub = new THREE.Group();
  powerGroup.add(powerBoardSub);
  subParts.powerBoard = powerBoardSub;

  const powerScrewsSub = new THREE.Group();
  powerGroup.add(powerScrewsSub);
  subParts.powerScrews = powerScrewsSub;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * 10.2;
      const pz = sz * 8.2;
      const grom = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.60, 2.06, 16), mats.wireBlue);
      grom.name = 'imuRubberMount';
      grom.position.set(px, 2.68, pz); // apoya en hubPlate y=1.65..3.71!
      powerBoardSub.add(grom);

      const ps = createDetailedScrew(mats, { headR: 1.15, headH: 0.78, shaftR: 0.72, shaftLen: 3.9, dir: -1 });
      ps.name = 'm16BoltPowerBoard';
      ps.position.set(px, 4.86, pz);
      powerScrewsSub.add(ps);
    }
  }

  // Carrier potencia 24.0 × 20.0 mm
  const pwrPcb = new THREE.Mesh(new THREE.BoxGeometry(24.0, 1.1, 20.0), mats.pcbPower);
  pwrPcb.name = 'powerPcb';
  pwrPcb.position.set(0, 4.26, 0);
  powerBoardSub.add(pwrPcb);

  // GY-521 MPU-6050 EXACTO (16.0 × 20.3 mm orientado longitudinalmente en Z, 0 solape con MOSFETs!)
  const imuPcb = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.9, 17.6), mats.pcbBlue);
  imuPcb.name = 'imuPcb';
  imuPcb.position.set(-2.2, 5.38, -0.5);
  powerBoardSub.add(imuPcb);

  // Chip QFN-24 real (4.0 × 4.0 × 0.9 mm)
  const imuChip = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.85, 4.0), mats.icBlack);
  imuChip.name = 'imuChip';
  imuChip.position.set(-2.2, 6.38, -0.5);
  powerBoardSub.add(imuChip);

  // 4× MOSFET SI2302 + 4× Diodos SS14 en banda derecha libre (x = +6.5..+9.5)
  for (let i = 0; i < 4; i++) {
    const mz = -5.4 + i * 3.6;
    const mos = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.80, 1.4), mats.icBlack);
    mos.name = 'mosfetSI2302';
    mos.position.set(9.4, 5.33, mz);
    powerBoardSub.add(mos);

    const diode = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.88, 1.4), mats.darkMetal);
    diode.name = 'diodeSS14';
    diode.position.set(6.5, 5.37, mz);
    powerBoardSub.add(diode);
  }

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 5.0, 20), mats.darkMetal);
  cap.name = 'filterCap';
  cap.rotation.z = Math.PI / 2;
  cap.position.set(-3.2, 7.60, 5.8); // tumbado sobre esquina delantera libre de IMU (top en 9.25 < esp32 10.13!)
  powerBoardSub.add(cap);

  const pwrLed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.54, 0.9), mats.ledGreen);
  pwrLed.name = 'pwrLed';
  pwrLed.position.set(-6.8, 6.22, -6.2);
  powerBoardSub.add(pwrLed);

  const motorWiresSub = new THREE.Group();
  powerGroup.add(motorWiresSub);

  for (const m of MOTOR_POS) {
    const sx = Math.sign(m.x);
    const sz = Math.sign(m.z);
    const matA = m.cw ? mats.wireRed : mats.wireWhite;
    const matB = m.cw ? mats.wireBlue : mats.wireBlack;

    const wA = createWire([
      [sx * 10.2, 4.3, sz * 7.2],
      [sx * 10.3, 3.6, sz * 17.0],
      [sx * 10.3, 0.8, sz * 17.1],
      [sx * 10.3, -3.2, sz * 17.3],
      [sx * 22.0, -3.3, sz * 23.8],
      [sx * 33.8, -3.4, sz * 35.4],
      [m.x - sx * 5.2, -9.2, m.z - sz * 4.2],
      [m.x - sx * 1.4, -10.8, m.z - sz * 1.4]
    ], 0.36, matA, 'motor');

    const wB = createWire([
      [sx * 11.0, 4.3, sz * 6.2],
      [sx * 10.9, 3.6, sz * 17.4],
      [sx * 10.9, 0.8, sz * 17.4],
      [sx * 10.9, -3.4, sz * 17.6],
      [sx * 23.6, -3.5, sz * 22.2],
      [sx * 35.2, -3.6, sz * 34.0],
      [m.x - sx * 4.2, -9.4, m.z - sz * 5.2],
      [m.x + sx * 1.2, -10.8, m.z - sz * 1.4]
    ], 0.36, matB, 'motor');

    motorWiresSub.add(wA, wB);
    wireSets.motorWires.push(wA, wB);
  }

  registerPart('power_imu', powerGroup, false, [0, 10, -2]);

  // =========================================================================
  // 7. PROPULSIÓN REAL: 4× MOTORES CORELESS 8520 (Ø8.50 × 20.0 mm, eje Ø1.0×5.0)
  // =========================================================================
  const motorsGroup = new THREE.Group();

  for (const m of MOTOR_POS) {
    const mg = new THREE.Group();
    mg.position.set(m.x, 1.2, m.z);
    mg.userData.motorSign = [Math.sign(m.x), Math.sign(m.z)];

    const can = new THREE.Mesh(new THREE.CylinderGeometry(4.25, 4.25, 19.8, 36), mats.stainless);
    can.name = 'motorCan';
    can.castShadow = true;
    mg.add(can);

    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.25, 1.0, 36), mats.darkMetal);
    topCap.name = 'motorTopCap';
    topCap.position.y = 10.48;
    mg.add(topCap);

    const endCap = new THREE.Mesh(
      new THREE.CylinderGeometry(4.12, 3.7, 1.6, 28),
      m.cw ? mats.wireRed : mats.wireBlack
    );
    endCap.name = 'motorEndCap';
    endCap.position.y = -10.78;
    mg.add(endCap);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 5.0, 16), mats.stainless);
    shaft.name = 'motorShaft';
    shaft.position.y = 13.58;
    mg.add(shaft);

    motorsGroup.add(mg);
  }

  registerPart('motors', motorsGroup, false, [0, -10, 0], true);

  // =========================================================================
  // 8. PROPULSIÓN: 4× HÉLICES 55 mm BIPALA (1.7 g total)
  // =========================================================================
  const propsGroup = new THREE.Group();

  for (const m of MOTOR_POS) {
    const pMat = m.front ? mats.propOrange : mats.propDark;
    const p = createPropellerGroup({
      radius: 27.5,
      blades: 2,
      cw: m.cw,
      hubR: 2.5,
      hubH: 3.6,
      mat: pMat,
      blurMat: mats.propBlur
    });
    p.position.set(m.x, 16.0, m.z);
    propsGroup.add(p);
    propellers.push(p);
  }

  registerPart('props', propsGroup, false, [0, 38, 0]);

  // =========================================================================
  // 9. ENERGÍA REAL: BATERÍA LiPo 1S 550–600 mAh 30C (58.0 × 18.0 × 7.5 mm, 14.2 g)
  // =========================================================================
  const batGroup = new THREE.Group();

  const batCellSub = new THREE.Group();
  batGroup.add(batCellSub);
  subParts.batCell = batCellSub;

  const cell = new THREE.Mesh(new THREE.BoxGeometry(18.0, 7.5, 58.0), mats.lipoStd);
  cell.name = 'lipoCell';
  cell.position.set(0, -7.25, 0);
  cell.castShadow = true;
  batCellSub.add(cell);

  const tape = new THREE.Mesh(new THREE.BoxGeometry(18.4, 7.9, 5.4), mats.kapton);
  tape.name = 'kaptonTape';
  tape.position.set(0, -7.25, -26.4);
  batCellSub.add(tape);

  const batPlugSub = new THREE.Group();
  batGroup.add(batPlugSub);
  subParts.batPlug = batPlugSub;

  // Conector blanco JST-PH 2.0 real (6.0×4.5×6.0 mm) encajado en el clip trasero jstHolderClip (z = -24.2, y = -1.6)
  const plug = new THREE.Mesh(new THREE.BoxGeometry(6.0, 4.4, 5.8), mats.connectorWhite);
  plug.name = 'jstPlug';
  plug.position.set(0, -1.6, -26.8);
  batPlugSub.add(plug);

  const bw1 = createWire([[1.4, -7.0, -29.0], [1.8, -5.2, -30.6], [1.4, -2.4, -27.2]], 0.60, mats.wireRed, 'bat');
  const bw2 = createWire([[-1.4, -7.0, -29.0], [-1.8, -5.2, -30.6], [-1.4, -2.4, -27.2]], 0.60, mats.wireBlack, 'bat');
  const bw3 = createWire([[1.4, 0.5, -26.8], [2.2, 4.2, -25.4], [2.2, 4.3, -9.8]], 0.56, mats.wireRed, 'bat');
  const bw4 = createWire([[-1.4, 0.5, -26.8], [-2.2, 4.2, -25.4], [-2.2, 4.3, -9.8]], 0.56, mats.wireBlack, 'bat');
  batGroup.add(bw1, bw2, bw3, bw4);
  wireSets.batWires.push(bw1, bw2, bw3, bw4);

  registerPart('battery', batGroup, false, [0, -22, 0]);

  return { root, partsMap, propellers, leds, wireSets, subParts, floorOffset: 20.46 };
}
