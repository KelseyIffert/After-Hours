import * as THREE from 'three';
import { C } from './builder.js';

const signCache = new Map();

export function signTexture(text, opts = {}) {
  const { color = '#d4d6e7', bg = 'rgba(0,0,0,0)', font = 'Bahnschrift, sans-serif', size = 64, sub = '', align = 'center', tracking = 4 } = opts;
  const key = `${text}|${color}|${bg}|${font}|${size}|${sub}|${align}|${tracking}`;
  if (signCache.has(key)) return signCache.get(key);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = color;
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  const x = align === 'center' ? 256 : align === 'right' ? 500 : 12;
  const spaced = tracking ? text.split('').join('\u200a'.repeat(tracking > 2 ? 2 : 1)) : text;
  ctx.fillText(spaced, x, sub ? 50 : 64);
  if (sub) {
    ctx.font = `${Math.round(size * 0.42)}px ${font}`;
    ctx.fillStyle = 'rgba(212,214,231,.55)';
    ctx.fillText(sub, x, 92);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  signCache.set(key, tex);
  return tex;
}

export function sign(world, x, y, z, text, opts = {}) {
  const {
    w = 2.4, h = 0.6, rotY = 0, color = '#d4d6e7', bg = 'rgba(0,0,0,0)',
    size = 62, emissive = false, sub = '', align = 'center', font,
  } = opts;
  const tex = signTexture(text, { color, bg, size, sub, align, font, tracking: opts.tracking ?? 3 });
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: !emissive, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  mesh.renderOrder = 2;
  world.group.add(mesh);
  return mesh;
}

export function bed(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.34, 1.5), world.solid(0x2b2029, { rough: 0.6 }));
  frame.position.y = 0.22; g.add(frame);
  const mat = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.28, 1.4), world.solid(0xcfcada, { roughness: 0.92 }));
  mat.position.y = 0.51; g.add(mat);
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.1, 1.0), world.solid(0x8e88a6, { roughness: 0.95 }));
  sheet.position.set(0, 0.67, 0.2); g.add(sheet);
  const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.4), world.solid(0xd8d4e4, { roughness: 0.95 }));
  pillow.position.set(-0.55, 0.7, -0.38); g.add(pillow);
  const head = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.9, 0.1), world.solid(0x3a2a32, { rough: 0.7 }));
  head.position.set(0, 0.5, -0.76); g.add(head);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function nightstand(world, x, y, z) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.58, 0.46), world.solid(0x30232b, { rough: 0.65 }));
  body.position.y = 0.29; g.add(body);
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.02), world.solid(0x44313a));
  drawer.position.set(0, 0.4, 0.24); g.add(drawer);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.3, 8), world.solid(0x8a7a5a, { emissive: 0x5a4a2a, ei: 0.5 }));
  lamp.position.y = 0.74; g.add(lamp);
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function dresser(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 0.55), world.solid(0x33252d, { rough: 0.62 }));
  body.position.y = 0.45; g.add(body);
  for (let i = 0; i < 3; i++) {
    const dr = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.22, 0.03), world.solid(0x46323c));
    dr.position.set(0, 0.2 + i * 0.27, 0.29); g.add(dr);
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), world.solid(C.brass, { metal: 0.6, rough: 0.3 }));
    kn.position.set(0, 0.2 + i * 0.27, 0.32); g.add(kn);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function wardrobe(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.05, 0.6), world.solid(0x2c2129, { rough: 0.7 }));
  body.position.y = 1.02; g.add(body);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.86, 0.04), world.solid(0x3d2b34));
  door.position.set(-0.31, 1.04, 0.31); g.add(door);
  const door2 = door.clone(); door2.position.x = 0.31; g.add(door2);
  const gap = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.86, 0.02), world.solid(0x05070c));
  gap.position.set(0, 1.04, 0.325); g.add(gap);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  if (opts.collide !== false) {
    const cw = 1.3, cd = 0.7;
    world.addCollider(x - cw / 2, x + cw / 2, y, y + 2.1, z - cd / 2, z + cd / 2, { tag: 'wardrobe' });
  }
  return g;
}

