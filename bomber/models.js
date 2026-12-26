import * as THREE from 'three';
import { CELL_SIZE, GRID_W, GRID_H } from './arenas.js';
import { createFaceCanvas, drawCharacterFace } from './textures.js';

// Shared low-poly reusable geometries for crisp performance & tiny memory footprint
const sharedGeo = {
    sphere12: new THREE.SphereGeometry(1, 14, 12),
    sphere8: new THREE.SphereGeometry(1, 10, 8),
    cyl8: new THREE.CylinderGeometry(1, 1, 1, 10),
    cone6: new THREE.ConeGeometry(1, 1, 6),
    box: new THREE.BoxGeometry(1, 1, 1),
    ring: new THREE.RingGeometry(0.62, 0.84, 24),
    torus: new THREE.TorusGeometry(0.7, 0.08, 8, 24),
};

// =========================================================================
// 1. ARTICULATED 3D CHARACTER BUILDER (4 DISTINCT HERO PERSONALITIES)
// =========================================================================
export function createCharacterRig(charDef) {
    const root = new THREE.Group();

    const matPrimary = new THREE.MeshStandardMaterial({
        color: charDef.primary,
        roughness: 0.35,
        metalness: 0.12,
    });
    const matAccent = new THREE.MeshStandardMaterial({
        color: charDef.accent,
        roughness: 0.38,
        metalness: 0.2,
    });
    const matTrim = new THREE.MeshStandardMaterial({
        color: charDef.trim,
        roughness: 0.25,
        metalness: 0.55,
        emissive: charDef.trim,
        emissiveIntensity: 0.12,
    });

    // Ground identification ring (crucial for 1-4 player visibility!)
    const ringMat = new THREE.MeshBasicMaterial({
        color: charDef.uiColor,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
    });
    const indicatorRing = new THREE.Mesh(sharedGeo.ring, ringMat);
    indicatorRing.rotation.x = -Math.PI / 2;
    indicatorRing.position.y = 0.03;
    indicatorRing.scale.setScalar(0.85);
    root.add(indicatorRing);

    // Body group (receives bounce, squash-stretch, lean, KO spin)
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    // --- Feet / Boots ---
    const makeFoot = (side) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.23, 0.34, 0);
        const boot = new THREE.Mesh(sharedGeo.sphere8, matAccent);
        boot.scale.set(0.18, 0.14, 0.26);
        boot.position.set(0, -0.2, 0.06);
        boot.castShadow = true;
        pivot.add(boot);

        const cuff = new THREE.Mesh(sharedGeo.cyl8, matTrim);
        cuff.scale.set(0.12, 0.1, 0.12);
        cuff.position.set(0, -0.09, 0);
        pivot.add(cuff);
        return pivot;
    };
    const leftFoot = makeFoot(-1);
    const rightFoot = makeFoot(1);
    bodyGroup.add(leftFoot, rightFoot);

    // --- Torso ---
    const torso = new THREE.Mesh(sharedGeo.sphere12, matPrimary);
    torso.scale.set(0.42, 0.44, 0.38);
    torso.position.y = 0.64;
    torso.castShadow = true;
    torso.receiveShadow = true;
    bodyGroup.add(torso);

    // Belt + Gold Buckle
    const belt = new THREE.Mesh(sharedGeo.cyl8, matAccent);
    belt.scale.set(0.43, 0.12, 0.4);
    belt.position.y = 0.48;
    bodyGroup.add(belt);

    const buckle = new THREE.Mesh(sharedGeo.box, matTrim);
    buckle.scale.set(0.18, 0.13, 0.1);
    buckle.position.set(0, 0.48, 0.38);
    bodyGroup.add(buckle);

    // --- Articulated Arms + Mittens ---
    const makeArm = (side) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.43, 0.78, 0);

        const sleeve = new THREE.Mesh(sharedGeo.cyl8, matPrimary);
        sleeve.scale.set(0.11, 0.28, 0.11);
        sleeve.position.set(side * 0.05, -0.13, 0);
        sleeve.rotation.z = side * 0.35;
        sleeve.castShadow = true;
        pivot.add(sleeve);

        const glove = new THREE.Mesh(sharedGeo.sphere8, matAccent);
        glove.scale.setScalar(0.16);
        glove.position.set(side * 0.12, -0.28, 0.04);
        glove.castShadow = true;
        pivot.add(glove);

        return pivot;
    };
    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    bodyGroup.add(leftArm, rightArm);

    // --- Head + Expressive Face Screen ---
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.24;
    bodyGroup.add(headGroup);

    // Main glossy helmet dome
    const helmet = new THREE.Mesh(sharedGeo.sphere12, matPrimary);
    helmet.scale.set(0.48, 0.44, 0.46);
    helmet.castShadow = true;
    helmet.receiveShadow = true;
    headGroup.add(helmet);

    // Expressive face plate on +Z
    const faceCanvas = createFaceCanvas();
    drawCharacterFace(faceCanvas, 'normal', charDef.skin, charDef.eyeColor);
    const faceMat = new THREE.MeshStandardMaterial({
        map: faceCanvas.texture,
        roughness: 0.45,
        metalness: 0.05,
    });
    const faceGeo = new THREE.BoxGeometry(0.56, 0.42, 0.14);
    const facePlate = new THREE.Mesh(faceGeo, faceMat);
    facePlate.position.set(0, -0.02, 0.37);
    headGroup.add(facePlate);

    // Helmet rim frame around face
    const visorBar = new THREE.Mesh(sharedGeo.box, matAccent);
    visorBar.scale.set(0.64, 0.09, 0.22);
    visorBar.position.set(0, 0.22, 0.35);
    headGroup.add(visorBar);

    // --- Signature Headgear / Trailing Accessory per Hero ---
    const accessoryPivot = new THREE.Group();
    headGroup.add(accessoryPivot);

    if (charDef.style === 'antenna') {
        // Classic Bomberman bobbing antenna + glowing pom-pom!
        accessoryPivot.position.set(0, 0.42, -0.05);
        const stalk = new THREE.Mesh(sharedGeo.cyl8, matPrimary);
        stalk.scale.set(0.05, 0.34, 0.05);
        stalk.position.set(0, 0.14, -0.05);
        stalk.rotation.x = -0.35;
        accessoryPivot.add(stalk);

        const pom = new THREE.Mesh(sharedGeo.sphere8, matTrim);
        pom.scale.setScalar(0.15);
        pom.position.set(0, 0.32, -0.14);
        pom.castShadow = true;
        accessoryPivot.add(pom);
    } else if (charDef.style === 'horns') {
        // Fiery twin devil/flame horns + little back cape!
        accessoryPivot.position.set(0, 0.34, 0);
        for (const s of [-1, 1]) {
            const horn = new THREE.Mesh(sharedGeo.cone6, matTrim);
            horn.scale.set(0.12, 0.34, 0.12);
            horn.position.set(s * 0.28, 0.12, 0.04);
            horn.rotation.z = -s * 0.48;
            horn.rotation.x = 0.15;
            horn.castShadow = true;
            accessoryPivot.add(horn);
        }
        // Little scarf/cape at back of torso
        const cape = new THREE.Mesh(sharedGeo.box, matTrim);
        cape.scale.set(0.52, 0.42, 0.06);
        cape.position.set(0, -0.62, -0.36);
        cape.rotation.x = 0.22;
        accessoryPivot.add(cape);
    } else if (charDef.style === 'ninja') {
        // Headband with twin fluttering ribbons at back!
        const band = new THREE.Mesh(sharedGeo.cyl8, matAccent);
        band.scale.set(0.49, 0.11, 0.48);
        band.position.y = 0.16;
        headGroup.add(band);

        const emblem = new THREE.Mesh(sharedGeo.box, matTrim);
        emblem.scale.set(0.2, 0.11, 0.06);
        emblem.position.set(0, 0.18, 0.46);
        headGroup.add(emblem);

        accessoryPivot.position.set(0, 0.16, -0.45);
        for (const s of [-1, 1]) {
            const tail = new THREE.Mesh(sharedGeo.box, matTrim);
            tail.scale.set(0.11, 0.06, 0.45);
            tail.position.set(s * 0.12, -0.06, -0.2);
            tail.rotation.y = s * 0.25;
            tail.rotation.x = -0.3;
            accessoryPivot.add(tail);
        }
    } else {
        // Royal golden crown with glowing gem
        accessoryPivot.position.set(0, 0.42, 0);
        const crownBase = new THREE.Mesh(sharedGeo.cyl8, matAccent);
        crownBase.scale.set(0.28, 0.14, 0.28);
        crownBase.position.y = 0.06;
        accessoryPivot.add(crownBase);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const spike = new THREE.Mesh(sharedGeo.cone6, matAccent);
            spike.scale.set(0.08, 0.22, 0.08);
            spike.position.set(Math.sin(ang) * 0.22, 0.2, Math.cos(ang) * 0.22);
            accessoryPivot.add(spike);
        }
        const gem = new THREE.Mesh(sharedGeo.sphere8, matTrim);
        gem.scale.setScalar(0.08);
        gem.position.set(0, 0.1, 0.27);
        accessoryPivot.add(gem);
    }

    // --- Translucent Shield Energy Bubble (toggled when player has Shield) ---
    const shieldGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const shieldMat = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.28,
        wireframe: false,
        roughness: 0.1,
        metalness: 0.2,
        depthWrite: false,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.position.y = 0.85;
    shieldMesh.visible = false;
    root.add(shieldMesh);

    const shieldWire = new THREE.Mesh(
        shieldGeo,
        new THREE.MeshBasicMaterial({
            color: 0xa5f3fc,
            wireframe: true,
            transparent: true,
            opacity: 0.35,
            depthWrite: false,
        })
    );
    shieldMesh.add(shieldWire);

    return {
        root,
        bodyGroup,
        headGroup,
        leftArm,
        rightArm,
        leftFoot,
        rightFoot,
        accessoryPivot,
        indicatorRing,
        shieldMesh,
        faceCanvas,
        charDef,
        currentMood: 'normal',
        runPhase: Math.random() * Math.PI * 2,
        blinkTimer: 1.5 + Math.random() * 2.5,
        actionPopTimer: 0,
        actionType: null,
        koProgress: 0,
        koVel: new THREE.Vector3(),
        facingAngle: 0,
    };
}

