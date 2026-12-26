// Detailed Procedural 3D RC Car, RC Airplane & Handheld RC Transmitter models (Three.js)
// Coordinate convention everywhere: +X right, +Y up, -Z forward.
import * as THREE from 'three';
import {
  createCarbonTextures,
  createTireTextures,
  createBrushedMetalBump,
  createPlaneWingTexture,
  createWingBottomTexture,
  createCarLiveryTexture,
  createPropBlurTexture
} from './textures.js';

let _shared = null;
function getSharedAssets() {
  if (_shared) return _shared;
  const carbon = createCarbonTextures([4, 4]);
  const brushed = createBrushedMetalBump();
  const propBlur = createPropBlurTexture();
  _shared = {
    carbonMat: new THREE.MeshStandardMaterial({
      map: carbon.map,
      bumpMap: carbon.bumpMap,
      bumpScale: 0.0025,
      roughness: 0.36,
      metalness: 0.25
    }),
    darkPlasticMat: new THREE.MeshStandardMaterial({
      color: 0x1b1e24,
      roughness: 0.62,
      metalness: 0.08
    }),
    chromeMat: new THREE.MeshStandardMaterial({
      color: 0xe6ecf2,
      roughness: 0.14,
      metalness: 0.96,
      bumpMap: brushed,
      bumpScale: 0.0005
    }),
    aluRedMat: new THREE.MeshStandardMaterial({
      color: 0xc81d25,
      roughness: 0.26,
      metalness: 0.85,
      bumpMap: brushed,
      bumpScale: 0.001
    }),
    aluBlueMat: new THREE.MeshStandardMaterial({
      color: 0x1664c0,
      roughness: 0.26,
      metalness: 0.85,
      bumpMap: brushed,
      bumpScale: 0.001
    }),
    aluGoldMat: new THREE.MeshStandardMaterial({
      color: 0xd9a126,
      roughness: 0.28,
      metalness: 0.86
    }),
    canopyMat: new THREE.MeshPhysicalMaterial({
      color: 0x101822,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.78
    }),
    propBlurTex: propBlur
  };
  return _shared;
}

/** Build a sculpted rubber RC tire + multi-spoke alloy rim + brake rotor */
function buildRCWheel(radius, width, tireStyle, accentMat) {
  const S = getSharedAssets();
  const group = new THREE.Group();

  // Tire lathe profile around Y, then rotateZ(PI/2) so axle is along X
  const rimR = radius * 0.58;
  const hw = width * 0.5;
  const bevel = Math.min(width * 0.16, radius * 0.12);
  const pts = [
    new THREE.Vector2(rimR, -hw),
    new THREE.Vector2(radius - bevel * 0.4, -hw),
    new THREE.Vector2(radius, -hw + bevel),
    new THREE.Vector2(radius, hw - bevel),
    new THREE.Vector2(radius - bevel * 0.4, hw),
    new THREE.Vector2(rimR, hw)
  ];
  const tireGeo = new THREE.LatheGeometry(pts, 28);
  tireGeo.rotateZ(Math.PI / 2);

  const tireTex = createTireTextures(tireStyle);
  const tireMat = new THREE.MeshStandardMaterial({
    map: tireTex.map,
    bumpMap: tireTex.bumpMap,
    bumpScale: tireStyle === 'drift' ? 0.002 : 0.006,
    roughness: tireStyle === 'drift' ? 0.48 : 0.85,
    metalness: 0.04
  });
  const tireMesh = new THREE.Mesh(tireGeo, tireMat);
  tireMesh.castShadow = true;
  tireMesh.receiveShadow = true;
  group.add(tireMesh);

  // Outer alloy barrel & lip
  const rimGeo = new THREE.CylinderGeometry(rimR * 1.03, rimR * 1.03, width * 0.88, 22, 1, true);
  rimGeo.rotateZ(Math.PI / 2);
  const rimColorMat = new THREE.MeshStandardMaterial({
    color: tireStyle === 'drift' ? 0xd8a832 : 0xd0d6de,
    roughness: 0.24,
    metalness: 0.86
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimColorMat);
  group.add(rimMesh);

  // Inner hub disc
  const hubBack = new THREE.Mesh(
    new THREE.CylinderGeometry(rimR * 0.94, rimR * 0.94, width * 0.18, 20).rotateZ(Math.PI / 2),
    S.darkPlasticMat
  );
  group.add(hubBack);

  // 6 sculpted twin-spokes
  const spokeGeo = new THREE.BoxGeometry(width * 0.12, rimR * 0.82, rimR * 0.15);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const sp = new THREE.Mesh(spokeGeo, rimColorMat);
    sp.position.set(0, Math.cos(a) * rimR * 0.46, Math.sin(a) * rimR * 0.46);
    sp.rotation.x = a;
    group.add(sp);
  }

  // Anodized hex center locknut
  const nut = new THREE.Mesh(
    new THREE.CylinderGeometry(rimR * 0.26, rimR * 0.28, width * 0.32, 6).rotateZ(Math.PI / 2),
    accentMat
  );
  group.add(nut);

  return group;
}

/**
 * Create a realistic 1:10 scale Brushless RC Car with animated double-wishbone suspension,
 * coilover shocks, steering knuckles, brake calipers, working LED headlights/brake lights,
 * carbon chassis, and sculpted polycarbonate racing body.
 */
