// Realistic 120Hz 6-DOF RC Car Physics Engine
// Features: 4-wheel raycast spring-damper suspension, anti-roll bars, Ackermann steering,
// Pacejka-inspired tire slip & friction ellipse, brushless motor torque curve, real RC ESC
// brake-before-reverse logic, AVC/TSM gyro assist, and multi-point house/furniture collision.
import * as THREE from 'three';

const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _down = new THREE.Vector3();
const _wOrigin = new THREE.Vector3();
const _wFwd = new THREE.Vector3();
const _wRight = new THREE.Vector3();
const _r = new THREE.Vector3();
const _vPt = new THREE.Vector3();
const _force = new THREE.Vector3();
const _torque = new THREE.Vector3();
const _angAcc = new THREE.Vector3();
const _dq = new THREE.Quaternion();
const _tmpV = new THREE.Vector3();
const _tmpV2 = new THREE.Vector3();
const _rayHit = {
  dist: 0,
  point: new THREE.Vector3(),
  normal: new THREE.Vector3(),
  tag: '',
  friction: 1,
  restitution: 0.25
};
const _sphereHit = {
  hit: false,
  depth: 0,
  normal: new THREE.Vector3(),
  point: new THREE.Vector3(),
  tag: '',
  restitution: 0.25,
  friction: 0.9
};

export const CAR_PRESETS = {
  buggy: {
    name: 'Buggy 4WD Brushless',
    mass: 1.75,
    wheelbase: 0.275,
    track: 0.228,
    wheelR: 0.045,
    restLen: 0.048,
    mountY: 0.018,
    springK: 265,
    bumpC: 18,
    reboundC: 24,
    arbK: 55,
    frontDrive: 0.44,
    rearDrive: 0.56,
    motorForce: 15.5,
    brakeForce: 19.0,
    topSpeed: 9.2,      // ~33 km/h indoors-controllable with high torque
    maxSteer: 0.56,     // ~32 deg
    muLong: 1.18,
    muLat: 1.24,
    rearLatScale: 0.96,
    cornerStiff: 7.5,
    cgOffsetY: 0.014
  },
  drift: {
    name: 'Touring / Drift RWD',
    mass: 1.55,
    wheelbase: 0.262,
    track: 0.198,
    wheelR: 0.033,
    restLen: 0.032,
    mountY: 0.014,
    springK: 340,
    bumpC: 20,
    reboundC: 24,
    arbK: 80,
    frontDrive: 0.0,    // True RWD drift machine!
    rearDrive: 1.0,
    motorForce: 13.8,
    brakeForce: 16.5,
    topSpeed: 8.6,
    maxSteer: 0.82,     // ~47 deg high-angle drift steering lock!
    muLong: 0.86,
    muLat: 0.72,        // Controlled slippery drift tires
    rearLatScale: 0.68, // Rear steps out cleanly on throttle
    cornerStiff: 5.8,
    cgOffsetY: 0.008
  },
  crawler: {
    name: 'Crawler 4x4 Trail',
    mass: 2.35,
    wheelbase: 0.295,
    track: 0.236,
    wheelR: 0.054,
    restLen: 0.068,
    mountY: 0.022,
    springK: 230,
    bumpC: 24,
    reboundC: 30,
    arbK: 18,           // Soft sway bar for huge rock/obstacle articulation!
    frontDrive: 0.50,
    rearDrive: 0.50,
    motorForce: 22.0,   // Massive low-end climbing torque
    brakeForce: 28.0,   // Instant drag-brake hold on steep inclines!
    topSpeed: 4.2,
    maxSteer: 0.62,
    muLong: 1.55,
    muLat: 1.48,
    rearLatScale: 1.0,
    cornerStiff: 9.0,
    cgOffsetY: 0.024
  }
};