export function setCharacterMood(rig, mood) {
    if (rig.currentMood === mood) return;
    rig.currentMood = mood;
    drawCharacterFace(rig.faceCanvas, mood, rig.charDef.skin, rig.charDef.eyeColor);
}

export function triggerCharacterAction(rig, type) {
    rig.actionType = type; // 'place' | 'kick' | 'pickup'
    rig.actionPopTimer = type === 'pickup' ? 0.45 : 0.24;
}

export function updateCharacterAnim(rig, dt, time, opts) {
    const {
        speed = 0,
        maxSpeed = 6,
        dirX = 0,
        dirZ = 0,
        inDanger = false,
        hasShield = false,
        invulnTimer = 0,
        alive = true,
        victory = false,
    } = opts;

    // KO flying-tumble cartoon animation
    if (!alive) {
        setCharacterMood(rig, 'ko');
        rig.indicatorRing.visible = false;
        rig.shieldMesh.visible = false;
        if (rig.koProgress < 1.2) {
            rig.koProgress += dt;
            const p = rig.koProgress;
            rig.bodyGroup.position.y = Math.max(0, 3.8 * p - 5.4 * p * p);
            rig.bodyGroup.rotation.x += dt * 9.5;
            rig.bodyGroup.rotation.z += dt * 6.5;
            const shrink = Math.max(0.001, 1 - Math.max(0, p - 0.65) * 1.8);
            rig.bodyGroup.scale.setScalar(shrink);
            rig.root.visible = Math.floor(p * 26) % 2 === 0 || p < 0.45;
        } else {
            rig.root.visible = false;
        }
        return;
    }

    rig.root.visible = invulnTimer > 0 ? Math.floor(time * 20) % 2 === 0 : true;
    rig.indicatorRing.visible = true;
    rig.indicatorRing.rotation.z = time * 1.2;

    // Shield bubble animation
    rig.shieldMesh.visible = hasShield;
    if (hasShield) {
        rig.shieldMesh.rotation.y = time * 1.4;
        rig.shieldMesh.rotation.x = Math.sin(time * 1.8) * 0.25;
        const pulse = 1 + Math.sin(time * 5.5) * 0.05;
        rig.shieldMesh.scale.setScalar(pulse);
    }

    // Smoothly turn toward movement direction
    if (Math.abs(dirX) > 0.05 || Math.abs(dirZ) > 0.05) {
        const desiredAngle = Math.atan2(dirX, dirZ);
        let diff = desiredAngle - rig.facingAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        rig.facingAngle += diff * Math.min(1, dt * 16);
    }
    rig.root.rotation.y = rig.facingAngle;

    // Action pop timers (bomb drop, kick, powerup spin)
    if (rig.actionPopTimer > 0) {
        rig.actionPopTimer = Math.max(0, rig.actionPopTimer - dt);
    }

    // Facial expressions + natural blinking
    rig.blinkTimer -= dt;
    if (victory) {
        setCharacterMood(rig, 'happy');
    } else if (rig.actionType === 'pickup' && rig.actionPopTimer > 0) {
        setCharacterMood(rig, 'happy');
    } else if (inDanger) {
        setCharacterMood(rig, 'panic');
    } else if (rig.actionType === 'place' && rig.actionPopTimer > 0) {
        setCharacterMood(rig, 'angry');
    } else if (rig.blinkTimer <= 0) {
        setCharacterMood(rig, 'blink');
        if (rig.blinkTimer <= -0.12) {
            rig.blinkTimer = 2.0 + Math.random() * 3.0;
            setCharacterMood(rig, 'normal');
        }
    } else {
        setCharacterMood(rig, 'normal');
    }

    // Victory cheering dance!
    if (victory) {
        const jump = Math.abs(Math.sin(time * 7.5));
        rig.bodyGroup.position.y = jump * 0.55;
        rig.bodyGroup.rotation.set(0, Math.sin(time * 3.5) * 0.45, 0);
        rig.bodyGroup.scale.set(1 - jump * 0.08, 1 + jump * 0.14, 1 - jump * 0.08);
        rig.leftArm.rotation.x = -2.6 + Math.sin(time * 15) * 0.35;
        rig.rightArm.rotation.x = -2.6 - Math.sin(time * 15) * 0.35;
        rig.leftFoot.rotation.x = -jump * 0.4;
        rig.rightFoot.rotation.x = -jump * 0.4;
        rig.accessoryPivot.rotation.x = Math.sin(time * 14) * 0.25;
        return;
    }

    const isMoving = speed > 0.15;
    if (isMoving) {
        const freq = 9 + (speed / Math.max(1, maxSpeed)) * 6;
        rig.runPhase += dt * freq;
        const swing = Math.sin(rig.runPhase);
        const hop = Math.abs(Math.cos(rig.runPhase));

        rig.bodyGroup.position.y = hop * 0.17;
        rig.bodyGroup.rotation.x = 0.14; // Cute forward lean
        rig.bodyGroup.rotation.z = swing * 0.08;
        rig.bodyGroup.scale.set(1 + (1 - hop) * 0.06, 1 - (1 - hop) * 0.07, 1 + (1 - hop) * 0.06);

        rig.leftFoot.rotation.x = swing * 0.95;
        rig.rightFoot.rotation.x = -swing * 0.95;
        rig.leftArm.rotation.x = -swing * 0.85;
        rig.rightArm.rotation.x = swing * 0.85;
        rig.headGroup.rotation.z = -swing * 0.07;
        rig.accessoryPivot.rotation.x = -0.25 + swing * 0.18;
    } else {
        // Lively breathing idle + nervous shiver if in danger
        const breath = Math.sin(time * 3.8 + rig.runPhase);
        const jitter = inDanger ? Math.sin(time * 42) * 0.04 : 0;
        rig.bodyGroup.position.y = 0;
        rig.bodyGroup.rotation.x = 0;
        rig.bodyGroup.rotation.z = jitter;
        rig.bodyGroup.scale.set(1 + breath * 0.035, 1 - breath * 0.04, 1 + breath * 0.035);

        rig.leftFoot.rotation.x *= 0.82;
        rig.rightFoot.rotation.x *= 0.82;
        rig.leftArm.rotation.x = inDanger ? -1.4 + Math.sin(time * 24) * 0.2 : Math.sin(time * 2.4) * 0.08;
        rig.rightArm.rotation.x = inDanger ? -1.4 - Math.sin(time * 24) * 0.2 : -Math.sin(time * 2.4) * 0.08;
        rig.headGroup.rotation.z = Math.sin(time * 1.7) * 0.04;
        rig.accessoryPivot.rotation.x = Math.sin(time * 4.2) * 0.12;
    }

    // Overlay punchy action animations
    if (rig.actionPopTimer > 0) {
        if (rig.actionType === 'place') {
            const p = rig.actionPopTimer / 0.24;
            const sq = Math.sin(p * Math.PI);
            rig.bodyGroup.scale.set(1 + sq * 0.22, 1 - sq * 0.22, 1 + sq * 0.22);
            rig.leftArm.rotation.x = -0.7 * sq;
            rig.rightArm.rotation.x = -0.7 * sq;
        } else if (rig.actionType === 'kick') {
            const p = rig.actionPopTimer / 0.24;
            const sw = Math.sin(p * Math.PI);
            rig.rightFoot.rotation.x = -1.45 * sw;
            rig.bodyGroup.rotation.x = -0.18 * sw;
        } else if (rig.actionType === 'pickup') {
            const p = rig.actionPopTimer / 0.45;
            const hop = Math.sin(p * Math.PI);
            rig.bodyGroup.position.y += hop * 0.55;
            rig.bodyGroup.rotation.y = (1 - p) * Math.PI * 2;
            rig.leftArm.rotation.x = -2.2 * hop;
            rig.rightArm.rotation.x = -2.2 * hop;
        }
    } else {
        rig.bodyGroup.rotation.y = 0;
    }
}

