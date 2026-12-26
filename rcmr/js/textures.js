// Procedural PBR textures & studio/home environment map (zero binary assets)
import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, { repeat = [1, 1], srgb = true, aniso = 4 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

/** Generate a realistic procedural indoor+skylight PMREM environment map for metallic/clearcoat reflections */
export function createEnvMap(renderer, quality = 'high') {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1b222c);

  // Soft ceiling sky dome gradient
  const domeGeo = new THREE.SphereGeometry(20, 24, 16);
  const domeCanvas = makeCanvas(256, 128);
  const dctx = domeCanvas.getContext('2d');
  const grad = dctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, '#d8e8ff');
  grad.addColorStop(0.32, '#8fb2d6');
  grad.addColorStop(0.50, '#5a6878');
  grad.addColorStop(0.55, '#3b3630');
  grad.addColorStop(1.0, '#1e1b18');
  dctx.fillStyle = grad;
  dctx.fillRect(0, 0, 256, 128);
  const domeTex = new THREE.CanvasTexture(domeCanvas);
  domeTex.colorSpace = THREE.SRGBColorSpace;
  const domeMat = new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide });
  envScene.add(new THREE.Mesh(domeGeo, domeMat));

  // Bright window softboxes for crisp automotive & canopy specular highlights
  const addLightPanel = (w, h, color, pos, lookAt = [0, 0, 0], intensity = 3.2) => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity) });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  addLightPanel(10, 5, 0xfff6e5, [7, 8, 6], [0, 0, 0], 2.8);
  addLightPanel(9, 4, 0xd8ecff, [-8, 6, -5], [0, 0, 0], 2.2);
  addLightPanel(6, 6, 0xffffff, [0, 12, 0], [0, 0, 0], 1.8);
  addLightPanel(8, 2.5, 0xffd2a0, [0, 2.5, -10], [0, 1, 0], 1.4);

  const envRT = pmrem.fromScene(envScene, quality === 'low' ? 0.06 : 0.03);
  domeGeo.dispose();
  domeMat.dispose();
  domeTex.dispose();
  pmrem.dispose();
  return envRT.texture;
}

/** Woven 3K Carbon Fiber albedo + bump + roughness */
export function createCarbonTextures(repeat = [6, 6]) {
  const size = 128;
  const cAlb = makeCanvas(size, size);
  const cBump = makeCanvas(size, size);
  const ctxA = cAlb.getContext('2d');
  const ctxB = cBump.getContext('2d');

  ctxA.fillStyle = '#121417';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#505050';
  ctxB.fillRect(0, 0, size, size);

  const cell = 16;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const diag = ((x / cell) + (y / cell)) % 2 === 0;
      const gA = diag
        ? ctxA.createLinearGradient(x, y, x + cell, y)
        : ctxA.createLinearGradient(x, y, x, y + cell);
      gA.addColorStop(0, '#181b20');
      gA.addColorStop(0.5, diag ? '#3a404a' : '#2c313a');
      gA.addColorStop(1, '#14171c');
      ctxA.fillStyle = gA;
      ctxA.fillRect(x + 1, y + 1, cell - 2, cell - 2);

      const gB = diag
        ? ctxB.createLinearGradient(x, y, x + cell, y)
        : ctxB.createLinearGradient(x, y, x, y + cell);
      gB.addColorStop(0, '#404040');
      gB.addColorStop(0.5, '#d8d8d8');
      gB.addColorStop(1, '#404040');
      ctxB.fillStyle = gB;
      ctxB.fillRect(x + 1, y + 1, cell - 2, cell - 2);
    }
  }
  return {
    map: toTex(cAlb, { repeat, srgb: true }),
    bumpMap: toTex(cBump, { repeat, srgb: false })
  };
}