export function desk(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.8), world.solid(0x3b2b33, { rough: 0.55 }));
  top.position.y = 0.75; g.add(top);
  const legMat = world.solid(0x262028);
  for (const [lx, lz] of [[-0.8, -0.33], [0.8, -0.33], [-0.8, 0.33], [0.8, 0.33]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.08), legMat);
    leg.position.set(lx, 0.37, lz); g.add(leg);
  }
  if (opts.drawers !== false) {
    const dr = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.7), world.solid(0x30252d));
    dr.position.set(0.58, 0.4, 0); g.add(dr);
  }
  if (opts.papers) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.01, 0.42), world.solid(0xc9c6d8, { rough: 0.9 }));
    p.position.set(-0.2, 0.8, 0.05); p.rotation.y = 0.3; g.add(p);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  if (opts.collide !== false) {
    const horizontal = Math.abs(Math.sin(rotY)) < 0.5;
    const cw = horizontal ? 1.8 : 0.85, cd = horizontal ? 0.85 : 1.8;
    world.addCollider(x - cw / 2, x + cw / 2, y, y + 0.8, z - cd / 2, z + cd / 2, { tag: 'desk' });
  }
  return g;
}

export function chair(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.46), world.solid(0x3a2e3a));
  seat.position.y = 0.45; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.5, 0.06), world.solid(0x332833));
  back.position.set(0, 0.72, -0.2); g.add(back);
  const legMat = world.solid(0x1a171d);
  for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), legMat);
    leg.position.set(lx, 0.22, lz); g.add(leg);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function table(world, x, y, z, w = 1.4, d = 1.4, rotY = 0) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), world.solid(0x3b2c34, { rough: 0.5 }));
  top.position.y = 0.74; g.add(top);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.72, 8), world.solid(0x231e26));
  col.position.y = 0.37; g.add(col);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.05, 12), world.solid(0x231e26));
  base.position.y = 0.03; g.add(base);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function couch(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const w = opts.w ?? 2.2;
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, 0.95), world.solid(0x2e3a3a, { rough: 0.95 }));
  base.position.y = 0.28; g.add(base);
  const back = new THREE.Mesh(new THREE.BoxGeometry(w, 0.55, 0.2), world.solid(0x273132));
  back.position.set(0, 0.72, -0.36); g.add(back);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.4, 0.92), world.solid(0x273132));
    arm.position.set(s * (w / 2 - 0.09), 0.56, 0); g.add(arm);
  }
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(w - 0.4, 0.12, 0.7), world.solid(0x39494a));
  cushion.position.set(0, 0.51, 0.03); g.add(cushion);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - (Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * 1) / 2, x + (Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * 1) / 2, y, y + 0.8, z - (Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * 1) / 2, z + (Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * 1) / 2, { tag: 'couch' });
  return g;
}

export function plant(world, x, y, z, scale = 1) {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.42, 8), world.solid(0x2a2a2a, { rough: 0.85 }));
  pot.position.y = 0.21; g.add(pot);
  const leafMat = world.solid(0x2f4a3c, { rough: 0.9 });
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.9 + Math.random() * 0.5, 4), leafMat);
    const a = (i / 7) * Math.PI * 2;
    leaf.position.set(Math.cos(a) * 0.13, 0.85, Math.sin(a) * 0.13);
    leaf.rotation.z = Math.cos(a) * 0.45; leaf.rotation.x = Math.sin(a) * 0.45;
    g.add(leaf);
  }
  g.position.set(x, y, z); g.scale.setScalar(scale);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function floorLamp(world, x, y, z) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.5, 6), world.solid(0x4a4650, { metal: 0.6, rough: 0.4 }));
  pole.position.y = 0.75; g.add(pole);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.34, 12, 1, true), world.solid(0x5a4a6a, { emissive: 0x6a4f9c, ei: 0.6, side: THREE.DoubleSide }));
  shade.position.y = 1.55; g.add(shade);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.04, 12), world.solid(0x2a2730));
  base.position.y = 0.02; g.add(base);
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addLight(x, y + 1.5, z, 0xb9a8e0, 4, 7, { flicker: 0.25 });
  return g;
}

export function chandelier(world, x, y, z) {
  const g = new THREE.Group();
  const ringMat = world.solid(0x4b3a2a, { metal: 0.7, rough: 0.35 });
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1 - i * 0.28, 0.025, 6, 26), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -i * 0.22;
    g.add(ring);
  }
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0x333044, emissive: 0xcfc4ff, emissiveIntensity: 2.4 });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), bulbMat);
    b.position.set(Math.cos(a) * (1.1 - (i % 3) * 0.28), -(i % 3) * 0.22, Math.sin(a) * (1.1 - (i % 3) * 0.28));
    g.add(b);
  }
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.4, 4), ringMat);
  chain.position.y = 0.7; g.add(chain);
  g.position.set(x, y, z);
  world.group.add(g);
  world.addLight(x, y - 0.2, z, 0xc8bce8, 16, 18);
  return g;
}

