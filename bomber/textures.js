import * as THREE from 'three';

// Procedural crisp CanvasTexture generator for Bomber3D (0 KB external image footprint!)

function makeCanvas(size = 128) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    return { canvas, ctx, size };
}

function toTexture(canvas, repeatX = 1, repeatY = 1) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
}

// Helper for crisp rounded rect
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function drawNoiseDots(ctx, size, count, color, minR = 1, maxR = 3) {
    ctx.fillStyle = color;
    let seed = 1337;
    const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const r = minR + rand() * (maxR - minR);
        ctx.fillRect(x, y, r, r);
    }
}

// --- Floor Tile Textures (checkerboard pair per theme) ---
export function createFloorTexture(themeId, isAlt = false) {
    const { canvas, ctx, size } = makeCanvas(128);

    if (themeId === 'meadow') {
        ctx.fillStyle = isAlt ? '#4ea832' : '#5ec13c';
        ctx.fillRect(0, 0, size, size);
        // Subtle grass blades
        drawNoiseDots(ctx, size, 65, isAlt ? 'rgba(40,95,22,0.3)' : 'rgba(145,235,95,0.28)', 2, 5);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 3;
        ctx.strokeRect(2, 2, size - 4, size - 4);
    } else if (themeId === 'ice') {
        ctx.fillStyle = isAlt ? '#cde9f9' : '#dff3ff';
        ctx.fillRect(0, 0, size, size);
        // Frost facets
        ctx.fillStyle = 'rgba(130, 195, 240, 0.25)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(size * 0.7, 0);
        ctx.lineTo(0, size * 0.55);
        ctx.closePath();
        ctx.fill();
        drawNoiseDots(ctx, size, 40, 'rgba(255,255,255,0.65)', 2, 4);
        ctx.strokeStyle = 'rgba(105,175,220,0.32)';
        ctx.lineWidth = 3;
        ctx.strokeRect(2, 2, size - 4, size - 4);
    } else if (themeId === 'volcano') {
        ctx.fillStyle = isAlt ? '#2f272b' : '#3a3035';
        ctx.fillRect(0, 0, size, size);
        drawNoiseDots(ctx, size, 70, 'rgba(15,10,12,0.35)', 2, 5);
        // Glowing warm bevel
        ctx.strokeStyle = 'rgba(255, 110, 30, 0.22)';
        ctx.lineWidth = 3;
        ctx.strokeRect(3, 3, size - 6, size - 6);
        // Subtle stone seam
        ctx.strokeStyle = 'rgba(0,0,0,0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, size * 0.5);
        ctx.lineTo(size, size * 0.5);
        ctx.stroke();
    } else if (themeId === 'cyber') {
        ctx.fillStyle = isAlt ? '#11162c' : '#161c38';
        ctx.fillRect(0, 0, size, size);
        ctx.strokeStyle = isAlt ? 'rgba(56, 189, 248, 0.38)' : 'rgba(168, 85, 247, 0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(3, 3, size - 6, size - 6);
        // Inner tech circuit corners
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.fillRect(14, 14, 10, 10);
        ctx.fillRect(size - 24, size - 24, 10, 10);
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, size - 36, size - 36);
    } else {
        // Castle royal marble
        ctx.fillStyle = isAlt ? '#d7ccb8' : '#efe7d6';
        ctx.fillRect(0, 0, size, size);
        // Marble veins
        ctx.strokeStyle = isAlt ? 'rgba(155,140,115,0.3)' : 'rgba(190,178,155,0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(10, 20);
        ctx.bezierCurveTo(45, 50, 70, 25, 115, 95);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(180,145,70,0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(3, 3, size - 6, size - 6);
    }

    return toTexture(canvas);
}

// --- Special Floor Textures (Ice, Conveyor, Portal) ---
export function createIceFloorTexture() {
    const { canvas, ctx, size } = makeCanvas(128);
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#7dd3fc');
    grad.addColorStop(0.5, '#bae6fd');
    grad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Glossy diagonal ice streaks
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(18, 92);
    ctx.lineTo(92, 18);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(46, 110);
    ctx.lineTo(110, 46);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, size - 6, size - 6);
    return toTexture(canvas);
}

export function createConveyorTexture() {
    const { canvas, ctx, size } = makeCanvas(128);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, size, size);

    // Metallic rails on sides
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 0, 12, size);
    ctx.fillRect(size - 12, 0, 12, size);

    // Glowing chevron arrows pointing UP (-Z / -Y on canvas)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const y of [42, 96]) {
        ctx.beginPath();
        ctx.moveTo(28, y + 14);
        ctx.lineTo(64, y - 16);
        ctx.lineTo(100, y + 14);
        ctx.stroke();
    }
    return toTexture(canvas);
}

