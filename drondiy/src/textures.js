// Texturas PBR 100% procedurales en Canvas (alta resolución, relación de aspecto correcta, cero CORS)
import * as THREE from './three_slim.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

// 1. Relieve FDM fino (capas 0.16 mm realistas sin exagerar artefactos)
export function createFDMBumpTexture() {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 4) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 4);
    grad.addColorStop(0.0, '#666666');
    grad.addColorStop(0.35, '#9d9d9d');
    grad.addColorStop(0.70, '#909090');
    grad.addColorStop(1.0, '#646464');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, 256, 4);
  }
  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const v = 118 + ((i * 29) % 24);
    ctx.fillStyle = `rgba(${v},${v},${v},0.14)`;
    ctx.fillRect(x, y, 3, 1);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

// 2. Metal cepillado fino para acero inoxidable 8520 y blindajes RF
export function createBrushedMetalTexture() {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#cfd7e2';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const shade = 192 + Math.sin(y * 0.7) * 12 + (((y * 53) % 17) - 8);
    ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 6})`;
    ctx.fillRect(0, y, 256, 1);
  }
  for (let i = 0; i < 420; i++) {
    const y = (i * 97) % 256;
    const x = (i * 41) % 256;
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.22)' : 'rgba(60,70,85,0.14)';
    ctx.fillRect(x, y, 48, 1);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// 3. Texturas detalladas de PCB
export function createPCBTexture(kind) {
  const [c, ctx] = makeCanvas(512, 512);

  if (kind === 'esp32cam') {
    ctx.fillStyle = '#141a21';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#1f2e3a';
    ctx.lineWidth = 4;
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.moveTo(42, 40 + i * 24);
      ctx.lineTo(130 + (i % 4) * 28, 40 + i * 24);
      ctx.lineTo(160 + (i % 4) * 28, 70 + i * 24);
      ctx.lineTo(470, 70 + i * 24);
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const y = 78 + i * 48;
      for (const x of [26, 486]) {
        ctx.fillStyle = '#d4a644';
        ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#090d12';
        ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.strokeStyle = '#e5b94c';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(95, 52); ctx.lineTo(95, 22); ctx.lineTo(145, 22); ctx.lineTo(145, 48);
    ctx.lineTo(195, 48); ctx.lineTo(195, 22); ctx.lineTo(245, 22); ctx.lineTo(245, 48);
    ctx.lineTo(295, 48); ctx.lineTo(295, 22); ctx.lineTo(355, 22);
    ctx.stroke();

    ctx.fillStyle = '#dce6f2';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('ESP32-CAM', 110, 118);
    ctx.font = '18px monospace';
    ctx.fillStyle = '#9db4cc';
    ctx.fillText('AI-THINKER · OV2640', 110, 146);
    ctx.fillText('Wi-Fi 2.4G · DIY DRONE', 110, 444);

    const leftPins = ['5V', 'GND', 'IO12', 'IO13', 'IO15', 'IO14', 'IO2', 'IO4'];
    const rightPins = ['3V3', 'IO16', 'IO0', 'GND', 'VCC', 'U0R', 'U0T', 'GND'];
    ctx.font = 'bold 15px monospace';
    ctx.fillStyle = '#cfdbe8';
    for (let i = 0; i < 8; i++) {
      const y = 83 + i * 48;
      ctx.fillText(leftPins[i], 46, y);
      ctx.fillText(rightPins[i], 426, y);
    }
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.strokeRect(110, 165, 290, 230);
  } else if (kind === 'power_imu') {
    ctx.fillStyle = '#0f4c2f';
    ctx.fillRect(0, 0, 512, 512);
    for (let x = 32; x < 490; x += 36) {
      for (let y = 32; y < 490; y += 36) {
        ctx.fillStyle = '#c89e3c';
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#071a10';
        ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.strokeStyle = '#1f7a4c';
    ctx.lineWidth = 14;
    ctx.strokeRect(48, 48, 416, 416);
    ctx.fillStyle = '#ecfdf5';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('4x SI2302 + IMU', 116, 86);
    ctx.font = '20px monospace';
    ctx.fillText('M1   M2   M3   M4', 130, 452);
  } else if (kind === 'aio_fc') {
    ctx.fillStyle = '#11161f';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#1f3042';
    ctx.lineWidth = 5;
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(256, 256);
      ctx.lineTo(256 + Math.cos(ang) * 230, 256 + Math.sin(ang) * 230);
      ctx.stroke();
    }
    const corners = [[68, 68], [444, 68], [68, 444], [444, 444]];
    for (const [cx, cy] of corners) {
      for (let k = -1; k <= 1; k++) {
        ctx.fillStyle = '#e5b94c';
        ctx.fillRect(cx + k * 24 - 8, cy - 12, 16, 24);
      }
    }
    ctx.fillStyle = '#090b10';
    ctx.fillRect(192, 192, 128, 128);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.strokeRect(192, 192, 128, 128);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('F411 AIO', 204, 248);
    ctx.font = '17px monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('5A ELRS 2.4G', 196, 278);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('▲ FRONT', 208, 148);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// 4. Etiqueta de batería LiPo con relación de aspecto NÍTIDA (sideBanner para stick largo 58×6.4 mm!)
export function createLiPoTexture(isHV, sideBanner = false) {
  const W = sideBanner ? 1024 : 512;
  const H = sideBanner ? 160 : 256;
  const [c, ctx] = makeCanvas(W, H);

  const g = ctx.createLinearGradient(0, 0, W, H);
  if (isHV) {
    g.addColorStop(0, '#1e293b');
    g.addColorStop(0.5, '#0f172a');
    g.addColorStop(1, '#1e293b');
  } else {
    g.addColorStop(0, '#cfd6df');
    g.addColorStop(0.5, '#eaeff5');
    g.addColorStop(1, '#b6c0cc');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Franja de color + Kapton en extremo
  ctx.fillStyle = isHV ? '#0ea5e9' : '#f97316';
  ctx.fillRect(0, 0, W, sideBanner ? 24 : 34);

  ctx.fillStyle = 'rgba(217, 119, 6, 0.85)';
  ctx.fillRect(0, 0, sideBanner ? 74 : 46, H);

  if (sideBanner) {
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 50px system-ui, sans-serif';
    ctx.fillText(isHV ? 'LiHV 1S 450mAh' : 'LiPo 1S 550mAh', 102, 86);
    ctx.fillStyle = isHV ? '#38bdf8' : '#ea580c';
    ctx.font = 'bold 34px monospace';
    ctx.fillText(isHV ? '3.8V · 80C · 1.71Wh · BT2.0' : '3.7V · 30C · 2.04Wh', 102, 134);
  } else {
    ctx.fillStyle = isHV ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillText(isHV ? 'LiHV 1S 450mAh' : 'LiPo 1S 550mAh', 74, 108);
    ctx.font = 'bold 30px monospace';
    ctx.fillStyle = isHV ? '#38bdf8' : '#ea580c';
    ctx.fillText(isHV ? '3.8V · 80C · 1.71Wh' : '3.7V · 30C · 2.04Wh', 74, 156);
    ctx.font = '20px monospace';
    ctx.fillStyle = isHV ? '#94a3b8' : '#475569';
    ctx.fillText('HIGH DISCHARGE · DIY MICRO DRONE', 74, 206);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// 5. Base técnica de estudio / cama de impresión 180×180 mm
export function createBuildPlateTexture(dark) {
  const [c, ctx] = makeCanvas(1024, 1024);

  ctx.fillStyle = dark ? '#0b101b' : '#e9eef5';
  ctx.fillRect(0, 0, 1024, 1024);

  const step = 32;
  ctx.strokeStyle = dark ? 'rgba(100, 148, 220, 0.08)' : 'rgba(30, 50, 90, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 1024; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
  }

  ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.14)';
  ctx.lineWidth = 1.5;
  for (let i = 512 % 160; i <= 1024; i += 160) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
  }

  const bed = 576;
  const off = (1024 - bed) / 2;
  ctx.strokeStyle = dark ? 'rgba(249, 115, 22, 0.45)' : 'rgba(234, 88, 12, 0.55)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 8]);
  ctx.strokeRect(off, off, bed, bed);
  ctx.setLineDash([]);

  ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.20)' : 'rgba(14, 165, 233, 0.26)';
  ctx.lineWidth = 1.5;
  for (const r of [160, 260]) {
    ctx.beginPath(); ctx.arc(512, 512, r, 0, Math.PI * 2); ctx.stroke();
  }

  ctx.fillStyle = dark ? 'rgba(249, 115, 22, 0.72)' : 'rgba(194, 65, 12, 0.8)';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('CAMA FDM 180 × 180 mm (ESCALA REAL 1:1)', off + 14, off + bed - 14);
  ctx.fillStyle = dark ? 'rgba(56, 189, 248, 0.7)' : 'rgba(3, 105, 161, 0.75)';
  ctx.fillText('▲ FRONT (+Z)', 442, off + 28);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