export function painting(world, x, y, z, rotY = 0, w = 1.2, h = 0.9, seed = 0) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.05), world.solid(0x4a3a2c, { metal: 0.4, rough: 0.5 }));
  g.add(frame);
  const tex = paintingTexture(seed);
  const canvas = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }));
  canvas.position.z = 0.032; g.add(canvas);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

const paintCache = new Map();
function paintingTexture(seed) {
  const key = 'p' + seed;
  if (paintCache.has(key)) return paintCache.get(key);
  const c = document.createElement('canvas'); c.width = 256; c.height = 192;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0, seed % 2 ? '#1d2a38' : '#2a2033');
  g.addColorStop(1, seed % 2 ? '#0e151d' : '#141020');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 192);
  ctx.fillStyle = 'rgba(160,150,180,.25)';
  ctx.beginPath(); ctx.ellipse(128, 150, 70, 40, 0, 0, 6.3); ctx.fill();
  ctx.fillStyle = 'rgba(20,18,26,.85)';
  ctx.beginPath(); ctx.ellipse(128, 96, 26, 42, 0, 0, 6.3); ctx.fill();
  ctx.fillRect(100, 130, 56, 62);
  ctx.fillStyle = 'rgba(214,212,232,.5)';
  ctx.beginPath(); ctx.arc(128, 76, 17, 0, 6.3); ctx.fill();
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 192, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  paintCache.set(key, tex);
  return tex;
}

export function mirror(world, x, y, z, rotY = 0, w = 1.1, h = 1.8, id = 'mirror') {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.08), world.solid(0x3b2b34, { rough: 0.5, metal: 0.2 }));
  g.add(frame);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ color: 0x8e93b5, metalness: 0.95, roughness: 0.12, emissive: 0x10131f, emissiveIntensity: 0.5 })
  );
  glass.position.z = 0.05; g.add(glass);
  // figure that the Tenant can occupy
  const fig = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.55, h * 0.62),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, color: 0x08090d, depthWrite: false })
  );
  fig.position.set(0, -0.02, 0.06); g.add(fig);
  const figFace = new THREE.Mesh(
    new THREE.CircleGeometry(w * 0.11, 16),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, color: 0xbfc2d4, depthWrite: false })
  );
  figFace.position.set(0, h * 0.28, 0.062); g.add(figFace);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return { group: g, glass, fig, figFace, id };
}

export function shelf(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const w = opts.w ?? 1.8, h = opts.h ?? 2.0, d = opts.d ?? 0.45;
  const mat = world.solid(0x333039, { metal: 0.4, rough: 0.6 });
  for (const sx of [-w / 2 + 0.04, w / 2 - 0.04]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, d), mat);
    side.position.set(sx, h / 2, 0); g.add(side);
  }
  for (let i = 0; i < 4; i++) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), mat);
    board.position.set(0, 0.2 + i * (h - 0.3) / 3, 0); g.add(board);
    if (opts.boxes) {
      for (let j = 0; j < 3; j++) {
        if (Math.random() < 0.35) continue;
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.28, 0.3), world.solid(0x4b3d3a - (j * 0x050403), { rough: 0.9 }));
        b.position.set(-w / 2 + 0.3 + j * 0.55, 0.37 + i * (h - 0.3) / 3, 0); g.add(b);
      }
    }
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  const cw = Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * d;
  const cd = Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * d;
  world.addCollider(x - cw / 2, x + cw / 2, y, y + h, z - cd / 2, z + cd / 2, { tag: 'shelf' });
  return g;
}

export function locker(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const h = opts.h ?? 2.0, w = opts.w ?? 0.9;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.5), world.solid(0x394c4a, { metal: 0.35, rough: 0.5 }));
  body.position.y = h / 2; g.add(body);
  const door = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, h - 0.1, 0.03), world.solid(0x2f4140, { metal: 0.4 }));
  door.position.set(0, h / 2, 0.26); g.add(door);
  for (let i = 0; i < 6; i++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.015, 0.02), world.solid(0x101816));
    vent.position.set(0, h * 0.72 + i * 0.035, 0.28); g.add(vent);
  }
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.04), world.solid(C.brass, { metal: 0.7, rough: 0.3 }));
  handle.position.set(w * 0.32, h * 0.5, 0.3); g.add(handle);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - (Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * 0.55) / 2, x + (Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * 0.55) / 2, y, y + h, z - (Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * 0.55) / 2, z + (Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * 0.55) / 2, { tag: 'locker' });
  return g;
}

