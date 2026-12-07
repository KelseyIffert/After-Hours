import * as THREE from 'three';
import { clamp, dist2, rand, pick, chance, damp } from '../core/utils.js';

const UP = new THREE.Vector3(0, 1, 0);

function face(group, x, z) {
  group.rotation.y = Math.atan2(x - group.position.x, z - group.position.z);
}

function makeConcierge(world) {
  const g = new THREE.Group();
  const coat = new THREE.MeshStandardMaterial({ color: 0x120f18, roughness: 0.92, metalness: 0.05 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x6d6370, roughness: 0.75 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.46, 1.55, 10), coat);
  torso.position.y = 1.12; g.add(torso);
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.18, 0.34), coat);
  shoulders.position.y = 1.82; g.add(shoulders);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.16, 8), skin);
  neck.position.y = 1.94; g.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), skin);
  head.position.y = 2.1; g.add(head);
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.16, 12), coat);
  hat.position.y = 2.24; g.add(hat);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.03, 16), coat);
  brim.position.y = 2.17; g.add(brim);
  const mask = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.24), new THREE.MeshStandardMaterial({ color: 0x53121c, roughness: 0.5, emissive: 0x2a0509, emissiveIntensity: 0.9 }));
  mask.position.set(0, 2.1, 0.17); g.add(mask);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xbf5563 });
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.018, 5, 5), eyeMat);
    e.position.set(s * 0.055, 2.13, 0.19); g.add(e); eyes.push(e);
  }
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 0.4, 1.76, 0);
    const armMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 1.3, 6), coat);
    armMesh.position.y = -0.62; arm.add(armMesh);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), skin);
    hand.position.y = -1.28; arm.add(hand);
    arm.rotation.z = s * 0.06;
    g.add(arm);
  }
  const glow = new THREE.PointLight(0x7a1e2a, 1.4, 4.5);
  glow.position.set(0, 1.6, 0.2); g.add(glow);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  world.group.add(g);
  return { group: g, eyes, mask, glow, arms: g.children.filter(c => c.type === 'Group') };
}

function makeTenant(world) {
  const g = new THREE.Group();
  const pale = new THREE.MeshStandardMaterial({ color: 0x8f8798, roughness: 0.85, transparent: true, opacity: 0.9 });
  const dress = new THREE.MeshStandardMaterial({ color: 0x141821, roughness: 0.95, transparent: true, opacity: 0.94 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.3, 8), dress);
  torso.position.y = 1.1; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), pale);
  head.position.y = 1.9; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 12, 0, 6.3, 0, 1.8), new THREE.MeshStandardMaterial({ color: 0x050508, roughness: 0.95, transparent: true, opacity: 0.96 }));
  hair.position.y = 1.9; g.add(hair);
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 5, 5), new THREE.MeshBasicMaterial({ color: 0x0a0a0e }));
    eye.position.set(s * 0.05, 1.94, 0.14); g.add(eye);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 1.0, 6), pale);
    arm.position.set(s * 0.22, 1.28, 0); arm.rotation.z = s * 0.08; g.add(arm);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  g.visible = false;
  world.group.add(g);
  return g;
}

function makeWarden(world) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.55, metalness: 0.55 });
  const flesh = new THREE.MeshStandardMaterial({ color: 0x3d3a42, roughness: 0.9 });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 0.7), metal);
  torso.position.y = 1.7; g.add(torso);
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.26, 0.65), metal);
  shoulders.position.y = 2.4; g.add(shoulders);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), flesh);
  head.position.y = 2.66; g.add(head);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0x20242a, emissive: 0x7a1e2a, emissiveIntensity: 0.1 }));
  lamp.position.set(0, 2.7, 0.2); g.add(lamp);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 1.5, 6), metal);
    arm.position.set(s * 0.72, 1.55, 0); arm.rotation.z = s * 0.04; g.add(arm);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 1.0, 6), metal);
    leg.position.set(s * 0.26, 0.5, 0); g.add(leg);
  }
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 4), new THREE.MeshStandardMaterial({ color: 0x4a4f58, metalness: 0.8, roughness: 0.4 }));
  chain.position.set(0.55, 1.1, 0.35); chain.rotation.z = 0.15; g.add(chain);
  const light = new THREE.PointLight(0x7a1e2a, 2.2, 7);
  light.position.set(0, 2.7, 0.4); g.add(light);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return { group: g, lamp, light };
}

