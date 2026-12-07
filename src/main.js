import { Engine } from './core/engine.js';
import { Input } from './core/input.js';
import { AudioEngine } from './core/audio.js';
import { GameState, GAME_MODES } from './core/state.js';
import { Saves } from './core/save.js';
import { World } from './world/builder.js';
import { buildHotel } from './world/hotel.js';
import { buildMall } from './world/mall.js';
import { Player } from './player/player.js';
import { Entities } from './systems/entities.js';
import { Management } from './systems/management.js';
import { UI } from './ui/ui.js';
import { DOCS, RECORDINGS, CONNECTIONS } from './data/documents.js';
import { clamp, clock24 } from './core/utils.js';

const SETTINGS_KEY = 'afterhours.settings.v2';

class Game {
  constructor() {
    this.engine = new Engine(document.getElementById('game'));
    this.input = new Input(this.engine.canvas);
    this.settings = this.loadSettings();
    this.audio = new AudioEngine(this.settings);
    this.state = new GameState('story');
    this.state.settings = { ...this.settings };
    this.management = new Management(this);
    this.ui = new UI(this);
    this.world = null;
    this.player = null;
    this.entities = null;
    this.chapter = 'hotel';
    this.chapterInfo = null;
    this.paused = true;
    this.inGame = false;
    this.cameraMode = false;
    this.gameOver = false;
    this.focusEntry = null;
    this.last = performance.now();
    this.uiTimer = 0;
    this.objTimer = 0;
    this.transitioning = false;

    this.input.onAction = (act) => this.action(act);
    this.input.onEscape = () => this.onEscape();
    this.input.onLockChange = (locked) => this.onLockChange(locked);
    this.applySettingsToSystems();
    this.bindWindow();
    requestAnimationFrame((t) => this.frame(t));
    this.boot();
  }

  /* ================= boot / settings ================= */
  boot() {
    const go = () => {
      this.ui.showBoot(false);
      this.ui.showMenu(true);
      this.ui.showHud(false);
      this.ui.setHint('CLICK TO LOOK · WASD MOVE · E INTERACT · TAB JOURNAL');
    };
    setTimeout(go, 850);
  }

