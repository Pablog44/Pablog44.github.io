// Virtual Environments (Indoor Living Room + Outdoor RC Airfield) & Placeable MR Practice Props
import * as THREE from 'three';
import {
  createWoodFloorTextures,
  createRunwayTexture,
  createGrassTexture,
  createRampTexture
} from './textures.js';

export class EnvironmentManager {
  constructor(scene, collision) {
    this.scene = scene;
    this.collision = collision;

    this.mode = 'room'; // 'mr' | 'room' | 'airfield'
    this.virtualRoot = new THREE.Group();
    this.propsRoot = new THREE.Group();
    this.scene.add(this.virtualRoot, this.propsRoot);

    this.props = [];
    this.hoops = [];
    this.windsock = null;

    // Dedicated shadow-catcher floor used in Mixed Reality (transparent ground receiving shadows!)
    this.mrShadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36).rotateX(-Math.PI / 2),
      new THREE.ShadowMaterial({ opacity: 0.42, depthWrite: false })
    );
    this.mrShadowFloor.receiveShadow = true;
    this.mrShadowFloor.visible = false;
    this.scene.add(this.mrShadowFloor);

    // Subtle glowing floor grid toggle for spatial orientation in MR when calibrating
    this.mrGrid = new THREE.GridHelper(12, 24, 0x35d6ff, 0x224c64);
    this.mrGrid.material.transparent = true;
    this.mrGrid.material.opacity = 0.22;
    this.mrGrid.visible = false;
    this.scene.add(this.mrGrid);

    this.runwayTex = createRunwayTexture();
    this.rampTex = createRampTexture();
  }

  /** Switch between Mixed Reality (Passthrough), Virtual Living Room, and Outdoor RC Airfield */
  setMode(mode) {
    this.mode = mode;
    this._clearVirtual();

    if (mode === 'mr') {
      this.scene.background = null;
      this.scene.fog = null;
      this.mrShadowFloor.visible = true;
      this.mrShadowFloor.position.y = this.collision.floorY;
      this.mrGrid.visible = false;
      this.mrGrid.position.y = this.collision.floorY + 0.002;
    } else if (mode === 'room') {
      this.mrShadowFloor.visible = false;
      this.mrGrid.visible = false;
      this.scene.background = new THREE.Color(0x161a22);
      this.scene.fog = new THREE.Fog(0x161a22, 16, 32);
      this._buildLivingRoom();
    } else {
      this.mrShadowFloor.visible = false;
      this.mrGrid.visible = false;
      this.scene.background = new THREE.Color(0x8ec5f4);
      this.scene.fog = new THREE.FogExp2(0xb6d9f7, 0.0085);
      this._buildOutdoorAirfield();
    }
  }

  syncFloorHeight(y) {
    this.mrShadowFloor.position.y = y;
    this.mrGrid.position.y = y + 0.002;
  }

  setGridVisible(v) {
    this.mrGrid.visible = !!v && this.mode === 'mr';
  }

  _clearVirtual() {
    this.collision.clearBySource('virtual');
    while (this.virtualRoot.children.length) {
      const c = this.virtualRoot.children[0];
      this.virtualRoot.remove(c);
      c.traverse(o => {
        if (o.geometry) o.geometry.dispose();
      });
    }
    this.windsock = null;
  }

  /** Detailed Modern Indoor Living Room (11m x 8.5m x 3.5m) with full furniture colliders! */
  _buildLivingRoom() {
    const W = 11.0, D = 8.5, H = 3.5;
    const wood = createWoodFloorTextures();

    const addSolid = (id, mesh, opts = {}) => {
      mesh.castShadow = opts.cast !== false;
      mesh.receiveShadow = true;
      this.virtualRoot.add(mesh);
      this.collision.addStaticMesh(id, mesh, { source: 'virtual', ...opts });
      return mesh;
    };

    // Wood Parquet Floor
    const floorMat = new THREE.MeshStandardMaterial({
      map: wood.map,
      bumpMap: wood.bumpMap,
      bumpScale: 0.004,
      roughness: 0.44,
      metalness: 0.04
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), floorMat);
    floor.receiveShadow = true;
    this.virtualRoot.add(floor);
    this.collision.floorY = 0;

    // Area Rug (adds visual scale + texture contrast for RC landing approach!)
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.008, 2.2),
      new THREE.MeshStandardMaterial({ color: 0x3b4757, roughness: 0.94 })
    );
    rug.position.set(0.0, 0.004, -1.7);
    addSolid('v_rug', rug, { tag: 'floor', friction: 1.15, cast: false });

    // Walls & Ceiling (Warm plaster off-white + wooden baseboards)
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe6e1d8, roughness: 0.88 });
    const accentWallMat = new THREE.MeshStandardMaterial({ color: 0x344454, roughness: 0.82 });
    const ceilMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.92 });

    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.2), accentWallMat);
    wallBack.position.set(0, H / 2, -D / 2 - 0.1);
    addSolid('v_wall_n', wallBack, { tag: 'wall', cast: false });

    const wallFront = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.2), wallMat);
    wallFront.position.set(0, H / 2, D / 2 + 0.1);
    addSolid('v_wall_s', wallFront, { tag: 'wall', cast: false });

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, H, D), wallMat);
    wallLeft.position.set(-W / 2 - 0.1, H / 2, 0);
    addSolid('v_wall_w', wallLeft, { tag: 'wall', cast: false });

    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(0.2, H, D), wallMat);
    wallRight.position.set(W / 2 + 0.1, H / 2, 0);
    addSolid('v_wall_e', wallRight, { tag: 'wall', cast: false });

    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), ceilMat);
    ceiling.position.set(0, H + 0.1, 0);
    addSolid('v_ceil', ceiling, { tag: 'ceiling', cast: false });

    // Large sunny window frame on West wall
    const winGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 2.0).rotateY(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xfff5de })
    );
    winGlass.position.set(-W / 2 + 0.02, 1.85, -0.8);
    this.virtualRoot.add(winGlass);

    // Modern Sofa (North-West side - solid obstacle + you can even land a micro plane on it!)
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0x5c6874, roughness: 0.92 });
    const sofaSeat = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.44, 0.92), sofaMat);
    sofaSeat.position.set(-2.6, 0.22, -3.55);
    addSolid('v_sofa_seat', sofaSeat, { tag: 'couch', restitution: 0.12 });

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.50, 0.24), sofaMat);
    sofaBack.position.set(-2.6, 0.65, -3.90);
    addSolid('v_sofa_back', sofaBack, { tag: 'couch', restitution: 0.12 });

    // Coffee Table (you can drive under/around it or land on top of it!)
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x9c6e44, roughness: 0.52 });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.05, 0.68), oakMat);
    tableTop.position.set(-2.6, 0.44, -2.05);
    addSolid('v_table_top', tableTop, { tag: 'table', friction: 0.9 });

    const legMat = new THREE.MeshStandardMaterial({ color: 0x20242c, roughness: 0.4, metalness: 0.7 });
    for (const sx of [-0.55, 0.55]) {
      for (const sz of [-0.28, 0.28]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.04), legMat);
        leg.position.set(-2.6 + sx, 0.21, -2.05 + sz);
        addSolid(`v_tleg_${sx}_${sz}`, leg, { tag: 'table' });
      }
    }

    // Dining Table (East side — high landing target!)
    const diningTop = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 1.05), oakMat);
    diningTop.position.set(3.4, 0.76, -2.6);
    addSolid('v_dining_top', diningTop, { tag: 'table', friction: 0.92 });
    for (const sx of [-0.82, 0.82]) {
      for (const sz of [-0.44, 0.44]) {
        const dleg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), legMat);
        dleg.position.set(3.4 + sx, 0.37, -2.6 + sz);
        addSolid(`v_dleg_${sx}_${sz}`, dleg, { tag: 'table' });
      }
    }

    // TV Media Console along North wall
    const consoleMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.48, 0.45), oakMat);
    consoleMesh.position.set(1.2, 0.24, -3.95);
    addSolid('v_console', consoleMesh, { tag: 'table' });

    const tv = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.94, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x0c0e12, roughness: 0.15, metalness: 0.5 })
    );
    tv.position.set(1.2, 1.15, -4.18);
    addSolid('v_tv', tv, { tag: 'wall' });

    // Indoor Practice Runway Strip along open center floor (clear path for takeoff & landing!)
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(1.05, 5.6).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ map: this.runwayTex, roughness: 0.75 })
    );
    strip.position.set(0.7, 0.005, 0.8);
    strip.rotation.y = Math.PI / 2;
    strip.receiveShadow = true;
    this.virtualRoot.add(strip);

    // Built-in indoor RC jump ramp!
    this._createRampMesh('v_indoor_ramp', new THREE.Vector3(-0.2, 0, 2.3), 0.35, 0.85, 0.95, 0.22, 'virtual');
  }

  /** Spacious Outdoor RC Flying Club & Track (ideal for PCVR Link Ultra & aerobatics!) */
  _buildOutdoorAirfield() {
    const grassTex = createGrassTexture();

    // Expansive grass ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 180).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92 })
    );
    ground.receiveShadow = true;
    this.virtualRoot.add(ground);
    this.collision.floorY = 0;

    // Paved 26m x 3.6m RC Club Tarmac Runway right in front of the pilot!
    const runway = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 28).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ map: this.runwayTex, roughness: 0.72 })
    );
    runway.position.set(0, 0.008, -3.5);
    runway.rotation.y = Math.PI / 2; // runs left-to-right in front of pilot (authentic RC field layout!)
    runway.receiveShadow = true;
    this.virtualRoot.add(runway);

    // Runway edge solar markers
    const markerMat = new THREE.MeshBasicMaterial({ color: 0x55d8ff });
    for (let x = -13; x <= 13; x += 4.33) {
      for (const z of [-5.35, -1.65]) {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.14, 8), markerMat);
        m.position.set(x, 0.07, z);
        this.virtualRoot.add(m);
      }
    }

    // Pilot Box safety timber fence behind runway edge
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c5838, roughness: 0.85 });
    for (let x = -6; x <= 6; x += 2) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.95, 0.09), woodMat);
      post.position.set(x, 0.475, 1.35);
      post.castShadow = true;
      this.virtualRoot.add(post);
      this.collision.addStaticMesh(`af_post_${x}`, post, { source: 'virtual', tag: 'obstacle' });
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.08, 0.06), woodMat);
    rail.position.set(0, 0.82, 1.35);
    rail.castShadow = true;
    this.virtualRoot.add(rail);
    this.collision.addStaticMesh('af_rail', rail, { source: 'virtual', tag: 'obstacle' });

    // RC Club Windsock on pole
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.045, 3.6, 10),
      new THREE.MeshStandardMaterial({ color: 0xd8dee6, metalness: 0.6, roughness: 0.35 })
    );
    pole.position.set(14.5, 1.8, -6.5);
    pole.castShadow = true;
    this.virtualRoot.add(pole);
    this.collision.addStaticMesh('af_pole', pole, { source: 'virtual', tag: 'obstacle' });

    const sock = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 1.2, 12, 1, true).rotateZ(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xff5412, roughness: 0.7, side: THREE.DoubleSide })
    );
    sock.position.set(15.1, 3.45, -6.5);
    this.virtualRoot.add(sock);
    this.windsock = sock;

    // RC Buggy Jumps & Tabletop Ramp near track area
    this._createRampMesh('af_ramp_1', new THREE.Vector3(-4.2, 0, -8.5), 0, 1.8, 1.7, 0.42, 'virtual');
    this._createRampMesh('af_ramp_2', new THREE.Vector3(4.5, 0, -9.2), -0.4, 1.8, 1.6, 0.38, 'virtual');

    // Aerial practice hoops over the field!
    const hoopCoords = [
      [0, 3.2, -11.5, 0],
      [-9.5, 4.0, -9.0, 0.65],
      [9.5, 3.8, -9.0, -0.65],
      [0, 5.2, -19.0, 0]
    ];
    for (const [x, y, z, ry] of hoopCoords) {
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(1.45, 0.08, 12, 32),
        new THREE.MeshStandardMaterial({ color: 0xffb703, emissive: 0x331c00, roughness: 0.3 })
      );
      hoop.position.set(x, y, z);
      hoop.rotation.y = ry;
      this.virtualRoot.add(hoop);
    }

    // Surrounding stylized low-poly pine/oak trees along field perimeter
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2d5e2e, roughness: 0.85 });
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2;
      const rad = 28 + (i % 4) * 6;
      const tx = Math.cos(ang) * rad;
      const tz = Math.sin(ang) * rad - 8;
      if (Math.abs(tz + 3.5) < 6 && Math.abs(tx) < 22) continue; // keep runway approaches clear!

      const scale = 0.85 + (i % 5) * 0.25;
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.32 * scale, 2.2 * scale, 7), trunkMat);
      trunk.position.y = 1.1 * scale;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(1.7 * scale, 4.5 * scale, 8), leafMat);
      crown.position.y = 3.8 * scale;
      crown.castShadow = true;
      tree.add(trunk, crown);
      this.virtualRoot.add(tree);
    }
  }

  /** Helper: build a smooth sloped wedge ramp and register it as a solid triangle collider */
  _createRampMesh(id, pos, yaw, width, length, height, source = 'prop') {
    // Wedge profile in XY, extruded along Z then centered & rotated
    const shape = new THREE.Shape();
    shape.moveTo(-length * 0.5, 0);
    shape.lineTo(length * 0.5, 0);
    shape.lineTo(length * 0.5, height);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
    geo.translate(0, 0, -width * 0.5);
    // Rotate so ramp rises going toward -Z (forward)!
    // Currently rises along +X. RotateY(+PI/2) sends +X -> -Z!
    geo.rotateY(Math.PI / 2);

    const mat = new THREE.MeshStandardMaterial({
      map: this.rampTex,
      roughness: 0.55,
      metalness: 0.15
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.rotation.y = yaw;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const parent = source === 'prop' ? this.propsRoot : this.virtualRoot;
    parent.add(mesh);
    this.collision.addStaticMesh(id, mesh, { source, tag: 'ramp', friction: 1.05, restitution: 0.15 });
    return mesh;
  }

  /** Place interactive practice props right onto the real floor in Mixed Reality (or Virtual Room)! */
  placeProp(type, position, yaw = 0) {
    const id = `prop_${type}_${Date.now()}_${Math.floor(Math.random() * 999)}`;
    const pos = position.clone();
    pos.y = Math.max(this.collision.floorY, pos.y);

    if (type === 'ramp') {
      const m = this._createRampMesh(id, pos, yaw, 0.72, 0.82, 0.18, 'prop');
      this.props.push({ id, type, mesh: m });
      return m;
    }

    if (type === 'runway') {
      // Portable Mini Landing Strip Mat (0.85m x 3.2m) with glowing LED approach markers!
      const g = new THREE.Group();
      g.position.set(pos.x, pos.y + 0.004, pos.z);
      g.rotation.y = yaw;
      const mat = new THREE.Mesh(
        new THREE.PlaneGeometry(0.85, 3.2).rotateX(-Math.PI / 2),
        new THREE.MeshStandardMaterial({ map: this.runwayTex, roughness: 0.72, transparent: true, opacity: 0.92 })
      );
      mat.receiveShadow = true;
      g.add(mat);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0x35e8ff });
      for (const lz of [-1.55, 0, 1.55]) {
        for (const lx of [-0.44, 0.44]) {
          const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), ledMat);
          led.position.set(lx, 0.015, lz);
          g.add(led);
        }
      }
      this.propsRoot.add(g);
      this.props.push({ id, type, mesh: g });
      return g;
    }

    if (type === 'hoop') {
      // Aerial Fly-Through Gate (1.1m diameter, hovering 1.35m above floor)
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.032, 10, 28),
        new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x005577, roughness: 0.25 })
      );
      hoop.position.set(pos.x, pos.y + 1.35, pos.z);
      hoop.rotation.y = yaw;
      this.propsRoot.add(hoop);
      this.props.push({ id, type, mesh: hoop });
      this.hoops.push(hoop);
      return hoop;
    }

    if (type === 'cone') {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.075, 0.20, 12),
        new THREE.MeshStandardMaterial({ color: 0xff6200, roughness: 0.45 })
      );
      cone.position.set(pos.x, pos.y + 0.10, pos.z);
      cone.castShadow = true;
      this.propsRoot.add(cone);
      this.collision.addStaticMesh(id, cone, { source: 'prop', tag: 'obstacle', restitution: 0.35 });
      this.props.push({ id, type, mesh: cone });
      return cone;
    }

    if (type === 'wall') {
      // Manual translucent MR virtual boundary wall (for Link/PCVR when Quest mesh-detection isn't available)
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 2.2, 0.08),
        new THREE.MeshBasicMaterial({ color: 0x35d6ff, transparent: true, opacity: 0.12, wireframe: true })
      );
      wall.position.set(pos.x, pos.y + 1.1, pos.z);
      wall.rotation.y = yaw;
      this.propsRoot.add(wall);
      this.collision.addStaticMesh(id, wall, { source: 'prop', tag: 'wall', restitution: 0.3 });
      this.props.push({ id, type, mesh: wall });
      return wall;
    }
    return null;
  }

  clearProps() {
    this.collision.clearBySource('prop');
    while (this.propsRoot.children.length) {
      const c = this.propsRoot.children[0];
      this.propsRoot.remove(c);
      c.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    }
    this.props = [];
    this.hoops = [];
  }

  update(dt, time) {
    if (this.windsock) {
      this.windsock.rotation.y = Math.sin(time * 1.6) * 0.16;
      this.windsock.rotation.z = -0.08 + Math.cos(time * 2.7) * 0.05;
    }
  }
}
