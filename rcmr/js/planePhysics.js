// Realistic 120Hz 6-DOF RC Airplane Aerodynamics & Tricycle Landing Gear Physics Engine
// Features: NACA airfoil lift/stall curve, induced + parasitic drag, ground effect, propwash over tail,
// adverse yaw, dihedral stability, steerable spring-damper tricycle landing gear (takeoff & landing!),
// SAFE / AS3X / ACRO flight stabilization modes, Indoor Micro-RC & Outdoor Park-Flyer scales.
import * as THREE from 'three';

const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _down = new THREE.Vector3();
const _invQ = new THREE.Quaternion();
const _vBody = new THREE.Vector3();
const _wBody = new THREE.Vector3();
const _forceBody = new THREE.Vector3();
const _torqueBody = new THREE.Vector3();
const _forceWorld = new THREE.Vector3();
const _torqueWorld = new THREE.Vector3();
const _angAcc = new THREE.Vector3();
const _dq = new THREE.Quaternion();
const _origin = new THREE.Vector3();
const _r = new THREE.Vector3();
const _vPt = new THREE.Vector3();
const _wFwd = new THREE.Vector3();
const _wRight = new THREE.Vector3();
const _tmpV = new THREE.Vector3();
const _tmpV2 = new THREE.Vector3();
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');

const _rayHit = {
  dist: 0,
  point: new THREE.Vector3(),
  normal: new THREE.Vector3(),
  tag: '',
  friction: 1,
  restitution: 0.2
};
const _sphereHit = {
  hit: false,
  depth: 0,
  normal: new THREE.Vector3(),
  point: new THREE.Vector3(),
  tag: '',
  restitution: 0.2,
  friction: 0.8
};

export const PLANE_PRESETS = {
  trainer: {
    name: 'Trainer Ala Alta (Tipo Timber/Cessna)',
    // Tuned for ultra-realistic Indoor Micro-RC (UMX class) when flightEnv='indoor'
    // and Park-Flyer class when flightEnv='park'!
    wingSpan: 0.82,
    wingArea: 0.125,     // m^2
    chord: 0.148,
    aspectRatio: 5.5,
    massIndoor: 0.072,   // 72g UMX indoor micro-trainer -> ultra-short living-room takeoff (~2.5 m/s!)
    massPark: 0.560,     // 560g 1.1m park flyer -> crisp outdoor speed (~6.5 m/s takeoff!)
    thrustRatioIndoor: 1.48,
    thrustRatioPark: 1.55,
    vPitchIndoor: 7.4,
    vPitchPark: 21.0,
    CL0: 0.36,           // Cambered NACA 2412 airfoil generates lift at 0 deg AoA!
    CLa: 4.9,
    alphaStall: 0.27,    // ~15.5 deg gentle stall
    CD0: 0.062,
    flapCL: 0.52,
    flapCD: 0.135,
    CmAlpha: 0.65,       // Strong positive pitch stability
    ClBeta: 0.24,        // High-wing dihedral self-righting stability
    CnBeta: 0.26,        // Strong weathercock directional stability
    ailAuth: 0.44,
    elevAuth: 0.56,
    rudAuth: 0.34,
    adverseYaw: 0.055,
    dampRoll: 0.52,
    dampPitch: 0.62,
    dampYaw: 0.45
  },
  acro: {
    name: 'Acrobático 3D (Extra 300)',
    wingSpan: 0.78,
    wingArea: 0.132,
    chord: 0.165,
    aspectRatio: 4.8,
    massIndoor: 0.082,   // 82g indoor 3D profile/foamy acro
    massPark: 0.620,
    thrustRatioIndoor: 2.05, // Unlimited vertical & prop-hang capable!
    thrustRatioPark: 2.15,
    vPitchIndoor: 9.0,
    vPitchPark: 26.0,
    CL0: 0.02,           // Symmetric NACA 0012 airfoil -> flies identically upright or inverted!
    CLa: 5.1,
    alphaStall: 0.31,    // ~18 deg
    CD0: 0.042,
    flapCL: 0.28,
    flapCD: 0.055,
    CmAlpha: 0.38,
    ClBeta: 0.04,        // Neutral roll stability for inverted & knife-edge!
    CnBeta: 0.24,
    ailAuth: 0.78,       // Snappy roll rate!
    elevAuth: 0.78,
    rudAuth: 0.56,
    adverseYaw: 0.025,
    dampRoll: 0.34,
    dampPitch: 0.42,
    dampYaw: 0.34
  }
};