export function createRCCarModel(preset = 'buggy', enableDynamicLights = true) {
  const S = getSharedAssets();
  const root = new THREE.Group();

  const cfg = {
    buggy: {
      wheelbase: 0.275, track: 0.228, wheelR: 0.045, wheelW: 0.036,
      bodyColor: '#d92626', accentColor: '#f8fafc', num: '44',
      accentMat: S.aluRedMat, bodyH: 0.072, clearance: 0.032, style: 'buggy'
    },
    drift: {
      wheelbase: 0.262, track: 0.198, wheelR: 0.033, wheelW: 0.028,
      bodyColor: '#1363df', accentColor: '#ffe14d', num: '86',
      accentMat: S.aluBlueMat, bodyH: 0.076, clearance: 0.018, style: 'drift'
    },
    crawler: {
      wheelbase: 0.295, track: 0.236, wheelR: 0.054, wheelW: 0.042,
      bodyColor: '#2c6e49', accentColor: '#f5b700', num: '07',
      accentMat: S.aluGoldMat, bodyH: 0.095, clearance: 0.048, style: 'crawler'
    }
  }[preset] || {
    wheelbase: 0.275, track: 0.228, wheelR: 0.045, wheelW: 0.036,
    bodyColor: '#d92626', accentColor: '#f8fafc', num: '44',
    accentMat: S.aluRedMat, bodyH: 0.072, clearance: 0.032, style: 'buggy'
  };

  // Chassis group (moves with rigid body)
  const chassis = new THREE.Group();
  root.add(chassis);

  const halfWB = cfg.wheelbase * 0.5;
  const halfTr = cfg.track * 0.5;

  // --- 1. Lower Carbon-Fiber Chassis Plate & Side Guards ---
  const plateGeo = new THREE.BoxGeometry(cfg.track * 0.56, 0.006, cfg.wheelbase * 1.18);
  const plate = new THREE.Mesh(plateGeo, S.carbonMat);
  plate.position.set(0, 0.004, 0);
  plate.castShadow = true;
  plate.receiveShadow = true;
  chassis.add(plate);

  // Side nerfbars / aluminum chassis rails
  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.016, cfg.wheelbase * 0.88),
      cfg.accentMat
    );
    rail.position.set(s * cfg.track * 0.29, 0.012, 0);
    chassis.add(rail);
  }

  // Front & Rear Carbon Shock Towers
  const towerGeo = new THREE.BoxGeometry(cfg.track * 0.44, 0.054, 0.005);
  const frontTower = new THREE.Mesh(towerGeo, S.carbonMat);
  frontTower.position.set(0, 0.038, -halfWB);
  const rearTower = new THREE.Mesh(towerGeo, S.carbonMat);
  rearTower.position.set(0, 0.044, halfWB);
  chassis.add(frontTower, rearTower);

  // Visible Brushless Motor + Heatsink + 3S LiPo Battery + ESC + Antenna
  const motor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.052, 18).rotateX(Math.PI / 2),
    cfg.accentMat
  );
  motor.position.set(-0.028, 0.025, 0.045);
  chassis.add(motor);

  const battery = new THREE.Mesh(
    new THREE.BoxGeometry(0.044, 0.024, 0.125),
    new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.45, metalness: 0.2 })
  );
  battery.position.set(0.028, 0.021, 0.01);
  chassis.add(battery);

  // Flexible RC antenna tube
  const antTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0014, 0.0018, 0.14, 6),
    S.darkPlasticMat
  );
  antTube.position.set(0.042, 0.115, 0.04);
  antTube.rotation.z = -0.06;
  const antTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.0032, 8, 8),
    cfg.accentMat
  );
  antTip.position.set(0, 0.07, 0);
  antTube.add(antTip);
  chassis.add(antTube);

  // --- 2. Sculpted Polycarbonate Racing Body Shell ---
  const liveryTex = createCarLiveryTexture(cfg.bodyColor, cfg.accentColor, cfg.num);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: liveryTex,
    roughness: 0.16,
    metalness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });

  const bodyGroup = new THREE.Group();
  chassis.add(bodyGroup);

  if (preset === 'drift') {
    // Low-slung Touring / GT Rally Coupe body
    const bodyW = cfg.track * 0.96;
    const bodyL = cfg.wheelbase * 1.48;
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.046, bodyL), bodyMat);
    lowerBody.position.set(0, 0.036, 0);
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    bodyGroup.add(lowerBody);

    // Sloped hood nose
    const hood = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.92, 0.018, bodyL * 0.36), bodyMat);
    hood.position.set(0, 0.056, -bodyL * 0.28);
    hood.rotation.x = 0.12;
    bodyGroup.add(hood);

    // Sleek coupe greenhouse / canopy
    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-0.12, 0);
    cabinShape.lineTo(-0.075, 0.048);
    cabinShape.lineTo(0.055, 0.048);
    cabinShape.lineTo(0.135, 0);
    cabinShape.closePath();
    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
      depth: bodyW * 0.76,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2
    });
    cabinGeo.center();
    cabinGeo.rotateY(-Math.PI / 2);
    const cabin = new THREE.Mesh(cabinGeo, S.canopyMat);
    cabin.position.set(0, 0.078, 0.015);
    cabin.castShadow = true;
    bodyGroup.add(cabin);

    // Painted roof cap
    const roof = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.72, 0.008, 0.125), bodyMat);
    roof.position.set(0, 0.104, 0.01);
    bodyGroup.add(roof);

    // Carbon front splitter & rear diffuser
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 1.03, 0.005, 0.045), S.carbonMat);
    splitter.position.set(0, 0.011, -bodyL * 0.50);
    bodyGroup.add(splitter);
  } else if (preset === 'crawler') {
    // Realistic 4x4 Scale Off-Road Crawler Truck (Defender/Bronco vibe)
    const bodyW = cfg.track * 0.82;
    const bodyL = cfg.wheelbase * 1.38;
    const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.054, bodyL), bodyMat);
    lower.position.set(0, 0.046, 0);
    lower.castShadow = true;
    bodyGroup.add(lower);

    // Boxy cabin with roof rack
    const cab = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.90, 0.058, bodyL * 0.56), S.canopyMat);
    cab.position.set(0, 0.095, 0.035);
    cab.castShadow = true;
    bodyGroup.add(cab);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.92, 0.012, bodyL * 0.58), bodyMat);
    roof.position.set(0, 0.126, 0.035);
    bodyGroup.add(roof);

    // Roof expedition rack + spare tire on back
    const rack = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.80, 0.012, bodyL * 0.44), S.darkPlasticMat);
    rack.position.set(0, 0.138, 0.042);
    bodyGroup.add(rack);

    // Steel front bullbar bumper
    const bullbar = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.96, 0.026, 0.022), S.darkPlasticMat);
    bullbar.position.set(0, 0.035, -bodyL * 0.52);
    bodyGroup.add(bullbar);
  } else {
    // Competition 1:10 4WD Racing Buggy / Truggy cab-forward polycarbonate shell
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-0.185, 0.012);  // nose tip (-Z)
    hullShape.lineTo(-0.085, 0.044);  // hood rise
    hullShape.lineTo(-0.032, 0.088);  // cab-forward windshield top
    hullShape.lineTo(0.068, 0.084);   // roofline
    hullShape.lineTo(0.155, 0.044);   // rear engine deck
    hullShape.lineTo(0.165, 0.014);   // rear tail
    hullShape.closePath();

    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: cfg.track * 0.52,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.010,
      bevelSegments: 3
    });
    hullGeo.center();
    hullGeo.rotateY(-Math.PI / 2); // so -X in shape becomes -Z forward!
    // Check orientation: rotateY(-PI/2) maps (x, y, z) -> (-z, y, x), so shape -X -> -Z! Let's verify:
    // Rx(-90): x' = x*cos(-90) + z*sin(-90) = -z; z' = -x*sin(-90) + z*cos(-90) = +x!
    // Yes! Shape x = -0.185 maps to z' = -0.185 (FORWARD)!
    const hull = new THREE.Mesh(hullGeo, bodyMat);
    hull.position.set(0, 0.048, -0.005);
    hull.castShadow = true;
    hull.receiveShadow = true;
    bodyGroup.add(hull);

    // Tinted windshield visor overlay
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(cfg.track * 0.48, 0.034, 0.085),
      S.canopyMat
    );
    visor.position.set(0, 0.072, -0.048);
    visor.rotation.x = -0.58;
    bodyGroup.add(visor);

    // Front impact bumper
    const frontBumper = new THREE.Mesh(
      new THREE.BoxGeometry(cfg.track * 0.56, 0.014, 0.032),
      S.darkPlasticMat
    );
    frontBumper.position.set(0, 0.014, -halfWB - 0.046);
    frontBumper.rotation.x = 0.25;
    bodyGroup.add(frontBumper);
  }

  // High-Downforce Rear Wing (Buggy & Drift)
  if (preset !== 'crawler') {
    const wingW = cfg.track * 0.88;
    const wingY = preset === 'drift' ? 0.112 : 0.118;
    const wingZ = halfWB + 0.042;
    const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.005, 0.056), S.carbonMat);
    wingBlade.position.set(0, wingY, wingZ);
    wingBlade.rotation.x = -0.22;
    wingBlade.castShadow = true;
    bodyGroup.add(wingBlade);

    for (const s of [-1, 1]) {
      const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.038, 0.068), bodyMat);
      endplate.position.set(s * wingW * 0.5, wingY - 0.002, wingZ);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.055, 0.018), S.darkPlasticMat);
      strut.position.set(s * 0.036, wingY - 0.032, wingZ - 0.012);
      strut.rotation.x = 0.22;
      bodyGroup.add(endplate, strut);
    }
  }

  // --- 3. Working LED Headlights & Brake/Reverse Taillights ---
  const headMat = new THREE.MeshBasicMaterial({ color: 0xf4fbff });
  const brakeMat = new THREE.MeshBasicMaterial({ color: 0x990c0c });
  const revMat = new THREE.MeshBasicMaterial({ color: 0x333840 });

  const frontZ = preset === 'buggy' ? -halfWB - 0.035 : -cfg.wheelbase * 0.72;
  const rearZ = preset === 'buggy' ? halfWB + 0.025 : cfg.wheelbase * 0.72;
  const lightX = preset === 'buggy' ? 0.036 : cfg.track * 0.34;
  const lightY = preset === 'crawler' ? 0.058 : 0.036;

  for (const s of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.011, 0.006), headMat);
    hl.position.set(s * lightX, lightY, frontZ);
    bodyGroup.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.010, 0.006), brakeMat);
    tl.position.set(s * lightX, lightY + 0.006, rearZ);
    bodyGroup.add(tl);

    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.008, 0.006), revMat);
    rl.position.set(s * (lightX - 0.018), lightY + 0.006, rearZ);
    bodyGroup.add(rl);
  }

  // Optional real headlight spotlight (toggled on PCVR quality)
  const headSpot = new THREE.SpotLight(0xeef6ff, enableDynamicLights ? 2.4 : 0, 5.5, 0.58, 0.55, 1.4);
  headSpot.position.set(0, lightY + 0.015, frontZ);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, -0.05, frontZ - 2.2);
  chassis.add(headSpot, headTarget);
  headSpot.target = headTarget;

  // --- 4. 4 Articulated Double-Wishbone Suspension Arms + Coilovers + Wheels ---
  const wheelDefs = [
    { name: 'FL', x: -halfTr, z: -halfWB, front: true, side: -1 },
    { name: 'FR', x:  halfTr, z: -halfWB, front: true, side:  1 },
    { name: 'RL', x: -halfTr, z:  halfWB, front: false, side: -1 },
    { name: 'RR', x:  halfTr, z:  halfWB, front: false, side:  1 }
  ];

  const wheels = [];
  for (const wd of wheelDefs) {
    // Suspension lower A-arm pivoted on chassis side
    const armInnerX = wd.side * 0.032;
    const armLen = Math.abs(wd.x - armInnerX) - 0.012;
    const armPivot = new THREE.Group();
    armPivot.position.set(armInnerX, 0.012, wd.z);
    chassis.add(armPivot);

    const armMesh = new THREE.Mesh(
      new THREE.BoxGeometry(armLen, 0.007, 0.026),
      S.darkPlasticMat
    );
    armMesh.position.set(wd.side * armLen * 0.5, 0, 0);
    armPivot.add(armMesh);

    // Upper camber link rod
    const linkMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0022, 0.0022, armLen * 0.96, 6).rotateZ(Math.PI / 2),
      S.chromeMat
    );
    linkMesh.position.set(wd.side * armLen * 0.48, 0.019, 0);
    armPivot.add(linkMesh);

    // Coilover Shock Absorber (stretches between shock tower and lower A-arm)
    const shockTop = new THREE.Vector3(wd.side * 0.038, 0.058, wd.z);
    const shockGroup = new THREE.Group();
    shockGroup.position.copy(shockTop);
    chassis.add(shockGroup);

    const shockBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0055, 0.0055, 0.032, 10),
      cfg.accentMat
    );
    shockBody.position.y = -0.016;
    const shockSpring = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0075, 0.0075, 0.036, 10, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xf0f4f8, roughness: 0.3, metalness: 0.7, wireframe: true })
    );
    shockSpring.position.y = -0.028;
    const shockRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.002, 0.002, 0.038, 8),
      S.chromeMat
    );
    shockRod.position.y = -0.038;
    shockGroup.add(shockBody, shockSpring, shockRod);

    // Steering knuckle holder (translates vertically with suspension travel, rotates Y to steer)
    const knuckle = new THREE.Group();
    knuckle.position.set(wd.x, 0, wd.z);
    chassis.add(knuckle);

    // Brake disc & caliper inside rim
    const caliper = new THREE.Mesh(
      new THREE.BoxGeometry(0.010, cfg.wheelR * 0.42, cfg.wheelR * 0.30),
      cfg.accentMat
    );
    caliper.position.set(-wd.side * cfg.wheelW * 0.35, 0, -cfg.wheelR * 0.25);
    knuckle.add(caliper);

    // Spinning wheel mesh
    const spinNode = buildRCWheel(cfg.wheelR, cfg.wheelW, cfg.style, cfg.accentMat);
    knuckle.add(spinNode);

    wheels.push({
      ...wd,
      armPivot,
      armLen,
      shockGroup,
      shockTop,
      shockSpring,
      knuckle,
      spinNode
    });
  }

  return {
    root,
    chassis,
    wheels,
    cfg,
    headSpot,
    setBrakeLight(braking, reversing) {
      brakeMat.color.setHex(braking ? 0xff1e1e : 0x770909);
      revMat.color.setHex(reversing ? 0xffffff : 0x2a2f38);
    },
    setHeadlights(on, intensity = 2.4) {
      headMat.color.setHex(on ? 0xf6fcff : 0x44505c);
      headSpot.intensity = on ? intensity : 0;
    },
    /** Update visual suspension arms, coilovers, steering & wheel spin from physics wheel states */
    updateVisuals(wheelStates) {
      for (let i = 0; i < 4; i++) {
        const w = wheels[i];
        const st = wheelStates[i];
        // Wheel hub vertical position in chassis space
        const hubY = st.hubLocalY;
        w.knuckle.position.y = hubY;
        w.knuckle.rotation.y = st.steerAngle;
        w.spinNode.rotation.x = st.spinAngle;

        // Articulated A-arm angle from chassis pivot to wheel hub
        const dy = hubY - w.armPivot.position.y;
        const armAngle = Math.atan2(dy, w.armLen);
        w.armPivot.rotation.z = w.side * armAngle;

        // Aim & compress coilover shock toward outer lower arm attachment
        const targetX = w.side * (0.032 + w.armLen * 0.65);
        const targetY = w.armPivot.position.y + dy * 0.65;
        const sdx = targetX - w.shockTop.x;
        const sdy = targetY - w.shockTop.y;
        const sLen = Math.max(0.024, Math.hypot(sdx, sdy));
        w.shockGroup.rotation.z = Math.atan2(sdx, -sdy);
        w.shockSpring.scale.y = Math.max(0.45, Math.min(1.25, sLen / 0.056));
      }
    }
  };
}

