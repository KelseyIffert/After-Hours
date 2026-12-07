import { clamp } from './utils.js';

export const GAME_MODES = {
  story: {
    id: 'story', name: 'STORY MODE', tag: 'CASE 07-13',
    desc: 'Full narrative. Management by day, investigation after hours, entities active. Your choices shape the ending.',
    entities: true, damage: true, management: true, relaxed: false, survival: false,
  },
  explore: {
    id: 'explore', name: 'FREE EXPLORATION', tag: 'NO PRESSURE',
    desc: 'Both properties unlocked. Roam every floor, read every file. Entities exist but will not corner you.',
    entities: true, damage: false, management: false, relaxed: true, survival: false,
  },
  survival: {
    id: 'survival', name: 'SURVIVAL CHALLENGE', tag: 'HIGH RISK',
    desc: 'No management. The building hunts. Last as long as you can and bank evidence before the lights fail.',
    entities: true, damage: true, management: false, relaxed: false, survival: true,
  },
  relaxed: {
    id: 'relaxed', name: 'RELAXED EXPLORATION', tag: 'REDUCED THREAT',
    desc: 'Atmosphere without the hunt. Explore, solve puzzles, collect the story at your own pace.',
    entities: true, damage: false, management: false, relaxed: true, survival: false,
  },
};

export function createHotelOps() {
  const rooms = [];
  for (let i = 1; i <= 6; i++) {
    rooms.push({
      n: `20${i}`, floor: 2, type: i === 6 ? 'suite' : (i % 2 === 0 ? 'double' : 'single'),
      state: 'ready', guest: null, request: null, clean: true,
    });
  }
  rooms.push({ n: '214', floor: 2, type: 'suite', state: 'sealed', guest: null, request: null, clean: false });
  const by = (n) => rooms.find(r => r.n === n);
  by('206').state = 'dirty';
  by('206').clean = false;
  by('203').state = 'occupied';
  by('203').guest = 'Mrs. Voss';
  by('203').request = 'Extra blanket, no housekeeping after 23:00.';
  by('202').state = 'occupied';
  by('202').guest = 'Mr. Sayer';
  by('202').request = 'A draught comes from the wardrobe.';
  by('204').state = 'maintenance';
  by('205').state = 'ready';
  by('201').state = 'ready';
  return {
    kind: 'hotel',
    funds: 4200,
    day: 1,
    clock: 18 * 60 + 10,
    reputation: 74,
    rooms,
    supplies: { linen: 18, food: 26, parts: 5, coffee: 9, batteries: 4 },
    maintenance: [
      { id: 'boiler', name: 'Boiler pressure', desc: 'Basement boiler is running hot. Risky to ignore.', cost: 140, parts: 1, done: false, room: 'B2' },
      { id: 'elevator', name: 'Elevator relay', desc: 'Car 2 stalls between floors. Guests are complaining.', cost: 90, parts: 2, done: false, room: '1F' },
      { id: 'ice', name: 'Ice machine (2F)', desc: 'Leaking into the hallway carpet.', cost: 60, parts: 0, done: false, room: '2F' },
    ],
    arrivals: [
      { name: 'Mr. Halloran', type: 'single', nights: 1, request: 'Quiet room, away from the elevator.' },
      { name: 'Ms. Adeyemi', type: 'double', nights: 2, request: 'Late check-in. Do not disturb before 09:00.' },
      { name: 'The Voss Estate', type: 'suite', nights: 3, request: 'Suite must be prepared before midnight.' },
    ],
    requests: [
      { id: 'req1', text: 'Room 203 requests extra linen.', cost: 0, supply: 'linen', qty: 1, done: false },
      { id: 'req2', text: 'Room 102 reports a draught from the wardrobe.', cost: 30, done: false },
    ],
    log: [['18:04', 'Shift started. 4 rooms occupied, 3 arrivals pending.']],
    checkedIn: 0,
    security: { cameras: 6, online: 5, alarms: true },
  };
}

export function createMallOps() {
  return {
    kind: 'mall',
    funds: 3100,
    day: 1,
    clock: 9 * 60 + 20,
    reputation: 61,
    circuits: [
      { id: 'atrium', name: 'ATRIUM LIGHTING', on: true, load: 0.7, fuse: false },
      { id: 'food', name: 'FOOD COURT', on: true, load: 0.55, fuse: false },
      { id: 'cinema', name: 'CINEMA / ARCADE', on: false, load: 0.4, fuse: true },
      { id: 'parking', name: 'UNDERGROUND PARKING', on: false, load: 0.9, fuse: true },
      { id: 'security', name: 'SECURITY GRID', on: false, load: 0.35, fuse: true },
    ],
    stores: [
      { id: 's1', name: 'Halcyon Home', unit: 'W1', state: 'sealed', inspected: false, risk: 'unreadable stock' },
      { id: 's2', name: 'Ninth & Thread', unit: 'W2', state: 'sealed', inspected: false, risk: 'cold unit running' },
      { id: 's3', name: 'Cobalt Optics', unit: 'E1', state: 'sealed', inspected: false, risk: 'water damage' },
      { id: 's4', name: 'Vantage Athletic', unit: 'E2', state: 'sealed', inspected: false, risk: 'alarm looping' },
      { id: 's5', name: 'The Arcade', unit: 'E3', state: 'sealed', inspected: false, risk: 'machines powered' },
    ],
    security: { armed: false, cameras: 8, online: 3, alarms: 2 },
    maintenance: [
      { id: 'loading', name: 'Loading dock shutter', cost: 220, done: false },
      { id: 'escalator', name: 'West escalator', cost: 340, done: false },
      { id: 'fountain', name: 'Atrium fountain pump', cost: 120, done: false },
    ],
    reports: [
      { id: 'rep1', text: 'Overnight cleaner did not clock out.', done: false },
      { id: 'rep2', text: 'Unit W3 shows no power draw. Unit W3 does not exist on the plan.', done: false },
      { id: 'rep3', text: 'Parking barrier logs a vehicle entering at 02:11. No exit.', done: false },
    ],
    log: [['09:14', 'Opening inspection pending. 3 of 8 cameras online.']],
    inspected: 0,
    discovered: [],
  };
}