export function createPortalTexture(colorA = '#22d3ee', colorB = '#a855f7') {
    const { canvas, ctx, size } = makeCanvas(128);
    const cx = size / 2;
    const cy = size / 2;

    ctx.fillStyle = '#090d1f';
    ctx.fillRect(0, 0, size, size);

    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 56);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.28, colorA);
    grad.addColorStop(0.68, colorB);
    grad.addColorStop(1, 'rgba(9,13,31,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 58, 0, Math.PI * 2);
    ctx.fill();

    // Swirl arcs
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, 20 + i * 13, i * 1.4, i * 1.4 + 2.4);
        ctx.stroke();
    }
    return toTexture(canvas);
}

// --- Indestructible Pillar Block Textures ---
export function createHardBlockTexture(themeId) {
    const { canvas, ctx, size } = makeCanvas(128);

    const palettes = {
        meadow: { base: '#64748b', light: '#94a3b8', dark: '#334155', accent: '#475569', trim: '#cbd5e1' },
        ice: { base: '#3882b8', light: '#7dd3fc', dark: '#1e3a5f', accent: '#0284c7', trim: '#e0f2fe' },
        volcano: { base: '#272128', light: '#52444d', dark: '#120e13', accent: '#f59e0b', trim: '#fbbf24' },
        cyber: { base: '#1e1b4b', light: '#38bdf8', dark: '#0f172a', accent: '#c084fc', trim: '#22d3ee' },
        castle: { base: '#78716c', light: '#a8a29e', dark: '#44403c', accent: '#d97706', trim: '#fde68a' },
    };
    const p = palettes[themeId] || palettes.meadow;

    ctx.fillStyle = p.base;
    ctx.fillRect(0, 0, size, size);

    // 3D beveled frame
    ctx.fillStyle = p.light;
    ctx.fillRect(0, 0, size, 12);
    ctx.fillRect(0, 0, 12, size);
    ctx.fillStyle = p.dark;
    ctx.fillRect(0, size - 12, size, 12);
    ctx.fillRect(size - 12, 0, 12, size);

    // Recessed inner plate
    ctx.fillStyle = p.accent;
    roundRect(ctx, 18, 18, size - 36, size - 36, 10);
    ctx.fill();
    ctx.strokeStyle = p.trim;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Corner rivets / gemstones
    ctx.fillStyle = p.trim;
    for (const [rx, ry] of [[24, 24], [size - 24, 24], [24, size - 24], [size - 24, size - 24]]) {
        ctx.beginPath();
        ctx.arc(rx, ry, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    if (themeId === 'cyber') {
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(36, 64);
        ctx.lineTo(92, 64);
        ctx.moveTo(64, 36);
        ctx.lineTo(64, 92);
        ctx.stroke();
    } else if (themeId === 'meadow') {
        // Subtle moss touch on top-left
        ctx.fillStyle = 'rgba(74, 222, 128, 0.35)';
        ctx.beginPath();
        ctx.arc(20, 20, 14, 0, Math.PI * 2);
        ctx.fill();
    }

    return toTexture(canvas);
}

// --- Destructible Crate / Block Textures ---
export function createSoftBlockTexture(themeId) {
    const { canvas, ctx, size } = makeCanvas(128);

    if (themeId === 'meadow') {
        // Classic warm wooden crate with diagonal brace
        ctx.fillStyle = '#c47f39';
        ctx.fillRect(0, 0, size, size);
        // Horizontal planks
        ctx.strokeStyle = '#7c4819';
        ctx.lineWidth = 4;
        for (let y = 32; y < size; y += 32) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(size, y);
            ctx.stroke();
        }
        // Diagonal brace
        ctx.fillStyle = '#a96828';
        ctx.beginPath();
        ctx.moveTo(18, 12);
        ctx.lineTo(36, 12);
        ctx.lineTo(116, 110);
        ctx.lineTo(96, 116);
        ctx.closePath();
        ctx.fill();
        // Border planks
        ctx.strokeStyle = '#8b4f1b';
        ctx.lineWidth = 14;
        ctx.strokeRect(7, 7, size - 14, size - 14);
        ctx.strokeStyle = '#eab366';
        ctx.lineWidth = 2;
        ctx.strokeRect(15, 15, size - 30, size - 30);
    } else if (themeId === 'ice') {
        // Packed snow & ice crystal crate
        ctx.fillStyle = '#93c5fd';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#dbeafe';
        roundRect(ctx, 10, 10, size - 20, size - 20, 14);
        ctx.fill();
        // Snowflake star in center
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        for (let a = 0; a < 3; a++) {
            const ang = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(64 + Math.cos(ang) * 32, 64 + Math.sin(ang) * 32);
            ctx.lineTo(64 - Math.cos(ang) * 32, 64 - Math.sin(ang) * 32);
            ctx.stroke();
        }
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.strokeRect(5, 5, size - 10, size - 10);
    } else if (themeId === 'volcano') {
        // Cracked volcanic rock with glowing magma fissures
        ctx.fillStyle = '#4c3832';
        ctx.fillRect(0, 0, size, size);
        drawNoiseDots(ctx, size, 80, 'rgba(20,10,8,0.4)', 3, 7);
        // Glowing cracks
        ctx.strokeStyle = '#ff6b00';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(14, 24);
        ctx.lineTo(54, 58);
        ctx.lineTo(42, 108);
        ctx.moveTo(54, 58);
        ctx.lineTo(110, 44);
        ctx.moveTo(74, 52);
        ctx.lineTo(96, 108);
        ctx.stroke();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.strokeStyle = '#261a18';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, size - 8, size - 8);
    } else if (themeId === 'cyber') {
        // Holographic magenta energy crate
        ctx.fillStyle = '#3b0764';
        ctx.fillRect(0, 0, size, size);
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, size - 12, size - 12);
        // Inner diagonal energy X
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(22, 22);
        ctx.lineTo(106, 106);
        ctx.moveTo(106, 22);
        ctx.lineTo(22, 106);
        ctx.stroke();
        ctx.fillStyle = '#fdf4ff';
        ctx.beginPath();
        ctx.arc(64, 64, 14, 0, Math.PI * 2);
        ctx.fill();
    } else {
        // Royal treasure barrel / oak & gold crate
        ctx.fillStyle = '#92400e';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(10, 10, size - 20, size - 20);
        // Gold iron bands
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(0, 22, size, 12);
        ctx.fillRect(0, size - 34, size, 12);
        // Center royal crest diamond
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(64, 42);
        ctx.lineTo(82, 64);
        ctx.lineTo(64, 86);
        ctx.lineTo(46, 64);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, size - 6, size - 6);
    }

    return toTexture(canvas);
}

