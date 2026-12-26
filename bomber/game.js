import * as THREE from 'three';
import {
    GRID_W, GRID_H, CELL_SIZE, CELL, FLOOR, POWERUP,
    SPAWN_POINTS, CHARACTERS, ARENAS,
    buildSuddenDeathSpiral, generateArenaLayout, gridToWorld, worldToGrid,
} from './arenas.js';
import {
    createFloorTexture, createIceFloorTexture, createConveyorTexture, createPortalTexture,
    createHardBlockTexture, createSoftBlockTexture, createSuddenDeathTexture, createPowerupTexture,
} from './textures.js';
import {
    createCharacterRig, triggerCharacterAction, updateCharacterAnim,
    createBombVisual, updateBombVisual,
    createPowerupVisual, updatePowerupVisual,
    createArenaScenery, updateArenaScenery,
} from './models.js';
import { BombermanAI, buildDangerMap } from './ai.js';
import { sound } from './audio.js';

// =========================================================================
// CONSTANTS & GAMEPLAY TUNING
// =========================================================================
const BLOCK_HEIGHT = 1.55;
const PLAYER_RADIUS = 0.60;
const BASE_SPEED = 5.4;
const SPEED_STEP = 0.95;
const MAX_SPEED_LEVEL = 5;
const BOMB_FUSE = 2.45;
const CHAIN_DELAY = 0.065;
const FLAME_DURATION = 0.46;
const ROUND_TIME = 120;
const SUDDEN_DEATH_TIME = 35;
const SUDDEN_DROP_INTERVAL = 0.62;
const SUDDEN_FALL_TIME = 0.85;
const KICK_SPEED = 11.8;
const CONVEYOR_SPEED = 3.2;
const GAMEPAD_DEADZONE = 0.24;

const SUDDEN_SPIRAL = buildSuddenDeathSpiral();

// Reusable primitive geometries for explosions, debris, sparks
const fxGeo = {
    box: new THREE.BoxGeometry(1, 1, 1),
    flameCore: new THREE.BoxGeometry(CELL_SIZE * 0.56, 1.15, CELL_SIZE * 0.56),
    flameOuter: new THREE.BoxGeometry(CELL_SIZE * 0.92, 0.88, CELL_SIZE * 0.92),
    ring: new THREE.RingGeometry(0.45, 0.88, 20),
    scorch: new THREE.CircleGeometry(0.82, 16),
    confetti: new THREE.PlaneGeometry(0.28, 0.16),
};

// =========================================================================
// MAIN APPLICATION STATE
// =========================================================================
let scene, renderer;
let arenaCamera;
let playerCameras = [];
let worldGroup;
let sunLight, rimLight, ambientLight;
let clock = new THREE.Clock();
let totalTime = 0;

// Cached procedural textures
const texCache = {
    powerups: {},
    ice: null,
    conveyor: null,
    portal1: null,
    portal2: null,
    sudden: null,
    themes: {},
};

// Configuration & Lobby State
const config = {
    mode: 'battle', // 'battle' | 'arcade'
    arenaIndex: 0,  // 0..4, or -1 for random in battle
    randomArena: false,
    difficulty: 'normal', // 'easy' | 'normal' | 'hard' | 'expert'
    roundsToWin: 2,
    cameraMode: 'arena', // 'arena' | 'split'
    slots: [
        { role: 'human', input: 'auto' },
        { role: 'ai', input: 'auto' },
        { role: 'ai', input: 'auto' },
        { role: 'ai', input: 'auto' },
    ],
};

// Live Match / Round State
let appScreen = 'title'; // 'title' | 'setup' | 'playing' | 'paused' | 'result'
let roundPhase = 'menu'; // 'menu' | 'countdown' | 'active' | 'roundover'
let countdownTimer = 0;
let lastCountdownNum = 4;
let roundTimer = ROUND_TIME;
let currentArena = ARENAS[0];
let arcadeStageIndex = 0;
let roundNumber = 1;
let matchWins = [0, 0, 0, 0];
let matchStats = [0, 1, 2, 3].map(() => ({ kills: 0, crates: 0, powerups: 0, score: 0 }));
let roundOverDelay = 0;
let pendingWinnerIndex = -1;

// Active World Entities
let grid = [];
let floorGrid = [];
let portalPairs = [];
let blockMeshes = new Map(); // "r_c" -> { mesh, spawnDelay, animT }
let conveyorTextures = [];
let portalMeshes = [];
let scenery = null;

let players = [];
let bombs = [];
let flames = [];
let activeFlameMap = new Map(); // "r_c" -> maxRemainingTime
let powerups = new Map(); // "r_c" -> { r, c, type, visual }
let particles = [];
let blastLights = [];
let scorchMarks = [];
let fallingBlocks = [];

let suddenActive = false;
let suddenIndex = 0;
let suddenTimer = 0;
let cameraShake = 0;

// Input State
const keys = {};
const keyJustPressed = {};
let connectedGamepadIndices = [];
let prevGpButtons = {}; // gpIndex -> { bomb, pause, confirm }

// =========================================================================
// INITIALIZATION & THREE.JS SETUP
// =========================================================================
function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(ARENAS[0].skyTop);
    scene.fog = new THREE.FogExp2(ARENAS[0].fogColor, 0.011);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.autoClear = false;
    document.getElementById('game-container').appendChild(renderer.domElement);

    // Lights
    ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    sunLight = new THREE.DirectionalLight(0xfff4d4, 1.25);
    sunLight.position.set(14, 28, 16);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 4;
    sunLight.shadow.camera.far = 75;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    sunLight.shadow.bias = -0.001;
    scene.add(sunLight);

    rimLight = new THREE.DirectionalLight(0x38bdf8, 0.4);
    rimLight.position.set(-16, 12, -18);
    scene.add(rimLight);

    // Cameras
    arenaCamera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.5, 160);
    for (let i = 0; i < 4; i++) {
        playerCameras.push(new THREE.PerspectiveCamera(50, 1, 0.5, 140));
    }

    worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Pre-generate shared procedural textures
    texCache.ice = createIceFloorTexture();
    texCache.conveyor = createConveyorTexture();
    texCache.portal1 = createPortalTexture('#22d3ee', '#7c3aed');
    texCache.portal2 = createPortalTexture('#fb923c', '#ec4899');
    texCache.sudden = createSuddenDeathTexture();
    for (const type of Object.values(POWERUP)) {
        texCache.powerups[type] = createPowerupTexture(type);
    }

    setupUIListeners();
    setupInputListeners();
    refreshGamepadList();
    buildMenuPreview(ARENAS[0]);
    showScreen('title');

    animate();
}

function getThemeTextures(arenaId) {
    if (!texCache.themes[arenaId]) {
        texCache.themes[arenaId] = {
            floorA: createFloorTexture(arenaId, false),
            floorB: createFloorTexture(arenaId, true),
            hard: createHardBlockTexture(arenaId),
            soft: createSoftBlockTexture(arenaId),
        };
    }
    return texCache.themes[arenaId];
}

// =========================================================================
// WORLD CONSTRUCTION & CLEANUP
// =========================================================================
function clearWorld() {
    while (worldGroup.children.length > 0) {
        const obj = worldGroup.children[0];
        worldGroup.remove(obj);
    }
    blockMeshes.clear();
    conveyorTextures = [];
    portalMeshes = [];
    scenery = null;
    players = [];
    bombs = [];
    flames = [];
    activeFlameMap.clear();
    powerups.clear();
    particles = [];
    blastLights = [];
    scorchMarks = [];
    fallingBlocks = [];
    suddenActive = false;
    suddenIndex = 0;
    suddenTimer = 0;
    cameraShake = 0;
}

function buildArenaWorld(arena, animateBlocks = true) {
    clearWorld();
    currentArena = arena;

    // Sky, Fog & Lights
    scene.background = new THREE.Color(arena.skyTop);
    scene.fog = new THREE.FogExp2(arena.fogColor, 0.0095);
    ambientLight.color.setHex(arena.ambientColor);
    ambientLight.intensity = arena.ambientIntensity;
    sunLight.color.setHex(arena.sunColor);
    sunLight.intensity = arena.sunIntensity;
    rimLight.color.setHex(arena.rimColor);
    rimLight.intensity = arena.rimIntensity;

    const themeTex = getThemeTextures(arena.id);
    const layout = generateArenaLayout(arena);
    grid = layout.grid;
    floorGrid = layout.floorGrid;
    portalPairs = layout.portalPairs;

    // Scenery & outer diorama
    scenery = createArenaScenery(arena);
    worldGroup.add(scenery.group);

    // Build Floor Tiles (batched by material for crisp visuals & speed)
    const tileGeo = new THREE.PlaneGeometry(CELL_SIZE, CELL_SIZE);
    const matFloorA = new THREE.MeshStandardMaterial({ map: themeTex.floorA, roughness: 0.78, metalness: 0.05 });
    const matFloorB = new THREE.MeshStandardMaterial({ map: themeTex.floorB, roughness: 0.78, metalness: 0.05 });
    const matIce = new THREE.MeshStandardMaterial({
        map: texCache.ice,
        roughness: 0.12,
        metalness: 0.25,
        emissive: 0x0284c7,
        emissiveIntensity: 0.12,
    });

    // Separate conveyor textures by orientation so UV scrolling animates cleanly
    const convMats = {};
    const makeConvMat = (dir) => {
        if (!convMats[dir]) {
            const t = texCache.conveyor.clone();
            t.needsUpdate = true;
            conveyorTextures.push(t);
            convMats[dir] = new THREE.MeshStandardMaterial({
                map: t,
                roughness: 0.35,
                metalness: 0.4,
                emissive: 0x0ea5e9,
                emissiveIntensity: 0.2,
            });
        }
        return convMats[dir];
    };

    for (let r = 0; r < GRID_H; r++) {
        for (let c = 0; c < GRID_W; c++) {
            const pos = gridToWorld(r, c);
            const fl = floorGrid[r][c];
            let mat = (r + c) % 2 === 0 ? matFloorA : matFloorB;
            let rotZ = 0;

            if (fl === FLOOR.ICE) {
                mat = matIce;
            } else if (fl === FLOOR.CONV_UP) {
                mat = makeConvMat('up');
                rotZ = 0;
            } else if (fl === FLOOR.CONV_DOWN) {
                mat = makeConvMat('down');
                rotZ = Math.PI;
            } else if (fl === FLOOR.CONV_LEFT) {
                mat = makeConvMat('left');
                rotZ = Math.PI / 2;
            } else if (fl === FLOOR.CONV_RIGHT) {
                mat = makeConvMat('right');
                rotZ = -Math.PI / 2;
            }

            const tile = new THREE.Mesh(tileGeo, mat);
            tile.rotation.x = -Math.PI / 2;
            tile.rotation.z = rotZ;
            tile.position.set(pos.x, 0, pos.z);
            tile.receiveShadow = true;
            worldGroup.add(tile);

            // Glowing swirling warp portal disk
            if (fl >= FLOOR.PORTAL_A && fl <= FLOOR.PORTAL_D) {
                const isPair2 = fl === FLOOR.PORTAL_C || fl === FLOOR.PORTAL_D;
                const pMat = new THREE.MeshBasicMaterial({
                    map: isPair2 ? texCache.portal2 : texCache.portal1,
                    transparent: true,
                    opacity: 0.95,
                });
                const disk = new THREE.Mesh(new THREE.CircleGeometry(CELL_SIZE * 0.44, 24), pMat);
                disk.rotation.x = -Math.PI / 2;
                disk.position.set(pos.x, 0.04, pos.z);
                worldGroup.add(disk);
                portalMeshes.push(disk);
            }
        }
    }

    // Build Indestructible & Destructible Blocks
    const hardGeo = new THREE.BoxGeometry(CELL_SIZE * 0.98, BLOCK_HEIGHT, CELL_SIZE * 0.98);
    const softGeo = new THREE.BoxGeometry(CELL_SIZE * 0.92, BLOCK_HEIGHT * 0.9, CELL_SIZE * 0.92);
    const matHard = new THREE.MeshStandardMaterial({
        map: themeTex.hard,
        roughness: arena.id === 'ice' ? 0.25 : 0.55,
        metalness: arena.id === 'cyber' || arena.id === 'castle' ? 0.35 : 0.15,
    });
    const matSoft = new THREE.MeshStandardMaterial({
        map: themeTex.soft,
        roughness: arena.id === 'ice' ? 0.3 : 0.68,
        metalness: arena.id === 'cyber' ? 0.25 : 0.08,
        emissive: arena.id === 'cyber' ? 0x701a75 : arena.id === 'volcano' ? 0x451205 : 0x000000,
        emissiveIntensity: arena.id === 'cyber' ? 0.35 : arena.id === 'volcano' ? 0.25 : 0,
    });

    for (let r = 0; r < GRID_H; r++) {
        for (let c = 0; c < GRID_W; c++) {
            const cell = grid[r][c];
            if (cell !== CELL.HARD && cell !== CELL.SOFT) continue;
            const pos = gridToWorld(r, c);
            const isHard = cell === CELL.HARD;
            const h = isHard ? BLOCK_HEIGHT : BLOCK_HEIGHT * 0.9;
            const mesh = new THREE.Mesh(isHard ? hardGeo : softGeo, isHard ? matHard : matSoft);
            mesh.position.set(pos.x, h / 2, pos.z);
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            const animDelay = animateBlocks ? (r + c) * 0.016 : 0;
            if (animateBlocks && !isHard) {
                mesh.scale.set(0.01, 0.01, 0.01);
            }
            worldGroup.add(mesh);
            blockMeshes.set(`${r}_${c}`, {
                mesh,
                isHard,
                baseY: h / 2,
                spawnDelay: animDelay,
                popped: !animateBlocks || isHard,
            });
        }
    }
}