/** Aggressive RC rubber tire tread (albedo + bump) */
export function createTireTextures(style = 'buggy') {
  const w = 256, h = 256;
  const cAlb = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const a = cAlb.getContext('2d');
  const b = cBump.getContext('2d');

  a.fillStyle = '#191a1d';
  a.fillRect(0, 0, w, h);
  b.fillStyle = '#222222';
  b.fillRect(0, 0, w, h);

  if (style === 'drift') {
    // Semi-slick touring grooves
    a.strokeStyle = '#101114';
    b.strokeStyle = '#080808';
    a.lineWidth = 6;
    b.lineWidth = 8;
    for (const gx of [70, 128, 186]) {
      a.beginPath(); a.moveTo(gx, 0); a.lineTo(gx, h); a.stroke();
      b.beginPath(); b.moveTo(gx, 0); b.lineTo(gx, h); b.stroke();
    }
    for (let y = 0; y < h; y += 28) {
      b.fillStyle = '#aaaaaa';
      b.fillRect(10, y, w - 20, 20);
      a.strokeStyle = '#24262b';
      a.lineWidth = 2;
      a.beginPath();
      a.moveTo(20, y + 4); a.lineTo(118, y + 16);
      a.moveTo(236, y + 4); a.lineTo(138, y + 16);
      a.stroke();
    }
  } else {
    // Offroad / Buggy / Crawler chevron lugs
    const step = style === 'crawler' ? 32 : 24;
    for (let y = -step; y < h + step; y += step) {
      b.fillStyle = '#eaeaea';
      a.fillStyle = '#24262a';
      // Left chevron
      b.beginPath();
      b.moveTo(16, y + 4);
      b.lineTo(116, y + 12);
      b.lineTo(116, y + 12 + step * 0.48);
      b.lineTo(16, y + 4 + step * 0.48);
      b.closePath();
      b.fill();
      a.beginPath();
      a.moveTo(16, y + 4);
      a.lineTo(116, y + 12);
      a.lineTo(116, y + 12 + step * 0.48);
      a.lineTo(16, y + 4 + step * 0.48);
      a.closePath();
      a.fill();

      // Right staggered chevron
      const ys = y + step * 0.5;
      b.beginPath();
      b.moveTo(240, ys + 4);
      b.lineTo(140, ys + 12);
      b.lineTo(140, ys + 12 + step * 0.48);
      b.lineTo(240, ys + 4 + step * 0.48);
      b.closePath();
      b.fill();
      a.beginPath();
      a.moveTo(240, ys + 4);
      a.lineTo(140, ys + 12);
      a.lineTo(140, ys + 12 + step * 0.48);
      a.lineTo(240, ys + 4 + step * 0.48);
      a.closePath();
      a.fill();
    }
  }

  // Subtle rubber micro-grain
  const img = a.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 10;
    img.data[i] = Math.max(0, Math.min(255, img.data[i] + n));
    img.data[i + 1] = Math.max(0, Math.min(255, img.data[i + 1] + n));
    img.data[i + 2] = Math.max(0, Math.min(255, img.data[i + 2] + n));
  }
  a.putImageData(img, 0, 0);

  return {
    map: toTex(cAlb, { repeat: [1, 4], srgb: true }),
    bumpMap: toTex(cBump, { repeat: [1, 4], srgb: false })
  };
}

/** Brushed aluminum normal/roughness texture */
export function createBrushedMetalBump() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = 110 + Math.floor(Math.random() * 38);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  return toTex(c, { repeat: [2, 2], srgb: false });
}