export function washer(world, x, y, z, rotY = 0, dryer = false) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 0.85), world.solid(dryer ? 0x39414c : 0x3c4750, { metal: 0.4, rough: 0.45 }));
  body.position.y = 0.48; g.add(body);
  const door = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 18), world.solid(0x1a2028, { metal: 0.7, rough: 0.2 }));
  door.rotation.x = Math.PI / 2; door.position.set(0, 0.52, 0.44); g.add(door);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.025, 6, 20), world.solid(0x6a7380, { metal: 0.8, rough: 0.2 }));
  ring.position.set(0, 0.52, 0.45); g.add(ring);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.02), world.solid(0x11171e));
  panel.position.set(0, 0.86, 0.44); g.add(panel);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function boiler(world, x, y, z) {
  const g = new THREE.Group();
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.4, 18), world.solid(0x3a4048, { metal: 0.4, rough: 0.5 }));
  tank.position.y = 1.25; g.add(tank);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1.0, 18, 8, 0, 6.3, 0, 1.0), world.solid(0x454c55, { metal: 0.4 }));
  cap.position.y = 2.45; g.add(cap);
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.05, 6, 24), world.solid(0x6b5132, { metal: 0.6 }));
  band.rotation.x = Math.PI / 2; band.position.y = 2.1; g.add(band);
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 14), world.solid(0xd0c8b0, { emissive: 0x5a5340, ei: 0.2 }));
  gauge.rotation.x = Math.PI / 2; gauge.position.set(0, 1.8, 1.02); g.add(gauge);
  for (let i = 0; i < 3; i++) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 8), world.solid(0x4a515a, { metal: 0.5, rough: 0.4 }));
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, 2.3 - i * 0.4, -0.5 - i * 0.25); g.add(pipe);
  }
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 1.05, x + 1.05, y, y + 2.6, z - 1.05, z + 1.05, { tag: 'boiler' });
  return g;
}

export function pipes(world, x, y, z, len = 6, axis = 'x', opts = {}) {
  const g = new THREE.Group();
  const mat = world.solid(opts.color ?? 0x444b55, { metal: 0.5, rough: 0.45 });
  const count = opts.count ?? 2;
  for (let i = 0; i < count; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 8), mat);
    p.rotation.z = axis === 'x' ? Math.PI / 2 : 0;
    p.position.set(0, -i * 0.22, 0);
    if (axis === 'z') p.rotation.x = Math.PI / 2;
    g.add(p);
  }
  g.position.set(x, y, z);
  world.group.add(g);
  return g;
}

export function keypad(world, x, y, z, rotY = 0, color = 0x63bdb0) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.07), world.solid(0x1b2029, { metal: 0.5, rough: 0.4 }));
  g.add(box);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.1), new THREE.MeshStandardMaterial({ color: 0x050807, emissive: color, emissiveIntensity: 1.2 }));
  screen.position.set(0, 0.1, 0.04); g.add(screen);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 0.015), world.solid(0x445062));
    b.position.set(-0.06 + c * 0.06, -0.04 - r * 0.055, 0.04); g.add(b);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function elevatorDoors(world, x, y, z, rotY = 0, label = 'LIFT') {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.4, 0.12), world.solid(0x2b3038, { metal: 0.6, rough: 0.35 }));
  frame.position.y = 1.2; g.add(frame);
  const doorMat = world.solid(0x545b66, { metal: 0.75, rough: 0.22 });
  for (const s of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.94, 2.2, 0.06), doorMat);
    d.position.set(s * 0.49, 1.1, 0.08); g.add(d);
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, 2.2, 0.005), world.solid(0x0a0d12));
    seam.position.set(s * 0.49 + s * 0.475, 1.1, 0.115); g.add(seam);
  }
  const indicator = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.14), new THREE.MeshBasicMaterial({ color: 0x63bdb0 }));
  indicator.position.set(0, 2.42, 0.04); g.add(indicator);
  const num = sign(world, 0, 0, 0, label, { w: 0.66, h: 0.13, color: '#d4d6e7', bg: 'rgba(6,10,16,1)', size: 60 });
  num.position.set(0, 2.42, 0.055); g.add(num);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function breakerPanel(world, x, y, z, rotY = 0, rows = 3) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.14), world.solid(0x323840, { metal: 0.5, rough: 0.4 }));
  box.position.y = 0.6; g.add(box);
  for (let r = 0; r < rows; r++) for (let c = 0; c < 4; c++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.04), world.solid(0x5a6270, { metal: 0.4 }));
    s.position.set(-0.3 + c * 0.2, 0.32 + r * 0.3, 0.09);
    s.userData.switch = true;
    g.add(s);
  }
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), new THREE.MeshBasicMaterial({ color: 0xbf5563 }));
  led.position.set(0.35, 1.1, 0.1); g.add(led);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function crate(world, x, y, z, s = 0.9, rotY = 0, collide = true) {
  const m = world.addBox({
    x, z, w: s, d: s, y, h: s, tex: 'wood', color: 0x9b8a92,
    rotY, texX: 1, texY: 1, collide,
  });
  const band = world.addBox({ x, z, w: s * 1.02, d: s * 1.02, y: y + s * 0.45, h: 0.05, mat: world.solid(0x3a3038), collide: false, rotY });
  return m;
}

