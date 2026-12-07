import * as THREE from 'three';
import { C } from './builder.js';
import * as P from './props.js';
import { sign } from './props.js';
import {
  docItem, pickup, hideSpot, terminal, elevatorPanel, mirrorSpot, glyphSpot,
  keypadSpot, breakerSpot, npcSpot, photoSubject,
} from './items.js';

const F2 = 4.6;
const F3 = 9.2;
const B1 = -4.2;

function bedBlock(world, x, y, z, rotY) {
  P.bed(world, x, y, z, rotY);
  const cw = Math.abs(Math.cos(rotY)) * 2.0 + Math.abs(Math.sin(rotY)) * 1.5;
  const cd = Math.abs(Math.sin(rotY)) * 2.0 + Math.abs(Math.cos(rotY)) * 1.5;
  world.addCollider(x - cw / 2, x + cw / 2, y, y + 0.7, z - cd / 2, z + cd / 2, { tag: 'bed' });
}

function npcVoss(world, x, y, z) {
  const g = new THREE.Group();
  const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 1.15, 10), world.solid(0x2f4a40, { rough: 0.95 }));
  dress.position.y = 0.6; g.add(dress);
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.4, 10), world.solid(0x39303f, { rough: 0.9 }));
  torso.position.y = 1.35; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), world.solid(0xb9b3c4, { rough: 0.7 }));
  head.position.y = 1.7; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12, 0, 6.3, 0, 1.4), world.solid(0x2a2630, { rough: 0.9 }));
  hair.position.y = 1.74; g.add(hair);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.62, 6), world.solid(0xb9b3c4, { rough: 0.7 }));
    arm.position.set(s * 0.27, 1.24, 0.02); arm.rotation.z = s * 0.1; g.add(arm);
  }
  g.position.set(x, y, z); g.rotation.y = -0.4;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  world.group.add(g);
  world.animated.push((dt) => {
    g.rotation.y = -0.4 + Math.sin(world.time * 0.35) * 0.06;
    g.position.y = y + Math.sin(world.time * 0.8) * 0.006;
  });
  return g;
}

function clockWall(world, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotY;
  for (let i = 0; i < 12; i++) {
    const cx = ((i % 4) - 1.5) * 0.62;
    const cy = Math.floor(i / 4) * 0.62 - 0.6;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.06, 14), world.solid(0x2a2530, { rough: 0.6 }));
    body.rotation.x = Math.PI / 2; body.position.set(cx, cy + 1.7, 0); g.add(body);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.16, 18), world.solid(0xb9b3c8, { rough: 0.85 }));
    face.position.set(cx, cy + 1.7, 0.035); g.add(face);
    const hand = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.12), new THREE.MeshBasicMaterial({ color: 0x1a1820 }));
    hand.position.set(cx, cy + 1.74, 0.04); hand.rotation.z = i * 0.6; g.add(hand);
    const hand2 = new THREE.Mesh(new THREE.PlaneGeometry(0.009, 0.08), new THREE.MeshBasicMaterial({ color: 0x1a1820 }));
    hand2.position.set(cx, cy + 1.72, 0.041); hand2.rotation.z = -i * 1.3; g.add(hand2);
  }
  world.group.add(g);
  return g;
}

function wardrobeSpot(world, id, x, z, label, rotY = 0) {
  P.wardrobe(world, x, 0, z, rotY);
  hideSpot(world, { id, x, z, y: 0, label, kind: 'wardrobe', radius: 2.2 });
}