export class RCPlanePhysics {
  constructor(collision, variant = 'trainer') {
    this.collision = collision;
    this.scale = 1.0;
    this.flightEnv = 'indoor'; // 'indoor' (slow living-room UMX speed!) | 'park' (full outdoor airfield speed!)

    this.pos = new THREE.Vector3(0, 0.2, -1.5);
    this.vel = new THREE.Vector3();
    this.quat = new THREE.Quaternion();
    this.angVel = new THREE.Vector3();

    // Real RC Pilot Settings
    this.flightMode = 'SAFE'; // 'SAFE' (Principiante) | 'AS3X' (Intermedio) | 'ACRO' (Experto)
    this.dualRate = 0.85;     // 0.55 (Low Rates) .. 1.0 (High Rates)
    this.expo = 0.30;         // 0 .. 0.65 cubic expo around center
    this.flaps = 0;           // 0, 0.5, 1.0
    this.wind = new THREE.Vector3(0, 0, 0);

    // State & Telemetry
    this.throttle = 0;
    this.rpmNorm = 0;
    this.propAngle = 0;
    this.airspeed = 0;        // m/s
    this.groundSpeed = 0;
    this.aoaDeg = 0;
    this.altitudeAGL = 0;
    this.verticalSpeed = 0;
    this.stalling = false;
    this.onGround = true;
    this.wasOnGround = true;
    this.crashed = false;
    this.gearComp = [0, 0, 0];
    this.wheelSpin = 0;

    // Control surfaces state (for realistic 3D servo animation!)
    this.ctrl = { aileron: 0, elevator: 0, rudder: 0, flaps: 0 };

    // Events emitted to UI/Audio/Haptics
    this.lastImpact = 0;
    this.lastImpactPos = new THREE.Vector3();
    this.lastLanding = null;  // { vspeed, rating, color } emitted on clean touchdown!
    this.airborneTime = 0;

    this.gear = [
      { name: 'nose',  mount: new THREE.Vector3(0,     -0.030, -0.175), restLen: 0.074, wheelR: 0.022, steerable: true,  comp: 0, prevComp: 0, grounded: false },
      { name: 'mainL', mount: new THREE.Vector3(-0.10, -0.028,  0.022), restLen: 0.076, wheelR: 0.022, steerable: false, comp: 0, prevComp: 0, grounded: false },
      { name: 'mainR', mount: new THREE.Vector3( 0.10, -0.028,  0.022), restLen: 0.076, wheelR: 0.022, steerable: false, comp: 0, prevComp: 0, grounded: false }
    ];

    this.setVariant(variant);
  }

  setVariant(v) {
    this.variant = PLANE_PRESETS[v] ? v : 'trainer';
    this.p = PLANE_PRESETS[this.variant];
    this._updateDerived();
  }

  setFlightEnv(env) {
    this.flightEnv = env === 'park' ? 'park' : 'indoor';
    this._updateDerived();
  }

  setScale(scale) {
    this.scale = Math.max(0.60, Math.min(1.6, scale));
    this._updateDerived();
  }

