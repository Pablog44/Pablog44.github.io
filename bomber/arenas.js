// Shared constants, character presets, and 5 themed 3D arenas ("pantallas")

export const GRID_W = 15;
export const GRID_H = 13;
export const CELL_SIZE = 2.0;

export const CELL = {
    EMPTY: 0,
    HARD: 1,
    SOFT: 2,
    SUDDEN: 3,
};

export const FLOOR = {
    NORMAL: 0,
    ICE: 1,
    CONV_UP: 2,
    CONV_DOWN: 3,
    CONV_LEFT: 4,
    CONV_RIGHT: 5,
    PORTAL_A: 6,
    PORTAL_B: 7,
    PORTAL_C: 8,
    PORTAL_D: 9,
};

export const POWERUP = {
    BOMB: 'bomb',
    FIRE: 'fire',
    SPEED: 'speed',
    KICK: 'kick',
    SHIELD: 'shield',
};

export const SPAWN_POINTS = [
    { r: 1, c: 1 },                   // J1 Rayo (Top-Left)
    { r: 1, c: GRID_W - 2 },          // J2 Llama (Top-Right)
    { r: GRID_H - 2, c: 1 },          // J3 Jade (Bottom-Left)
    { r: GRID_H - 2, c: GRID_W - 2 }, // J4 Voltio (Bottom-Right)
];

export const CHARACTERS = [
    {
        id: 'rayo',
        name: 'Rayo',
        tag: 'Héroe',
        primary: 0xf8fafc,
        accent: 0x2563eb,
        trim: 0xfbbf24,
        skin: '#ffe4c4',
        eyeColor: '#0f172a',
        uiColor: '#3b82f6',
        uiGlow: 'rgba(59,130,246,0.45)',
        style: 'antenna',
    },
    {
        id: 'llama',
        name: 'Llama',
        tag: 'Ígneo',
        primary: 0xef4444,
        accent: 0x1f2937,
        trim: 0xfacc15,
        skin: '#ffd7b5',
        eyeColor: '#1c1917',
        uiColor: '#ef4444',
        uiGlow: 'rgba(239,68,68,0.45)',
        style: 'horns',
    },
    {
        id: 'jade',
        name: 'Jade',
        tag: 'Ninja',
        primary: 0x10b981,
        accent: 0x0f766e,
        trim: 0x67e8f9,
        skin: '#ffe0bd',
        eyeColor: '#022c22',
        uiColor: '#10b981',
        uiGlow: 'rgba(16,185,129,0.45)',
        style: 'ninja',
    },
    {
        id: 'voltio',
        name: 'Voltio',
        tag: 'Real',
        primary: 0x9333ea,
        accent: 0xf59e0b,
        trim: 0xf0abfc,
        skin: '#ffe6cc',
        eyeColor: '#1e1b4b',
        uiColor: '#a855f7',
        uiGlow: 'rgba(168,85,247,0.45)',
        style: 'crown',
    },
];