export class RCCarPhysics {
  constructor(collision, presetKey = 'buggy') {
    this.collision = collision;
    this.scale = 1.0;

    this.pos = new THREE.Vector3(0, 0.15, -1.2);
    this.vel = new THREE.Vector3();
    this.quat = new THREE.Quaternion();
    this.angVel = new THREE.Vector3();

    // RC Transmitter tuning settings
    this.gyroAssist = 0.35;  // 0..1 (Traxxas TSM / Spektrum AVC style counter-steer)
    this.dualRate = 1.0;     // 0.4..1.0 steering max throw
    this.expo = 0.25;        // 0..0.7 smooth center precision
    this.speedLimit = 0.78;  // 0.3..1.0 (Training mode / Full Brushless 3S!)
    this.surfaceGrip = 1.0;  // 0.5 (slippery tile) .. 1.2 (carpet)

    // Real RC ESC brake/reverse state machine
    this.escState = 'forward'; // 'forward' | 'braking' | 'reverse'
    this.neutralTimer = 0;

    // Telemetry & Audio outputs
    this.speed = 0;          // m/s
    this.forwardSpeed = 0;   // signed m/s
    this.rpmNorm = 0;        // 0..1
    this.tireSlip = 0;       // 0..1 (for tire screech & skid particles)
    this.isBraking = false;
    this.isReversing = false;
    this.groundedWheels = 0;
    this.lastImpact = 0;     // burst intensity 0..1 (cleared after read)
    this.lastImpactPos = new THREE.Vector3();
    this.upsideDownTime = 0;

    this.wheels = [0, 1, 2, 3].map(i => ({
      front: i < 2,
      side: i % 2 === 0 ? -1 : 1,
      localMount: new THREE.Vector3(),
      comp: 0,
      prevComp: 0,
      steerAngle: 0,
      spinAngle: 0,
      angularVel: 0,
      hubLocalY: -0.02,
      grounded: false,
      contactPoint: new THREE.Vector3(),
      slip: 0
    }));

    this.setPreset(presetKey);
  }

  setPreset(key) {
    this.presetKey = CAR_PRESETS[key] ? key : 'buggy';
    this.p = CAR_PRESETS[this.presetKey];
    this._updateDerived();
  }

  setScale(scale) {
    this.scale = Math.max(0.55, Math.min(1.5, scale));
    this._updateDerived();
  }

  _updateDerived() {
    const p = this.p;
    const s = this.scale;
    const hWB = p.wheelbase * 0.5;
    const hTr = p.track * 0.5;
    const coords = [
      [-hTr, p.mountY, -hWB],
      [ hTr, p.mountY, -hWB],
      [-hTr, p.mountY,  hWB],
      [ hTr, p.mountY,  hWB]
    ];
    for (let i = 0; i < 4; i++) {
      this.wheels[i].localMount.set(coords[i][0], coords[i][1], coords[i][2]);
    }
    // Box inertia tensor scaled realistically for mass & size
    const L = p.wheelbase * 1.3 * s;
    const W = p.track * 0.9 * s;
    const H = 0.08 * s;
    const m = p.mass;
    this.invMass = 1 / m;
    this.invInertia = new THREE.Vector3(
      12 / (m * (H * H + L * L)),
      12 / (m * (W * W + L * L)),
      12 / (m * (W * W + H * H))
    );

    // Multi-point chassis collision hull (in unscaled local coords)
    this.hullPts = [
      new THREE.Vector3(-hTr * 0.72, 0.035, -hWB * 1.18), // front bumper L
      new THREE.Vector3( hTr * 0.72, 0.035, -hWB * 1.18), // front bumper R
      new THREE.Vector3(-hTr * 0.72, 0.035,  hWB * 1.12), // rear bumper L
      new THREE.Vector3( hTr * 0.72, 0.035,  hWB * 1.12), // rear bumper R
      new THREE.Vector3(-hTr * 0.55, 0.095, -0.02),       // roof L
      new THREE.Vector3( hTr * 0.55, 0.095, -0.02),       // roof R
      new THREE.Vector3(0, 0.025, 0)                      // belly center
    ];
    this.hullRadius = 0.032;
  }

  reset(position, yaw = 0) {
    const s = this.scale;
    const clearance = (this.p.restLen + this.p.wheelR + 0.015) * s;
    this.pos.copy(position);
    this.pos.y = Math.max(this.pos.y, this.collision.floorY + clearance);
    this.vel.set(0, 0, 0);
    this.angVel.set(0, 0, 0);
    this.quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    this.escState = 'forward';
    this.neutralTimer = 0;
    this.upsideDownTime = 0;
    for (const w of this.wheels) {
      w.comp = 0;
      w.prevComp = 0;
      w.angularVel = 0;
    }
  }

