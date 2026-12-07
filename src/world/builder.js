import * as THREE from 'three';
import { getTexture } from '../core/textures.js';
import { clamp, dist2 } from '../core/utils.js';

export const C = {
  purple: 0x6a4f9c,
  purpleL: 0xa48bd0,
  purpleD: 0x241c36,
  red: 0x7a1e2a,
  redL: 0xbf5563,
  blue: 0x0b1526,
  blueL: 0x1a2b47,
  teal: 0x2a7f74,
  tealL: 0x63bdb0,
  green: 0x47654c,
  greenL: 0x86a78b,
  bone: 0xd4d6e7,
  offwhite: 0xbfc2d4,
  wood: 0x39262f,
  brass: 0x8a7448,
  dark: 0x0b0f17,
  steel: 0x454b57,
};

const EPS = 0.001;

export class World {
  constructor(engine, state, kind = 'hotel') {
    this.engine = engine;
    this.state = state;
    this.kind = kind;
    this.group = new THREE.Group();
    engine.scene.add(this.group);
    this.colliders = [];
    this.ramps = [];
    this.interactables = [];
    this.doors = [];
    this.lights = [];
    this.lamps = [];
    this.animated = [];
    this.rooms = [];
    this.nodes = {};
    this.markers = {};
    this.time = 0;
    this.game = null;
    this.lightTimer = 0;
    this.mats = new Map();
    this.groups = new Map();
    this.ambient = new THREE.AmbientLight(0x1a2440, 0.35);
    engine.scene.add(this.ambient);
  }

  /* ---------------- materials ---------------- */
  solid(color, opts = {}) {
    const key = `s:${color}:${opts.rough ?? 0.82}:${opts.metal ?? 0}:${opts.emissive ?? 0}:${opts.ei ?? 1}:${opts.opacity ?? 1}`;
    if (this.mats.has(key)) return this.mats.get(key);
    const m = new THREE.MeshStandardMaterial({
      color, roughness: opts.rough ?? 0.82, metalness: opts.metal ?? 0,
      emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.ei ?? 1,
      transparent: (opts.opacity ?? 1) < 1, opacity: opts.opacity ?? 1,
      side: opts.side ?? THREE.FrontSide,
    });
    this.mats.set(key, m);
    return m;
  }

  texMat(name, rx, ry, color = 0xffffff, opts = {}) {
    const rrx = Math.max(0.5, Math.round(rx * 2) / 2);
    const rry = Math.max(0.5, Math.round(ry * 2) / 2);
    const key = `t:${name}:${rrx}:${rry}:${color}:${opts.rough ?? 0.9}:${opts.metal ?? 0}`;
    if (this.mats.has(key)) return this.mats.get(key);
    const m = new THREE.MeshStandardMaterial({
      map: getTexture(name, rrx, rry),
      color, roughness: opts.rough ?? 0.9, metalness: opts.metal ?? 0,
    });
    this.mats.set(key, m);
    return m;
  }

  /* ---------------- collision ---------------- */
  addCollider(minX, maxX, minY, maxY, minZ, maxZ, opts = {}) {
    const c = {
      minX, maxX, minY, maxY, minZ, maxZ,
      enabled: true, tag: opts.tag || '', door: opts.door || null,
    };
    this.colliders.push(c);
    return c;
  }

  addBox(o) {
    const {
      x, z, w, d, y = 0, h = 3, tex, color = 0xffffff, mat,
      collide = true, rotY = 0, name = '', cast = true, receive = true,
      temp = false, parent = null, opacity,
    } = o;
    let material = mat;
    if (!material) {
      material = tex ? this.texMat(tex, Math.max(1, w / 2.6), Math.max(1, h / 2.6), color) : this.solid(color);
      if (tex && (o.texY || o.texX)) {
        material = this.texMat(tex, o.texX ?? w / 2.6, o.texY ?? h / 2.6, color);
      }
    }
    if (opacity !== undefined) material = material.clone(), material.transparent = true, material.opacity = opacity;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y + h / 2, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    mesh.name = name;
    (parent || this.group).add(mesh);
    if (collide) {
      const rad = Math.abs(rotY % (Math.PI / 2));
      let cw = w, cd = d;
      if (rad > 0.01 && Math.abs(rotY % (Math.PI / 2)) < 0.01) { cw = d; cd = w; }
      if (o.rotCollide) { cw = Math.abs(w * Math.cos(rotY)) + Math.abs(d * Math.sin(rotY)); cd = Math.abs(w * Math.sin(rotY)) + Math.abs(d * Math.cos(rotY)); }
      this.addCollider(x - cw / 2, x + cw / 2, y, y + h, z - cd / 2, z + cd / 2, { tag: name });
    }
    return mesh;
  }

