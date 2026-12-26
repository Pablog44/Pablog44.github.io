// Unified Real-World (WebXR XRMesh / XRPlane) + Virtual World Collision Engine
// Supports fast 120Hz raycasts (wheels & landing gear) and sphere-triangle collision (walls, furniture, ramps, ceilings).
import * as THREE from 'three';

const _v0 = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _ab = new THREE.Vector3();
const _ac = new THREE.Vector3();
const _ap = new THREE.Vector3();
const _bp = new THREE.Vector3();
const _cp = new THREE.Vector3();
const _h  = new THREE.Vector3();
const _s  = new THREE.Vector3();
const _q  = new THREE.Vector3();
const _triClosest = new THREE.Vector3();
const _diff = new THREE.Vector3();
const _norm = new THREE.Vector3();

/** Closest point on triangle (a, b, c) to point p (Ericson Real-Time Collision Detection) */
function closestPointOnTriangle(p, a, b, c, out) {
  _ab.subVectors(b, a);
  _ac.subVectors(c, a);
  _ap.subVectors(p, a);

  const d1 = _ab.dot(_ap);
  const d2 = _ac.dot(_ap);
  if (d1 <= 0 && d2 <= 0) return out.copy(a);

  _bp.subVectors(p, b);
  const d3 = _ab.dot(_bp);
  const d4 = _ac.dot(_bp);
  if (d3 >= 0 && d4 <= d3) return out.copy(b);

  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) {
    const v = d1 / (d1 - d3);
    return out.copy(a).addScaledVector(_ab, v);
  }

  _cp.subVectors(p, c);
  const d5 = _ab.dot(_cp);
  const d6 = _ac.dot(_cp);
  if (d6 >= 0 && d5 <= d6) return out.copy(c);

  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) {
    const w = d2 / (d2 - d6);
    return out.copy(a).addScaledVector(_ac, w);
  }

  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && (d4 - d3) >= 0 && (d5 - d6) >= 0) {
    const w = (d4 - d3) / ((d4 - d3) + (d5 - d6));
    return out.copy(b).addScaledVector(_v0.subVectors(c, b), w);
  }

  const denom = 1 / (va + vb + vc);
  const v = vb * denom;
  const w = vc * denom;
  return out.copy(a).addScaledVector(_ab, v).addScaledVector(_ac, w);
}

/** Möller–Trumbore ray-triangle intersection (double-sided) */
function rayTriangle(orig, dir, a, b, c, maxDist) {
  _ab.subVectors(b, a);
  _ac.subVectors(c, a);
  _h.crossVectors(dir, _ac);
  const det = _ab.dot(_h);
  if (Math.abs(det) < 1e-7) return -1;
  const invDet = 1 / det;
  _s.subVectors(orig, a);
  const u = invDet * _s.dot(_h);
  if (u < 0 || u > 1) return -1;
  _q.crossVectors(_s, _ab);
  const v = invDet * dir.dot(_q);
  if (v < 0 || u + v > 1) return -1;
  const t = invDet * _ac.dot(_q);
  if (t > 1e-5 && t <= maxDist) return t;
  return -1;
}

/** Fast ray-AABB check (slab method) */
function rayIntersectsBox(orig, invDir, box, maxDist) {
  let tmin = (box.min.x - orig.x) * invDir.x;
  let tmax = (box.max.x - orig.x) * invDir.x;
  if (tmin > tmax) { const tmp = tmin; tmin = tmax; tmax = tmp; }

  let tymin = (box.min.y - orig.y) * invDir.y;
  let tymax = (box.max.y - orig.y) * invDir.y;
  if (tymin > tymax) { const tmp = tymin; tymin = tymax; tymax = tmp; }

  if (tmin > tymax || tymin > tmax) return false;
  if (tymin > tmin) tmin = tymin;
  if (tymax < tmax) tmax = tymax;

  let tzmin = (box.min.z - orig.z) * invDir.z;
  let tzmax = (box.max.z - orig.z) * invDir.z;
  if (tzmin > tzmax) { const tmp = tzmin; tzmin = tzmax; tzmax = tmp; }

  if (tmin > tzmax || tzmin > tmax) return false;
  if (tzmin > tmin) tmin = tzmin;
  if (tzmax < tmax) tmax = tzmax;

  return tmax >= 0 && tmin <= maxDist;
}