// =========================================================================
// 2. CARTOON 3D BOMB WITH ANIMATED FUSE SPARK & HEARTBEAT PULSE
// =========================================================================
export function createBombVisual(ownerColor = 0x3b82f6) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x181c28,
        roughness: 0.22,
        metalness: 0.65,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 0,
    });
    const sphere = new THREE.Mesh(sharedGeo.sphere12, bodyMat);
    sphere.scale.setScalar(0.64);
    sphere.position.y = 0.66;
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    group.add(sphere);

    // Subtle colored owner ring around bomb waist so you know whose bomb it is
    const bandMat = new THREE.MeshStandardMaterial({
        color: ownerColor,
        emissive: ownerColor,
        emissiveIntensity: 0.35,
        roughness: 0.3,
    });
    const band = new THREE.Mesh(sharedGeo.torus, bandMat);
    band.rotation.x = Math.PI / 2;
    band.scale.setScalar(0.9);
    band.position.y = 0.66;
    group.add(band);

    // Brass collar cap
    const capMat = new THREE.MeshStandardMaterial({
        color: 0xd97706,
        metalness: 0.7,
        roughness: 0.25,
    });
    const cap = new THREE.Mesh(sharedGeo.cyl8, capMat);
    cap.scale.set(0.22, 0.16, 0.22);
    cap.position.y = 1.28;
    group.add(cap);

    // Curved fuse segments
    const fuseMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 });
    const fuse = new THREE.Mesh(sharedGeo.cyl8, fuseMat);
    fuse.scale.set(0.055, 0.36, 0.055);
    fuse.position.set(0.08, 1.48, 0);
    fuse.rotation.z = -0.42;
    group.add(fuse);

    // Animated sizzling spark at fuse tip
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const spark = new THREE.Mesh(sharedGeo.sphere8, sparkMat);
    spark.scale.setScalar(0.14);
    spark.position.set(0.17, 1.65, 0);
    group.add(spark);

    // Inner bright flare core around spark
    const sparkHaloMat = new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.65,
    });
    const sparkHalo = new THREE.Mesh(sharedGeo.sphere8, sparkHaloMat);
    sparkHalo.scale.setScalar(0.24);
    sparkHalo.position.copy(spark.position);
    group.add(sparkHalo);

    return {
        group,
        sphere,
        bodyMat,
        spark,
        sparkHalo,
        spawnPop: 0,
    };
}

