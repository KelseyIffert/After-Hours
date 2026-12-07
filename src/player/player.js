import * as THREE from 'three';
import { clamp, damp, lerp } from '../core/utils.js';

export class Player {
  constructor(game) {
    this.game = game;
    this.engine = game.engine;
    this.input = game.input;
    this.world = game.world;
    this.state = game.state;
    this.audio = game.audio;

    this.pos = new THREE.Vector3(0, 0.05, 5);
    this.vel = new THREE.Vector3();
    this.yaw = Math.PI;
    this.pitch = 0;
    this.radius = 0.34;
    this.height = 1.72;
    this.eye = 1.58;
    this.crouchBlend = 0;
    this.crouching = false;
    this.grounded = true;
    this.running = false;
    this.noise = 0;
    this.bob = 0;
    this.stepTimer = 0;
    this.shake = 0;
    this.shakeDecay = 0;
    this.dead = false;
    this.hiding = false;
    this.hideReturn = null;
    this.hideSpot = null;
    this.torchOn = true;
    this.camMode = this.state.settings.camMode || 'first';
    this.camDistance = 3.3;
    this.surface = 'carpet';
    this.lastDamaged = -99;
    this.staminaLock = 0;
    this.noiseTimer = 0;

    this.body = this._buildBody();
    this.engine.scene.add(this.body);

    this.torch = new THREE.SpotLight(0xd9d4ff, 0, 30, Math.PI / 6.5, 0.55, 1.35);
    this.torch.castShadow = true;
    this.torch.shadow.mapSize.set(1024, 1024);
    this.torch.shadow.camera.near = 0.4;
    this.torch.shadow.camera.far = 26;
    this.torch.shadow.bias = -0.0015;
    this.torchTarget = new THREE.Object3D();
    this.engine.scene.add(this.torch);
    this.engine.scene.add(this.torchTarget);
    this.torch.target = this.torchTarget;

    this.handTorch = this._buildHandTorch();
    this.engine.camera.add(this.handTorch);
    this.engine.scene.add(this.engine.camera);
    this.handTorch.visible = false;
  }