export function barrel(world, x, y, z, color = 0x3f4a4e) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.9, 14), world.solid(color, { metal: 0.35, rough: 0.55 }));
  b.position.y = 0.45; g.add(b);
  for (const yy of [0.16, 0.74]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.02, 5, 16), world.solid(0x2a3034, { metal: 0.6 }));
    band.rotation.x = Math.PI / 2; band.position.y = yy; g.add(band);
  }
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 0.32, x + 0.32, y, y + 0.9, z - 0.32, z + 0.32, { tag: 'barrel' });
  return g;
}

export function wetFloorSign(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const a = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.7, 0.03), world.solid(0x8a7448, { rough: 0.8 }));
  a.position.y = 0.35; a.rotation.x = 0.22; g.add(a);
  const b = a.clone(); b.rotation.x = -0.22; b.position.z = -0.18; g.add(b);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function arcadeCabinet(world, x, y, z, rotY = 0, i = 0) {
  const g = new THREE.Group();
  const colors = [0x6a4f9c, 0x2a7f74, 0x7a1e2a, 0x47654c];
  const col = colors[i % colors.length];
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.7, 0.72), world.solid(0x1c2230, { metal: 0.2, rough: 0.6 }));
  body.position.y = 0.85; g.add(body);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.46), new THREE.MeshStandardMaterial({ color: 0x05070c, emissive: col, emissiveIntensity: 1.1 }));
  screen.position.set(0, 1.2, 0.365); g.add(screen);
  const marquee = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.16), new THREE.MeshStandardMaterial({ color: 0x0a0d14, emissive: col, emissiveIntensity: 1.6 }));
  marquee.position.set(0, 1.56, 0.365); g.add(marquee);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.3), world.solid(0x161b24));
  panel.position.set(0, 0.92, 0.33); panel.rotation.x = -0.3; g.add(panel);
  for (let k = 0; k < 3; k++) {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 8), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9 }));
    btn.rotation.x = Math.PI / 2; btn.position.set(-0.14 + k * 0.13, 0.99, 0.4); g.add(btn);
  }
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 6), world.solid(0x2a2a2a));
  stick.position.set(0.2, 1.02, 0.4); g.add(stick);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), world.solid(0x7a1e2a));
  ball.position.set(0.2, 1.09, 0.4); g.add(ball);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function mannequin(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const mat = world.solid(opts.color ?? 0x9b96ad, { roughness: 0.6, metalness: 0.05 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.8, 8), mat);
  torso.position.y = 1.25; g.add(torso);
  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.28, 8), mat);
  hips.position.y = 0.82; g.add(hips);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), mat);
  head.position.y = 1.76; g.add(head);
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.75, 6), mat);
    leg.position.set(s * 0.11, 0.4, 0); g.add(leg);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.68, 6), mat);
    arm.position.set(s * 0.3, 1.28, 0); arm.rotation.z = s * 0.12; g.add(arm);
  }
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.05, 12), world.solid(0x24282e));
  stand.position.y = 0.025; g.add(stand);
  g.position.set(x, y, z); g.rotation.y = rotY;
  if (opts.headTilt) g.children[2].rotation.z = opts.headTilt;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function vendingMachine(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.9, 0.7), world.solid(0x1e2a30, { metal: 0.3, rough: 0.45 }));
  body.position.y = 0.95; g.add(body);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.1), new THREE.MeshStandardMaterial({ color: 0x0a1016, emissive: 0x2a7f74, emissiveIntensity: 0.5, metalness: 0.4, roughness: 0.15 }));
  glass.position.set(-0.06, 1.25, 0.36); g.add(glass);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const item = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.04), world.solid([0x6a4f9c, 0x7a1e2a, 0x2a7f74][r]));
    item.position.set(-0.34 + c * 0.19, 0.85 + r * 0.32, 0.38); g.add(item);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 0.55, x + 0.55, y, y + 1.95, z - 0.45, z + 0.45, { tag: 'vending' });
  return g;
}