  loadSettings() {
    const base = { sensitivity: 1, volume: 0.8, camMode: 'first', invertY: false, quality: 'high' };
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return { ...base, ...JSON.parse(raw) };
    } catch {}
    return base;
  }

  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch {}
  }

  applySettingsToSystems() {
    this.input.sensitivity = this.settings.sensitivity;
    this.input.invertY = this.settings.invertY;
    this.audio.setVolume(this.settings.volume);
    this.engine.setPixelRatio(this.settings.quality === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.engine.renderer.shadowMap.enabled = this.settings.quality === 'high';
    if (this.player) this.player.torch.castShadow = this.settings.quality === 'high';
  }

  applySetting(key, val) {
    this.settings[key] = val;
    this.state.settings[key] = val;
    this.saveSettings();
    this.applySettingsToSystems();
    if (key === 'camMode' && this.player) this.player.setCameraMode(val);
    if (key === 'volume') this.audio.setVolume(val);
  }

  resetSettings() {
    this.settings = { sensitivity: 1, volume: 0.8, camMode: 'first', invertY: false, quality: 'high' };
    this.state.settings = { ...this.settings };
    this.saveSettings();
    this.applySettingsToSystems();
    this.ui.toast('Settings reset.');
  }

  bindWindow() {
    window.addEventListener('beforeunload', () => {
      if (this.inGame) this.saveGame(0, true);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.inGame && !this.paused) this.pause();
    });
  }

  /* ================= chapter lifecycle ================= */
  startGame(mode = 'story', intro = false) {
    this.audio.ensure();
    this.state.reset(mode);
    this.state.settings = { ...this.settings };
    this.state.mode = mode;
    this.state.flags.gameStarted = true;
    this.gameOver = false;
    this.transitioning = false;
    this.inGame = true;
    this.paused = false;
    this.cameraMode = false;
    this.ui.hideEnding();
    this.ui.showMenu(false);
    this.ui.showHud(true);
    this.ui.closeOverlay(true);
    this.ui.el.journal.classList.add('hidden');
    this.ui.camEl.classList.remove('on');
    document.getElementById('game').style.filter = '';
    this.chapter = mode === 'survival' ? 'mall' : 'hotel';
    this.state.chapter = this.chapter;
    this.state.phase = mode === 'story' ? 'shift' : 'after';
    if (mode === 'story') {
      this.state.hotel.clock = 18 * 60 + 4;
    } else if (mode === 'survival') {
      this.state.inventory.camera = true;
      this.state.inventory.film = 6;
      this.state.inventory.fuses = 3;
      this.state.battery = 70;
      this.survivalTime = 300;
      this.state.flags.wardenAwake = true;
      this.state.flags.mallBlackout = true;
    }
    this.buildChapter(this.chapter);
    this.setupObjectives(true);
    this.ui.refreshHud();
    this.ui.renderJournal();
    this.audio.setScene(this.chapter);
    this.last = performance.now();
    if (mode === 'story') this.showHotelIntro();
    else if (mode === 'survival') this.startSurvivalBrief();
    else this.showExploreBrief();
  }

  buildChapter(chapter, opts = {}) {
    this.disposeChapter();
    this.chapter = chapter;
    this.state.chapter = chapter;
    this.world = new World(this.engine, this.state, chapter);
    this.world.game = this;
    this.chapterInfo = chapter === 'hotel' ? buildHotel(this.world, this.state) : buildMall(this.world, this.state);
    this.world.cameras = this.chapterInfo.cameras || [];
    this.ui.setLocation(this.chapterInfo.title);
    this.entities = new Entities(this);
    this.entities.chapter = chapter;
    this.entities.build();
    this.player = new Player(this);
    const sp = opts.spawn || this.chapterInfo.spawn;
    this.player.setCameraMode(this.state.settings.camMode || 'first', true);
    this.player.spawn(sp.x, sp.y, sp.z, sp.yaw ?? Math.PI);
    this.player.torchOn = !!this.state.inventory.torch;
    this.player.torch.castShadow = this.settings.quality === 'high';
    this.management = new Management(this);
    this.applyWorldState();
    this.applyLights();
    this.audio.setScene(chapter);
    this.refreshHud();
  }

  disposeChapter() {
    this.world?.dispose();
    this.player?.dispose();
    if (this.player) this.engine.scene.remove(this.player.body);
    this.entities?.clear();
    this.world = null;
    this.player = null;
    this.entities = null;
  }

  applyWorldState() {
    const s = this.state;
    const w = this.world;
    if (!w) return;
    if (s.mode !== 'story') {
      for (const d of w.doors) {
        if (d.id === 'front' || d.id === 'mallEntrance') continue;
        d.locked = false;
        const e = w.interactables.find(x => x.id === 'door:' + d.id);
        if (e) e.enabled = true;
      }
      if (w.getDoor('secretDoor')) {
        const e = w.interactables.find(x => x.id === 'door:secretDoor');
        if (e) e.enabled = true;
      }
      if (w.getDoor('hiddenUnitDoor')) {
        const e = w.interactables.find(x => x.id === 'door:hiddenUnitDoor');
        if (e) e.enabled = true;
      }
    }
    if (s.flags.secretPassage) {
      const d = w.getDoor('secretDoor');
      if (d) { d.locked = false; w.setDoorOpen('secretDoor', true, true); const e = w.interactables.find(x => x.id === 'door:secretDoor'); if (e) e.enabled = true; }
    }
    if (s.flags.room214Open) {
      const d = w.getDoor('room214');
      if (d) { d.locked = false; w.setDoorOpen('room214', true, true); }
    }
    if (s.flags.floor3Open) {
      const d = w.getDoor('floor3Door');
      if (d) { d.locked = false; }
    }
    if (s.flags.w3Open) {
      const d = w.getDoor('shopW3');
      if (d) { d.locked = false; }
    }
    if (s.flags.foundHidden) {
      const d = w.getDoor('hiddenUnitDoor');
      if (d) { d.locked = false; w.setDoorOpen('hiddenUnitDoor', true, true); const e = w.interactables.find(x => x.id === 'door:hiddenUnitDoor'); if (e) e.enabled = true; }
    }
    if (s.flags.safe205Open) {
      w.setInteractEnabled('pickMasterKey', true);
      w.setInteractEnabled('safe205', false);
    }
    for (const id of (s.taken || [])) w.removeInteract(id);
    for (const e of [...w.interactables]) {
      if (e.kind === 'document' && s.documents.includes(e.data.docId)) w.removeInteract(e.id);
    }
  }

  applyLights() {
    if (!this.world) return;
    const s = this.state;
    let dim = false;
    if (this.chapter === 'hotel') {
      dim = s.phase === 'after' && !s.flags.powerRestored && s.mode === 'story';
    } else {
      const on = s.mall.circuits.filter(c => c.on).length;
      dim = (s.flags.mallBlackout || s.phase === 'after') && on < 3 && s.mode === 'story';
    }
    this.world.lamps.forEach((l, i) => this.world.setLampOn(i, dim ? i % 4 === 0 : true));
  }

  startSurvivalBrief() {
    this.ui.showChapterCard({
      kicker: 'SURVIVAL CHALLENGE', title: 'THE GALLERIA',
      text: 'The doors have locked behind you. The building has heard you arrive.\n\nSurvive until 02:11. Bank evidence where you can. The Warden walks the parking deck; the Chorus rearranges the shops; the Tenant waits in the mirrors. Running is loud. The dark is not safe — it is only quiet.\n\nThe clock is already running.',
      button: 'ENTER THE GALLERIA',
      onContinue: () => { this.paused = false; this.input.requestLock(); this.last = performance.now(); },
    });
  }

  showExploreBrief() {
    this.ui.showChapterCard({
      kicker: GAME_MODES[this.state.mode].name, title: this.chapterInfo.title,
      text: this.state.mode === 'relaxed'
        ? 'The property is closed and no one is hunting you. Walk every floor, read every file, and take your time. The entities are still here, but they will not close the distance. Use the pause menu to travel between the hotel and the mall.'
        : 'Both properties are unlocked. The entities exist, but they will not corner you. Use the pause menu to travel between the hotel and the mall. Every door that is not chained from the outside will open.',
      button: 'BEGIN',
      onContinue: () => { this.paused = false; this.input.requestLock(); this.last = performance.now(); },
    });
  }

  showHotelIntro() {
    this.ui.showChapterCard({
      kicker: 'CASE 07-13 · THE MERIDIAN', title: '18:04 — EVENING SHIFT',
      text: 'The Meridian Hotel has four rooms occupied and three arrivals pending.\n\nThe lift relay is failing. The boiler is running hot. The night ledger is waiting at reception, and the duty manager before you left no forwarding address.\n\nWork the shift. Check in the guests. Prepare the suite. Then find out what stays in the building after the guests have gone.\n\nWASD move · Mouse look · E interact · F torch · Tab journal · Esc pause',
      button: 'CLOCK IN',
      onContinue: () => { this.paused = false; this.input.requestLock(); this.last = performance.now(); },
    });
  }

  /* ================= input / pause ================= */
  onLockChange(locked) {
    if (!locked && this.inGame && !this.paused && !this.isUIOpen() && !this.cameraMode) this.pause();
  }

  isUIOpen() {
    return !!this.ui.overlayMode || !this.ui.el.journal.classList.contains('hidden') || !this.ui.el.ending.classList.contains('hidden') || this.ui.camEl.classList.contains('on');
  }

  onEscape() {
    if (!this.inGame) return;
    if (this.cameraMode) { this.ui.closeCameras(); return; }
    if (!this.ui.el.ending.classList.contains('hidden')) return;
    if (!this.ui.el.journal.classList.contains('hidden')) { this.ui.closeJournal(); return; }
    if (this.ui.overlayMode) { this.ui.closeOverlay(); return; }
    if (this.paused) this.resume();
    else this.pause();
  }

  pause() {
    if (!this.inGame || this.paused) return;
    this.paused = true;
    this.input.releaseLock();
    this.ui.showPause();
  }

  pauseForUI() {
    this.paused = true;
    this.input.releaseLock();
  }

  resumeFromUI() {
    if (this.isUIOpen()) return;
    this.paused = false;
    this.last = performance.now();
    if (!this.input.isTouch) this.input.requestLock();
  }

  resume() {
    this.paused = false;
    this.last = performance.now();
    if (!this.input.isTouch) this.input.requestLock();
  }

  action(act) {
    if (!this.inGame) return;
    if (act === 'inventory' || act === 'journal') {
      if (!this.ui.el.journal.classList.contains('hidden')) { this.ui.closeJournal(); return; }
      if (this.ui.overlayMode || !this.ui.el.ending.classList.contains('hidden')) return;
      this.ui.openJournal();
      return;
    }
    if (act === 'pause') { this.onEscape(); return; }
    if (this.ui.overlayMode || this.isUIOpen()) return;
    if (this.paused || this.gameOver) return;
    if (this.cameraMode) {
      if (act === 'interact') this.ui.closeCameras();
      return;
    }
    if (act === 'interact') {
      if (this.player.hiding) { this.player.leaveHide(); this.ui.setPrompt(null); return; }
      if (this.focusEntry) this.handleInteraction(this.focusEntry);
      return;
    }
    if (act === 'flashlight') this.player.toggleTorch();
    else if (act === 'camera') this.takePhoto();
    else if (act === 'camMode') this.player.toggleCameraMode();
    else if (act === 'jump') this.input.pressed.add('Space');
    else if (act === 'secondary') this.player.toggleCameraMode();
  }

  /* ================= loop ================= */
  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    const dt = clamp((now - this.last) / 1000, 0, 0.05);
    this.last = now;
    if (this.inGame && !this.paused) {
      if (this.cameraMode) this.updateCameras(dt);
      else this.update(dt);
    }
    if (this.inGame && !this.cameraMode && !this.paused) {
      this.uiTimer -= dt;
      if (this.uiTimer <= 0) { this.uiTimer = 0.18; this.refreshHud(); }
    }
    if (this.cameraMode) this.positionFeedCamera();
    this.engine.render();
    this.input.endFrame();
  }

  update(dt) {
    if (!this.player || !this.world) return;
    const s = this.state;
    s.playTime += dt;
    this.player.update(dt);
    this.world.update(dt, this.player.pos);
    this.entities?.update(dt);
    this.management.update(dt);
    this.audio.update(dt);

    // focus / prompt
    if (this.player.hiding) {
      this.ui.setPrompt({ label: 'Leave hiding', kind: 'hide' });
      this.focusEntry = null;
    } else {
      const origin = this.player.pos.clone().setY(this.player.pos.y + this.player.eyeHeight);
      const dir = this.player.lookDir;
      const f = this.world.findFocus(origin, dir);
      this.focusEntry = f;
      this.ui.setPrompt(f);
    }

    // chapter / phase triggers
    this.objTimer -= dt;
    if (this.objTimer <= 0) { this.objTimer = 0.6; this.syncObjectives(); }

    // hidden room discovery
    if (this.chapter === 'mall' && !s.flags.foundHidden && this.player.pos.x < -58.4 && this.player.pos.z > 18 && this.player.pos.z < 32) {
      s.flags.foundHidden = true;
      this.toast('You have entered a room that is not on the plan.', 'evidence');
      this.audio.stinger();
      this.state.addDread(14);
    }

    // survival clock
    if (s.mode === 'survival' && s.phase === 'after') {
      this.survivalTime = Math.max(0, (this.survivalTime ?? 300) - dt);
      if (this.survivalTime <= 0 && !this.gameOver) {
        this.endGame('survivor');
      }
      if (this.survivalTime !== undefined) this.hudStatus = s.phase === 'after' ? `02:11 IN ${this.survivalRemaining()}` : '';
    }

    // ambient status
    if (this.chapter === 'hotel' && s.phase === 'shift') this.hudStatus = 'EVENING SERVICE';
    if (s.phase === 'after') this.hudStatus = this.hudStatus || 'AFTER HOURS';

    // ratchet down exhaustion
    if (this.player.grounded) s.stamina = Math.min(100, s.stamina + dt * 2);
    this.state.dread = clamp(this.state.dread, 0, 100);
    this.ui.setDreadVisual(this.state.dread);
  }

  updateCameras(dt) {
    this.world?.update(dt, this.player.pos);
    this.entities?.update(dt);
    this.audio.update(dt);
    if (Math.random() < dt * 0.6) this.ui.updateCamLabels();
    this.hudStatus = 'REVIEWING SECURITY FEED';
  }

  positionFeedCamera() {
    const cams = this.world?.cameras || [];
    const c = cams[this.ui.camIndex] || cams[0];
    if (!c) return;
    const t = performance.now() * 0.0005;
    this.engine.camera.position.set(c.pos[0] + Math.sin(t) * 0.02, c.pos[1] + Math.cos(t * 1.3) * 0.015, c.pos[2]);
    this.engine.camera.lookAt(c.look[0], c.look[1], c.look[2]);
    this.engine.camera.fov = 58;
    this.engine.camera.updateProjectionMatrix();
  }

  /* ================= HUD helpers ================= */
  refreshHud() { this.ui.refreshHud(); }
  toast(msg, type) { this.ui.toast(msg, type); }
  setDreadVisual(v) { this.ui.setDreadVisual(v); }
  flashDamage(relaxed) { this.ui.flashDamage(relaxed); }
  setHiding(on) { this.ui.setHiding(on); }
  threatLevel() { return clamp(this.entities?.threat || 0, 0, 1); }
  onEntityThreat() { /* stinger already played */ }
  statsDamage(n) { this.state.stats.damage += n; }
  statsEncounter() { this.state.stats.encounters++; }
  registerStoreInspection(name) {
    const key = 'store_' + name.replace(/\s+/g, '_');
    if (this.state.flags[key]) return;
    this.state.flags[key] = true;
    this.state.flags.inspectedStores = (this.state.flags.inspectedStores || 0) + 1;
    const st = this.state.mall.stores.find(x => x.name === name || name.includes(x.name));
    if (st) st.inspected = true;
    this.audio.success();
    this.toast(`${name} inspected.`, 'evidence');
    this.syncObjectives();
    this.refreshHud();
  }

  onManagementEvent(type, data) {
    if (type === 'checkin') {
      this.state.flags.checkedInAll = this.state.hotel.arrivals.length === 0;
      this.audio.success();
      this.toast(`${data.name} checked into ${data.room}.`, '');
    } else if (type === 'clean' && data.room === '206') {
      this.toast('Suite 206 is prepared.', 'evidence');
    } else if (type === 'repair') {
      if (data.id === 'elevator') this.toast('The lift relay is live. The lift will reach the second floor.', 'evidence');
      if (data.id === 'boiler') this.toast('Boiler pressure stabilised remotely.', 'evidence');
    } else if (type === 'circuit') {
      this.updateCircuitFlags();
      this.applyLights();
    } else if (type === 'arm') {
      this.toast('Security grid armed. The office will hold.', 'evidence');
    }
    this.syncObjectives();
    this.refreshHud();
  }

  onFootstep(pos, level, isEntity = false) {
    if (isEntity) return;
    this.entities?.onNoise(pos, level);
  }

  setPrompt(entry) { this.ui.setPrompt(entry); }

  onFall() {
    if (!this.player || !this.chapterInfo) return;
    const sp = this.chapterInfo.spawn;
    this.player.spawn(sp.x, sp.y, sp.z, sp.yaw);
    this.player.damage(12, 'fall');
    this.toast('You wake on the ground floor. You do not remember the fall.', 'warn');
  }

  onDeath(cause) {
    if (this.gameOver) return;
    this.gameOver = true;
    this.paused = true;
    this.input.releaseLock();
    this.audio.stinger();
    this.state.ending = 'dead';
    this.ui.closeOverlay(true);
    this.ui.showEnding({
      kicker: 'SHIFT ENDED', title: 'THE QUEUE',
      text: `The corridor takes your name and files it with the others. There is no body to recover. There is a new line in the ledger, in your handwriting, dated 02:11.\n\nCause: ${cause || 'the building'}.\n\nThe Meridian always has a night shift. It does not always have a night manager.`,
      stats: this.endingStats(),
      continueLabel: null,
    });
  }

  useMedkit() {
    if (this.state.inventory.medkit <= 0) { this.toast('No first aid kits.', 'warn'); return; }
    if (this.state.health >= 100) { this.toast('You are not injured.'); return; }
    this.state.inventory.medkit--;
    this.player.heal(45);
    this.audio.pickup();
    this.toast('Field dressing applied. +45 health.', 'evidence');
    this.refreshHud();
  }

  useBattery() {
    if (this.state.inventory.battery <= 0) { this.toast('No spare batteries.', 'warn'); return; }
    if (this.state.battery >= 100) { this.toast('The torch is already charged.'); return; }
    this.state.inventory.battery--;
    this.state.battery = 100;
    this.audio.pickup();
    this.toast('Torch battery replaced.', 'evidence');
    this.refreshHud();
  }

  /* ================= interactions ================= */
  handleInteraction(entry) {
    const s = this.state;
    const w = this.world;
    if (!entry) return;
    this.audio.click();

    if (entry.kind === 'door') {
      const door = w.getDoor(entry.data.doorId);
      if (!door) return;
      if (door.id === 'loopDoor') { this.loopDoor(door); return; }
      if (door.id === 'front' || door.id === 'mallEntrance') {
        this.audio.locked();
        this.toast(door.id === 'front' ? 'Chained from the outside. The hotel is not letting anyone out before 02:11.' : 'The entrance is boarded from the street. No way out that way.', 'warn');
        return;
      }
      if (door.locked) {
        const keyHeld = door.key && (s.inventory[door.key] === true || s.inventory[door.key] > 0);
        if (keyHeld) {
          door.locked = false;
          this.toast('Unlocked.', 'evidence');
          if (door.id === 'room214') { s.flags.room214Open = true; this.audio.stinger(); this.ui.subtitle('', 'Room 214 was always here. It simply had no door until now.', 'whisper'); }
          if (door.id === 'floor3Door') s.flags.floor3Open = true;
          if (door.id === 'serviceRoom') s.flags.staffKey = true;
          this.audio.keypadOk();
          w.setDoorOpen(door.id, true);
          this.syncObjectives();
          return;
        }
        if (door.code) { this.showKeypadForDoor(door); return; }
        this.audio.locked();
        this.toast(`Locked. ${door.key ? 'You need a key.' : 'It will not open.'}`, 'warn');
        return;
      }
      w.setDoorOpen(door.id, !door.open);
      if (door.id === 'room214' && door.open) {
        s.flags.room214Open = true;
        this.ui.subtitle('', 'The room is smaller than the corridor. It is also larger. Both are true.', 'whisper');
      }
      return;
    }

    if (entry.kind === 'document') {
      const id = entry.data.docId;
      const isNew = s.addDoc(id);
      if (isNew) {
        this.audio.paper();
        this.toast('Evidence recovered: ' + (DOCS[id]?.title || id), 'evidence');
        s.stats.notes++;
        if (id === 'ledger') s.flags.ledgerRead = true;
        if (id === 'mallSecurityLog') s.flags.securityLogRead = true;
        (s.taken = s.taken || []).push(entry.id);
        w.removeInteract(entry.id);
      } else this.audio.paper();
      this.ui.showDocument(id);
      this.syncObjectives();
      this.refreshHud();
      return;
    }

    if (entry.kind === 'pickup') {
      this.applyPickup(entry);
      return;
    }

    if (entry.kind === 'hide') {
      const p = entry.pos.clone().set(entry.pos.x, this.player.pos.y, entry.pos.z);
      this.player.hideAt(p, entry.id);
      this.audio._noise(0.3, 'lowpass', 280, 0.04);
      return;
    }

    if (entry.kind === 'terminal') {
      if (entry.data.system === 'security') this.openCameraMonitor();
      else this.ui.openManagement('overview');
      return;
    }

    if (entry.kind === 'elevator') {
      this.openElevatorMenu(entry.data.floor);
      return;
    }

    if (entry.kind === 'keypad') {
      this.ui.showKeypad({
        title: entry.label,
        desc: 'Input the four digit code.',
        hint: entry.data.hint,
        onSubmit: (code) => this.submitCode(entry.data, code),
      });
      return;
    }

    if (entry.kind === 'breaker') { this.handleBreaker(entry); return; }

    if (entry.kind === 'valve') {
      if (s.flags.boilerFixed) { this.toast('Pressure is stable. The valve will not move further.'); return; }
      if (s.inventory.fuses < 2) { this.toast('The purge needs two ceramic fuses. You have ' + s.inventory.fuses + '.', 'warn'); this.audio.keypadFail(); return; }
      s.inventory.fuses -= 2;
      s.flags.boilerFixed = true;
      this.audio._noise(1.4, 'lowpass', 300, 0.09);
      this.audio.success();
      this.player.shake = 0.7;
      this.toast('The boiler purges. The pressure gauge settles — on 02:11.', 'evidence');
      this.ui.subtitle('', 'Somewhere below, water begins to move.', 'whisper');
      this.syncObjectives();
      this.refreshHud();
      return;
    }

    if (entry.kind === 'glyph') { this.handleGlyph(entry); return; }

    if (entry.kind === 'mirror') {
      const near = this.entities?.tenant;
      if (near?.active) {
        this.player.damage(6, 'mirror');
        this.state.addDread(10);
        this.ui.subtitle('', 'Your reflection turns its head before you do.', 'whisper');
        this.audio.stinger();
      } else {
        this.ui.subtitle('', 'Your reflection is a half-second late. You have never noticed that before.', 'whisper');
        this.state.addDread(4);
        this.takePhotoIfFocused(entry);
      }
      return;
    }

    if (entry.kind === 'npc') { this.talkToVoss(); return; }

    if (entry.kind === 'finale') {
      if (entry.data.choice === 'mall-truth') this.mallFinale();
      else this.hotelFinale(entry.data.choice);
      return;
    }

    if (entry.kind === 'inspect') { this.handleInspect(entry); return; }
    if (entry.kind === 'photo') { this.takePhotoIfFocused(entry); return; }
  }

  applyPickup(entry) {
    const s = this.state;
    const { item, qty = 1 } = entry.data;
    let msg = '';
    if (item === 'camera') { s.inventory.camera = true; msg = 'Instant camera found. Press C to photograph evidence.'; }
    else if (item === 'film') { s.inventory.film += qty; msg = `Film packs +${qty}.`; }
    else if (item === 'battery') { s.inventory.battery += qty; msg = 'Spare torch battery added to kit.'; }
    else if (item === 'fuse') { s.inventory.fuses += qty; msg = 'Ceramic fuse added to kit.'; }
    else if (item === 'medkit') { s.inventory.medkit += qty; msg = 'First aid kit added to kit.'; }
    else if (item === 'staffKey') { s.inventory.staffKey = true; msg = 'Staff pass key. Housekeeping and the service areas will open.'; }
    else if (item === 'masterKey') { s.inventory.masterKey = true; msg = 'Master key. Every room on the second floor, including the one without a record.'; }
    else if (item === 'floor3Key') { s.inventory.floor3Key = true; msg = 'A brass key stamped 3. It is warm.'; }
    else if (item === 'tape') {
      const id = this.chapter === 'mall' ? 'tapeCinema' : entry.id.includes('202') ? 'tape202' : entry.id.includes('Restaurant') ? 'tapeRestaurant' : 'tapeStaff';
      if (s.addRecording(id)) msg = 'Recording recovered: ' + RECORDINGS[id].title;
      else msg = 'You already have this recording.';
      s.stats.notes++;
    } else { s.inventory[item] = (s.inventory[item] || 0) + qty; msg = `${item} acquired.`; }
    s.taken = s.taken || [];
    s.taken.push(entry.id);
    this.world.removeInteract(entry.id);
    if (entry.mesh) entry.mesh.visible = false;
    this.audio.pickup();
    this.toast(msg, 'evidence');
    this.refreshHud();
    this.ui.renderJournal?.();
  }

  takePhotoIfFocused(entry) {
    if (!this.state.inventory.camera) { this.toast('You have no camera. The evidence kit is in the hotel storage room.', 'warn'); return; }
    if (this.state.inventory.film <= 0) { this.toast('No film left.', 'warn'); return; }
    this.takePhoto(entry);
  }

  takePhoto(focusOverride = null) {
    const s = this.state;
    if (!s.inventory.camera) { this.toast('You need the instant camera. Look for it in hotel storage.', 'warn'); return; }
    if (s.inventory.film <= 0) { this.toast('The camera is out of film.', 'warn'); return; }
    s.inventory.film--;
    s.stats.photos++;
    const focus = focusOverride || this.focusEntry;
    const label = focus?.data?.subject || focus?.label || `${this.chapterInfo?.title || 'Property'} — ${clock24(this.chapter === 'hotel' ? s.hotel.clock : s.mall.clock)}`;
    const dataUrl = this.capture();
    if (!dataUrl) { this.toast('The photograph did not develop.', 'warn'); return; }
    s.photos.push({ dataUrl, label, time: clock24(this.chapter === 'hotel' ? s.hotel.clock : s.mall.clock) });
    if (s.photos.length > 12) s.photos.shift();
    this.audio.shutter();
    this.ui.flashCamera();
    this.ui.toast('Photograph developed and filed: ' + label, 'evidence');
    const hit = this.entities?.photograph();
    if (hit) this.state.flags.tookPhoto = true;
    this.refreshHud();
    this.syncObjectives();
  }

  capture() {
    try {
      this.engine.render();
      const canvas = this.engine.renderer.domElement;
      const src = document.createElement('canvas');
      const w = 640, h = Math.round(640 * canvas.height / canvas.width);
      src.width = w; src.height = h;
      const ctx = src.getContext('2d');
      ctx.drawImage(canvas, 0, 0, w, h);
      return src.toDataURL('image/jpeg', 0.4);
    } catch (e) { console.warn(e); return null; }
  }

  openPhoto(i) {
    const p = this.state.photos[i];
    if (!p) return;
    this.ui.openOverlay('photo', {
      kicker: 'EVIDENCE PHOTOGRAPH', title: p.label,
      body: `<img src="${p.dataUrl}" style="width:100%;display:block;border:1px solid rgba(164,139,208,.2)" alt="Evidence photograph"><p class="panel-note" style="margin-top:12px">${p.time} · FILM ARCHIVE</p>`,
    });
  }

  handleBreaker(entry) {
    const s = this.state;
    if (entry.data.system === 'hotel') {
      if (s.flags.powerRestored) { this.toast('The board is already bridged.'); return; }
      if (s.inventory.fuses < 1) { this.toast('The board is dead. You need a ceramic fuse.', 'warn'); this.audio.keypadFail(); return; }
      s.inventory.fuses--;
      s.flags.powerRestored = true;
      this.applyLights();
      this.audio.elevator();
      this.audio.success();
      this.toast('The board closes. Lights return along the corridor — not all of them.', 'evidence');
      this.ui.subtitle('', 'The lift answers.', 'whisper');
      this.syncObjectives(); this.refreshHud();
      return;
    }
    // mall
    const map = { arcadePower: 'cinema', cinemaPower: 'cinema', mainPower: 'security', parkingPower: 'parking' };
    const circuitId = map[entry.data.flag];
    const circuit = s.mall.circuits.find(c => c.id === circuitId);
    if (circuit?.on) { this.toast('This circuit is already live.'); return; }
    if (s.inventory.fuses < 1) { this.toast('No fuse. The board stays dark.', 'warn'); this.audio.keypadFail(); return; }
    s.inventory.fuses--;
    if (circuit) circuit.on = true;
    this.updateCircuitFlags();
    this.applyLights();
    this.audio.success();
    this.toast('Circuit bridged at the board.', 'evidence');
    this.syncObjectives(); this.refreshHud();
  }

  updateCircuitFlags() {
    const s = this.state;
    const on = s.mall.circuits.filter(c => c.on).length;
    s.flags.circuitsRestored = on;
    if (on >= s.mall.circuits.length) s.flags.chorusCalm = true;
    if (on >= 3) s.flags.mallBlackout = false;
  }

  handleGlyph(entry) {
    const s = this.state;
    if (s.flags.secretPassage) { this.toast('The plate is cold now. The passage is open.'); return; }
    const key = 'glyph_' + entry.data.index;
    if (s.flags[key]) { this.toast('This plate is already lit.'); return; }
    s.flags[key] = true;
    s.flags.mirrorAligned = (s.flags.mirrorAligned || 0) + 1;
    this.audio._tone(120 + entry.data.index * 60, 0.6, 'sine', 0.05, 0, 260);
    this.state.addDread(3);
    if (s.flags.mirrorAligned >= 3) {
      s.flags.secretPassage = true;
      const d = this.world.getDoor('secretDoor');
      if (d) {
        d.locked = false;
        this.world.setDoorOpen('secretDoor', true);
        const e = this.world.interactables.find(x => x.id === 'door:secretDoor');
        if (e) e.enabled = true;
      }
      this.audio.success();
      this.audio.stinger();
      this.player.shake = 0.9;
      this.toast('Three plates lit. A seam in the wall gives way.', 'evidence');
      this.ui.subtitle('', 'The ward has been waiting for someone to knock.', 'whisper');
    } else {
      this.toast(`Carved plate lit (${s.flags.mirrorAligned}/3).`, '');
    }
    this.syncObjectives();
  }

  loopDoor(door) {
    if (!this.player.torchOn) {
      door.locked = false;
      this.world.setDoorOpen('loopDoor', true);
      this.audio.success();
      this.toast('In the dark, the door has a handle after all.', 'evidence');
      this.state.flags.foundHidden = true;
      this.ui.subtitle('', 'The corridor lets you through. It was never a corridor.', 'whisper');
      this.syncObjectives();
    } else {
      const p = this.player;
      this.ui.fadeOut(() => {
        p.pos.set(-56.5, p.pos.y, 25);
      }, 320);
      this.audio.whisper(0.5);
      this.state.addDread(12);
      this.ui.subtitle('', 'You are back where you started. The door is still locked.', 'whisper');
      this.toast('The corridor refuses to end while you are looking at it.', 'warn');
    }
  }

  showKeypadForDoor(door) {
    this.ui.showKeypad({
      title: door.label,
      desc: 'A four digit code is required.',
      hint: door.id === 'shopW3' ? 'The security log references an override.' : '',
      onSubmit: (code) => {
        if (door.code && code === door.code) {
          door.locked = false;
          this.world.setDoorOpen(door.id, true);
          this.state.flags.w3Open = true;
          this.toast('Override accepted. The unit opens.', 'evidence');
          return { ok: true };
        }
        return { ok: false };
      },
    });
  }

  submitCode(data, code) {
    if (code !== data.code) return { ok: false };
    const s = this.state;
    if (data.flag) s.flags[data.flag] = true;
    if (data.flag === 'safe205Open') {
      this.world.setInteractEnabled('pickMasterKey', true);
      this.world.setInteractEnabled('safe205', false);
      this.toast('The safe opens. A master key and a guest card are inside.', 'evidence');
      this.audio.success();
    }
    if (data.flag === 'w3Open') {
      const d = this.world.getDoor('shopW3');
      if (d) { d.locked = false; this.world.setDoorOpen('shopW3', true); }
      this.audio.success();
      this.toast('Unit W3 override accepted.', 'evidence');
    }
    if (data.openDoor) {
      const d = this.world.getDoor(data.openDoor);
      if (d) { d.locked = false; this.world.setDoorOpen(d.id, true); }
    }
    this.syncObjectives();
    this.refreshHud();
    return { ok: true };
  }

  handleInspect(entry) {
    const ev = entry.data.event;
    if (ev === 'inspectStore') {
      this.registerStoreInspection(entry.data.store);
      this.state.addDread(2);
      return;
    }
    if (ev === 'openHiddenUnit') {
      const d = this.world.getDoor('hiddenUnitDoor');
      if (d) {
        d.locked = false;
        this.world.setDoorOpen('hiddenUnitDoor', true);
        const e = this.world.interactables.find(x => x.id === 'door:hiddenUnitDoor');
        if (e) e.enabled = true;
      }
      this.audio.doorSlam();
      this.audio.stinger();
      this.toast('The back wall swings inward. Behind it: carpet, wallpaper, and a corridor that should not fit.', 'evidence');
      this.state.addDread(10);
      return;
    }
    if (ev === 'whisper214') {
      this.state.flags.heardWhisper = true;
      this.state.addDread(10);
      this.audio.whisper(0.2);
      this.ui.subtitle('', 'A voice behind the wall, counting doors. It has reached four hundred and twelve. It does not stop.', 'whisper');
      return;
    }
    if (ev === 'chorusFountain') {
      this.audio.whisper(-0.3);
      this.ui.subtitle('', 'The fountain is dry. Under the rim, something is dripping in time with your pulse.', 'whisper');
      this.state.addDread(5);
      return;
    }
    if (ev === 'chorusSpeakers') {
      this.audio.static(1.1);
      this.ui.subtitle('A VOICE IN THE CEILING', 'Attention, shoppers. The Galleria is now closed. The Galleria has always been closed. Please continue shopping.', 'whisper');
      this.state.addDread(7);
      return;
    }
    if (ev === 'chorusLoop') {
      this.audio.whisper(0.6);
      this.ui.subtitle('', 'The wallpaper is warm. Behind it, a corridor is being walked up and down, up and down.', 'whisper');
      this.state.addDread(6);
      return;
    }
    if (ev === 'wardenNoise') {
      this.audio.distantThud();
      this.ui.subtitle('', 'Something heavy turns over in the dark, far below the last car.', 'whisper');
      this.state.addDread(6);
      return;
    }
    this.ui.subtitle('', entry.label + '. It does not explain itself.', 'whisper');
    this.state.addDread(2);
  }

  talkToVoss() {
    const s = this.state;
    s.flags.metGuest = true;
    const line = s.flags.vossAsked
      ? '"You are still here," Mrs Voss says. "Then it has not signed you yet. Sit with me. The clock is wrong, but it is patient."'
      : '"You are the duty manager." She does not turn around. "I booked this room in 1998. The hotel has been very kind. It has not let me leave."';
    this.ui.showDialogue({
      speaker: 'MRS VOSS', line, kicker: 'ROOM 203',
      choices: [
        { text: 'Ask about the eighth door in the corridor.', action: () => {
          s.flags.vossAsked = true;
          this.audio.whisper(0.1);
          this.ui.showDialogue({
            speaker: 'MRS VOSS',
            line: '"There are seven doors on the plan. There are eight in the corridor. The eighth is not a room. It is a promise. If you open it, do not sign anything it offers you. It will offer you a pen first. It is always the pen."',
            choices: [
              { text: 'Tell her to leave the hotel tonight.', action: () => {
                s.flags.guestRescued = true;
                this.toast('Mrs Voss will leave before 02:11. One name removed from the queue.', 'evidence');
                this.audio.success();
                this.syncObjectives();
              } },
              { text: 'Ask what is behind the pen.' },
              { text: 'Leave.' },
            ],
          });
        } },
        { text: 'Ask whether she has seen the Concierge.', action: () => {
          this.ui.showDialogue({
            speaker: 'MRS VOSS',
            line: '"Every night at 02:11. He carries a suitcase that is always empty. He says he is sorry. I believe him. That is the worst part."',
            choices: [{ text: 'Leave.' }],
          });
        } },
        { text: 'Leave her in peace.' },
      ],
    });
  }

  /* ================= finales ================= */
  hotelFinale(kind) {
    const texts = {
      seal: ['Seal the ledger', 'You will sign the last page and close the book. The Meridian will keep its guests. You will keep nothing — not even the shift.'],
      expose: ['Call the press', 'You will take the ledger, the ward file, and the photographs to the street. The hotel will close. The queue will need a new address.'],
      leave: ['Step through the mirror', 'You will walk into the reflection and out of the guest list. The building will let you go. It will not let you come back.'],
    };
    const [label, desc] = texts[kind] || texts.seal;
    this.ui.showDialogue({
      speaker: 'THE CONCIERGE',
      line: `He sets down the suitcase. "Every shift ends with a decision. ${desc} Choose with your eyes open. I did not."`,
      kicker: 'THE THIRD FLOOR · 02:11',
      choices: [
        { text: label, action: () => {
          this.state.choice = { ...(this.state.choice || {}), hotel: kind };
          this.state.flags.hotelChoice = kind;
          this.audio.success();
          this.toast('Decision recorded: ' + label, 'evidence');
          if (this.state.mode !== 'story') return;
          this.syncObjectives();
          setTimeout(() => this.hotelChapterEnd(kind), 500);
        } },
        { text: 'Not yet. I need more time.' },
      ],
    });
  }

  hotelChapterEnd(kind) {
    const lines = {
      seal: 'You sign the last page. The ink is warm. The corridor shortens by one door, and the Meridian settles into itself like a building going to sleep.\n\nSomewhere across the road, the lights of the Galleria come on.',
      expose: 'You take the ledger under your coat and walk out through a fire exit that was not there on the way in. The street is empty. The Galleria across the road is lit, and its doors are open.\n\nYour telephone rings. The number is the Meridian\'s.',
      leave: 'You step into the mirror. There is no impact, no cold — only the sensation of being removed from a list. Behind you, the Concierge picks up your name card and files it under STAFF.\n\nYou come out in a shopping centre, eleven years closed, with the lights on.',
    };
    this.ui.showChapterCard({
      kicker: 'CHAPTER ONE COMPLETE', title: 'THE MERIDIAN',
      text: lines[kind] + '\n\nYour shift at the Galleria begins at 09:20.',
      button: 'CROSS THE ROAD',
      onContinue: () => this.travelChapter('mall'),
    });
    this.audio.setScene('hotel');
  }

  mallFinale() {
    const s = this.state;
    this.ui.showDialogue({
      speaker: 'THE LEDGER',
      line: 'The last page is a contract. The ink is fresh. Every missing guest has signed it, and there is a space at the bottom with your name already written in it.\n\nYou can seal it. You can take it to the street. Or you can sign, and become the thing that keeps the property occupied.',
      kicker: 'UNIT W3 · 02:11',
      choices: [
        { text: 'Seal the ledger and let the building sleep.', action: () => { s.choice = { ...(s.choice || {}), mall: 'seal' }; s.flags.mallChoice = 'seal'; this.endGame('computed'); } },
        { text: 'Take the file. Expose both properties.', action: () => { s.choice = { ...(s.choice || {}), mall: 'expose' }; s.flags.mallChoice = 'expose'; this.endGame('computed'); } },
        { text: 'Sign the last page. Stay on shift.', action: () => { s.choice = { ...(s.choice || {}), mall: 'leave' }; s.flags.mallChoice = 'leave'; this.endGame('computed'); } },
        { text: 'Step back. Not yet.' },
      ],
    });
  }

  computeEnding() {
    const h = this.state.choice?.hotel;
    const m = this.state.choice?.mall;
    if (h === 'leave' && m === 'leave') return 'through-glass';
    if (h === 'expose' || m === 'expose') return 'record';
    if (h === 'seal' && m === 'seal') return 'long-night';
    return 'night-shift';
  }

  endGame(id) {
    if (this.gameOver) return;
    if (id === 'computed') id = this.computeEnding();
    this.gameOver = true;
    this.state.ending = id;
    this.paused = true;
    this.cameraMode = false;
    this.input.releaseLock();
    this.ui.closeOverlay(true);
    this.ui.el.journal.classList.add('hidden');
    this.ui.camEl.classList.remove('on');
    document.getElementById('game').style.filter = '';
    this.audio.setDread(0);
    this.audio.stinger();
    const ends = {
      'long-night': {
        kicker: 'ENDING 1 OF 4', title: 'THE LONG NIGHT',
        text: `You seal both ledgers. The Meridian sleeps. The Galleria sleeps. The queue stays exactly where it is, filed neatly, waiting for a night manager who will never arrive.\n\nYou walk out at 02:11. The street is empty. Your name is not in either ledger.\n\nIt is also not on any payroll. You go home. You do not dream. In the morning, you cannot remember which property you worked in, only that the corridor had eight doors and you counted them twice.`,
      },
      record: {
        kicker: 'ENDING 2 OF 4', title: 'THE RECORD',
        text: `By noon, the photographs are on the front page: the ward ledger, the clock wall, the project file stamped 02:11. Meridian Group issues a single statement denying the existence of Property 07.\n\nBy evening, both buildings are sealed. The queue is not.\n\nYou keep the negatives. For a while, the knocking stops. Then it starts again, from inside a filing cabinet, at 02:11. You have exposed the building. You have not emptied it. Somewhere, a new property is being drawn up with your name on the deeds.`,
      },
      'through-glass': {
        kicker: 'ENDING 3 OF 4', title: 'THROUGH THE GLASS',
        text: `You step into the mirror in the Meridian and out of the reflection in Unit W3. The Galleria is warm. The lights are on. The food hall is open, and there is a queue at every counter.\n\nYou are not on it. You are behind it.\n\nAt 02:11 a new duty manager walks in, holding a ledger and a torch, and asks whether the property is closed. You tell them it is always open. You offer them a pen. It is always the pen.`,
      },
      'night-shift': {
        kicker: 'ENDING 4 OF 4', title: 'THE NIGHT SHIFT',
        text: `You seal one ledger and expose the other. The Meridian closes; the Galleria stays open, held by the paperwork you did not sign. The queue splits between them — some filed, some free, all still waiting.\n\nMeridian Group promotes you. The letter arrives at 02:11. It does not give a property. It gives a corridor.\n\nYou take the job. The pay is good. The shift never ends.`,
      },
      survivor: {
        kicker: 'SURVIVAL CHALLENGE', title: 'STILL ON SHIFT',
        text: `02:11 comes and goes, and you are still breathing, still holding evidence, still not on the ledger.\n\nThe Warden loses your sound in the dark. The Chorus tidies the shops around the space where you were standing. The Tenant finds an empty mirror.\n\nYou have survived one night at the Galleria. The building has survived every night. It can wait.`,
      },
      dead: {
        kicker: 'SHIFT ENDED', title: 'THE QUEUE',
        text: 'The corridor takes your name and files it with the others. There is no body to recover. There is a new line in the ledger, in your handwriting, dated 02:11.',
      },
    };
    const e = ends[id] || ends['night-shift'];
    this.ui.showEnding({
      kicker: e.kicker, title: e.title, text: e.text, stats: this.endingStats(),
      continueLabel: null,
    });
  }

  endingStats() {
    const s = this.state;
    return [
      ['EVIDENCE', s.documents.length + s.recordings.length + s.photos.length],
      ['DEDUCTIONS', s.deductions.length],
      ['ENCOUNTERS', s.stats.encounters],
      ['SHIFT TIME', `${Math.floor(s.playTime / 60)}m ${Math.floor(s.playTime % 60)}s`],
    ];
  }

  /* ================= objectives ================= */
  syncObjectives() {
    if (!this.inGame || this.chapterInfo === null) return;
    const s = this.state;
    const f = s.flags;
    const defs = [];
    if (s.mode === 'story') {
      if (this.chapter === 'hotel') {
        defs.push(
          { id: 'h-in', text: 'Check in the three pending arrivals at reception', phase: 'shift', done: () => f.checkedInAll },
          { id: 'h-lift', text: 'Repair the lift relay from the reception terminal', phase: 'shift', done: () => f.elevatorFixed },
          { id: 'h-206', text: 'Service and prepare Suite 206 for the estate', phase: 'shift', done: () => f.room206Prepared },
          { id: 'h-ledger', text: 'Read the guest ledger at reception', phase: 'both', done: () => s.documents.includes('ledger') },
          { id: 'h-boiler', text: 'Purge the boiler in the basement — two fuses', phase: 'shift', done: () => f.boilerFixed },
          { id: 'h-power', text: 'Restore power at the maintenance breaker', phase: 'after', done: () => f.powerRestored },
          { id: 'h-214', text: 'Open Room 214 with a master key from the suite safe', phase: 'after', done: () => f.room214Open },
          { id: 'h-secret', text: 'Find the ward: light three carved plates in the boiler room', phase: 'after', done: () => f.secretPassage },
          { id: 'h-third', text: 'Take the brass key to the third floor', phase: 'after', done: () => f.floor3Open },
          { id: 'h-final', text: 'Decide what happens to the Meridian', phase: 'after', done: () => !!f.hotelChoice },
        );
      } else {
        defs.push(
          { id: 'm-insp', text: 'Inspect three Galleria stores', phase: 'shift', done: () => (f.inspectedStores || 0) >= 3 },
          { id: 'm-cine', text: 'Restore the cinema circuit', phase: 'shift', done: () => s.mall.circuits.find(c => c.id === 'cinema')?.on },
          { id: 'm-park', text: 'Restore the parking circuit', phase: 'shift', done: () => s.mall.circuits.find(c => c.id === 'parking')?.on },
          { id: 'm-arm', text: 'Arm the security grid from the security terminal', phase: 'shift', done: () => f.securityArmed },
          { id: 'm-log', text: 'Read the security log at the console', phase: 'both', done: () => s.documents.includes('mallSecurityLog') },
          { id: 'm-w3', text: 'Find the unit that is not on the plan', phase: 'after', done: () => f.w3Open },
          { id: 'm-hidden', text: 'Enter the section behind Unit W3', phase: 'after', done: () => f.foundHidden },
          { id: 'm-file', text: 'Recover the Meridian project file', phase: 'after', done: () => s.documents.includes('hiddenFile') },
          { id: 'm-final', text: 'Decide what happens to the Galleria', phase: 'after', done: () => !!f.mallChoice },
        );
      }
    } else if (s.mode === 'survival') {
      defs.push(
        { id: 'sv-time', text: 'Survive until 02:11', phase: 'after', done: () => false },
        { id: 'sv-ev', text: 'Bank three pieces of evidence', phase: 'after', done: () => (s.documents.length + s.photos.length) >= 3 },
      );
    } else {
      defs.push(
        { id: 'ex-1', text: 'Explore the property at your own pace', phase: 'after', done: () => false },
        { id: 'ex-2', text: 'Recover the files that explain 02:11', phase: 'after', done: () => s.documents.length >= 6 },
      );
    }

    for (const def of defs) {
      const visible = def.phase === 'both' || def.phase === s.phase;
      const exists = s.objectives.some(o => o.id === def.id);
      if (visible && !exists) s.addObjective(def.text, def.id, this.chapter);
      if ((visible || exists) && def.done() && s.completeObjective(def.id)) {
        this.toast('Objective complete: ' + def.text, 'evidence');
        this.audio.success();
      }
    }

    if (s.mode === 'story' && this.chapter === 'hotel' && s.phase === 'shift') {
      if (f.checkedInAll && f.room206Prepared && f.boilerFixed) this.afterHoursHotel();
    }
    if (s.mode === 'story' && this.chapter === 'mall' && s.phase === 'shift') {
      const on = s.mall.circuits.filter(c => c.on).length;
      if ((f.inspectedStores || 0) >= 3 && f.securityArmed && on >= 2) this.afterHoursMall();
    }
    this.refreshHud();
  }

  setupObjectives(initial = false) {
    this.syncObjectives();
    if (initial) this.ui.renderJournal();
  }

  afterHoursHotel() {
    if (this.transitioning || this.state.phase === 'after') return;
    this.transitioning = true;
    const s = this.state;
    s.phase = 'after';
    s.hotel.clock = 2 * 60 + 11;
    this.applyLights();
    this.audio.thunder();
    this.audio.stinger();
    this.entities?.setAggression();
    this.syncObjectives();
    this.ui.showChapterCard({
      kicker: '19:26 — SHIFT CHANGE', title: 'THE LIGHTS GO OUT',
      text: 'The lift relay dies. The corridor lights follow it, one bank at a time, until only the emergency strips are left.\n\nThe ledger is still open at reception. The front doors will not open. Somewhere above you, on the second floor, a guest is knocking from the inside of a room.\n\nFind a fuse. Bridge the maintenance board. Then go and look at what the hotel has been keeping behind its wallpaper.',
      button: 'STEP INTO THE CORRIDOR',
      onContinue: () => { this.transitioning = false; this.paused = false; this.input.requestLock(); this.last = performance.now(); },
    });
  }

  afterHoursMall() {
    if (this.transitioning || this.state.phase === 'after') return;
    this.transitioning = true;
    const s = this.state;
    s.phase = 'after';
    s.mall.clock = 2 * 60 + 11;
    s.flags.wardenAwake = true;
    s.flags.mallBlackout = true;
    this.applyLights();
    this.audio.thunder();
    this.audio.stinger();
    this.entities?.setAggression();
    this.syncObjectives();
    this.ui.showChapterCard({
      kicker: '02:11 — CLOSING', title: 'THE GALLERIA STAYS OPEN',
      text: 'Every shutter in the building comes down at once. The PA clicks on, plays four seconds of a page with no operator, and goes quiet.\n\nIn the west wing, a unit that is not on the plan has power. In the parking deck, something heavy has started to walk.\n\nFind Unit W3. Do not run unless you have to. And when you find a door with no handle, remember that the corridor only ends when you stop looking at it.',
      button: 'CONTINUE THE SHIFT',
      onContinue: () => { this.transitioning = false; this.paused = false; this.input.requestLock(); this.last = performance.now(); },
    });
  }

  /* ================= elevator / travel ================= */
  openElevatorMenu(currentFloor = 1) {
    const s = this.state;
    const f = s.flags;
    const after = s.phase === 'after';
    const powerOk = !(after && this.chapter === 'hotel' && !f.powerRestored && s.mode === 'story');
    const floors = [
      { id: 1, name: 'LOBBY', available: true },
      { id: 2, name: 'GUEST ROOMS', available: powerOk && (f.elevatorFixed || s.mode !== 'story'), reason: !powerOk ? 'NO POWER' : 'RELAY DEAD' },
      { id: 3, name: 'PRIVATE FLOOR', available: powerOk && !!s.inventory.floor3Key, reason: !s.inventory.floor3Key ? 'KEY REQUIRED' : 'NO POWER' },
    ];
    this.ui.showElevator(floors, currentFloor);
  }

  travelFloor(id) {
    const s = this.state;
    if (id === 2 && s.mode === 'story' && !s.flags.elevatorFixed) {
      this.ui.closeOverlay(); this.toast('The lift relay is dead. Maintenance can repair it from the reception terminal.', 'warn'); return;
    }
    if (id === 3 && !s.inventory.floor3Key) {
      this.ui.closeOverlay(); this.toast('Third floor requires a key you do not have.', 'warn'); return;
    }
    if (s.phase === 'after' && s.mode === 'story' && !s.flags.powerRestored) {
      this.ui.closeOverlay(); this.toast('The lift has no power. Restore the basement board.', 'warn'); return;
    }
    const dest = this.chapterInfo?.elevators?.[id];
    if (!dest) { this.ui.closeOverlay(); return; }
    this.ui.closeOverlay(true);
    this.audio.elevator();
    this.ui.fadeOut(() => {
      this.player.spawn(dest.x, dest.y, dest.z, dest.yaw);
      if (id === 3) { s.flags.floor3Open = true; this.toast('Third floor. The corridor smells of warm wallpaper.', 'warn'); }
      else this.toast(dest.name, '');
      this.syncObjectives();
      this.audio.door();
      this.last = performance.now();
    }, 480);
  }

  travelChapter(chapter) {
    if (!this.inGame) return;
    const wasStory = this.state.mode === 'story';
    const s = this.state;
    this.ui.closeOverlay(true);
    this.ui.el.journal.classList.add('hidden');
    this.ui.el.ending.classList.add('hidden');
    this.ui.camEl.classList.remove('on');
    this.cameraMode = false;
    document.getElementById('game').style.filter = '';
    this.ui.fadeOut(() => {
      this.buildChapter(chapter);
      this.chapter = chapter;
      s.chapter = chapter;
      if (wasStory) {
        s.phase = 'shift';
        s.mall.clock = 9 * 60 + 20;
        s.health = Math.max(s.health, 70);
        s.stamina = 100;
        s.battery = Math.max(s.battery, 55);
        this.applyLights();
        this.entities?.setAggression();
      } else {
        s.phase = 'after';
      }
      this.paused = false;
      this.gameOver = false;
      this.ui.showHud(true);
      this.ui.refreshHud();
      this.syncObjectives();
      this.last = performance.now();
      if (chapter === 'mall' && wasStory) {
        this.ui.showChapterCard({
          kicker: 'CASE 07-13 · THE GALLERIA', title: '09:20 — OPENING INSPECTION',
          text: 'The Galleria has been closed for seventeen years, but the power is on in the east wing and the escalators are running.\n\nYou have one shift to certify the property: inspect three stores, restore the cinema and parking circuits, arm the security grid, and read the night log.\n\nThe management terminal is in the security office behind the loading dock. The keys are in the maintenance room.',
          button: 'BEGIN INSPECTION',
          onContinue: () => { this.paused = false; this.input.requestLock(); this.last = performance.now(); },
        });
      } else if (!wasStory) {
        this.ui.showChapterCard({
          kicker: 'FREE ROAM', title: this.chapterInfo.title,
          text: 'Travel between properties from the pause menu. Nothing here will corner you.',
          button: 'CONTINUE',
          onContinue: () => { this.paused = false; this.input.requestLock(); this.last = performance.now(); },
        });
      }
    }, 600);
  }

  /* ================= CCTV ================= */
  openCameraMonitor() {
    if (!this.world?.cameras?.length) { this.toast('No camera feeds available.', 'warn'); return; }
    this.ui.closeOverlay(true);
    this.ui.openCameras();
  }

  startCameraMode() {
    this.cameraMode = true;
    this.paused = false;
    this.input.releaseLock();
    this.audio.static(0.5);
    this.ui.el.hud.classList.add('hidden');
    this.ui.el.touch.classList.add('hidden');
    this.engine.camera.fov = 58;
    this.engine.camera.updateProjectionMatrix();
    this.last = performance.now();
  }

  endCameraMode() {
    this.cameraMode = false;
    this.ui.el.hud.classList.remove('hidden');
    if (this.input.isTouch) this.ui.el.touch.classList.remove('hidden');
    this.engine.camera.fov = 72;
    this.engine.camera.updateProjectionMatrix();
    this.paused = false;
    this.last = performance.now();
    if (!this.input.isTouch) this.input.requestLock();
  }

  /* ================= saves ================= */
  saveGame(slot = 1, silent = false) {
    if (!this.player) return false;
    const s = this.state;
    s.settings = { ...this.settings };
    const data = {
      state: s.serialize(),
      mode: s.mode, phase: s.phase,
      chapter: this.chapter,
      player: { x: this.player.pos.x, y: this.player.pos.y, z: this.player.pos.z, yaw: this.player.yaw },
      snapshot: {
        funds: this.chapter === 'hotel' ? s.hotel.funds : s.mall.funds,
        evidence: s.documents.length + s.recordings.length + s.photos.length,
        playTime: Math.floor(s.playTime / 60),
        objectives: s.objectives.filter(o => !o.done).map(o => o.text),
      },
    };
    const ok = Saves.write(slot, data);
    if (ok) {
      s.stats.saves++;
      if (!silent) this.audio.success();
    }
    return ok;
  }

  loadGame(slot = 1) {
    const d = Saves.read(slot);
    if (!d) return false;
    try {
      this.state.reset(d.state?.mode || 'story');
      this.state.load(d.state || {});
      this.settings = { ...this.settings, ...this.state.settings };
      this.applySettingsToSystems();
      this.inGame = true;
      this.gameOver = false;
      this.cameraMode = false;
      this.paused = false;
      this.transitioning = false;
      this.ui.hideEnding();
      this.ui.showMenu(false);
      this.ui.showHud(true);
      this.ui.closeOverlay(true);
      this.buildChapter(d.chapter || this.state.chapter, { spawn: d.player });
      this.state.phase = d.state?.phase || this.state.phase;
      this.applyLights();
      this.entities?.setAggression();
      this.setupObjectives(true);
      this.ui.refreshHud();
      this.ui.renderJournal();
      this.audio.setScene(this.chapter);
      this.last = performance.now();
      this.ui.toast('Shift restored.', 'evidence');
      if (!this.input.isTouch) this.input.requestLock();
      return true;
    } catch (e) {
      console.error('load failed', e);
      this.ui.toast('That save could not be restored.', 'warn');
      return false;
    }
  }

  quitToMenu() {
    if (this.inGame && this.player && !this.gameOver) this.saveGame(0, true);
    this.inGame = false;
    this.paused = true;
    this.gameOver = false;
    this.cameraMode = false;
    this.transitioning = false;
    this.input.releaseLock();
    this.ui.closeOverlay(true);
    this.ui.el.journal.classList.add('hidden');
    this.ui.el.ending.classList.add('hidden');
    this.ui.camEl.classList.remove('on');
    this.ui.el.hud.classList.add('hidden');
    this.ui.el.touch.classList.add('hidden');
    document.getElementById('game').style.filter = '';
    this.engine.camera.fov = 72;
    this.engine.camera.updateProjectionMatrix();
    this.disposeChapter();
    this.ui.showMenu(true);
    this.audio.setDread(0);
    this.audio.setIntensity(0);
  }

  /* ================= misc ================= */
  connectClues(a, b) {
    if (a === b) return null;
    const found = CONNECTIONS.find(c => (c.a === a && c.b === b) || (c.a === b && c.b === a));
    if (!found) return null;
    if (this.state.deductions.some(d => d === found.title)) return found;
    this.state.deductions.push(found.title);
    this.state.stats.deductions = (this.state.stats.deductions || 0) + 1;
    this.audio.success();
    this.state.evidenceCount = this.state.documents.length + this.state.recordings.length + this.state.photos.length;
    return found;
  }

  safeZoneAt(pos) {
    if (this.chapter !== 'mall' || !this.state.flags.securityArmed) return false;
    return pos.x > 31 && pos.x < 39 && pos.z > 45 && pos.z < 53 && Math.abs(pos.y) < 3;
  }

  survivalRemaining() {
    const t = Math.max(0, Math.ceil(this.survivalTime ?? 300));
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  }

  modeNote() {
    const m = this.state.mode;
    if (m === 'story') return 'Story mode. Management and investigation are active. Your choices determine one of four endings.';
    if (m === 'survival') return 'Survival mode. No management. Survive until 02:11. The Warden hunts sound.';
    if (m === 'relaxed') return 'Relaxed exploration. No damage. Use pause to travel between properties.';
    return 'Free exploration. Entities are present but will not close the distance. Use pause to travel.';
  }

  caseNotes() {
    const f = this.state.flags;
    const s = this.state;
    if (this.chapter === 'hotel') {
      return `<p>The Meridian keeps a ledger of every guest. Management insists Room 214 does not exist, but housekeeping receives invoices for it.</p>
      <p>${s.documents.includes('ledger') ? 'The ledger lists your name in a hand identical to your own, dated 02:11.' : 'The ledger at reception has not been read.'}</p>
      <p>${f.boilerFixed ? 'The boiler has been purged. The pressure gauge is wrong.' : 'The boiler in B1 is running hot and must be purged with two fuses.'}</p>
      <p>${f.secretPassage ? 'The ward behind the boiler room is open. The ledger there describes a "Long Stay" programme.' : 'Three carved plates in the boiler room appear to form a lock.'}</p>
      <p>${f.room214Open ? 'Room 214 is open. Its clocks are all four minutes slow.' : 'Room 214 is sealed. A master key is kept in a suite safe on the second floor.'}</p>`;
    }
    return `<p>The Galleria closed in 2009. Its footfall counters have never stopped. It shares a boiler, a tunnel and a night shift with the hotel.</p>
    <p>${f.inspectedStores >= 3 ? 'Three stores inspected. None of them stocked what the ledgers claim.' : 'Three stores require physical or terminal inspection.'}</p>
    <p>${f.securityArmed ? 'Security grid armed. The office will hold against the Warden.' : 'The security grid is disarmed. The office is not a safe room.'}</p>
    <p>${f.w3Open ? 'Unit W3 is open. It does not appear on any plan.' : 'A unit labelled W3 exists in the security override list. No such unit is on the plan.'}</p>
    <p>${s.documents.includes('hiddenFile') ? 'Project Meridian 07 confirms both properties are one room viewed from opposite sides.' : 'The project file is behind the section that is not on the plan.'}</p>`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__game = new Game();
});