/** High-contrast RC Airplane Wing Livery (top vs underside orientation stripes!) */
export function createPlaneWingTexture(variant = 'trainer') {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  if (variant === 'trainer') {
    // Classic crisp white/red/navy high-visibility trainer (Cessna/Timber inspired)
    ctx.fillStyle = '#f3f5f8';
    ctx.fillRect(0, 0, 512, 256);

    // Bold crimson leading edge & racing stripes
    ctx.fillStyle = '#d92626';
    ctx.fillRect(0, 0, 512, 62);
    ctx.fillStyle = '#182b49';
    ctx.fillRect(0, 62, 512, 16);

    // Wingtip high-vis blocks
    ctx.fillStyle = '#d92626';
    ctx.fillRect(0, 0, 74, 256);
    ctx.fillRect(438, 0, 74, 256);
    ctx.fillStyle = '#f5b800';
    ctx.fillRect(74, 0, 14, 256);
    ctx.fillRect(424, 0, 14, 256);

    // Subtle panel/rib lines for EPO/balsa realism
    ctx.strokeStyle = 'rgba(20, 30, 45, 0.14)';
    ctx.lineWidth = 2;
    for (let x = 24; x < 512; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke();
    }
    // Registration letters
    ctx.fillStyle = '#182b49';
    ctx.font = '900 36px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('EC-RCM', 165, 165);
    ctx.fillText('TRAINER', 348, 165);
  } else {
    // Aerobatic Extra 300 style: high-vis neon orange/carbon/white starburst
    ctx.fillStyle = '#191d26';
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#ff5714';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(512, 0); ctx.lineTo(470, 140); ctx.lineTo(42, 140);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f7f9fc';
    ctx.fillRect(0, 134, 512, 18);
    // Bold yellow-black underside check hint at tips
    ctx.fillStyle = '#ffd000';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(10 + i * 16, 170 + (i % 2) * 35, 16, 35);
      ctx.fillRect(438 + i * 16, 170 + (i % 2) * 35, 16, 35);
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('3D ACRO', 256, 95);
  }

  return toTex(c, { repeat: [1, 1], srgb: true });
}

/** High-contrast bottom-wing orientation stripes so pilot never loses orientation */
export function createWingBottomTexture() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffd11a';
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = '#14171f';
  for (let x = 0; x < 512; x += 64) {
    ctx.fillRect(x, 0, 32, 128);
  }
  return toTex(c, { repeat: [1, 1], srgb: true });
}

/** RC Car Racing Decal Stripe texture */
export function createCarLiveryTexture(primary = '#e12525', accent = '#ffffff', number = '44') {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, 512, 512);

  // Twin racing stripes down center
  ctx.fillStyle = accent;
  ctx.fillRect(216, 0, 32, 512);
  ctx.fillRect(264, 0, 32, 512);

  // Side accent slashes
  ctx.fillStyle = '#11151d';
  ctx.beginPath();
  ctx.moveTo(0, 180); ctx.lineTo(150, 290); ctx.lineTo(150, 390); ctx.lineTo(0, 290);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(512, 180); ctx.lineTo(362, 290); ctx.lineTo(362, 390); ctx.lineTo(512, 290);
  ctx.closePath(); ctx.fill();

  // Number plate circle
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(256, 256, 56, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#11151d'; ctx.stroke();
  ctx.fillStyle = '#11151d';
  ctx.font = '900 54px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(number, 256, 260);

  return toTex(c, { repeat: [1, 1], srgb: true });
}

/** Realistic wood parquet floor texture for Virtual Living Room */
export function createWoodFloorTextures() {
  const w = 512, h = 512;
  const cAlb = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const a = cAlb.getContext('2d');
  const b = cBump.getContext('2d');

  const rows = 8;
  const rowH = h / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 128 + (r * 37) % 90;
    for (let x = -256; x < w + 256; x += 256) {
      const px = x + offset;
      const hue = 27 + (Math.sin(r * 13 + x) * 4);
      const light = 42 + ((Math.abs(r * 7 + x) % 13) - 6);
      a.fillStyle = `hsl(${hue}, 38%, ${light}%)`;
      a.fillRect(px, r * rowH, 254, rowH - 2);

      // Wood grain lines
      a.strokeStyle = `hsla(${hue - 3}, 42%, ${light - 10}%, 0.35)`;
      a.lineWidth = 1.5;
      for (let g = 4; g < rowH - 4; g += 5) {
        a.beginPath();
        a.moveTo(px, r * rowH + g);
        a.bezierCurveTo(px + 85, r * rowH + g + 2, px + 170, r * rowH + g - 2, px + 254, r * rowH + g);
        a.stroke();
      }

      b.fillStyle = '#b0b0b0';
      b.fillRect(px + 1, r * rowH + 1, 252, rowH - 3);
      b.strokeStyle = '#303030';
      b.lineWidth = 2;
      b.strokeRect(px, r * rowH, 255, rowH - 1);
    }
  }
  return {
    map: toTex(cAlb, { repeat: [5, 4], srgb: true }),
    bumpMap: toTex(cBump, { repeat: [5, 4], srgb: false })
  };
}