  _updateDerived() {
    const p = this.p;
    const isPark = this.flightEnv === 'park';
    this.mass = isPark ? p.massPark : p.massIndoor;
    this.invMass = 1 / this.mass;
    this.maxThrust = this.mass * 9.81 * (isPark ? p.thrustRatioPark : p.thrustRatioIndoor);
    this.vPitchMax = isPark ? p.vPitchPark : p.vPitchIndoor;

    const s = this.scale;
    const b = p.wingSpan * s;
    const l = 0.62 * s;
    const m = this.mass;
    // Realistic RC airplane principal moments of inertia
    this.invInertia = new THREE.Vector3(
      1 / Math.max(1e-4, m * l * l * 0.11), // Pitch (X)
      1 / Math.max(1e-4, m * (b * b + l * l) * 0.10), // Yaw (Y)
      1 / Math.max(1e-4, m * b * b * 0.085) // Roll (Z)
    );

    // Airframe collision points (nose/prop, wingtips, tail fin, belly)
    this.hullPts = [
      { pt: new THREE.Vector3(0, 0, -0.265), r: 0.032, part: 'nose' },
      { pt: new THREE.Vector3(-p.wingSpan * 0.49, 0.05, -0.02), r: 0.030, part: 'wingL' },
      { pt: new THREE.Vector3( p.wingSpan * 0.49, 0.05, -0.02), r: 0.030, part: 'wingR' },
      { pt: new THREE.Vector3(0, 0.11, 0.31), r: 0.028, part: 'tail' },
      { pt: new THREE.Vector3(0, -0.03, 0.02), r: 0.034, part: 'belly' }
    ];
  }

  /** Place airplane cleanly on its landing gear on the floor/runway facing `yaw` */
  reset(position, yaw = 0) {
    const s = this.scale;
    const gearStandH = (0.030 + 0.074 + 0.022) * s; // ~0.126m
    this.pos.copy(position);
    this.pos.y = Math.max(this.pos.y, this.collision.floorY + gearStandH);
    this.vel.set(0, 0, 0);
    this.angVel.set(0, 0, 0);
    this.quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    this.throttle = 0;
    this.rpmNorm = 0;
    this.crashed = false;
    this.stalling = false;
    this.onGround = true;
    this.wasOnGround = true;
    this.airborneTime = 0;
    this.lastLanding = null;
    for (const g of this.gear) {
      g.comp = 0;
      g.prevComp = 0;
      g.grounded = true;
    }
  }

  _applyExpo(x, expo) {
    return x * (1 - expo) + x * x * x * expo;
  }

