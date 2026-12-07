import * as THREE from 'three';
import { C } from './builder.js';
import * as P from './props.js';
import { sign } from './props.js';
import {
  docItem, pickup, hideSpot, terminal, mirrorSpot, keypadSpot, breakerSpot, photoSubject,
} from './items.js';

const B = -5.0;

function storefront(world, x, z, w, rotY, name, opts = {}) {
  const g = new THREE.Group();
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0e1a24, metalness: 0.6, roughness: 0.18, transparent: true, opacity: 0.55,
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.5), glassMat);
  glass.position.y = 1.35; g.add(glass);
  const frameMat = world.solid(0x242b35, { metal: 0.5, rough: 0.35 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.12, 0.14), frameMat);
  top.position.y = 2.66; g.add(top);
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.7, 0.14), frameMat);
    post.position.set((w / 2) * s, 1.35, 0); g.add(post);
  }
  const mull = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.5, 0.08), frameMat);
  mull.position.set(0, 1.35, 0); g.add(mull);
  g.position.set(x, 0, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

function marquee(world, x, y, z, text, opts = {}) {
  const g = new THREE.Group();
  const { w = 8, h = 1.2, color = '#63bdb0', bg = 'rgba(14,32,32,.92)', rotY = 0 } = opts;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), world.solid(0x111a20, { metal: 0.4, rough: 0.5 }));
  g.add(panel);
  const s = sign(world, 0, 0, 0, text, { w: w * 0.92, h: h * 0.72, color, bg, size: 62, emissive: true, tracking: 4 });
  s.position.z = 0.1; g.add(s);
  g.position.set(x, y, z); g.rotation.y = rotY;
  world.group.add(g);
  world.addLight(x, y, z + 1, 0x2a7f74, 2.2, 6);
  return g;
}

function glassDisplay(world, x, z, rotY = 0) {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 1.8, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x22303c, metalness: 0.4, roughness: 0.15, transparent: true, opacity: 0.3 })
  );
  glass.position.y = 1.0; g.add(glass);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.12), world.solid(0x2a3038));
  frame.position.y = 1.92; g.add(frame);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.24, 0.7), world.solid(0x242830));
  plinth.position.y = 0.12; g.add(plinth);
  g.position.set(x, 0, z); g.rotation.y = rotY;
  world.group.add(g);
  return g;
}