function buildMenuPreview(arena) {
    roundPhase = 'menu';
    buildArenaWorld(arena, false);
    // Spawn all 4 heroes cheering/idling in the 4 corners for a lively diorama!
    players = [];
    for (let i = 0; i < 4; i++) {
        const sp = SPAWN_POINTS[i];
        const pos = gridToWorld(sp.r, sp.c);
        const rig = createCharacterRig(CHARACTERS[i]);
        rig.root.position.set(pos.x, 0, pos.z);
        rig.facingAngle = Math.atan2(-pos.x, -pos.z);
        worldGroup.add(rig.root);
        players.push({
            index: i,
            charDef: CHARACTERS[i],
            rig,
            alive: true,
            x: pos.x,
            z: pos.z,
            r: sp.r,
            c: sp.c,
            preview: true,
        });
    }
}

// =========================================================================
// MATCH & ROUND LIFECYCLE
// =========================================================================
function startNewMatch(modeOverride = null) {
    if (modeOverride) config.mode = modeOverride;
    sound.init();

    // Ensure at least 2 active slots
    const activeCount = config.slots.filter(s => s.role !== 'off').length;
    if (activeCount < 2) {
        config.slots[0].role = 'human';
        config.slots[1].role = 'ai';
    }

    arcadeStageIndex = 0;
    roundNumber = 1;
    matchWins = [0, 0, 0, 0];
    matchStats = [0, 1, 2, 3].map(() => ({ kills: 0, crates: 0, powerups: 0, score: 0 }));

    startRound();
}

function startRound() {
    let arena;
    if (config.mode === 'arcade') {
        arena = ARENAS[arcadeStageIndex % ARENAS.length];
    } else if (config.randomArena) {
        arena = ARENAS[Math.floor(Math.random() * ARENAS.length)];
    } else {
        arena = ARENAS[config.arenaIndex % ARENAS.length];
    }

    buildArenaWorld(arena, true);

    // Difficulty scaling in Arcade mode!
    const arcadeDiffs = ['easy', 'normal', 'normal', 'hard', 'expert'];
    const effectiveDifficulty = config.mode === 'arcade'
        ? arcadeDiffs[Math.min(arcadeDiffs.length - 1, arcadeStageIndex)]
        : config.difficulty;

    // Spawn active fighters
    players = [];
    const inputAssignments = computeInputAssignments();

    for (let i = 0; i < 4; i++) {
        const slot = config.slots[i];
        if (slot.role === 'off') continue;

        const sp = SPAWN_POINTS[i];
        const pos = gridToWorld(sp.r, sp.c);
        const charDef = CHARACTERS[i];
        const rig = createCharacterRig(charDef);
        rig.root.position.set(pos.x, 0, pos.z);
        rig.facingAngle = Math.atan2(-pos.x, -pos.z);
        worldGroup.add(rig.root);

        const isHuman = slot.role === 'human';
        players.push({
            index: i,
            charDef,
            isHuman,
            inputBindings: isHuman ? inputAssignments[i] : null,
            ai: isHuman ? null : new BombermanAI(effectiveDifficulty),
            rig,
            alive: true,
            x: pos.x,
            z: pos.z,
            vx: 0,
            vz: 0,
            r: sp.r,
            c: sp.c,
            speedLevel: 1,
            speed: BASE_SPEED,
            bombCapacity: 1,
            bombsActive: 0,
            bombRange: 2, // Classic fun starting range of 2!
            canKick: false,
            hasShield: false,
            invulnTimer: 0,
            portalCooldown: 0,
            stepDustTimer: 0,
            inDanger: false,
            victoryDance: false,
        });
    }

    // Reset round clocks
    roundTimer = ROUND_TIME;
    countdownTimer = 2.6;
    lastCountdownNum = 4;
    roundOverDelay = 0;
    pendingWinnerIndex = -1;
    roundPhase = 'countdown';

    showScreen('playing');
    updateHudAll();
    updateSplitDividers();
    sound.startBgm('battle');
    triggerEventBanner('¡PREPÁRATE!', '#fbbf24', 0.7);
}

// =========================================================================
// SMART 1-4 PLAYER KEYBOARD + MULTI-GAMEPAD ASSIGNMENT
// =========================================================================
function refreshGamepadList() {
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    const found = [];
    for (let i = 0; i < gps.length; i++) {
        if (gps[i] && gps[i].connected) found.push(i);
    }
    const changed = found.join(',') !== connectedGamepadIndices.join(',');
    connectedGamepadIndices = found;
    if (changed) {
        updateGamepadStatusUI();
        if (appScreen === 'setup') renderSetupSlots();
    }
}

function computeInputAssignments() {
    // Returns map: slotIndex -> { keyboards: ['kb1'|'kb2'], gamepads: [gpIndex] }
    const assignments = {};
    const humanIndices = [];
    for (let i = 0; i < 4; i++) {
        if (config.slots[i].role === 'human') humanIndices.push(i);
    }

    // Explicit manual overrides first
    const usedGps = new Set();
    const autoHumans = [];
    for (const idx of humanIndices) {
        const pref = config.slots[idx].input;
        if (pref === 'kb1') {
            assignments[idx] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
        } else if (pref === 'kb2') {
            assignments[idx] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
        } else if (pref.startsWith('gp')) {
            const gNum = Number(pref.slice(2));
            const gpIdx = connectedGamepadIndices[gNum] ?? gNum;
            usedGps.add(gpIdx);
            assignments[idx] = { keyboards: [], gamepads: [gpIdx], label: `Mando ${gNum + 1}` };
        } else {
            autoHumans.push(idx);
        }
    }

    const freeGps = connectedGamepadIndices.filter(g => !usedGps.has(g));
    const H = autoHumans.length;
    const G = freeGps.length;

    if (H === 1) {
        const idx = autoHumans[0];
        const gps = G >= 1 ? [freeGps[0]] : [];
        assignments[idx] = {
            keyboards: ['kb1', 'kb2'],
            gamepads: gps,
            label: G >= 1 ? 'Teclado / Mando 1' : 'WASD o Flechas',
        };
    } else if (H === 2) {
        const [i0, i1] = autoHumans;
        if (G >= 2) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [freeGps[0]], label: 'WASD / Mando 1' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [freeGps[1]], label: 'Flechas / Mando 2' };
        } else if (G === 1) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [freeGps[0]], label: 'WASD / Mando 1' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
        } else {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
        }
    } else if (H === 3) {
        const [i0, i1, i2] = autoHumans;
        if (G >= 3) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [freeGps[0]], label: 'Mando 1 / WASD' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [freeGps[1]], label: 'Mando 2 / Flechas' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[2]], label: 'Mando 3' };
        } else if (G === 2) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [freeGps[0]], label: 'Flechas / Mando 1' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[1]], label: 'Mando 2' };
        } else if (G === 1) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[0]], label: 'Mando 1' };
        } else {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
            assignments[i2] = { keyboards: [], gamepads: [2], label: 'Conecta 1 mando' };
        }
    } else if (H === 4) {
        const [i0, i1, i2, i3] = autoHumans;
        if (G >= 4) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [freeGps[0]], label: 'Mando 1 / WASD' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [freeGps[1]], label: 'Mando 2 / Flechas' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[2]], label: 'Mando 3' };
            assignments[i3] = { keyboards: [], gamepads: [freeGps[3]], label: 'Mando 4' };
        } else if (G === 3) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [freeGps[0]], label: 'Mando 1 / Flechas' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[1]], label: 'Mando 2' };
            assignments[i3] = { keyboards: [], gamepads: [freeGps[2]], label: 'Mando 3' };
        } else if (G === 2) {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[0]], label: 'Mando 1' };
            assignments[i3] = { keyboards: [], gamepads: [freeGps[1]], label: 'Mando 2' };
        } else {
            assignments[i0] = { keyboards: ['kb1'], gamepads: [], label: 'WASD + Espacio' };
            assignments[i1] = { keyboards: ['kb2'], gamepads: [], label: 'Flechas + Enter' };
            assignments[i2] = { keyboards: [], gamepads: [freeGps[0] ?? 2], label: G >= 1 ? 'Mando 1' : 'Conecta mando' };
            assignments[i3] = { keyboards: [], gamepads: [freeGps[1] ?? 3], label: 'Conecta 2º mando' };
        }
    }

    return assignments;
}

function readHumanInput(player, gamepads) {
    const bind = player.inputBindings;
    if (!bind) return { moveX: 0, moveZ: 0, placeBomb: false };

    let moveX = 0;
    let moveZ = 0;
    let placeBomb = false;

    // Keyboard bindings
    for (const kb of bind.keyboards) {
        if (kb === 'kb1') {
            if (keys['KeyW']) moveZ -= 1;
            if (keys['KeyS']) moveZ += 1;
            if (keys['KeyA']) moveX -= 1;
            if (keys['KeyD']) moveX += 1;
            if (keyJustPressed['Space'] || keyJustPressed['KeyE'] || keyJustPressed['ShiftLeft']) {
                placeBomb = true;
            }
        } else if (kb === 'kb2') {
            if (keys['ArrowUp']) moveZ -= 1;
            if (keys['ArrowDown']) moveZ += 1;
            if (keys['ArrowLeft']) moveX -= 1;
            if (keys['ArrowRight']) moveX += 1;
            if (keyJustPressed['Enter'] || keyJustPressed['Numpad0'] || keyJustPressed['ShiftRight']) {
                placeBomb = true;
            }
        }
    }

    // Gamepad bindings
    for (const gpIdx of bind.gamepads) {
        const gp = gamepads[gpIdx];
        if (!gp || !gp.connected) continue;

        const ax = gp.axes[0] || 0;
        const ay = gp.axes[1] || 0;
        if (Math.abs(ax) > GAMEPAD_DEADZONE) moveX = Math.abs(ax) > Math.abs(moveX) ? ax : moveX;
        if (Math.abs(ay) > GAMEPAD_DEADZONE) moveZ = Math.abs(ay) > Math.abs(moveZ) ? ay : moveZ;

        if (gp.buttons[12]?.pressed) moveZ = -1;
        if (gp.buttons[13]?.pressed) moveZ = 1;
        if (gp.buttons[14]?.pressed) moveX = -1;
        if (gp.buttons[15]?.pressed) moveX = 1;

        const bombDown = !!(gp.buttons[0]?.pressed || gp.buttons[1]?.pressed || gp.buttons[2]?.pressed);
        const prev = prevGpButtons[gpIdx] || {};
        if (bombDown && !prev.bomb) {
            placeBomb = true;
        }
    }

    const len = Math.hypot(moveX, moveZ);
    if (len > 1) {
        moveX /= len;
        moveZ /= len;
    }

    return { moveX, moveZ, placeBomb };
}