/** Build a true NACA-like airfoil 2D Shape (leading edge at -X, trailing edge at +X, chord c) */
function makeAirfoilShape(chord, thicknessRatio = 0.12, camber = 0.025) {
  const shape = new THREE.Shape();
  const N = 16;
  // Upper surface (leading edge x=-chord*0.32 to trailing edge x=+chord*0.68)
  const xOff = -chord * 0.32;
  for (let i = 0; i <= N; i++) {
    const beta = (i / N) * Math.PI;
    const t = 0.5 * (1 - Math.cos(beta)); // cosine spacing for smooth nose
    const yt = 5 * thicknessRatio * chord * (
      0.2969 * Math.sqrt(t) - 0.1260 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t
    );
    const yc = camber * chord * 4 * t * (1 - t);
    const x = xOff + t * chord;
    const y = yc + yt;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  // Lower surface back to leading edge
  for (let i = N; i >= 0; i--) {
    const beta = (i / N) * Math.PI;
    const t = 0.5 * (1 - Math.cos(beta));
    const yt = 5 * thicknessRatio * chord * (
      0.2969 * Math.sqrt(t) - 0.1260 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t
    );
    const yc = camber * chord * 4 * t * (1 - t);
    const x = xOff + t * chord;
    const y = yc - yt;
    shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

/**
 * Create a realistic RC Airplane (High-Wing Trainer or Low-Wing Aerobatic) with
 * airfoil wings, animated ailerons/flaps/elevator/rudder, spinning prop + blur disc,
 * steerable tricycle landing gear with compression struts, and LED navigation lights.
 */
export function createRCPlaneModel(variant = 'trainer', enableDynamicLights = true) {
  const S = getSharedAssets();
  const root = new THREE.Group();
  const airframe = new THREE.Group();
  root.add(airframe);

  const isTrainer = variant === 'trainer';
  const span = isTrainer ? 0.82 : 0.78;
  const chord = isTrainer ? 0.145 : 0.165;
  const dihedral = isTrainer ? 0.095 : 0.018; // rad (~5.4 deg for trainer, ~1 deg for acro)
  const wingY = isTrainer ? 0.056 : -0.008;
  const fuseLen = isTrainer ? 0.64 : 0.66;

  const wingTopTex = createPlaneWingTexture(variant);
  const wingBotTex = createWingBottomTexture();
  const primaryHex = isTrainer ? 0xd92626 : 0xff5714;
  const bodyWhiteMat = new THREE.MeshPhysicalMaterial({
    color: isTrainer ? 0xf3f5f9 : 0x1e222b,
    roughness: 0.24,
    metalness: 0.10,
    clearcoat: 0.75,
    clearcoatRoughness: 0.14
  });
  const trimMat = new THREE.MeshPhysicalMaterial({
    color: primaryHex,
    roughness: 0.22,
    metalness: 0.18,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10
  });
  const wingMat = new THREE.MeshPhysicalMaterial({
    map: wingTopTex,
    roughness: 0.28,
    metalness: 0.08,
    clearcoat: 0.65,
    clearcoatRoughness: 0.15
  });
  const undersideStripeMat = new THREE.MeshStandardMaterial({
    map: wingBotTex,
    roughness: 0.35
  });
  const controlMat = new THREE.MeshPhysicalMaterial({
    color: isTrainer ? 0xd92626 : 0xffd000,
    roughness: 0.28,
    clearcoat: 0.6
  });

  // --- 1. Sculpted Fuselage (Lathe-like smooth lofted nose -> cockpit -> tapered tail boom) ---
  // Lathe around Y then rotateX(-PI/2) so nose points toward -Z!
  const fusePts = [
    new THREE.Vector2(0.002, -0.255), // nose tip (-Z)
    new THREE.Vector2(0.030, -0.248), // cowl front
    new THREE.Vector2(0.039, -0.205), // cowl rear
    new THREE.Vector2(0.044, -0.120), // cabin front
    new THREE.Vector2(0.043,  0.030), // cabin rear
    new THREE.Vector2(0.031,  0.145), // mid tail
    new THREE.Vector2(0.017,  0.300), // rear tail
    new THREE.Vector2(0.005,  0.365)  // tail cone tip (+Z)
  ];
  const fuseGeo = new THREE.LatheGeometry(fusePts, 16);
  fuseGeo.rotateX(Math.PI / 2); // Lathe +Y -> +Z, Lathe -Y -> -Z (nose!)
  // Slightly flatten sides for realistic RC fuselage cross-section
  fuseGeo.scale(0.84, 1.05, 1.0);
  const fuseMesh = new THREE.Mesh(fuseGeo, bodyWhiteMat);
  fuseMesh.castShadow = true;
  fuseMesh.receiveShadow = true;
  airframe.add(fuseMesh);

  // Colored Nose Cowling Collar & Side Racing Stripe
  const cowlGeo = new THREE.CylinderGeometry(0.031, 0.038, 0.062, 16).rotateX(Math.PI / 2);
  cowlGeo.scale(0.85, 1.05, 1.0);
  const cowl = new THREE.Mesh(cowlGeo, trimMat);
  cowl.position.set(0, 0, -0.222);
  airframe.add(cowl);

  // Fuselage side racing stripes
  for (const s of [-1, 1]) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.014, 0.44), trimMat);
    stripe.position.set(s * 0.033, 0.002, 0.02);
    stripe.rotation.y = s * -0.045;
    airframe.add(stripe);
  }

  // Tinted Cockpit Canopy & Pilot Helmet
  const canopyGeo = new THREE.SphereGeometry(0.036, 16, 12);
  canopyGeo.scale(0.86, 0.88, 2.55);
  const canopy = new THREE.Mesh(canopyGeo, S.canopyMat);
  canopy.position.set(0, isTrainer ? 0.036 : 0.034, isTrainer ? -0.055 : -0.015);
  airframe.add(canopy);

  const pilotHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.013, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xf2f4f8, roughness: 0.3 })
  );
  pilotHead.position.set(0, 0.034, isTrainer ? -0.042 : -0.005);
  airframe.add(pilotHead);

  // --- 2. Airfoil Main Wings (Left & Right halves with dihedral + animated Ailerons & Flaps) ---
  const halfSpan = span * 0.5;
  const airfoil = makeAirfoilShape(chord, isTrainer ? 0.13 : 0.115, isTrainer ? 0.028 : 0.0);
  const halfWingGeo = new THREE.ExtrudeGeometry(airfoil, {
    depth: halfSpan,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.003,
    bevelSegments: 2
  });
  // Extrude goes along +Z with airfoil nose at -X, trailing at +X.
  // We want span along +X (right wing) or -X (left wing), nose toward -Z, trailing toward +Z!
  // RotateY(+PI/2): (x, y, z) -> (z, y, -x). So depth +Z -> +X, airfoil -X -> +Z (backwards!).
  // RotateY(-PI/2): (x, y, z) -> (-z, y, x). Depth +Z -> -X (left wing), airfoil -X -> -Z (NOSE FORWARD)!
  // Let's make left wing directly with rotateY(-PI/2) and mirror/shift right wing!
  const leftWingGeo = halfWingGeo.clone();
  leftWingGeo.rotateY(-Math.PI / 2); // spans 0 to -halfSpan in X; nose at -Z, trailing at +Z!

  const rightWingGeo = leftWingGeo.clone();
  rightWingGeo.translate(halfSpan, 0, 0); // spans 0 to +halfSpan in X!

  // Map nice planar UVs for wing top texture
  const applyWingUV = (geo, isRight) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const pz = pos.getZ(i);
      const u = (px + halfSpan) / span;
      const v = 1 - (pz + chord * 0.35) / chord;
      uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
    }
    uv.needsUpdate = true;
  };
  applyWingUV(leftWingGeo, false);
  applyWingUV(rightWingGeo, true);

  const wingGroup = new THREE.Group();
  wingGroup.position.set(0, wingY, -0.025);
  airframe.add(wingGroup);

  const leftHalf = new THREE.Group();
  leftHalf.rotation.z = -dihedral; // lift left tip up (+Y when X<0: rotateZ(-d) moves (-x,0) -> (-x*cos, +x*sin) = UP!)
  const leftWingMesh = new THREE.Mesh(leftWingGeo, wingMat);
  leftWingMesh.castShadow = true;
  leftWingMesh.receiveShadow = true;
  leftHalf.add(leftWingMesh);

  const rightHalf = new THREE.Group();
  rightHalf.rotation.z = dihedral; // lift right tip up (+Y when X>0: rotateZ(+d) moves (+x,0) -> (+x*cos, +x*sin) = UP!)
  const rightWingMesh = new THREE.Mesh(rightWingGeo, wingMat);
  rightWingMesh.castShadow = true;
  rightWingMesh.receiveShadow = true;
  rightHalf.add(rightWingMesh);

  // High-contrast underside orientation patches (yellow/black stripes!)
  const underPatchGeo = new THREE.PlaneGeometry(halfSpan * 0.86, chord * 0.62);
  underPatchGeo.rotateX(Math.PI / 2); // faces -Y (downward)
  const underL = new THREE.Mesh(underPatchGeo, undersideStripeMat);
  underL.position.set(-halfSpan * 0.50, -0.004, chord * 0.12);
  leftHalf.add(underL);
  const underR = new THREE.Mesh(underPatchGeo, undersideStripeMat);
  underR.position.set(halfSpan * 0.50, -0.004, chord * 0.12);
  rightHalf.add(underR);

  // Wing Struts for High-Wing Trainer realism
  if (isTrainer) {
    const strutGeo = new THREE.CylinderGeometry(0.0022, 0.0022, 0.21, 6);
    for (const s of [-1, 1]) {
      const strut = new THREE.Mesh(strutGeo, S.darkPlasticMat);
      strut.position.set(s * 0.105, wingY - 0.042, -0.025);
      strut.rotation.z = s * -1.16;
      airframe.add(strut);
    }
  }

  // Animated Ailerons (outer trailing edge) & Flaps (inner trailing edge)
  const ailLen = halfSpan * 0.44;
  const flapLen = halfSpan * 0.36;
  const csChord = chord * 0.24;
  const trailingZ = chord * 0.68;

  const makeControlSurface = (len, ch, xPos, parent) => {
    const pivot = new THREE.Group();
    pivot.position.set(xPos, 0.001, trailingZ);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(len, 0.0055, ch), controlMat);
    blade.position.set(0, 0, ch * 0.5);
    blade.castShadow = true;
    pivot.add(blade);
    parent.add(pivot);
    return pivot;
  };

  const aileronL = makeControlSurface(ailLen, csChord, -halfSpan * 0.72, leftHalf);
  const aileronR = makeControlSurface(ailLen, csChord,  halfSpan * 0.72, rightHalf);
  const flapL    = makeControlSurface(flapLen, csChord * 1.1, -halfSpan * 0.28, leftHalf);
  const flapR    = makeControlSurface(flapLen, csChord * 1.1,  halfSpan * 0.28, rightHalf);

  // Wingtip LED Navigation Lights (Port = Red, Starboard = Green)
  const navRed = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2222 }));
  navRed.position.set(-halfSpan - 0.002, 0.002, -0.015);
  leftHalf.add(navRed);

  const navGreen = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22ff55 }));
  navGreen.position.set(halfSpan + 0.002, 0.002, -0.015);
  rightHalf.add(navGreen);

  wingGroup.add(leftHalf, rightHalf);

  // --- 3. Empennage (Horizontal Stabilizer + Elevator, Vertical Fin + Rudder) ---
  const tailZ = 0.305;
  const hSpan = span * 0.34;
  const hStab = new THREE.Mesh(new THREE.BoxGeometry(hSpan, 0.006, 0.056), bodyWhiteMat);
  hStab.position.set(0, 0.014, tailZ);
  hStab.castShadow = true;
  airframe.add(hStab);

  const elevatorPivot = new THREE.Group();
  elevatorPivot.position.set(0, 0.014, tailZ + 0.028);
  const elevatorBlade = new THREE.Mesh(new THREE.BoxGeometry(hSpan * 0.96, 0.0055, 0.036), controlMat);
  elevatorBlade.position.set(0, 0, 0.018);
  elevatorBlade.castShadow = true;
  elevatorPivot.add(elevatorBlade);
  airframe.add(elevatorPivot);

  // Vertical Fin
  const finShape = new THREE.Shape();
  finShape.moveTo(-0.06, 0);
  finShape.lineTo(0.01, 0.115);
  finShape.lineTo(0.032, 0.115);
  finShape.lineTo(0.032, 0);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.006, bevelEnabled: false });
  finGeo.center();
  finGeo.rotateY(-Math.PI / 2);
  const vFin = new THREE.Mesh(finGeo, trimMat);
  vFin.position.set(0, 0.068, tailZ - 0.012);
  vFin.castShadow = true;
  airframe.add(vFin);

  const rudderPivot = new THREE.Group();
  rudderPivot.position.set(0, 0.068, tailZ + 0.026);
  const rudderBlade = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.112, 0.040), controlMat);
  rudderBlade.position.set(0, 0, 0.020);
  rudderBlade.castShadow = true;
  rudderPivot.add(rudderBlade);
  airframe.add(rudderPivot);

  // Tail white strobe LED
  const strobeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const tailStrobe = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 8), strobeMat);
  tailStrobe.position.set(0, 0.128, tailZ + 0.014);
  airframe.add(tailStrobe);

  // --- 4. Brushless Propeller, Anodized Spinner & Dynamic Prop-Blur Disc ---
  const propHub = new THREE.Group();
  propHub.position.set(0, 0.0, -0.262);
  airframe.add(propHub);

  const spinner = new THREE.Mesh(
    new THREE.ConeGeometry(0.019, 0.034, 16).rotateX(-Math.PI / 2),
    isTrainer ? S.aluRedMat : S.chromeMat
  );
  spinner.position.z = -0.014;
  propHub.add(spinner);

  const propRadius = 0.082;
  const propBlades = new THREE.Group();
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.35, metalness: 0.25 });
  const tipMat = new THREE.MeshBasicMaterial({ color: 0xffd500 });
  for (const s of [-1, 1]) {
    const bGroup = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(propRadius * 0.92, 0.015, 0.003), bladeMat);
    blade.position.x = s * propRadius * 0.48;
    blade.rotation.x = s * 0.28; // realistic pitch twist
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.0034), tipMat);
    tip.position.x = s * (propRadius - 0.005);
    tip.rotation.x = s * 0.28;
    bGroup.add(blade, tip);
    propBlades.add(bGroup);
  }
  propHub.add(propBlades);

  const propBlurMat = new THREE.MeshBasicMaterial({
    map: S.propBlurTex,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const propBlurDisc = new THREE.Mesh(new THREE.CircleGeometry(propRadius * 1.03, 24), propBlurMat);
  propBlurDisc.position.z = -0.001;
  propHub.add(propBlurDisc);

  // Nose landing LED + optional real spotlight
  const landLightMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6 });
  const landLed = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), landLightMat);
  landLed.position.set(0, -0.025, -0.242);
  airframe.add(landLed);

  const landSpot = new THREE.SpotLight(0xfff5dc, enableDynamicLights ? 2.2 : 0, 5.0, 0.50, 0.5, 1.4);
  landSpot.position.set(0, -0.028, -0.245);
  const landTarget = new THREE.Object3D();
  landTarget.position.set(0, -0.65, -2.1);
  airframe.add(landSpot, landTarget);
  landSpot.target = landTarget;

  // --- 5. Tricycle Landing Gear (Steerable Nosewheel + Swept Main Gear + Spinning Rubber Wheels) ---
  const gearWheelR = 0.022;
  const makeAeroWheel = () => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(gearWheelR, gearWheelR, 0.012, 18).rotateZ(Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x191b1f, roughness: 0.85 })
    );
    tire.castShadow = true;
    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(gearWheelR * 0.52, gearWheelR * 0.52, 0.013, 14).rotateZ(Math.PI / 2),
      S.chromeMat
    );
    wg.add(tire, rim);
    return wg;
  };

  // Nose gear (steerable around Y, compresses along Y)
  const noseGearPivot = new THREE.Group();
  noseGearPivot.position.set(0, -0.030, -0.175);
  airframe.add(noseGearPivot);

  const noseStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.0025, 0.072, 8), S.chromeMat);
  noseStrut.position.y = -0.036;
  noseGearPivot.add(noseStrut);

  const noseWheel = makeAeroWheel();
  noseWheel.position.set(0, -0.074, 0.004);
  noseGearPivot.add(noseWheel);

  // Main landing gear (left & right swept struts + wheels)
  const mainGearNodes = [];
  for (const s of [-1, 1]) {
    const legGroup = new THREE.Group();
    legGroup.position.set(s * 0.024, -0.028, 0.022);
    airframe.add(legGroup);

    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.095, 0.014), S.carbonMat);
    leg.position.set(s * 0.038, -0.038, 0);
    leg.rotation.z = s * 0.72;
    leg.castShadow = true;
    legGroup.add(leg);

    const mw = makeAeroWheel();
    mw.position.set(s * 0.076, -0.076, 0);
    legGroup.add(mw);

    // Optional aerodynamic wheel fairing ("wheel pant") on Acro
    if (!isTrainer) {
      const pant = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 10, 8).scale(0.45, 0.75, 1.9),
        trimMat
      );
      pant.position.copy(mw.position);
      pant.position.y += 0.005;
      legGroup.add(pant);
    }
    mainGearNodes.push({ legGroup, wheel: mw, side: s });
  }

  return {
    root,
    airframe,
    span,
    chord,
    fuseLen,
    gearWheelR,
    landSpot,
    /**
     * Update all animated control surfaces, propeller RPM/blur, landing gear compression,
     * wheel spin, and strobe lights.
     */
    updateVisuals({
      aileron = 0,   // -1 (roll left) to +1 (roll right)
      elevator = 0,  // -1 (nose down) to +1 (nose up)
      rudder = 0,    // -1 (yaw right) to +1 (yaw left)
      flaps = 0,     // 0 to 1 (down)
      propAngle = 0,
      rpmNorm = 0,   // 0 to 1
      gearComp = [0, 0, 0], // [nose, left, right] compression in meters
      wheelSpin = 0,
      time = 0
    }) {
      // Ailerons: roll RIGHT (+1) -> right aileron UP (-rotX), left aileron DOWN (+rotX)!
      // Wait: blade is at +Z from hinge. +rotX moves (0,0,+z) -> (0, -z*sin, z*cos) = DOWN!
      // -rotX moves (0,0,+z) -> (0, +z*sin, z*cos) = UP!
      const maxAil = 0.45;
      aileronR.rotation.x = -aileron * maxAil;
      aileronL.rotation.x =  aileron * maxAil;

      // Flaps deflect DOWN (+rotX)
      const flapRad = flaps * 0.62;
      flapL.rotation.x = flapRad;
      flapR.rotation.x = flapRad;

      // Elevator: pitch UP (+1) -> trailing edge UP (-rotX)
      elevatorPivot.rotation.x = -elevator * 0.48;

      // Rudder: yaw LEFT (+1) -> trailing edge LEFT (-X).
      // Blade is at +Z from hinge: +rotY moves (0,0,+z) -> (+z*sin, 0, +z*cos) = RIGHT (+X).
      // So -rotY moves trailing edge to LEFT (-X)!
      rudderPivot.rotation.y = -rudder * 0.48;

      // Nosewheel steering: yaw LEFT (+1) -> front of wheel points LEFT (+rotY)
      noseGearPivot.rotation.y = rudder * 0.42;
      noseGearPivot.position.y = -0.030 + Math.min(0.025, gearComp[0]);

      // Main gear flex on touchdown
      mainGearNodes[0].legGroup.rotation.z = -Math.min(0.25, gearComp[1] * 4.5);
      mainGearNodes[1].legGroup.rotation.z =  Math.min(0.25, gearComp[2] * 4.5);

      // Spin landing gear wheels
      noseWheel.rotation.x = wheelSpin;
      mainGearNodes[0].wheel.rotation.x = wheelSpin;
      mainGearNodes[1].wheel.rotation.x = wheelSpin;

      // Propeller rotation & smooth blur disc crossfade
      propHub.rotation.z = propAngle;
      propBlurMat.opacity = Math.max(0, Math.min(0.88, (rpmNorm - 0.12) * 1.15));
      propBlades.visible = rpmNorm < 0.72;

      // Realistic aviation double-flash tail strobe
      const phase = time % 1.4;
      const flash = (phase < 0.06) || (phase > 0.14 && phase < 0.20);
      strobeMat.color.setHex(flash ? 0xffffff : 0x333840);
    }
  };
}

