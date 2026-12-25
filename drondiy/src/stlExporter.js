// Exportador binario .STL 100% nativo en milímetros (1 unidad Three.js = 1 mm)
// Convierte automáticamente Y-up (Three.js) -> Z-up (Cura / PrusaSlicer / Bambu Studio) y apoya en Z = 0.
import * as THREE from './three_slim.js';

function collectTriangles(root, offsetX = 0, offsetY = 0) {
  root.updateMatrixWorld(true);
  const tris = [];
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const n = new THREE.Vector3();

  // Convertir (x, y, z) Three.js Y-up -> (x, -z, y) STL Z-up
  const toZUp = (v) => {
    const x = v.x;
    const y = -v.z;
    const z = v.y;
    v.set(x, y, z);
  };

  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity;

  const visit = (obj) => {
    if (!obj.visible || obj.userData.noExport) return;
    if (obj.isMesh) {
      const geom = obj.geometry;
      if (geom && geom.attributes.position) {
        const pos = geom.attributes.position;
        const idx = geom.index;
        const mat = obj.matrixWorld;

        const pushTri = (i0, i1, i2) => {
          vA.fromBufferAttribute(pos, i0).applyMatrix4(mat);
          vB.fromBufferAttribute(pos, i1).applyMatrix4(mat);
          vC.fromBufferAttribute(pos, i2).applyMatrix4(mat);
          toZUp(vA); toZUp(vB); toZUp(vC);

          // Mantener orientación positiva tras transformación rígida (det = +1)
          ab.subVectors(vB, vA);
          ac.subVectors(vC, vA);
          n.crossVectors(ab, ac);
          if (n.lengthSq() < 1e-12) return;
          n.normalize();

          for (const v of [vA, vB, vC]) {
            if (v.x < minX) minX = v.x;
            if (v.x > maxX) maxX = v.x;
            if (v.y < minY) minY = v.y;
            if (v.y > maxY) maxY = v.y;
            if (v.z < minZ) minZ = v.z;
          }

          tris.push([
            n.x, n.y, n.z,
            vA.x, vA.y, vA.z,
            vB.x, vB.y, vB.z,
            vC.x, vC.y, vC.z
          ]);
        };

        if (idx) {
          for (let i = 0; i < idx.count; i += 3) {
            pushTri(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
          }
        } else {
          for (let i = 0; i < pos.count; i += 3) {
            pushTri(i, i + 1, i + 2);
          }
        }
      }
    }
    for (const ch of obj.children) visit(ch);
  };
  visit(root);

  if (tris.length === 0) return { tris: [], sizeX: 0, sizeY: 0 };

  // Centrar en XY y apoyar exactamente en Z = 0
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  for (const t of tris) {
    t[3] += offsetX - cx; t[4] += offsetY - cy; t[5] -= minZ;
    t[6] += offsetX - cx; t[7] += offsetY - cy; t[8] -= minZ;
    t[9] += offsetX - cx; t[10] += offsetY - cy; t[11] -= minZ;
  }

  return {
    tris,
    sizeX: maxX - minX,
    sizeY: maxY - minY
  };
}

function encodeBinarySTL(allTris, headerLabel) {
  const count = allTris.length;
  const buf = new ArrayBuffer(84 + count * 50);
  const view = new DataView(buf);

  const hdr = `DIY Drone CAD 3D (mm) - ${headerLabel}`.slice(0, 79);
  for (let i = 0; i < hdr.length; i++) view.setUint8(i, hdr.charCodeAt(i));
  view.setUint32(80, count, true);

  let off = 84;
  for (let i = 0; i < count; i++) {
    const t = allTris[i];
    for (let k = 0; k < 12; k++) {
      view.setFloat32(off, t[k], true);
      off += 4;
    }
    view.setUint16(off, 0, true);
    off += 2;
  }
  return buf;
}

function triggerDownload(buffer, filename) {
  const blob = new Blob([buffer], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 3000);
}

export function exportPartToSTL(object3D, filename) {
  const { tris } = collectTriangles(object3D, 0, 0);
  if (!tris.length) return false;
  const buf = encodeBinarySTL(tris, filename);
  triggerDownload(buf, filename.endsWith('.stl') ? filename : `${filename}.stl`);
  return true;
}

// Exporta TODAS las piezas imprimibles ordenadas en una placa de impresión lista para el slicer
export function exportPrintPlateSTL(partGroups, filename) {
  // Desempaquetar sub-piezas individuales (como los 4 protectores de hélices) para aprovechar camas 180×180 mm
  const units = [];
  for (const g of partGroups) {
    if (!g || !g.visible) continue;
    const subItems = g.children.filter(ch => ch.userData && ch.userData.plateItem);
    if (subItems.length > 0) units.push(...subItems);
    else units.push(g);
  }

  const collected = units
    .map(g => collectTriangles(g, 0, 0))
    .filter(c => c.tris.length > 0)
    .sort((a, b) => Math.max(b.sizeX, b.sizeY) - Math.max(a.sizeX, a.sizeY));

  if (!collected.length) return false;

  // Disposición limpia en filas sobre Z = 0 con margen de 6 mm (cabe en camas 180×180 mm)
  const allTris = [];
  let cursorX = 0;
  let cursorY = 0;
  let rowMaxY = 0;
  const maxRowWidth = 178;
  const gap = 6;

  for (const item of collected) {
    if (cursorX > 0 && cursorX + item.sizeX > maxRowWidth) {
      cursorX = 0;
      cursorY += rowMaxY + gap;
      rowMaxY = 0;
    }
    const dx = cursorX + item.sizeX * 0.5;
    const dy = cursorY + item.sizeY * 0.5;
    for (const t of item.tris) {
      allTris.push([
        t[0], t[1], t[2],
        t[3] + dx, t[4] + dy, t[5],
        t[6] + dx, t[7] + dy, t[8],
        t[9] + dx, t[10] + dy, t[11]
      ]);
    }
    cursorX += item.sizeX + gap;
    if (item.sizeY > rowMaxY) rowMaxY = item.sizeY;
  }

  const buf = encodeBinarySTL(allTris, filename);
  triggerDownload(buf, filename.endsWith('.stl') ? filename : `${filename}.stl`);
  return true;
}