function rumbleGamepad(player, intensity = 0.5, duration = 160) {
    if (!player?.isHuman || !player.inputBindings) return;
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gpIdx of player.inputBindings.gamepads) {
        const gp = gps[gpIdx];
        if (gp?.vibrationActuator?.playEffect) {
            gp.vibrationActuator.playEffect('dual-rumble', {
                startDelay: 0,
                duration,
                weakMagnitude: intensity * 0.7,
                strongMagnitude: intensity,
            }).catch(() => {});
        }
    }
}

// =========================================================================
// SMOOTH MOVEMENT + CORNER-SLIDING + SPECIAL FLOORS + BOMB KICKING
// =========================================================================
function isSolidAt(r, c, player) {
    if (r < 0 || r >= GRID_H || c < 0 || c >= GRID_W) return true;
    const cell = grid[r][c];
    if (cell !== CELL.EMPTY) return true;

    // Check bombs (passable only if player is currently in passThroughPlayers set)
    for (const b of bombs) {
        if (b.r === r && b.c === c) {
            if (player && b.passThroughPlayers.has(player.index)) return false;
            return true;
        }
    }
    return false;
}

function collidesWithWorld(x, z, player) {
    const r0 = Math.floor((z - PLAYER_RADIUS) / CELL_SIZE + (GRID_H - 1) / 2 + 0.5);
    const r1 = Math.floor((z + PLAYER_RADIUS) / CELL_SIZE + (GRID_H - 1) / 2 + 0.5);
    const c0 = Math.floor((x - PLAYER_RADIUS) / CELL_SIZE + (GRID_W - 1) / 2 + 0.5);
    const c1 = Math.floor((x + PLAYER_RADIUS) / CELL_SIZE + (GRID_W - 1) / 2 + 0.5);

    for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
            if (!isSolidAt(r, c, player)) continue;
            const center = gridToWorld(r, c);
            const half = CELL_SIZE / 2;
            const closestX = Math.max(center.x - half, Math.min(x, center.x + half));
            const closestZ = Math.max(center.z - half, Math.min(z, center.z + half));
            const dx = x - closestX;
            const dz = z - closestZ;
            if (dx * dx + dz * dz < PLAYER_RADIUS * PLAYER_RADIUS - 0.001) {
                return { r, c };
            }
        }
    }
    return null;
}

function tryKickAdjacentBomb(player, dirX, dirZ) {
    if (!player.canKick) return false;
    let dr = 0, dc = 0;
    if (Math.abs(dirX) >= Math.abs(dirZ)) dc = Math.sign(dirX);
    else dr = Math.sign(dirZ);
    if (dr === 0 && dc === 0) return false;

    const targetR = player.r + dr;
    const targetC = player.c + dc;
    const bomb = bombs.find(b => b.r === targetR && b.c === targetC && !b.sliding);
    if (!bomb || bomb.passThroughPlayers.has(player.index)) return false;

    const nextR = targetR + dr;
    const nextC = targetC + dc;
    if (nextR < 0 || nextR >= GRID_H || nextC < 0 || nextC >= GRID_W) return false;
    if (grid[nextR][nextC] !== CELL.EMPTY) return false;
    if (bombs.some(b => b !== bomb && b.r === nextR && b.c === nextC)) return false;

    bomb.sliding = true;
    bomb.slideDr = dr;
    bomb.slideDc = dc;
    bomb.passThroughPlayers.clear();
    triggerCharacterAction(player.rig, 'kick');
    sound.playKick();
    rumbleGamepad(player, 0.25, 80);
    return true;
}

function movePlayerSmooth(player, moveX, moveZ, dt) {
    const fl = floorGrid[player.r]?.[player.c] ?? FLOOR.NORMAL;
    const onIce = fl === FLOOR.ICE;

    // Target velocity from input
    const targetVx = moveX * player.speed;
    const targetVz = moveZ * player.speed;

    // Conveyor belt push force
    let convX = 0, convZ = 0;
    if (fl === FLOOR.CONV_UP) convZ = -CONVEYOR_SPEED;
    else if (fl === FLOOR.CONV_DOWN) convZ = CONVEYOR_SPEED;
    else if (fl === FLOOR.CONV_LEFT) convX = -CONVEYOR_SPEED;
    else if (fl === FLOOR.CONV_RIGHT) convX = CONVEYOR_SPEED;

    if (onIce) {
        // Playful slippery momentum on ice tiles!
        const grip = Math.min(1, dt * 4.2);
        player.vx += (targetVx - player.vx) * grip;
        player.vz += (targetVz - player.vz) * grip;
    } else {
        player.vx = targetVx + convX;
        player.vz = targetVz + convZ;
    }

    const stepX = player.vx * dt;
    const stepZ = player.vz * dt;

    // --- X Axis Move + Corner-Sliding Assist ---
    if (Math.abs(stepX) > 0.0001) {
        const hit = collidesWithWorld(player.x + stepX, player.z, player);
        if (!hit) {
            player.x += stepX;
        } else {
            // Try kicking if we walked into a bomb!
            if (Math.abs(moveX) > 0.3) tryKickAdjacentBomb(player, moveX, 0);
            // Corner-sliding assist along Z if slightly misaligned with open lane
            const tileCenter = gridToWorld(player.r, player.c);
            const offsetZ = player.z - tileCenter.z;
            const slideDir = Math.abs(offsetZ) > 0.04 ? -Math.sign(offsetZ) : 0;
            if (slideDir !== 0 && !isSolidAt(player.r, player.c + Math.sign(stepX), player)) {
                const assist = slideDir * Math.min(Math.abs(offsetZ), player.speed * dt * 0.92);
                if (!collidesWithWorld(player.x, player.z + assist, player)) {
                    player.z += assist;
                }
            } else if (onIce) {
                player.vx = 0;
            }
        }
    }

    // --- Z Axis Move + Corner-Sliding Assist ---
    if (Math.abs(stepZ) > 0.0001) {
        const hit = collidesWithWorld(player.x, player.z + stepZ, player);
        if (!hit) {
            player.z += stepZ;
        } else {
            if (Math.abs(moveZ) > 0.3) tryKickAdjacentBomb(player, 0, moveZ);
            const tileCenter = gridToWorld(player.r, player.c);
            const offsetX = player.x - tileCenter.x;
            const slideDir = Math.abs(offsetX) > 0.04 ? -Math.sign(offsetX) : 0;
            if (slideDir !== 0 && !isSolidAt(player.r + Math.sign(stepZ), player.c, player)) {
                const assist = slideDir * Math.min(Math.abs(offsetX), player.speed * dt * 0.92);
                if (!collidesWithWorld(player.x + assist, player.z, player)) {
                    player.x += assist;
                }
            } else if (onIce) {
                player.vz = 0;
            }
        }
    }

    // Update discrete grid coords
    const gp = worldToGrid(player.x, player.z);
    player.r = gp.r;
    player.c = gp.c;
    player.rig.root.position.set(player.x, 0, player.z);

    // Update bomb pass-through: keep pass-through until player circle COMPLETELY clears the bomb cell AABB!
    const half = CELL_SIZE / 2;
    const clearDistSq = (PLAYER_RADIUS + 0.04) * (PLAYER_RADIUS + 0.04);
    for (const b of bombs) {
        if (!b.passThroughPlayers.has(player.index)) continue;
        const bPos = gridToWorld(b.r, b.c);
        const closestX = Math.max(bPos.x - half, Math.min(player.x, bPos.x + half));
        const closestZ = Math.max(bPos.z - half, Math.min(player.z, bPos.z + half));
        const dx = player.x - closestX;
        const dz = player.z - closestZ;
        if (dx * dx + dz * dz >= clearDistSq) {
            b.passThroughPlayers.delete(player.index);
        }
    }

    // Running footstep dust puffs!
    const actualSpeed = Math.hypot(player.vx, player.vz);
    if (actualSpeed > 2.2) {
        player.stepDustTimer -= dt;
        if (player.stepDustTimer <= 0) {
            player.stepDustTimer = Math.max(0.11, 0.24 - player.speedLevel * 0.02);
            spawnDustPuff(player.x, player.z, onIce ? 0xe0f2fe : 0xe2e8f0);
        }
    }

    // Warp Portal Check!
    if (player.portalCooldown > 0) {
        player.portalCooldown -= dt;
    } else {
        const curFl = floorGrid[player.r]?.[player.c];
        if (curFl >= FLOOR.PORTAL_A && curFl <= FLOOR.PORTAL_D) {
            const tilePos = gridToWorld(player.r, player.c);
            if (Math.hypot(player.x - tilePos.x, player.z - tilePos.z) < 0.52) {
                teleportEntity(player, player.r, player.c, true);
            }
        }
    }

    // Power-up Pickup Check!
    const puKey = `${player.r}_${player.c}`;
    if (powerups.has(puKey)) {
        const tilePos = gridToWorld(player.r, player.c);
        if (Math.hypot(player.x - tilePos.x, player.z - tilePos.z) < 0.92) {
            collectPowerup(player, puKey);
        }
    }
}

function findPairedPortal(r, c) {
    for (const [a, b] of portalPairs) {
        if (a.r === r && a.c === c) return b;
        if (b.r === r && b.c === c) return a;
    }
    return null;
}

function teleportEntity(entity, r, c, isPlayer) {
    const dest = findPairedPortal(r, c);
    if (!dest) return;
    if (grid[dest.r][dest.c] !== CELL.EMPTY) return;

    const fromPos = gridToWorld(r, c);
    const toPos = gridToWorld(dest.r, dest.c);
    spawnSparkBurst(fromPos.x, 0.8, fromPos.z, 0x22d3ee, 10);
    spawnSparkBurst(toPos.x, 0.8, toPos.z, 0xc084fc, 12);

    entity.r = dest.r;
    entity.c = dest.c;
    entity.x = toPos.x;
    entity.z = toPos.z;
    if (isPlayer) {
        entity.portalCooldown = 1.6;
        entity.rig.root.position.set(toPos.x, 0, toPos.z);
        sound.playTeleport();
        rumbleGamepad(entity, 0.3, 90);
    } else {
        entity.visual.group.position.set(toPos.x, 0, toPos.z);
        entity.portalCooldown = 0.8;
        sound.playTeleport();
    }
}

// =========================================================================
// BOMBS, EXPLOSIONS, CHAIN REACTIONS & POWER-UPS
// =========================================================================
function placeBomb(player) {
    if (!player.alive || player.bombsActive >= player.bombCapacity) return;
    const r = player.r;
    const c = player.c;
    if (grid[r][c] !== CELL.EMPTY) return;
    if (bombs.some(b => b.r === r && b.c === c)) return;

    const pos = gridToWorld(r, c);
    const visual = createBombVisual(player.charDef.uiColor);
    visual.group.position.set(pos.x, 0, pos.z);
    worldGroup.add(visual.group);

    // Everyone currently overlapping this bomb tile's collision AABB can smoothly step off it
    const passSet = new Set();
    const half = CELL_SIZE / 2;
    const overlapDistSq = (PLAYER_RADIUS + 0.08) * (PLAYER_RADIUS + 0.08);
    for (const p of players) {
        if (!p.alive) continue;
        const closestX = Math.max(pos.x - half, Math.min(p.x, pos.x + half));
        const closestZ = Math.max(pos.z - half, Math.min(p.z, pos.z + half));
        const dx = p.x - closestX;
        const dz = p.z - closestZ;
        if (dx * dx + dz * dz < overlapDistSq) {
            passSet.add(p.index);
        }
    }

    bombs.push({
        r,
        c,
        x: pos.x,
        z: pos.z,
        timer: BOMB_FUSE,
        maxTimer: BOMB_FUSE,
        range: player.bombRange,
        owner: player,
        ownerIndex: player.index,
        visual,
        passThroughPlayers: passSet,
        sliding: false,
        slideDr: 0,
        slideDc: 0,
        portalCooldown: 0,
        chainDepth: 0,
    });

    player.bombsActive++;
    triggerCharacterAction(player.rig, 'place');
    sound.playPlaceBomb();
    updateHudAll();
}