  /** Flip car upright right where it is if rolled onto its roof */
  flipUpright() {
    _fwd.set(0, 0, -1).applyQuaternion(this.quat);
    const yaw = Math.atan2(-_fwd.x, -_fwd.z);
    this.pos.y += 0.10 * this.scale;
    this.vel.set(0, 0.5, 0);
    this.angVel.set(0, 0, 0);
    this.quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    this.upsideDownTime = 0;
  }

  _applyExpo(x, expo) {
    return x * (1 - expo) + x * x * x * expo;
  }

  /**
   * Step car physics by fixed dt (recommended 1/120s).
   * inputs: { throttle (-1..1), steer (-1 left .. +1 right), handbrake (bool) }
   */
  step(dt, inputs) {
    const p = this.p;
    const s = this.scale;

    _fwd.set(0, 0, -1).applyQuaternion(this.quat);
    _right.set(1, 0, 0).applyQuaternion(this.quat);
    _up.set(0, 1, 0).applyQuaternion(this.quat);
    _down.copy(_up).negate();

    const vFwd = this.vel.dot(_fwd);
    this.forwardSpeed = vFwd;
    this.speed = this.vel.length();

    // --- 1. Authentic RC ESC Brake-Before-Reverse Logic ---
    const rawThr = Math.max(-1, Math.min(1, inputs.throttle || 0));
    const handbrake = !!inputs.handbrake;
    let driveCmd = 0;
    let brakeCmd = 0;

    if (Math.abs(rawThr) < 0.06) {
      this.neutralTimer += dt;
      if (this.neutralTimer > 0.12 && Math.abs(vFwd) < 0.3) {
        this.escState = 'forward';
      }
      // Crawler drag-brake holds car firmly on slopes when throttle is neutral!
      if (this.presetKey === 'crawler') brakeCmd = 0.65;
    } else {
      this.neutralTimer = 0;
      if (rawThr > 0) {
        if (vFwd < -0.35) {
          this.escState = 'braking';
          brakeCmd = rawThr;
        } else {
          this.escState = 'forward';
          driveCmd = rawThr;
        }
      } else {
        // Negative trigger (brake / reverse)
        if (this.escState === 'reverse') {
          driveCmd = rawThr * 0.55; // Reverse is realistically slower than forward
        } else if (vFwd > 0.28) {
          this.escState = 'braking';
          brakeCmd = -rawThr;
        } else if (this.escState === 'forward' || Math.abs(vFwd) <= 0.28) {
          this.escState = 'reverse';
          driveCmd = rawThr * 0.55;
        }
      }
    }
    if (handbrake) brakeCmd = Math.max(brakeCmd, 0.85);
    this.isBraking = brakeCmd > 0.12 && this.presetKey !== 'crawler';
    this.isReversing = this.escState === 'reverse' && rawThr < -0.06;

    // --- 2. Steering + Ackermann Geometry + AVC/TSM Gyro Counter-Steer ---
    let steerIn = Math.max(-1, Math.min(1, inputs.steer || 0));
    steerIn = this._applyExpo(steerIn, this.expo) * this.dualRate;

    // Speed-sensitive slight authority scaling at high speed (keeps indoor steering razor crisp)
    const speedFactor = 1 / (1 + Math.abs(vFwd) * 0.045);
    let baseSteer = -steerIn * p.maxSteer * speedFactor; // +rotY = left, -rotY = right

    // Optional AVC/TSM Gyro stabilization (counter-steers unintended yaw spin during drifts!)
    if (this.gyroAssist > 0.01 && Math.abs(vFwd) > 0.8 && _up.y > 0.5) {
      const yawRate = this.angVel.dot(_up);
      const desiredYaw = (vFwd / (p.wheelbase * s)) * Math.tan(baseSteer) * 0.85;
      const yawErr = yawRate - desiredYaw;
      const gyroCorr = -yawErr * this.gyroAssist * (this.presetKey === 'drift' ? 0.28 : 0.18);
      baseSteer = Math.max(-p.maxSteer, Math.min(p.maxSteer, baseSteer + gyroCorr));
    }

    // Ackermann inner/outer angles
    let steerL = baseSteer, steerR = baseSteer;
    if (Math.abs(baseSteer) > 0.01) {
      const turnR = p.wheelbase / Math.tan(Math.abs(baseSteer));
      const inner = Math.atan(p.wheelbase / Math.max(0.08, turnR - p.track * 0.5));
      const outer = Math.atan(p.wheelbase / (turnR + p.track * 0.5));
      if (baseSteer > 0) { // turning left -> FL is inner
        steerL = inner;
        steerR = outer;
      } else {             // turning right -> FR is inner
        steerL = -outer;
        steerR = -inner;
      }
    }

    // --- 3. Accumulate Forces & Torques ---
    const netForce = _force.set(0, -9.81 * p.mass, 0);
    const netTorque = _torque.set(0, 0, 0);

    const maxRay = (p.restLen + p.wheelR) * s;
    const effectiveTopSpeed = p.topSpeed * this.speedLimit * Math.sqrt(s);

    // First pass: raycast all 4 wheels & compute compressions (needed for anti-roll bars)
    let grounded = 0;
    let maxSlip = 0;
    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i];
      w.prevComp = w.comp;
      w.steerAngle = i === 0 ? steerL : (i === 1 ? steerR : 0);