export function updateBombVisual(visual, timer, maxTimer, time, dt, slideVel) {
    visual.spawnPop = Math.min(1, visual.spawnPop + dt * 7);
    const urgency = 1 - Math.max(0, timer / maxTimer); // 0 -> 1

    // Drop-in elastic squash bounce
    let baseScale = 1;
    if (visual.spawnPop < 1) {
        const t = visual.spawnPop;
        baseScale = 0.5 + 0.5 * t + Math.sin(t * Math.PI) * 0.28;
    }

    // Accelerating heartbeat throb!
    const pulseFreq = 6 + urgency * 24;
    const pulseAmp = 0.04 + urgency * 0.13;
    const pulse = Math.sin(time * pulseFreq);
    const sx = baseScale * (1 + pulse * pulseAmp);
    const sy = baseScale * (1 - pulse * pulseAmp * 0.85);
    visual.group.scale.set(sx, sy, sx);

    // Glow shift dark -> fiery orange -> frantic red/white flash
    if (urgency > 0.35) {
        const flash = 0.5 + 0.5 * Math.sin(time * (10 + urgency * 32));
        const r = 1.0;
        const g = urgency > 0.78 ? 0.25 + flash * 0.6 : 0.35;
        const b = urgency > 0.85 ? flash * 0.35 : 0.02;
        visual.bodyMat.emissive.setRGB(r, g, b);
        visual.bodyMat.emissiveIntensity = (urgency - 0.35) * (0.6 + flash * 1.4);
    } else {
        visual.bodyMat.emissiveIntensity = 0;
    }

    // Flickering fuse spark
    const spScale = 0.1 + Math.random() * 0.12 + urgency * 0.06;
    visual.spark.scale.setScalar(spScale);
    visual.sparkHalo.scale.setScalar(spScale * 1.9);
    visual.spark.rotation.y += dt * 12;

    // Spin visual gently if sliding (kicked bomb!)
    if (slideVel && (Math.abs(slideVel.x) > 0.1 || Math.abs(slideVel.z) > 0.1)) {
        visual.sphere.rotation.x += slideVel.z * dt * 1.4;
        visual.sphere.rotation.z -= slideVel.x * dt * 1.4;
    }
}