  floor(x, z, w, d, y, tex = 'carpet', color = 0xffffff) {
    const m = this.addBox({
      x: x + w / 2, z: z + d / 2, w, d, y: y - 0.24, h: 0.24,
      tex, color, collide: true, receive: true, cast: false, name: 'floor',
      texX: w / 3.4, texY: d / 3.4,
    });
    return m;
  }

  ceiling(x, z, w, d, y, h, mat) {
    return this.addBox({
      x: x + w / 2, z: z + d / 2, w, d, y: y + h, h: 0.22,
      mat: mat || this.solid(0x161a22), collide: true, receive: true, cast: false, name: 'ceiling',
    });
  }

  wallZ(z, x0, x1, o = {}) {
    const { y = 0, h = 3.2, t = 0.24, tex = 'wallpaper', color = 0xffffff, collide = true } = o;
    if (x1 - x0 <= 0.01) return null;
    return this.addBox({
      x: (x0 + x1) / 2, z, w: x1 - x0, d: t, y, h,
      tex, color, collide, name: 'wall', texX: (x1 - x0) / 2.6, texY: h / 2.6,
    });
  }

  wallX(x, z0, z1, o = {}) {
    const { y = 0, h = 3.2, t = 0.24, tex = 'wallpaper', color = 0xffffff, collide = true } = o;
    if (z1 - z0 <= 0.01) return null;
    return this.addBox({
      x, z: (z0 + z1) / 2, w: t, d: z1 - z0, y, h,
      tex, color, collide, name: 'wall', texX: (z1 - z0) / 2.6, texY: h / 2.6,
    });
  }

  wallZGaps(z, x0, x1, gaps = [], o = {}) {
    const { y = 0, h = 3.2, t = 0.24, tex = 'wallpaper', color = 0xffffff } = o;
    const list = gaps.map(g => ({ at: g.at, width: g.width ?? 1.9, header: g.header ?? 2.28 }))
      .filter(g => g.at > x0 - 0.1 && g.at < x1 + 0.1)
      .sort((a, b) => a.at - b.at);
    let cursor = x0;
    for (const g of list) {
      const a = g.at - g.width / 2, b = g.at + g.width / 2;
      if (a > cursor + 0.02) this.wallZ(z, cursor, a, { y, h, t, tex, color });
      if (g.header < h) this.addBox({ x: g.at, z, w: g.width, d: t, y: y + g.header, h: h - g.header, tex, color, name: 'wall', texX: g.width / 2.6, texY: (h - g.header) / 2.6 });
      cursor = Math.max(cursor, b);
    }
    if (cursor < x1 - 0.02) this.wallZ(z, cursor, x1, { y, h, t, tex, color });
  }

  wallXGaps(x, z0, z1, gaps = [], o = {}) {
    const { y = 0, h = 3.2, t = 0.24, tex = 'wallpaper', color = 0xffffff } = o;
    const list = gaps.map(g => ({ at: g.at, width: g.width ?? 1.9, header: g.header ?? 2.28 }))
      .filter(g => g.at > z0 - 0.1 && g.at < z1 + 0.1)
      .sort((a, b) => a.at - b.at);
    let cursor = z0;
    for (const g of list) {
      const a = g.at - g.width / 2, b = g.at + g.width / 2;
      if (a > cursor + 0.02) this.wallX(x, cursor, a, { y, h, t, tex, color });
      if (g.header < h) this.addBox({ x, z: g.at, w: t, d: g.width, y: y + g.header, h: h - g.header, tex, color, name: 'wall', texX: g.width / 2.6, texY: (h - g.header) / 2.6 });
      cursor = Math.max(cursor, b);
    }
    if (cursor < z1 - 0.02) this.wallX(x, cursor, z1, { y, h, t, tex, color });
  }