// --- Sudden Death Metal Drop Block Texture ---
export function createSuddenDeathTexture() {
    const { canvas, ctx, size } = makeCanvas(128);
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(0, 0, size, size);

    // Hazard diagonal yellow/black stripes border
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, size, size);
    ctx.clip();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 14;
    for (let i = -size; i < size * 2; i += 32) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + size, size);
        ctx.stroke();
    }
    ctx.restore();

    // Inner dark armored core with skull-like danger mark
    ctx.fillStyle = '#111827';
    roundRect(ctx, 18, 18, size - 36, size - 36, 10);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Exclamation / hazard diamond
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(58, 34, 12, 34);
    ctx.beginPath();
    ctx.arc(64, 84, 7, 0, Math.PI * 2);
    ctx.fill();

    return toTexture(canvas);
}

// --- Power-Up Icon Badge Textures ---
export function createPowerupTexture(type) {
    const { canvas, ctx, size } = makeCanvas(128);

    const cfg = {
        bomb: { bg1: '#2563eb', bg2: '#1d4ed8', border: '#93c5fd' },
        fire: { bg1: '#ef4444', bg2: '#b91c1c', border: '#fde047' },
        speed: { bg1: '#f59e0b', bg2: '#b45309', border: '#fef08a' },
        kick: { bg1: '#9333ea', bg2: '#6b21a8', border: '#f0abfc' },
        shield: { bg1: '#06b6d4', bg2: '#0e7490', border: '#a5f3fc' },
    }[type] || { bg1: '#3b82f6', bg2: '#1e3a8a', border: '#ffffff' };

    const grad = ctx.createRadialGradient(64, 52, 8, 64, 64, 72);
    grad.addColorStop(0, cfg.bg1);
    grad.addColorStop(1, cfg.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = cfg.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, size - 10, size - 10);

    // Draw bold unmistakable symbol
    ctx.save();
    if (type === 'bomb') {
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.arc(62, 74, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(52, 64, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(68, 46);
        ctx.quadraticCurveTo(80, 26, 94, 30);
        ctx.stroke();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(96, 30, 9, 0, Math.PI * 2);
        ctx.fill();
    } else if (type === 'fire') {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(64, 20);
        ctx.bezierCurveTo(96, 52, 102, 88, 64, 106);
        ctx.bezierCurveTo(26, 88, 32, 52, 64, 20);
        ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.moveTo(64, 46);
        ctx.bezierCurveTo(84, 68, 82, 92, 64, 102);
        ctx.bezierCurveTo(46, 92, 44, 68, 64, 46);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(64, 84, 10, 0, Math.PI * 2);
        ctx.fill();
    } else if (type === 'speed') {
        // Lightning bolt
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.moveTo(74, 18);
        ctx.lineTo(36, 68);
        ctx.lineTo(62, 68);
        ctx.lineTo(50, 110);
        ctx.lineTo(94, 56);
        ctx.lineTo(68, 56);
        ctx.closePath();
        ctx.fill();
    } else if (type === 'kick') {
        // Boot + motion arrow
        ctx.fillStyle = '#fdf4ff';
        roundRect(ctx, 26, 36, 28, 44, 8);
        ctx.fill();
        roundRect(ctx, 26, 66, 54, 26, 10);
        ctx.fill();
        // Forward arrow
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(84, 54);
        ctx.lineTo(106, 70);
        ctx.lineTo(84, 86);
        ctx.closePath();
        ctx.fill();
    } else if (type === 'shield') {
        ctx.fillStyle = '#ecfeff';
        ctx.beginPath();
        ctx.moveTo(64, 22);
        ctx.lineTo(98, 36);
        ctx.lineTo(94, 74);
        ctx.quadraticCurveTo(64, 106, 64, 106);
        ctx.quadraticCurveTo(34, 74, 34, 74);
        ctx.lineTo(30, 36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath();
        ctx.moveTo(64, 34);
        ctx.lineTo(86, 44);
        ctx.lineTo(82, 70);
        ctx.lineTo(64, 92);
        ctx.lineTo(46, 70);
        ctx.lineTo(42, 44);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();

    return toTexture(canvas);
}

// --- Expressive Character Face Canvas Texture (dynamically updated for blink/panic/happy/KO!) ---
export function createFaceCanvas() {
    const { canvas, ctx } = makeCanvas(128);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { canvas, ctx, texture };
}

export function drawCharacterFace(faceObj, mood = 'normal', skinColor = '#ffe4c4', eyeColor = '#1e293b') {
    const { ctx, texture } = faceObj;
    const s = 128;

    // Warm face plate background
    ctx.fillStyle = skinColor;
    ctx.fillRect(0, 0, s, s);

    // Subtle rosy cheeks
    ctx.fillStyle = 'rgba(251, 113, 133, 0.36)';
    ctx.beginPath();
    ctx.ellipse(26, 82, 13, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(102, 82, 13, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = eyeColor;
    ctx.strokeStyle = eyeColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (mood === 'blink') {
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(30, 62);
        ctx.lineTo(52, 62);
        ctx.moveTo(76, 62);
        ctx.lineTo(98, 62);
        ctx.stroke();
    } else if (mood === 'panic') {
        // Wide terrified eyes + small O mouth
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(42, 58, 15, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(86, 58, 15, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = eyeColor;
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = eyeColor;
        ctx.beginPath();
        ctx.arc(42, 60, 6, 0, Math.PI * 2);
        ctx.arc(86, 60, 6, 0, Math.PI * 2);
        ctx.fill();

        // Sweat drop
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(110, 26);
        ctx.quadraticCurveTo(118, 42, 110, 48);
        ctx.quadraticCurveTo(102, 42, 110, 26);
        ctx.fill();

        // Worried O mouth
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.ellipse(64, 96, 8, 10, 0, 0, Math.PI * 2);
        ctx.fill();
    } else if (mood === 'happy') {
        // Joyful ^ ^ eyes + big smile
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(42, 66, 13, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(86, 66, 13, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(64, 86, 14, 0, Math.PI);
        ctx.fill();
    } else if (mood === 'ko') {
        // Dizzy X X eyes
        ctx.lineWidth = 8;
        for (const cx of [42, 86]) {
            ctx.beginPath();
            ctx.moveTo(cx - 12, 46);
            ctx.lineTo(cx + 12, 70);
            ctx.moveTo(cx + 12, 46);
            ctx.lineTo(cx - 12, 70);
            ctx.stroke();
        }
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(48, 96);
        ctx.quadraticCurveTo(64, 84, 80, 96);
        ctx.stroke();
    } else if (mood === 'angry') {
        // Focused / dropping bomb eyes
        ctx.fillStyle = eyeColor;
        ctx.beginPath();
        ctx.ellipse(42, 62, 10, 17, 0, 0, Math.PI * 2);
        ctx.ellipse(86, 62, 10, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(39, 54, 4, 0, Math.PI * 2);
        ctx.arc(83, 54, 4, 0, Math.PI * 2);
        ctx.fill();
        // Determined eyebrows
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(28, 38);
        ctx.lineTo(54, 48);
        ctx.moveTo(100, 38);
        ctx.lineTo(74, 48);
        ctx.stroke();
    } else {
        // Classic cute vertical pill eyes with bright sparkle!
        ctx.fillStyle = eyeColor;
        ctx.beginPath();
        ctx.ellipse(42, 60, 10, 20, 0, 0, Math.PI * 2);
        ctx.ellipse(86, 60, 10, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        // Eye highlights
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(39, 51, 4.5, 0, Math.PI * 2);
        ctx.arc(83, 51, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(45, 65, 2.2, 0, Math.PI * 2);
        ctx.arc(89, 65, 2.2, 0, Math.PI * 2);
        ctx.fill();
    }

    texture.needsUpdate = true;
}