// =========================================================================
// 3. FLOATING 3D POWER-UP EMBLEM + GLOWING HALO
// =========================================================================
export function createPowerupVisual(type, texture) {
    const group = new THREE.Group();

    const colors = {
        bomb: 0x3b82f6,
        fire: 0xf97316,
        speed: 0xfacc15,
        kick: 0xc084fc,
        shield: 0x22d3ee,
    };
    const glowColor = colors[type] || 0xffffff;

    // Floating rounded icon cube
    const mat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.25,
        metalness: 0.15,
        emissive: new THREE.Color(glowColor),
        emissiveIntensity: 0.22,
    });
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.92), mat);
    cube.position.y = 0.82;
    cube.castShadow = true;
    group.add(cube);

    // Spinning floor halo ring
    const ringMat = new THREE.MeshBasicMaterial({
        color: glowColor,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
    });
    const halo = new THREE.Mesh(sharedGeo.ring, ringMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.06;
    halo.scale.setScalar(0.85);
    group.add(halo);

    return { group, cube, halo, bornTime: Math.random() * 6 };
}

export function updatePowerupVisual(pu, time) {
    const t = time + pu.bornTime;
    pu.cube.position.y = 0.85 + Math.sin(t * 3.6) * 0.18;
    pu.cube.rotation.y = t * 1.9;
    pu.cube.rotation.x = Math.sin(t * 2.1) * 0.18;
    const pulse = 0.78 + Math.sin(t * 4.5) * 0.14;
    pu.halo.scale.setScalar(pulse);
    pu.halo.rotation.z = -t * 1.5;
}