  /* ---------------- rooms ---------------- */
  room(def) {
    const {
      x, z, w, d, y = 0, h = 3.2, tex = 'wallpaper', floorTex = 'carpet',
      ceilingTex, ceil = true, floor: makeFloor = true, sides = ['n', 's', 'e', 'w'],
      doors = [], name = '', id, floorColor, wallColor = 0xffffff, silence = false,
    } = def;
    const x0 = x, x1 = x + w, z0 = z, z1 = z + d;
    if (makeFloor) this.floor(x0, z0, w, d, y, floorTex, floorColor ?? 0xffffff);
    if (ceil) this.ceiling(x0, z0, w, d, y, h, ceilingTex ? this.texMat(ceilingTex, w / 2.5, d / 2.5) : null);
    const sideDoors = (s) => doors.filter(dd => dd.side === s);
    if (sides.includes('n')) this.wallZGaps(z0, x0, x1, sideDoors('n'), { y, h, tex, color: wallColor });
    if (sides.includes('s')) this.wallZGaps(z1, x0, x1, sideDoors('s'), { y, h, tex, color: wallColor });
    if (sides.includes('w')) this.wallXGaps(x0, z0, z1, sideDoors('w'), { y, h, tex, color: wallColor });
    if (sides.includes('e')) this.wallXGaps(x1, z0, z1, sideDoors('e'), { y, h, tex, color: wallColor });
    for (const dd of doors) {
      const axis = (dd.side === 'n' || dd.side === 's') ? 'x' : 'z';
      const pos = dd.side === 'n' ? [dd.at, z0] : dd.side === 's' ? [dd.at, z1] : dd.side === 'w' ? [x0, dd.at] : [x1, dd.at];
      this.addDoor({
        x: pos[0], z: pos[1], y, axis, width: dd.width ?? 1.9, height: dd.height ?? 2.24,
        id: dd.id, label: dd.label, locked: dd.locked, code: dd.code, key: dd.key,
        double: dd.double, opening: dd.opening, swing: dd.swing ?? 1, doorTex: dd.tex,
        hidden: dd.hidden, tag: dd.tag,
      });
    }
    if (!silence) this.rooms.push({ id, name, x: x0, z: z0, w, d, y, h });
    return { x0, x1, z0, z1 };
  }