function updateBombs(dt) {
    for (let i = bombs.length - 1; i >= 0; i--) {
        const b = bombs[i];
        b.timer -= dt;
        if (b.portalCooldown > 0) b.portalCooldown -= dt;

        // Kicked bomb sliding OR Conveyor Belt pushing!
        let velX = 0, velZ = 0;
        if (b.sliding) {
            velX = b.slideDc * KICK_SPEED;
            velZ = b.slideDr * KICK_SPEED;
            const nx = b.x + velX * dt;
            const nz = b.z + velZ * dt;

            const lookX = nx + Math.sign(velX) * (CELL_SIZE * 0.44);
            const lookZ = nz + Math.sign(velZ) * (CELL_SIZE * 0.44);
            const ahead = worldToGrid(lookX, lookZ);

            const blockedByWall = grid[ahead.r]?.[ahead.c] !== CELL.EMPTY;
            const blockedByBomb = bombs.some(ob => ob !== b && ob.r === ahead.r && ob.c === ahead.c);
            const blockedByPlayer = players.some(
                p => p.alive && !b.passThroughPlayers.has(p.index) &&
                    Math.hypot(p.x - nx, p.z - nz) < CELL_SIZE * 0.56
            );

            if (blockedByWall || blockedByBomb || blockedByPlayer) {
                b.sliding = false;
                b.slideDr = 0;
                b.slideDc = 0;
                const snap = gridToWorld(b.r, b.c);
                b.x = snap.x;
                b.z = snap.z;
            } else {
                b.x = nx;
                b.z = nz;
                const g = worldToGrid(b.x, b.z);
                b.r = g.r;
                b.c = g.c;
            }
        } else {
            // Conveyor belts gently carry resting bombs too!
            const fl = floorGrid[b.r]?.[b.c];
            let cdr = 0, cdc = 0;
            if (fl === FLOOR.CONV_UP) cdr = -1;
            else if (fl === FLOOR.CONV_DOWN) cdr = 1;
            else if (fl === FLOOR.CONV_LEFT) cdc = -1;
            else if (fl === FLOOR.CONV_RIGHT) cdc = 1;

            if (cdr !== 0 || cdc !== 0) {
                const nr = b.r + cdr;
                const nc = b.c + cdc;
                const clear = grid[nr]?.[nc] === CELL.EMPTY &&
                    !bombs.some(ob => ob !== b && ob.r === nr && ob.c === nc);
                if (clear) {
                    velX = cdc * CONVEYOR_SPEED;
                    velZ = cdr * CONVEYOR_SPEED;
                    b.x += velX * dt;
                    b.z += velZ * dt;
                    const g = worldToGrid(b.x, b.z);
                    b.r = g.r;
                    b.c = g.c;
                }
            }
        }

        // Portal teleport for sliding bombs!
        if (b.sliding && b.portalCooldown <= 0) {
            const fl = floorGrid[b.r]?.[b.c];
            if (fl >= FLOOR.PORTAL_A && fl <= FLOOR.PORTAL_D) {
                const tp = gridToWorld(b.r, b.c);
                if (Math.hypot(b.x - tp.x, b.z - tp.z) < 0.35) {
                    teleportEntity(b, b.r, b.c, false);
                }
            }
        }

        b.visual.group.position.set(b.x, 0, b.z);
        updateBombVisual(b.visual, b.timer, b.maxTimer, totalTime, dt, { x: velX, z: velZ });

        // Fuse spark particles
        if (Math.random() < 0.35) {
            spawnSparkBurst(b.x + 0.18, 1.65, b.z, 0xfef08a, 1);
        }

        if (b.timer <= 0) {
            bombs.splice(i, 1);
            detonateBomb(b);
        }
    }
}

function detonateBomb(bomb) {
    worldGroup.remove(bomb.visual.group);
    if (bomb.owner) {
        bomb.owner.bombsActive = Math.max(0, bomb.owner.bombsActive - 1);
    }

    const origin = gridToWorld(bomb.r, bomb.c);
    sound.playExplosion(bomb.chainDepth);
    cameraShake = Math.min(0.65, cameraShake + 0.24 + bomb.chainDepth * 0.06);

    // Dynamic warm flash point light!
    const flashLight = new THREE.PointLight(0xff7a18, 8.5, CELL_SIZE * (bomb.range + 3.5));
    flashLight.position.set(origin.x, 1.8, origin.z);
    worldGroup.add(flashLight);
    blastLights.push({ light: flashLight, timer: 0.32, maxTimer: 0.32 });

    // Haptic rumble for nearby human players
    for (const p of players) {
        if (!p.isHuman || !p.alive) continue;
        const d = Math.hypot(p.x - origin.x, p.z - origin.z);
        if (d < CELL_SIZE * 5) {
            rumbleGamepad(p, Math.max(0.25, 0.75 * (1 - d / (CELL_SIZE * 5))), 180);
        }
    }

    const dirs = [
        { dr: 0, dc: 0, single: true },
        { dr: -1, dc: 0 },
        { dr: 1, dc: 0 },
        { dr: 0, dc: -1 },
        { dr: 0, dc: 1 },
    ];

    let cratesBrokenThisBlast = 0;

    for (const d of dirs) {
        const maxStep = d.single ? 0 : bomb.range;
        const startStep = d.single ? 0 : 1;

        for (let step = startStep; step <= maxStep; step++) {
            const nr = bomb.r + d.dr * step;
            const nc = bomb.c + d.dc * step;
            if (nr < 0 || nr >= GRID_H || nc < 0 || nc >= GRID_W) break;

            const cell = grid[nr][nc];
            if (cell === CELL.HARD || cell === CELL.SUDDEN) break;

            // Spawn volumetric flame cell!
            spawnFlameCell(nr, nc, bomb.ownerIndex);

            // Destroy soft crate (and stop ray)
            if (cell === CELL.SOFT) {
                destroySoftBlock(nr, nc, bomb.ownerIndex);
                cratesBrokenThisBlast++;
                break;
            }

            // Destroy unprotected power-up on ground
            const puKey = `${nr}_${nc}`;
            if (powerups.has(puKey)) {
                removePowerup(puKey, true);
            }

            // Trigger cascading chain reaction on any other bomb in blast ray!
            for (const other of bombs) {
                if (other.r === nr && other.c === nc && other.timer > CHAIN_DELAY) {
                    other.timer = CHAIN_DELAY;
                    other.chainDepth = bomb.chainDepth + 1;
                }
            }
        }
    }

    if (cratesBrokenThisBlast > 0) sound.playCrateBreak();
    updateHudAll();
}

function spawnFlameCell(r, c, ownerIndex) {
    const pos = gridToWorld(r, c);
    const group = new THREE.Group();
    group.position.set(pos.x, 0.56, pos.z);

    const outerMat = new THREE.MeshBasicMaterial({
        color: 0xff5a1f,
        transparent: true,
        opacity: 0.88,
    });
    const coreMat = new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.96,
    });

    const outer = new THREE.Mesh(fxGeo.flameOuter, outerMat);
    const core = new THREE.Mesh(fxGeo.flameCore, coreMat);
    group.add(outer, core);
    group.scale.set(0.2, 0.2, 0.2);
    worldGroup.add(group);

    flames.push({
        r,
        c,
        ownerIndex,
        group,
        outerMat,
        coreMat,
        timer: FLAME_DURATION,
        maxTimer: FLAME_DURATION,
    });

    // Brief dark scorch mark fading on the floor
    const scorchMat = new THREE.MeshBasicMaterial({
        color: 0x0f0a0a,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
    });
    const scorch = new THREE.Mesh(fxGeo.scorch, scorchMat);
    scorch.rotation.x = -Math.PI / 2;
    scorch.position.set(pos.x, 0.025, pos.z);
    worldGroup.add(scorch);
    scorchMarks.push({ mesh: scorch, mat: scorchMat, timer: 2.2, maxTimer: 2.2 });

    // Glowing fire sparks
    spawnSparkBurst(pos.x, 0.7, pos.z, 0xfb923c, 3);
}

function destroySoftBlock(r, c, ownerIndex) {
    const key = `${r}_${c}`;
    grid[r][c] = CELL.EMPTY;
    const entry = blockMeshes.get(key);
    if (entry) {
        worldGroup.remove(entry.mesh);
        blockMeshes.delete(key);
    }

    if (ownerIndex >= 0 && matchStats[ownerIndex]) {
        matchStats[ownerIndex].crates++;
        matchStats[ownerIndex].score += 10;
    }

    // Burst of tumbling themed crate debris!
    const pos = gridToWorld(r, c);
    for (let i = 0; i < 10; i++) {
        const size = 0.22 + Math.random() * 0.22;
        const mat = new THREE.MeshStandardMaterial({
            color: currentArena.debrisColor,
            roughness: 0.7,
        });
        const mesh = new THREE.Mesh(fxGeo.box, mat);
        mesh.scale.setScalar(size);
        mesh.position.set(
            pos.x + (Math.random() - 0.5) * 1.1,
            0.4 + Math.random() * 0.9,
            pos.z + (Math.random() - 0.5) * 1.1
        );
        worldGroup.add(mesh);
        particles.push({
            mesh,
            vx: (Math.random() - 0.5) * 7.5,
            vy: 3.5 + Math.random() * 5.0,
            vz: (Math.random() - 0.5) * 7.5,
            rotSpeed: (Math.random() - 0.5) * 14,
            gravity: 16,
            timer: 0.7 + Math.random() * 0.4,
            maxTimer: 1.0,
        });
    }

    // Spawn Power-up roll!
    if (Math.random() < currentArena.powerupChance) {
        spawnPowerup(r, c);
    }
}

function spawnPowerup(r, c) {
    const key = `${r}_${c}`;
    if (powerups.has(key)) return;

    const roll = Math.random();
    let type = POWERUP.FIRE;
    if (roll < 0.26) type = POWERUP.BOMB;
    else if (roll < 0.52) type = POWERUP.FIRE;
    else if (roll < 0.74) type = POWERUP.SPEED;
    else if (roll < 0.88) type = POWERUP.KICK;
    else type = POWERUP.SHIELD;

    const pos = gridToWorld(r, c);
    const visual = createPowerupVisual(type, texCache.powerups[type]);
    visual.group.position.set(pos.x, 0, pos.z);
    worldGroup.add(visual.group);

    powerups.set(key, { r, c, type, visual });
}

function removePowerup(key, burned = false) {
    const pu = powerups.get(key);
    if (!pu) return;
    if (burned) {
        const pos = gridToWorld(pu.r, pu.c);
        spawnSparkBurst(pos.x, 0.8, pos.z, 0xfef08a, 8);
    }
    worldGroup.remove(pu.visual.group);
    powerups.delete(key);
}

function collectPowerup(player, key) {
    const pu = powerups.get(key);
    if (!pu) return;

    const labels = {
        [POWERUP.BOMB]: '+1 BOMBA',
        [POWERUP.FIRE]: '+1 FUEGO',
        [POWERUP.SPEED]: '+VELOCIDAD',
        [POWERUP.KICK]: '¡PATADA!',
        [POWERUP.SHIELD]: '¡ESCUDO!',
    };

    switch (pu.type) {
        case POWERUP.BOMB:
            player.bombCapacity = Math.min(7, player.bombCapacity + 1);
            break;
        case POWERUP.FIRE:
            player.bombRange = Math.min(8, player.bombRange + 1);
            break;
        case POWERUP.SPEED:
            player.speedLevel = Math.min(MAX_SPEED_LEVEL, player.speedLevel + 1);
            player.speed = BASE_SPEED + (player.speedLevel - 1) * SPEED_STEP;
            break;
        case POWERUP.KICK:
            player.canKick = true;
            break;
        case POWERUP.SHIELD:
            player.hasShield = true;
            break;
    }

    matchStats[player.index].powerups++;
    matchStats[player.index].score += 35;

    const pos = gridToWorld(pu.r, pu.c);
    spawnSparkBurst(pos.x, 0.9, pos.z, player.charDef.uiColor, 14);
    removePowerup(key, false);

    triggerCharacterAction(player.rig, 'pickup');
    sound.playPowerup(pu.type);
    rumbleGamepad(player, 0.22, 70);
    showFloatingToast(`${player.charDef.name}: ${labels[pu.type]}`, player.charDef.uiColor);
    updateHudAll();
}