  /**
   * Step 6-DOF aerodynamics & tricycle landing gear by fixed dt (1/120s).
   * inputs: { throttle (0..1), aileron (-1 L .. +1 R), elevator (-1 down .. +1 up), rudder (-1 L .. +1 R), brake (bool) }
   */
  step(dt, inputs) {
    const p = this.p;
    const s = this.scale;
    const rho = 1.225;

    // Smooth brushless ESC motor spool-up
    const targetThr = this.crashed ? 0 : Math.max(0, Math.min(1, inputs.throttle || 0));
    this.throttle += (targetThr - this.throttle) * Math.min(1, dt * 11);
    this.rpmNorm = this.throttle;
    this.propAngle += (4 + this.rpmNorm * 145) * dt;

    // Apply Expo & Dual-Rate to pilot stick commands
    let ailCmd = this._applyExpo(Math.max(-1, Math.min(1, inputs.aileron || 0)), this.expo) * this.dualRate;
    let elevCmd = this._applyExpo(Math.max(-1, Math.min(1, inputs.elevator || 0)), this.expo) * this.dualRate;
    let rudCmd = this._applyExpo(Math.max(-1, Math.min(1, inputs.rudder || 0)), this.expo) * this.dualRate;
    const brake = !!inputs.brake || (this.throttle < 0.04 && elevCmd < -0.45);

    // Body basis vectors in world space
    _fwd.set(0, 0, -1).applyQuaternion(this.quat);
    _right.set(1, 0, 0).applyQuaternion(this.quat);
    _up.set(0, 1, 0).applyQuaternion(this.quat);
    _down.copy(_up).negate();
    _invQ.copy(this.quat).invert();

    // Relative airflow velocity (World -> Body frame)
    _vBody.copy(this.vel).sub(this.wind).applyQuaternion(_invQ);
    _wBody.copy(this.angVel).applyQuaternion(_invQ);

    const u = -_vBody.z; // forward airspeed (+ when flying toward -Z)
    const v =  _vBody.x; // right sideslip
    const w =  _vBody.y; // upward velocity (-w = positive AoA!)
    const airspeed = _vBody.length();
    this.airspeed = airspeed;
    this.groundSpeed = Math.hypot(this.vel.x, this.vel.z);
    this.verticalSpeed = this.vel.y;

    // Height Above Ground Level (for Ground Effect & telemetry!)
    this.altitudeAGL = Math.max(0, this.collision.getHeightAGL(this.pos, 30) - 0.12 * s);
    const groundEffect = Math.max(0, Math.min(1, 1 - this.altitudeAGL / (p.wingSpan * s)));

    // --- 1. SAFE / AS3X Flight Controller Mixing (just like real Spektrum RC receivers!) ---
    if (!this.crashed && !this.onGround && this.flightMode !== 'ACRO') {
      _euler.setFromQuaternion(this.quat, 'YXZ');
      const pitchRad = _euler.x; // + = nose up
      const rollRad  = -_euler.z; // + = bank right (since -rotZ rolls right)

      if (this.flightMode === 'SAFE') {
        // Beginner SAFE: Angle-command mode with bank (±36°) & pitch (±26°) envelope protection!
        const maxBank = 0.63;  // 36 deg
        const maxPitch = 0.45; // 26 deg
        const targetRoll = ailCmd * maxBank;
        const targetPitch = elevCmd * maxPitch + 0.03; // slight level trim

        const rollErr = targetRoll - rollRad;
        const pitchErr = targetPitch - pitchRad;

        // PD stabilization into control surfaces
        ailCmd = Math.max(-1, Math.min(1, rollErr * 2.4 + _wBody.z * 0.28));
        elevCmd = Math.max(-1, Math.min(1, pitchErr * 2.5 - _wBody.x * 0.25));
        // Auto-coordinated gentle rudder assist in turns for effortless beginner flying!
        rudCmd = Math.max(-1, Math.min(1, rudCmd + ailCmd * 0.22 + _wBody.y * 0.16));
      } else if (this.flightMode === 'AS3X') {
        // Intermediate AS3X: 3-axis gyro rate damping + soft 70 deg bank guard
        const maxBank = 1.22;
        let bankGuard = 0;
        if (Math.abs(rollRad) > maxBank) bankGuard = -Math.sign(rollRad) * (Math.abs(rollRad) - maxBank) * 2.2;
        ailCmd = Math.max(-1, Math.min(1, ailCmd + bankGuard + _wBody.z * 0.16));
        elevCmd = Math.max(-1, Math.min(1, elevCmd - _wBody.x * 0.16));
        rudCmd = Math.max(-1, Math.min(1, rudCmd + _wBody.y * 0.18));
      }
    }

    // Smooth servo actuator lag (real 9g RC micro servos take ~0.07s!)
    const servoRate = Math.min(1, dt * 22);
    this.ctrl.aileron  += (ailCmd  - this.ctrl.aileron)  * servoRate;
    this.ctrl.elevator += (elevCmd - this.ctrl.elevator) * servoRate;
    this.ctrl.rudder   += (rudCmd  - this.ctrl.rudder)   * servoRate;
    this.ctrl.flaps    += (this.flaps - this.ctrl.flaps) * Math.min(1, dt * 4);

    // --- 2. Aerodynamic Angles (Angle of Attack & Sideslip) ---
    const alpha = airspeed > 0.25 ? Math.atan2(-w, Math.max(0.15, Math.abs(u))) : 0;
    const beta  = airspeed > 0.25 ? Math.atan2(v, Math.max(0.20, Math.abs(u))) : 0;
    this.aoaDeg = alpha * (180 / Math.PI);

    // Smooth Stall Curve (NACA airfoil + realistic post-stall drop)
    const absA = Math.abs(alpha);
    const stallAlpha = p.alphaStall + this.ctrl.flaps * 0.04;
    let CL;
    if (absA <= stallAlpha) {
      CL = p.CL0 + p.CLa * alpha + p.flapCL * this.ctrl.flaps;
      this.stalling = false;
    } else {
      // Smooth blend into post-stall deep-stall region
      const over = Math.min(1, (absA - stallAlpha) / 0.22);
      const clEdge = p.CL0 + p.CLa * Math.sign(alpha) * stallAlpha + p.flapCL * this.ctrl.flaps;
      const clPost = 1.05 * Math.sin(2 * alpha);
      CL = clEdge * (1 - over) + clPost * over;
      this.stalling = !this.onGround && airspeed > 0.8 && u > 0;
    }

    // Ground effect increases lift & lowers induced drag right above floor/runway!
    CL *= (1 + 0.16 * groundEffect);
    const inducedCD = (CL * CL) / (Math.PI * p.aspectRatio * 0.82) * (1 - 0.42 * groundEffect);
    const stallCD = this.stalling ? 0.45 * Math.sin(alpha) * Math.sin(alpha) : 0;
    const CD = p.CD0 + p.flapCD * this.ctrl.flaps + inducedCD + stallCD;

    // Wing scaling factor
    const areaScale = this.flightEnv === 'park' ? 1.45 : 1.0;
    const S = p.wingArea * areaScale * s * s;
    const b = p.wingSpan * s;
    const c = p.chord * s;

    // Dynamic pressure q = 0.5 * rho * V^2
    const qDyn = 0.5 * rho * airspeed * airspeed;

    // Propwash slipstream velocity over tail surfaces (allows realistic taxi & low-speed flare!)
    const washV = this.throttle * (this.flightEnv === 'park' ? 7.5 : 4.2);
    const vTailSq = u * u + washV * washV;
    const qTail = 0.5 * rho * vTailSq;
    // Partial propwash over inner wing/ailerons on Acro plane
    const qWing = 0.5 * rho * (airspeed * airspeed + (this.variant === 'acro' ? 0.35 : 0.10) * washV * washV);

    // --- 3. Aerodynamic Forces in Body Frame ---
    const liftMag = qDyn * S * CL;
    const dragMag = qDyn * S * CD;

    const sinA = Math.sin(alpha);
    const cosA = Math.cos(alpha);
    // Exact 3D drag vector always opposes relative body airflow (_vBody) even in stalls/tailslides!
    let fX = 0, fY = 0, fZ = 0;
    if (airspeed > 0.05) {
      const invV = 1 / airspeed;
      fX += -dragMag * (_vBody.x * invV);
      fY += -dragMag * (_vBody.y * invV);
      fZ += -dragMag * (_vBody.z * invV);
    }
    // Lift perpendicular to airflow in body YZ plane (fades cleanly if sliding backwards)
    const fwdBlend = Math.max(0, Math.min(1, (u + 0.2) * 2.5));
    fY += liftMag * cosA * fwdBlend;
    fZ += -liftMag * sinA * fwdBlend;

    // Fuselage/Vertical fin side-force resisting sideslip
    fX += -qDyn * S * 0.55 * beta;

    // Propeller Thrust along -Z (forward!) with dynamic pitch speed falloff
    const thrustFalloff = Math.max(0.12, Math.min(1.1, 1 - Math.max(0, u) / this.vPitchMax));
    const thrust = this.maxThrust * this.throttle * thrustFalloff;
    fZ -= thrust;

    _forceBody.set(fX, fY, fZ);

    // --- 4. Aerodynamic Moments in Body Frame ---
    // Pitch (+X = nose UP):
    //   Elevator +1 -> +tauX; static stability opposes positive alpha; pitch damping opposes wBody.x
    const alphaTrim = this.variant === 'trainer' ? 0.045 : 0.0;
    const tauX =
      qTail * S * c * p.elevAuth * this.ctrl.elevator
      - qDyn * S * c * p.CmAlpha * (alpha - alphaTrim)
      - qDyn * S * c * 0.14 * this.ctrl.flaps // subtle nose-down trim with flaps
      - (qTail * 0.5 + 0.35) * S * c * p.dampPitch * _wBody.x;

    // Roll (-Z = roll RIGHT, +Z = roll LEFT):
    //   Aileron +1 (right) -> -tauZ; Dihedral lifts right wing on positive beta -> +tauZ
    let stallWingDrop = 0;
    if (this.stalling && this.flightMode !== 'SAFE') {
      stallWingDrop = Math.sign(beta + 0.01) * 0.06 * qDyn * S * b;
    }
    const tauZ =
      -qWing * S * b * p.ailAuth * this.ctrl.aileron
      + qDyn * S * b * p.ClBeta * beta
      + stallWingDrop
      - (qWing * 0.45 + 0.25) * S * b * p.dampRoll * _wBody.z;

    // Yaw (+Y = yaw LEFT, -Y = yaw RIGHT):
    //   Rudder +1 (right) -> -tauY; Weathercock opposes positive beta -> -tauY; Adverse yaw on right aileron -> +tauY
    const tauY =
      -qTail * S * b * p.rudAuth * this.ctrl.rudder
      - qDyn * S * b * p.CnBeta * beta
      + qDyn * S * b * p.adverseYaw * this.ctrl.aileron
      - (qTail * 0.45 + 0.25) * S * b * p.dampYaw * _wBody.y;

    _torqueBody.set(tauX, tauY, tauZ);

    // Convert aerodynamic forces & torques to World space and add Gravity
    _forceWorld.copy(_forceBody).applyQuaternion(this.quat);
    _forceWorld.y -= 9.81 * this.mass;
    _torqueWorld.copy(_torqueBody).applyQuaternion(this.quat);

    // --- 5. Realistic Tricycle Landing Gear (Spring-Damper + Steerable Nosewheel + Brakes!) ---
    let groundedCount = 0;
    const gearK = this.mass * 1650; // scales automatically between 115g indoor & 560g park flyer!
    const gearC = this.mass * 78;

    for (let i = 0; i < 3; i++) {
      const g = this.gear[i];
      g.prevComp = g.comp;
      const maxRay = (g.restLen + g.wheelR) * s;

      _origin.copy(g.mount).multiplyScalar(s).applyQuaternion(this.quat).add(this.pos);
      const hit = this.collision.raycast(_origin, _down, maxRay, _rayHit);

      if (hit && hit.normal.dot(_up) > 0.35) {
        g.grounded = true;
        groundedCount++;
        g.comp = Math.max(0, maxRay - hit.dist);
        this.gearComp[i] = g.comp / s;

        const compVel = (g.comp - g.prevComp) / dt;
        const Fn = Math.max(0, Math.min(this.mass * 9.81 * 5.5, gearK * (g.comp / s) + gearC * (compVel / s)));

        _r.subVectors(hit.point, this.pos);
        _forceWorld.addScaledVector(hit.normal, Fn);
        _tmpV.crossVectors(_r, hit.normal).multiplyScalar(Fn);
        _torqueWorld.add(_tmpV);

        // Tire steering & ground rolling/lateral friction
        const steerAng = g.steerable ? -this.ctrl.rudder * 0.44 : 0; // +rudder = right = -rotY
        const cosS = Math.cos(steerAng), sinS = Math.sin(steerAng);
        _wFwd.copy(_fwd).multiplyScalar(cosS).addScaledVector(_right, -sinS);
        _wFwd.addScaledVector(hit.normal, -_wFwd.dot(hit.normal)).normalize();
        _wRight.crossVectors(_wFwd, hit.normal).normalize();

        _vPt.crossVectors(this.angVel, _r).add(this.vel);
        const vLong = _vPt.dot(_wFwd);
        const vLat  = _vPt.dot(_wRight);

        // Low rolling resistance (so plane accelerates effortlessly for takeoff!) + Wheel Brakes
        const rollCoeff = brake ? 0.55 : 0.032;
        const fx = -Math.tanh(vLong * 6.0) * Fn * rollCoeff;
        // High lateral tire friction (keeps plane tracking straight down the runway/living room!)
        const fy = -Math.tanh(vLat * 5.5) * Fn * 0.92;

        _tmpV2.set(0, 0, 0).addScaledVector(_wFwd, fx).addScaledVector(_wRight, fy);
        _forceWorld.add(_tmpV2);
        _tmpV.crossVectors(_r, _tmpV2);
        _torqueWorld.add(_tmpV);

        if (i === 1) this.wheelSpin -= (vLong / (g.wheelR * s)) * dt;
      } else {
        g.grounded = false;
        g.comp = 0;
        this.gearComp[i] = 0;
      }
    }

    this.wasOnGround = this.onGround;
    this.onGround = groundedCount > 0;

    if (!this.onGround) {
      this.airborneTime += dt;
    } else if (!this.wasOnGround && this.airborneTime > 1.2 && !this.crashed) {
      // Touchdown detected after real flight! Evaluate landing smoothness for RC training!
      const vs = Math.abs(this.verticalSpeed);
      let rating = '¡ATERRIZAJE PERFECTO!';
      let color = '#2ef28a';
      if (vs > 1.45) {
        rating = 'ATERRIZAJE MUY DURO';
        color = '#ff5442';
      } else if (vs > 0.78) {
        rating = 'ATERRIZAJE FIRME';
        color = '#ffb72b';
      } else if (vs > 0.42) {
        rating = 'BUEN ATERRIZAJE';
        color = '#4be3ff';
      }
      this.lastLanding = { vspeed: vs, rating, color };
      this.lastImpact = Math.max(this.lastImpact, Math.min(0.65, vs * 0.35));
      this.lastImpactPos.copy(this.pos);
      this.airborneTime = 0;
    }

    // --- 6. Integrate Linear & Angular State ---
    this.vel.addScaledVector(_forceWorld, this.invMass * dt);
    this.pos.addScaledVector(this.vel, dt);

    _angAcc.copy(_torqueWorld).applyQuaternion(_invQ).multiply(this.invInertia).applyQuaternion(this.quat);
    this.angVel.addScaledVector(_angAcc, dt);
    this.angVel.multiplyScalar(Math.max(0, 1 - dt * 0.9));

    const wLen = this.angVel.length();
    if (wLen > 14) this.angVel.multiplyScalar(14 / wLen);

    _dq.set(this.angVel.x * 0.5 * dt, this.angVel.y * 0.5 * dt, this.angVel.z * 0.5 * dt, 0);
    _dq.multiply(this.quat);
    this.quat.x += _dq.x;
    this.quat.y += _dq.y;
    this.quat.z += _dq.z;
    this.quat.w += _dq.w;
    this.quat.normalize();

    // --- 7. Airframe Collisions (House Walls, Ceiling, Sofa, Tables, Floor) ---
    for (let i = 0; i < this.hullPts.length; i++) {
      const hp = this.hullPts[i];
      _origin.copy(hp.pt).multiplyScalar(s).applyQuaternion(this.quat).add(this.pos);
      if (this.collision.resolveSphere(_origin, hp.r * s, _sphereHit)) {
        const n = _sphereHit.normal;
        this.pos.addScaledVector(n, _sphereHit.depth * 0.92);

        _r.subVectors(_sphereHit.point, this.pos);
        _vPt.crossVectors(this.angVel, _r).add(this.vel);
        const vn = _vPt.dot(n);

        if (vn < 0) {
          const impactSpeed = Math.abs(vn);
          const rest = 0.24;
          this.vel.addScaledVector(n, -(1 + rest) * vn);
          // Damp tangent velocity on scrape
          this.vel.multiplyScalar(0.84);

          // Realistic tumble spin on wingtip/nose clip
          _tmpV.crossVectors(_r, n).multiplyScalar(impactSpeed * 5.0);
          this.angVel.add(_tmpV);

          const imp = Math.min(1, impactSpeed * 0.32);
          if (imp > 0.12 && imp > this.lastImpact) {
            this.lastImpact = imp;
            this.lastImpactPos.copy(_sphereHit.point);
          }

          // Trigger prop-safety cut / crash state on hard nose or wing impact!
          const crashThresh = this.flightEnv === 'park' ? 3.8 : 2.35;
          if (impactSpeed > crashThresh && (hp.part === 'nose' || hp.part === 'wingL' || hp.part === 'wingR')) {
            this.crashed = true;
            this.throttle = 0;
          }
        }
      }
    }
  }
}