export function buildMall(world, state) {
  world.setFog(0x04070c, 0.021);
  world.engine.hemi.intensity = 0.3;
  world.ambient.intensity = 0.26;
  world.engine.setExposure(1.0);
  const explore = state.mode === 'explore';
  const armed = !!state.flags.securityArmed;

  /* ============================== ATRIUM ============================== */
  world.room({
    id: 'atrium', name: 'ATRIUM', x: -24, z: -4, w: 48, d: 34, h: 9,
    tex: 'darkPanel', floorTex: 'shoppingTile', ceilingTex: 'ceiling', ceil: false,
    doors: [
      { side: 'n', at: 0, width: 6, id: 'mallEntrance', label: 'Boarded entrance', locked: true },
      { side: 's', at: 0, width: 16, opening: true, header: 6.4 },
      { side: 'w', at: 10, width: 5, opening: true, header: 4.4 },
      { side: 'w', at: 24, width: 5, opening: true, header: 4.4 },
      { side: 'e', at: 10, width: 5, opening: true, header: 4.4 },
      { side: 'e', at: 24, width: 5, opening: true, header: 4.4 },
    ],
  });
  // skylight / ceiling
  const skyMat = new THREE.MeshStandardMaterial({ color: 0x0a1626, emissive: 0x1b2f4e, emissiveIntensity: 0.7, transparent: true, opacity: 0.9 });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), skyMat);
  sky.rotation.x = Math.PI / 2; sky.position.set(0, 9.02, 13);
  world.group.add(sky);
  for (let i = 0; i < 7; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.35, 9, 0.35), world.solid(0x1a2028, { metal: 0.3 }));
    beam.position.set(-14 + i * 4.7, 4.5, 13); world.group.add(beam);
  }
  const moon = new THREE.Mesh(
    new THREE.CylinderGeometry(7, 13, 9, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x2a4a68, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false })
  );
  moon.position.set(-2, 4.4, 13); world.group.add(moon);
  world.addLight(-2, 7.4, 13, 0x3f6388, 9, 26);
  for (const [x, z] of [[-18, -1], [18, -1], [-18, 27], [18, 27], [0, 6], [0, 23]]) {
    world.lamp({ x, y: 8.4, z, w: 1.8, d: 0.4, color: 0xa9b8cc, intensity: 5.5, distance: 15, flicker: 0.12 });
  }
  P.fountain(world, 0, 0, 12);
  P.escalator(world, -13, 0, 20, 0, true);
  P.escalator(world, 13, 0, 20, Math.PI, false);
  P.bench(world, -7, 0, 6, 0);
  P.bench(world, 7, 0, 6, 0);
  P.bench(world, -7, 0, 26, Math.PI);
  P.bench(world, 7, 0, 26, Math.PI);
  P.plant(world, -10, 0, 2, 1.5);
  P.plant(world, 10, 0, 2, 1.5);
  P.plant(world, -19, 0, 29, 1.4);
  P.plant(world, 19, 0, 29, 1.4);
  P.pillar(world, -20, 0, 14, 9, 0.55);
  P.pillar(world, 20, 0, 14, 9, 0.55);
  P.pillar(world, -20, 0, 4, 9, 0.55);
  P.pillar(world, 20, 0, 4, 9, 0.55);
  for (let i = 0; i < 4; i++) {
    const m = P.mannequin(world, -6 + i * 4, 0, 30.4, Math.PI + i * 0.2, { color: 0x8f8aa0 });
    world.chorusProps = world.chorusProps || [];
    world.chorusProps.push({ obj: m, base: m.position.clone(), kind: 'mannequin' });
  }
  // abandoned kiosk
  const kiosk = new THREE.Group();
  kiosk.add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.1, 1.8), world.solid(0x2a303a, { rough: 0.6 })));
  const kioskTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.1, 2.0), world.solid(0x3a414c));
  kioskTop.position.y = 0.6; kiosk.add(kioskTop);
  kiosk.position.set(-8, 0.45, 17);
  world.group.add(kiosk);
  world.addCollider(-9.7, -6.3, 0, 1.1, 16.1, 17.9, { tag: 'kiosk' });
  const cash = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.22, 0.4), world.solid(0x1a1e24));
  cash.position.set(-8.8, 1.1, 17); world.group.add(cash);
  sign(world, 0, 7.0, -3.84, 'MERIDIAN GALLERIA', { w: 10, h: 1.2, color: '#c3c6d8', size: 74, rotY: Math.PI, emissive: true });
  sign(world, 0, 6.0, -3.84, 'LEVEL 1   ·   WEST / EAST WINGS   ·   FOOD HALL   ·   CINEMA', { w: 12, h: 0.5, color: '#6f8098', size: 30, rotY: Math.PI });
  marquee(world, -9, 4.6, 29.85, 'WEST WING', { w: 5, h: 0.8, color: '#8f7fc0', rotY: Math.PI });
  marquee(world, 9, 4.6, 29.85, 'EAST WING', { w: 5, h: 0.8, color: '#63bdb0', rotY: Math.PI });
  marquee(world, 0, 4.9, 29.85, 'FOOD HALL', { w: 6, h: 0.9, color: '#a9c4b0', rotY: Math.PI });
  for (const [x, z, ry] of [[-23.5, 14, Math.PI / 2], [23.5, 14, -Math.PI / 2], [0, 29.5, Math.PI]]) {
    P.cctv(world, x, 3.8, z, ry);
  }
  const dir = new THREE.Group();
  dir.add(new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.2, 1.9), world.solid(0x1a1f27)));
  const dirSign = sign(world, 0, 0, 0, 'DIRECTORY', { w: 1.5, h: 0.3, color: '#96a2b8', size: 38 });
  dirSign.position.set(0.08, 1.2, 0); dirSign.rotation.y = Math.PI / 2; dir.add(dirSign);
  dir.position.set(6.5, 1.6, 4);
  world.group.add(dir);
  world.addCollider(6.3, 6.7, 0, 3.2, 3.0, 5.0, { tag: 'directory' });
  docItem(world, { id: 'docMallNews', x: -7.4, y: 1.12, z: 16.8, label: 'Newspaper, folded', docId: 'mallNews' });
  photoSubject(world, { id: 'photoAtrium', x: 0, y: 2.4, z: 14, label: 'The atrium', detail: 'The fountain is dry. The water on the floor is not from the fountain.' });
  hideSpot(world, { id: 'hideKiosk', x: -8, y: 0, z: 18.6, label: 'Hide behind the kiosk', kind: 'kiosk' });
  world.addInteract({ id: 'atriumWhisper', kind: 'inspect', label: 'Listen to the fountain', pos: [0, 1.0, 14.1], radius: 2.6, data: { event: 'chorusFountain' } });

  /* ============================== WEST WING ============================== */
  world.room({
    id: 'westWing', name: 'WEST WING', x: -36, z: 4, w: 12, d: 24, h: 4.6,
    tex: 'darkPanel', floorTex: 'shoppingTile', sides: ['n', 's', 'w'],
    doors: [
      { side: 'w', at: 7, width: 2.4, id: 'shopW1', label: 'Halcyon Home' },
      { side: 'w', at: 16, width: 2.4, id: 'shopW2', label: 'Ninth & Thread' },
      { side: 'w', at: 26, width: 2.0, id: 'shopW3', label: 'Unit W3 — sealed', locked: true, code: '0203' },
    ],
  });
  for (const z of [8, 16, 24]) {
    world.lamp({ x: -30, y: 4.2, z, w: 1.4, d: 0.34, color: 0xa9b8cc, intensity: 4.2, distance: 9, flicker: z === 16 ? 0.5 : 0.1 });
  }
  marquee(world, -30, 3.4, 4.15, 'WEST WING · LEVEL 1', { w: 6, h: 0.6, color: '#8f7fc0', bg: 'rgba(20,16,32,.9)' });
  P.bench(world, -30, 0, 20, Math.PI / 2);
  P.plant(world, -34, 0, 6);
  P.cctv(world, -25.2, 3.6, 26, -Math.PI / 2);
  photoSubject(world, { id: 'photoWestWing', x: -30, y: 1.8, z: 12, label: 'The west wing', detail: 'Three shopfronts. Only two have doors.' });

  /* ----- W1 Halcyon Home ----- */
  world.room({
    id: 'w1', name: 'HALCYON HOME', x: -48, z: 4, w: 12, d: 7, h: 3.8,
    tex: 'wallpaper', floorTex: 'wood', sides: ['n', 's', 'w'],
  });
  storefront(world, -36.1, 7, 5.6, -Math.PI / 2, 'HALCYON');
  sign(world, -36.06, 2.55, 7, 'HALCYON HOME', { w: 3.4, h: 0.5, color: '#a9b8cc', size: 44, rotY: Math.PI / 2 });
  world.lamp({ x: -42, y: 3.5, z: 7.5, w: 3.4, d: 0.4, color: 0xb9c4d8, intensity: 4.0, distance: 9, flicker: 0.25 });
  P.shelf(world, -47, 0, 5.4, Math.PI / 2, { w: 2.4, h: 2.0, boxes: true });
  P.shelf(world, -47, 0, 8.4, Math.PI / 2, { w: 2.4, h: 2.0, boxes: true });
  P.couch(world, -39, 0, 9.4, Math.PI, { w: 2.0 });
  P.table(world, -38.6, 0, 6.4, 1.2, 1.2);
  glassDisplay(world, -33.9, 5.0, 0);
  docItem(world, { id: 'docHalcyon', x: -38.6, y: 0.79, z: 6.4, label: 'Stock ledger — Halcyon Home', docId: 'halcyonLedger' });
  world.addInteract({ id: 'inspectW1', kind: 'inspect', label: 'Inspect Halcyon Home', pos: [-41, 1.4, 8.4], radius: 3.2, data: { event: 'inspectStore', store: 'Halcyon Home' } });
  hideSpot(world, { id: 'hideW1', x: -39, y: 0, z: 9.4, label: 'Hide behind the sofa', kind: 'couch' });
  photoSubject(world, { id: 'photoW1', x: -41, y: 1.6, z: 7, label: 'Halcyon Home', detail: 'Every clock in the store is stopped at the same minute.' });

  /* ----- W2 Ninth & Thread ----- */
  world.room({
    id: 'w2', name: 'NINTH & THREAD', x: -48, z: 12, w: 12, d: 8, h: 3.8,
    tex: 'wallpaperRed', floorTex: 'wood', sides: ['n', 's', 'w'],
  });
  storefront(world, -36.1, 16, 6.0, -Math.PI / 2, 'NINTH');
  sign(world, -36.06, 2.55, 16, 'NINTH & THREAD', { w: 3.6, h: 0.5, color: '#c3b6d8', size: 42, rotY: Math.PI / 2 });
  world.lamp({ x: -42, y: 3.5, z: 16, w: 3.0, d: 0.4, color: 0xc0b0cc, intensity: 3.2, distance: 8, flicker: 0.55 });
  for (let i = 0; i < 3; i++) {
    const man = P.mannequin(world, -42 + i * 2.2, 0, 17.4, -0.4 + i * 0.2, { color: 0x9a8f9e, headTilt: 0.2 });
    world.chorusProps = world.chorusProps || [];
    world.chorusProps.push({ obj: man, base: man.position.clone(), kind: 'mannequin' });
  }
  P.shelf(world, -47, 0, 14.5, Math.PI / 2, { w: 2.0, h: 2.0, boxes: false });
  const rack = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 6), world.solid(0x4a4a52, { metal: 0.6 }));
    bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.6 - i * 0.2, -1 + i); rack.add(bar);
    for (let j = 0; j < 5; j++) {
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.7, 0.04), world.solid([0x3a3040, 0x384a44, 0x4a2f38][i]));
      cloth.position.set(-1 + j * 0.5, 1.2 - i * 0.2, -1 + i); rack.add(cloth);
    }
  }
  rack.position.set(-38.6, 0, 14);
  world.group.add(rack);
  world.addCollider(-41, -36.2, 0, 1.7, 13, 15);
  docItem(world, { id: 'docNinth', x: -44.6, y: 1.62, z: 15.2, label: 'Fitting room log', docId: 'ninthLog', wall: true, rotY: Math.PI / 2 });
  world.addInteract({ id: 'inspectW2', kind: 'inspect', label: 'Inspect Ninth & Thread', pos: [-41, 1.4, 16], radius: 3.2, data: { event: 'inspectStore', store: 'Ninth & Thread' } });
  hideSpot(world, { id: 'hideW2', x: -38, y: 0, z: 18.4, label: 'Hide among the clothes', kind: 'rack' });
  photoSubject(world, { id: 'photoW2', x: -42, y: 1.6, z: 16, label: 'Ninth & Thread', detail: 'The mannequins are arranged to face the door you came in.' });

  /* ----- W3 / hidden unit ----- */
  world.room({
    id: 'w3', name: 'UNIT W3', x: -48, z: 21, w: 12, d: 7, h: 3.0,
    tex: 'darkPanel', floorTex: 'dirt', sides: ['n', 's'],
  });
  world.lamp({ x: -42, y: 2.7, z: 24.5, w: 0.8, d: 0.3, color: 0x9fb0a8, intensity: 1.2, distance: 6, flicker: 0.85 });
  sign(world, -41.8, 2.6, 21.15, 'UNIT W3 — NOT ON PLAN', { w: 2.4, h: 0.3, color: '#bf5563', size: 32, rotY: 0 });
  for (let i = 0; i < 4; i++) P.mannequin(world, -46 + i * 2.4, 0, 26.4, Math.PI - 0.2, { color: 0x8d8494 });
  P.paperStack(world, -44.2, 0.02, 23.2);
  photoSubject(world, { id: 'photoW3', x: -42, y: 1.8, z: 24.5, label: 'The unit with no door', detail: 'Four mannequins, all facing the back wall. None of them are on the plan.' });
  world.addInteract({ id: 'w3BackWall', kind: 'inspect', label: 'Push the back wall', pos: [-47.5, 1.4, 25], radius: 2.8, data: { event: 'openHiddenUnit' } });

  /* ============================== EAST WING ============================== */
  world.room({
    id: 'eastWing', name: 'EAST WING', x: 24, z: 4, w: 12, d: 24, h: 4.6,
    tex: 'darkPanel', floorTex: 'shoppingTile', sides: ['n', 's', 'e'],
    doors: [
      { side: 'e', at: 7, width: 2.4, id: 'shopE1', label: 'Cobalt Optics' },
      { side: 'e', at: 16, width: 2.4, id: 'shopE2', label: 'Vantage Athletic' },
      { side: 'e', at: 25, width: 2.4, id: 'arcadeDoor', label: 'The Arcade' },
    ],
  });
  for (const z of [8, 16, 25]) {
    world.lamp({ x: 30, y: 4.2, z, w: 1.4, d: 0.34, color: 0xa9b8cc, intensity: 4.2, distance: 9, flicker: z === 25 ? 0.35 : 0.1 });
  }
  marquee(world, 30, 3.4, 4.15, 'EAST WING · LEVEL 1', { w: 6, h: 0.6, color: '#63bdb0', bg: 'rgba(12,28,28,.9)' });
  P.bench(world, 30, 0, 12, -Math.PI / 2);
  P.vendingMachine(world, 34.4, 0, 6.2, -Math.PI / 2);
  P.cctv(world, 25.2, 3.6, 26, Math.PI / 2);
  photoSubject(world, { id: 'photoEastWing', x: 30, y: 1.8, z: 12, label: 'The east wing', detail: 'The arcade is lit. It has been closed for nine years.' });

  /* ----- E1 Cobalt Optics ----- */
  world.room({
    id: 'e1', name: 'COBALT OPTICS', x: 36, z: 4, w: 12, d: 7, h: 3.8,
    tex: 'darkPanel', floorTex: 'shoppingTile', sides: ['n', 's', 'e'],
  });
  storefront(world, 36.1, 7, 5.6, Math.PI / 2, 'COBALT');
  sign(world, 36.06, 2.55, 7, 'COBALT OPTICS', { w: 3.4, h: 0.5, color: '#63bdb0', size: 44, rotY: -Math.PI / 2 });
  world.lamp({ x: 42, y: 3.5, z: 7.5, w: 3.4, d: 0.4, color: 0xa9c4c0, intensity: 3.6, distance: 9, flicker: 0.4 });
  for (let i = 0; i < 3; i++) {
    const counter = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.95, 2.2), world.solid(0x2c3440, { metal: 0.3 }));
    counter.position.set(39 + i * 0.9, 0.48, 5.6); world.group.add(counter);
    for (let j = 0; j < 3; j++) {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 12), world.solid(0x0d1420, { metal: 0.8, rough: 0.15 }));
      lens.position.set(39 + i * 0.9, 1.0, 4.9 + j * 0.6); world.group.add(lens);
    }
  }
  world.addCollider(38.5, 41.8, 0, 1.0, 4.4, 6.8);
  docItem(world, { id: 'docCobalt', x: 44.8, y: 1.4, z: 8.4, label: 'Prescription order', docId: 'cobaltOrder' });
  hideSpot(world, { id: 'hideE1', x: 45.6, y: 0, z: 5.2, label: 'Hide behind the display', kind: 'crates' });
  world.addInteract({ id: 'inspectE1', kind: 'inspect', label: 'Inspect Cobalt Optics', pos: [42, 1.4, 7.8], radius: 3.2, data: { event: 'inspectStore', store: 'Cobalt Optics' } });
  photoSubject(world, { id: 'photoE1', x: 42, y: 1.6, z: 7, label: 'Cobalt Optics', detail: 'Every pair of glasses has been cleaned. Recently.' });

  /* ----- E2 Vantage ----- */
  world.room({
    id: 'e2', name: 'VANTAGE ATHLETIC', x: 36, z: 12, w: 12, d: 8, h: 3.8,
    tex: 'wallpaper', floorTex: 'shoppingTile', sides: ['n', 's', 'e'],
  });
  storefront(world, 36.1, 16, 6.0, Math.PI / 2, 'VANTAGE');
  sign(world, 36.06, 2.55, 16, 'VANTAGE ATHLETIC', { w: 3.8, h: 0.5, color: '#a9b8cc', size: 40, rotY: -Math.PI / 2 });
  world.lamp({ x: 42, y: 3.5, z: 16, w: 3.2, d: 0.4, color: 0xb9c4d8, intensity: 3.0, distance: 8, flicker: 0.6 });
  for (let i = 0; i < 3; i++) P.mannequin(world, 41 + i * 2.0, 0, 17.6, Math.PI, { color: 0x8b8fa4 });
  P.bench(world, 44.4, 0, 14.4, Math.PI / 2);
  docItem(world, { id: 'docVantage', x: 44.4, y: 0.56, z: 14.4, label: 'Closing checklist', docId: 'vantageLog' });
  world.addInteract({ id: 'inspectE2', kind: 'inspect', label: 'Inspect Vantage Athletic', pos: [42, 1.4, 16], radius: 3.2, data: { event: 'inspectStore', store: 'Vantage Athletic' } });
  hideSpot(world, { id: 'hideE2', x: 45.8, y: 0, z: 18.2, label: 'Hide under the rail', kind: 'rack' });
  pickup(world, { id: 'pickFuseE2', x: 44.4, y: 0.8, z: 14.4, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  photoSubject(world, { id: 'photoE2', x: 42, y: 1.6, z: 16, label: 'Vantage Athletic', detail: 'A shoeprint in the dust leads into the wall.' });

  /* ============================== ARCADE ============================== */
  world.room({
    id: 'arcade', name: 'THE ARCADE', x: 36, z: 21, w: 12, d: 12, h: 5.0,
    tex: 'darkPanel', floorTex: 'carpetTeal', sides: ['n', 's', 'e'],
  });
  world.addBox({ x: 36, z: 30.5, w: 0.24, d: 5, y: 0, h: 5, mat: world.solid(0x1a1f27), collide: true, name: 'arcadeWall' });
  world.lamp({ x: 40, y: 4.6, z: 24, w: 2.0, d: 0.34, color: 0x8f6fc4, intensity: 3.2, distance: 9, flicker: 0.6 });
  world.lamp({ x: 44, y: 4.6, z: 29, w: 2.0, d: 0.34, color: 0x2a7f74, intensity: 2.8, distance: 9, flicker: 0.4 });
  for (let i = 0; i < 6; i++) {
    P.arcadeCabinet(world, 38, 0, 22.6 + i * 1.4, Math.PI / 2, i);
    if (i < 5) P.arcadeCabinet(world, 46, 0, 22.8 + i * 1.4, -Math.PI / 2, i + 1);
  }
  world.addCollider(37.5, 38.5, 0, 1.8, 21.8, 30.6);
  world.addCollider(45.5, 46.5, 0, 1.8, 22.0, 30.3);
  marquee(world, 41, 3.9, 21.15, 'THE ARCADE', { w: 4.6, h: 0.7, color: '#a48bd0', bg: 'rgba(24,16,40,.94)' });
  marquee(world, 41, 3.2, 32.9, 'TOKENS SOLD OUT', { w: 4.0, h: 0.5, color: '#bf5563', bg: 'rgba(30,12,20,.94)', rotY: Math.PI });
  const crane = new THREE.Group();
  crane.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.0, 1.2), world.solid(0x2a3040, { metal: 0.3 })));
  const craneGlass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 1.1), new THREE.MeshStandardMaterial({ color: 0x2a4450, transparent: true, opacity: 0.25, metalness: 0.3, roughness: 0.15 }));
  craneGlass.position.y = 0.4; crane.add(craneGlass);
  const claw = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 6), world.solid(0x7a8090, { metal: 0.8 }));
  claw.position.y = 0.7; crane.add(claw);
  crane.position.set(41.5, 1.05, 30.6);
  world.group.add(crane);
  world.addCollider(40.7, 42.3, 0, 2.1, 30.0, 31.2);
  pickup(world, { id: 'pickFuseArcade', x: 41.6, y: 0.36, z: 30.6, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  docItem(world, { id: 'docArcade', x: 43.4, y: 1.1, z: 27.2, label: 'Token tray note', docId: 'arcadeNote' });
  breakerSpot(world, { id: 'breakerArcade', x: 36.7, y: 1.7, z: 32.4, label: 'Arcade distribution board', system: 'mall', flag: 'arcadePower' });
  P.breakerPanel(world, 36.4, 1.2, 32.0, Math.PI / 2, 2);
  photoSubject(world, { id: 'photoArcade', x: 41, y: 1.8, z: 26.6, label: 'The arcade', detail: 'Every cabinet is on. Every score belongs to the same three initials.' });
  hideSpot(world, { id: 'hideArcade', x: 45.2, y: 0, z: 31.4, label: 'Hide behind the cabinets', kind: 'crates' });

  /* ============================== FOOD COURT ============================== */
  world.room({
    id: 'foodCourt', name: 'FOOD HALL', x: -20, z: 30, w: 34, d: 16, h: 6.5,
    tex: 'darkPanel', floorTex: 'shoppingTile', sides: ['s', 'w', 'e'],
    doors: [
      { side: 'w', at: 34, width: 2.6, id: 'cinemaDoor', label: 'Cinema' },
      { side: 'e', at: 35, width: 2.2, id: 'toServiceDoor', label: 'Service corridor' },
      { side: 'e', at: 42, width: 2.0, id: 'toServiceDoor2', label: 'Service corridor — staff' },
    ],
  });
  world.lamp({ x: -10, y: 6.1, z: 36, w: 3, d: 0.4, color: 0xa9b8cc, intensity: 4.2, distance: 12, flicker: 0.2 });
  world.lamp({ x: 4, y: 6.1, z: 42, w: 3, d: 0.4, color: 0xa9b8cc, intensity: 3.8, distance: 12, flicker: 0.45 });
  for (let i = 0; i < 3; i++) {
    P.foodCourtTable(world, -12 + i * 5, 0, 36, 0);
    P.foodCourtTable(world, -12 + i * 5, 0, 41.5, 0);
  }
  // closed stalls along the south wall
  for (let i = 0; i < 4; i++) {
    const stall = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.2, 1.4), world.solid(0x2c3038, { metal: 0.3, rough: 0.5 }));
    body.position.y = 0.6; stall.add(body);
    const counter = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 1.6), world.solid(0x3a4048, { metal: 0.5 }));
    counter.position.y = 1.24; stall.add(counter);
    const back = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 0.12), world.solid(0x1a1f27));
    back.position.set(0, 1.2, -0.85); stall.add(back);
    stall.position.set(-14 + i * 7, 0, 44.6);
    world.group.add(stall);
    world.addCollider(-16.9 + i * 7, -11.1 + i * 7, 0, 1.3, 43.6, 45.4, { tag: 'stall' });
    for (let j = 0; j < 3; j++) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0x2a3038, emissive: 0x6a4f9c, emissiveIntensity: 0.1 }));
      lamp.position.set(-1 + j, 2.3, 0); stall.add(lamp);
    }
  }
  sign(world, -14, 2.9, 44.4, 'BURGER · NOODLE · COFFEE · CLOSED', { w: 8, h: 0.5, color: '#7f879e', size: 30, rotY: 0 });
  marquee(world, -3, 5.6, 30.15, 'FOOD HALL', { w: 6, h: 0.8, color: '#a9c4b0', bg: 'rgba(12,30,26,.9)' });
  P.vendingMachine(world, 12.4, 0, 38, -Math.PI / 2);
  P.vendingMachine(world, 12.4, 0, 40, -Math.PI / 2);
  P.plant(world, -18.4, 0, 32);
  P.plant(world, 12.4, 0, 32);
  for (let i = 0; i < 4; i++) {
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 10), world.solid(0x4a4a52, { metal: 0.4 }));
    tray.position.set(-12 + (i % 2) * 5, 0.79, 36 + Math.floor(i / 2) * 5.5); world.group.add(tray);
  }
  photoSubject(world, { id: 'photoFood', x: -4, y: 1.6, z: 38, label: 'The food hall', detail: 'One tray is still warm.' });
  hideSpot(world, { id: 'hideFoodStall', x: -3, y: 0, z: 45.6, label: 'Hide under the counter', kind: 'stall' });
  docItem(world, { id: 'docFood', x: -11.8, y: 0.79, z: 41.5, label: 'Receipt, 02:11', docId: 'foodReceipt' });
  world.addInteract({ id: 'chorusSpeakers', kind: 'inspect', label: 'The ceiling speakers', pos: [0, 5.4, 38], radius: 3.2, data: { event: 'chorusSpeakers' } });

  /* ============================== CINEMA ============================== */
  world.room({
    id: 'cinema', name: 'CINEMA', x: -36, z: 30, w: 16, d: 20, h: 6.0,
    tex: 'wallpaperRed', floorTex: 'carpetTeal', sides: ['n', 'w', 's'],
  });
  world.addBox({ x: -20, z: 48, w: 0.24, d: 4, y: 0, h: 6, mat: world.solid(0x241c26), collide: true, name: 'cinemaWall' });
  marquee(world, -28, 3.6, 30.15, 'MERIDIAN CINEMA', { w: 8, h: 1.0, color: '#bfa9c8', bg: 'rgba(28,14,24,.94)' });
  world.lamp({ x: -28, y: 5.6, z: 33, w: 2, d: 0.4, color: 0xc0a8c8, intensity: 3.0, distance: 10, flicker: 0.35 });
  // ticket counter
  const ticket = new THREE.Group();
  ticket.add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.15, 0.9), world.solid(0x3a2a32, { rough: 0.5 })));
  const tTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 1.1), world.solid(0x2a222a));
  tTop.position.y = 0.6; ticket.add(tTop);
  ticket.position.set(-30, 0.55, 33.4);
  world.group.add(ticket);
  world.addCollider(-31.7, -28.3, 0, 1.15, 32.9, 33.9, { tag: 'ticket' });
  sign(world, -30, 1.75, 30.2, 'TICKETS', { w: 1.4, h: 0.3, color: '#a48bd0', size: 40 });
  // internal screening rooms
  world.wallZGaps(38, -36, -20, [{ at: -32, width: 1.8 }, { at: -24, width: 1.8 }], { y: 0, h: 5, tex: 'wallpaperRed' });
  world.wallX(-28.2, 38, 49, { y: 0, h: 5, tex: 'wallpaperRed' });
  for (const cx of [-32, -24]) {
    marquee(world, cx, 2.5, 38.15, cx < -28 ? 'SCREEN A' : 'SCREEN B', { w: 2.2, h: 0.4, color: '#9aa0b2', bg: 'rgba(10,14,20,.9)' });
  }
  for (let s = 0; s < 2; s++) {
    const bx = s === 0 ? -33.6 : -25.4;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      P.cinemaSeat(world, bx + c * 0.85, 0, 40.5 + r * 1.5, Math.PI);
    }
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.4), new THREE.MeshStandardMaterial({ color: 0x0a0f16, emissive: s === 0 ? 0x24404a : 0x2a1c2c, emissiveIntensity: 0.5 }));
    screen.position.set(bx + 0.9, 2.6, 49.0);
    screen.rotation.y = Math.PI;
    world.group.add(screen);
    world.addLight(bx + 0.9, 2.2, 47, s === 0 ? 0x2a4a56 : 0x3a2438, 3, 8, { flicker: 0.3 });
  }
  // projector booth door + panel
  const projectorBooth = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 1.4), world.solid(0x241c26));
  projectorBooth.position.set(-36.05, 1.1, 46); world.group.add(projectorBooth);
  docItem(world, { id: 'docProjection', x: -35.8, y: 1.4, z: 46, label: 'Projectionist log', docId: 'projectionLog', wall: true, rotY: Math.PI / 2 });
  breakerSpot(world, { id: 'breakerCinema', x: -35.8, y: 1.2, z: 43.4, label: 'Cinema distribution board', system: 'mall', flag: 'cinemaPower' });
  P.breakerPanel(world, -35.85, 0.6, 43.4, Math.PI / 2, 2);
  pickup(world, { id: 'pickFilmCinema', x: -30, y: 0.62, z: 33.4, label: 'Film canister', item: 'film', qty: 2, shape: 'card', color: 0x63bdb0 });
  pickup(world, { id: 'pickTapeCinema', x: -32, y: 0.02, z: 44.4, label: 'Reel — UNLABELLED', item: 'tape', qty: 1, shape: 'card', color: 0xa48bd0 });
  world.addInteract({ id: 'inspectCinema', kind: 'inspect', label: 'Inspect the cinema', pos: [-28, 1.4, 34], radius: 3.4, data: { event: 'inspectStore', store: 'Cinema' } });
  photoSubject(world, { id: 'photoCinema', x: -32, y: 1.8, z: 42, label: 'Screen A', detail: 'The screen is showing the auditorium you are standing in.' });
  hideSpot(world, { id: 'hideCinema', x: -21, y: 0, z: 46, label: 'Hide behind the curtain', kind: 'curtain' });
  P.mirror(world, -35.8, 1.1, 31.6, Math.PI / 2, 1.1, 1.8, 'cinemaMirror');
  mirrorSpot(world, { id: 'mirrorCinema', x: -35.6, y: 1.8, z: 31.6 });

  /* ============================== SERVICE CORRIDOR / RESTROOMS ============================== */
  world.room({
    id: 'service', name: 'SERVICE CORRIDOR', x: 14, z: 30, w: 8, d: 16, h: 3.2,
    tex: 'concrete', floorTex: 'concrete', sides: ['n', 'e', 's'],
    doors: [
      { side: 'e', at: 37, width: 1.6, id: 'restroomDoor', label: 'Restrooms' },
      { side: 's', at: 18, width: 1.8, id: 'maintMallDoor', label: 'Maintenance' },
    ],
  });
  world.lamp({ x: 18, y: 2.9, z: 33, w: 1.0, d: 0.26, color: 0x9fb0a8, intensity: 1.8, distance: 7, flicker: 0.6 });
  P.pipes(world, 21.4, 2.6, 38, 14, 'z');
  P.wetFloorSign(world, 16.2, 0, 33.4, 0.1);
  hideSpot(world, { id: 'hideService', x: 20.6, y: 0, z: 34.4, label: 'Hide in the service alcove', kind: 'alcove' });
  photoSubject(world, { id: 'photoService', x: 18, y: 1.6, z: 36, label: 'The service corridor', detail: 'A staff door, painted shut. Fresh fingerprints on the handle.' });

  world.room({
    id: 'restrooms', name: 'RESTROOMS', x: 22, z: 32, w: 10, d: 10, h: 3.3,
    tex: 'tile', floorTex: 'tile', sides: ['n', 's', 'e'],
  });
  world.lamp({ x: 27, y: 3.0, z: 35, w: 1.4, d: 0.3, color: 0xa9c4c0, intensity: 2.4, distance: 7, flicker: 0.7 });
  for (let i = 0; i < 3; i++) {
    const stall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.0, 1.4), world.solid(0x2f4140, { metal: 0.2 }));
    stall.position.set(26 + i * 1.2, 1.0, 38.6); world.group.add(stall);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 1.3), world.solid(0x374c48));
    door.position.set(26 + i * 1.2, 0.95, 38.0); world.group.add(door);
  }
  world.addCollider(25.6, 29.6, 0, 2.0, 37.7, 39.4, { tag: 'stalls' });
  const sinkC = new THREE.Mesh(new THREE.BoxGeometry(4, 0.15, 0.7), world.solid(0x6a7078, { metal: 0.5 }));
  sinkC.position.set(28, 0.85, 32.6); world.group.add(sinkC);
  for (let i = 0; i < 3; i++) {
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.15, 12), world.solid(0x8a9298, { metal: 0.5 }));
    basin.position.set(26.8 + i * 1.2, 0.9, 32.6); world.group.add(basin);
  }
  mirrorSpot(world, { id: 'mirrorRestroom', x: 28, y: 1.7, z: 32.2 });
  P.mirror(world, 28, 1.15, 32.25, Math.PI, 3.6, 1.2, 'restroomMirror');
  world.addLight(27, 2.2, 34, 0x6a4f9c, 2, 7, { flicker: 0.4 });
  docItem(world, { id: 'docRestroom', x: 28.4, y: 1.0, z: 32.6, label: 'Written on the mirror, in steam', docId: 'restroomWords' });
  photoSubject(world, { id: 'photoRestroom', x: 28, y: 1.8, z: 33.4, label: 'The restroom mirror', detail: 'The reflection is one second behind.' });
  hideSpot(world, { id: 'hideStall', x: 26.6, y: 0, z: 38.9, label: 'Hide in the stall', kind: 'stall' });

  /* ============================== MAINTENANCE / SECURITY ============================== */
  world.room({
    id: 'maintMall', name: 'MALL MAINTENANCE', x: 14, z: 46.08, w: 16, d: 7.92, h: 3.2,
    tex: 'concrete', floorTex: 'concrete', sides: ['n', 's', 'w', 'e'],
    doors: [
      { side: 'n', at: 18, width: 1.8, id: 'maintMallDoor2', label: 'Service corridor', locked: false },
      { side: 'e', at: 50, width: 1.6, id: 'securityDoor', label: 'Security' },
    ],
  });
  world.lamp({ x: 20, y: 2.9, z: 49, w: 1.2, d: 0.3, color: 0x9fb0a8, intensity: 2.0, distance: 8, flicker: 0.5 });
  P.desk(world, 17, 0, 50, Math.PI, { papers: true });
  P.shelf(world, 28.6, 0, 51.6, -Math.PI / 2, { w: 3.4, h: 2.2, boxes: true });
  P.breakerPanel(world, 24, 0, 46.4, 0, 4);
  breakerSpot(world, { id: 'breakerMainMall', x: 24, y: 1.4, z: 46.9, label: 'Main mall distribution board', system: 'mall', flag: 'mainPower' });
  P.barrel(world, 26, 0, 48.4);
  pickup(world, { id: 'pickBatteryMall', x: 17, y: 0.8, z: 50, label: 'Torch battery', item: 'battery', qty: 1, shape: 'battery', color: 0x6a4f9c });
  docItem(world, { id: 'docMallMaint', x: 17, y: 0.82, z: 49.6, label: 'Maintenance roster — night shift', docId: 'mallMaintLog' });
  hideSpot(world, { id: 'hideMallMaint', x: 28.2, y: 0, z: 52.4, label: 'Hide in the supply rack', kind: 'rack' });
  photoSubject(world, { id: 'photoMallMaint', x: 20, y: 1.6, z: 49, label: 'Mall maintenance', detail: 'A circuit on the board is labelled W3. There is no W3.' });

  world.room({
    id: 'security', name: 'SECURITY OFFICE', x: 30.08, z: 44, w: 9.92, d: 10, h: 3.4,
    tex: 'darkPanel', floorTex: 'carpetTeal', sides: ['n', 's', 'e', 'w'],
    doors: [
      { side: 'w', at: 50, width: 1.6, id: 'securityDoor2', label: 'Maintenance', locked: false },
      { side: 'e', at: 48, width: 1.8, id: 'dockDoor', label: 'Loading dock' },
    ],
  });
  world.lamp({ x: 35, y: 3.1, z: 48, w: 1.8, d: 0.34, color: 0xa9c4c0, intensity: 3.2, distance: 9, flicker: 0.45 });
  P.desk(world, 34, 0, 50.6, 0, { papers: true });
  P.chair(world, 34, 0, 49.4, Math.PI);
  P.screens(world, 38.4, 0, 46.0, Math.PI, { w: 1.2, h: 0.7 });
  P.screens(world, 38.4, 0, 50.2, Math.PI, { w: 1.2, h: 0.7 });
  P.locker(world, 31, 0, 45, 0, { h: 2.0 });
  terminal(world, { id: 'mallTerminal', x: 34, y: 1.2, z: 49.9, label: 'Security terminal — mall operations', system: 'mall' });
  terminal(world, { id: 'mallCams', x: 37, y: 1.2, z: 50.6, label: 'Camera console', system: 'security' });
  docItem(world, { id: 'docSecurityLog', x: 34.2, y: 0.82, z: 50.4, label: 'Security log — 02:11', docId: 'mallSecurityLog' });
  docItem(world, { id: 'docMissing', x: 32.2, y: 1.7, z: 44.3, label: 'Missing persons board', docId: 'missingReport', wall: true, rotY: 0 });
  keypadSpot(world, { id: 'w3Hatch', x: 38.4, y: 1.5, z: 44.2, label: 'Unit W3 override', code: '0203', openDoor: 'shopW3', flag: 'w3Open', hint: 'The security log mentions a four-digit override.' });
  pickup(world, { id: 'pickFuseSecurity', x: 31.4, y: 1.0, z: 45.0, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  photoSubject(world, { id: 'photoSecurity', x: 35, y: 1.6, z: 48, label: 'The security office', detail: 'Eight camera feeds, three online. One shows a hallway that is not in this building.' });

  /* ============================== LOADING DOCK ============================== */
  world.room({
    id: 'dock', name: 'LOADING DOCK', x: 40, z: 38, w: 18, d: 18, h: 7.0,
    tex: 'concrete', floorTex: 'concrete', sides: ['n', 's', 'e'],
    doors: [{ side: 's', at: 49, width: 2.0, id: 'parkDoor', label: 'Underground parking' }],
  });
  world.addBox({ x: 40, z: 41, w: 0.24, d: 6, y: 0, h: 7, mat: world.solid(0x2a2d33), collide: true, name: 'dockWall' });
  world.addBox({ x: 40, z: 55, w: 0.24, d: 2, y: 0, h: 7, mat: world.solid(0x2a2d33), collide: true, name: 'dockWall2' });
  world.lamp({ x: 49, y: 6.2, z: 42, w: 2.2, d: 0.5, color: 0xa9b8cc, intensity: 4.2, distance: 14, flicker: 0.3 });
  world.lamp({ x: 55, y: 6.2, z: 51, w: 2.2, d: 0.5, color: 0xa9b8cc, intensity: 3.2, distance: 12, flicker: 0.6 });
  P.shutter(world, 49, 0, 55.9, 9, 5.4, 0);
  sign(world, 49, 5.9, 55.7, 'BAY 2 — OUT OF SERVICE', { w: 4, h: 0.5, color: '#bf5563', size: 34, rotY: Math.PI });
  P.crate(world, 44, 0, 41, 1.4, 0.2);
  P.crate(world, 45.6, 0, 41.2, 1.0, 0.1);
  P.crate(world, 44.2, 1.4, 41.05, 1.0, 0.3, false);
  P.crate(world, 54.4, 0, 45.0, 1.2, 0.4);
  P.crate(world, 55.6, 0, 45.4, 0.8, 0.2);
  P.barrel(world, 42.4, 0, 52.6);
  P.barrel(world, 43.2, 0, 53.4, 0x3a4442);
  const forklift = new THREE.Group();
  forklift.add(new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 2.2), world.solid(0x4a5132, { metal: 0.3, rough: 0.6 })));
  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 0.12), world.solid(0x2a2d33, { metal: 0.6 }));
  mast.position.set(0, 1.4, 1.1); forklift.add(mast);
  const fork = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 1.2), world.solid(0x555a62, { metal: 0.7 }));
  fork.position.set(0, 0.4, 1.9); forklift.add(fork);
  forklift.position.set(52, 0.6, 51);
  world.group.add(forklift);
  world.addCollider(50.9, 53.1, 0, 2.2, 49.5, 53.0, { tag: 'forklift' });
  P.wetFloorSign(world, 46.4, 0, 48.0, 0.5);
  pickup(world, { id: 'pickFuseDock', x: 55.4, y: 1.24, z: 45.2, label: 'Ceramic fuse', item: 'fuse', qty: 1, shape: 'fuse', color: 0x63bdb0 });
  docItem(world, { id: 'docDock', x: 44.2, y: 1.42, z: 41.05, label: 'Bill of lading — destination unknown', docId: 'dockManifest' });
  photoSubject(world, { id: 'photoDock', x: 50, y: 1.8, z: 47, label: 'The loading dock', detail: 'Pallet wrappers move when the air is still.' });
  hideSpot(world, { id: 'hideDock', x: 57.2, y: 0, z: 53.4, label: 'Hide behind the pallets', kind: 'crates' });

  /* ============================== PARKING STAIRS + PARKING ============================== */
  world.room({
    id: 'parkStairs', name: 'PARKING STAIRS', x: 44, z: 56, w: 10, d: 10, y: B, h: 8.2,
    tex: 'concrete', floor: false, ceil: false, sides: ['e', 'w', 's'],
    doors: [{ side: 's', at: 49, width: 1.8, opening: true, header: 2.4 }],
  });
  world.addBox({ x: 45.5, z: 56, w: 3, d: 0.2, y: 0, h: 3.6, mat: world.solid(0x2a2d33), collide: true, name: 'stairWall' });
  world.addBox({ x: 52.5, z: 56, w: 3, d: 0.2, y: 0, h: 3.6, mat: world.solid(0x2a2d33), collide: true, name: 'stairWall' });
  world.addBox({ x: 49, z: 57, w: 9, d: 2, y: 0, h: 0.24, tex: 'concrete', collide: true, name: 'landing', texX: 2, texY: 1 });
  world.addBox({ x: 49, z: 64.6, w: 9, d: 2.6, y: B, h: 0.24, tex: 'concrete', collide: true, name: 'landing', texX: 2, texY: 1 });
  world.stairs({ x: 44.6, z: 58, w: 8.8, d: 6.2, y0: 0, y1: B, axis: 'z', steps: 14, tex: 'concrete' });

  for (let i = 0; i < 2; i++) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshStandardMaterial({ color: 0x20242a, emissive: 0x9aa8b8, emissiveIntensity: 0.9 }));
    bulb.position.set(52.4, 2.6 - i * 3.6, 59.4 + i * 3.4); world.group.add(bulb);
    world.addLight(52.4, 2.6 - i * 3.6, 59.4 + i * 3.4, 0x8fa0b8, 1.8, 6, { flicker: 0.6 });
  }
  sign(world, 46, 0.9, 58.6, 'P   UNDERGROUND PARKING', { w: 3.4, h: 0.6, color: '#63bdb0', size: 36, rotY: Math.PI });
  world.addInteract({ id: 'parkNoise', kind: 'inspect', label: 'Listen to the garage', pos: [49, B + 1.4, 65], radius: 3, data: { event: 'wardenNoise' } });

  world.room({
    id: 'parking', name: 'UNDERGROUND PARKING', x: -14, z: 66.06, w: 68, d: 30, y: B, h: 4.2,
    tex: 'concrete', floorTex: 'asphalt', sides: ['n', 'e', 'w', 's'],
    doors: [{ side: 'n', at: 49, width: 1.8, opening: true, header: 2.4 }],
  });
  world.lamp({ x: 4, y: B + 3.4, z: 72, w: 2.4, d: 0.4, color: 0x9fb0b8, intensity: 2.2, distance: 12, flicker: 0.7 });
  world.lamp({ x: 26, y: B + 3.4, z: 82, w: 2.4, d: 0.4, color: 0x9fb0b8, intensity: 2.0, distance: 12, flicker: 0.4 });
  world.lamp({ x: 44, y: B + 3.4, z: 90, w: 2.4, d: 0.4, color: 0x9fb0b8, intensity: 1.8, distance: 12, flicker: 0.8 });
  for (let i = 0; i < 4; i++) P.pillar(world, -6 + i * 16, B, 74, 4.2, 0.65);
  for (let i = 0; i < 4; i++) P.pillar(world, 2 + i * 16, B, 88, 4.2, 0.65);
  const cars = [
    [-2, 72, 0, 0x26303c], [16, 74, 0, 0x33303a], [34, 72, 0, 0x2a3a38], [46, 78, 0, 0x2c2c34],
    [6, 86, Math.PI, 0x3a3038], [24, 90, Math.PI, 0x28323a], [42, 92, Math.PI, 0x343438],
  ];
  for (const [x, z, r, col] of cars) P.car(world, x, B, z, r, col);
  const booth = new THREE.Group();
  booth.add(new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.4, 2.0), world.solid(0x232a32, { metal: 0.2 })));
  const boothGlass = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.8, 0.05), new THREE.MeshStandardMaterial({ color: 0x1a3038, transparent: true, opacity: 0.5, metalness: 0.4 }));
  boothGlass.position.set(0, 0.7, 1.01); booth.add(boothGlass);
  booth.position.set(-10, B + 1.2, 92);
  world.group.add(booth);
  world.addCollider(-11.2, -8.8, B, B + 2.4, 91.0, 93.0, { tag: 'booth' });
  sign(world, -10, B + 2.1, 90.96, 'PARKING OFFICE', { w: 1.8, h: 0.28, color: '#8f96a8', size: 30, rotY: Math.PI });
  sign(world, 49, B + 2.2, 66.18, 'P1  ·  LEVEL B1', { w: 2.6, h: 0.4, color: '#63bdb0', size: 38 });
  const barrier = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 0.14), world.solid(0x8a7448, { metal: 0.5 }));
  barrier.position.set(-11, B + 1.1, 70); world.group.add(barrier);
  docItem(world, { id: 'docParking', x: -10, y: B + 0.8, z: 92.4, label: 'Barrier log', docId: 'parkingLog' });
  pickup(world, { id: 'pickMedkitDock', x: 2, y: B + 0.02, z: 74, label: 'Roadside first aid kit', item: 'medkit', qty: 1, shape: 'medkit' });
  photoSubject(world, { id: 'photoParking', x: 20, y: B + 1.8, z: 80, label: 'The parking deck', detail: 'Seven cars. Nobody came in. The barrier log shows one entry at 02:11.' });
  hideSpot(world, { id: 'hideCar', x: 24, y: B, z: 90, label: 'Hide under the car', kind: 'car' });
  world.addLight(16, B + 1.6, 78, 0x2a7f74, 2.5, 12, { flicker: 0.4 });

  /* ============================== UNIT W3 / HIDDEN SECTION ============================== */
  world.room({
    id: 'h1', name: 'UNIT W3 PASSAGE', x: -58, z: 22, w: 10, d: 6, h: 2.8,
    tex: 'darkPanel', floorTex: 'dirt', sides: ['n', 's', 'e', 'w'],
    doors: [
      { side: 'e', at: 25, width: 1.6, id: 'hiddenUnitDoor', label: 'Unit W3 — back wall', hidden: true, locked: true },
      { side: 'w', at: 25, width: 1.6, id: 'loopDoor', label: 'A door with no handle', locked: true },
    ],
  });
  world.addLight(-53, 1.8, 25, 0x47654c, 1.4, 7, { flicker: 0.4 });
  world.lamp({ x: -53, y: 2.6, z: 25, w: 0.5, d: 0.5, color: 0x9fb7b2, intensity: 1.6, distance: 6, flicker: 0.9 });
  sign(world, -52, 2.45, 22.15, 'W3', { w: 0.7, h: 0.4, color: '#bf5563', size: 46 });
  P.wetFloorSign(world, -56, 0, 25.2, 0.3);
  for (let i = 0; i < 3; i++) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 0.12), world.solid(0x2a2130));
    frame.position.set(-57.9, 1.1, 22.8 + i * 1.4); world.group.add(frame);
  }
  world.addInteract({ id: 'loopListen', kind: 'inspect', label: 'The wallpaper is warm', pos: [-54, 1.5, 28.2], radius: 2.6, data: { event: 'chorusLoop' } });

  world.room({
    id: 'h2', name: 'UNIT W3 — SUBLEVEL', x: -70, z: 18, w: 12, d: 14, h: 3.2,
    tex: 'wallpaperRed', floorTex: 'carpet', sides: ['n', 's', 'w'],
  });
  world.addBox({ x: -58, z: 20, w: 0.24, d: 4, y: 0, h: 3.2, mat: world.solid(0x2a2130), collide: true, name: 'h2wall' });
  world.addBox({ x: -58, z: 30, w: 0.24, d: 4, y: 0, h: 3.2, mat: world.solid(0x2a2130), collide: true, name: 'h2wall2' });
  world.lamp({ x: -64, y: 3.0, z: 23, w: 0.6, d: 0.6, color: 0xbf9fb0, intensity: 2.2, distance: 7, flicker: 0.7 });
  P.mirrorSigil(world, -63, 0, 27, 2.2);
  P.candleCluster(world, -68, 0, 21, 6);
  P.candleCluster(world, -60, 0, 29.6, 5);
  const chairW = new THREE.Group();
  chairW.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), world.solid(0x2a2430)));
  const backW = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.06), world.solid(0x231e29));
  backW.position.set(0, 0.45, -0.24); chairW.add(backW);
  chairW.position.set(-68.4, 0.45, 24);
  world.group.add(chairW);
  const tableW = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.8, 1.0), world.solid(0x2c2430, { rough: 0.6 }));
  tableW.position.set(-63, 0.4, 24); world.group.add(tableW);
  world.addCollider(-64, -62, 0, 0.9, 23.5, 24.5);
  docItem(world, { id: 'docHiddenFile', x: -63, y: 0.82, z: 24, label: 'Project file — MERIDIAN 07', docId: 'hiddenFile' });
  docItem(world, { id: 'docExperiment', x: -68.4, y: 0.5, z: 24.4, label: 'Testimony, unsigned', docId: 'experimentLog' });
  photoSubject(world, { id: 'photoHidden', x: -63, y: 1.6, z: 27, label: 'The unit that is not on the plan', detail: 'Carpet, wallpaper, a chair. The room is larger than the building allows.' });
  world.addLight(-63, 1.6, 25, 0x7a1e2a, 3, 10, { flicker: 0.3 });
  hideSpot(world, { id: 'hideHidden', x: -69, y: 0, z: 30, label: 'Hide in the dark corner', kind: 'alcove' });
  world.addInteract({ id: 'hiddenChoice', kind: 'finale', label: 'The sealed ledger — read the last page', pos: [-60, 1.2, 24], radius: 2.6, data: { choice: 'mall-truth' } });

  /* ============================== ROUTES / CAMS ============================== */
  world.entityRoutes = {
    chorus: [],
    warden: [
      { x: 49, y: B, z: 68 }, { x: 6, y: B, z: 72 }, { x: 20, y: B, z: 80 },
      { x: 40, y: B, z: 88 }, { x: 49, y: B, z: 78 }, { x: 49, y: 0, z: 50 },
      { x: 48, y: 0, z: 42 }, { x: 42, y: 0, z: 52 },
    ],
    tenant: [
      { x: 28, y: 0, z: 36 }, { x: -32, y: 0, z: 42 }, { x: 0, y: 0, z: 12 }, { x: -30, y: 0, z: 16 },
    ],
    concierge: [],
  };
  world.cameras = [
    { id: 'atrium', name: 'CAM 01 — ATRIUM', pos: [-22.4, 6.4, 28.2], look: [0, 1.2, 8] },
    { id: 'west', name: 'CAM 02 — WEST WING', pos: [-24.6, 3.4, 6.0], look: [-36, 1.2, 22] },
    { id: 'east', name: 'CAM 03 — EAST WING', pos: [24.6, 3.4, 6.0], look: [36, 1.2, 22] },
    { id: 'food', name: 'CAM 04 — FOOD HALL', pos: [-18.4, 5.4, 44.4], look: [6, 1.0, 32] },
    { id: 'parking', name: 'CAM 05 — PARKING B1', pos: [50, B + 3.2, 68.4], look: [0, B + 1.0, 82] },
    { id: 'dock', name: 'CAM 06 — LOADING DOCK', pos: [56.4, 5.6, 39.4], look: [44, 1.0, 50] },
    { id: 'hidden', name: 'CAM 07 — UNIT W3', pos: [-56, 2.4, 23], look: [-66, 1.0, 26] },
    { id: 'security', name: 'CAM 08 — SECURITY', pos: [38.8, 3.0, 45.2], look: [32, 1.2, 50] },
  ];
  world.chorusProps = world.chorusProps || [];
  world.setFog(0x04070c, 0.021);

  return {
    title: 'MERIDIAN GALLERIA',
    subtitle: 'PROPERTY 07 — RETAIL',
    spawn: { x: 0, y: 0.05, z: 2.0, yaw: Math.PI },
    cameras: world.cameras,
    elevators: {},
  };
}