// =========================================================================
// FLAMES, PLAYER DAMAGE, SUDDEN DEATH & PARTICLES
// =========================================================================
function updateFlames(dt) {
    activeFlameMap.clear();
    for (let i = flames.length - 1; i >= 0; i--) {
        const f = flames[i];
        f.timer -= dt;
        if (f.timer <= 0) {
            worldGroup.remove(f.group);
            flames.splice(i, 1);
            continue;
        }
        const key = `${f.r}_${f.c}`;
        activeFlameMap.set(key, Math.max(activeFlameMap.get(key) || 0, f.timer));

        // Elastic pop-in and crisp fade-out
        const t = 1 - f.timer / f.maxTimer; // 0 -> 1
        const s = t < 0.18 ? 0.35 + (t / 0.18) * 0.78 : Math.max(0.05, 1.13 - ((t - 0.18) / 0.82) * 0.95);
        f.group.scale.set(s, s * (1 + Math.sin(totalTime * 30 + i) * 0.12), s);
        f.outerMat.opacity = Math.max(0, (1 - t) * 0.9);
        f.coreMat.opacity = Math.max(0, (1 - t) * 1.0);

        // Hit players standing inside this flame tile!
        for (const p of players) {
            if (!p.alive || p.invulnTimer > 0) continue;
            if (p.r === f.r && p.c === f.c) {
                damagePlayer(p, f.ownerIndex);
            }
        }
    }
}

function damagePlayer(player, attackerIndex) {
    if (!player.alive || player.invulnTimer > 0) return;

    // Shield absorbs 1 lethal hit!
    if (player.hasShield) {
        player.hasShield = false;
        player.invulnTimer = 1.65;
        spawnSparkBurst(player.x, 1.0, player.z, 0x22d3ee, 20);
        sound.playShieldHit();
        rumbleGamepad(player, 0.55, 180);
        showFloatingToast(`${player.charDef.name}: ¡ESCUDO ROTO!`, '#22d3ee');
        updateHudAll();
        return;
    }

    player.alive = false;
    player.rig.koProgress = 0;
    spawnSparkBurst(player.x, 1.0, player.z, player.charDef.uiColor, 24);
    sound.playPlayerKO();
    rumbleGamepad(player, 0.95, 360);
    cameraShake = Math.min(0.7, cameraShake + 0.3);

    if (attackerIndex >= 0 && attackerIndex !== player.index && matchStats[attackerIndex]) {
        matchStats[attackerIndex].kills++;
        matchStats[attackerIndex].score += 150;
    }

    showFloatingToast(`💥 ¡${player.charDef.name} ELIMINADO!`, '#f87171');
    updateHudAll();
}

function updateSuddenDeath(dt) {
    if (!suddenActive && roundTimer <= SUDDEN_DEATH_TIME) {
        suddenActive = true;
        suddenTimer = 0.4;
        sound.playSuddenDeathWarning();
        sound.startBgm('hurry');
        triggerEventBanner('⚠️ ¡MUERTE SÚBITA! ⚠️', '#ef4444', 1.8);
    }

    if (suddenActive && suddenIndex < SUDDEN_SPIRAL.length) {
        suddenTimer -= dt;
        if (suddenTimer <= 0) {
            suddenTimer = SUDDEN_DROP_INTERVAL;
            const target = SUDDEN_SPIRAL[suddenIndex++];
            if (grid[target.r][target.c] !== CELL.HARD && grid[target.r][target.c] !== CELL.SUDDEN) {
                spawnFallingSuddenBlock(target.r, target.c);
            }
        }
    }

    // Animate falling blocks
    for (let i = fallingBlocks.length - 1; i >= 0; i--) {
        const fb = fallingBlocks[i];
        fb.timer -= dt;
        const progress = 1 - Math.max(0, fb.timer / SUDDEN_FALL_TIME);
        const ease = progress * progress * progress;
        fb.mesh.position.y = (1 - ease) * 14 + BLOCK_HEIGHT / 2;
        const pulse = 0.75 + Math.sin(totalTime * 22) * 0.2;
        fb.telegraph.scale.setScalar(pulse);

        if (fb.timer <= 0) {
            // Impact!
            worldGroup.remove(fb.telegraph);
            fb.mesh.position.y = BLOCK_HEIGHT / 2;

            // Remove any crate, powerup, or bomb on this cell
            const key = `${fb.r}_${fb.c}`;
            const oldBlock = blockMeshes.get(key);
            if (oldBlock) worldGroup.remove(oldBlock.mesh);
            blockMeshes.set(key, { mesh: fb.mesh, isHard: true, baseY: BLOCK_HEIGHT / 2, popped: true });
            grid[fb.r][fb.c] = CELL.SUDDEN;

            if (powerups.has(key)) removePowerup(key, true);
            for (let bi = bombs.length - 1; bi >= 0; bi--) {
                if (bombs[bi].r === fb.r && bombs[bi].c === fb.c) {
                    const b = bombs.splice(bi, 1)[0];
                    worldGroup.remove(b.visual.group);
                    if (b.owner) b.owner.bombsActive = Math.max(0, b.owner.bombsActive - 1);
                }
            }
            // Squash any player still standing there!
            for (const p of players) {
                if (p.alive && p.r === fb.r && p.c === fb.c) {
                    p.hasShield = false;
                    p.invulnTimer = 0;
                    damagePlayer(p, -1);
                }
            }

            sound.playBlockDrop();
            cameraShake = Math.min(0.45, cameraShake + 0.14);
            fallingBlocks.splice(i, 1);
        }
    }
}

function spawnFallingSuddenBlock(r, c) {
    const pos = gridToWorld(r, c);
    const mat = new THREE.MeshStandardMaterial({
        map: texCache.sudden,
        roughness: 0.35,
        metalness: 0.55,
    });
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(CELL_SIZE * 0.96, BLOCK_HEIGHT, CELL_SIZE * 0.96),
        mat
    );
    mesh.position.set(pos.x, 14.5, pos.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    worldGroup.add(mesh);

    const teleMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
    });
    const telegraph = new THREE.Mesh(fxGeo.ring, teleMat);
    telegraph.rotation.x = -Math.PI / 2;
    telegraph.position.set(pos.x, 0.05, pos.z);
    worldGroup.add(telegraph);

    fallingBlocks.push({ r, c, mesh, telegraph, timer: SUDDEN_FALL_TIME });
}

function spawnDustPuff(x, z, color) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 });
    const mesh = new THREE.Mesh(fxGeo.box, mat);
    mesh.scale.setScalar(0.2);
    mesh.position.set(x + (Math.random() - 0.5) * 0.3, 0.12, z + (Math.random() - 0.5) * 0.3);
    worldGroup.add(mesh);
    particles.push({
        mesh,
        mat,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 0.7 + Math.random() * 0.6,
        vz: (Math.random() - 0.5) * 0.9,
        rotSpeed: 4,
        gravity: 0.5,
        timer: 0.32,
        maxTimer: 0.32,
    });
}

function spawnSparkBurst(x, y, z, color, count = 10) {
    for (let i = 0; i < count; i++) {
        const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
        const mesh = new THREE.Mesh(fxGeo.box, mat);
        mesh.scale.setScalar(0.14 + Math.random() * 0.1);
        mesh.position.set(x, y, z);
        worldGroup.add(mesh);
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.0 + Math.random() * 5.2;
        particles.push({
            mesh,
            mat,
            vx: Math.cos(ang) * spd,
            vy: 2.2 + Math.random() * 4.5,
            vz: Math.sin(ang) * spd,
            rotSpeed: (Math.random() - 0.5) * 16,
            gravity: 11,
            timer: 0.35 + Math.random() * 0.32,
            maxTimer: 0.65,
        });
    }
}

function spawnVictoryConfetti() {
    const colors = [0x3b82f6, 0xef4444, 0x10b981, 0xfacc15, 0xa855f7, 0x38bdf8, 0xf472b6];
    for (let i = 0; i < 65; i++) {
        const mat = new THREE.MeshBasicMaterial({
            color: colors[i % colors.length],
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.95,
        });
        const mesh = new THREE.Mesh(fxGeo.confetti, mat);
        mesh.position.set((Math.random() - 0.5) * 20, 8 + Math.random() * 10, (Math.random() - 0.5) * 16);
        worldGroup.add(mesh);
        particles.push({
            mesh,
            mat,
            vx: (Math.random() - 0.5) * 2.5,
            vy: -1.5 - Math.random() * 2.0,
            vz: (Math.random() - 0.5) * 2.5,
            rotSpeed: (Math.random() - 0.5) * 10,
            gravity: 0.4,
            timer: 3.5 + Math.random() * 2.0,
            maxTimer: 5.5,
        });
    }
}

function updateEffects(dt) {
    // Animate crate pop-in waves at round start
    for (const entry of blockMeshes.values()) {
        if (entry.popped) continue;
        if (entry.spawnDelay > 0) {
            entry.spawnDelay -= dt;
        } else {
            const s = Math.min(1, entry.mesh.scale.x + dt * 6.5);
            const bounce = s < 1 ? s + Math.sin(s * Math.PI) * 0.16 : 1;
            entry.mesh.scale.set(bounce, bounce, bounce);
            if (s >= 1) entry.popped = true;
        }
    }

    // Scroll conveyor belt textures & spin portals!
    for (const tex of conveyorTextures) {
        tex.offset.y = (tex.offset.y - dt * 1.6) % 1;
    }
    for (const disk of portalMeshes) {
        disk.rotation.z -= dt * 2.4;
    }

    // Power-ups bobbing & spinning
    for (const pu of powerups.values()) {
        updatePowerupVisual(pu.visual, totalTime);
    }

    // Dynamic blast flash lights
    for (let i = blastLights.length - 1; i >= 0; i--) {
        const bl = blastLights[i];
        bl.timer -= dt;
        if (bl.timer <= 0) {
            worldGroup.remove(bl.light);
            blastLights.splice(i, 1);
        } else {
            bl.light.intensity = (bl.timer / bl.maxTimer) * 8.5;
        }
    }

    // Scorch marks fade
    for (let i = scorchMarks.length - 1; i >= 0; i--) {
        const sm = scorchMarks[i];
        sm.timer -= dt;
        if (sm.timer <= 0) {
            worldGroup.remove(sm.mesh);
            scorchMarks.splice(i, 1);
        } else {
            sm.mat.opacity = (sm.timer / sm.maxTimer) * 0.42;
        }
    }

    // Debris & sparks
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.timer -= dt;
        if (p.timer <= 0) {
            worldGroup.remove(p.mesh);
            particles.splice(i, 1);
            continue;
        }
        p.vy -= p.gravity * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        if (p.mesh.position.y < 0.12 && p.gravity > 2) {
            p.mesh.position.y = 0.12;
            p.vy *= -0.35;
            p.vx *= 0.72;
            p.vz *= 0.72;
        }
        p.mesh.rotation.x += p.rotSpeed * dt;
        p.mesh.rotation.y += p.rotSpeed * 0.7 * dt;
        if (p.mat && p.mat.transparent) {
            p.mat.opacity = Math.max(0, p.timer / p.maxTimer);
        }
    }

    cameraShake = Math.max(0, cameraShake - dt * 1.9);
    updateArenaScenery(scenery, dt, totalTime);
}