/**
 * Triangle Soup Collider (holds world-space triangles + AABB broadphase + optional Three.js visual helpers)
 * Used seamlessly for WebXR XRMesh, WebXR XRPlane, virtual room furniture, walls, and placeable ramps.
 */
class TriCollider {
  constructor(id, { tag = 'generic', friction = 1.0, restitution = 0.25, source = 'virtual' } = {}) {
    this.id = id;
    this.tag = tag;
    this.friction = friction;
    this.restitution = restitution;
    this.source = source; // 'xr-mesh' | 'xr-plane' | 'virtual' | 'prop'
    this.enabled = true;
    this.verts = new Float32Array(0); // flat [x0,y0,z0, x1,y1,z1, x2,y2,z2, ...] per triangle
    this.triCount = 0;
    this.box = new THREE.Box3();
    this.lastChangedTime = -1;
    this.visualGroup = null;
  }

  /** Populate world-space triangle soup from a BufferGeometry + world Matrix4 */
  setFromGeometry(geometry, matrixWorld = null) {
    const posAttr = geometry.attributes.position;
    if (!posAttr) return;
    const index = geometry.index;
    const triCount = index ? Math.floor(index.count / 3) : Math.floor(posAttr.count / 3);
    const out = new Float32Array(triCount * 9);
    this.box.makeEmpty();

    let ptr = 0;
    for (let t = 0; t < triCount; t++) {
      const i0 = index ? index.getX(t * 3) : t * 3;
      const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;

      _v0.fromBufferAttribute(posAttr, i0);
      _v1.fromBufferAttribute(posAttr, i1);
      _v2.fromBufferAttribute(posAttr, i2);

      if (matrixWorld) {
        _v0.applyMatrix4(matrixWorld);
        _v1.applyMatrix4(matrixWorld);
        _v2.applyMatrix4(matrixWorld);
      }

      // Skip degenerate sliver triangles
      _ab.subVectors(_v1, _v0);
      _ac.subVectors(_v2, _v0);
      if (_norm.crossVectors(_ab, _ac).lengthSq() < 1e-10) continue;

      out[ptr++] = _v0.x; out[ptr++] = _v0.y; out[ptr++] = _v0.z;
      out[ptr++] = _v1.x; out[ptr++] = _v1.y; out[ptr++] = _v1.z;
      out[ptr++] = _v2.x; out[ptr++] = _v2.y; out[ptr++] = _v2.z;

      this.box.expandByPoint(_v0);
      this.box.expandByPoint(_v1);
      this.box.expandByPoint(_v2);
    }

    this.verts = ptr === out.length ? out : out.subarray(0, ptr);
    this.triCount = ptr / 9;
  }
}

