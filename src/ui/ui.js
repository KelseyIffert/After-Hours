import { Saves } from '../core/save.js';
import { DOCS, RECORDINGS, CONNECTIONS } from '../data/documents.js';
import { GAME_MODES } from '../core/state.js';
import { clock24, money, clamp } from '../core/utils.js';

const $ = (id) => document.getElementById(id);
const INV_DESC = {
  torch: ['Service torch', 'Rechargeable, 100% charged at shift start. Drains while lit.'],
  camera: ['Instant camera', 'Press C to photograph evidence. Produces a physical print.'],
  film: ['Film packs', 'Each photograph uses one pack.'],
  battery: ['Spare battery', 'Press B or use from inventory to restore torch charge.'],
  medkit: ['First aid kit', 'Use to restore 45 health.'],
  fuse: ['Ceramic fuse', 'Bridges a dead circuit or completes a boiler purge.'],
  staffKey: ['Staff pass key', 'Opens housekeeping and service areas.'],
  masterKey: ['Master key', 'Opens every guest room on the second floor. Including the one without a record.'],
  floor3Key: ['Brass key, unlabelled', 'Bears the number 3 stamped into the bow. It is warm.'],
  tape: ['Audio cassette', 'Play from the journal. The tape runs longer than the label says.'],
};

export class UI {
  constructor(game) {
    this.game = game;
    this.el = {
      menu: $('menu'), boot: $('boot'), hud: $('hud'), overlay: $('overlay'), ovBody: $('ov-body'),
      ovTitle: $('ov-title'), ovKicker: $('ov-kicker'), ovClose: $('ov-close'),
      journal: $('journal'), journalBody: $('journal-body'), journalTabs: $('journal-tabs'),
      prompt: $('interact-prompt'), crosshair: $('crosshair'), subtitles: $('subtitles'),
      toasts: $('toasts'), modal: $('modal'), ending: $('ending'), touch: $('touch'),
      hudObjectives: $('hud-objectives'), status: $('hud-status'), danger: $('hud-danger'),
      hint: $('hud-hint'), compassNeedle: document.querySelector('.compass-needle'),
      compassLabel: $('compass-label'), mapCtx: null,
    };
    this.overlayMode = null;
    this.journalTab = 'objectives';
    this.docSelected = null;
    this.recSelected = null;
    this.clueSel = [];
    this.lastCam = 0;
    this.subTimer = 0;
    this.toastCount = 0;
    this._objSig = '';
    this._bind();
    this._buildCamOverlay();
  }