// =========================================================================
// WIN / ROUND END EVALUATION
// =========================================================================
function checkRoundEnd(dt) {
    const alive = players.filter(p => p.alive);

    // In Arcade mode: humans are a team vs AI!
    if (config.mode === 'arcade') {
        const aliveHumans = alive.filter(p => p.isHuman);
        const aliveAI = alive.filter(p => !p.isHuman);
        if (aliveHumans.length === 0 || aliveAI.length === 0) {
            if (roundPhase === 'active') {
                roundPhase = 'roundover';
                roundOverDelay = 1.65;
                if (aliveHumans.length > 0) {
                    aliveHumans.forEach(h => {
                        h.victoryDance = true;
                        matchStats[h.index].score += 300;
                    });
                    pendingWinnerIndex = aliveHumans[0].index;
                    sound.stopBgm();
                    sound.playVictory();
                    spawnVictoryConfetti();
                    triggerEventBanner('¡PANTALLA SUPERADA!', '#4ade80', 1.6);
                } else {
                    pendingWinnerIndex = -2; // Arcade defeat
                    sound.stopBgm();
                    sound.playDraw();
                    triggerEventBanner('¡DERROTA!', '#f87171', 1.6);
                }
            }
        }
    } else {
        // Battle Mode: last fighter standing (or draw)!
        if (alive.length <= 1) {
            if (roundPhase === 'active') {
                roundPhase = 'roundover';
                roundOverDelay = 1.75;
                sound.stopBgm();
                if (alive.length === 1) {
                    const w = alive[0];
                    w.victoryDance = true;
                    pendingWinnerIndex = w.index;
                    matchWins[w.index]++;
                    matchStats[w.index].score += 250;
                    sound.playVictory();
                    spawnVictoryConfetti();
                    triggerEventBanner(`¡${w.charDef.name.toUpperCase()} GANA!`, w.charDef.uiColor, 1.7);
                } else {
                    pendingWinnerIndex = -1;
                    sound.playDraw();
                    triggerEventBanner('¡EMPATE EXPLOSIVO!', '#fbbf24', 1.7);
                }
                updateHudAll();
            }
        }
    }

    if (roundPhase === 'roundover') {
        roundOverDelay -= dt;
        if (roundOverDelay <= 0) {
            showResultScreen();
        }
    }
}

// =========================================================================
// MAIN LOOP (UPDATE + FULL-ARENA / 1-4P SPLIT-SCREEN RENDERING)
// =========================================================================
function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    totalTime += dt;

    refreshGamepadList();
    const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];

    // Check Gamepad Pause / Confirm buttons
    handleGamepadSystemButtons(gamepads);

    if (appScreen === 'playing') {
        updateGameplay(dt, gamepads);
    } else if (appScreen === 'title' || appScreen === 'setup') {
        updateEffects(dt);
        // Cute idle dance on menu preview
        for (const p of players) {
            updateCharacterAnim(p.rig, dt, totalTime + p.index * 0.9, {
                speed: 0,
                alive: true,
                victory: appScreen === 'title',
            });
        }
    } else if (appScreen === 'result') {
        updateEffects(dt);
        for (const p of players) {
            updateCharacterAnim(p.rig, dt, totalTime, {
                speed: 0,
                alive: p.alive,
                victory: p.victoryDance,
            });
        }
    }

    // Save previous gamepad button state & clear single-frame key edges
    snapshotGamepadButtons(gamepads);
    for (const k in keyJustPressed) keyJustPressed[k] = false;

    renderScene();
}

function updateGameplay(dt, gamepads) {
    updateEffects(dt);

    // Countdown 3 - 2 - 1 - ¡BOOM!
    if (roundPhase === 'countdown') {
        countdownTimer -= dt;
        const num = Math.ceil(countdownTimer);
        if (num < lastCountdownNum && num >= 1 && num <= 3) {
            lastCountdownNum = num;
            sound.playCountdown(false);
            triggerEventBanner(String(num), '#fbbf24', 0.65);
        }
        for (const p of players) {
            updateCharacterAnim(p.rig, dt, totalTime, { speed: 0, alive: true, hasShield: p.hasShield });
        }
        if (countdownTimer <= 0) {
            roundPhase = 'active';
            sound.playCountdown(true);
            triggerEventBanner('¡BOOM!', '#f97316', 0.75);
        }
        return;
    }

    if (roundPhase === 'active') {
        roundTimer = Math.max(0, roundTimer - dt);
        updateTimerUI();
        updateSuddenDeath(dt);
    }

    // Build shared world snapshot for AI & danger face reactions
    const aiState = {
        grid,
        floorGrid,
        bombs,
        activeFlames: activeFlameMap,
        powerups,
        players,
        suddenActive,
        suddenUpcoming: [
            ...fallingBlocks.map(fb => ({ r: fb.r, c: fb.c, eta: fb.timer })),
            ...(suddenActive && suddenIndex < SUDDEN_SPIRAL.length
                ? [{ r: SUDDEN_SPIRAL[suddenIndex].r, c: SUDDEN_SPIRAL[suddenIndex].c, eta: suddenTimer + SUDDEN_FALL_TIME }]
                : []),
        ],
    };
    const globalDanger = buildDangerMap(aiState);

    // Update all players (Human + AI)
    for (const p of players) {
        if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);

        if (!p.alive) {
            updateCharacterAnim(p.rig, dt, totalTime, { alive: false });
            continue;
        }

        let input = { moveX: 0, moveZ: 0, placeBomb: false };
        if (roundPhase === 'active') {
            if (p.isHuman) {
                input = readHumanInput(p, gamepads);
            } else if (p.ai) {
                input = p.ai.update(p, aiState, dt);
            }

            // Place bomb BEFORE stepping so bombs always drop on the exact tile evaluated!
            if (input.placeBomb) placeBomb(p);
            movePlayerSmooth(p, input.moveX, input.moveZ, dt);
        }

        const inDanger = globalDanger[p.r]?.[p.c] < 1.35;
        updateCharacterAnim(p.rig, dt, totalTime, {
            speed: roundPhase === 'active' ? Math.hypot(p.vx, p.vz) : 0,
            maxSpeed: p.speed,
            dirX: input.moveX || p.vx,
            dirZ: input.moveZ || p.vz,
            inDanger,
            hasShield: p.hasShield,
            invulnTimer: p.invulnTimer,
            alive: true,
            victory: p.victoryDance,
        });
    }

    updateBombs(dt);
    updateFlames(dt);
    checkRoundEnd(dt);
}

// =========================================================================
// CAMERA SYSTEM (ARENA 3D & 1P/2P/3P/4P SPLIT-SCREEN)
// =========================================================================
function positionArenaCamera(cam, aspect, orbitMenu = false) {
    cam.aspect = aspect;
    cam.updateProjectionMatrix();

    if (orbitMenu) {
        const ang = totalTime * 0.22;
        cam.position.set(Math.sin(ang) * 28, 21.5 + Math.sin(totalTime * 0.4) * 1.2, Math.cos(ang) * 28);
        cam.lookAt(0, -0.8, 0);
        return;
    }

    // Dynamically fit entire 15x13 board cleanly at any screen aspect ratio!
    const boardW = GRID_W * CELL_SIZE + 3.2;
    const boardH = GRID_H * CELL_SIZE + 3.2;
    const vFovRad = THREE.MathUtils.degToRad(cam.fov);
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);

    const distForH = (boardH / 2) / Math.tan(vFovRad / 2);
    const distForW = (boardW / 2) / Math.tan(hFovRad / 2);
    const dist = Math.max(distForH, distForW) * 0.94;

    const shakeX = cameraShake > 0 ? (Math.random() - 0.5) * cameraShake : 0;
    const shakeZ = cameraShake > 0 ? (Math.random() - 0.5) * cameraShake : 0;

    // Classic angled 3D Bomberman perspective (~62° tilt)
    cam.position.set(shakeX, dist * 0.88, dist * 0.50 + shakeZ);
    cam.lookAt(shakeX * 0.4, -0.4, 0.5 + shakeZ * 0.4);
}

function positionFollowCamera(cam, player, aspect) {
    cam.aspect = aspect;
    cam.updateProjectionMatrix();

    const shakeX = cameraShake > 0 ? (Math.random() - 0.5) * cameraShake * 0.7 : 0;
    const shakeZ = cameraShake > 0 ? (Math.random() - 0.5) * cameraShake * 0.7 : 0;

    let targetPos, targetLook;
    if (player && player.alive) {
        targetPos = new THREE.Vector3(player.x + shakeX, 13.5, player.z + 9.2 + shakeZ);
        targetLook = new THREE.Vector3(player.x, 0.2, player.z - 0.6);
    } else {
        // Eliminated player gently zooms out to spectate the center arena
        targetPos = new THREE.Vector3(shakeX, 24, 15 + shakeZ);
        targetLook = new THREE.Vector3(0, 0, 0);
    }

    if (!cam.userData.initialized) {
        cam.position.copy(targetPos);
        cam.userData.lookAt = targetLook.clone();
        cam.userData.initialized = true;
    } else {
        cam.position.lerp(targetPos, 0.12);
        cam.userData.lookAt.lerp(targetLook, 0.14);
    }
    cam.lookAt(cam.userData.lookAt);
}

function renderScene() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setScissorTest(false);
    renderer.clear();

    const orbitMenu = appScreen === 'title' || appScreen === 'setup';
    const humans = players.filter(p => p.isHuman);
    const useSplit = !orbitMenu && config.cameraMode === 'split' && humans.length >= 1;

    if (!useSplit) {
        renderer.setViewport(0, 0, w, h);
        positionArenaCamera(arenaCamera, w / h, orbitMenu);
        renderer.render(scene, arenaCamera);
        return;
    }

    renderer.setScissorTest(true);

    if (humans.length === 1) {
        renderer.setViewport(0, 0, w, h);
        renderer.setScissor(0, 0, w, h);
        positionFollowCamera(playerCameras[0], humans[0], w / h);
        renderer.render(scene, playerCameras[0]);
    } else if (humans.length === 2) {
        const hw = Math.floor(w / 2);
        // Left: Human 1
        renderer.setViewport(0, 0, hw, h);
        renderer.setScissor(0, 0, hw, h);
        positionFollowCamera(playerCameras[0], humans[0], hw / h);
        renderer.render(scene, playerCameras[0]);
        // Right: Human 2
        renderer.setViewport(hw, 0, w - hw, h);
        renderer.setScissor(hw, 0, w - hw, h);
        positionFollowCamera(playerCameras[1], humans[1], (w - hw) / h);
        renderer.render(scene, playerCameras[1]);
    } else {
        // 3 or 4 Humans: 2x2 Quad Split-Screen! (WebGL y=0 is bottom)
        const hw = Math.floor(w / 2);
        const hh = Math.floor(h / 2);
        const quads = [
            { x: 0, y: hh, w: hw, h: h - hh, idx: 0 },        // Top-Left: H1
            { x: hw, y: hh, w: w - hw, h: h - hh, idx: 1 },   // Top-Right: H2
            { x: 0, y: 0, w: hw, h: hh, idx: 2 },             // Bottom-Left: H3
            { x: hw, y: 0, w: w - hw, h: hh, idx: 3 },        // Bottom-Right: H4 or Overview
        ];
        for (const q of quads) {
            renderer.setViewport(q.x, q.y, q.w, q.h);
            renderer.setScissor(q.x, q.y, q.w, q.h);
            if (humans[q.idx]) {
                positionFollowCamera(playerCameras[q.idx], humans[q.idx], q.w / q.h);
                renderer.render(scene, playerCameras[q.idx]);
            } else {
                // 4th quadrant for 3P shows live tactical overview of entire arena!
                positionArenaCamera(arenaCamera, q.w / q.h, false);
                renderer.render(scene, arenaCamera);
            }
        }
    }
    renderer.setScissorTest(false);
}