/** Runway tarmac texture with threshold bars, centerline & RC airfield markings */
export function createRunwayTexture() {
  const w = 512, h = 1024;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  // Asphalt base with speckle
  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 14000; i++) {
    const v = 35 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }

  // Edge sidelines
  ctx.fillStyle = '#e8edf2';
  ctx.fillRect(24, 16, 12, h - 32);
  ctx.fillRect(w - 36, 16, 12, h - 32);

  // Threshold piano keys (both ends)
  for (let i = 0; i < 6; i++) {
    const x = 68 + i * 64;
    ctx.fillRect(x, 36, 36, 90);
    ctx.fillRect(x, h - 126, 36, 90);
  }

  // Runway numbers
  ctx.fillStyle = '#f2f5f8';
  ctx.font = '900 72px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('09', w / 2, 210);
  ctx.save();
  ctx.translate(w / 2, h - 210);
  ctx.rotate(Math.PI);
  ctx.fillText('27', 0, 0);
  ctx.restore();

  // Dashed centerline
  for (let y = 260; y < h - 260; y += 92) {
    ctx.fillRect(w / 2 - 8, y, 16, 52);
  }

  // Touchdown zone bars
  ctx.fillStyle = '#f5c431';
  ctx.fillRect(90, 310, 42, 18);
  ctx.fillRect(w - 132, 310, 42, 18);
  ctx.fillRect(90, h - 328, 42, 18);
  ctx.fillRect(w - 132, h - 328, 42, 18);

  return toTex(c, { repeat: [1, 1], srgb: true });
}

/** Grass / Airfield ground texture */
export function createGrassTexture() {
  const w = 256, h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3a5f32';
  ctx.fillRect(0, 0, w, h);
  // Subtle mowed stripes
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(0, 0, w / 2, h);
  for (let i = 0; i < 6000; i++) {
    const g = 75 + Math.floor(Math.random() * 55);
    const r = Math.floor(g * 0.58);
    const b = Math.floor(g * 0.42);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 3);
  }
  return toTex(c, { repeat: [18, 18], srgb: true });
}

/** Spinning propeller motion-blur disc texture */
export function createPropBlurTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = size / 2, cy = size / 2;

  ctx.clearRect(0, 0, size, size);
  const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, size * 0.48);
  g.addColorStop(0.0, 'rgba(30,34,40,0.0)');
  g.addColorStop(0.18, 'rgba(30,34,40,0.42)');
  g.addColorStop(0.76, 'rgba(40,45,52,0.22)');
  g.addColorStop(0.88, 'rgba(255,220,40,0.68)'); // High-vis safety yellow prop tips!
  g.addColorStop(0.96, 'rgba(255,220,40,0.18)');
  g.addColorStop(1.0, 'rgba(255,220,40,0.0)');

  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  // Subtle swept blade streaks
  for (let a = 0; a < 2; a++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a * Math.PI);
    const sg = ctx.createLinearGradient(0, -18, 0, 18);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, 'rgba(255,255,255,0.20)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(10, -18, size * 0.44, 36);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Checkered ramp grip texture */
export function createRampTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#252932';
  ctx.fillRect(0, 0, 256, 256);
  // Safety chevrons pointing forward
  ctx.fillStyle = '#f5a623';
  for (let y = 16; y < 256; y += 56) {
    ctx.beginPath();
    ctx.moveTo(40, y + 32);
    ctx.lineTo(128, y);
    ctx.lineTo(216, y + 32);
    ctx.lineTo(216, y + 48);
    ctx.lineTo(128, y + 16);
    ctx.lineTo(40, y + 48);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#ff6b00';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 246);
  return toTex(c, { repeat: [1, 1], srgb: true });
}