export class Entities {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.echoes = [];
    this.chapter = game.state.chapter;
    this.aggression = game.state.mode === 'survival' ? 1.5 : 1;
    this.spawned = false;
    this.passive = game.state.mode === 'explore' || game.state.mode === 'relaxed';
    this.mirrorTimer = 0;
    this.lastNoise = new THREE.Vector3();
    this.noiseLevel = 0;
    this.pendingGlimpse = 0;
  }

  clear() {
    for (const e of this.list) e.group?.removeFromParent();
    for (const e of this.echoes) e.group?.removeFromParent();
    this.list = [];
    this.echoes = [];
    this.spawned = false;
  }

  build() {
    this.clear();
    const world = this.game.world;
    this.world = world;
    if (!world) return;
    if (this.chapter === 'hotel') {
      const c = makeConcierge(world);
      this.concierge = {
        kind: 'concierge', ...c,
        pos: new THREE.Vector3(0, 0, 40),
        state: 'patrol', speed: 1.1, target: new THREE.Vector3(0, 0, 20),
        lastSeen: new THREE.Vector3(), alert: 0, stun: 0, cooldown: 0,
        phase: Math.random() * 10, fear: 0,
      };
      c.group.position.copy(this.concierge.pos);
      this.list.push(this.concierge);

      const t = makeTenant(world);
      this.tenant = {
        kind: 'tenant', group: t, pos: new THREE.Vector3(0, 4.6, 40),
        active: false, stare: 0, cooldown: 0, opacity: 0, alert: 0,
      };
      this.list.push(this.tenant);
      this.spawned = true;
    } else if (this.chapter === 'mall') {
      const w = makeWarden(world);
      this.warden = {
        kind: 'warden', ...w,
        pos: new THREE.Vector3(49, -5, 70), state: 'patrol', speed: 1.15,
        target: new THREE.Vector3(20, -5, 80), route: this.game.world.entityRoutes.warden || [],
        routeIndex: 0, alert: 0, cooldown: 0, stun: 0, step: 0,
      };
      w.group.position.copy(this.warden.pos);
      this.list.push(this.warden);

      const t = makeTenant(world);
      this.tenant = {
        kind: 'tenant', group: t, pos: new THREE.Vector3(-30, 0, 16),
        active: false, stare: 0, cooldown: 0, opacity: 0, alert: 0,
      };
      this.list.push(this.tenant);
      this.chorus = { kind: 'chorus', timer: 14, echoTimer: 999, level: 0 };
      this.spawned = true;
    }
  }

  get special() { return { chorus: this.chorus, concierge: this.concierge }; }

  setAggression() {
    this.aggression = this.game.state.mode === 'survival' ? 1.6 : 1;
    this.passive = this.game.state.mode === 'explore' || this.game.state.mode === 'relaxed';
  }

  update(dt) {
    if (!this.spawned) return;
    const g = this.game;
    if (!g.player || g.paused) return;
    const player = g.player;
    const ppos = player.pos;
    const ph = g.state.phase;
    const after = ph === 'after' || g.state.mode === 'survival';
    let threat = 0;

    if (this.tenant) this._updateTenant(dt, after);
    if (this.concierge) threat = Math.max(threat, this._updateConcierge(dt, after));
    if (this.warden) threat = Math.max(threat, this._updateWarden(dt, after));
    if (this.chorus) this._updateChorus(dt, after);

    for (let i = this.echoes.length - 1; i >= 0; i--) {
      const e = this.echoes[i];
      e.life -= dt;
      if (e.life <= 0) { e.group.removeFromParent(); this.echoes.splice(i, 1); continue; }
      this._updateEcho(e, dt);
      threat = Math.max(threat, e.threat || 0);
    }

    // ambient pressure
    g.state.dread = clamp(g.state.dread + (after ? -0.15 : -0.5) * dt, 0, 100);
    if (this.passive) threat *= 0.25;
    this.threat = threat;
    g.audio.setIntensity(clamp(threat, 0, 1));

    // occasional distant glimpse during shift
    if (!after && this.chapter === 'hotel' && this.concierge) {
      this.pendingGlimpse += dt;
      if (this.pendingGlimpse > 22) {
        this.pendingGlimpse = 0;
        if (Math.random() < 0.55) this._glimpse();
      }
    }
  }

  _glimpse() {
    const c = this.concierge;
    if (!c || !this.game.world) return;
    const p = this.game.player.pos;
    const anchors = this._anchors().filter(a => Math.abs(a.y - p.y) < 2 && dist2(a.x, a.z, p.x, p.z) > 10 && dist2(a.x, a.z, p.x, p.z) < 24);
    if (!anchors.length) return;
    const a = pick(anchors);
    c.group.position.set(a.x, a.y, a.z);
    c.group.visible = true;
    this.game.audio.stingQuiet();
    this.game.ui?.subtitle('', 'Something moves at the end of the corridor.', 'whisper');
    clearTimeout(this._glimpseTimer);
    this._glimpseTimer = setTimeout(() => { if (c) c.group.position.copy(c.pos); }, 2600);
  }

  _anchors() {
    const w = this.game.world;
    if (this.chapter === 'hotel') {
      return [
        { x: 0, y: 0, z: 14 }, { x: 0, y: 0, z: 30 }, { x: 0, y: 0, z: 48 }, { x: 0, y: 0, z: 60 },
        { x: -12, y: 0, z: 20 }, { x: 10, y: 0, z: 42 }, { x: 0, y: 0, z: 4 }, { x: -6, y: 0, z: 4 },
        { x: 0, y: 4.6, z: 20 }, { x: 0, y: 4.6, z: 36 }, { x: 0, y: 4.6, z: 52 }, { x: -14, y: 4.6, z: 44 },
        { x: 0, y: 4.6, z: 60 }, { x: 10, y: 4.6, z: 56 }, { x: 0, y: 9.2, z: 60 }, { x: 0, y: 9.2, z: 72 },
        { x: 8, y: -4.2, z: 40 }, { x: 16, y: -4.2, z: 58 }, { x: -4, y: -4.2, z: 42 },
      ];
    }
    return [
      { x: 0, y: 0, z: 6 }, { x: 0, y: 0, z: 18 }, { x: -30, y: 0, z: 8 }, { x: -30, y: 0, z: 22 },
      { x: 30, y: 0, z: 8 }, { x: 30, y: 0, z: 22 }, { x: 0, y: 0, z: 38 }, { x: 18, y: 0, z: 34 },
      { x: 42, y: 0, z: 48 }, { x: 50, y: 0, z: 50 }, { x: 20, y: -5, z: 74 }, { x: 40, y: -5, z: 86 },
      { x: 0, y: -5, z: 78 }, { x: 49, y: -5, z: 66 },
    ];
  }

  /* ================= CONCIERGE ================= */
  _updateConcierge(dt, after) {
    const c = this.concierge;
    const p = this.game.player;
    const pos = p.pos;
    c.stun = Math.max(0, c.stun - dt);
    c.cooldown = Math.max(0, c.cooldown - dt);
    c.phase += dt;

    const dp = dist2(c.pos.x, c.pos.z, pos.x, pos.z);
    const dy = Math.abs(c.pos.y - pos.y);
    const lit = p.torchOn;
    const visionRange = (lit ? 17 : 9.5) * (this.aggression > 1 ? 1.25 : 1);
    const sameFloor = dy < 2.2;
    let sees = false;
    if (sameFloor && dp < visionRange && after && !p.hiding) {
      const dir = new THREE.Vector3(pos.x - c.pos.x, 0, pos.z - c.pos.z).normalize();
      const facing = new THREE.Vector3(0, 0, 1).applyAxisAngle(UP, c.group.rotation.y);
      const dot = dir.dot(facing);
      if (dot > 0.15 && this.game.world.lineOfSight(c.pos.clone().setY(c.pos.y + 1.8), pos.clone().setY(pos.y + 1.2))) sees = true;
    }
    if (after && sameFloor && !p.hiding) {
      if (p.noise > 0.8 && dp < 15) sees = true;
      else if (p.noise > 0.4 && dp < 7.5) sees = true;
    }

    if (sees) {
      c.lastSeen.copy(pos);
      c.alert = Math.min(1.6, c.alert + dt * 0.9);
      if (c.alert > 0.35 && c.state !== 'hunt') {
        c.state = 'hunt';
        this.game.audio.stinger();
        this.game.ui?.subtitle('THE CONCIERGE', 'You should not be here after hours.', 'whisper');
        this.game.onEntityThreat?.();
      }
    } else {
      c.alert = Math.max(0, c.alert - dt * 0.22);
    }

    if (c.state === 'hunt' && c.alert <= 0.05) {
      c.state = 'investigate';
      c.investigateTimer = 5;
      c.target.copy(c.lastSeen);
    }

    let speed = 1.05;
    if (c.state === 'hunt') speed = 3.15 * this.aggression;
    else if (c.state === 'investigate') speed = 1.85;
    if (c.stun > 0) speed = 0;
    if (this.passive) speed *= 0.6;

    if (c.state === 'patrol' && (c.target.distanceTo(c.pos) < 2 || !c.target)) this._pickConciergeTarget(c);
    if (c.state === 'investigate') {
      c.investigateTimer = (c.investigateTimer ?? 5) - dt;
      if (c.investigateTimer <= 0) { c.state = 'patrol'; this._pickConciergeTarget(c); }
    }
    if (c.state === 'hunt') c.target.copy(c.lastSeen);

    if (speed > 0) {
      const dir = c.target.clone().sub(c.pos);
      const horizontal = new THREE.Vector3(dir.x, 0, dir.z);
      const len = horizontal.length();
      if (len > 0.2) {
        horizontal.normalize();
        c.pos.addScaledVector(horizontal, speed * dt);
        const targetY = this._floorYAt(c.target.y);
        c.pos.y = damp(c.pos.y, targetY, 3, dt);
        face(c.group, c.pos.x + horizontal.x, c.pos.z + horizontal.z);
        c.group.position.copy(c.pos);
        if (c.state === 'hunt' && Math.random() < dt * 1.2) this.game.audio._noise(0.1, 'lowpass', 220, 0.02);
      }
    }
    c.group.position.copy(c.pos);
    c.group.position.y = c.pos.y + Math.sin(c.phase * 0.9) * 0.015;
    c.eyes.forEach((e, i) => { e.material.color.setHex(c.stun > 0 ? 0x2a3038 : (c.state === 'hunt' ? 0xff7080 : 0xbf5563)); });
    c.glow.intensity = c.stun > 0 ? 0.2 : c.state === 'hunt' ? 3.4 : 1.4;
    c.group.visible = after || this.game.state.flags.metClerk;

    if (dp < 1.25 && dy < 1.8 && after && c.cooldown <= 0 && c.stun <= 0 && !this.passive) {
      p.damage(20, 'concierge');
      p.state.addDread(24);
      this.game.statsEncounter();
      this.game.audio.stinger();
      this.game.ui?.subtitle('THE CONCIERGE', 'Your key is not valid here.', 'whisper');
      c.cooldown = 5;
      c.state = 'investigate';
      this._teleportConciergeAway(c);
    }

    return after && c.state === 'hunt' ? clamp(1 - dp / 20, 0, 1) : 0;
  }

  _floorYAt(y) {
    const levels = [0, 4.6, 9.2, -4.2];
    let best = 0, bd = 99;
    for (const l of levels) { const d = Math.abs(l - y); if (d < bd) { bd = d; best = l; } }
    return best;
  }

  _pickConciergeTarget(c) {
    const p = this.game.player.pos;
    const anchors = this._anchors().filter(a => Math.abs(a.y - p.y) < 2.4);
    const pool = anchors.length ? anchors : this._anchors();
    let best = null, bestScore = -1;
    for (let i = 0; i < 6; i++) {
      const a = pick(pool);
      const d = dist2(a.x, a.z, p.x, p.z);
      const score = d > 6 && d < 26 ? 2 : d > 26 ? 1 : 0.2;
      if (score > bestScore) { best = a; bestScore = score; }
    }
    if (best) c.target.set(best.x, best.y, best.z);
  }

  _teleportConciergeAway(c) {
    const p = this.game.player.pos;
    const anchors = this._anchors().filter(a => Math.abs(a.y - p.y) < 2.4 && dist2(a.x, a.z, p.x, p.z) > 9);
    if (!anchors.length) return;
    const a = pick(anchors);
    c.pos.set(a.x, a.y, a.z);
    c.group.position.copy(c.pos);
    c.target.set(a.x, a.y, a.z);
  }

  /* ================= TENANT ================= */
  _updateTenant(dt, after) {
    const t = this.tenant;
    const p = this.game.player;
    if (!t) return;
    t.cooldown = Math.max(0, t.cooldown - dt);
    const allowed = after && !this.passive && p.torchOn === false && !p.hiding && this.game.state.dread > 16;
    const dp = dist2(t.pos.x, t.pos.z, p.pos.x, p.pos.z);
    const sameFloor = Math.abs(t.pos.y - p.pos.y) < 2.2;

    // mirror presence even before manifestation
    this._updateMirrors(dt);

    if (allowed && !t.active && t.cooldown <= 0 && (!sameFloor || dp > 7)) {
      t.active = true;
      const anchors = this._anchors().filter(a => Math.abs(a.y - p.pos.y) < 2);
      if (anchors.length) {
        const a = pick(anchors.filter(a => dist2(a.x, a.z, p.pos.x, p.pos.z) > 6 && dist2(a.x, a.z, p.pos.x, p.pos.z) < 18)) || pick(anchors);
        t.pos.set(a.x, p.pos.y, a.z);
      }
      t.group.position.copy(t.pos);
      t.group.visible = true;
      t.opacity = 0;
      this.game.audio.whisper(rand(-0.6, 0.6));
      this.game.ui?.subtitle('', 'You are being counted.', 'whisper');
    }

    if (!t.active) {
      t.opacity = Math.max(0, t.opacity - dt * 2);
      t.group.visible = t.opacity > 0.01;
      this._setTenantOpacity(t);
      return;
    }

    // torch repels
    const dir = new THREE.Vector3(t.pos.x - p.pos.x, 0, t.pos.z - p.pos.z).normalize();
    const lookDot = dir.dot(p.forward);
    const torchOn = p.torchOn;
    if (torchOn && dp < 18 && lookDot > 0.35) {
      t.active = false;
      t.cooldown = 10;
      this.game.audio.stingQuiet();
      this.game.ui?.subtitle('', 'The light pushes it back into the wallpaper.');
      return;
    }

    // drift closer, prefer behind the player
    const behind = p.pos.clone().addScaledVector(p.forward, -1);
    const targetPos = dp > 5 ? behind : t.pos;
    const move = new THREE.Vector3(targetPos.x - t.pos.x, 0, targetPos.z - t.pos.z);
    const len = move.length();
    if (len > 0.8) {
      move.normalize();
      t.pos.addScaledVector(move, (1.05 + this.aggression * 0.25) * dt);
    }
    t.pos.y = damp(t.pos.y, p.pos.y, 3, dt);
    t.group.position.copy(t.pos);
    face(t.group, p.pos.x, p.pos.z);
    t.opacity = Math.min(0.92, t.opacity + dt * 0.9);
    this._setTenantOpacity(t);
    t.group.visible = true;
    t.group.position.y = t.pos.y + Math.sin(performance.now() * 0.001) * 0.01;

    // stare detection: looking at it with torch off
    if (p.lookDir.dot(new THREE.Vector3(t.pos.x - p.pos.x, t.pos.y + 1.6 - (p.pos.y + p.eyeHeight), t.pos.z - p.pos.z).normalize()) > 0.93 && dp < 16) {
      t.stare += dt;
      if (t.stare > 2.4) {
        t.stare = 0;
        p.damage(14, 'tenant');
        p.state.addDread(28);
        this.game.audio.stinger();
        this.game.statsEncounter();
        this.game.ui?.subtitle('THE TENANT', 'You saw me. Now I am allowed to see you.', 'whisper');
        t.active = false;
        t.cooldown = 14;
        this._setTenantOpacity(t);
        t.group.visible = false;
      }
    } else {
      t.stare = Math.max(0, t.stare - dt * 1.4);
    }
    if (dp < 1.5) {
      p.damage(9, 'tenant');
      p.state.addDread(18);
      t.active = false;
      t.cooldown = 12;
      t.group.visible = false;
    }
    if (t.active && t.opacity > 0.5) this.game.audio.setIntensity(0.4);
  }

  _setTenantOpacity(t) {
    t.group.traverse(o => {
      if (o.isMesh) {
        if (!o.material.__cloned) { o.material = o.material.clone(); o.material.__cloned = true; }
        o.material.transparent = true;
        o.material.opacity = t.opacity;
      }
    });
  }

  _updateMirrors(dt) {
    const p = this.game.player;
    const mirrors = this.game.world.mirrors || [];
    this.mirrorTimer -= dt;
    if (this.mirrorTimer > 0) return;
    this.mirrorTimer = 0.2;
    for (const m of mirrors) {
      const d = dist2(m.group.position.x, m.group.position.z, p.pos.x, p.pos.z);
      const near = d < 7 && Math.abs(m.group.position.y - p.pos.y) < 2.5;
      const screen = clamp(1 - d / 9, 0, 1);
      const show = near && (this.tenant.active || (p.torchOn === false && this.game.state.dread > 30)) ? screen : 0;
      m.fig.material.opacity = damp(m.fig.material.opacity, show * 0.72, 3, dt);
      m.figFace.material.opacity = damp(m.figFace.material.opacity, show * 0.9, 3, dt);
    }
  }

  /* ================= WARDEN ================= */
  _updateWarden(dt, after) {
    const w = this.warden;
    const p = this.game.player;
    if (!w) return 0;
    w.cooldown = Math.max(0, w.cooldown - dt);
    w.stun = Math.max(0, w.stun - dt);
    const dp = dist2(w.pos.x, w.pos.z, p.pos.x, p.pos.z);
    const sameFloor = Math.abs(w.pos.y - p.pos.y) < 2.4;
    let sees = false;
    if (after && sameFloor && !p.hiding) {
      const hearing = p.noise * 22 + 4;
      if (dp < hearing) sees = true;
      if (dp < 10 && this.game.world.lineOfSight(w.pos.clone().setY(w.pos.y + 2.4), p.pos.clone().setY(p.pos.y + 1.2))) sees = true;
    }
    if (sees) {
      w.alert = Math.min(1.4, w.alert + dt);
      if (w.state !== 'hunt' && w.alert > 0.2) {
        w.state = 'hunt';
        this.game.audio.stinger();
        this.game.ui?.subtitle('THE WARDEN', 'A long, low sound. Something is being dragged.', 'whisper');
        this.game.onEntityThreat?.();
      }
    } else {
      w.alert = Math.max(0, w.alert - dt * 0.3);
    }
    if (w.state === 'hunt' && w.alert < 0.05) { w.state = 'patrol'; }
    if (w.state === 'patrol') w.speed = 1.15; else if (w.state === 'hunt') w.speed = 2.9 * this.aggression; else w.speed = 1.4;
    if (this.passive) w.speed *= 0.5;

    // safe zones repel
    const safe = this.game.safeZoneAt(p.pos);
    const hunting = w.state === 'hunt';
    let target;
    if (hunting && !safe) target = p.pos;
    else if (hunting && safe) { target = p.pos.clone().addScaledVector(new THREE.Vector3(p.pos.x - w.pos.x, 0, p.pos.z - w.pos.z).normalize(), -2); w.state = 'patrol'; w.alert = 0; }
    else target = w.target;

    const dir = new THREE.Vector3(target.x - w.pos.x, 0, target.z - w.pos.z);
    const len = dir.length();
    if (len > 1.2) {
      dir.normalize();
      const step = w.speed * dt;
      const next = w.pos.clone().addScaledVector(dir, step);
      const res = this.game.world.collideCircle(next.x, next.z, 0.55, w.pos.y, 2.6);
      if (dist2(res.x, res.z, next.x, next.z) > 0.5) {
        w.blocked = (w.blocked || 0) + dt;
        if (w.blocked > 1.4) { w.blocked = 0; this._wardenReroute(w); }
      } else w.blocked = 0;
      w.pos.x = res.x; w.pos.z = res.z;
      const gy = this.game.world.groundY(w.pos.x, w.pos.z, w.pos.y + 0.6);
      if (gy !== null) w.pos.y = damp(w.pos.y, gy, 7, dt);
      face(w.group, w.pos.x + dir.x, w.pos.z + dir.z);
      w.group.position.copy(w.pos);
      w.step -= dt;
      if (w.step <= 0) {
        w.step = hunting ? 0.42 : 0.85;
        this.game.audio._tone(44, 0.3, 'sine', 0.06, 0, 30);
        this.game.audio._noise(0.16, 'lowpass', 200, 0.03);
        this.game.onFootstep(w.pos, 1, true);
      }
      w.light.intensity = hunting ? 4.2 : 1.8;
      w.lamp.material.emissiveIntensity = hunting ? 1.4 : 0.15;
    } else if (w.state === 'patrol') {
      w.routeIndex = (w.routeIndex + 1) % Math.max(1, w.route.length);
      const n = w.route[w.routeIndex];
      if (n) w.target.set(n.x, n.y, n.z);
    }

    if (dp < 1.7 && Math.abs(w.pos.y - p.pos.y) < 2.2 && w.cooldown <= 0 && !this.passive) {
      p.damage(26, 'warden');
      p.state.addDread(30);
      this.game.statsEncounter();
      this.game.audio.stinger();
      w.cooldown = 4;
      w.state = 'patrol';
      w.alert = 0;
      w.target.set(w.route[0]?.x ?? 20, w.route[0]?.y ?? -5, w.route[0]?.z ?? 80);
      w.routeIndex = 0;
    }
    w.group.visible = after || this.game.state.flags.wardenAwake;
    return hunting ? clamp(1 - dp / 22, 0, 1) : 0;
  }

  _wardenReroute(w) {
    const p = this.game.player.pos;
    const candidates = (this.game.world.entityRoutes.warden || []).filter(n => Math.abs(n.y - p.y) < 2 && dist2(n.x, n.z, p.x, p.z) > 8);
    if (!candidates.length) return;
    const n = pick(candidates);
    w.pos.set(n.x, n.y, n.z);
    w.group.position.copy(w.pos);
    this.game.audio.distantThud();
  }

  /* ================= CHORUS ================= */
  _updateChorus(dt, after) {
    const c = this.chorus;
    if (!after && !this.passive) return;
    c.timer -= dt;
    if (c.timer > 0) return;
    c.timer = rand(16, 30) * (this.passive ? 2.2 : 1) * (this.game.state.flags.chorusCalm ? 1.8 : 1);
    if (this.passive && chance(0.5)) return;
    this._chorusEvent();
  }

  _chorusEvent() {
    const g = this.game;
    const p = g.player.pos;
    const events = ['lights', 'props', 'door', 'whisper', 'echo', 'static', 'whisper'];
    const pickEv = pick(events);
    if (pickEv === 'lights') {
      const lamps = g.world.lamps
        .map((l, i) => ({ l, i, d: dist2(l.x, l.z, p.x, p.z) }))
        .filter(o => o.d < 16 && o.l.on)
        .sort((a, b) => a.d - b.d)
        .slice(0, 4);
      if (lamps.length) {
        lamps.forEach(o => g.world.setLampOn(o.i, false));
        g.audio._noise(0.4, 'bandpass', 1200, 0.05);
        g.audio.doorSlam();
        g.ui?.subtitle('', 'The lights go out around you.', 'whisper');
        setTimeout(() => lamps.forEach(o => { if (g.world) g.world.setLampOn(o.i, true); }), 9000);
        g.state.addDread(8);
      }
    } else if (pickEv === 'props') {
      const props = (g.world.chorusProps || []).filter(o => dist2(o.obj.position.x, o.obj.position.z, p.x, p.z) < 20);
      for (const pr of props) {
        pr.obj.position.x = pr.base.x + rand(-2.2, 2.2);
        pr.obj.position.z = pr.base.z + rand(-2.2, 2.2);
        pr.obj.rotation.y += rand(-1.4, 1.4);
      }
      if (props.length) {
        g.audio.whisper(rand(-0.8, 0.8));
        g.ui?.subtitle('', 'Something has been moved.', 'whisper');
        g.state.addDread(10);
      }
    } else if (pickEv === 'door') {
      const doors = g.world.doors.filter(d => dist2(d.x, d.z, p.x, p.z) < 18 && !d.locked);
      if (doors.length) {
        const d = pick(doors);
        g.world.setDoorOpen(d.id, !d.open, true);
        g.audio.doorSlam();
        g.state.addDread(7);
      }
    } else if (pickEv === 'whisper') {
      const pan = rand(-1, 1);
      g.audio.whisper(pan);
      const lines = [
        'Stay until closing. Stay until closing.',
        'The unit was never built.',
        'Count the doors. Count them again.',
        'You are the only one still on the floor.',
        'She asked for a room with no windows.',
      ];
      g.ui?.subtitle('A VOICE IN THE CEILING', pick(lines), 'whisper');
      g.state.addDread(9);
    } else if (pickEv === 'static') {
      g.audio.static(1.2);
      g.state.addDread(5);
    } else if (pickEv === 'echo') {
      this._spawnEcho();
    }
  }

  _spawnEcho() {
    const g = this.game;
    const p = g.player.pos;
    const anchors = this._anchors().filter(a => Math.abs(a.y - p.y) < 2 && dist2(a.x, a.z, p.x, p.z) > 9 && dist2(a.x, a.z, p.x, p.z) < 24);
    if (!anchors.length) return;
    const a = pick(anchors);
    const group = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0x7fa8a0, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 1.75, 8, 1, true), mat);
    body.position.y = 0.9; group.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshBasicMaterial({ color: 0x9fc6be, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending }));
    head.position.y = 1.95; group.add(head);
    const light = new THREE.PointLight(0x2a7f74, 1.2, 5);
    light.position.y = 1.4; group.add(light);
    group.position.set(a.x, a.y, a.z);
    g.world.group.add(group);
    this.echoes.push({ group, pos: new THREE.Vector3(a.x, a.y, a.z), life: 24, threat: 0.2, mat });
    g.audio.stingQuiet();
    g.ui?.subtitle('', 'A shape stands where nothing was standing.', 'whisper');
  }

  _updateEcho(e, dt) {
    const p = this.game.player;
    const dir = new THREE.Vector3(p.pos.x - e.pos.x, 0, p.pos.z - e.pos.z);
    const d = dir.length();
    if (p.torchOn && d < 12 && p.lookDir.dot(dir.clone().normalize()) > 0.55) {
      e.life -= dt * 6;
      e.mat.opacity = Math.max(0, e.mat.opacity - dt * 3);
      return;
    }
    if (d > 1.4) {
      dir.normalize();
      e.pos.addScaledVector(dir, 0.95 * dt);
      e.pos.y = damp(e.pos.y, p.pos.y, 2, dt);
      e.group.position.copy(e.pos);
      face(e.group, p.pos.x, p.pos.z);
      e.threat = clamp(1 - d / 20, 0, 1);
    } else if (!this.passive) {
      p.damage(10, 'echo');
      p.state.addDread(16);
      this.game.statsEncounter();
      this.game.audio.stinger();
      e.life = 0;
    }
  }

  onNoise(pos, level) {
    this.lastNoise.copy(pos);
    this.noiseLevel = level;
    if (this.concierge && this.game.state.phase === 'after') {
      if (level > 0.6 && this.concierge.pos.distanceTo(pos) < 16) {
        this.concierge.lastSeen.copy(pos);
        this.concierge.target.copy(pos);
        if (this.concierge.state === 'patrol') this.concierge.state = 'investigate';
      }
    }
    if (this.warden) {
      if (level > 0.5 && this.warden.pos.distanceTo(pos) < 22) {
        this.warden.alert = Math.min(1.3, this.warden.alert + 0.5);
        if (this.warden.state === 'patrol') this.warden.state = 'hunt';
      }
    }
  }

  photograph(lightOn = false) {
    let hit = false;
    for (const e of [this.concierge, this.warden]) {
      if (!e) continue;
      const d = e.pos.distanceTo(this.game.player.pos);
      if (d < 9) {
        if (e.kind === 'concierge') {
          e.stun = 7;
          e.state = 'investigate';
          e.alert = 0;
          this.game.toast('The flash holds the Concierge in place.', 'evidence');
          this.game.audio.stinger();
          hit = true;
        } else if (e.kind === 'warden') {
          this.game.toast('The Warden does not care about the flash.', 'warn');
          hit = true;
        }
      }
    }
    for (const e of this.echoes) {
      if (e.group.position.distanceTo(this.game.player.pos) < 14) {
        e.life = Math.min(e.life, 0.1);
        hit = true;
      }
    }
    if (this.tenant && this.tenant.active) {
      this.tenant.active = false;
      this.tenant.cooldown = 26;
      this.tenant.group.visible = false;
      this.toastTenant = true;
      hit = true;
      this.game.toast('The photograph shows an empty room. The Tenant retreats.', 'evidence');
    }
    return hit;
  }

  getStatus() {
    if (this.concierge?.state === 'hunt') return { text: 'THE CONCIERGE SEES YOU', alert: true };
    if (this.warden?.state === 'hunt') return { text: 'THE WARDEN IS LISTENING', alert: true };
    if (this.tenant?.active) return { text: 'DO NOT LOOK AT IT', alert: true };
    if (this.echoes.length) return { text: 'AN ECHO IS CLOSE', alert: true };
    if (this.concierge?.state === 'investigate') return { text: 'SOMETHING IS SEARCHING', alert: false };
    return { text: '', alert: false };
  }
}