// =========================================================================
// INPUT LISTENERS & GAMEPAD SYSTEM CONTROLS
// =========================================================================
function setupInputListeners() {
    window.addEventListener('resize', () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
        if (!keys[e.code]) keyJustPressed[e.code] = true;
        keys[e.code] = true;

        if (appScreen === 'playing') {
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
            if (e.code === 'Escape' || e.code === 'KeyP') {
                togglePause();
            } else if (e.code === 'KeyC') {
                toggleCameraMode();
            } else if (e.code === 'KeyM') {
                toggleBgm();
            }
        } else if (appScreen === 'paused' && (e.code === 'Escape' || e.code === 'KeyP')) {
            togglePause();
        }
    });

    window.addEventListener('keyup', (e) => {
        keys[e.code] = false;
    });

    window.addEventListener('gamepadconnected', () => {
        refreshGamepadList();
        showFloatingToast('🎮 ¡Mando conectado!', '#4ade80');
    });
    window.addEventListener('gamepaddisconnected', () => {
        refreshGamepadList();
        showFloatingToast('🎮 Mando desconectado', '#fbbf24');
    });
}

function handleGamepadSystemButtons(gamepads) {
    for (const gpIdx of connectedGamepadIndices) {
        const gp = gamepads[gpIdx];
        if (!gp) continue;
        const prev = prevGpButtons[gpIdx] || {};
        const pauseDown = !!gp.buttons[9]?.pressed;
        const confirmDown = !!gp.buttons[0]?.pressed;

        if (pauseDown && !prev.pause) {
            if (appScreen === 'playing' || appScreen === 'paused') togglePause();
        }
        if (confirmDown && !prev.confirm && gpIdx === connectedGamepadIndices[0]) {
            if (appScreen === 'result') {
                document.getElementById('btn-result-primary')?.click();
            }
        }
    }
}

function snapshotGamepadButtons(gamepads) {
    for (const gpIdx of connectedGamepadIndices) {
        const gp = gamepads[gpIdx];
        if (!gp) continue;
        prevGpButtons[gpIdx] = {
            bomb: !!(gp.buttons[0]?.pressed || gp.buttons[1]?.pressed || gp.buttons[2]?.pressed),
            pause: !!gp.buttons[9]?.pressed,
            confirm: !!gp.buttons[0]?.pressed,
        };
    }
}

// =========================================================================
// MULTI-SCREEN UI CONTROLLER (MENUS, LOBBY, HUD, PAUSE, PODIUM)
// =========================================================================
function showScreen(name) {
    appScreen = name;
    for (const id of ['screen-title', 'screen-setup', 'screen-hud', 'screen-pause', 'screen-result']) {
        const el = document.getElementById(id);
        if (!el) continue;
        const visible =
            (id === 'screen-title' && name === 'title') ||
            (id === 'screen-setup' && name === 'setup') ||
            (id === 'screen-hud' && (name === 'playing' || name === 'paused')) ||
            (id === 'screen-pause' && name === 'paused') ||
            (id === 'screen-result' && name === 'result');
        el.classList.toggle('hidden', !visible);
    }

    if (name === 'setup') {
        renderSetupScreen();
    }
    updateGamepadStatusUI();
}

function togglePause() {
    sound.playUiClick();
    if (appScreen === 'playing') {
        showScreen('paused');
    } else if (appScreen === 'paused') {
        showScreen('playing');
        clock.getDelta();
    }
}

function toggleCameraMode() {
    config.cameraMode = config.cameraMode === 'arena' ? 'split' : 'arena';
    playerCameras.forEach(c => { c.userData.initialized = false; });
    sound.playUiClick();
    updateSplitDividers();
    const label = config.cameraMode === 'arena' ? 'Vista Arena 3D' : 'Pantalla Dividida';
    showFloatingToast(`📷 ${label}`, '#38bdf8');
    const btnCam = document.getElementById('hud-btn-cam');
    if (btnCam) btnCam.title = `Cambiar cámara (${label})`;
    syncSetupOptionButtons();
}

function toggleSfx() {
    sound.setSfxEnabled(!sound.sfxEnabled);
    if (sound.sfxEnabled) sound.playUiClick();
    document.querySelectorAll('[data-audio="sfx"]').forEach(b => {
        b.classList.toggle('muted', !sound.sfxEnabled);
        b.textContent = sound.sfxEnabled ? '🔊' : '🔇';
    });
}

function toggleBgm() {
    sound.setBgmEnabled(!sound.bgmEnabled);
    sound.playUiClick();
    document.querySelectorAll('[data-audio="bgm"]').forEach(b => {
        b.classList.toggle('muted', !sound.bgmEnabled);
        b.textContent = sound.bgmEnabled ? '🎵' : '🔕';
    });
}

function updateGamepadStatusUI() {
    const count = connectedGamepadIndices.length;
    const text = count === 0
        ? '🎮 Sin mandos · 1-2J teclado (conecta mandos para 3-4J)'
        : `🎮 ${count} ${count === 1 ? 'mando conectado' : 'mandos conectados'} · ¡Listo hasta ${Math.min(4, Math.max(2, count + 2))}J!`;
    document.querySelectorAll('.gamepad-pill').forEach(el => {
        el.textContent = text;
        el.classList.toggle('connected', count > 0);
    });
}

function renderSetupScreen() {
    const titleEl = document.getElementById('setup-mode-title');
    const subEl = document.getElementById('setup-mode-sub');
    const roundsWrap = document.getElementById('setup-rounds-wrap');
    const arenaSection = document.getElementById('setup-arena-section');

    if (config.mode === 'arcade') {
        titleEl.textContent = '🏆 Modo Arcade · 5 Pantallas';
        subEl.textContent = 'Supera los 5 mundos en solitario o cooperativo contra la IA';
        roundsWrap.classList.add('hidden');
        arenaSection.classList.add('arcade-preview');
    } else {
        titleEl.textContent = '⚔️ Modo Batalla';
        subEl.textContent = 'Elige jugadores (1-4J), IA, escenario y rondas';
        roundsWrap.classList.remove('hidden');
        arenaSection.classList.remove('arcade-preview');
    }

    renderSetupSlots();
    renderArenaCards();
    syncSetupOptionButtons();
}

function renderSetupSlots() {
    const container = document.getElementById('slots-grid');
    if (!container) return;
    const assignments = computeInputAssignments();

    container.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const ch = CHARACTERS[i];
        const slot = config.slots[i];
        const card = document.createElement('div');
        card.className = `slot-card role-${slot.role}`;
        card.style.setProperty('--hero-color', ch.uiColor);

        const roleLabel = slot.role === 'human' ? '👤 Jugador' : slot.role === 'ai' ? '🤖 IA' : '⛔ Vacío';
        const inputInfo = slot.role === 'human'
            ? (assignments[i]?.label || 'Auto')
            : slot.role === 'ai'
                ? `IA (${diffLabel(config.difficulty)})`
                : 'Desactivado';

        card.innerHTML = `
            <div class="slot-header">
                <span class="hero-dot" style="background:${ch.uiColor}"></span>
                <div>
                    <div class="slot-name">${ch.name}</div>
                    <div class="slot-tag">J${i + 1} · ${ch.tag}</div>
                </div>
            </div>
            <button class="slot-role-btn" data-slot="${i}">${roleLabel}</button>
            <button class="slot-input-btn ${slot.role !== 'human' ? 'disabled' : ''}" data-input-slot="${i}" title="Cambiar dispositivo de entrada">
                ${inputInfo}
            </button>
        `;
        container.appendChild(card);
    }

    container.querySelectorAll('.slot-role-btn').forEach(btn => {
        btn.onclick = () => {
            const idx = Number(btn.dataset.slot);
            const order = ['human', 'ai', 'off'];
            let next = order[(order.indexOf(config.slots[idx].role) + 1) % order.length];
            // Never allow 0 humans in Arcade mode or <2 total active players
            if (next === 'off') {
                const othersActive = config.slots.filter((s, k) => k !== idx && s.role !== 'off').length;
                if (othersActive < 2) next = 'human';
            }
            if (config.mode === 'arcade' && next !== 'human') {
                const otherHumans = config.slots.filter((s, k) => k !== idx && s.role === 'human').length;
                if (otherHumans === 0) next = 'human';
            }
            config.slots[idx].role = next;
            sound.playUiClick();
            renderSetupSlots();
        };
    });

    container.querySelectorAll('.slot-input-btn:not(.disabled)').forEach(btn => {
        btn.onclick = () => {
            const idx = Number(btn.dataset.inputSlot);
            const opts = ['auto', 'kb1', 'kb2', 'gp0', 'gp1', 'gp2', 'gp3'];
            const cur = opts.indexOf(config.slots[idx].input);
            config.slots[idx].input = opts[(cur + 1) % opts.length];
            sound.playUiClick();
            renderSetupSlots();
        };
    });
}

function renderArenaCards() {
    const gridEl = document.getElementById('arena-grid');
    if (!gridEl) return;
    gridEl.innerHTML = '';

    ARENAS.forEach((ar, idx) => {
        const btn = document.createElement('button');
        const selected = config.mode === 'arcade'
            ? idx === 0
            : (!config.randomArena && config.arenaIndex === idx);
        btn.className = `arena-card ${selected ? 'selected' : ''}`;
        btn.innerHTML = `
            <div class="arena-swatch" style="background:${ar.previewGradient}">
                <span class="arena-badge">${config.mode === 'arcade' ? `Nivel ${idx + 1}` : ar.badge}</span>
            </div>
            <div class="arena-title">${ar.name}</div>
            <div class="arena-desc">${ar.desc}</div>
        `;
        btn.onclick = () => {
            config.randomArena = false;
            config.arenaIndex = idx;
            sound.playUiClick();
            buildMenuPreview(ar);
            renderArenaCards();
        };
        gridEl.appendChild(btn);
    });

    if (config.mode === 'battle') {
        const randBtn = document.createElement('button');
        randBtn.className = `arena-card ${config.randomArena ? 'selected' : ''}`;
        randBtn.innerHTML = `
            <div class="arena-swatch" style="background:linear-gradient(135deg,#ec4899,#f59e0b,#06b6d4)">
                <span class="arena-badge">Sorpresa</span>
            </div>
            <div class="arena-title">🎲 Aleatoria</div>
            <div class="arena-desc">Cambia de escenario cada ronda automáticamente.</div>
        `;
        randBtn.onclick = () => {
            config.randomArena = true;
            sound.playUiClick();
            renderArenaCards();
        };
        gridEl.appendChild(randBtn);
    }
}

function syncSetupOptionButtons() {
    document.querySelectorAll('[data-diff]').forEach(b => {
        b.classList.toggle('active', b.dataset.diff === config.difficulty);
    });
    document.querySelectorAll('[data-cam]').forEach(b => {
        b.classList.toggle('active', b.dataset.cam === config.cameraMode);
    });
    document.querySelectorAll('[data-rounds]').forEach(b => {
        b.classList.toggle('active', Number(b.dataset.rounds) === config.roundsToWin);
    });
}

function diffLabel(d) {
    return { easy: 'Fácil', normal: 'Normal', hard: 'Difícil', expert: 'Experto' }[d] || d;
}

function updateHudAll() {
    const stagePill = document.getElementById('hud-stage-label');
    if (stagePill) {
        stagePill.textContent = config.mode === 'arcade'
            ? `Pantalla ${arcadeStageIndex + 1}/${ARENAS.length} · ${currentArena.name}`
            : `Ronda ${roundNumber} · ${currentArena.name}`;
    }

    updateTimerUI();

    for (let i = 0; i < 4; i++) {
        const card = document.getElementById(`hud-p${i}`);
        if (!card) continue;
        const p = players.find(pl => pl.index === i);
        if (!p) {
            card.classList.add('hidden');
            continue;
        }
        card.classList.remove('hidden');
        card.classList.toggle('dead', !p.alive);
        card.style.setProperty('--hero-color', p.charDef.uiColor);

        const roleBadge = p.isHuman ? `J${i + 1}` : 'IA';
        const avail = Math.max(0, p.bombCapacity - p.bombsActive);
        const trophies = config.mode === 'battle'
            ? `<span class="hud-wins">🏆 ${matchWins[i]}/${config.roundsToWin}</span>`
            : `<span class="hud-wins">⭐ ${matchStats[i].score}</span>`;

        card.innerHTML = `
            <div class="hud-p-top">
                <span class="hud-role" style="background:${p.charDef.uiColor}">${roleBadge}</span>
                <strong class="hud-name">${p.charDef.name}</strong>
                ${trophies}
            </div>
            <div class="hud-stats">
                <span title="Bombas">💣 ${p.alive ? `${avail}/${p.bombCapacity}` : '💀'}</span>
                <span title="Rango">🔥 ${p.bombRange}</span>
                <span title="Velocidad">⚡ ${p.speedLevel}</span>
                <span class="hud-perk ${p.canKick ? 'on' : ''}" title="Patada">👟</span>
                <span class="hud-perk ${p.hasShield ? 'on' : ''}" title="Escudo">🛡️</span>
            </div>
        `;
    }
}