      // Mount point in world space
      _wOrigin.copy(w.localMount).multiplyScalar(s).applyQuaternion(this.quat).add(this.pos);
      const hit = this.collision.raycast(_wOrigin, _down, maxRay, _rayHit);

      if (hit && hit.normal.dot(_up) > 0.25) {
        w.grounded = true;
        grounded++;
        w.comp = Math.max(0, maxRay - hit.dist);
        w.contactPoint.copy(hit.point);
        w._hitNormal = w._hitNormal || new THREE.Vector3();
        w._hitNormal.copy(hit.normal);
        w._hitFric = hit.friction;
        w.hubLocalY = w.localMount.y - (hit.dist / s - p.wheelR);
      } else {
        w.grounded = false;
        w.comp = 0;
        w.hubLocalY = w.localMount.y - p.restLen;
      }
    }
    this.groundedWheels = grounded;

    // Second pass: spring-damper + anti-roll bar + Pacejka tire traction forces
    const arbFront = (this.wheels[0].comp - this.wheels[1].comp) * p.arbK;
    const arbRear  = (this.wheels[2].comp - this.wheels[3].comp) * p.arbK;

    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i];
      if (!w.grounded) {
        // Free-spinning wheel under throttle in mid-air (looks super realistic on jumps!)
        const wheelShare = w.front ? p.frontDrive : p.rearDrive;
        const targetSpin = wheelShare > 0 ? -(driveCmd * effectiveTopSpeed) / (p.wheelR * s) : w.angularVel * 0.96;
        w.angularVel += (targetSpin - w.angularVel) * Math.min(1, dt * 8);
        w.spinAngle += w.angularVel * dt;
        w.slip = 0;
        continue;
      }

      const compVel = (w.comp - w.prevComp) / dt;
      const dampC = compVel >= 0 ? p.bumpC : p.reboundC;
      let fSpring = p.springK * (w.comp / s) + dampC * (compVel / s);

      // Apply anti-roll bar stiffness
      const arb = w.front ? arbFront : arbRear;
      fSpring += (w.side < 0 ? arb : -arb) / s;
      const Fn = Math.max(0, Math.min(p.mass * 9.81 * 3.5, fSpring));

      // Detect hard suspension bottoming / jump landing for haptics & sound
      if (compVel > 0.65 && w.prevComp < 0.005) {
        const imp = Math.min(1, compVel * 0.35);
        if (imp > this.lastImpact) {
          this.lastImpact = imp;
          this.lastImpactPos.copy(w.contactPoint);
        }
      }

      const hitN = w._hitNormal;
      // Normal force applied at contact point
      _r.subVectors(w.contactPoint, this.pos);
      // Slightly raise force application point toward CG to control realistic body roll height
      _r.addScaledVector(_up, p.cgOffsetY * s);

      netForce.addScaledVector(hitN, Fn);
      _tmpV.crossVectors(_r, hitN).multiplyScalar(Fn);
      netTorque.add(_tmpV);

      // Wheel forward & right vectors projected onto contact surface plane
      const cosS = Math.cos(w.steerAngle);
      const sinS = Math.sin(w.steerAngle);
      // Local wheel fwd: (-sinS, 0, -cosS) because +steer rotates -Z toward -X
      _wFwd.copy(_fwd).multiplyScalar(cosS).addScaledVector(_right, -sinS);
      _wFwd.addScaledVector(hitN, -_wFwd.dot(hitN)).normalize();
      _wRight.crossVectors(_wFwd, hitN).normalize();

      // Velocity of chassis at wheel contact patch
      _vPt.crossVectors(this.angVel, _r).add(this.vel);
      const vLong = _vPt.dot(_wFwd);
      const vLat  = _vPt.dot(_wRight);

      // Brushless Motor Longitudinal Force
      const driveShare = w.front ? p.frontDrive : p.rearDrive;
      let fx = 0;
      if (driveShare > 0 && Math.abs(driveCmd) > 0.01) {
        // Back-EMF brushless torque curve: strong launch, tapers cleanly at top speed
        const speedRatio = Math.abs(vLong) / Math.max(0.5, effectiveTopSpeed);
        const sameDir = (driveCmd * vLong) >= 0;
        const emfFactor = sameDir ? Math.max(0, 1 - speedRatio * speedRatio) : 1.15;
        fx += driveCmd * (p.motorForce * 0.5 * driveShare) * emfFactor;
      }

      // ESC Braking + Handbrake (locks rear wheels cleanly for drift initiation!)
      const isRearHandbrake = handbrake && !w.front;
      const effBrake = isRearHandbrake ? 1.0 : brakeCmd;
      if (effBrake > 0.01) {
        const maxBrake = p.brakeForce * 0.25 * effBrake;
        fx += -Math.tanh(vLong * 5.0) * maxBrake;
      } else {
        // Natural rolling resistance
        fx += -vLong * 0.24 * Fn * 0.08;
      }

      // Lateral Tire Force (Pacejka-inspired smooth saturation)
      const gripMult = this.surfaceGrip * w._hitFric * (w.front ? 1.0 : p.rearLatScale) * (isRearHandbrake ? 0.28 : 1.0);
      const muLatEff = p.muLat * gripMult;
      const muLongEff = p.muLong * gripMult;

      const slipDenom = Math.max(0.55, Math.abs(vLong) * 0.85 + 0.55);
      let fy = -muLatEff * Fn * Math.tanh((p.cornerStiff * vLat) / slipDenom);

      // Traction Circle / Friction Ellipse coupling: spinning tires break lateral grip smoothly!
      const maxFx = muLongEff * Fn;
      const maxFy = muLatEff * Fn;
      const normMag = Math.hypot(fx / Math.max(1e-4, maxFx), fy / Math.max(1e-4, maxFy));
      if (normMag > 1.0) {
        const inv = 1 / normMag;
        fx *= inv;
        fy *= inv;
        w.slip = Math.min(1, (normMag - 1.0) * 0.75 + Math.abs(vLat) * 0.18);
      } else {
        w.slip = Math.min(1, Math.abs(vLat) > 0.9 ? (Math.abs(vLat) - 0.9) * 0.22 : 0);
      }
      if (w.slip > maxSlip) maxSlip = w.slip;

      // Apply tangential tire forces
      _tmpV2.set(0, 0, 0).addScaledVector(_wFwd, fx).addScaledVector(_wRight, fy);
      netForce.add(_tmpV2);
      _tmpV.crossVectors(_r, _tmpV2);
      netTorque.add(_tmpV);

      // Update visual wheel spin (-rotX = rolling forward along -Z)
      const spinVel = isRearHandbrake ? 0 : -(vLong / (p.wheelR * s));
      w.angularVel = spinVel;
      w.spinAngle += spinVel * dt;
    }
    this.tireSlip = maxSlip;

    // Aerodynamic drag + subtle angular damping
    netForce.addScaledVector(this.vel, -0.18 * this.speed);
    this.angVel.multiplyScalar(Math.max(0, 1 - dt * 1.4));

    // Integrate linear velocity & position
    this.vel.addScaledVector(netForce, this.invMass * dt);
    this.pos.addScaledVector(this.vel, dt);

    // Integrate angular velocity (convert torque to local inertia frame -> back to world)
    _angAcc.copy(netTorque).applyQuaternion(_dq.copy(this.quat).invert());
    _angAcc.multiply(this.invInertia);
    _angAcc.applyQuaternion(this.quat);
    this.angVel.addScaledVector(_angAcc, dt);

    // Clamp extreme angular velocities for stability
    const wLen = this.angVel.length();
    if (wLen > 16) this.angVel.multiplyScalar(16 / wLen);

    // Quaternion integration: q' = q + 0.5 * dt * omega * q
    _dq.set(this.angVel.x * 0.5 * dt, this.angVel.y * 0.5 * dt, this.angVel.z * 0.5 * dt, 0);
    _dq.multiply(this.quat);
    this.quat.x += _dq.x;
    this.quat.y += _dq.y;
    this.quat.z += _dq.z;
    this.quat.w += _dq.w;
    this.quat.normalize();

    // --- 4. Multi-Point Chassis Collision against House Walls, Sofa, Tables, Ramps & Floor ---
    const colRad = this.hullRadius * s;
    for (let i = 0; i < this.hullPts.length; i++) {
      _wOrigin.copy(this.hullPts[i]).multiplyScalar(s).applyQuaternion(this.quat).add(this.pos);
      if (this.collision.resolveSphere(_wOrigin, colRad, _sphereHit)) {
        const n = _sphereHit.normal;
        // Separate penetration
        this.pos.addScaledVector(n, _sphereHit.depth * 0.85);

        _r.subVectors(_sphereHit.point, this.pos);
        _vPt.crossVectors(this.angVel, _r).add(this.vel);
        const vn = _vPt.dot(n);

        if (vn < 0) {
          const rest = Math.abs(vn) > 0.6 ? _sphereHit.restitution : 0.05;
          // Effective mass at contact point
          _tmpV.crossVectors(_r, n);
          _tmpV2.copy(_tmpV).applyQuaternion(_dq.copy(this.quat).invert());
          _tmpV2.multiply(this.invInertia);
          _tmpV2.applyQuaternion(this.quat);
          const angTerm = _tmpV2.cross(_r).dot(n);
          const j = -(1 + rest) * vn / (this.invMass + Math.max(0, angTerm));

          // Apply normal impulse
          this.vel.addScaledVector(n, j * this.invMass);
          _tmpV.crossVectors(_r, n).multiplyScalar(j);
          _tmpV.applyQuaternion(_dq.copy(this.quat).invert()).multiply(this.invInertia).applyQuaternion(this.quat);
          this.angVel.add(_tmpV);

          // Tangential wall scraping friction
          _tmpV.copy(_vPt).addScaledVector(n, -vn);
          const vtLen = _tmpV.length();
          if (vtLen > 1e-4) {
            _tmpV.divideScalar(vtLen);
            const jt = Math.min(vtLen / (this.invMass * 2), j * 0.42 * _sphereHit.friction);
            this.vel.addScaledVector(_tmpV, -jt * this.invMass);
          }

          const impStrength = Math.min(1, Math.abs(vn) * 0.28);
          if (impStrength > 0.08 && impStrength > this.lastImpact) {
            this.lastImpact = impStrength;
            this.lastImpactPos.copy(_sphereHit.point);
          }
        }
      }
    }

    // Track if car flipped upside down (so UI can suggest press A/R to self-right!)
    _up.set(0, 1, 0).applyQuaternion(this.quat);
    if (_up.y < 0.15 && this.speed < 0.6) this.upsideDownTime += dt;
    else this.upsideDownTime = 0;

    // Brushless motor RPM telemetry (for realistic motor whine audio)
    const wheelRpm = Math.abs(vFwd) / Math.max(1, effectiveTopSpeed);
    const loadRpm = Math.abs(driveCmd) * 0.45 + wheelRpm * 0.72;
    this.rpmNorm += (Math.min(1, loadRpm) - this.rpmNorm) * Math.min(1, dt * 14);
  }
}