  /* ---------------- doors ---------------- */
  addDoor(o) {
    const {
      x, z, y = 0, axis = 'x', width = 1.9, height = 2.24,
      id = 'door_' + this.doors.length, label = 'Door', locked = false, code = null, key = null,
      double = false, opening = false, swing = 1, hidden = false, tag = '',
    } = o;
    if (opening) return null;
    const t = 0.26;
    const leafMat = this.solid(hidden ? 0x2b2a30 : (this.kind === 'mall' ? 0x3b3f4a : 0x3a2b30), { rough: 0.7, metal: 0.08 });
    const panelMat = this.solid(hidden ? 0x24232a : 0x4a3a40, { rough: 0.6 });
    const door = {
      id, label, locked, code, key, axis, x, z, y, width, height,
      open: false, target: 0, leaves: [], colliders: [], kind: 'door', hidden, tag,
    };
    const mkLeaf = (hx, hz, baseRot, leafW) => {
      const g = new THREE.Group();
      g.position.set(hx, y, hz);
      g.rotation.y = baseRot;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, height, 0.075), leafMat);
      leaf.position.set(leafW / 2, height / 2, 0);
      leaf.castShadow = true; leaf.receiveShadow = true;
      g.add(leaf);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(leafW * 0.72, height * 0.55, 0.015), panelMat);
      panel.position.set(leafW / 2, height * 0.53, 0.05);
      g.add(panel);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), this.solid(C.brass, { metal: 0.7, rough: 0.35 }));
      knob.position.set(leafW * 0.88, height * 0.46, 0.09);
      g.add(knob);
      this.group.add(g);
      return { group: g, baseRot, target: 0, current: 0, swing, leafW };
    };

    if (double) {
      const half = width / 2;
      if (axis === 'x') {
        door.leaves.push(mkLeaf(x - half, z, 0, half));
        door.leaves.push(mkLeaf(x + half, z, Math.PI, half));
      } else {
        door.leaves.push(mkLeaf(x, z + half, Math.PI / 2, half));
        door.leaves.push(mkLeaf(x, z - half, -Math.PI / 2, half));
      }
    } else {
      if (axis === 'x') {
        door.leaves.push(mkLeaf(x - width / 2, z, 0, width));
      } else {
        door.leaves.push(mkLeaf(x, z + width / 2, Math.PI / 2, width));
      }
    }
    for (const leaf of door.leaves) leaf.swing = swing;

    let c;
    if (axis === 'x') c = this.addCollider(x - width / 2, x + width / 2, y, y + height, z - t / 2, z + t / 2, { tag: 'door', door });
    else c = this.addCollider(x - t / 2, x + t / 2, y, y + height, z - width / 2, z + width / 2, { tag: 'door', door });
    door.colliders.push(c);
    this.doors.push(door);

    const pos = axis === 'x' ? [x, y + 1.1, z] : [x, y + 1.1, z];
    this.addInteract({
      id: 'door:' + id, kind: 'door', label, pos,
      radius: 2.9, data: { doorId: id }, enabled: !hidden,
      hiddenDoor: hidden,
    });
    return door;
  }

  getDoor(id) { return this.doors.find(d => d.id === id); }

  setDoorOpen(id, open, silent = false) {
    const door = this.getDoor(id);
    if (!door) return;
    door.open = open;
    door.target = open ? 1 : 0;
    for (const c of door.colliders) c.enabled = !open;
    if (!silent && this.game?.audio) this.game.audio.door();
  }

  toggleDoor(id) {
    const d = this.getDoor(id);
    if (d) this.setDoorOpen(id, !d.open);
  }

  /* ---------------- ramps & stairs ---------------- */
  addRamp(x, z, w, d, y0, y1, axis = 'z') {
    this.ramps.push({ minX: x, maxX: x + w, minZ: z, maxZ: z + d, y0, y1, axis });
  }

  stairs(o) {
    const { x, z, w, d, y0, y1, axis = 'z', steps = 12, tex = 'concrete', color = 0xffffff } = o;
    const count = Math.max(4, steps);
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const sy = y0 + (y1 - y0) * t;
      if (axis === 'z') {
        const sd = d / count;
        this.addBox({ x: x + w / 2, z: z + sd * i + sd / 2, w, d: sd + 0.01, y: Math.min(sy, y1) - 0.16, h: 0.17, tex, color, collide: false, name: 'step', texX: w / 2, texY: 0.6 });
      } else {
        const sw = w / count;
        this.addBox({ x: x + sw * i + sw / 2, z: z + d / 2, w: sw + 0.01, d, y: Math.min(sy, y1) - 0.16, h: 0.17, tex, color, collide: false, name: 'step', texX: d / 2, texY: 0.6 });
      }
    }
    this.addRamp(x, z, w, d, y0, y1, axis);
    // side rails
    const railMat = this.solid(0x2b3038, { metal: 0.6, rough: 0.4 });
    if (axis === 'z') {
      this.addBox({ x: x + 0.08, z: z + d / 2, w: 0.08, d, y: y1 - 0.2, h: 1.0, mat: railMat, collide: false });
      this.addBox({ x: x + w - 0.08, z: z + d / 2, w: 0.08, d, y: y1 - 0.2, h: 1.0, mat: railMat, collide: false });
    } else {
      this.addBox({ x: x + w / 2, z: z + 0.08, w, d: 0.08, y: y1 - 0.2, h: 1.0, mat: railMat, collide: false });
      this.addBox({ x: x + w / 2, z: z + d - 0.08, w, d: 0.08, y: y1 - 0.2, h: 1.0, mat: railMat, collide: false });
    }
  }

  groundY(x, z, feetY) {
    let best = -50;
    const stepUp = 0.62;
    for (const c of this.colliders) {
      if (!c.enabled || c.tag === 'door') continue;
      if (x < c.minX - 0.02 || x > c.maxX + 0.02 || z < c.minZ - 0.02 || z > c.maxZ + 0.02) continue;
      if (c.maxY <= feetY + stepUp && c.maxY > best && c.maxY > feetY - 2.0) best = c.maxY;
    }
    for (const r of this.ramps) {
      if (x < r.minX || x > r.maxX || z < r.minZ || z > r.maxZ) continue;
      const t = r.axis === 'x'
        ? clamp((x - r.minX) / (r.maxX - r.minX), 0, 1)
        : clamp((z - r.minZ) / (r.maxZ - r.minZ), 0, 1);
      const y = r.y0 + (r.y1 - r.y0) * t;
      if (y <= feetY + stepUp && y > best) best = y;
    }
    return best === -50 ? null : best;
  }

  collideCircle(x, z, radius, feetY, bodyHeight = 1.7) {
    let px = x, pz = z;
    for (let pass = 0; pass < 2; pass++) {
      for (const c of this.colliders) {
        if (!c.enabled) continue;
        if (c.maxY <= feetY + 0.45) continue;
        if (c.minY >= feetY + bodyHeight - 0.08) continue;
        const cx = clamp(px, c.minX, c.maxX);
        const cz = clamp(pz, c.minZ, c.maxZ);
        let dx = px - cx, dz = pz - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= radius * radius) continue;
        if (d2 < 0.000001) {
          const left = px - c.minX, right = c.maxX - px, back = pz - c.minZ, front = c.maxZ - pz;
          const m = Math.min(left, right, back, front);
          if (m === left) px = c.minX - radius;
          else if (m === right) px = c.maxX + radius;
          else if (m === back) pz = c.minZ - radius;
          else pz = c.maxZ + radius;
        } else {
          const dist = Math.sqrt(d2);
          const push = radius - dist;
          px += (dx / dist) * push;
          pz += (dz / dist) * push;
        }
      }
    }
    return { x: px, z: pz };
  }

  segmentBlocked(a, b, ignoreDoors = false) {
    const ax = a.x, ay = a.y, az = a.z;
    const bx = b.x, by = b.y, bz = b.z;
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    for (const c of this.colliders) {
      if (!c.enabled) continue;
      if (ignoreDoors && c.tag === 'door') continue;
      let tmin = 0, tmax = 1;
      let ok = true;
      for (const [o, d, min, max] of [[ax, dx, c.minX, c.maxX], [ay, dy, c.minY, c.maxY], [az, dz, c.minZ, c.maxZ]]) {
        if (Math.abs(d) < 1e-8) {
          if (o < min || o > max) { ok = false; break; }
        } else {
          let t1 = (min - o) / d, t2 = (max - o) / d;
          if (t1 > t2) [t1, t2] = [t2, t1];
          tmin = Math.max(tmin, t1);
          tmax = Math.min(tmax, t2);
          if (tmin > tmax) { ok = false; break; }
        }
      }
      if (ok && tmax >= 0 && tmin <= 1 && tmax > 0.02) return true;
    }
    return false;
  }

  lineOfSight(a, b) {
    const a2 = a.clone ? a.clone() : new THREE.Vector3(a.x, a.y, a.z);
    const b2 = b.clone ? b.clone() : new THREE.Vector3(b.x, b.y, b.z);
    a2.y += 0.1; b2.y += 0.1;
    return !this.segmentBlocked(a2, b2);
  }

  /* ---------------- interaction ---------------- */
  addInteract(o) {
    const pos = o.pos instanceof THREE.Vector3 ? o.pos.clone() : new THREE.Vector3(o.pos[0], o.pos[1], o.pos[2]);
    const e = {
      id: o.id, kind: o.kind || 'inspect', label: o.label || 'Inspect', hint: o.hint || '',
      pos, radius: o.radius ?? 2.9, data: o.data || {}, enabled: o.enabled !== false,
      mesh: o.mesh || null, hiddenDoor: !!o.hiddenDoor, once: !!o.once,
    };
    this.interactables.push(e);
    return e;
  }

  removeInteract(id) {
    const i = this.interactables.findIndex(e => e.id === id);
    if (i >= 0) this.interactables.splice(i, 1);
    if (this.game) this.game.refreshFocus?.();
  }

  setInteractEnabled(id, on) {
    const e = this.interactables.find(x => x.id === id);
    if (e) e.enabled = on;
  }

  findFocus(camPos, camDir) {
    let best = null, bestScore = -1;
    const v = new THREE.Vector3();
    for (const e of this.interactables) {
      if (!e.enabled) continue;
      const dc = Math.hypot(e.pos.x - camPos.x, e.pos.z - camPos.z);
      if (dc > e.radius) continue;
      v.copy(e.pos).sub(camPos);
      const len = v.length();
      if (len < 0.001) continue;
      v.divideScalar(len);
      const dot = v.dot(camDir);
      const threshold = Math.abs(e.pos.y - camPos.y) > 1.6 ? 0.8 : 0.55;
      if (dot < threshold) continue;
      const score = dot * 2 - dc * 0.05;
      if (score <= bestScore) continue;
      if (len > 1.6) {
        const probe = e.pos.clone().addScaledVector(v, -0.4);
        if (this.segmentBlocked(camPos, probe)) continue;
      }
      best = e; bestScore = score;
    }
    return best;
  }

  /* ---------------- light ---------------- */
  addLight(x, y, z, color = 0xbfb0e0, intensity = 8, distance = 12, opts = {}) {
    const l = new THREE.PointLight(color, intensity, distance, opts.decay ?? 1.7);
    l.position.set(x, y, z);
    l.castShadow = false;
    (opts.parent || this.group).add(l);
    const rec = { light: l, base: intensity, enabled: true, flicker: opts.flicker || 0, phase: Math.random() * 10, distance };
    this.lights.push(rec);
    if (this.game?.quality === 'high') l.castShadow = false;
    return rec;
  }

  lamp(o) {
    const {
      x, y, z, w = 2.2, d = 0.5, color = 0xd8d2f0, intensity = 12, distance = 13,
      tex = null, flicker = 0, ceiling = true, orient = 'x', shape = 'rect',
    } = o;
    const mat = new THREE.MeshStandardMaterial({
      color: 0x161a24, emissive: color, emissiveIntensity: 1.6,
      roughness: 0.6, metalness: 0.1,
    });
    let mesh;
    if (shape === 'rect') {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(orient === 'x' ? w : 0.34, 0.1, orient === 'x' ? 0.34 : d), mat);
    } else {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.34, 10), mat);
    }
    mesh.position.set(x, y, z);
    this.group.add(mesh);
    if (ceiling) this.addBox({ x, z, w: shape === 'rect' ? (orient === 'x' ? w : 0.36) : 0.36, d: shape === 'rect' ? (orient === 'x' ? 0.36 : d) : 0.36, y: y + 0.05, h: 0.16, mat: this.solid(0x11141b), collide: false });
    const light = this.addLight(x, y - 0.3, z, color, intensity, distance, { flicker });
    const rec = { mesh, mat, light, base: intensity, flicker, phase: Math.random() * 10, on: true, x, y, z, color };
    this.lamps.push(rec);
    return rec;
  }

  setLampOn(i, on) {
    const l = this.lamps[i];
    if (!l) return;
    l.on = on;
    l.mat.emissiveIntensity = on ? 1.6 : 0.04;
    l.light.light.intensity = on ? l.base : 0;
    l.mesh.visible = true;
  }

  setAllLamps(on) { this.lamps.forEach((l, i) => this.setLampOn(i, on)); }

  addSun(x, y, z, color = 0x8fa4d8, intensity = 0.55, target = null) {
    const d = new THREE.DirectionalLight(color, intensity);
    d.position.set(x, y, z);
    if (target) d.target.position.copy(target);
    this.group.add(d);
    this.group.add(d.target);
    return d;
  }

  /* ---------------- navigation metadata ---------------- */
  addNode(key, x, z, y = 0, tag = '') { this.nodes[key] = { x, z, y, tag }; }
  marker(key, x, y, z) { this.markers[key] = new THREE.Vector3(x, y, z); }

  /* ---------------- update ---------------- */
  update(dt, playerPos) {
    this.time += dt;
    for (const d of this.doors) {
      for (const leaf of d.leaves) {
        const targetRot = leaf.baseRot + (d.target * 1.92 * leaf.swing);
        leaf.group.rotation.y += (targetRot - leaf.group.rotation.y) * Math.min(1, dt * 7);
      }
    }
    for (const a of this.animated) a(dt, this.time);
    for (let i = 0; i < this.lamps.length; i++) {
      const l = this.lamps[i];
      if (!l.flicker || !l.on) continue;
      const t = this.time * 11 + l.phase;
      const n = Math.sin(t) * Math.sin(t * 2.7) * Math.sin(t * 0.43);
      const off = n > 0.82;
      l.light.light.intensity = off ? l.base * 0.06 : l.base * (0.85 + n * 0.12);
      l.mat.emissiveIntensity = off ? 0.06 : 1.4 + n * 0.25;
    }
    this.lightTimer -= dt;
    if (this.lightTimer <= 0 && playerPos) {
      this.lightTimer = 0.25;
      for (const r of this.lights) {
        const dx = r.light.position.x - playerPos.x;
        const dz = r.light.position.z - playerPos.z;
        r.light.visible = dx * dx + dz * dz < 42 * 42;
      }
    }
  }

  setFog(color, density) {
    this.engine.scene.fog = new THREE.FogExp2(color, density);
    this.engine.scene.background = new THREE.Color(color);
  }

  dispose() {
    this.engine.scene.remove(this.group);
    this.engine.scene.remove(this.ambient);
    this.group.traverse(o => {
      if (o.geometry) o.geometry.dispose();
    });
    for (const m of this.mats.values()) m.dispose?.();
    this.mats.clear();
    this.colliders.length = 0;
    this.interactables.length = 0;
    this.doors.length = 0;
    this.lights.length = 0;
    this.lamps.length = 0;
    this.animated.length = 0;
  }
}