// =========================================================================
// 4. RICH 3D ARENA SURROUNDING SCENERY & AMBIENT PARTICLES (5 THEMES)
// =========================================================================
export function createArenaScenery(arena) {
    const group = new THREE.Group();
    const halfW = (GRID_W * CELL_SIZE) / 2;
    const halfH = (GRID_H * CELL_SIZE) / 2;

    // Platform base slab beneath the arena so it looks like a solid 3D diorama
    const slabMat = new THREE.MeshStandardMaterial({
        color: arena.borderColor,
        roughness: 0.75,
        metalness: arena.id === 'cyber' ? 0.5 : 0.1,
    });
    const slab = new THREE.Mesh(
        new THREE.BoxGeometry(GRID_W * CELL_SIZE + 2.8, 2.2, GRID_H * CELL_SIZE + 2.8),
        slabMat
    );
    slab.position.y = -1.12;
    slab.receiveShadow = true;
    group.add(slab);

    // Outer world ground/moat plane
    const moatMat = new THREE.MeshStandardMaterial({
        color: arena.id === 'volcano'
            ? 0xff4500
            : arena.id === 'ice'
                ? 0x0c4a6e
                : arena.id === 'cyber'
                    ? 0x090d24
                    : arena.id === 'castle'
                        ? 0x1e293b
                        : 0x2d6a1f,
        emissive: arena.id === 'volcano' ? 0xdc2626 : arena.id === 'cyber' ? 0x1e1b4b : 0x000000,
        emissiveIntensity: arena.id === 'volcano' ? 0.85 : arena.id === 'cyber' ? 0.45 : 0,
        roughness: arena.id === 'ice' ? 0.15 : 0.85,
        metalness: arena.id === 'ice' ? 0.25 : 0.05,
    });
    const outerPlane = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), moatMat);
    outerPlane.rotation.x = -Math.PI / 2;
    outerPlane.position.y = -1.75;
    outerPlane.receiveShadow = true;
    group.add(outerPlane);

    const animatedProps = [];

    // Perimeter decorative props tailored to each of the 5 arenas!
    const perimeterSpots = [];
    for (let x = -halfW - 3.5; x <= halfW + 3.5; x += 5.2) {
        perimeterSpots.push([x, -halfH - 3.6], [x, halfH + 3.6]);
    }
    for (let z = -halfH + 1; z <= halfH - 1; z += 5.2) {
        perimeterSpots.push([-halfW - 3.8, z], [halfW + 3.8, z]);
    }

    if (arena.id === 'meadow') {
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c4a1d, roughness: 0.9 });
        const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.7 });
        const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 });
        const flowerColors = [0xfef08a, 0xf472b6, 0x60a5fa, 0xfb923c];

        perimeterSpots.forEach(([x, z], idx) => {
            const tree = new THREE.Group();
            const scale = 0.85 + (idx % 3) * 0.25;
            const trunk = new THREE.Mesh(sharedGeo.cyl8, trunkMat);
            trunk.scale.set(0.32, 1.5, 0.32);
            trunk.position.y = 0.75;
            trunk.castShadow = true;
            tree.add(trunk);

            const foliage = new THREE.Mesh(sharedGeo.sphere8, idx % 2 ? leafMat1 : leafMat2);
            foliage.scale.set(1.15, 1.25, 1.15);
            foliage.position.y = 2.05;
            foliage.castShadow = true;
            tree.add(foliage);

            tree.position.set(x + Math.sin(idx * 3) * 1.1, -1.65, z + Math.cos(idx * 2) * 1.1);
            tree.scale.setScalar(scale);
            group.add(tree);

            // Little flower blossom near base
            const fl = new THREE.Mesh(
                sharedGeo.sphere8,
                new THREE.MeshBasicMaterial({ color: flowerColors[idx % flowerColors.length] })
            );
            fl.scale.setScalar(0.22);
            fl.position.set(x * 0.93, -1.5, z * 0.93);
            group.add(fl);
        });
    } else if (arena.id === 'ice') {
        const crystalMat = new THREE.MeshStandardMaterial({
            color: 0x7dd3fc,
            emissive: 0x0284c7,
            emissiveIntensity: 0.35,
            roughness: 0.12,
            metalness: 0.3,
            transparent: true,
            opacity: 0.88,
        });
        perimeterSpots.forEach(([x, z], idx) => {
            const spire = new THREE.Mesh(sharedGeo.cone6, crystalMat);
            const h = 2.4 + (idx % 4) * 1.1;
            spire.scale.set(0.75, h, 0.75);
            spire.position.set(x, -1.65 + h * 0.5, z);
            spire.rotation.y = idx * 0.8;
            spire.rotation.z = ((idx % 3) - 1) * 0.14;
            group.add(spire);
        });
    } else if (arena.id === 'volcano') {
        const rockMat = new THREE.MeshStandardMaterial({ color: 0x292023, roughness: 0.92 });
        const glowMat = new THREE.MeshBasicMaterial({ color: 0xff6b00 });
        perimeterSpots.forEach(([x, z], idx) => {
            const crag = new THREE.Mesh(sharedGeo.cone6, rockMat);
            const h = 2.2 + (idx % 4) * 1.25;
            crag.scale.set(1.1, h, 1.1);
            crag.position.set(x, -1.7 + h * 0.5, z);
            crag.rotation.y = idx;
            group.add(crag);

            if (idx % 3 === 0) {
                const orb = new THREE.Mesh(sharedGeo.sphere8, glowMat);
                orb.scale.setScalar(0.32);
                orb.position.set(x, -1.4 + h, z);
                group.add(orb);
                animatedProps.push({ mesh: orb, baseY: -1.4 + h, phase: idx, type: 'bob' });
            }
        });
    } else if (arena.id === 'cyber') {
        const towerMat = new THREE.MeshStandardMaterial({ color: 0x111633, metalness: 0.7, roughness: 0.25 });
        const cyanMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
        const magMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

        perimeterSpots.forEach(([x, z], idx) => {
            const h = 2.5 + (idx % 4) * 1.4;
            const tower = new THREE.Mesh(sharedGeo.box, towerMat);
            tower.scale.set(1.1, h, 1.1);
            tower.position.set(x, -1.7 + h * 0.5, z);
            group.add(tower);

            const cap = new THREE.Mesh(sharedGeo.box, idx % 2 ? cyanMat : magMat);
            cap.scale.set(1.16, 0.22, 1.16);
            cap.position.set(x, -1.7 + h + 0.1, z);
            group.add(cap);
            animatedProps.push({ mesh: cap, phase: idx, type: 'pulse' });
        });
    } else {
        // Castle: 4 corner watchtowers with flickering golden torch flames!
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.85 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.25 });
        const flameMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

        const corners = [
            [-halfW - 2.3, -halfH - 2.3],
            [halfW + 2.3, -halfH - 2.3],
            [-halfW - 2.3, halfH + 2.3],
            [halfW + 2.3, halfH + 2.3],
        ];
        corners.forEach(([cx, cz], idx) => {
            const tower = new THREE.Mesh(sharedGeo.cyl8, stoneMat);
            tower.scale.set(1.4, 4.6, 1.4);
            tower.position.set(cx, 0.6, cz);
            tower.castShadow = true;
            group.add(tower);

            const crownRing = new THREE.Mesh(sharedGeo.cyl8, goldMat);
            crownRing.scale.set(1.55, 0.35, 1.55);
            crownRing.position.set(cx, 2.9, cz);
            group.add(crownRing);

            const flame = new THREE.Mesh(sharedGeo.cone6, flameMat);
            flame.scale.set(0.55, 1.1, 0.55);
            flame.position.set(cx, 3.6, cz);
            group.add(flame);
            animatedProps.push({ mesh: flame, baseY: 3.6, phase: idx * 1.3, type: 'flame' });
        });
    }

    // Ambient floating particle field
    const count = 90;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * (GRID_W * CELL_SIZE + 14);
        positions[i * 3 + 1] = Math.random() * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * (GRID_H * CELL_SIZE + 14);
        speeds[i] = 0.6 + Math.random() * 1.4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
        color: arena.particleColor,
        size: arena.particleMode === 'snow' ? 0.34 : 0.28,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
    });
    const ambientPoints = new THREE.Points(pGeo, pMat);
    group.add(ambientPoints);

    return {
        group,
        animatedProps,
        ambientPoints,
        particleSpeeds: speeds,
        particleMode: arena.particleMode,
    };
}