export function foodCourtTable(world, x, y, z) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.06, 16), world.solid(0x3a3640, { rough: 0.45 }));
  top.position.y = 0.74; g.add(top);
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 8), world.solid(0x24222a));
  leg.position.y = 0.36; g.add(leg);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.04, 12), world.solid(0x24222a));
  base.position.y = 0.02; g.add(base);
  g.position.set(x, y, z);
  for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
    const cg = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.38), world.solid(0x2b3a3a));
    seat.position.set(0, 0.44, 0.95); cg.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 0.04), world.solid(0x2b3a3a));
    back.position.set(0, 0.64, 1.13); cg.add(back);
    cg.rotation.y = a; g.add(cg);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function cinemaSeat(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.16, 0.6), world.solid(0x4a1e2a, { rough: 0.95 }));
  seat.position.y = 0.5; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.72, 0.16), world.solid(0x3d1722, { rough: 0.95 }));
  back.position.set(0, 0.86, -0.26); g.add(back);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.6), world.solid(0x1c1a20));
  arm.position.set(0.34, 0.62, 0); g.add(arm);
  const arm2 = arm.clone(); arm2.position.x = -0.34; g.add(arm2);
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function screens(world, x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  const w = opts.w ?? 1.1, h = opts.h ?? 0.66;
  g.position.set(x, y, z); g.rotation.y = rotY;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.09), world.solid(0x171c25));
  frame.position.y = 2.1; g.add(frame);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ color: 0x060b10, emissive: opts.color ?? 0x2a7f74, emissiveIntensity: 1.0 })
  );
  scr.position.set(0, 2.1, 0.05); g.add(scr);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.08, 0.75), world.solid(0x2c2a31));
  desk.position.set(0, 0.78, 0.35); g.add(desk);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function cctv(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 5), world.solid(0x2a2f38, { metal: 0.5 }));
  arm.rotation.z = Math.PI / 2; arm.position.x = -0.15; g.add(arm);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.14), world.solid(0x3b4048, { metal: 0.4, rough: 0.4 }));
  g.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), world.solid(0x0a0e14, { metal: 0.8, rough: 0.1 }));
  lens.rotation.x = Math.PI / 2; lens.position.z = 0.08; g.add(lens);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.008, 4, 4), new THREE.MeshBasicMaterial({ color: 0xbf5563 }));
  led.position.set(0.08, 0.05, 0.07); g.add(led);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function statue(world, x, y, z) {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.9, 1.0), world.solid(0x242b33, { rough: 0.8 }));
  ped.position.y = 0.45; g.add(ped);
  const figMat = world.solid(0x6f7285, { metal: 0.3, rough: 0.55 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 1.5, 8), figMat);
  body.position.y = 1.65; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10), figMat);
  head.position.y = 2.52; g.add(head);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.9, 6), figMat);
  arm.position.set(0.28, 2.0, 0); arm.rotation.z = -0.5; g.add(arm);
  const arm2 = arm.clone(); arm2.position.x = -0.28; arm2.rotation.z = 0.5; g.add(arm2);
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 0.52, x + 0.52, y, y + 2.6, z - 0.52, z + 0.52, { tag: 'statue' });
  return g;
}

export function fountain(world, x, y, z) {
  const g = new THREE.Group();
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.1, 0.5, 28), world.solid(0x283440, { rough: 0.6 }));
  basin.position.y = 0.25; g.add(basin);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.85, 28), new THREE.MeshStandardMaterial({ color: 0x123034, metalness: 0.6, roughness: 0.15, emissive: 0x0a2422, emissiveIntensity: 0.6 }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.48; g.add(water);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 1.4, 12), world.solid(0x2c3a46, { rough: 0.55 }));
  col.position.y = 1.1; g.add(col);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.2, 0.24, 16), world.solid(0x303f4b, { rough: 0.55 }));
  bowl.position.y = 1.9; g.add(bowl);
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.5, 8), world.solid(0x8a7448, { metal: 0.6 }));
  finial.position.y = 2.4; g.add(finial);
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 2.05, x + 2.05, y, y + 0.5, z - 2.05, z + 2.05, { tag: 'fountain' });
  return g;
}