export const ARENAS = [
    {
        id: 'meadow',
        name: 'Pradera Clásica',
        badge: 'Clásica',
        desc: 'Arena equilibrada de pradera soleada y cajas de madera.',
        skyTop: 0x38bdf8,
        skyBottom: 0xbae6fd,
        fogColor: 0x7dd3fc,
        ambientColor: 0xfff8eb,
        ambientIntensity: 0.78,
        sunColor: 0xfff4d4,
        sunIntensity: 1.25,
        rimColor: 0x38bdf8,
        rimIntensity: 0.35,
        borderColor: 0x3b7a2a,
        debrisColor: 0xc47f39,
        particleColor: 0xfef08a,
        particleMode: 'float',
        softDensity: 0.68,
        powerupChance: 0.34,
        previewGradient: 'linear-gradient(135deg, #22c55e, #15803d)',
    },
    {
        id: 'ice',
        name: 'Fortaleza de Hielo',
        badge: 'Hielo',
        desc: 'Pistas heladas resbaladizas con velocidad extra y nevada.',
        skyTop: 0x0f172a,
        skyBottom: 0x1e3a5f,
        fogColor: 0x1e3a5f,
        ambientColor: 0xdbeafe,
        ambientIntensity: 0.82,
        sunColor: 0xe0f2fe,
        sunIntensity: 1.15,
        rimColor: 0x38bdf8,
        rimIntensity: 0.65,
        borderColor: 0x0c4a6e,
        debrisColor: 0xbae6fd,
        particleColor: 0xffffff,
        particleMode: 'snow',
        softDensity: 0.64,
        powerupChance: 0.36,
        previewGradient: 'linear-gradient(135deg, #38bdf8, #1d4ed8)',
    },
    {
        id: 'volcano',
        name: 'Templo de Lava',
        badge: 'Portales',
        desc: 'Foso de lava ardiente con portales mágicos de teletransporte.',
        skyTop: 0x1c0b0e,
        skyBottom: 0x45120c,
        fogColor: 0x3b110c,
        ambientColor: 0xffedd5,
        ambientIntensity: 0.58,
        sunColor: 0xff9f5a,
        sunIntensity: 1.25,
        rimColor: 0xff4500,
        rimIntensity: 0.9,
        borderColor: 0xea580c,
        debrisColor: 0x7c2d12,
        particleColor: 0xf97316,
        particleMode: 'embers',
        softDensity: 0.66,
        powerupChance: 0.38,
        previewGradient: 'linear-gradient(135deg, #f97316, #991b1b)',
    },
    {
        id: 'cyber',
        name: 'Neón Cibernético',
        badge: 'Cintas',
        desc: 'Cintas transportadoras que desplazan bombas y personajes.',
        skyTop: 0x050816,
        skyBottom: 0x1e1145,
        fogColor: 0x0e0a24,
        ambientColor: 0xc4b5fd,
        ambientIntensity: 0.65,
        sunColor: 0x67e8f9,
        sunIntensity: 1.05,
        rimColor: 0xe879f9,
        rimIntensity: 0.95,
        borderColor: 0x1e1b4b,
        debrisColor: 0xf472b6,
        particleColor: 0x22d3ee,
        particleMode: 'cyber',
        softDensity: 0.62,
        powerupChance: 0.38,
        previewGradient: 'linear-gradient(135deg, #06b6d4, #9333ea)',
    },
    {
        id: 'castle',
        name: 'Castillo Real',
        badge: 'Final',
        desc: 'Patio real con hielo central, portales y lluvia de power-ups.',
        skyTop: 0x2a1437,
        skyBottom: 0x7c2d12,
        fogColor: 0x3f1d2e,
        ambientColor: 0xfef3c7,
        ambientIntensity: 0.72,
        sunColor: 0xfde68a,
        sunIntensity: 1.25,
        rimColor: 0xf59e0b,
        rimIntensity: 0.6,
        borderColor: 0x44403c,
        debrisColor: 0xd97706,
        particleColor: 0xfde047,
        particleMode: 'embers',
        softDensity: 0.7,
        powerupChance: 0.44,
        previewGradient: 'linear-gradient(135deg, #f59e0b, #7e22ce)',
    },
];

// Deterministic spiral order for Sudden Death falling blocks (inside borders)
export function buildSuddenDeathSpiral() {
    const order = [];
    let top = 1, bottom = GRID_H - 2, left = 1, right = GRID_W - 2;
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) order.push({ r: top, c });
        top++;
        for (let r = top; r <= bottom; r++) order.push({ r, c: right });
        right--;
        if (top <= bottom) {
            for (let c = right; c >= left; c--) order.push({ r: bottom, c });
            bottom--;
        }
        if (left <= right) {
            for (let r = bottom; r >= top; r--) order.push({ r, c: left });
            left++;
        }
    }
    // Keep a small 3x3 arena core open until very end
    return order.filter(({ r, c }) => !(r >= 5 && r <= 7 && c >= 6 && c <= 8));
}

function isNearSpawn(r, c) {
    for (const sp of SPAWN_POINTS) {
        if (Math.abs(r - sp.r) + Math.abs(c - sp.c) <= 2) return true;
    }
    return false;
}