export class GameState {
  constructor(mode = 'story') { this.reset(mode); }

  reset(mode = 'story') {
    this.version = 3;
    this.mode = mode;
    this.chapter = 'hotel';
    this.phase = 'shift';
    this.t = 0;
    this.playTime = 0;
    this.flags = {
      metClerk: false, ledgerRead: false, boilerFixed: false, elevatorFixed: false,
      room206Prepared: false, room214Prepared: false, checkedInAll: false, powerRestored: false,
      foundBasement: false, secretPassage: false, floor3Open: false,
      heardWhisper: false, metGuest: false, tookPhoto: false, recorded: false,
      hotelChoice: null, mallChoice: null, inspectedStores: 0,
      circuitsRestored: 0, securityArmed: false, foundHidden: false,
      gameStarted: false, introSeen: false, wardenAwake: false, chorusCalm: false,
      staffKey: false, floor3Key: false, boilerValve: 0, mirrorAligned: 0,
      guestRescued: false, evidenceFound: 0, endingsSeen: [], mallBlackout: false,
      vossAsked: false, securityLogRead: false,
    };
    this.health = 100;
    this.maxHealth = 100;
    this.stamina = 100;
    this.battery = 100;
    this.dread = 0;
    this.sanity = 100;
    this.torch = true;
    this.inventory = {
      torch: true, camera: false, film: 2, battery: 2, medkit: 1,
      staffKey: false, floor3Key: false, masterKey: false,
      fuses: 0, tape: 0, notebook: true,
    };
    this.documents = [];
    this.recordings = [];
    this.photos = [];
    this.taken = [];
    this.deductions = [];
    this.evidenceCount = 0;
    this.objectives = [];
    this.objectivesDone = [];
    this.hotel = createHotelOps();
    this.mall = createMallOps();
    this.ending = null;
    this.choice = null;
    this.stats = { encounters: 0, damage: 0, saves: 0, photos: 0, notes: 0, roomsCleaned: 0, storesInspected: 0 };
    this.settings = { sensitivity: 1, volume: 0.8, camMode: 'first', invertY: false, quality: 'high' };
    this.spawn = { x: 0, y: 0, z: 6, yaw: Math.PI };
  }

  addDoc(id) {
    if (!this.documents.includes(id)) { this.documents.push(id); this.evidenceCount++; return true; }
    return false;
  }
  addRecording(id) {
    if (!this.recordings.includes(id)) { this.recordings.push(id); this.evidenceCount++; return true; }
    return false;
  }
  hasDoc(id) { return this.documents.includes(id); }

  addObjective(text, id = 'obj' + this.objectives.length, chapter = this.chapter) {
    if (this.objectives.some(o => o.text === text)) return;
    this.objectives.push({ id, text, done: false, chapter });
  }
  completeObjective(id) {
    const o = this.objectives.find(o => o.id === id);
    if (o && !o.done) { o.done = true; this.objectivesDone.push(o.text); return true; }
    return false;
  }

  damage(n) {
    this.health = clamp(this.health - n, 0, this.maxHealth);
    this.stats.damage += n;
    return this.health <= 0;
  }
  heal(n) { this.health = clamp(this.health + n, 0, this.maxHealth); }
  useStamina(n) { this.stamina = clamp(this.stamina - n, 0, 100); }
  addDread(n) { this.dread = clamp(this.dread + n, 0, 100); }

  serialize() {
    return JSON.parse(JSON.stringify({
      version: this.version, mode: this.mode, chapter: this.chapter, phase: this.phase,
      flags: this.flags, health: this.health, stamina: this.stamina, battery: this.battery,
      dread: this.dread, inventory: this.inventory, documents: this.documents,
      recordings: this.recordings, photos: this.photos, deductions: this.deductions,
      objectives: this.objectives, hotel: this.hotel, mall: this.mall, taken: this.taken,
      ending: this.ending, choice: this.choice, stats: this.stats,
      settings: this.settings, playTime: this.playTime,
    }));
  }

  load(data) {
    const d = data;
    this.mode = d.mode ?? 'story';
    this.chapter = d.chapter ?? 'hotel';
    this.phase = d.phase ?? 'shift';
    this.flags = { ...this.flags, ...(d.flags || {}) };
    this.health = d.health ?? 100;
    this.stamina = d.stamina ?? 100;
    this.battery = d.battery ?? 100;
    this.dread = d.dread ?? 0;
    this.inventory = { ...this.inventory, ...(d.inventory || {}) };
    this.documents = d.documents || [];
    this.recordings = d.recordings || [];
    this.photos = d.photos || [];
    this.taken = d.taken || [];
    this.deductions = d.deductions || [];
    this.objectives = d.objectives || [];
    this.hotel = d.hotel || createHotelOps();
    this.mall = d.mall || createMallOps();
    this.ending = d.ending ?? null;
    this.choice = d.choice ?? null;
    this.stats = { ...this.stats, ...(d.stats || {}) };
    this.settings = { ...this.settings, ...(d.settings || {}) };
    this.playTime = d.playTime || 0;
    this.evidenceCount = this.documents.length + this.recordings.length + this.photos.length;
  }
}