export function escalator(world, x, y, z, rotY = 0, up = true) {
  const g = new THREE.Group();
  const rail = world.solid(0x2c323c, { metal: 0.6, rough: 0.35 });
  for (const s of [-1, 1]) {
    const balustrade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 9), world.solid(0x1d232c, { metal: 0.3, rough: 0.3, opacity: 0.7 }));
    balustrade.position.set(s * 1.0, 1.0, 0); g.add(balustrade);
    const handrail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 9), rail);
    handrail.position.set(s * 1.0, 1.52, 0); g.add(handrail);
  }
  for (let i = 0; i < 12; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 0.55), world.solid(0x3a414c, { metal: 0.5, rough: 0.4 }));
    step.position.set(0, 0.35 + i * 0.12, -4 + i * 0.62);
    g.add(step);
  }
  const under = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.4, 9), world.solid(0x1a1f27));
  under.position.set(0, 0.1, 0); g.add(under);
  g.position.set(x, y, z); g.rotation.y = rotY;
  if (!up) g.scale.z = -1;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 1.1, x + 1.1, y, y + 1.2, z - 4.5, z + 4.5, { tag: 'escalator' });
  return g;
}

export function car(world, x, y, z, rotY = 0, color = 0x283240) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.55, 4.3), world.solid(color, { metal: 0.5, rough: 0.35 }));
  body.position.y = 0.62; g.add(body);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.6, 2.2), world.solid(0x0c1118, { metal: 0.2, rough: 0.2 }));
  cabin.position.set(0, 1.15, -0.2); g.add(cabin);
  const wheelMat = world.solid(0x0a0c10, { rough: 0.9 });
  for (const [sx, sz] of [[-0.92, 1.35], [0.92, 1.35], [-0.92, -1.35], [0.92, -1.35]]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.24, 12), wheelMat);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(sx, 0.34, sz); g.add(wheel);
  }
  for (const s of [-1, 1]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.04), new THREE.MeshStandardMaterial({ color: 0x202028, emissive: 0x2a7f74, emissiveIntensity: 0.25 }));
    lamp.position.set(s * 0.62, 0.7, 2.16); g.add(lamp);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  const cw = Math.abs(Math.cos(rotY)) * 2 + Math.abs(Math.sin(rotY)) * 4.4;
  const cd = Math.abs(Math.sin(rotY)) * 2 + Math.abs(Math.cos(rotY)) * 4.4;
  world.addCollider(x - cw / 2, x + cw / 2, y, y + 1.5, z - cd / 2, z + cd / 2, { tag: 'car' });
  return g;
}

export function pillar(world, x, y, z, h = 8, r = 0.7) {
  const g = new THREE.Group();
  const col = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.15, h, 10), world.solid(0x2a2f39, { rough: 0.7 }));
  col.position.y = h / 2; g.add(col);
  for (const yy of [0.25, h - 0.25]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(r * 2.4, 0.26, r * 2.4), world.solid(0x232932, { rough: 0.8 }));
    band.position.y = yy; g.add(band);
  }
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - r, x + r, y, y + h, z - r, z + r, { tag: 'pillar' });
  return g;
}

export function bench(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 0.5), world.solid(0x3a2f34, { rough: 0.7 }));
  seat.position.y = 0.45; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.4, 0.08), world.solid(0x33292e));
  back.position.set(0, 0.66, -0.22); g.add(back);
  for (const s of [-0.8, 0.8]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.45), world.solid(0x232126));
    leg.position.set(s, 0.22, 0); g.add(leg);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  return g;
}

export function shutter(world, x, y, z, w = 5, h = 4, rotY = 0) {
  const g = new THREE.Group();
  const mat = world.solid(0x3a4048, { metal: 0.6, rough: 0.4 });
  for (let i = 0; i < Math.floor(h / 0.22); i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, 0.07), mat);
    slat.position.set(0, i * 0.22, 0); g.add(slat);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function fuseBox(world, x, y, z, rotY = 0, color = 0x63bdb0) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.16), world.solid(0x343a42, { metal: 0.5, rough: 0.4 }));
  box.position.y = 0.45; g.add(box);
  for (let i = 0; i < 3; i++) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.05), world.solid(0x11151c, { emissive: i === 0 ? color : 0x000000, emissiveIntensity: 0.6 }));
    slot.position.set(-0.22 + i * 0.22, 0.5, 0.09); g.add(slot);
  }
  const warn = sign(world, 0, 0, 0, 'DANGER', { w: 0.5, h: 0.13, color: '#bf5563', size: 64 });
  warn.position.set(0, 0.82, 0.1); g.add(warn);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function mirrorSigil(world, x, y, z, r = 2.2) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x63bdb0, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.86, r, 64), mat);
  ring.rotation.x = -Math.PI / 2; g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(r * 0.46, r * 0.5, 48), mat);
  ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.01; g.add(ring2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.42, 0.035), mat);
    bar.rotation.x = -Math.PI / 2; bar.rotation.z = a;
    bar.position.set(Math.cos(a) * r * 0.66, 0.012, Math.sin(a) * r * 0.66);
    g.add(bar);
  }
  g.position.set(x, y + 0.03, z);
  world.group.add(g);
  return g;
}