  _bind() {
    document.querySelectorAll('[data-menu]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.game.audio.ensure();
        this.game.audio.click();
        const a = btn.dataset.menu;
        if (a === 'new') this.game.startGame('story', true);
        else if (a === 'load') this.showLoads('load');
        else if (a === 'modes') this.showModes();
        else if (a === 'controls') this.showControls();
        else if (a === 'settings') this.showSettings();
      });
    });
    this.el.ovClose.addEventListener('click', () => this.closeOverlay());
    $('journal-close').addEventListener('click', () => this.closeJournal());
    $('end-menu').addEventListener('click', () => this.game.quitToMenu());
    $('end-continue').addEventListener('click', () => {
      if (this.endingContinue) this.endingContinue();
    });
    this.el.overlay.addEventListener('click', (e) => {
      if (e.target === this.el.overlay) this.closeOverlay();
    });
    document.getElementById('journal').addEventListener('click', (e) => {
      if (e.target.id === 'journal') this.closeJournal();
    });
    this.el.journalTabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-jtab]');
      if (!b) return;
      this.journalTab = b.dataset.jtab;
      this.game.audio.click();
      this.renderJournal();
    });
    this.el.journalBody.addEventListener('click', (e) => {
      const doc = e.target.closest('[data-docid]');
      if (doc) { this.docSelected = doc.dataset.docid; this.game.audio.paper(); this.renderJournal(); return; }
      const rec = e.target.closest('[data-recid]');
      if (rec) { this.recSelected = rec.dataset.recid; this.game.audio.static(1.4); this.renderJournal(); return; }
      const clue = e.target.closest('[data-clueid]');
      if (clue) {
        const id = clue.dataset.clueid;
        if (this.clueSel.includes(id)) this.clueSel = this.clueSel.filter(x => x !== id);
        else if (this.clueSel.length < 2) this.clueSel.push(id);
        else this.clueSel = [this.clueSel[1], id];
        this.game.audio.click();
        this.renderJournal();
        return;
      }
      if (e.target.closest('[data-connect]')) {
        if (this.clueSel.length === 2) {
          const res = this.game.connectClues(this.clueSel[0], this.clueSel[1]);
          this.game.toast(res ? res.title + ' — deduction recorded.' : 'Those two do not belong together.', res ? 'evidence' : 'warn');
          if (res) this.clueSel = [];
          this.renderJournal();
        }
        return;
      }
      if (e.target.closest('[data-clearsel]')) { this.clueSel = []; this.renderJournal(); return; }
      if (e.target.closest('[data-usemedkit]')) { this.game.useMedkit(); this.renderJournal(); return; }
      if (e.target.closest('[data-usebattery]')) { this.game.useBattery(); this.renderJournal(); return; }
      if (e.target.closest('[data-photo]')) {
        const idx = Number(e.target.closest('[data-photo]').dataset.photo);
        this.game.openPhoto(idx);
        return;
      }
    });
  }

  showBoot(show) { this.el.boot.classList.toggle('hidden', !show); }
  showMenu(show) { this.el.menu.classList.toggle('hidden', !show); }
  showHud(show) {
    this.el.hud.classList.toggle('hidden', !show);
    if (this.game.input.isTouch) this.el.touch.classList.toggle('hidden', !show);
  }

  setLocation(title, subtitle) {
    $('hud-location').textContent = title;
  }

  toast(msg, type = '') {
    if (!msg) return;
    const d = document.createElement('div');
    d.className = 'toast ' + type;
    d.textContent = msg;
    this.el.toasts.appendChild(d);
    this.toastCount++;
    setTimeout(() => d.remove(), 3600);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstChild.remove();
  }

  subtitle(who, text, cls = '') {
    const box = this.el.subtitles;
    box.innerHTML = `${who ? `<span class="who">${who}</span>` : ''}<span class="${cls}">${text}</span>`;
    box.classList.add('on');
    clearTimeout(this.subTimer);
    this.subTimer = setTimeout(() => box.classList.remove('on'), 6000);
  }

  setPrompt(entry) {
    if (!entry) {
      this.el.prompt.classList.remove('on');
      this.el.crosshair.classList.remove('active');
      return;
    }
    const label = entry.label + (entry.kind === 'door' && entry.data?.doorId ? '' : '');
    this.el.prompt.innerHTML = `<kbd>E</kbd><span>${label}</span>`;
    this.el.prompt.classList.add('on');
    this.el.crosshair.classList.add('active');
  }

  setDreadVisual(v) {
    const b = document.body;
    b.classList.remove('dread-low', 'dread-mid', 'dread-high');
    if (v > 76) b.classList.add('dread-high');
    else if (v > 46) b.classList.add('dread-mid');
    else if (v > 22) b.classList.add('dread-low');
    this.el.danger.classList.toggle('on', v > 55);
    const bar = this.el.danger.querySelector('i');
    if (bar) bar.style.width = Math.round(v) + '%';
  }

  setHiding(on) { document.body.classList.toggle('hiding', on); }

  flashDamage(relaxed = false) {
    const hit = document.querySelector('.fx-hit');
    hit.classList.add('on');
    if (relaxed) hit.style.opacity = '0.25';
    setTimeout(() => { hit.classList.remove('on'); hit.style.opacity = ''; }, 260);
  }

  flashCamera() {
    const f = document.querySelector('.fx-flash');
    f.classList.remove('on');
    void f.offsetWidth;
    f.classList.add('on');
    setTimeout(() => f.classList.remove('on'), 320);
  }

  refreshHud() {
    const s = this.game.state;
    const setBar = (id, v) => { const el = document.querySelector(`#${id} .bar > i`); if (el) el.style.width = clamp(v, 0, 100) + '%'; };
    setBar('vital-health', s.health);
    setBar('vital-stamina', s.stamina);
    setBar('vital-battery', s.battery);
    setBar('vital-dread', s.dread);
    $('hud-funds').textContent = money(this.game.chapter === 'hotel' ? s.hotel.funds : s.mall.funds);
    $('hud-supplies').textContent = this.game.chapter === 'hotel'
      ? `${s.hotel.supplies.linen} LINEN · ${s.hotel.supplies.parts} PARTS`
      : `${s.mall.circuits.filter(c => c.on).length}/${s.mall.circuits.length} CIRCUITS`;
    $('hud-evidence').textContent = s.documents.length + s.recordings.length + s.photos.length;
    $('hud-film').textContent = s.inventory.film;
    $('dot-torch').className = 'dot ' + (this.game.player?.torchOn ? 'on' : '');
    $('dot-cam').className = 'dot ' + (s.inventory.camera ? 'on' : '');
    $('dot-noise').className = 'dot ' + (this.game.player?.noise > 0.6 ? 'warn' : this.game.player?.noise > 0.3 ? 'on' : '');

    const phase = this.game.state.phase === 'after' ? 'AFTER HOURS' : 'EVENING SHIFT';
    $('hud-phase').textContent = phase;
    const clock = this.game.chapter === 'hotel' ? s.hotel.clock : s.mall.clock;
    $('hud-clock').textContent = clock24(clock);

    const mine = (o) => !o.chapter || o.chapter === this.game.chapter;
    const objs = s.objectives.filter(o => !o.done && mine(o)).slice(0, 4);
    const sig = objs.map(o => o.text).join('|') + s.objectives.filter(o => o.done).length;
    if (sig !== this._objSig) {
      this._objSig = sig;
      this.el.hudObjectives.innerHTML = objs.length
        ? objs.map(o => `<li>${o.text}</li>`).join('')
        : '<li style="color:#5c657a">All current objectives complete.</li>';
      $('hud-obj-count').textContent = s.objectives.filter(o => !o.done && mine(o)).length;
    }
    const st = this.game.entities?.getStatus?.();
    if (st && st.text) { this.el.status.textContent = st.text; this.el.status.classList.toggle('alert', st.alert); }
    else { this.el.status.textContent = this.game.hudStatus || ''; this.el.status.classList.toggle('alert', !!this.game.hudStatusAlert); }

    const yawDeg = ((-this.game.player?.yaw * 180 / Math.PI) % 360 + 360) % 360;
    if (this.el.compassNeedle) this.el.compassNeedle.style.transform = `rotate(${yawDeg}deg)`;
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    if (this.el.compassLabel) this.el.compassLabel.textContent = dirs[Math.round(yawDeg / 45) % 8];
  }

  /* ---------------- overlays ---------------- */
  openOverlay(mode, { kicker = '', title = '', body = '', wide = false } = {}) {
    this.overlayMode = mode;
    this.el.ovKicker.textContent = kicker;
    this.el.ovTitle.textContent = title;
    this.el.ovBody.innerHTML = body;
    this.el.overlay.querySelector('.overlay-panel').style.width = wide ? 'min(1180px, 96vw)' : '';
    this.el.overlay.classList.remove('hidden');
    this.game.pauseForUI();
    this._wireOverlay();
  }

  closeOverlay(silent = false) {
    this.el.overlay.classList.add('hidden');
    this.overlayMode = null;
    if (!silent) this.game.resumeFromUI();
  }

  _wireOverlay() {
    const body = this.el.ovBody;
    body.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      this.game.audio.click();
      if (this.overlayMode === 'pause') return this._pauseAction(btn.dataset.pause);
      if (this.overlayMode === 'load' || this.overlayMode === 'save') return this._slotAction(btn.dataset.slot, btn.dataset.do);
      if (this.overlayMode === 'modes') return this._modeAction(btn.dataset.mode);
      if (this.overlayMode === 'elevator') return this._elevatorAction(btn.dataset.floor);
      if (this.overlayMode === 'mgmt') return this._mgmtAction(btn.dataset.mact, btn.dataset.arg);
      if (this.overlayMode === 'dialogue') return this._dialogueAction(btn.dataset.choice);
      if (this.overlayMode === 'chapter') return this._chapterAction(btn.dataset.do);
      if (this.overlayMode === 'settings' && btn.dataset.setting === 'reset') {
        this.game.resetSettings();
        this.showSettings();
      }
      if (this.overlayMode === 'controls') { /* no-op */ }
    };
  }

  /* ---------------- pause ---------------- */
  showPause() {
    const s = this.game.state;
    const mine = (o) => !o.chapter || o.chapter === this.game.chapter;
    const objs = s.objectives.filter(o => !o.done && mine(o)).slice(0, 5);
    const extra = this.game.state.mode === 'explore' || this.game.state.mode === 'relaxed'
      ? `<div class="mgmt-actions">
           <button class="btn small" data-pause="travel-hotel">TRAVEL — HOTEL</button>
           <button class="btn small" data-pause="travel-mall">TRAVEL — MALL</button>
         </div>` : '';
    const survival = this.game.state.mode === 'survival'
      ? `<p class="panel-title" style="margin-top:18px">SURVIVAL</p><p class="panel-note">Time remaining: ${this.game.survivalRemaining()} . Evidence banked: ${s.documents.length + s.photos.length}.</p>` : '';
    this.openOverlay('pause', {
      kicker: 'SHIFT PAUSED', title: 'AFTER HOURS',
      body: `<div class="pause-grid">
        <div>
          <p class="panel-title">${this.game.chapter === 'hotel' ? 'THE MERIDIAN HOTEL' : 'MERIDIAN GALLERIA'}</p>
          <div class="mgmt-stats">
            <div class="stat"><span>FUNDS</span><b>${money(this.game.chapter === 'hotel' ? s.hotel.funds : s.mall.funds)}</b></div>
            <div class="stat"><span>EVIDENCE</span><b>${s.documents.length + s.photos.length + s.recordings.length}</b></div>
            <div class="stat"><span>HEALTH</span><b class="${s.health < 40 ? 'bad' : 'good'}">${Math.round(s.health)}%</b></div>
          </div>
          <div class="pause-actions">
            <button class="btn" data-pause="resume">RESUME SHIFT</button>
            <button class="btn" data-pause="journal">CASE JOURNAL</button>
            <button class="btn" data-pause="save">SAVE</button>
            <button class="btn" data-pause="load">LOAD</button>
            <button class="btn" data-pause="settings">SETTINGS</button>
            <button class="btn" data-pause="controls">CONTROLS</button>
            <button class="btn danger" data-pause="quit">QUIT TO TITLE</button>
          </div>
          ${extra}
          ${survival}
        </div>
        <div>
          <p class="panel-title">CURRENT OBJECTIVES</p>
          ${objs.length ? `<ul class="pause-objectives">${objs.map(o => `<li>${o.text}</li>`).join('')}</ul>` : '<p class="panel-note">Nothing outstanding. Breathe.</p>'}
          <p class="panel-note" style="margin-top:18px">${this.game.modeNote()}</p>
        </div>
      </div>`,
    });
  }

  _pauseAction(a) {
    if (!a) return;
    if (a === 'resume') this.closeOverlay();
    else if (a === 'journal') { this.closeOverlay(true); this.openJournal(); }
    else if (a === 'save') this.showSaves('save');
    else if (a === 'load') this.showLoads('load');
    else if (a === 'settings') this.showSettings();
    else if (a === 'controls') this.showControls();
    else if (a === 'quit') { this.game.quitToMenu(); }
    else if (a === 'travel-hotel') { this.game.travelChapter('hotel'); }
    else if (a === 'travel-mall') { this.game.travelChapter('mall'); }
  }

  /* ---------------- menu modals ---------------- */
  showModes() {
    const cards = Object.values(GAME_MODES).map(m => `
      <button class="mode-card ${m.id === 'story' ? 'active' : ''} ${m.id === 'survival' ? 'danger' : ''}" data-mode="${m.id}">
        <span class="tag">${m.tag}</span>
        <h3>${m.name}</h3>
        <p>${m.desc}</p>
      </button>`).join('');
    this.openOverlay('modes', {
      kicker: 'SELECT SHIFT', title: 'GAME MODES',
      body: `<div class="mode-grid">${cards}</div>
        <div class="mgmt-actions" style="margin-top:18px">
          <button class="btn" data-mode="start">BEGIN SHIFT</button>
          <button class="btn ghost" data-mode="close">CANCEL</button>
        </div>`,
    });
    this.selectedMode = 'story';
    this.el.ovBody.querySelectorAll('[data-mode]').forEach(b => {
      if (b.dataset.mode === 'start' || b.dataset.mode === 'close') return;
      b.addEventListener('click', () => {
        this.selectedMode = b.dataset.mode;
        this.el.ovBody.querySelectorAll('.mode-card').forEach(c => c.classList.toggle('active', c === b));
        this.game.audio.click();
      });
    });
  }

  _modeAction(a) {
    if (!a) return;
    if (a === 'close') this.closeOverlay();
    else if (a === 'start') this.game.startGame(this.selectedMode || 'story', true);
  }

  showSave(slot) { this.showSaves('save'); }
  showSaves(mode) {
    this.saving = mode === 'save';
    const slots = Saves.slots();
    const rows = slots.map(s => {
      const info = s.empty
        ? `<div class="slot-title">SLOT ${s.slot + 1} — EMPTY</div><div class="slot-meta">No shift recorded</div>`
        : `<div class="slot-title">SLOT ${s.slot + 1} — ${s.chapter === 'hotel' ? 'HOTEL' : 'MALL'} · ${s.phase === 'after' ? 'AFTER HOURS' : 'SHIFT'}</div>
           <div class="slot-meta">${s.mode} · ${money(s.funds || 0)} · ${s.evidence || 0} evidence · ${new Date(s.savedAt).toLocaleString()}</div>`;
      const acts = mode === 'save'
        ? `<button class="btn small" data-slot="${s.slot}" data-do="write">${s.empty ? 'SAVE HERE' : 'OVERWRITE'}</button>`
        : `<button class="btn small" data-slot="${s.slot}" data-do="load" ${s.empty ? 'disabled' : ''}>LOAD</button>
           <button class="btn small ghost" data-slot="${s.slot}" data-do="delete" ${s.empty ? 'disabled' : ''}>DELETE</button>`;
      return `<div class="slot"><div class="slot-info">${info}</div><div class="slot-actions">${acts}</div></div>`;
    }).join('');
    this.openOverlay(mode, {
      kicker: mode === 'save' ? 'RECORD THE SHIFT' : 'RESTORE A SHIFT', title: mode === 'save' ? 'SAVE GAME' : 'LOAD GAME',
      body: `${rows}<div class="mgmt-actions" style="margin-top:16px"><button class="btn ghost" data-pause="back">BACK</button></div>`,
    });
    if (mode === 'load' && !Saves.hasAny()) {
      this.el.ovBody.insertAdjacentHTML('afterbegin', '<p class="panel-note" style="margin-bottom:14px">No saved shifts on this device.</p>');
    }
    this._wireSlotBack();
  }

  showLoads() {
    this.showSaves('load');
  }

  _wireSlotBack() {
    const back = this.el.ovBody.querySelector('[data-pause="back"]');
    if (back) back.addEventListener('click', () => {
      if (this.game.inGame) this.showPause();
      else this.closeOverlay();
    });
  }

  _slotAction(slot, action) {
    if (!slot) return;
    const idx = Number(slot);
    if (action === 'load') {
      if (this.game.loadGame(idx)) {
        this.el.overlay.classList.add('hidden');
        this.overlayMode = null;
      }
    } else if (action === 'write') {
      if (this.game.saveGame(idx)) {
        this.toast('Shift recorded in slot ' + (idx + 1), 'evidence');
        this.showSaves('save');
      } else {
        this.toast('Save failed — storage may be full.', 'warn');
      }
    } else if (action === 'delete') {
      Saves.remove(idx);
      this.showSaves(this.saving ? 'save' : 'load');
      this.toast('Slot cleared.');
    }
  }

  showSettings() {
    const st = this.game.state.settings;
    this.openOverlay('settings', {
      kicker: 'SYSTEM', title: 'SETTINGS',
      body: `<div class="settings-row"><span>MASTER VOLUME</span><input type="range" min="0" max="1" step="0.05" value="${st.volume}" data-set="volume"></div>
        <div class="settings-row"><span>LOOK SENSITIVITY</span><input type="range" min="0.3" max="2.5" step="0.05" value="${st.sensitivity}" data-set="sensitivity"></div>
        <div class="settings-row"><span>INVERT LOOK Y</span><input type="checkbox" data-set="invertY" ${st.invertY ? 'checked' : ''}></div>
        <div class="settings-row"><span>CAMERA</span><select data-set="camMode"><option value="first" ${st.camMode === 'first' ? 'selected' : ''}>FIRST PERSON</option><option value="third" ${st.camMode === 'third' ? 'selected' : ''}>THIRD PERSON</option></select></div>
        <div class="settings-row"><span>RENDER QUALITY</span><select data-set="quality"><option value="high" ${st.quality === 'high' ? 'selected' : ''}>HIGH</option><option value="low" ${st.quality === 'low' ? 'selected' : ''}>LOW</option></select></div>
        <p class="panel-note" style="margin-top:18px">Settings are stored on this device. The game auto-saves at chapter transitions.</p>
        <div class="mgmt-actions" style="margin-top:18px"><button class="btn ghost" data-setting="reset">RESET TO DEFAULTS</button></div>`,
    });
    this.el.ovBody.querySelectorAll('[data-set]').forEach(input => {
      input.addEventListener('input', () => {
        const key = input.dataset.set;
        let val = input.value;
        if (input.type === 'checkbox') val = input.checked;
        if (input.type === 'range') val = Number(val);
        if (key === 'volume') val = Number(val);
        this.game.applySetting(key, val);
      });
      if (input.type !== 'range') input.addEventListener('change', () => {
        const key = input.dataset.set;
        this.game.applySetting(key, input.type === 'checkbox' ? input.checked : input.value);
      });
    });
  }

  showControls() {
    this.openOverlay('controls', {
      kicker: 'SYSTEM', title: 'CONTROLS',
      body: `<div class="pause-grid">
        <div>
          <p class="panel-title">KEYBOARD & MOUSE</p>
          <table class="data-table"><tbody>
            <tr><td>W A S D</td><td>Move</td></tr>
            <tr><td>MOUSE</td><td>Look</td></tr>
            <tr><td>SHIFT</td><td>Run (uses breath)</td></tr>
            <tr><td>CTRL</td><td>Crouch (quieter)</td></tr>
            <tr><td>SPACE</td><td>Jump</td></tr>
            <tr><td>E</td><td>Interact / hide / leave hiding</td></tr>
            <tr><td>F</td><td>Toggle torch</td></tr>
            <tr><td>C</td><td>Photograph evidence</td></tr>
            <tr><td>V</td><td>First / third person</td></tr>
            <tr><td>TAB</td><td>Inventory & journal</td></tr>
            <tr><td>ESC</td><td>Pause</td></tr>
          </tbody></table>
        </div>
        <div>
          <p class="panel-title">MOBILE</p>
          <p class="panel-note">Left stick moves. Drag the right side of the screen to look. The action buttons run, crouch, jump, interact, torch, camera, journal and pause. Landscape is recommended.</p>
          <p class="panel-title" style="margin-top:18px">SURVIVAL NOTES</p>
          <p class="panel-note">Running is loud. Crouching is quiet. Darkness hides you but the Tenant only appears when your torch is off — keep it off only while it is not looking. Cameras flash-stun the Concierge and banish the Tenant. Hiding breaks pursuit.</p>
        </div>
      </div>`,
    });
  }

  /* ---------------- elevator ---------------- */
  showElevator(floors, current) {
    const buttons = floors.map(f => {
      const available = f.available;
      return `<button class="btn ${available ? '' : 'ghost'}" data-floor="${f.id}" ${available ? '' : 'disabled'}>
        ${f.id}F — ${f.name} ${available ? '' : `(${f.reason})`}
      </button>`;
    }).join('');
    this.openOverlay('elevator', {
      kicker: 'LIFT CONTROL', title: 'SELECT FLOOR',
      body: `<div class="pause-actions">${buttons}</div>
        <p class="panel-note" style="margin-top:16px">The panel is warm. Some buttons are lit that should not be.</p>
        <div class="mgmt-actions"><button class="btn ghost" data-floor="close">CLOSE</button></div>`,
    });
  }

  _elevatorAction(floor) {
    if (!floor || floor === 'close') return this.closeOverlay();
    this.game.travelFloor(Number(floor));
  }

  /* ---------------- management ---------------- */
  openManagement(tab = 'overview') {
    this.game.management.tab = tab;
    this.openOverlay('mgmt', {
      kicker: 'PROPERTY OPERATIONS', title: this.game.chapter === 'hotel' ? 'HOTEL MANAGEMENT' : 'MALL MANAGEMENT',
      body: this.game.management.html(), wide: true,
    });
  }

  _mgmtAction(act, arg) {
    if (!act) return;
    if (act === 'cameras') { this.closeOverlay(true); this.game.openCameraMonitor(); return; }
    if (act === 'tab') {
      this.game.management.action('tab', arg);
      this.el.ovBody.innerHTML = this.game.management.html();
      return;
    }
    const res = this.game.management.action(act, arg);
    if (res) this.toast(res, res.toLowerCase().includes('need') || res.toLowerCase().includes('insufficient') || res.toLowerCase().includes('not') ? 'warn' : '');
    this.el.ovBody.innerHTML = this.game.management.html();
  }

  /* ---------------- journal ---------------- */
  openJournal() {
    this.game.pauseForUI();
    this.el.journal.classList.remove('hidden');
    this.renderJournal();
  }

  closeJournal() {
    this.el.journal.classList.add('hidden');
    this.game.resumeFromUI();
  }

  renderJournal() {
    const s = this.game.state;
    const tabs = [
      ['objectives', 'OBJECTIVES'], ['documents', `DOCUMENTS ${s.documents.length}`],
      ['recordings', `RECORDINGS ${s.recordings.length}`], ['photos', `PHOTOS ${s.photos.length}`],
      ['clues', `CLUES ${s.deductions.length}`], ['inventory', 'INVENTORY'], ['map', 'MAP'],
    ];
    this.el.journalTabs.innerHTML = tabs.map(([id, label]) => `<button class="j-tab ${this.journalTab === id ? 'active' : ''}" data-jtab="${id}">${label}</button>`).join('');
    let html = '';
    if (this.journalTab === 'objectives') {
      const mine = (o) => !o.chapter || o.chapter === this.game.chapter;
      const done = s.objectives.filter(o => o.done && mine(o));
      const open = s.objectives.filter(o => !o.done && mine(o));
      html = `<div class="doc-grid">
        <div>
          <p class="panel-title">OPEN</p>
          ${open.length ? open.map(o => `<div class="doc-item"><span class="di-title">${o.text}</span><span class="di-kind">PENDING</span></div>`).join('') : '<p class="panel-note">Nothing open.</p>'}
          <p class="panel-title" style="margin-top:20px">RECORDED</p>
          ${done.length ? done.map(o => `<div class="doc-item"><span class="di-title" style="text-decoration:line-through;color:#8792ab">${o.text}</span><span class="di-kind">COMPLETE</span></div>`).join('') : '<p class="panel-note">Nothing filed yet.</p>'}
        </div>
        <div>
          <p class="panel-title">CASE NOTES</p>
          <div class="doc-reader">
            <h3>${this.game.chapter === 'hotel' ? 'CASE 07-13 — THE MERIDIAN' : 'CASE 07-13 — THE GALLERIA'}</h3>
            <div class="doc-meta">NIGHT DIVISION · DUTY MANAGER</div>
            ${this.game.caseNotes()}
          </div>
        </div>
      </div>`;
    } else if (this.journalTab === 'documents') {
      if (!s.documents.length) html = '<div class="empty-state">No documents recovered. Look for paper: ledgers, notes, work orders, guest records.</div>';
      else {
        const sel = this.docSelected && s.documents.includes(this.docSelected) ? this.docSelected : s.documents[0];
        const doc = DOCS[sel];
        html = `<div class="doc-grid"><div class="doc-list">
          ${s.documents.map(id => { const d = DOCS[id]; return d ? `<button class="doc-item ${id === sel ? 'active' : ''}" data-docid="${id}"><span class="di-title">${d.title}</span><span class="di-kind">${d.kind}</span></button>` : ''; }).join('')}
        </div><div>${doc ? `<div class="doc-reader"><span class="stamp">EVIDENCE</span><h3>${doc.title}</h3><div class="doc-meta">${doc.meta || doc.kind}</div>${doc.text}</div>` : ''}</div></div>`;
      }
    } else if (this.journalTab === 'recordings') {
      if (!s.recordings.length) html = '<div class="empty-state">No recordings. Cassettes and reels can be played here once recovered.</div>';
      else {
        const sel = this.recSelected && s.recordings.includes(this.recSelected) ? this.recSelected : s.recordings[0];
        const rec = RECORDINGS[sel];
        html = `<div class="doc-grid"><div class="doc-list">
          ${s.recordings.map(id => { const r = RECORDINGS[id]; return r ? `<button class="doc-item ${id === sel ? 'active' : ''}" data-recid="${id}"><span class="di-title">${r.title}</span><span class="di-kind">${r.kind}</span></button>` : ''; }).join('')}
        </div><div>${rec ? `<div class="doc-reader"><span class="stamp">PLAYBACK</span><h3>${rec.title}</h3><div class="doc-meta">${rec.meta}</div>${rec.text}</div>` : ''}</div></div>`;
      }
    } else if (this.journalTab === 'photos') {
      if (!s.photos.length) html = '<div class="empty-state">No photographs. The instant camera is in the hotel storage room; press C to capture evidence in the field.</div>';
      else html = `<div class="photo-grid">${s.photos.map((p, i) => `<div class="photo-card" data-photo="${i}" style="cursor:pointer"><img src="${p.dataUrl}" alt="Evidence photograph"><span>${p.label || 'UNTITLED'} · ${p.time || ''}</span></div>`).join('')}</div>`;
    } else if (this.journalTab === 'clues') {
      const available = s.documents.filter(id => CONNECTIONS.some(c => c.a === id || c.b === id));
      html = `<p class="panel-title">CONNECT TWO PIECES OF EVIDENCE</p>
        ${available.length ? `<div class="clue-board">${available.map(id => {
          const d = DOCS[id];
          return `<div class="clue-card ${this.clueSel.includes(id) ? 'sel' : ''}" data-clueid="${id}"><h4>${d?.title || id}</h4><p>${(d?.text || '').slice(0, 96)}…</p><span class="ck">${this.clueSel.includes(id) ? 'SELECTED' : 'SELECT'}</span></div>`;
        }).join('')}</div>` : '<div class="empty-state">Not enough evidence to connect. Recover documents across both properties.</div>'}
        <div class="connect-bar">
          <span class="picked">${this.clueSel.length ? this.clueSel.map(id => DOCS[id]?.title).join('  +  ') : 'Select two cards'}</span>
          <button class="btn small" data-connect ${this.clueSel.length === 2 ? '' : 'disabled'}>CONNECT</button>
          <button class="btn small ghost" data-clearsel>CLEAR</button>
        </div>
        ${s.deductions.length ? `<p class="panel-title" style="margin-top:22px">DEDUCTIONS</p>${s.deductions.map(id => {
          const c = CONNECTIONS.find(x => x.title === id) || CONNECTIONS.find(x => x.a + '|' + x.b === id);
          return c ? `<div class="deduction"><b style="letter-spacing:.14em;font-size:9px;color:#63bdb0">${c.title}</b><br>${c.text}</div>` : '';
        }).join('')}` : ''}`;
    } else if (this.journalTab === 'inventory') {
      const inv = s.inventory;
      const entries = Object.entries(inv).filter(([k, v]) => (typeof v === 'boolean' ? v : Number(v) > 0) && INV_DESC[k]);
      html = `<div class="inv-grid">${entries.map(([k, v]) => {
        const [name, desc] = INV_DESC[k];
        let action = '';
        if (k === 'medkit') action = '<button class="btn small" data-usemedkit>USE</button>';
        if (k === 'battery') action = '<button class="btn small" data-usebattery>USE</button>';
        return `<div class="inv-item"><span class="iv-qty">${typeof v === 'number' ? '×' + v : ''}</span><div class="iv-name">${name}</div><div class="iv-desc">${desc}</div>${action}</div>`;
      }).join('')}</div>
      <p class="panel-note" style="margin-top:16px">Fuses in hand: ${inv.fuses}. Film: ${inv.film}. The camera ${inv.camera ? 'is' : 'is not'} in your kit.</p>`;
    } else if (this.journalTab === 'map') {
      html = `<div class="map-wrap"><canvas id="map-canvas" width="900" height="560"></canvas><div class="map-legend">
        <div><i style="background:#6a4f9c"></i>CURRENT FLOOR</div>
        <div><i style="background:#2a7f74"></i>SAFE / EXIT</div>
        <div><i style="background:#bf5563"></i>UNEXPLORED</div>
        <div><i style="background:#d4d6e7"></i>YOU</div>
        <p style="margin-top:14px;line-height:1.7">The plan is approximate. The building has been renovated without documentation.</p>
      </div></div>`;
    }
    this.el.journalBody.innerHTML = html;
    if (this.journalTab === 'map') this.drawMap();
    $('journal-foot').textContent = `${this.game.chapter === 'hotel' ? 'MERIDIAN HOTEL' : 'MERIDIAN GALLERIA'} — ${s.objectives.filter(o => o.done).length} COMPLETE — ${s.documents.length + s.recordings.length + s.photos.length} EVIDENCE ITEMS`;
  }

  drawMap() {
    const canvas = $('map-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#060a12'; ctx.fillRect(0, 0, w, h);
    const rooms = (this.game.world?.rooms || []).filter(r => Math.abs(r.y - this.game.player.pos.y) < 2.2);
    if (!rooms.length) return;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const r of rooms) {
      minX = Math.min(minX, r.x); maxX = Math.max(maxX, r.x + r.w);
      minZ = Math.min(minZ, r.z); maxZ = Math.max(maxZ, r.z + r.d);
    }
    const pad = 40;
    const sc = Math.min((w - pad * 2) / (maxX - minX), (h - pad * 2) / (maxZ - minZ));
    const ox = pad + ((w - pad * 2) - (maxX - minX) * sc) / 2;
    const oz = pad + ((h - pad * 2) - (maxZ - minZ) * sc) / 2;
    ctx.strokeStyle = 'rgba(164,139,208,.25)';
    ctx.lineWidth = 1;
    for (const r of rooms) {
      const x = ox + (r.x - minX) * sc, z = oz + (r.z - minZ) * sc;
      ctx.fillStyle = 'rgba(106,79,156,.16)';
      ctx.fillRect(x, z, r.w * sc, r.d * sc);
      ctx.strokeRect(x, z, r.w * sc, r.d * sc);
      ctx.fillStyle = 'rgba(200,200,225,.55)';
      ctx.font = '9px Consolas, monospace';
      const label = (r.name || '').split(' ').slice(0, 3).join(' ');
      if (r.w * sc > 55) ctx.fillText(label, x + 4, z + 12);
    }
    const px = ox + (this.game.player.pos.x - minX) * sc;
    const pz = oz + (this.game.player.pos.z - minZ) * sc;
    ctx.fillStyle = '#d4d6e7';
    ctx.beginPath(); ctx.arc(px, pz, 4, 0, 6.3); ctx.fill();
    ctx.strokeStyle = 'rgba(212,214,231,.5)';
    ctx.beginPath(); ctx.arc(px, pz, 9, 0, 6.3); ctx.stroke();
    const dir = this.game.player.forward;
    ctx.strokeStyle = '#63bdb0';
    ctx.beginPath(); ctx.moveTo(px, pz); ctx.lineTo(px + dir.x * 14, pz + dir.z * 14); ctx.stroke();
    ctx.fillStyle = 'rgba(135,146,171,.7)';
    ctx.font = '10px Consolas, monospace';
    ctx.fillText(`LEVEL ${this.game.player.pos.y > 8 ? '3' : this.game.player.pos.y > 2 ? '2' : this.game.player.pos.y < -2 ? 'B1' : '1'}`, 16, h - 16);
  }

  /* ---------------- document reader ---------------- */
  showDocument(docId, isRecording = false) {
    const d = (isRecording ? RECORDINGS : DOCS)[docId];
    if (!d) return;
    this.openOverlay('document', {
      kicker: isRecording ? 'PLAYBACK' : 'EVIDENCE', title: d.title,
      body: `<div class="doc-reader" style="max-height:56vh;overflow-y:auto"><span class="stamp">${isRecording ? 'AUDIO' : 'FIELD COPY'}</span><div class="doc-meta">${d.meta || d.kind}</div>${d.text}</div>
        <div class="mgmt-actions" style="margin-top:16px"><button class="btn" data-close>CLOSE</button><button class="btn ghost" data-openjournal>OPEN IN JOURNAL</button></div>`,
    });
    this.el.ovBody.querySelector('[data-close]').onclick = () => this.closeOverlay();
    this.el.ovBody.querySelector('[data-openjournal]').onclick = () => {
      this.closeOverlay(true);
      this.journalTab = isRecording ? 'recordings' : 'documents';
      if (isRecording) this.recSelected = docId; else this.docSelected = docId;
      this.openJournal();
    };
  }

  /* ---------------- keypad ---------------- */
  showKeypad({ title, desc, hint, onSubmit }) {
    this.openOverlay('keypad', {
      kicker: 'SECURE ENTRY', title: title || 'ENTER CODE',
      body: `<div class="keypad" style="border:none;padding:0;width:100%">
        <p>${desc || 'Four digit code required.'}</p>
        <div class="keypad-display" id="kp-display">____</div>
        <div class="keypad-grid" id="kp-grid">
          ${[1,2,3,4,5,6,7,8,9].map(n => `<button data-key="${n}">${n}</button>`).join('')}
          <button data-key="C">C</button><button data-key="0">0</button><button data-key="E">↵</button>
        </div>
        ${hint ? `<p class="code-hint">${hint}</p>` : ''}
        <div class="keypad-actions"><button class="btn ghost" data-close>BACK</button></div>
      </div>`,
    });
    let code = '';
    const display = $('kp-display');
    const paint = () => { display.textContent = (code + '____').slice(0, 4); };
    paint();
    $('kp-grid').onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      this.game.audio.keypad();
      const k = b.dataset.key;
      if (k === 'C') { code = ''; paint(); }
      else if (k === 'E') {
        const res = onSubmit(code);
        if (res?.ok) { this.game.audio.keypadOk(); this.closeOverlay(); if (res.after) res.after(); }
        else { this.game.audio.keypadFail(); display.textContent = 'DENIED'; display.style.color = '#bf5563'; setTimeout(() => { code = ''; display.style.color = ''; paint(); }, 800); }
      } else if (code.length < 4) { code += k; paint(); }
    };
    $('kp-display').parentElement.querySelector('[data-close]').onclick = () => this.closeOverlay();
  }

  /* ---------------- dialogue ---------------- */
  showDialogue({ speaker, line, choices, kicker = 'CONVERSATION' }) {
    this._choices = choices || [];
    this.openOverlay('dialogue', {
      kicker, title: speaker || '',
      body: `<div class="dialogue"><div class="line">${line}</div>${choices?.length ? `<div class="choices">${choices.map((c, i) => `<button data-choice="${i}">${c.text}</button>`).join('')}</div>` : `<div class="choices"><button data-choice="close">Leave</button></div>`}</div>`,
    });
  }

  _dialogueAction(c) {
    if (c === 'close' || c === undefined) return this.closeOverlay();
    const ch = this._choices[Number(c)];
    if (!ch) return this.closeOverlay();
    this.closeOverlay(true);
    ch.action?.();
  }

  /* ---------------- chapter card ---------------- */
  showChapterCard({ kicker, title, text, button = 'CONTINUE', onContinue }) {
    this.chapterContinue = onContinue;
    this.openOverlay('chapter', {
      kicker, title,
      body: `<div class="doc-reader" style="min-height:auto">${text}</div>
        <div class="mgmt-actions" style="margin-top:18px"><button class="btn" data-do="continue">${button}</button></div>`,
    });
  }

  _chapterAction(a) {
    if (a === 'continue') {
      this.closeOverlay(true);
      this.chapterContinue?.();
    }
  }

  /* ---------------- cameras ---------------- */
  _buildCamOverlay() {
    const d = document.createElement('div');
    d.id = 'cam-overlay';
    d.className = 'cam-monitor';
    d.style.background = 'transparent';
    d.style.pointerEvents = 'none';
    d.innerHTML = `
      <div class="cam-osd">
        <div class="rec blink">● REC</div>
        <div class="cam-corner"><div id="cam-name">CAM 01</div><div id="cam-time">--:--:--</div></div>
        <div class="cam-bottom"><span id="cam-loc">MERIDIAN</span><span>SPD 0.0</span><span id="cam-sig">SIGNAL 084%</span></div>
      </div>
      <div class="cam-scanlines"></div>
      <div class="cam-bar" id="cam-bar" style="position:absolute;bottom:0;left:0;right:0;pointer-events:auto"></div>`;
    document.getElementById('ui').appendChild(d);
    this.camEl = d;
  }

  openCameras() {
    const cams = this.game.world?.cameras || [];
    if (!cams.length) { this.toast('No feeds available.', 'warn'); return; }
    this.camIndex = 0;
    this.camEl.classList.add('on');
    document.getElementById('game').style.filter = 'saturate(.55) contrast(1.15) brightness(.9)';
    const bar = document.getElementById('cam-bar');
    bar.innerHTML = cams.map((c, i) => `<button data-cam="${i}">${c.name}</button>`).join('') +
      `<button data-cam="exit" style="margin-left:auto;border-color:#7a1e2a;color:#bf5563">CLOSE FEED</button>`;
    bar.onclick = (e) => {
      const b = e.target.closest('[data-cam]');
      if (!b) return;
      if (b.dataset.cam === 'exit') this.closeCameras();
      else { this.camIndex = Number(b.dataset.cam); this.game.audio.static(0.2); this.updateCamLabels(); }
    };
    this.updateCamLabels();
    this.game.startCameraMode();
  }

  updateCamLabels() {
    const cams = this.game.world?.cameras || [];
    const c = cams[this.camIndex];
    if (!c) return;
    document.getElementById('cam-name').textContent = c.name;
    document.getElementById('cam-loc').textContent = this.game.chapter === 'hotel' ? 'MERIDIAN HOTEL' : 'MERIDIAN GALLERIA';
    document.getElementById('cam-time').textContent = new Date().toLocaleTimeString('en-GB');
    document.getElementById('cam-sig').textContent = `SIGNAL ${60 + Math.round(Math.random() * 35)}%`;
    this.camEl.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('active', Number(b.dataset.cam) === this.camIndex));
  }

  closeCameras() {
    this.camEl.classList.remove('on');
    document.getElementById('game').style.filter = '';
    this.game.endCameraMode();
  }

  /* ---------------- ending ---------------- */
  showEnding({ kicker, title, text, stats, continueLabel, onContinue }) {
    $('end-kicker').textContent = kicker || 'CASE CLOSED';
    $('end-title').textContent = title;
    $('end-text').textContent = text;
    $('end-stats').innerHTML = (stats || []).map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join('');
    const cont = $('end-continue');
    cont.textContent = continueLabel || 'CONTINUE';
    cont.classList.toggle('hidden', !onContinue);
    this.endingContinue = onContinue;
    this.el.ending.classList.remove('hidden');
    this.game.pauseForUI();
  }

  hideEnding() { this.el.ending.classList.add('hidden'); }

  fadeOut(cb, ms = 500) {
    let f = document.getElementById('fade-layer');
    if (!f) {
      f = document.createElement('div');
      f.id = 'fade-layer';
      f.style.cssText = 'position:fixed;inset:0;background:#02040a;opacity:0;pointer-events:none;z-index:70;transition:opacity .5s ease';
      document.body.appendChild(f);
    }
    f.style.transitionDuration = ms + 'ms';
    f.style.opacity = '1';
    setTimeout(() => { cb?.(); setTimeout(() => { f.style.opacity = '0'; }, 80); }, ms + 30);
  }

  setHint(text) { this.el.hint.textContent = text || ''; }
  setCrosshair(show) { this.el.crosshair.style.display = show ? '' : 'none'; }
}