export function buildHotel(world, state) {
  world.setFog(0x05070d, 0.034);
  world.engine.hemi.intensity = 0.22;
  world.ambient.intensity = 0.28;
  world.engine.setExposure(1.02);
  const explore = state.mode === 'explore';

  /* ============================== LOBBY ============================== */
  world.room({
    id: 'lobby', name: 'LOBBY', x: -14, z: -10, w: 28, d: 20, h: 6.5,
    tex: 'wallpaperRed', floorTex: 'marble', ceilingTex: 'ceiling',
    doors: [
      { side: 'n', at: 0, width: 3.2, id: 'front', label: 'Front doors — chained from the outside', locked: true, double: true },
      { side: 's', at: 0, width: 3.8, opening: true, header: 2.9 },
    ],
  });
  P.chandelier(world, 0, 5.9, 0);
  world.lamp({ x: -9, y: 4.9, z: -5, w: 1.6, d: 0.4, color: 0xcfc6e8, intensity: 8, distance: 12 });
  world.lamp({ x: 9, y: 4.9, z: 5, w: 1.6, d: 0.4, color: 0xcfc6e8, intensity: 8, distance: 12 });
  world.lamp({ x: 9, y: 4.9, z: -5, w: 1.6, d: 0.4, color: 0xcfc6e8, intensity: 7, distance: 11 });

  P.receptionDesk(world, -5.5, 0, 2.4, 7);
  P.couch(world, 8.5, 0, 1.4, Math.PI, { w: 2.4 });
  P.couch(world, 8.5, 0, 6.2, 0, { w: 2.4 });
  P.table(world, 8.5, 0, 3.9, 1.3, 1.0);
  P.plant(world, -12.2, 0, 8.6, 1.1);
  P.plant(world, 12.2, 0, 8.6, 1.2);
  P.plant(world, -12.2, 0, -8.4, 1.0);
  P.floorLamp(world, 11.6, 0, 0.2);
  P.luggageCart(world, 4.2, 0, 7.2);
  P.statue(world, 11, 0, -7.4);
  P.painting(world, -9, 2.6, -9.85, 0, 1.6, 1.1, 1);
  P.painting(world, 9, 2.6, -9.85, 0, 1.6, 1.1, 2);
  P.painting(world, -13.85, 2.5, -2, Math.PI / 2, 1.4, 1.0, 3);
  P.painting(world, 13.85, 2.5, -2, -Math.PI / 2, 1.4, 1.0, 0);

  // grandfather clock
  const clock = new THREE.Group();
  clock.add(new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.0, 0.4), world.solid(0x32242a, { rough: 0.55 })));
  const clockFace = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), world.solid(0xa8a2b8, { rough: 0.8 }));
  clockFace.position.set(0, 0.62, 0.21); clock.add(clockFace);
  const clHand = new THREE.Mesh(new THREE.PlaneGeometry(0.015, 0.16), new THREE.MeshBasicMaterial({ color: 0x14121a }));
  clHand.position.set(0, 0.6, 0.225); clock.add(clHand);
  const pend = new THREE.Mesh(new THREE.CircleGeometry(0.13, 14), world.solid(0x8a7448, { metal: 0.7, rough: 0.3 }));
  pend.position.set(0, -0.5, 0.21); clock.add(pend);
  clock.position.set(12.4, 1.0, 9.2);
  world.group.add(clock);
  world.addCollider(12.0, 12.8, 0, 2.1, 9.0, 9.5, { tag: 'clock' });
  world.animated.push(() => { clHand.rotation.z = Math.sin(world.time * 0.2) * 0.7; pend.position.x = Math.sin(world.time * 1.1) * 0.05; });

  sign(world, 0, 5.1, -9.83, 'THE MERIDIAN', { w: 6, h: 1.0, color: '#c9c3da', size: 78 });
  sign(world, 0, 4.35, -9.83, 'EST. 1911   ·   NIGHT DIVISION', { w: 4.4, h: 0.4, color: '#7f879e', size: 34 });
  sign(world, -5.5, 1.62, 3.05, 'RECEPTION', { w: 2.0, h: 0.34, color: '#a48bd0', size: 42, bg: 'rgba(8,10,16,.7)' });
  sign(world, 0, 3.1, 9.86, 'CORRIDOR · ROOMS 201–214', { w: 3.6, h: 0.4, color: '#8e96aa', size: 36, rotY: Math.PI });

  terminal(world, { id: 'hotelTerminal', x: -5.5, y: 1.4, z: 1.75, label: 'Reception terminal — hotel operations', system: 'hotel' });
  docItem(world, { id: 'docLedger', x: -2.6, y: 1.19, z: 2.3, label: 'The guest ledger', docId: 'ledger', rotY: 0.1 });
  pickup(world, { id: 'pickReceptionBattery', x: -8.6, y: 0.0, z: 2.2, label: 'Spare torch battery', item: 'battery', qty: 1, shape: 'battery', color: 0x6a4f9c });
  pickup(world, { id: 'pickReceptionFilm', x: -3.1, y: 1.2, z: 1.9, label: 'Instant film pack', item: 'film', qty: 2, shape: 'card', color: 0x63bdb0 });
  mirrorSpot(world, { id: 'mirrorLobby', x: 13.7, y: 2.4, z: 5.5 });
  photoSubject(world, { id: 'photoLobby', x: 0, y: 2.4, z: -4, label: 'The lobby, after hours', detail: 'Every clock in the lobby reads 02:11.' });

  // key rack behind reception
  for (let i = 0; i < 6; i++) {
    const k = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.14, 0.02), world.solid(0x8a7448, { metal: 0.8, rough: 0.3 }));
    k.position.set(-8.4 + i * 0.16, 2.15, 3.05);
    world.group.add(k);
  }
  sign(world, -7.9, 2.45, 3.06, 'KEYS', { w: 0.7, h: 0.2, color: '#8f8770', size: 40 });

  /* ============================== CORRIDOR 1 ============================== */
  world.room({
    id: 'corridor1', name: 'GROUND CORRIDOR', x: -3, z: 10, w: 6, d: 56, h: 4.2,
    tex: 'wallpaper', floorTex: 'carpet', sides: ['e', 'w', 's'],
    doors: [
      { side: 'w', at: 20, width: 2.2, id: 'restaurantDoor', label: 'Restaurant' },
      { side: 'e', at: 16, width: 2.0, id: 'laundryDoor', label: 'Laundry' },
      { side: 'e', at: 30, width: 2.2, id: 'maintDoor', label: 'Maintenance' },
      { side: 'e', at: 44, width: 2.2, id: 'storageDoor', label: 'Storage' },
      { side: 'e', at: 54, width: 1.7, id: 'stairsDoor', label: 'Service stairs — B1', locked: !explore },
      { side: 's', at: 0, width: 2.4, opening: true, header: 2.7 },
    ],
  });
  world.addBox({ x: 0, z: 63, w: 0.6, d: 6, y: 0, h: 0.012, tex: 'carpetTeal', color: 0x6a6a80, collide: false });
  for (let z = 14; z <= 62; z += 8) {
    world.lamp({ x: 0, y: 3.9, z, w: 1.1, d: 0.34, color: 0xb9b0d4, intensity: 5.5, distance: 9, flicker: 0.12 });
  }
  P.painting(world, -2.85, 2.2, 26, Math.PI / 2, 1.1, 0.8, 4);
  P.painting(world, 2.85, 2.2, 36, -Math.PI / 2, 1.1, 0.8, 5);
  P.painting(world, -2.85, 2.2, 48, Math.PI / 2, 1.1, 0.8, 6);
  mirrorSpot(world, { id: 'mirrorCorridor', x: 2.78, y: 1.9, z: 40 });
  const cm = P.mirror(world, 2.80, 1.05, 40, -Math.PI / 2, 1.1, 1.7, 'corridorMirror');
  world.mirrors = world.mirrors || []; world.mirrors.push(cm);
  sign(world, 0, 3.4, 11.8, 'ROOMS 201–214  ·  2F VIA LIFT', { w: 3.6, h: 0.36, color: '#9aa0b2', size: 34, rotY: Math.PI });
  sign(world, -2.86, 2.6, 20, 'RESTAURANT', { w: 1.9, h: 0.34, color: '#a48bd0', size: 40, rotY: Math.PI / 2 });
  sign(world, 2.86, 2.6, 16, 'LAUNDRY', { w: 1.6, h: 0.3, color: '#86a78b', size: 40, rotY: -Math.PI / 2 });
  sign(world, 2.86, 2.6, 30, 'MAINTENANCE', { w: 2.0, h: 0.32, color: '#86a78b', size: 38, rotY: -Math.PI / 2 });
  sign(world, 2.86, 2.6, 44, 'STORAGE', { w: 1.7, h: 0.3, color: '#86a78b', size: 40, rotY: -Math.PI / 2 });
  sign(world, 2.86, 2.6, 54, 'B1 — STAFF ONLY', { w: 1.8, h: 0.3, color: '#bf5563', size: 34, rotY: -Math.PI / 2 });
  docItem(world, { id: 'docNotice', x: -2.9, y: 1.5, z: 33, label: 'Fire notice', docId: 'hotelHistory', wall: true, rotY: Math.PI / 2 });
  photoSubject(world, { id: 'photoCorridor', x: 0, y: 2.0, z: 46, label: 'The corridor stretches', detail: 'The corridor is longer at night than on the plan.' });

  /* ============================== RESTAURANT ============================== */
  world.room({
    id: 'restaurant', name: 'RESTAURANT', x: -24, z: 10, w: 21, d: 20, h: 4.4,
    tex: 'wallpaperRed', floorTex: 'wood', sides: ['n', 's', 'w'],
    doors: [{ side: 's', at: -14, width: 2.2, id: 'kitchenDoor', label: 'Kitchen' }],
  });
  world.lamp({ x: -15, y: 4.1, z: 16, w: 2.4, d: 0.4, color: 0xc4b8e0, intensity: 7, distance: 11, flicker: 0.2 });
  world.lamp({ x: -15, y: 4.1, z: 25, w: 2.4, d: 0.4, color: 0xc4b8e0, intensity: 6, distance: 10, flicker: 0.35 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 9), world.solid(0x33242a, { rough: 0.5 }));
  bar.position.set(-21.8, 0.55, 19); world.group.add(bar);
  world.addCollider(-22.3, -21.3, 0, 1.1, 14.5, 23.5, { tag: 'bar' });
  const barTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 9.2), world.solid(0x26262e, { rough: 0.3, metal: 0.2 }));
  barTop.position.set(-21.8, 1.15, 19); world.group.add(barTop);
  for (let i = 0; i < 9; i++) {
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.28, 6), world.solid([0x3a4a44, 0x4a3040, 0x2f3a4a][i % 3], { rough: 0.25, metal: 0.1 }));
    bottle.position.set(-21.9, 1.33, 15 + i * 0.9); world.group.add(bottle);
  }
  for (let i = 0; i < 3; i++) {
    P.table(world, -17 + i * 4.4, 0, 17, 1.3, 1.3);
    P.chair(world, -17 + i * 4.4, 0, 15.8, 0);
    P.chair(world, -17 + i * 4.4, 0, 18.2, Math.PI);
    P.table(world, -17 + i * 4.4, 0, 24, 1.3, 1.3);
    P.chair(world, -17 + i * 4.4, 0, 22.8, 0);
    P.chair(world, -17 + i * 4.4, 0, 25.2, Math.PI);
  }
  for (const z of [16.5, 20, 23.5]) {
    P.chair(world, -20.4, 0, z, -Math.PI / 2);
  }
  P.painting(world, -15, 2.5, 10.15, 0, 1.8, 1.0, 7);
  P.plant(world, -6, 0, 12.4);
  P.plant(world, -6, 0, 27.6);
  world.lamp({ x: -20.5, y: 2.4, z: 12.2, w: 0.4, d: 0.4, color: 0x9fb7d8, intensity: 2, distance: 4, flicker: 0.4 });
  docItem(world, { id: 'docMenu', x: -20.2, y: 1.16, z: 17, label: 'Menu, annotated', docId: 'orderSlip' });
  pickup(world, { id: 'pickTapeRestaurant', x: -18.4, y: 0.76, z: 24, label: 'Mini cassette — table 9', item: 'tape', qty: 1, shape: 'card', color: 0xa48bd0 });
  photoSubject(world, { id: 'photoRestaurant', x: -15, y: 1.8, z: 15, label: 'The dining room', detail: 'One table is always set for two, even when the restaurant is closed.' });
  hideSpot(world, { id: 'hideBar', x: -21.8, y: 0, z: 23.4, label: 'Crouch behind the bar', kind: 'bar' });
  world.addLight(-15, 1.2, 19, 0x6a4f9c, 2, 8, { flicker: 0.2 });

  /* ============================== KITCHEN ============================== */
  world.room({
    id: 'kitchen', name: 'KITCHEN', x: -24, z: 30, w: 21, d: 14, h: 4.0,
    tex: 'tile', floorTex: 'tile', sides: ['w', 's'],
    doors: [{ side: 's', at: -18, width: 1.8, id: 'staffDoor', label: 'Staff room' }],
  });
  world.lamp({ x: -18, y: 3.7, z: 34, w: 2.0, d: 0.4, color: 0xa9c4c0, intensity: 6, distance: 10, flicker: 0.3 });
  world.lamp({ x: -10, y: 3.7, z: 40, w: 2.0, d: 0.4, color: 0xa9c4c0, intensity: 5, distance: 9, flicker: 0.5 });
  for (let i = 0; i < 3; i++) {
    const counter = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.9, 0.8), world.solid(0x545a60, { metal: 0.5, rough: 0.35 }));
    counter.position.set(-20 + i * 0.2, 0.45, 31.6 + i * 4.2); world.group.add(counter);
    world.addCollider(-22.7, -17.3, 0, 0.9, 31.2 + i * 4.2, 32.0 + i * 4.2, { tag: 'counter' });
    const top = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 0.9), world.solid(0x6a7076, { metal: 0.7, rough: 0.2 }));
    top.position.set(-20, 0.94, 31.6 + i * 4.2); world.group.add(top);
  }
  const stove = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.95, 1.1), world.solid(0x3a3f45, { metal: 0.6, rough: 0.35 }));
  stove.position.set(-5.2, 0.48, 40); world.group.add(stove);
  for (let i = 0; i < 4; i++) {
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 12), world.solid(0x161a1e, { metal: 0.4 }));
    burner.position.set(-6.1 + (i % 2) * 0.8, 0.97, 39.7 + Math.floor(i / 2) * 0.6);
    world.group.add(burner);
  }
  world.addCollider(-6.5, -3.9, 0, 1.0, 39.4, 40.6, { tag: 'stove' });
  for (const [px, pz] of [[-23.4, 33], [-23.4, 36.6]]) {
    const sink = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 1.4), world.solid(0x8a9098, { metal: 0.8, rough: 0.2 }));
    sink.position.set(px, 1.0, pz); world.group.add(sink);
  }
  for (let i = 0; i < 5; i++) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.2, 10), world.solid(0x6a7076, { metal: 0.7, rough: 0.3 }));
    pot.position.set(-20 + i * 0.6, 1.7, 30.7); world.group.add(pot);
  }
  P.shelf(world, -22.6, 0, 42, Math.PI / 2, { w: 4, h: 2.0, boxes: true });
  hideSpot(world, { id: 'hideFreezer', x: -5, y: 0, z: 31.6, label: 'Step into the walk-in freezer', kind: 'freezer' });
  const freezer = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 2.4), world.solid(0x33434a, { metal: 0.4, rough: 0.3, opacity: 0.9 }));
  freezer.position.set(-5, 1.3, 32.2); world.group.add(freezer);
  world.addCollider(-6.2, -3.8, 0, 2.6, 31.0, 33.4, { tag: 'freezer' });
  sign(world, -5, 2.75, 33.42, 'WALK-IN', { w: 1.2, h: 0.24, color: '#9fb7b2', size: 40 });
  pickup(world, { id: 'pickMedkit', x: -18.6, y: 0.98, z: 33.6, label: 'First aid kit', item: 'medkit', qty: 1, shape: 'medkit' });
  docItem(world, { id: 'docOrderSlip', x: -21.2, y: 1.0, z: 39.5, label: 'Dinner order, never sent', docId: 'orderSlip2' });
  photoSubject(world, { id: 'photoKitchen', x: -10, y: 1.6, z: 38, label: 'The kitchen at close', detail: 'Something has been cooking since 1998.' });

  /* ============================== STAFF ROOM ============================== */
  world.room({
    id: 'staff', name: 'STAFF ROOM', x: -24, z: 44, w: 12, d: 12, h: 3.4,
    tex: 'wallpaper', floorTex: 'carpetTeal', sides: ['w', 'e', 's'],
  });
  world.lamp({ x: -18, y: 3.1, z: 50, w: 1.6, d: 0.4, color: 0xa9bfb0, intensity: 4.5, distance: 8, flicker: 0.4 });
  for (let i = 0; i < 4; i++) {
    P.locker(world, -23.2, 0, 46 + i * 1.1, Math.PI / 2);
  }
  P.table(world, -18, 0, 49, 1.8, 1.2);
  P.chair(world, -18, 0, 47.8, 0);
  P.chair(world, -18, 0, 50.2, Math.PI);
  const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.3, 10), world.solid(0x2a2f35, { metal: 0.5 }));
  coffee.position.set(-19.2, 1.03, 49.4); world.group.add(coffee);
  docItem(world, { id: 'docRoster', x: -17.2, y: 0.79, z: 49, label: 'Shift roster', docId: 'roster' });
  pickup(world, { id: 'pickTapeStaff', x: -21.4, y: 1.6, z: 47.5, label: 'Cassette — night porter', item: 'tape', qty: 1, shape: 'card', color: 0xa48bd0 });
  hideSpot(world, { id: 'hideStaffLocker', x: -22.9, y: 0, z: 48.2, label: 'Hide in the staff locker', kind: 'locker' });
  sign(world, -18, 2.5, 55.85, 'STAFF ONLY', { w: 1.8, h: 0.3, color: '#86a78b', size: 40, rotY: Math.PI });
  photoSubject(world, { id: 'photoRoster', x: -18, y: 1.6, z: 50.2, label: 'The roster', detail: 'Your own name is on the roster. You were not hired.' });

  /* ============================== LAUNDRY ============================== */
  world.room({
    id: 'laundry', name: 'LAUNDRY', x: 3, z: 10, w: 17, d: 14, h: 3.5,
    tex: 'tile', floorTex: 'concrete', sides: ['n', 'e', 's'],
  });
  world.lamp({ x: 7, y: 3.2, z: 17, w: 1.8, d: 0.34, color: 0xa9c4c0, intensity: 4.2, distance: 8, flicker: 0.55 });
  world.lamp({ x: 15, y: 3.2, z: 20, w: 1.8, d: 0.34, color: 0xa9c4c0, intensity: 3.4, distance: 7, flicker: 0.2 });
  for (let i = 0; i < 4; i++) P.washer(world, 5.4 + i * 1.05, 0, 11.2, 0, i % 2 === 1);
  for (let i = 0; i < 3; i++) P.washer(world, 18.2, 0, 14 + i * 1.05, Math.PI / 2, i % 2 === 0);
  world.addCollider(4.6, 9.4, 0, 1.0, 10.6, 11.9, { tag: 'washers' });
  P.shelf(world, 10.4, 0, 22.6, Math.PI, { w: 5, h: 2.0, boxes: true });
  P.wetFloorSign(world, 13.2, 0, 17.6, 0.4);
  const cart = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.7), world.solid(0x4a5058, { metal: 0.4 }));
  cart.position.set(15.4, 0.5, 13.4); world.group.add(cart);
  const linen = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.4, 0.55), world.solid(0x9a94aa, { rough: 0.95 }));
  linen.position.set(15.4, 1.1, 13.4); world.group.add(linen);
  hideSpot(world, { id: 'hideLinenCart', x: 15.4, y: 0, z: 13.4, label: 'Hide under the linen', kind: 'cart' });
  pickup(world, { id: 'pickStaffKey', x: 17.4, y: 1.05, z: 22.4, label: 'Staff pass key', item: 'staffKey', qty: 1, shape: 'card', color: 0x86a78b });
  pickup(world, { id: 'pickFuseLaundry', x: 7.2, y: 1.2, z: 22.4, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  pickup(world, { id: 'pickBatteryLaundry', x: 18.2, y: 0.9, z: 17.2, label: 'Torch battery', item: 'battery', qty: 1, shape: 'battery', color: 0x6a4f9c });
  docItem(world, { id: 'docLaundryLog', x: 11.2, y: 1.2, z: 22.35, label: 'Laundry log', docId: 'laundryLog' });
  photoSubject(world, { id: 'photoLaundry', x: 6, y: 1.6, z: 12, label: 'The machines', detail: 'One drum is still turning. There is no power.' });

  /* ============================== MAINTENANCE ============================== */
  world.room({
    id: 'maint', name: 'MAINTENANCE', x: 3, z: 24, w: 17, d: 14, h: 3.5,
    tex: 'concrete', floorTex: 'concrete', sides: ['n', 'e', 's'],
    doors: [{ side: 's', at: 16, width: 1.6, id: 'serviceDoor', label: 'Service passage — storage' }],
  });
  world.lamp({ x: 8, y: 3.2, z: 28, w: 1.6, d: 0.34, color: 0xa9c4c0, intensity: 3.6, distance: 8, flicker: 0.65 });
  world.lamp({ x: 15, y: 3.2, z: 34, w: 1.6, d: 0.34, color: 0xa9c4c0, intensity: 3.0, distance: 7, flicker: 0.3 });
  P.pipes(world, 10, 3.0, 25, 12, 'x');
  P.pipes(world, 19.4, 2.6, 31, 9, 'z');
  const bench = P.desk(world, 6.5, 0, 34, 0, { drawers: true, papers: true });
  P.shelf(world, 18.8, 0, 31, -Math.PI / 2, { w: 5, h: 2.2, boxes: true });
  P.breakerPanel(world, 12, 1.1, 24.85, Math.PI, 3);
  breakerSpot(world, { id: 'breakerMaint', x: 12, y: 1.5, z: 25.4, label: 'Hotel breaker panel', system: 'hotel' });
  terminal(world, { id: 'securityTerminal', x: 4.4, y: 1.2, z: 32.6, label: 'Security console — camera feeds', system: 'security' });
  P.screens(world, 4.4, 0, 37.6, 0, { w: 1.1, h: 0.6 });
  docItem(world, { id: 'docMaintLog', x: 6.6, y: 0.8, z: 33.6, label: 'Maintenance log — boiler & lift', docId: 'maintenanceLog' });
  pickup(world, { id: 'pickFuseMaint', x: 6.1, y: 0.83, z: 34.4, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  hideSpot(world, { id: 'hideMaintLocker', x: 17.9, y: 0, z: 36.6, label: 'Hide in the tool locker', kind: 'locker' });
  P.locker(world, 18.0, 0, 36.6, 0, { h: 2.0 });
  photoSubject(world, { id: 'photoMaint', x: 12, y: 1.8, z: 29, label: 'The breaker panel', detail: 'Someone has wired the third floor to a circuit that does not exist.' });

  /* ============================== STORAGE ============================== */
  world.room({
    id: 'storage', name: 'STORAGE', x: 3, z: 38, w: 17, d: 14, h: 3.6,
    tex: 'concrete', floorTex: 'concrete', sides: ['e', 's'],
  });
  world.lamp({ x: 8, y: 3.3, z: 42, w: 1.4, d: 0.34, color: 0xa9c4c0, intensity: 2.6, distance: 7, flicker: 0.7 });
  world.lamp({ x: 16, y: 3.3, z: 47, w: 1.4, d: 0.34, color: 0xa9c4c0, intensity: 2.2, distance: 6, flicker: 0.4 });
  for (let i = 0; i < 3; i++) P.shelf(world, 5.4, 0, 41 + i * 4, 0, { w: 3.6, h: 2.4, boxes: true });
  P.crate(world, 12.4, 0, 44, 1.2);
  P.crate(world, 13.7, 0, 44.3, 0.9, 0.3);
  P.crate(world, 12.6, 1.2, 44.05, 0.9, 0.2, false);
  P.crate(world, 17.2, 0, 49.4, 1.0, 0.4);
  P.crate(world, 12.2, 0, 49.6, 1.1, 0.1);
  P.crate(world, 6.2, 0, 48.6, 0.8, 0.6);
  P.crate(world, 7.1, 0.8, 48.6, 0.6, 0.5, false);
  pickup(world, { id: 'pickCamera', x: 12.4, y: 1.2, z: 44.0, label: 'Instant camera — evidence kit', item: 'camera', qty: 1, shape: 'camera', color: 0x63bdb0 });
  pickup(world, { id: 'pickFuseStorage', x: 5.4, y: 1.85, z: 45.2, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  docItem(world, { id: 'docManifest', x: 17.1, y: 1.0, z: 49.4, label: 'Delivery manifest', docId: 'manifest' });
  photoSubject(world, { id: 'photoStorage', x: 12, y: 1.8, z: 45, label: 'The luggage', detail: 'Every case belongs to a guest who never checked out.' });
  hideSpot(world, { id: 'hideStorageCrate', x: 12.2, y: 0, z: 50.8, label: 'Hide behind the crates', kind: 'crates' });

  /* ============================== ELEVATOR 1F ============================== */
  world.room({
    id: 'elev1', name: 'LIFT LOBBY 1F', x: -2, z: 66, w: 4, d: 4, h: 3.4,
    tex: 'marble', floorTex: 'marble', sides: ['e', 'w', 's'],
  });
  P.elevatorDoors(world, 0, 0, 70.0, Math.PI, '1F');
  world.lamp({ x: 0, y: 3.1, z: 68, w: 1.2, d: 0.3, color: 0xbfc0dc, intensity: 4, distance: 6, flicker: 0.2 });
  elevatorPanel(world, { id: 'elevPanel1', x: 1.8, y: 1.25, z: 67.9, floor: 1 });
  sign(world, 0, 3.0, 66.16, 'LIFT', { w: 0.8, h: 0.26, color: '#8e93a6', size: 44, rotY: Math.PI });
  const floorStand = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.06), world.solid(0x1e222b, { metal: 0.5 }));
  floorStand.position.set(-1.85, 1.4, 67.9); world.group.add(floorStand);
  sign(world, -1.83, 1.52, 67.96, 'FLOORS', { w: 0.6, h: 0.16, color: '#63bdb0', size: 34, rotY: Math.PI / 2 });

  /* ============================== SERVICE STAIRS ============================== */
  world.room({
    id: 'stairs', name: 'SERVICE STAIRS', x: 3, z: 52, w: 11, d: 18, y: B1, h: 7.8,
    tex: 'concrete', floor: false, ceil: false, sides: ['n', 'e', 's'],
    doors: [{ side: 'e', at: 68, width: 1.8, id: 'basementDoor', label: 'Boiler room B1' }],
  });
  world.addCollider(2.86, 3.14, B1, 0, 52, 70, { tag: 'stairwall' });
  world.addBox({ x: 8.5, z: 54, w: 11, d: 4, y: 0, h: 0.24, tex: 'concrete', collide: true, texX: 2, texY: 1, name: 'landing' });
  world.addBox({ x: 8.5, z: 68.5, w: 11, d: 3, y: B1, h: 0.24, tex: 'concrete', collide: true, texX: 2, texY: 1, name: 'landing' });
  world.stairs({ x: 3.6, z: 56, w: 9.8, d: 11, y0: 0, y1: B1, axis: 'z', steps: 18, tex: 'concrete' });
  world.addBox({ x: 8.5, z: 52, w: 11, d: 0.2, y: 0, h: 3.6, mat: world.solid(0x2a2d33), collide: true, name: 'shaftwall' });
  world.addBox({ x: 8.5, z: 70, w: 11, d: 0.2, y: B1, h: 7.4, mat: world.solid(0x2a2d33), collide: true, name: 'shaftwall' });
  P.pipes(world, 8.5, 3.2, 60, 16, 'z');
  for (let z = 55; z <= 68; z += 6) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshStandardMaterial({ color: 0x23262e, emissive: 0x9aa8b8, emissiveIntensity: 1.1 }));
    bulb.position.set(12.4, 2.7 - Math.max(0, (z - 56) * 0.38), z);
    world.group.add(bulb);
    world.addLight(12.4, 2.6 - Math.max(0, (z - 56) * 0.38), z, 0x8fa0b8, 2, 6, { flicker: 0.4 });
  }
  sign(world, 12.4, 2.4, 54.8, 'B1', { w: 0.6, h: 0.4, color: '#bf5563', size: 60, rotY: Math.PI / 2 });
  docItem(world, { id: 'docBasementNote', x: 5.2, y: 0.55, z: 53.2, label: 'Torn note on the landing', docId: 'basementNote', wall: true, rotY: 0 });
  photoSubject(world, { id: 'photoStairs', x: 8, y: 0.4, z: 60, label: 'The service stairs', detail: 'The stairs are wet. It has not rained.' });

  /* ============================== GUEST FLOOR 2 ============================== */
  world.room({
    id: 'corridor2', name: 'GUEST CORRIDOR 2F', x: -3, z: 10, w: 6, d: 56, y: F2, h: 3.3,
    tex: 'wallpaper', floorTex: 'carpet', sides: ['n', 'e', 'w', 's'],
    doors: [
      { side: 'w', at: 17, width: 1.9, id: 'room201', label: 'Room 201' },
      { side: 'w', at: 31, width: 1.9, id: 'room203', label: 'Room 203' },
      { side: 'w', at: 45, width: 1.9, id: 'room205', label: 'Room 205 — Suite' },
      { side: 'w', at: 59, width: 1.9, id: 'room214', label: 'Room 214 — no record', locked: true, key: 'masterKey' },
      { side: 'e', at: 17, width: 1.9, id: 'room202', label: 'Room 202' },
      { side: 'e', at: 31, width: 1.9, id: 'room204', label: 'Room 204' },
      { side: 'e', at: 45, width: 1.9, id: 'room206', label: 'Room 206' },
      { side: 'e', at: 58, width: 1.4, id: 'serviceRoom', label: 'Housekeeping', locked: !explore, key: 'staffKey' },
      { side: 's', at: 0, width: 2.4, opening: true, header: 2.7 },
    ],
  });
  for (let z = 14; z <= 62; z += 8) {
    world.lamp({ x: 0, y: F2 + 3.0, z, w: 1.1, d: 0.34, color: 0xb9b0d4, intensity: 4.6, distance: 8, flicker: z === 30 ? 0.55 : 0.1 });
  }
  P.painting(world, -2.84, F2 + 2.0, 24, Math.PI / 2, 1.0, 0.8, 8);
  P.painting(world, 2.84, F2 + 2.0, 36, -Math.PI / 2, 1.0, 0.8, 9);
  P.painting(world, -2.84, F2 + 2.0, 50, Math.PI / 2, 1.0, 0.8, 2);
  for (const [z, label] of [[17, '201'], [31, '203'], [45, '205'], [59, '214']]) {
    sign(world, -2.86, F2 + 2.35, z, label, { w: 0.7, h: 0.26, color: label === '214' ? '#bf5563' : '#b9b4c6', size: 46, rotY: Math.PI / 2 });
  }
  for (const [z, label] of [[17, '202'], [31, '204'], [45, '206'], [58, 'HK']]) {
    sign(world, 2.86, F2 + 2.35, z, label, { w: 0.7, h: 0.26, color: '#b9b4c6', size: 46, rotY: -Math.PI / 2 });
  }
  // ice machine + corridor mirror
  const ice = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 0.7), world.solid(0x39434c, { metal: 0.4, rough: 0.4 }));
  ice.position.set(2.4, F2 + 0.9, 12); world.group.add(ice);
  world.addCollider(1.9, 2.9, F2, F2 + 1.8, 11.6, 12.4, { tag: 'ice' });
  sign(world, 2.4, F2 + 1.95, 12, 'ICE', { w: 0.5, h: 0.18, color: '#a9c4c0', size: 38, rotY: -Math.PI / 2 });
  const cm2 = P.mirror(world, -2.82, F2 + 1.0, 40, Math.PI / 2, 1.0, 1.7, 'corridor2Mirror');
  world.mirrors = world.mirrors || []; world.mirrors.push(cm2);
  mirrorSpot(world, { id: 'mirrorCorridor2', x: -2.75, y: F2 + 1.7, z: 40 });
  hideSpot(world, { id: 'hideIce', x: 2.2, y: F2, z: 13.2, label: 'Press into the ice alcove', kind: 'alcove' });
  pickup(world, { id: 'pickBattery206', x: 1.3, y: F2 + 0.8, z: 63.4, label: 'Torch battery', item: 'battery', qty: 1, shape: 'battery', color: 0x6a4f9c });
  docItem(world, { id: 'docNotic214', x: 2.93, y: F2 + 1.45, z: 56.4, label: 'Housekeeping notice — 214', docId: 'notice214', wall: true, rotY: -Math.PI / 2 });
  photoSubject(world, { id: 'photoCorridor2', x: 0, y: F2 + 1.7, z: 52, label: 'The guest corridor', detail: 'All the doors are closed. Behind one, a radio is playing.' });

  const roomDef = (id, name, x, z, w, d, sides, extraDoor) => {
    world.room({
      id, name, x, z, w, d, y: F2, h: 3.0, tex: 'wallpaper', floorTex: 'carpet',
      sides,
    });
    world.lamp({ x: x + w / 2, y: F2 + 2.7, z: z + d / 2, w: 1.0, d: 0.3, color: 0xb9b0d4, intensity: 3.8, distance: 7, flicker: 0.15 });
  };

  /* ----- 201 ----- */
  roomDef('r201', 'ROOM 201', -17, 10, 14, 14, ['n', 's', 'w']);
  bedBlock(world, -14.4, F2, 15.5, Math.PI / 2);
  P.nightstand(world, -16.2, F2, 13.6);
  P.dresser(world, -13.5, F2, 10.5);
  P.painting(world, -10, F2 + 1.9, 23.85, Math.PI, 1.1, 0.8, 3);
  P.floorLamp(world, -4.6, F2, 12.6);
  docItem(world, { id: 'docGuest201', x: -16.2, y: F2 + 0.62, z: 13.6, label: 'Note under the lamp', docId: 'guestNote201' });
  hideSpot(world, { id: 'hide201', x: -16.2, y: F2, z: 20.6, label: 'Hide in the wardrobe', kind: 'wardrobe' });
  P.wardrobe(world, -16.2, F2, 20.6, -Math.PI / 2);

  /* ----- 202 ----- */
  roomDef('r202', 'ROOM 202', 3, 10, 14, 14, ['n', 'e', 's']);
  bedBlock(world, 14.4, F2, 15.5, -Math.PI / 2);
  P.nightstand(world, 16.2, F2, 13.6);
  P.dresser(world, 13.5, F2, 10.5);
  P.painting(world, 10, F2 + 1.9, 23.85, Math.PI, 1.1, 0.8, 4);
  P.mirror(world, 16.85, F2 + 1.0, 16.4, -Math.PI / 2, 1.0, 1.7, 'r202mirror');
  pickup(world, { id: 'pickTape202', x: 16.2, y: F2 + 0.62, z: 13.6, label: 'Answering machine tape', item: 'tape', qty: 1, shape: 'card', color: 0xa48bd0 });
  pickup(world, { id: 'pickFilm202', x: 5.2, y: F2 + 0.02, z: 17.2, label: 'Film pack', item: 'film', qty: 2, shape: 'card', color: 0x63bdb0 });
  hideSpot(world, { id: 'hide202', x: 16.3, y: F2, z: 20.4, label: 'Hide in the wardrobe', kind: 'wardrobe' });
  P.wardrobe(world, 16.3, F2, 20.4, Math.PI / 2);

  /* ----- 203 ----- */
  roomDef('r203', 'ROOM 203 — MRS VOSS', -17, 24, 14, 14, ['w', 's']);
  bedBlock(world, -14.4, F2, 29.5, Math.PI / 2);
  P.nightstand(world, -16.2, F2, 27.6);
  P.dresser(world, -13.5, F2, 24.5);
  P.couch(world, -5.8, F2, 28.6, -Math.PI / 2, { w: 1.9 });
  P.table(world, -8.2, F2, 31.5, 1.2, 1.2);
  const vossMirror = P.mirror(world, -16.85, F2 + 1.0, 34.5, -Math.PI / 2, 1.1, 1.8, 'r203mirror');
  world.mirrors = world.mirrors || []; world.mirrors.push(vossMirror);
  mirrorSpot(world, { id: 'mirror203', x: -16.7, y: F2 + 1.8, z: 34.5 });
  npcVoss(world, -9.4, F2, 33.2);
  npcSpot(world, { id: 'npcVoss', x: -9.4, y: F2 + 1.2, z: 33.2, label: 'Speak to Mrs Voss', npcId: 'voss' });
  docItem(world, { id: 'docVossLetter', x: -16.2, y: F2 + 0.62, z: 27.6, label: 'Letter, unsent', docId: 'vossLetter' });
  pickup(world, { id: 'pickFilm203', x: -13.5, y: F2 + 0.92, z: 24.5, label: 'Film pack', item: 'film', qty: 2, shape: 'card', color: 0x63bdb0 });
  photoSubject(world, { id: 'photo203', x: -13, y: F2 + 1.6, z: 30, label: 'Mrs Voss\'s room', detail: 'Her reflection does not sit where she sits.' });

  /* ----- 204 ----- */
  roomDef('r204', 'ROOM 204 — ILYIN PARTY', 3, 24, 14, 14, ['e', 's']);
  bedBlock(world, 14.4, F2, 29.5, -Math.PI / 2);
  bedBlock(world, 7.4, F2, 35.4, 0);
  P.nightstand(world, 16.2, F2, 27.6);
  P.dresser(world, 13.5, F2, 24.5);
  P.crate(world, 5.4, F2, 26.2, 0.9, 0.2);
  P.crate(world, 8.6, F2, 36.2, 1.0, 0.5);
  docItem(world, { id: 'docIlyin', x: 5.4, y: F2 + 0.9, z: 26.2, label: 'Postcard, addressed to no one', docId: 'ilyinPostcard' });
  photoSubject(world, { id: 'photo204', x: 10, y: F2 + 1.6, z: 30, label: 'The Ilyin party\'s luggage', detail: 'Seven suitcases. Six guests are registered.' });
  hideSpot(world, { id: 'hide204', x: 16.2, y: F2, z: 36.2, label: 'Hide behind the trunks', kind: 'crates' });

  /* ----- 205 suite ----- */
  roomDef('r205', 'SUITE 205', -17, 38, 14, 14, ['w', 's']);
  bedBlock(world, -14.4, F2, 43.5, Math.PI / 2);
  P.nightstand(world, -16.2, F2, 41.6);
  P.dresser(world, -13.5, F2, 38.5);
  P.couch(world, -16.4, F2, 49.8, Math.PI / 2, { w: 1.9 });
  P.desk(world, -8.6, F2, 46.4, -Math.PI / 2, { papers: true });
  P.chair(world, -7.4, F2, 46.4, Math.PI / 2);
  P.plant(world, -5.4, F2, 48.8);
  P.painting(world, -12, F2 + 2.0, 51.85, Math.PI, 1.6, 1.0, 5);
  const safe = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.3), world.solid(0x3a3f48, { metal: 0.6, rough: 0.35 }));
  safe.position.set(-16.4, F2 + 1.2, 43.6); world.group.add(safe);
  keypadSpot(world, { id: 'safe205', x: -16.4, y: F2 + 1.25, z: 43.95, label: 'In-room safe — 4 digit code', code: '0812', flag: 'safe205Open', hint: 'The code is written on a card in this suite.' });
  docItem(world, { id: 'docSafeLetter', x: -8.8, y: F2 + 0.8, z: 46.2, label: 'Guest services card', docId: 'safeLetter' });
  world.addInteract({ id: 'pickMasterKey', kind: 'pickup', label: 'Master key — floor 2', pos: [-16.4, F2 + 1.2, 43.6], radius: 1.6, data: { item: 'masterKey', qty: 1 }, enabled: !!state.flags.safe205Open });

  /* ----- 206 ----- */
  roomDef('r206', 'ROOM 206', 3, 38, 14, 14, ['e', 's']);
  bedBlock(world, 14.4, F2, 43.5, -Math.PI / 2);
  P.nightstand(world, 16.2, F2, 41.6);
  P.dresser(world, 13.5, F2, 38.5);
  P.mirror(world, 16.85, F2 + 1.0, 46.8, -Math.PI / 2, 1.0, 1.7, 'r206mirror');
  P.wetFloorSign(world, 8.4, F2, 46.4, 0.2);
  docItem(world, { id: 'docRoom206', x: 5.4, y: F2 + 0.62, z: 40.2, label: 'Housekeeping checklist', docId: 'room206note' });
  hideSpot(world, { id: 'hide206', x: 16.4, y: F2, z: 48.4, label: 'Hide in the wardrobe', kind: 'wardrobe' });
  P.wardrobe(world, 16.4, F2, 48.4, Math.PI / 2);
  photoSubject(world, { id: 'photo206', x: 10, y: F2 + 1.6, z: 44, label: 'Suite 206, prepared', detail: 'The bed is made. There is a handprint in the headboard.' });

  /* ----- service / housekeeping ----- */
  world.room({
    id: 'hk', name: 'HOUSEKEEPING', x: 3, z: 52, w: 11, d: 12, y: F2, h: 3.0,
    tex: 'wallpaper', floorTex: 'carpetTeal', sides: ['n', 'e', 's'],
  });
  world.lamp({ x: 8, y: F2 + 2.7, z: 58, w: 1.4, d: 0.3, color: 0xa9bfb0, intensity: 3.2, distance: 7, flicker: 0.5 });
  P.shelf(world, 5, F2, 53.6, 0, { w: 3, h: 2.0, boxes: true });
  const hkCart = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.9, 0.6), world.solid(0x4a5058));
  hkCart.position.set(11.4, F2 + 0.45, 59); world.group.add(hkCart);
  hideSpot(world, { id: 'hideHK', x: 11.4, y: F2, z: 59, label: 'Hide behind the housekeeping cart', kind: 'cart' });
  pickup(world, { id: 'pickFuseHK', x: 5, y: F2 + 1.5, z: 53.6, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  docItem(world, { id: 'docLinenInvoice', x: 11.4, y: F2 + 0.95, z: 59, label: 'Linen invoice — 214', docId: 'linenInvoice' });
  photoSubject(world, { id: 'photoHK', x: 8, y: F2 + 1.6, z: 57, label: 'Housekeeping', detail: 'A uniform hangs here, still warm.' });

  /* ----- room 214 ----- */
  world.room({
    id: 'r214', name: 'ROOM 214', x: -17, z: 52, w: 14, d: 12, y: F2, h: 3.0,
    tex: 'wallpaperRed', floorTex: 'carpet', sides: ['n', 'w', 's'],
  });
  world.lamp({ x: -10, y: F2 + 2.7, z: 58, w: 0.5, d: 0.5, color: 0xbf9fb0, intensity: 2.6, distance: 7, flicker: 0.8 });
  bedBlock(world, -14.4, F2, 57.5, Math.PI / 2);
  P.nightstand(world, -16.2, F2, 55.8);
  clockWall(world, -16.8, F2 + 0.3, 58, Math.PI / 2);
  const cm214 = P.mirror(world, -16.85, F2 + 1.0, 53.8, Math.PI / 2, 1.0, 1.7, 'r214mirror');
  world.mirrors = world.mirrors || []; world.mirrors.push(cm214);
  mirrorSpot(world, { id: 'mirror214', x: -16.7, y: F2 + 1.8, z: 53.8 });
  docItem(world, { id: 'docRoom214', x: -16.2, y: F2 + 0.62, z: 55.8, label: 'Diary of a guest who never arrived', docId: 'room214Diary' });
  photoSubject(world, { id: 'photo214', x: -10, y: F2 + 1.8, z: 58, label: 'The clock wall', detail: 'Twelve clocks. Every one of them is wrong by the same four minutes.' });
  world.addLight(-10, F2 + 1.4, 57, 0x7a1e2a, 3, 8, { flicker: 0.5 });
  world.addInteract({
    id: 'room214Whisper', kind: 'inspect', label: 'Listen at the wall', pos: [-16.4, F2 + 1.4, 60.2], radius: 2.4,
    data: { event: 'whisper214' },
  });

  /* ============================== ELEVATOR 2F ============================== */
  world.room({
    id: 'elev2', name: 'LIFT LOBBY 2F', x: -2, z: 66, w: 4, d: 4, y: F2, h: 3.4,
    tex: 'marble', floorTex: 'marble', sides: ['e', 'w', 's'],
  });
  P.elevatorDoors(world, 0, F2, 70.0, Math.PI, '2F');
  world.lamp({ x: 0, y: F2 + 3.1, z: 68, w: 1.2, d: 0.3, color: 0xbfc0dc, intensity: 4, distance: 6, flicker: 0.1 });
  elevatorPanel(world, { id: 'elevPanel2', x: 1.8, y: F2 + 1.25, z: 67.9, floor: 2 });
  sign(world, 0, F2 + 3.0, 66.16, '2F', { w: 0.6, h: 0.26, color: '#8e93a6', size: 44, rotY: Math.PI });
  photoSubject(world, { id: 'photoLift', x: 0, y: F2 + 1.5, z: 68.2, label: 'The lift landing', detail: 'The floor indicator says B1. You are on the second floor.' });

  /* ============================== BASEMENT ============================== */
  world.room({
    id: 'boiler', name: 'BOILER ROOM B1', x: 3, z: 30, w: 19, d: 22, y: B1, h: 3.4,
    tex: 'concrete', floorTex: 'concrete', sides: ['n', 'e', 's', 'w'],
    doors: [
      { side: 's', at: 18, width: 2.0, opening: true, header: 2.4 },
      { side: 'w', at: 42, width: 1.7, id: 'secretDoor', label: 'A seam in the wall', hidden: true, locked: true },
    ],
  });
  world.lamp({ x: 7, y: B1 + 3.0, z: 36, w: 1.2, d: 0.3, color: 0x9fb0a8, intensity: 2.6, distance: 8, flicker: 0.6 });
  world.lamp({ x: 16, y: B1 + 3.0, z: 46, w: 1.2, d: 0.3, color: 0x9fb0a8, intensity: 2.2, distance: 8, flicker: 0.4 });
  P.boiler(world, 8, B1, 42);
  world.addLight(8, B1 + 1.2, 44, 0x7a1e2a, 4, 9, { flicker: 0.3 });
  P.pipes(world, 15, B1 + 3.0, 40, 18, 'z', { count: 3 });
  P.pipes(world, 10, B1 + 2.8, 32, 12, 'x', { count: 2 });
  P.breakerPanel(world, 20.2, B1 + 1.2, 35, -Math.PI / 2, 4);
  breakerSpot(world, { id: 'breakerBasement', x: 20.2, y: B1 + 1.6, z: 33.6, label: 'Basement distribution board', system: 'hotel' });
  P.crate(world, 5, B1, 33, 1.0, 0.2);
  P.crate(world, 16.6, B1, 31.4, 0.9, 0.4);
  P.crate(world, 15.8, B1, 32.0, 0.7, 0.1);
  P.barrel(world, 19.4, B1, 39.4, 0x3f4a4e);
  P.barrel(world, 19.4, B1, 40.6, 0x3a4442);
  P.desk(world, 6, B1, 30.8, Math.PI, { papers: true });
  pickup(world, { id: 'pickFuseBasement', x: 6, y: B1 + 0.8, z: 30.8, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  docItem(world, { id: 'docBoilerNote', x: 19.2, y: B1 + 1.4, z: 32.2, label: 'Boiler inspection sheet', docId: 'maintenanceLog2' });
  hideSpot(world, { id: 'hideBoiler', x: 4.4, y: B1, z: 39.6, label: 'Hide behind the boiler', kind: 'crates' });
  world.addInteract({ id: 'boilerValve', kind: 'valve', label: 'Boiler pressure valve', pos: [8, B1 + 1.3, 43.3], radius: 2.7, data: { flag: 'boilerFixed' } });
  photoSubject(world, { id: 'photoBoiler', x: 8, y: B1 + 1.4, z: 45, label: 'The boiler', detail: 'The pressure gauge is all the way past the red. The boiler is cold.' });
  // glyph plates
  const glyphMat = new THREE.MeshStandardMaterial({ color: 0x2a2430, emissive: 0x63bdb0, emissiveIntensity: 0.1 });
  const glyphs = [[8.4, 30.2, 0], [3.14, 36.5, Math.PI / 2], [21.86, 46.5, -Math.PI / 2]];
  glyphs.forEach(([gx, gz, rot], i) => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 6), glyphMat.clone());
    plate.rotation.z = Math.PI / 2; plate.rotation.y = rot;
    plate.position.set(gx, B1 + 1.3, gz);
    world.group.add(plate);
    glyphSpot(world, { id: 'glyph' + i, x: gx, y: B1 + 1.3, z: gz + (i === 0 ? 0.4 : 0), label: `Carved plate — ${i + 1} of 3`, index: i });
  });
  world.addLight(12, B1 + 2.2, 38, 0x47654c, 2, 9);

  /* ----- boiler room annex + hidden chamber ----- */
  world.room({
    id: 'b2', name: 'SERVICE TUNNEL', x: 14, z: 52, w: 8, d: 18, y: B1, h: 3.4,
    tex: 'concrete', floorTex: 'concrete', sides: ['e', 's'],
  });
  world.lamp({ x: 18, y: B1 + 3.0, z: 58, w: 1.0, d: 0.26, color: 0x9fb0a8, intensity: 1.8, distance: 7, flicker: 0.8 });
  P.pipes(world, 17.8, B1 + 2.8, 61, 12, 'z');
  P.crate(world, 20.4, B1, 56, 0.9, 0.3);
  P.crate(world, 20.4, B1, 64.6, 1.0, 0.2);
  docItem(world, { id: 'docTunnelNote', x: 15.2, y: B1 + 1.5, z: 66.2, label: 'Note taped to the tunnel wall', docId: 'basementNote2', wall: true, rotY: 0 });

  world.room({
    id: 'ward', name: 'THE WARD', x: -10, z: 34, w: 13, d: 16, y: B1, h: 3.6,
    tex: 'darkPanel', floorTex: 'dirt', sides: ['n', 's', 'w'], ceil: false,
  });
  world.setFog(0x05070d, 0.034);
  P.mirrorSigil(world, -3.4, B1, 42, 2.4);
  P.candleCluster(world, -8, B1, 36.5, 7);
  P.candleCluster(world, 1.4, B1, 47.5, 6);
  P.candleCluster(world, -6, B1, 48.5, 5);
  P.pillar(world, -7.4, B1, 38.4, 3.6, 0.42);
  P.pillar(world, 0.2, B1, 46.2, 3.6, 0.42);
  const altar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 1.2), world.solid(0x2c2430, { rough: 0.6 }));
  altar.position.set(-3.4, B1 + 0.5, 44.2); world.group.add(altar);
  world.addCollider(-4.5, -2.3, B1, B1 + 1.1, 43.6, 44.8, { tag: 'altar' });
  const altarTop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 1.4), world.solid(0x3a3038, { rough: 0.4 }));
  altarTop.position.set(-3.4, B1 + 1.05, 44.2); world.group.add(altarTop);
  pickup(world, { id: 'pickFloor3Key', x: -3.4, y: B1 + 1.1, z: 44.2, label: 'Third floor key — brass, unlabelled', item: 'floor3Key', qty: 1, shape: 'card', color: 0xbf5563 });
  docItem(world, { id: 'docWardLedger', x: -3.4, y: B1 + 1.12, z: 44.0, label: 'The ward ledger', docId: 'wardLedger' });
  photoSubject(world, { id: 'photoWard', x: -3.4, y: B1 + 1.6, z: 42, label: 'The ward', detail: 'A circle cut into the floor, and the names of everyone who checked in.' });
  world.addLight(-3.4, B1 + 2.4, 42, 0x6a4f9c, 5, 12, { flicker: 0.3 });
  hideSpot(world, { id: 'hideWard', x: -9, y: B1, z: 48, label: 'Hide in the dark alcove', kind: 'alcove' });

  /* ============================== FLOOR 3 ============================== */
  world.room({
    id: 'landing3', name: '3F LANDING', x: -3, z: 56, w: 6, d: 10, y: F3, h: 3.4,
    tex: 'wallpaperRed', floorTex: 'marble', sides: ['n', 'e', 'w', 's'],
    doors: [
      { side: 'n', at: 0, width: 2.2, opening: true, header: 2.5 },
      { side: 's', at: 0, width: 2.2, id: 'floor3Door', label: 'The Concierge suite', locked: true, key: 'floor3Key' },
    ],
  });
  world.lamp({ x: 0, y: F3 + 3.1, z: 60, w: 1.0, d: 0.3, color: 0xbfa9c8, intensity: 2.4, distance: 7, flicker: 0.6 });
  world.room({
    id: 'elev3', name: 'LIFT LOBBY 3F', x: -2, z: 52, w: 4, d: 4, y: F3, h: 3.4,
    tex: 'marble', floorTex: 'marble', sides: ['n', 'e', 'w'],
  });
  P.elevatorDoors(world, 0, F3, 52.0, 0, '3F');
  elevatorPanel(world, { id: 'elevPanel3', x: 1.8, y: F3 + 1.25, z: 54.2, floor: 3 });
  sign(world, 0, F3 + 3.0, 55.84, '3F — PRIVATE', { w: 1.8, h: 0.3, color: '#bf5563', size: 38, rotY: Math.PI / 2 });
  world.room({
    id: 'suite3', name: 'THE CONCIERGE', x: -12, z: 66, w: 24, d: 16, y: F3, h: 4.6,
    tex: 'wallpaperRed', floorTex: 'marble', sides: ['s', 'e', 'w'], ceil: true,
  });
  world.lamp({ x: -6, y: F3 + 4.2, z: 72, w: 1.4, d: 0.3, color: 0xbfa9c8, intensity: 3.2, distance: 8, flicker: 0.5 });
  world.lamp({ x: 6, y: F3 + 4.2, z: 78, w: 1.4, d: 0.3, color: 0xbfa9c8, intensity: 2.8, distance: 8, flicker: 0.35 });
  P.pillar(world, -9, F3, 70, 4.6, 0.5);
  P.pillar(world, 9, F3, 70, 4.6, 0.5);
  P.pillar(world, -9, F3, 79, 4.6, 0.5);
  P.pillar(world, 9, F3, 79, 4.6, 0.5);
  P.desk(world, 0, F3, 72.4, 0, { papers: true });
  P.chair(world, 0, F3, 71.2, Math.PI);
  for (let i = 0; i < 5; i++) {
    const m = P.mirror(world, -8 + i * 4, F3 + 1.1, 66.16, 0, 1.4, 2.6, 'suiteMirror' + i);
    m.fig.visible = true;
    m.fig.material.opacity = 0.08;
    world.mirrors = world.mirrors || []; world.mirrors.push(m);
  }
  P.mirrorSigil(world, 0, F3, 76.4, 3.2);
  P.candleCluster(world, -5, F3, 74.5, 9);
  P.candleCluster(world, 5, F3, 74.5, 9);
  world.addLight(0, F3 + 2.0, 76, 0x6a4f9c, 6, 14, { flicker: 0.4 });
  docItem(world, { id: 'docConfession', x: 0, y: F3 + 0.82, z: 72.2, label: 'The Concierge\'s confession', docId: 'confession' });
  world.addInteract({ id: 'finaleSeal', kind: 'finale', label: 'The ledger of names — seal it', pos: [-2.2, F3 + 1.2, 73.2], radius: 2.6, data: { choice: 'seal' } });
  world.addInteract({ id: 'finaleExpose', kind: 'finale', label: 'The telephone — call the press', pos: [2.6, F3 + 1.2, 72.2], radius: 2.6, data: { choice: 'expose' } });
  world.addInteract({ id: 'finaleLeave', kind: 'finale', label: 'The mirror — step through', pos: [0, F3 + 1.2, 78.2], radius: 2.6, data: { choice: 'leave' } });
  const phone = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.3), world.solid(0x1a1e24, { rough: 0.5 }));
  phone.position.set(2.6, F3 + 1.18, 72.2); world.group.add(phone);
  const phoneHandset = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.07), world.solid(0x24282e));
  phoneHandset.position.set(2.6, F3 + 1.25, 72.2); world.group.add(phoneHandset);
  photoSubject(world, { id: 'photoSuite', x: 0, y: F3 + 2.0, z: 74, label: 'The Concierge\'s suite', detail: 'Five mirrors. Five reflections. Only one of them is moving.' });

  /* ============================== NPCs / routes ============================== */
  world.entityRoutes = {
    concierge: [
      { x: 0, y: 0, z: 12 }, { x: 0, y: 0, z: 34 }, { x: 0, y: 0, z: 58 }, { x: -12, y: 0, z: 20 },
      { x: 0, y: 0, z: 22 }, { x: -6, y: 0, z: 4 }, { x: 7, y: 0, z: 4 }, { x: 12, y: 0, z: 44 },
    ],
    tenant: [
      { x: -12, y: F2, z: 30 }, { x: 0, y: F2, z: 22 }, { x: 10, y: F2, z: 41 },
      { x: 0, y: F2, z: 55 }, { x: -10, y: F2, z: 56 }, { x: 0, y: F2, z: 36 },
    ],
    chorus: [],
    warden: [],
  };
  world.cameras = [
    { id: 'lobby', name: 'CAM 01 — LOBBY', pos: [11.6, 4.6, 8.4], look: [-3, 1.2, 0] },
    { id: 'reception', name: 'CAM 02 — RECEPTION', pos: [-12.4, 3.0, 7.6], look: [-5, 1.1, 2.0] },
    { id: 'corridor', name: 'CAM 03 — GROUND CORRIDOR', pos: [0, 3.4, 12.6], look: [0, 1.2, 60] },
    { id: 'kitchen', name: 'CAM 04 — KITCHEN', pos: [-22.8, 3.2, 31.0], look: [-10, 1.0, 40] },
    { id: 'basement', name: 'CAM 05 — BOILER ROOM', pos: [4.0, B1 + 2.8, 31.2], look: [10, B1 + 1.0, 46] },
    { id: 'floor2', name: 'CAM 06 — 2F CORRIDOR', pos: [0, F2 + 2.9, 14.0], look: [0, F2 + 1.2, 58] },
  ];
  world.markers.elevator = new THREE.Vector3(0, 0, 68);
  world.setFog(0x05070d, 0.034);

  return {
    title: 'THE MERIDIAN HOTEL',
    subtitle: 'PROPERTY 07',
    spawn: { x: 0, y: 0.05, z: 5.5, yaw: Math.PI },
    cameras: world.cameras,
    elevators: {
      1: { x: 0, y: 0.05, z: 68, yaw: 0, name: 'Lift lobby — 1F' },
      2: { x: 0, y: F2 + 0.05, z: 68, yaw: 0, name: 'Lift lobby — 2F' },
      3: { x: 0, y: F3 + 0.05, z: 54, yaw: Math.PI, name: 'Lift lobby — 3F' },
    },
    basements: {},
  };
}