export function candleCluster(world, x, y, z, count = 5) {
  const g = new THREE.Group();
  const wax = world.solid(0x9a94a8, { rough: 0.9 });
  const flameMat = new THREE.MeshStandardMaterial({ color: 0x2a2f42, emissive: 0x9fb7d8, emissiveIntensity: 2.2 });
  for (let i = 0; i < count; i++) {
    const h = 0.15 + Math.random() * 0.36;
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, h, 6), wax);
    const a = (i / count) * Math.PI * 2;
    c.position.set(Math.cos(a) * 0.22, h / 2, Math.sin(a) * 0.22); g.add(c);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.02, 4, 4), flameMat);
    f.position.set(c.position.x, h + 0.03, c.position.z); g.add(f);
  }
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addLight(x, y + 0.5, z, 0x9fb7d8, 2.2, 5, { flicker: 0.5 });
  return g;
}

export function paperStack(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.008, 0.4), world.solid(0xc6c2d2, { rough: 0.95 }));
    p.position.set((Math.random() - 0.5) * 0.04, i * 0.01, (Math.random() - 0.5) * 0.04);
    p.rotation.y = (Math.random() - 0.5) * 0.12; g.add(p);
  }
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function luggageCart(world, x, y, z) {
  const g = new THREE.Group();
  const brass = world.solid(0x8a7448, { metal: 0.7, rough: 0.35 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 1.6), brass);
  base.position.y = 0.22; g.add(base);
  for (const [sx, sz] of [[-0.5, -0.7], [0.5, -0.7], [-0.5, 0.7], [0.5, 0.7]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6), brass);
    post.position.set(sx, 0.98, sz); g.add(post);
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 1.6), brass);
  top.position.y = 1.72; g.add(top);
  for (const s of [-0.5, 0.5]) {
    const wheel = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), world.solid(0x1a1a1e));
    wheel.position.set(s, 0.09, -0.72); g.add(wheel);
  }
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - 0.6, x + 0.6, y, y + 1.8, z - 0.85, z + 0.85, { tag: 'cart' });
  return g;
}

export function receptionDesk(world, x, y, z, w = 6) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, 0.8), world.solid(0x33242c, { rough: 0.6 }));
  body.position.y = 0.55; g.add(body);
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.08, 1.0), world.solid(0x2a2b33, { rough: 0.35, metal: 0.1 }));
  top.position.y = 1.14; g.add(top);
  const front = new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.7, 0.04), world.solid(0x3d2a32, { rough: 0.5 }));
  front.position.set(0, 0.6, -0.42); g.add(front);
  for (let i = 0; i < 3; i++) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(w / 4, 0.5, 0.02), world.solid(0x4a333c));
    panel.position.set(-w / 3 + i * w / 3, 0.62, -0.445); g.add(panel);
  }
  // bell + ledger
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 6, 0, 6.3, 0, 1.5), world.solid(0x8a7448, { metal: 0.8, rough: 0.25 }));
  bell.position.set(-1.6, 1.22, 0); g.add(bell);
  const ledger = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.54), world.solid(0x4a3a44, { rough: 0.7 }));
  ledger.position.set(0.4, 1.19, 0); ledger.rotation.y = 0.2; g.add(ledger);
  g.position.set(x, y, z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.addCollider(x - w / 2, x + w / 2, y, y + 1.2, z - 0.5, z + 0.5, { tag: 'desk' });
  return g;
}

export function tvStatic(world, x, y, z, rotY = 0, w = 1.0, h = 0.6) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.1), world.solid(0x14181f));
  g.add(frame);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: 0x0a0f14, emissive: 0x2a7f74, emissiveIntensity: 0.55 }));
  scr.position.z = 0.06; g.add(scr);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function sigilDoor(world, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.3, 0.14), world.solid(0x2a2030, { rough: 0.6 }));
  door.position.y = 1.15; g.add(door);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.025, 6, 32), new THREE.MeshStandardMaterial({ color: 0x2a2030, emissive: 0x63bdb0, emissiveIntensity: 0.8 }));
  ring.position.set(0, 1.25, 0.08); g.add(ring);
  const mark = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.3, 6), new THREE.MeshBasicMaterial({ color: 0x63bdb0, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
  mark.position.set(0, 1.25, 0.09); g.add(mark);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}