export class WorldCollision {
  constructor(scene) {
    this.scene = scene;
    this.colliders = new Map();
    this.xrVisualRoot = new THREE.Group();
    this.xrVisualRoot.name = 'XR_Room_Colliders';
    this.scene.add(this.xrVisualRoot);

    this.floorY = 0.0;
    this.hasSafetyFloor = true;
    this.showWireframe = false;
    this.enableOcclusion = false;

    // Shared materials for real-world WebXR planes & meshes
    this.shadowCatcherMat = new THREE.ShadowMaterial({
      opacity: 0.44,
      depthWrite: false
    });
    this.occlusionMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
      polygonOffset: true,
      polygonOffsetFactor: 2,
      polygonOffsetUnits: 2
    });
    this.wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x32e0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    this.wallWireMat = new THREE.MeshBasicMaterial({
      color: 0xffaa33,
      wireframe: true,
      transparent: true,
      opacity: 0.30,
      depthWrite: false
    });

    this.stats = {
      xrMeshes: 0,
      xrPlanes: 0,
      virtualColliders: 0,
      totalTriangles: 0
    };
  }

  setShowWireframe(show) {
    this.showWireframe = !!show;
    for (const c of this.colliders.values()) {
      if (c.visualGroup?.userData.wireMesh) {
        c.visualGroup.userData.wireMesh.visible = this.showWireframe;
      }
    }
  }

  setOcclusion(enabled) {
    this.enableOcclusion = !!enabled;
    for (const c of this.colliders.values()) {
      if (c.visualGroup?.userData.occMesh) {
        // Never occlude the floor itself to avoid tire z-fighting on slightly uneven Quest scans
        const isFloor = c.tag === 'floor';
        c.visualGroup.userData.occMesh.visible = this.enableOcclusion && !isFloor;
      }
    }
  }

  /** Register a static Three.js mesh (virtual room wall, sofa, table, ramp, etc.) as a solid collider */
  addStaticMesh(id, mesh, opts = {}) {
    mesh.updateWorldMatrix(true, false);
    const col = new TriCollider(id, { source: opts.source || 'virtual', ...opts });
    col.setFromGeometry(mesh.geometry, mesh.matrixWorld);
    this.colliders.set(id, col);
    this._recomputeStats();
    return col;
  }

  /** Add a simple Axis-Aligned Box collider directly (e.g., virtual walls or manually placed MR barriers) */
  addBoxCollider(id, center, size, opts = {}) {
    const geo = new THREE.BoxGeometry(size.x, size.y, size.z);
    const mat = new THREE.Matrix4().makeTranslation(center.x, center.y, center.z);
    const col = new TriCollider(id, { source: opts.source || 'virtual', ...opts });
    col.setFromGeometry(geo, mat);
    geo.dispose();
    this.colliders.set(id, col);
    this._recomputeStats();
    return col;
  }

  removeCollider(id) {
    const col = this.colliders.get(id);
    if (!col) return;
    if (col.visualGroup) {
      this.xrVisualRoot.remove(col.visualGroup);
      col.visualGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    }
    this.colliders.delete(id);
    this._recomputeStats();
  }

  clearBySource(source) {
    for (const [id, col] of [...this.colliders.entries()]) {
      if (col.source === source) this.removeCollider(id);
    }
  }

  /**
   * Synchronize WebXR real-world detected meshes (Quest 3 / 3S Scene Mesh)
   * and detected planes (walls, floor, tables, couches, ceiling).
   */
  updateFromXRFrame(frame, refSpace) {
    if (!frame || !refSpace) return;

    const activeIds = new Set();

    // 1. WebXR mesh-detection (XRMesh - highest fidelity real-world furniture & walls!)
    if (frame.detectedMeshes && frame.detectedMeshes.size > 0) {
      let idx = 0;
      for (const xrMesh of frame.detectedMeshes) {
        const id = xrMesh._rcId || (xrMesh._rcId = `xrmesh_${idx++}_${xrMesh.semanticLabel || 'mesh'}`);
        activeIds.add(id);

        const existing = this.colliders.get(id);
        if (existing && existing.lastChangedTime === xrMesh.lastChangedTime) continue;

        const pose = frame.getPose(xrMesh.meshSpace, refSpace);
        if (!pose) continue;

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(xrMesh.vertices), 3));
        geo.setIndex(new THREE.BufferAttribute(new Uint32Array(xrMesh.indices), 1));
        geo.computeVertexNormals();

        const mat4 = new THREE.Matrix4().fromArray(pose.transform.matrix);
        const label = (xrMesh.semanticLabel || 'mesh').toLowerCase();

        // Update or build visual helpers (shadow catcher + optional occlusion + optional wireframe)
        if (existing && existing.visualGroup) {
          this.xrVisualRoot.remove(existing.visualGroup);
          existing.visualGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); });
        }

        const vg = this._createXRVisualGroup(geo, mat4, label);
        this.xrVisualRoot.add(vg);

        const col = existing || new TriCollider(id, {
          source: 'xr-mesh',
          tag: label,
          friction: label === 'floor' ? 1.0 : 0.85,
          restitution: label === 'couch' || label === 'bed' ? 0.15 : 0.30
        });
        col.lastChangedTime = xrMesh.lastChangedTime;
        col.visualGroup = vg;
        col.setFromGeometry(geo, mat4);
        this.colliders.set(id, col);

        // Lock safety floor height to detected floor mesh if reasonable
        if (label === 'floor' && col.box.min.y > -0.6 && col.box.max.y < 0.6) {
          this.floorY = (col.box.min.y + col.box.max.y) * 0.5;
        }
      }
    }

    // 2. WebXR plane-detection (XRPlane - floor, tables, walls, ceiling)
    if (frame.detectedPlanes && frame.detectedPlanes.size > 0) {
      let pidx = 0;
      for (const xrPlane of frame.detectedPlanes) {
        const id = xrPlane._rcId || (xrPlane._rcId = `xrplane_${pidx++}_${xrPlane.semanticLabel || 'plane'}`);
        activeIds.add(id);

        const existing = this.colliders.get(id);
        if (existing && existing.lastChangedTime === xrPlane.lastChangedTime) continue;

        const pose = frame.getPose(xrPlane.planeSpace, refSpace);
        if (!pose || !xrPlane.polygon || xrPlane.polygon.length < 3) continue;

        const poly = xrPlane.polygon;
        const n = poly.length;
        // Fan triangulation of convex/star polygon in XZ plane (XRPlane lies in XZ with +Y normal)
        const positions = new Float32Array(n * 3);
        const indices = [];
        for (let i = 0; i < n; i++) {
          positions[i * 3]     = poly[i].x;
          positions[i * 3 + 1] = poly[i].y;
          positions[i * 3 + 2] = poly[i].z;
          if (i >= 1 && i < n - 1) indices.push(0, i, i + 1);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setIndex(indices);
        geo.computeVertexNormals();

        const mat4 = new THREE.Matrix4().fromArray(pose.transform.matrix);
        const label = (xrPlane.semanticLabel || (xrPlane.orientation === 'horizontal' ? 'floor' : 'wall')).toLowerCase();

        if (existing && existing.visualGroup) {
          this.xrVisualRoot.remove(existing.visualGroup);
          existing.visualGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); });
        }

        const vg = this._createXRVisualGroup(geo, mat4, label);
        this.xrVisualRoot.add(vg);

        const col = existing || new TriCollider(id, {
          source: 'xr-plane',
          tag: label,
          friction: label === 'floor' || label === 'table' ? 1.0 : 0.8,
          restitution: 0.28
        });
        col.lastChangedTime = xrPlane.lastChangedTime;
        col.visualGroup = vg;
        col.setFromGeometry(geo, mat4);
        this.colliders.set(id, col);

        if (label === 'floor' && Math.abs(pose.transform.position.y) < 0.5) {
          this.floorY = pose.transform.position.y;
        }
      }
    }

    // Remove disappeared XR meshes/planes
    for (const [id, col] of [...this.colliders.entries()]) {
      if ((col.source === 'xr-mesh' || col.source === 'xr-plane') && !activeIds.has(id)) {
        this.removeCollider(id);
      }
    }
    this._recomputeStats();
  }

  _createXRVisualGroup(geo, mat4, label) {
    const g = new THREE.Group();
    g.matrixAutoUpdate = false;
    g.matrix.copy(mat4);
    g.matrixWorldNeedsUpdate = true;

    // Shadow catcher receives crisp real-time shadows on your real house floor/sofa/tables!
    const shadowMesh = new THREE.Mesh(geo, this.shadowCatcherMat);
    shadowMesh.receiveShadow = true;
    shadowMesh.renderOrder = 1;
    g.add(shadowMesh);

    // Optional depth-only occlusion mesh (hides car behind real sofa/walls!)
    const occMesh = new THREE.Mesh(geo, this.occlusionMat);
    occMesh.renderOrder = -1;
    occMesh.visible = this.enableOcclusion && label !== 'floor';
    g.add(occMesh);

    // Optional holographic wireframe debug view so user can verify house scan!
    const isHoriz = label === 'floor' || label === 'table' || label === 'desk' || label === 'ceiling';
    const wireMesh = new THREE.Mesh(geo, isHoriz ? this.wireframeMat : this.wallWireMat);
    wireMesh.visible = this.showWireframe;
    g.add(wireMesh);

    g.userData = { shadowMesh, occMesh, wireMesh, label };
    return g;
  }

  _recomputeStats() {
    let xrMeshes = 0, xrPlanes = 0, virtualColliders = 0, totalTriangles = 0;
    for (const c of this.colliders.values()) {
      if (!c.enabled) continue;
      if (c.source === 'xr-mesh') xrMeshes++;
      else if (c.source === 'xr-plane') xrPlanes++;
      else virtualColliders++;
      totalTriangles += c.triCount;
    }
    this.stats.xrMeshes = xrMeshes;
    this.stats.xrPlanes = xrPlanes;
    this.stats.virtualColliders = virtualColliders;
    this.stats.totalTriangles = totalTriangles;
  }

  /**
   * Raycast against all enabled colliders + safety floor plane.
   * Returns null or fills `out`: { dist, point, normal, tag, friction, restitution }
   */
  raycast(origin, dir, maxDist, out) {
    let bestDist = maxDist + 1;
    let bestTag = 'floor';
    let bestFric = 1.0;
    let bestRest = 0.25;
    let nx = 0, ny = 1, nz = 0;

    // 1. Check infinite safety floor at y = this.floorY
    if (this.hasSafetyFloor && dir.y < -1e-6) {
      const tFloor = (this.floorY - origin.y) / dir.y;
      if (tFloor >= 0 && tFloor <= maxDist) {
        bestDist = tFloor;
        nx = 0; ny = 1; nz = 0;
        bestTag = 'floor';
        bestFric = 1.0;
        bestRest = 0.22;
      }
    }

    const invDir = _diff.set(
      Math.abs(dir.x) > 1e-8 ? 1 / dir.x : 1e8,
      Math.abs(dir.y) > 1e-8 ? 1 / dir.y : 1e8,
      Math.abs(dir.z) > 1e-8 ? 1 / dir.z : 1e8
    );

    // 2. Check all triangle colliders (XR meshes, XR planes, virtual room, ramps)
    for (const col of this.colliders.values()) {
      if (!col.enabled || col.triCount === 0) continue;
      if (!rayIntersectsBox(origin, invDir, col.box, Math.min(maxDist, bestDist))) continue;

      const v = col.verts;
      for (let i = 0, len = v.length; i < len; i += 9) {
        _v0.set(v[i],     v[i + 1], v[i + 2]);
        _v1.set(v[i + 3], v[i + 4], v[i + 5]);
        _v2.set(v[i + 6], v[i + 7], v[i + 8]);

        const t = rayTriangle(origin, dir, _v0, _v1, _v2, Math.min(maxDist, bestDist));
        if (t > 0 && t < bestDist) {
          bestDist = t;
          // Face normal aligned against ray direction
          _ab.subVectors(_v1, _v0);
          _ac.subVectors(_v2, _v0);
          _norm.crossVectors(_ab, _ac).normalize();
          if (_norm.dot(dir) > 0) _norm.negate();
          nx = _norm.x; ny = _norm.y; nz = _norm.z;
          bestTag = col.tag;
          bestFric = col.friction;
          bestRest = col.restitution;
        }
      }
    }

    if (bestDist > maxDist) return null;

    out.dist = bestDist;
    out.point.copy(origin).addScaledVector(dir, bestDist);
    out.normal.set(nx, ny, nz);
    out.tag = bestTag;
    out.friction = bestFric;
    out.restitution = bestRest;
    return out;
  }

  /**
   * Test a collision sphere against all colliders + safety floor.
   * Finds the deepest penetration and fills `out`: { hit, depth, normal, point, tag, restitution, friction }
   */
  resolveSphere(center, radius, out) {
    let maxDepth = 0;
    let nx = 0, ny = 1, nz = 0;
    let px = center.x, py = this.floorY, pz = center.z;
    let tag = 'floor', rest = 0.25, fric = 0.9;

    // 1. Safety floor plane
    if (this.hasSafetyFloor) {
      const pen = (this.floorY + radius) - center.y;
      if (pen > maxDepth) {
        maxDepth = pen;
        nx = 0; ny = 1; nz = 0;
        px = center.x; py = this.floorY; pz = center.z;
        tag = 'floor'; rest = 0.22; fric = 0.95;
      }
    }

    const rSq = radius * radius;
    const cx = center.x, cy = center.y, cz = center.z;

    // 2. Triangle colliders
    for (const col of this.colliders.values()) {
      if (!col.enabled || col.triCount === 0) continue;
      // Sphere vs expanded AABB broadphase
      if (
        cx + radius < col.box.min.x || cx - radius > col.box.max.x ||
        cy + radius < col.box.min.y || cy - radius > col.box.max.y ||
        cz + radius < col.box.min.z || cz - radius > col.box.max.z
      ) continue;

      const v = col.verts;
      for (let i = 0, len = v.length; i < len; i += 9) {
        _v0.set(v[i],     v[i + 1], v[i + 2]);
        _v1.set(v[i + 3], v[i + 4], v[i + 5]);
        _v2.set(v[i + 6], v[i + 7], v[i + 8]);

        // Quick tri-bbox reject
        const minX = Math.min(_v0.x, _v1.x, _v2.x);
        const maxX = Math.max(_v0.x, _v1.x, _v2.x);
        if (cx + radius < minX || cx - radius > maxX) continue;
        const minY = Math.min(_v0.y, _v1.y, _v2.y);
        const maxY = Math.max(_v0.y, _v1.y, _v2.y);
        if (cy + radius < minY || cy - radius > maxY) continue;
        const minZ = Math.min(_v0.z, _v1.z, _v2.z);
        const maxZ = Math.max(_v0.z, _v1.z, _v2.z);
        if (cz + radius < minZ || cz - radius > maxZ) continue;

        closestPointOnTriangle(center, _v0, _v1, _v2, _triClosest);
        _diff.subVectors(center, _triClosest);
        const dSq = _diff.lengthSq();
        if (dSq < rSq) {
          const dist = Math.sqrt(dSq);
          const depth = radius - dist;
          if (depth > maxDepth) {
            maxDepth = depth;
            if (dist > 1e-6) {
              nx = _diff.x / dist;
              ny = _diff.y / dist;
              nz = _diff.z / dist;
            } else {
              _ab.subVectors(_v1, _v0);
              _ac.subVectors(_v2, _v0);
              _norm.crossVectors(_ab, _ac).normalize();
              nx = _norm.x; ny = _norm.y; nz = _norm.z;
            }
            px = _triClosest.x; py = _triClosest.y; pz = _triClosest.z;
            tag = col.tag;
            rest = col.restitution;
            fric = col.friction;
          }
        }
      }
    }

    if (maxDepth <= 0) {
      out.hit = false;
      return false;
    }

    out.hit = true;
    out.depth = maxDepth;
    out.normal.set(nx, ny, nz);
    out.point.set(px, py, pz);
    out.tag = tag;
    out.restitution = rest;
    out.friction = fric;
    return true;
  }

  /** Convenience: height Above Ground Level directly beneath point `p` */
  getHeightAGL(p, maxDist = 20) {
    const hit = this.raycast(p, _v0.set(0, -1, 0), maxDist, {
      dist: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), tag: '', friction: 1, restitution: 0.2
    });
    return hit ? hit.dist : Math.max(0, p.y - this.floorY);
  }
}