export function generateArenaLayout(arena) {
    const grid = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(CELL.EMPTY));
    const floorGrid = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(FLOOR.NORMAL));
    const portalPairs = [];

    // 1. Borders + classic Bomberman checkerboard pillars
    for (let r = 0; r < GRID_H; r++) {
        for (let c = 0; c < GRID_W; c++) {
            if (r === 0 || c === 0 || r === GRID_H - 1 || c === GRID_W - 1) {
                grid[r][c] = CELL.HARD;
            } else if (r % 2 === 0 && c % 2 === 0) {
                grid[r][c] = CELL.HARD;
            }
        }
    }

    // 2. Arena-specific special floors & structural accents
    if (arena.id === 'ice') {
        // Central cross + inner ice lanes
        for (let r = 3; r <= GRID_H - 4; r++) {
            for (let c = 3; c <= GRID_W - 4; c++) {
                if (grid[r][c] === CELL.EMPTY && (r === 6 || c === 7 || (r >= 5 && r <= 7 && c >= 5 && c <= 9))) {
                    floorGrid[r][c] = FLOOR.ICE;
                }
            }
        }
    } else if (arena.id === 'volcano') {
        // Two warp portal pairs diagonally symmetric
        const p1A = { r: 3, c: 3 };
        const p1B = { r: GRID_H - 4, c: GRID_W - 4 };
        const p2A = { r: 3, c: GRID_W - 4 };
        const p2B = { r: GRID_H - 4, c: 3 };
        floorGrid[p1A.r][p1A.c] = FLOOR.PORTAL_A;
        floorGrid[p1B.r][p1B.c] = FLOOR.PORTAL_B;
        floorGrid[p2A.r][p2A.c] = FLOOR.PORTAL_C;
        floorGrid[p2B.r][p2B.c] = FLOOR.PORTAL_D;
        portalPairs.push([p1A, p1B], [p2A, p2B]);
    } else if (arena.id === 'cyber') {
        // Loop of conveyor belts on row 3, row 9, col 3, col 11
        for (let c = 3; c <= 11; c++) {
            if (grid[3][c] === CELL.EMPTY) floorGrid[3][c] = FLOOR.CONV_RIGHT;
            if (grid[9][c] === CELL.EMPTY) floorGrid[9][c] = FLOOR.CONV_LEFT;
        }
        for (let r = 4; r <= 8; r++) {
            if (grid[r][11] === CELL.EMPTY) floorGrid[r][11] = FLOOR.CONV_DOWN;
            if (grid[r][3] === CELL.EMPTY) floorGrid[r][3] = FLOOR.CONV_UP;
        }
        // Keep central arena open on row 6
    } else if (arena.id === 'castle') {
        // Ice throne center + 1 warp portal pair across center
        for (let r = 5; r <= 7; r++) {
            for (let c = 5; c <= 9; c++) {
                if (grid[r][c] === CELL.EMPTY) floorGrid[r][c] = FLOOR.ICE;
            }
        }
        const pa = { r: 5, c: 3 };
        const pb = { r: 7, c: GRID_W - 4 };
        floorGrid[pa.r][pa.c] = FLOOR.PORTAL_A;
        floorGrid[pb.r][pb.c] = FLOOR.PORTAL_B;
        portalPairs.push([pa, pb]);
    }

    // 3. Fill destructible soft blocks (never on spawn L-pockets or portals)
    for (let r = 1; r < GRID_H - 1; r++) {
        for (let c = 1; c < GRID_W - 1; c++) {
            if (grid[r][c] !== CELL.EMPTY) continue;
            if (isNearSpawn(r, c)) continue;
            const fl = floorGrid[r][c];
            if (fl >= FLOOR.PORTAL_A && fl <= FLOOR.PORTAL_D) continue;
            if (arena.id === 'cyber' && fl >= FLOOR.CONV_UP && fl <= FLOOR.CONV_RIGHT && Math.random() < 0.7) {
                continue; // Keep conveyor belts visible & lively!
            }
            if (Math.random() < arena.softDensity) {
                grid[r][c] = CELL.SOFT;
            }
        }
    }

    // Guarantee reachable soft crates at distance 3 from each corner (keeps generous L-shaped escape pockets!)
    const guarantees = [
        [1, 4], [4, 1],
        [1, GRID_W - 5], [4, GRID_W - 2],
        [GRID_H - 2, 4], [GRID_H - 5, 1],
        [GRID_H - 2, GRID_W - 5], [GRID_H - 5, GRID_W - 2],
    ];
    for (const [r, c] of guarantees) {
        if (grid[r][c] === CELL.EMPTY && floorGrid[r][c] === FLOOR.NORMAL) {
            grid[r][c] = CELL.SOFT;
        }
    }

    return { grid, floorGrid, portalPairs };
}

export function gridToWorld(r, c) {
    return {
        x: (c - (GRID_W - 1) / 2) * CELL_SIZE,
        z: (r - (GRID_H - 1) / 2) * CELL_SIZE,
    };
}

export function worldToGrid(x, z) {
    const c = Math.round(x / CELL_SIZE + (GRID_W - 1) / 2);
    const r = Math.round(z / CELL_SIZE + (GRID_H - 1) / 2);
    return {
        r: Math.max(0, Math.min(GRID_H - 1, r)),
        c: Math.max(0, Math.min(GRID_W - 1, c)),
    };
}
