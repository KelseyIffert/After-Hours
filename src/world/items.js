import * as THREE from 'three';
import { C } from './builder.js';

const paperMat = () => new THREE.MeshStandardMaterial({ color: 0xc9c5d6, roughness: 0.95, emissive: 0x2a2a3a, emissiveIntensity: 0.25 });

export function docItem(world, o) {
  const { id, x, y, z, label = 'Document', docId, rotY = 0, radius = 2.6, wall = false, emissive = 0x4a4660 } = o;
  const g = new THREE.Group();
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.34), paperMat());
  sheet.rotation.x = wall ? 0 : -Math.PI / 2;
  sheet.rotation.z = wall ? (Math.random() - 0.5) * 0.06 : 0;
  sheet.position.y = wall ? 0 : 0.012;
  g.add(sheet);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0x5a5668 });
  for (let i = 0; i < 4; i++) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.008), lineMat);
    line.rotation.x = wall ? 0 : -Math.PI / 2;
    line.position.set(0, wall ? 0.08 - i * 0.05 : 0.014, wall ? 0 : 0.08 - i * 0.045);
    g.add(line);
  }
  const glow = new THREE.PointLight(emissive, 0.35, 1.2);
  glow.position.set(0, 0.25, 0);
  g.add(glow);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  world.addInteract({ id, kind: 'document', label, pos: [x, y + 0.2, z], radius, data: { docId }, mesh: g, once: false });
  return g;
}

export function pickup(world, o) {
  const {
    id, x, y, z, label, item, qty = 1, color = 0x63bdb0, radius = 2.4, shape = 'fuse',
  } = o;
  const g = new THREE.Group();
  let mesh;
  if (shape === 'fuse') {
    mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0x2a3238, emissive: color, emissiveIntensity: 0.5 }));
    mesh.rotation.z = Math.PI / 2;
    mesh.position.y = 0.045;
    g.add(mesh);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8), world.solid(0x8a7448, { metal: 0.8, rough: 0.3 }));
    cap.rotation.z = Math.PI / 2; cap.position.set(0.09, 0.045, 0); g.add(cap);
    const cap2 = cap.clone(); cap2.position.x = -0.09; g.add(cap2);
  } else if (shape === 'battery') {
    mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.18, 8), new THREE.MeshStandardMaterial({ color: 0x2a2438, emissive: 0x6a4f9c, emissiveIntensity: 0.5 }));
    mesh.position.y = 0.09; g.add(mesh);
  } else if (shape === 'card') {
    mesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.012, 0.32), new THREE.MeshStandardMaterial({ color: 0x1c2a30, emissive: color, emissiveIntensity: 0.35 }));
    mesh.position.y = 0.01; g.add(mesh);
  } else if (shape === 'medkit') {
    mesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.22), world.solid(0x354a42, { rough: 0.6 }));
    mesh.position.y = 0.08; g.add(mesh);
    const crossMat = new THREE.MeshBasicMaterial({ color: 0x9fbfae });
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.03), crossMat);
    bar.position.set(0, 0.09, 0.112); g.add(bar);
    const bar2 = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.12), crossMat);
    bar2.position.set(0, 0.09, 0.112); g.add(bar2);
  } else if (shape === 'camera') {
    mesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.1), world.solid(0x20262e, { metal: 0.4 }));
    mesh.position.y = 0.08; g.add(mesh);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 10), world.solid(0x0a0e14, { metal: 0.6, rough: 0.2 }));
    lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.08, 0.07); g.add(lens);
  } else {
    mesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.26), world.solid(0x2c2a36, { rough: 0.5 }));
    mesh.position.y = 0.06; g.add(mesh);
  }
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.16, 0.22, 18),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
  );
  halo.rotation.x = -Math.PI / 2; halo.position.y = 0.005; g.add(halo);
  g.position.set(x, y, z);
  world.group.add(g);
  world.addInteract({ id, kind: 'pickup', label, pos: [x, y + 0.25, z], radius, data: { item, qty }, mesh: g, once: true });
  return g;
}

export function hideSpot(world, o) {
  const { id, x, y, z, label = 'Hide', radius = 2.4, kind = 'locker' } = o;
  world.addInteract({ id, kind: 'hide', label, pos: [x, y + 0.9, z], radius, data: { hideKind: kind } });
}

export function terminal(world, o) {
  const { id, x, y, z, label, system = 'hotel', radius = 2.8 } = o;
  world.addInteract({ id, kind: 'terminal', label, pos: [x, y, z], radius, data: { system } });
}

export function elevatorPanel(world, o) {
  const { id, x, y, z, floor = 1 } = o;
  world.addInteract({ id, kind: 'elevator', label: `Elevator call panel — ${floor}F`, pos: [x, y, z], radius: 2.6, data: { floor } });
}

export function mirrorSpot(world, o) {
  const { id, x, y, z, label = 'Mirror', radius = 2.6 } = o;
  world.addInteract({ id, kind: 'mirror', label, pos: [x, y, z], radius, data: { photo: true, subject: label } });
}

export function glyphSpot(world, o) {
  const { id, x, y, z, label = 'Carved plate', index = 0 } = o;
  world.addInteract({ id, kind: 'glyph', label, pos: [x, y, z], radius: 2.5, data: { index, photo: true } });
}

export function keypadSpot(world, o) {
  const { id, x, y, z, label, code, openDoor = null, flag = null, hint = '' } = o;
  world.addInteract({ id, kind: 'keypad', label, pos: [x, y, z], radius: 2.5, data: { code, openDoor, flag, hint } });
}

export function breakerSpot(world, o) {
  const { id, x, y, z, label = 'Electrical panel', system = 'hotel', flag = 'powerRestored' } = o;
  world.addInteract({ id, kind: 'breaker', label, pos: [x, y, z], radius: 2.6, data: { system, flag } });
}

export function npcSpot(world, o) {
  const { id, x, y, z, label, npcId } = o;
  world.addInteract({ id, kind: 'npc', label, pos: [x, y, z], radius: 2.7, data: { npcId } });
}

export function photoSubject(world, o) {
  const { id, x, y, z, label, radius = 2.8, detail = '' } = o;
  world.addInteract({ id, kind: 'photo', label, pos: [x, y, z], radius, data: { photo: true, subject: label, detail } });
}