/**
 * Create a realistic 3D Handheld RC Transmitter (Emisora RC) for VR/MR.
 * Displays animated Mode 2 / Mode 1 gimbals + live telemetry LCD screen!
 */
export function createRCTransmitterModel() {
  const S = getSharedAssets();
  const group = new THREE.Group();

  // Main radio body (approx 19cm x 16cm x 4.5cm)
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.195, 0.145, 0.042),
    S.darkPlasticMat
  );
  group.add(body);

  // Carbon faceplate
  const face = new THREE.Mesh(
    new THREE.BoxGeometry(0.184, 0.134, 0.004),
    S.carbonMat
  );
  face.position.z = 0.021;
  group.add(face);

  // Side anodized accent trims
  for (const s of [-1, 1]) {
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.13, 12),
      S.darkPlasticMat
    );
    grip.position.set(s * 0.095, -0.005, -0.004);
    group.add(grip);

    // Top shoulder toggle switches
    const sw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0025, 0.0025, 0.022, 8),
      S.chromeMat
    );
    sw.position.set(s * 0.068, 0.080, 0.004);
    sw.rotation.x = 0.35;
    group.add(sw);
  }

  // 2.4GHz Transmitter Antenna
  const ant = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0045, 0.006, 0.11, 10),
    S.darkPlasticMat
  );
  ant.position.set(0, 0.115, -0.015);
  ant.rotation.x = -0.35;
  group.add(ant);

  // Dual CNC Aluminum Gimbals with animated sticks
  const makeGimbal = (x) => {
    const bezel = new THREE.Mesh(
      new THREE.RingGeometry(0.024, 0.031, 24),
      S.aluRedMat
    );
    bezel.position.set(x, 0.012, 0.024);
    group.add(bezel);

    const well = new THREE.Mesh(
      new THREE.CircleGeometry(0.024, 24),
      new THREE.MeshStandardMaterial({ color: 0x0b0d11, roughness: 0.9 })
    );
    well.position.set(x, 0.012, 0.0235);
    group.add(well);

    const stickPivot = new THREE.Group();
    stickPivot.position.set(x, 0.012, 0.020);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0024, 0.0028, 0.034, 8).rotateX(Math.PI / 2),
      S.chromeMat
    );
    shaft.position.z = 0.017;
    const tip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0058, 0.0048, 0.007, 12).rotateX(Math.PI / 2),
      S.aluRedMat
    );
    tip.position.z = 0.034;
    stickPivot.add(shaft, tip);
    group.add(stickPivot);
    return stickPivot;
  };

  const leftStick = makeGimbal(-0.056);
  const rightStick = makeGimbal(0.056);

  // Live Telemetry LCD Screen
  const lcdCanvas = document.createElement('canvas');
  lcdCanvas.width = 256;
  lcdCanvas.height = 112;
  const lcdCtx = lcdCanvas.getContext('2d');
  const lcdTex = new THREE.CanvasTexture(lcdCanvas);
  lcdTex.colorSpace = THREE.SRGBColorSpace;
  const lcdMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.088, 0.039),
    new THREE.MeshBasicMaterial({ map: lcdTex })
  );
  lcdMesh.position.set(0, -0.044, 0.024);
  group.add(lcdMesh);

  let lastDraw = -1;
  return {
    group,
    update({ leftX = 0, leftY = 0, rightX = 0, rightY = 0, title = 'RC', speed = 0, alt = 0, thr = 0, mode = '', stall = false, time = 0 }) {
      const maxAng = 0.48;
      leftStick.rotation.y = leftX * maxAng;
      leftStick.rotation.x = -leftY * maxAng;
      rightStick.rotation.y = rightX * maxAng;
      rightStick.rotation.x = -rightY * maxAng;

      // Redraw LCD at ~12 Hz to stay super cheap on Standalone Quest
      if (time - lastDraw > 0.08) {
        lastDraw = time;
        const c = lcdCtx;
        c.fillStyle = stall ? '#4a1010' : '#081822';
        c.fillRect(0, 0, 256, 112);
        c.strokeStyle = stall ? '#ff4444' : '#29c7ff';
        c.lineWidth = 3;
        c.strokeRect(3, 3, 250, 106);

        c.fillStyle = '#29c7ff';
        c.font = '700 18px monospace';
        c.fillText(`${title}  ${mode}`, 12, 26);

        c.fillStyle = '#e8f6ff';
        c.font = '700 22px monospace';
        c.fillText(`VEL ${speed.toFixed(1)} km/h`, 12, 56);
        c.fillText(`ALT ${alt.toFixed(2)} m`, 12, 82);

        // Throttle bar
        c.fillStyle = '#183244';
        c.fillRect(12, 92, 232, 12);
        c.fillStyle = thr > 0.8 ? '#ff7b29' : '#2ee678';
        c.fillRect(12, 92, 232 * Math.max(0, Math.min(1, thr)), 12);

        if (stall) {
          c.fillStyle = '#ff4444';
          c.font = '900 20px monospace';
          c.fillText('! STALL !', 152, 82);
        }
        lcdTex.needsUpdate = true;
      }
    }
  };
}