function updateTimerUI() {
    const timerEl = document.getElementById('hud-timer');
    if (!timerEl) return;
    const secs = Math.ceil(roundTimer);
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    timerEl.textContent = `${mm}:${ss}`;
    timerEl.classList.toggle('danger', roundTimer <= SUDDEN_DEATH_TIME);
}

function updateSplitDividers() {
    const divEl = document.getElementById('split-dividers');
    if (!divEl) return;
    const humans = players.filter(p => p.isHuman);
    divEl.className = '';
    if (config.cameraMode === 'split' && humans.length === 2) {
        divEl.classList.add('split-2');
    } else if (config.cameraMode === 'split' && humans.length === 3) {
        divEl.classList.add('split-3');
    } else if (config.cameraMode === 'split' && humans.length >= 4) {
        divEl.classList.add('split-4');
    }
}

let bannerTimeout = null;
function triggerEventBanner(text, color = '#fbbf24', durationSec = 1.0) {
    const el = document.getElementById('event-banner');
    if (!el) return;
    el.textContent = text;
    el.style.color = color;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => el.classList.remove('show'), durationSec * 1000);
}

function showFloatingToast(text, color = '#fbbf24') {
    const container = document.getElementById('toast-stack');
    if (!container) return;
    const div = document.createElement('div');
    div.className = 'toast-item';
    div.style.borderLeftColor = color;
    div.textContent = text;
    container.appendChild(div);
    setTimeout(() => div.classList.add('out'), 1550);
    setTimeout(() => div.remove(), 1950);
}

function showResultScreen() {
    showScreen('result');
    const titleEl = document.getElementById('result-title');
    const subEl = document.getElementById('result-subtitle');
    const tbody = document.getElementById('result-scoreboard');
    const primaryBtn = document.getElementById('btn-result-primary');

    let matchFinished = false;

    if (config.mode === 'arcade') {
        if (pendingWinnerIndex === -2) {
            titleEl.textContent = `💥 Derrota en Pantalla ${arcadeStageIndex + 1}`;
            subEl.textContent = `Has caído en ${currentArena.name}. ¡Inténtalo de nuevo!`;
            primaryBtn.textContent = '🔄 Reintentar Pantalla';
            primaryBtn.onclick = () => {
                sound.playUiClick();
                startRound();
            };
        } else if (arcadeStageIndex + 1 >= ARENAS.length) {
            matchFinished = true;
            titleEl.textContent = '👑 ¡VICTORIA TOTAL EN BOMBER 3D!';
            subEl.textContent = '¡Has conquistado las 5 pantallas del Modo Arcade!';
            primaryBtn.textContent = '🏆 Nueva Campaña Arcade';
            primaryBtn.onclick = () => {
                sound.playUiClick();
                startNewMatch('arcade');
            };
        } else {
            const nextArena = ARENAS[arcadeStageIndex + 1];
            titleEl.textContent = `🎉 ¡Pantalla ${arcadeStageIndex + 1} Superada!`;
            subEl.textContent = `Siguiente destino: ${nextArena.name} (${nextArena.badge})`;
            primaryBtn.textContent = `➡ Pantalla ${arcadeStageIndex + 2}: ${nextArena.name}`;
            primaryBtn.onclick = () => {
                sound.playUiClick();
                arcadeStageIndex++;
                roundNumber++;
                startRound();
            };
        }
    } else {
        // Battle Mode
        const champ = players.find(p => matchWins[p.index] >= config.roundsToWin);
        if (champ) {
            matchFinished = true;
            titleEl.textContent = `👑 ¡${champ.charDef.name.toUpperCase()} ES EL CAMPEÓN!`;
            subEl.textContent = `Victoria final (${matchWins[champ.index]} rondas ganadas)`;
            primaryBtn.textContent = '🔥 Jugar Revancha';
            primaryBtn.onclick = () => {
                sound.playUiClick();
                startNewMatch('battle');
            };
        } else if (pendingWinnerIndex >= 0) {
            const w = CHARACTERS[pendingWinnerIndex];
            titleEl.textContent = `🏆 ¡${w.name} gana la Ronda ${roundNumber}!`;
            subEl.textContent = `Primero en llegar a ${config.roundsToWin} ${config.roundsToWin === 1 ? 'victoria' : 'victorias'}`;
            primaryBtn.textContent = `➡ Ronda ${roundNumber + 1}`;
            primaryBtn.onclick = () => {
                sound.playUiClick();
                roundNumber++;
                startRound();
            };
        } else {
            titleEl.textContent = `⚡ ¡Empate en la Ronda ${roundNumber}!`;
            subEl.textContent = 'Nadie quedó en pie. ¡Siguiente ronda decisiva!';
            primaryBtn.textContent = `➡ Repetir Ronda ${roundNumber}`;
            primaryBtn.onclick = () => {
                sound.playUiClick();
                startRound();
            };
        }
    }

    // Populate scoreboard sorted by wins & score
    const sorted = [...players].sort((a, b) =>
        (matchWins[b.index] - matchWins[a.index]) || (matchStats[b.index].score - matchStats[a.index].score)
    );
    tbody.innerHTML = sorted.map((p, rank) => {
        const st = matchStats[p.index];
        const crown = rank === 0 && (matchFinished || pendingWinnerIndex === p.index) ? '👑 ' : '';
        return `
            <tr class="${p.index === pendingWinnerIndex ? 'winner-row' : ''}">
                <td><span class="sb-dot" style="background:${p.charDef.uiColor}"></span>${crown}<strong>${p.charDef.name}</strong> <small>(${p.isHuman ? `J${p.index + 1}` : 'IA'})</small></td>
                <td>🏆 ${matchWins[p.index]}</td>
                <td>💥 ${st.kills}</td>
                <td>📦 ${st.crates}</td>
                <td>⭐ ${st.score}</td>
            </tr>
        `;
    }).join('');
}

// =========================================================================
// UI EVENT WIRING
// =========================================================================
function setupUIListeners() {
    // Title Screen buttons
    document.getElementById('btn-mode-arcade').onclick = () => {
        sound.init();
        sound.playUiClick();
        config.mode = 'arcade';
        config.slots[0] = { role: 'human', input: 'auto' };
        config.slots[1] = { role: 'ai', input: 'auto' };
        config.slots[2] = { role: 'ai', input: 'auto' };
        config.slots[3] = { role: 'ai', input: 'auto' };
        buildMenuPreview(ARENAS[0]);
        showScreen('setup');
    };

    document.getElementById('btn-mode-battle').onclick = () => {
        sound.init();
        sound.playUiClick();
        config.mode = 'battle';
        showScreen('setup');
    };

    document.getElementById('btn-quick-1p').onclick = () => {
        sound.init();
        sound.playUiClick();
        config.mode = 'battle';
        config.cameraMode = 'arena';
        config.roundsToWin = 2;
        config.slots = [
            { role: 'human', input: 'auto' },
            { role: 'ai', input: 'auto' },
            { role: 'ai', input: 'auto' },
            { role: 'ai', input: 'auto' },
        ];
        startNewMatch('battle');
    };

    document.getElementById('btn-quick-2p').onclick = () => {
        sound.init();
        sound.playUiClick();
        config.mode = 'battle';
        config.roundsToWin = 2;
        config.slots = [
            { role: 'human', input: 'auto' },
            { role: 'human', input: 'auto' },
            { role: 'ai', input: 'auto' },
            { role: 'ai', input: 'auto' },
        ];
        startNewMatch('battle');
    };

    // Quick player count presets in Lobby
    document.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
            sound.playUiClick();
            const p = btn.dataset.preset;
            if (p === '1v3') {
                config.slots = [
                    { role: 'human', input: 'auto' },
                    { role: 'ai', input: 'auto' },
                    { role: 'ai', input: 'auto' },
                    { role: 'ai', input: 'auto' },
                ];
            } else if (p === '2v2') {
                config.slots = [
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                    { role: 'ai', input: 'auto' },
                    { role: 'ai', input: 'auto' },
                ];
            } else if (p === '2v0') {
                config.slots = [
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                    { role: 'off', input: 'auto' },
                    { role: 'off', input: 'auto' },
                ];
            } else if (p === '3v1') {
                config.slots = [
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                    { role: 'ai', input: 'auto' },
                ];
            } else if (p === '4p') {
                config.slots = [
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                    { role: 'human', input: 'auto' },
                ];
            }
            renderSetupSlots();
        };
    });

    // Difficulty / Camera / Rounds chips
    document.querySelectorAll('[data-diff]').forEach(btn => {
        btn.onclick = () => {
            config.difficulty = btn.dataset.diff;
            sound.playUiClick();
            syncSetupOptionButtons();
            renderSetupSlots();
        };
    });
    document.querySelectorAll('[data-cam]').forEach(btn => {
        btn.onclick = () => {
            config.cameraMode = btn.dataset.cam;
            sound.playUiClick();
            syncSetupOptionButtons();
        };
    });
    document.querySelectorAll('[data-rounds]').forEach(btn => {
        btn.onclick = () => {
            config.roundsToWin = Number(btn.dataset.rounds);
            sound.playUiClick();
            syncSetupOptionButtons();
        };
    });

    // Lobby navigation
    document.getElementById('btn-setup-back').onclick = () => {
        sound.playUiBack();
        showScreen('title');
    };
    document.getElementById('btn-setup-play').onclick = () => {
        sound.playUiClick();
        startNewMatch();
    };

    // HUD buttons
    document.getElementById('hud-btn-cam').onclick = toggleCameraMode;
    document.getElementById('hud-btn-pause').onclick = togglePause;
    document.querySelectorAll('[data-audio="sfx"]').forEach(b => { b.onclick = toggleSfx; });
    document.querySelectorAll('[data-audio="bgm"]').forEach(b => { b.onclick = toggleBgm; });

    // Pause menu buttons
    document.getElementById('btn-pause-resume').onclick = togglePause;
    document.getElementById('btn-pause-cam').onclick = toggleCameraMode;
    document.getElementById('btn-pause-restart').onclick = () => {
        sound.playUiClick();
        startRound();
    };
    document.getElementById('btn-pause-setup').onclick = () => {
        sound.playUiBack();
        sound.stopBgm();
        buildMenuPreview(currentArena);
        showScreen('setup');
    };
    document.getElementById('btn-pause-menu').onclick = () => {
        sound.playUiBack();
        sound.stopBgm();
        buildMenuPreview(ARENAS[0]);
        showScreen('title');
    };

    // Result secondary buttons
    document.getElementById('btn-result-setup').onclick = () => {
        sound.playUiClick();
        buildMenuPreview(currentArena);
        showScreen('setup');
    };
    document.getElementById('btn-result-menu').onclick = () => {
        sound.playUiBack();
        buildMenuPreview(ARENAS[0]);
        showScreen('title');
    };

    // Help modal
    const modal = document.getElementById('modal-help');
    document.getElementById('btn-help').onclick = () => {
        sound.playUiClick();
        modal.classList.remove('hidden');
    };
    document.getElementById('btn-help-close').onclick = () => {
        sound.playUiBack();
        modal.classList.add('hidden');
    };
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            sound.playUiBack();
            modal.classList.add('hidden');
        }
    });
}

// Start the game!
init();