  _buildBody() {
    const g = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: 0x1d2b28, roughness: 0.9 });
    const skin = new THREE.MeshStandardMaterial({ color: 0x9d95a8, roughness: 0.8 });
    const trousers = new THREE.MeshStandardMaterial({ color: 0x151d26, roughness: 0.95 });
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.78, 8), coatMat);
    torso.position.y = 1.22; g.add(torso);
    const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.2, 0.26, 8), trousers);
    hips.position.y = 0.82; g.add(hips);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), skin);
    head.position.y = 1.76; g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 10, 0, 6.3, 0, 1.5), new THREE.MeshStandardMaterial({ color: 0x1a1620, roughness: 0.9 }));
    hair.position.y = 1.79; g.add(hair);
    this.limbs = { arms: [], legs: [] };
    for (const s of [-1, 1]) {
      const arm = new THREE.Group();
      arm.position.set(s * 0.29, 1.52, 0);
      const armMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.66, 6), coatMat);
      armMesh.position.y = -0.33; arm.add(armMesh);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), skin);
      hand.position.y = -0.68; arm.add(hand);
      g.add(arm); this.limbs.arms.push(arm);

      const leg = new THREE.Group();
      leg.position.set(s * 0.11, 0.72, 0);
      const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.72, 6), trousers);
      legMesh.position.y = -0.36; leg.add(legMesh);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.24), new THREE.MeshStandardMaterial({ color: 0x0d1015, roughness: 0.7 }));
      shoe.position.set(0, -0.72, 0.05); leg.add(shoe);
      g.add(leg); this.limbs.legs.push(leg);
    }
    const lanyard = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.02), new THREE.MeshStandardMaterial({ color: 0x2a7f74, emissive: 0x2a7f74, emissiveIntensity: 0.25 }));
    lanyard.position.set(0.1, 1.16, 0.2); g.add(lanyard);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return g;
  }

  _buildHandTorch() {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x2c323a, roughness: 0.4, metalness: 0.6 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.26, 10), mat);
    body.rotation.x = Math.PI / 2;
    body.position.set(0.22, -0.2, -0.45);
    g.add(body);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.07, 10), mat);
    head.rotation.x = Math.PI / 2; head.position.set(0.22, -0.2, -0.6); g.add(head);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.048, 12), new THREE.MeshBasicMaterial({ color: 0xe8e4ff }));
    lens.position.set(0.22, -0.2, -0.636); g.add(lens);
    return g;
  }

  spawn(x, y, z, yaw = Math.PI) {
    this.pos.set(x, y, z);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = 0;
    this.dead = false;
    this.hiding = false;
    this.grounded = true;
    this.updateCamera(0.016, true);
  }

  setCameraMode(mode, silent = false) {
    this.camMode = mode;
    this.state.settings.camMode = mode;
    this.body.visible = mode === 'third';
    this.handTorch.visible = false;
    if (!silent) this.game.toast(mode === 'third' ? 'THIRD-PERSON CAMERA' : 'FIRST-PERSON CAMERA', '');
  }

  toggleCameraMode() { this.setCameraMode(this.camMode === 'third' ? 'first' : 'third'); }

  get eyeHeight() { return lerp(this.eye, 0.92, this.crouchBlend); }
  get forward() {
    return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
  }
  get lookDir() {
    const cp = Math.cos(this.pitch);
    return new THREE.Vector3(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp);
  }

  toggleTorch(force = null) {
    if (!this.state.inventory.torch) return;
    const next = force === null ? !this.torchOn : force;
    if (next === this.torchOn) return;
    this.torchOn = next;
    this.audio.flashlight();
    this.game.refreshHud();
  }

  update(dt) {
    if (this.dead) return;
    const s = this.state;
    const input = this.input;

    if (this.hiding) {
      s.stamina = Math.min(100, s.stamina + 14 * dt);
      s.dread = Math.max(0, s.dread - 8 * dt);
      this.torchOn = false;
      this._updateLight(dt);
      this.updateCamera(dt);
      return;
    }

    const look = input.look(dt);
    this.yaw -= look.x;
    this.pitch = clamp(this.pitch - look.y, -1.42, 1.42);

    const f = clamp(input.forward, -1, 1);
    const r = clamp(input.strafe, -1, 1);
    const wish = new THREE.Vector3();
    wish.addScaledVector(this.forward, f);
    wish.addScaledVector(new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)), r);
    if (wish.lengthSq() > 1) wish.normalize();
    const moving = wish.lengthSq() > 0.01;

    const wantCrouch = input.ctrl;
    if (wantCrouch && !this.crouching) { this.crouching = true; this.game.refreshHud(); }
    if (!wantCrouch && this.crouching) { this.crouching = false; this.game.refreshHud(); }
    this.crouchBlend = damp(this.crouchBlend, this.crouching ? 1 : 0, 9, dt);

    let canRun = s.stamina > 2 && this.staminaLock <= 0 && !this.crouching && moving;
    this.running = input.shift && canRun;
    if (this.running) {
      s.useStamina(15 * dt);
      this.staminaLock = s.stamina <= 0 ? 1.8 : 0;
    } else {
      s.stamina = Math.min(100, s.stamina + 10 * dt);
    }
    this.staminaLock = Math.max(0, this.staminaLock - dt);

    const speed = this.crouching ? 1.55 : this.running ? 5.5 : 3.15;
    const accel = this.grounded ? 12 : 3.2;
    const targetX = wish.x * speed;
    const targetZ = wish.z * speed;
    this.vel.x = damp(this.vel.x, targetX, accel, dt);
    this.vel.z = damp(this.vel.z, targetZ, accel, dt);

    // jump
    if (input.consumePressed('Space') && this.grounded && !this.crouching) {
      this.vel.y = 5.0;
      this.grounded = false;
      this.audio._noise(0.08, 'lowpass', 300, 0.03);
    }
    this.vel.y -= 19.5 * dt;

    // horizontal move + collision
    let nx = this.pos.x + this.vel.x * dt;
    let nz = this.pos.z + this.vel.z * dt;
    const bodyH = lerp(this.height, 1.2, this.crouchBlend);
    const resolved = this.world.collideCircle(nx, nz, this.radius, this.pos.y, bodyH);
    nx = resolved.x; nz = resolved.z;
    this.pos.x = nx; this.pos.z = nz;

    // vertical
    this.pos.y += this.vel.y * dt;
    const ground = this.world.groundY(this.pos.x, this.pos.z, this.pos.y + 0.4);
    if (ground !== null && this.vel.y <= 0 && this.pos.y <= ground + 0.1) {
      this.pos.y = ground;
      this.vel.y = 0;
      this.grounded = true;
    } else if (this.vel.y > 0.2) {
      this.grounded = false;
    } else if (ground === null && this.pos.y < -12) {
      this.game.onFall();
    } else if (ground !== null && this.pos.y - ground > 0.45) {
      this.grounded = false;
    }

    // footsteps
    const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    this.noise = this.crouching ? 0.05 : this.running ? 1 : horizSpeed > 0.5 ? 0.45 : 0.1;
    if (this.grounded && horizSpeed > 0.4) {
      this.stepTimer -= dt * (this.running ? 2.1 : 1.35);
      this.bob += dt * (this.running ? 11 : 7);
      if (this.stepTimer <= 0) {
        this.stepTimer = 1;
        this.audio.footstep(this.running, this.surface);
        this.game.onFootstep(this.pos, this.noise);
      }
    } else {
      this.bob = damp(this.bob, 0, 3, dt);
    }

    // stamina / dread baseline
    s.dread = clamp(s.dread + (this.game.threatLevel() * 2.4 - 1.5) * dt * 0.6, 0, 100);

    this._updateLight(dt);
    this.updateBody(dt, horizSpeed);
    this.updateCamera(dt);

    // battery
    if (this.torchOn) {
      s.battery = clamp(s.battery - 0.62 * dt, 0, 100);
      if (s.battery <= 0) {
        s.battery = 0;
        this.torchOn = false;
        this.game.toast('The torch dies.', 'warn');
        this.audio.flashlight();
      }
    }
    this.game.setDreadVisual(s.dread);
    this.audio.setDread(s.dread);
  }

  _updateLight(dt) {
    const on = this.torchOn && this.state.battery > 0 && !this.dead;
    const targetIntensity = on ? (this.camMode === 'third' ? 36 : 46) : 0;
    this.torch.intensity = damp(this.torch.intensity, targetIntensity, 12, dt);
    const dir = this.lookDir;
    const origin = new THREE.Vector3(this.pos.x, this.pos.y + this.eyeHeight - 0.12, this.pos.z);
    this.torch.position.copy(origin);
    this.torchTarget.position.copy(origin).addScaledVector(dir, 8);
    this.handTorch.visible = this.camMode === 'first' && !this.hiding;
  }

  updateBody(dt, speed) {
    this.body.position.copy(this.pos);
    this.body.rotation.y = this.yaw + Math.PI;
    this.body.visible = this.camMode === 'third' && !this.hiding;
    const swing = Math.sin(this.bob) * clamp(speed / 4, 0, 1) * 0.7;
    this.limbs.arms[0].rotation.x = swing;
    this.limbs.arms[1].rotation.x = -swing;
    this.limbs.legs[0].rotation.x = -swing * 0.8;
    this.limbs.legs[1].rotation.x = swing * 0.8;
    this.body.position.y = this.pos.y + (this.grounded ? Math.abs(Math.sin(this.bob)) * 0.02 : 0);
  }

  updateCamera(dt, snap = false) {
    const cam = this.engine.camera;
    cam.rotation.order = 'YXZ';
    const eyeY = this.pos.y + this.eyeHeight;
    const bobAmt = Math.sin(this.bob * 2) * (this.running ? 0.035 : 0.018) * clamp(Math.hypot(this.vel.x, this.vel.z) / 3, 0, 1);
    const sway = Math.cos(this.bob) * 0.012 * clamp(Math.hypot(this.vel.x, this.vel.z) / 3, 0, 1);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    const sh = this.shake * this.shake;
    const shakeX = (Math.random() - 0.5) * sh * 0.06;
    const shakeY = (Math.random() - 0.5) * sh * 0.05;

    if (this.camMode === 'first' || this.hiding) {
      cam.position.set(this.pos.x + sway + shakeX, eyeY + bobAmt + shakeY, this.pos.z);
      cam.rotation.set(this.pitch + shakeY * 0.4, this.yaw + shakeX * 0.4, 0);
      if (snap) cam.updateMatrixWorld();
      return;
    }

    const target = new THREE.Vector3(this.pos.x, eyeY + 0.1, this.pos.z);
    const dir = this.lookDir;
    let dist = this.camDistance;
    const offset = new THREE.Vector3(-dir.x, -dir.y, -dir.z);
    const desired = target.clone().addScaledVector(offset, dist).add(new THREE.Vector3(0, 0.45, 0));
    // pull camera in if a wall is between head and camera
    for (let i = 1; i <= 8; i++) {
      const probe = target.clone().lerp(desired, i / 8);
      if (this.world.segmentBlocked(target, probe)) {
        dist = Math.max(0.6, dist * ((i - 1) / 8));
        break;
      }
    }
    const final = target.clone().addScaledVector(offset, dist).add(new THREE.Vector3(0, 0.45 * (dist / this.camDistance), 0));
    cam.position.lerp(final, snap ? 1 : Math.min(1, dt * 14));
    const lookTarget = target.clone().add(new THREE.Vector3(0, 0, 0));
    cam.lookAt(lookTarget);
    cam.rotation.z = shakeX * 0.5;
  }

  damage(n, cause = '') {
    if (this.dead) return;
    if (this.game.cameraMode) return;
    if (this.game.state.mode === 'relaxed' || this.game.state.mode === 'explore') {
      this.game.flashDamage(true);
      this.game.toast('The building lets you go.', '');
      return;
    }
    this.state.damage(n);
    this.lastDamaged = this.state.t;
    this.shake = 1.3;
    this.audio.hurt();
    this.game.flashDamage(false);
    this.game.statsDamage(n);
    if (this.state.health <= 0) {
      this.dead = true;
      this.game.onDeath(cause);
    }
  }

  hideAt(spotPos, spotId) {
    if (this.hiding) return;
    this.hideReturn = this.pos.clone();
    this.hideSpot = spotId;
    this.hiding = true;
    this.torchOn = false;
    this.pos.copy(spotPos);
    this.overlay = 'hidden';
    this.game.toast('Hold still. Press E to leave.', '');
    this.game.setHiding(true);
    this.audio._noise(0.5, 'lowpass', 240, 0.05);
  }

  leaveHide() {
    if (!this.hiding) return;
    this.hiding = false;
    if (this.hideReturn) this.pos.copy(this.hideReturn);
    this.hideReturn = null;
    this.game.setHiding(false);
    this.game.toast('You slip back out.', '');
  }

  heal(n) { this.state.heal(n); }

  dispose() {
    this.engine.scene.remove(this.body);
    this.engine.scene.remove(this.torch);
    this.engine.scene.remove(this.torchTarget);
    this.engine.camera.remove(this.handTorch);
  }
}