export function updateArenaScenery(scenery, dt, time) {
    if (!scenery) return;
    for (const p of scenery.animatedProps) {
        if (p.type === 'bob') {
            p.mesh.position.y = p.baseY + Math.sin(time * 2.6 + p.phase) * 0.35;
        } else if (p.type === 'flame') {
            const s = 0.85 + Math.sin(time * 14 + p.phase) * 0.18;
            p.mesh.scale.set(0.52 * s, 1.05 + Math.cos(time * 11 + p.phase) * 0.22, 0.52 * s);
        } else if (p.type === 'pulse') {
            const s = 1.05 + Math.sin(time * 3 + p.phase) * 0.08;
            p.mesh.scale.set(s, 0.22, s);
        }
    }

    const posAttr = scenery.ambientPoints.geometry.attributes.position;
    const arr = posAttr.array;
    const speeds = scenery.particleSpeeds;
    const mode = scenery.particleMode;

    for (let i = 0; i < speeds.length; i++) {
        const ix = i * 3;
        if (mode === 'snow') {
            arr[ix + 1] -= dt * speeds[i] * 1.9;
            arr[ix] += Math.sin(time * 1.5 + i) * dt * 0.55;
            if (arr[ix + 1] < 0) arr[ix + 1] = 14;
        } else if (mode === 'embers' || mode === 'cyber') {
            arr[ix + 1] += dt * speeds[i] * 1.65;
            arr[ix] += Math.cos(time * 2 + i) * dt * 0.35;
            if (arr[ix + 1] > 14) arr[ix + 1] = 0.2;
        } else {
            // Gentle floating fireflies/pollen
            arr[ix + 1] += Math.sin(time * 1.4 + i) * dt * 0.45;
            arr[ix] += Math.cos(time * 0.9 + i * 0.7) * dt * 0.4;
        }
    }
    posAttr.needsUpdate = true;
}
