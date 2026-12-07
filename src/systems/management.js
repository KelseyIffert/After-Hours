import { clock24, money, rand, pick } from '../core/utils.js';

const HOTEL_REQUEST_POOL = [
  { text: 'Room 202 reports footsteps in the ceiling.', cost: 0, supply: null, rep: -1 },
  { text: 'Room 203 requests a second blanket.', cost: 0, supply: 'linen', rep: 1 },
  { text: 'A guest in 204 says the wardrobe will not stay closed.', cost: 25, supply: null, rep: 1 },
  { text: 'Room 206 asks for a late checkout.', cost: 0, supply: null, rep: 1 },
  { text: 'The restaurant reports a table set for a guest who never arrived.', cost: 40, supply: null, rep: 0 },
];
const MALL_REPORT_POOL = [
  { text: 'Motion alarm, West Wing. No visual.', done: false },
  { text: 'Escalator 2 stopped without a fault code.', done: false },
  { text: 'A cleaner reports a door in the food hall that was not there yesterday.', done: false },
  { text: 'Unit W3 meter shows consumption. Unit W3 has no meter.', done: false },
  { text: 'PA system plays a page with no one at the microphone.', done: false },
];

export class Management {
  constructor(game) {
    this.game = game;
    this.tab = 'overview';
    this.t = 0;
    this.clockT = 0;
    this.lastResult = '';
  }

  get state() { return this.game.state; }
  get isHotel() { return this.state.chapter === 'hotel'; }
  get d() { return this.isHotel ? this.state.hotel : this.state.mall; }
  get enabled() { return this.state.mode !== 'survival'; }

  update(dt) {
    if (!this.enabled) return;
    this.d.clock += dt * 1.7;
    this.t += dt;
    if (this.t < 6) return;
    this.t = 0;
    this.tick();
  }

  log(text, warn = false) {
    const list = this.d.log;
    const t = clock24(this.d.clock);
    list.unshift([t, text, warn]);
    if (list.length > 40) list.length = 40;
  }

  tick() {
    if (this.isHotel) {
      const h = this.state.hotel;
      const occupied = h.rooms.filter(r => r.state === 'occupied');
      h.funds += occupied.length * 18;
      if (occupied.length && Math.random() < 0.06) {
        const r = pick(occupied);
        r.state = 'dirty'; r.guest = null; r.request = null;
        this.log(`Guest checked out of ${r.n}. Room needs servicing.`);
        this.game.toast(`Room ${r.n} checked out.`, '');
      }
      if (Math.random() < 0.16) {
        const p = pick(HOTEL_REQUEST_POOL);
        h.requests.push({ ...p, id: 'req' + Math.random().toString(36).slice(2, 7), done: false });
        this.log('New guest request: ' + p.text);
      }
      if (h.rooms.some(r => r.state === 'dirty') && Math.random() < 0.12) {
        h.reputation = Math.max(0, h.reputation - 1);
      }
      h.reputation = Math.min(100, h.reputation + (Math.random() < 0.1 ? 1 : 0));
    } else {
      const m = this.state.mall;
      m.clock += 1;
      if (Math.random() < 0.14) {
        const r = pick(MALL_REPORT_POOL);
        m.reports.push({ ...r, id: 'rep' + Math.random().toString(36).slice(2, 7), done: false });
        this.log('Incoming report: ' + r.text, true);
      }
      if (m.security.armed) m.security.online = Math.min(m.security.cameras, m.security.online + (Math.random() < 0.2 ? 1 : 0));
      const c = m.circuits.filter(x => x.on).length;
      if (c === 0) this.log('All mall circuits offline. Emergency lighting only.', true);
    }
  }

  clockText() { return clock24(this.d.clock); }

  money(n) { return money(n); }

  action(act, arg) {
    const s = this.state;
    if (!this.enabled) return 'Management is unavailable in this mode.';
    let result = '';

    if (act === 'tab') { this.tab = arg; return ''; }
    if (act === 'cameras') { this.game.openCameraMonitor(); return ''; }

    if (this.isHotel) {
      const h = s.hotel;
      if (act === 'checkin') {
        const idx = Number(arg);
        const arrival = h.arrivals[idx];
        if (!arrival) return '';
        const room = h.rooms.find(r => r.state === 'ready' && (r.type === arrival.type || (arrival.type === 'suite' && r.type === 'suite')));
        if (!room) { result = `No ${arrival.type} room is ready. Clean a room first.`; this.log(result, true); }
        else {
          room.state = 'occupied'; room.guest = arrival.name; room.request = arrival.request;
          room.nights = arrival.nights;
          const rate = arrival.type === 'suite' ? 420 : arrival.type === 'double' ? 260 : 180;
          h.funds += rate;
          h.arrivals.splice(idx, 1);
          h.checkedIn = (h.checkedIn || 0) + 1;
          h.reputation = Math.min(100, h.reputation + 2);
          result = `${arrival.name} checked into ${room.n}. ${money(rate)} collected.`;
          this.log(result);
          s.flags.checkedInAll = h.arrivals.length === 0;
          this.game.onManagementEvent('checkin', { name: arrival.name, room: room.n });
        }
      } else if (act === 'clean') {
        const room = h.rooms.find(r => r.n === arg);
        if (!room) return '';
        if (room.state === 'occupied') return 'That room is occupied.';
        if (room.state === 'ready') return 'That room is already serviced.';
        if (h.supplies.linen <= 0) return 'No clean linen. Order supplies first.';
        h.supplies.linen--;
        room.state = 'ready'; room.clean = true;
        h.reputation = Math.min(100, h.reputation + 2);
        s.stats.roomsCleaned++;
        if (room.n === '206') s.flags.room206Prepared = true;
        result = `Room ${room.n} serviced and prepared.`;
        this.log(result);
        this.game.onManagementEvent('clean', { room: room.n });
      } else if (act === 'request') {
        const req = h.requests.find(r => r.id === arg);
        if (!req || req.done) return '';
        if (req.supply && h.supplies[req.supply] < 1) return `No ${req.supply} in stock.`;
        if (req.supply) h.supplies[req.supply]--;
        if (req.cost > 0) {
          if (h.funds < req.cost) return 'Insufficient funds.';
          h.funds -= req.cost;
        }
        req.done = true;
        h.reputation = Math.min(100, h.reputation + (req.rep ?? 1));
        h.funds += 40;
        result = 'Request handled. Guest satisfaction up.';
        this.log(result);
      } else if (act === 'order') {
        const costs = { linen: 120, food: 180, parts: 300, coffee: 80, batteries: 60 };
        const amounts = { linen: 8, food: 10, parts: 3, coffee: 6, batteries: 2 };
        const cost = costs[arg];
        if (!cost) return '';
        if (h.funds < cost) return 'Insufficient funds.';
        h.funds -= cost;
        h.supplies[arg] = (h.supplies[arg] || 0) + amounts[arg];
        result = `Ordered ${amounts[arg]} ${arg} for ${money(cost)}.`;
        this.log(result);
      } else if (act === 'repair') {
        const task = h.maintenance.find(t => t.id === arg);
        if (!task || task.done) return '';
        if (h.funds < task.cost) return 'Insufficient funds for parts.';
        if (task.parts && h.supplies.parts < task.parts) return 'Not enough spare parts in stock.';
        h.funds -= task.cost;
        if (task.parts) h.supplies.parts -= task.parts;
        task.done = true;
        h.reputation = Math.min(100, h.reputation + 3);
        result = `${task.name} repaired.`;
        this.log(result);
        if (task.id === 'boiler') s.flags.boilerFixed = true;
        if (task.id === 'elevator') s.flags.elevatorFixed = true;
        this.game.onManagementEvent('repair', { id: task.id });
      } else if (act === 'sweep') {
        if (h.funds < 40) return 'Insufficient funds.';
        h.funds -= 40;
        h.security.online = Math.min(h.security.cameras, h.security.online + 1);
        result = 'Camera sweep complete. One more feed online.';
        this.log(result);
      }
    } else {
      const m = s.mall;
      if (act === 'circuit') {
        const c = m.circuits.find(x => x.id === arg);
        if (!c) return '';
        if (c.on) { c.on = false; result = `${c.name} powered down.`; this.log(result); return result; }
        if (s.inventory.fuses < 1) return 'You need a ceramic fuse to bridge the circuit.';
        if (m.funds < 80) return 'Insufficient funds for the bridge.';
        s.inventory.fuses--;
        m.funds -= 80;
        c.on = true;
        result = `${c.name} restored.`;
        this.log(result);
        this.game.onManagementEvent('circuit', { id: c.id });
      } else if (act === 'inspect') {
        const st = m.stores.find(x => x.id === arg);
        if (!st || st.inspected) return '';
        st.inspected = true;
        result = `${st.name} inspection logged. ${st.risk}.`;
        this.log(result);
        this.game.registerStoreInspection(st.name);
      } else if (act === 'arm') {
        if (m.security.armed) return 'Security is already armed.';
        if (m.funds < 200) return 'Insufficient funds.';
        m.funds -= 200;
        m.security.armed = true;
        m.security.online = m.security.cameras;
        s.flags.securityArmed = true;
        result = 'Security armed. All feeds online. Safe rooms will hold.';
        this.log(result, false);
        this.game.onManagementEvent('arm', {});
      } else if (act === 'repair') {
        const task = m.maintenance.find(t => t.id === arg);
        if (!task || task.done) return '';
        if (m.funds < task.cost) return 'Insufficient funds.';
        m.funds -= task.cost;
        task.done = true;
        result = `${task.name} repaired.`;
        this.log(result);
        this.game.onManagementEvent('mallRepair', { id: task.id });
      } else if (act === 'report') {
        const r = m.reports.find(x => x.id === arg);
        if (!r || r.done) return '';
        r.done = true;
        result = 'Report acknowledged and filed.';
        this.log(result);
      } else if (act === 'sweep') {
        if (m.funds < 60) return 'Insufficient funds.';
        m.funds -= 60;
        m.security.online = Math.min(m.security.cameras, m.security.online + 2);
        result = 'Camera sweep complete. Two more feeds online.';
        this.log(result);
      }
    }
    this.game.refreshHud();
    return result;
  }

  /* ============ HTML ============ */
  html() {
    const tabs = this.isHotel
      ? [['overview', 'OVERVIEW'], ['rooms', 'ROOMS'], ['guests', 'GUESTS'], ['supplies', 'SUPPLIES'], ['maintenance', 'MAINTENANCE'], ['security', 'SECURITY'], ['log', 'LOG']]
      : [['overview', 'OVERVIEW'], ['power', 'POWER GRID'], ['stores', 'STORES'], ['security', 'SECURITY'], ['maintenance', 'MAINTENANCE'], ['reports', 'REPORTS'], ['log', 'LOG']];
    const nav = tabs.map(([id, label]) => `<button data-mact="tab" data-arg="${id}" class="${this.tab === id ? 'active' : ''}">${label}</button>`).join('');
    return `<div class="mgmt"><div class="mgmt-nav">${nav}</div><div class="mgmt-content">${this.tabHtml()}</div></div>`;
  }

  tabHtml() {
    if (this.isHotel) return this.hotelTab();
    return this.mallTab();
  }

  stat(v, label, cls = '') { return `<div class="stat"><span>${label}</span><b class="${cls}">${v}</b></div>`; }

  logHtml() {
    const list = this.d.log.slice(0, 18);
    if (!list.length) return '<div class="empty-state">No entries.</div>';
    return `<div class="log">${list.map(([t, txt, warn]) => `<div class="${warn ? 'warn' : ''}"><b>${t}</b> — ${txt}</div>`).join('')}</div>`;
  }

  hotelTab() {
    const h = this.state.hotel;
    const tab = this.tab;
    if (tab === 'overview') {
      const occ = h.rooms.filter(r => r.state === 'occupied').length;
      const dirty = h.rooms.filter(r => r.state === 'dirty').length;
      const open = h.requests.filter(r => !r.done).length;
      return `
        <div class="mgmt-stats">
          ${this.stat(money(h.funds), 'FUNDS', 'good')}
          ${this.stat(h.reputation + '%', 'REPUTATION', h.reputation < 55 ? 'bad' : '')}
          ${this.stat(occ + '/' + h.rooms.length, 'OCCUPIED')}
          ${this.stat(dirty, 'ROOMS DIRTY', dirty > 2 ? 'bad' : '')}
          ${this.stat(open, 'OPEN REQUESTS')}
        </div>
        <p class="panel-title">SHIFT ${h.day} · ${clock24(h.clock)} · EVENING OPERATIONS</p>
        <p class="panel-note">Guests are checked in from the arrivals list. Rooms must be serviced before they can be sold. Maintenance requests affect guest satisfaction and, occasionally, things that should not work.</p>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="tab" data-arg="rooms">ROOM STATUS</button>
          <button class="btn small" data-mact="tab" data-arg="guests">ARRIVALS</button>
          <button class="btn small" data-mact="cameras">CAMERA FEEDS</button>
        </div>
        ${this.logHtml()}`;
    }
    if (tab === 'rooms') {
      const rows = h.rooms.map(r => {
        const pill = r.state === 'ready' ? 'ok' : r.state === 'dirty' ? 'warn' : r.state === 'occupied' ? 'work' : 'idle';
        const canClean = r.state === 'dirty' || r.state === 'maintenance';
        return `<tr><td>${r.n}</td><td>${r.type.toUpperCase()}</td><td><span class="pill ${pill}">${r.state.toUpperCase()}</span></td><td>${r.guest || '—'}</td><td>${canClean ? `<button class="btn small" data-mact="clean" data-arg="${r.n}">SERVICE</button>` : ''}</td></tr>`;
      }).join('');
      return `<p class="panel-title">ROOM STATUS</p><table class="data-table"><thead><tr><th>ROOM</th><th>TYPE</th><th>STATUS</th><th>GUEST</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        <p class="panel-note" style="margin-top:14px">Servicing a room uses one linen pack. Suite 206 must be prepared before the Voss party arrives.</p>`;
    }
    if (tab === 'guests') {
      const arrivals = h.arrivals.length
        ? h.arrivals.map((a, i) => `<tr><td>${a.name}</td><td>${a.type.toUpperCase()}</td><td>${a.nights} NIGHT${a.nights > 1 ? 'S' : ''}</td><td>${a.request}</td><td><button class="btn small" data-mact="checkin" data-arg="${i}">CHECK IN</button></td></tr>`).join('')
        : '<tr><td colspan="5" class="empty-state">All arrivals are checked in.</td></tr>';
      const reqs = h.requests.filter(r => !r.done).map(r => `<tr><td>${r.text}</td><td>${r.cost ? money(r.cost) : '—'}</td><td>${r.supply ? r.supply.toUpperCase() : '—'}</td><td><button class="btn small" data-mact="request" data-arg="${r.id}">HANDLE</button></td></tr>`).join('') || '<tr><td colspan="4" class="empty-state">No open requests.</td></tr>';
      return `<p class="panel-title">ARRIVALS</p>
        <table class="data-table"><thead><tr><th>NAME</th><th>ROOM</th><th>STAY</th><th>REQUEST</th><th></th></tr></thead><tbody>${arrivals}</tbody></table>
        <p class="panel-title" style="margin-top:22px">GUEST REQUESTS</p>
        <table class="data-table"><thead><tr><th>REQUEST</th><th>COST</th><th>SUPPLY</th><th></th></tr></thead><tbody>${reqs}</tbody></table>`;
    }
    if (tab === 'supplies') {
      const s = h.supplies;
      return `<p class="panel-title">STOCK</p>
        <div class="mgmt-stats">${this.stat(s.linen, 'LINEN')}${this.stat(s.food, 'FOOD')}${this.stat(s.parts, 'PARTS')}${this.stat(s.coffee, 'COFFEE')}${this.stat(s.batteries, 'BATTERIES')}</div>
        <p class="panel-title">ORDER</p>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="order" data-arg="linen">LINEN ×8 — $120</button>
          <button class="btn small" data-mact="order" data-arg="food">FOOD ×10 — $180</button>
          <button class="btn small" data-mact="order" data-arg="parts">PARTS ×3 — $300</button>
          <button class="btn small" data-mact="order" data-arg="coffee">COFFEE ×6 — $80</button>
          <button class="btn small" data-mact="order" data-arg="batteries">BATTERIES ×2 — $60</button>
        </div>
        <p class="panel-note" style="margin-top:16px">Parts are required for repairs. Batteries are delivered to the front desk, not to you.</p>`;
    }
    if (tab === 'maintenance') {
      const rows = h.maintenance.map(t => `<tr><td>${t.name}</td><td>${t.desc}</td><td>${money(t.cost)}</td><td>${t.parts} PART</td><td>${t.done ? '<span class="pill ok">DONE</span>' : `<button class="btn small" data-mact="repair" data-arg="${t.id}">DISPATCH</button>`}</td></tr>`).join('');
      return `<p class="panel-title">WORK ORDERS</p><table class="data-table"><thead><tr><th>ITEM</th><th>DETAIL</th><th>COST</th><th>PARTS</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        <p class="panel-note" style="margin-top:14px">The lift relay must be repaired before the second floor can be reached by lift. The boiler can also be purged manually in the basement.</p>`;
    }
    if (tab === 'security') {
      const sec = h.security;
      return `<p class="panel-title">SECURITY STATUS</p>
        <div class="mgmt-stats">${this.stat(sec.online + '/' + sec.cameras, 'CAMERAS ONLINE', sec.online < sec.cameras ? 'bad' : 'good')}${this.stat(sec.alarms ? 'ARMED' : 'OPEN', 'ALARM')}</div>
        <div class="mgmt-actions"><button class="btn small" data-mact="cameras">VIEW FEEDS</button><button class="btn small" data-mact="sweep">CAMERA SWEEP — $40</button></div>
        <p class="panel-note" style="margin-top:16px">Camera feeds show the hotel as it is. Occasionally they show it as it was.</p>`;
    }
    return this.logHtml();
  }

  mallTab() {
    const m = this.state.mall;
    const tab = this.tab;
    if (tab === 'overview') {
      const on = m.circuits.filter(c => c.on).length;
      const insp = m.stores.filter(s => s.inspected).length;
      return `<div class="mgmt-stats">
        ${this.stat(money(m.funds), 'FUNDS', 'good')}
        ${this.stat(on + '/' + m.circuits.length, 'CIRCUITS LIVE', on < 2 ? 'bad' : '')}
        ${this.stat(insp + '/' + m.stores.length, 'STORES INSPECTED')}
        ${this.stat(m.security.armed ? 'ARMED' : 'OPEN', 'SECURITY', m.security.armed ? 'good' : 'bad')}
        </div>
        <p class="panel-title">PROPERTY 07 · RETAIL · ${clock24(m.clock)}</p>
        <p class="panel-note">The Galleria has been closed since 2009. Power is held on emergency circuits. Store inspections are required before the building can be certified, and the security grid must be armed before anyone stays past midnight.</p>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="tab" data-arg="power">POWER GRID</button>
          <button class="btn small" data-mact="tab" data-arg="stores">STORE INSPECTIONS</button>
          <button class="btn small" data-mact="cameras">CAMERA FEEDS</button>
        </div>
        ${this.logHtml()}`;
    }
    if (tab === 'power') {
      const rows = m.circuits.map(c => `
        <div class="circuit ${c.on ? '' : 'off'}">
          <span class="c-name">${c.name}</span>
          <div class="c-load"><i style="width:${Math.round(c.load * 100)}%"></i></div>
          <span class="c-state">${c.on ? 'LIVE' : 'DEAD'}</span>
          <button class="btn small" data-mact="circuit" data-arg="${c.id}">${c.on ? 'POWER DOWN' : 'RESTORE'}</button>
        </div>`).join('');
      return `<p class="panel-title">POWER GRID — ${m.circuits.filter(c => c.on).length}/${m.circuits.length} LIVE</p>${rows}
        <p class="panel-note" style="margin-top:14px">Restoring a circuit requires one ceramic fuse and $80. Fuses are found in the units and the loading dock. The grid can also be bridged physically at each distribution board.</p>
        <p class="panel-note">Ceramic fuses in hand: <b>${this.state.inventory.fuses}</b></p>`;
    }
    if (tab === 'stores') {
      const rows = m.stores.map(s => {
        const pill = s.inspected ? 'ok' : s.state === 'sealed' ? 'idle' : 'warn';
        return `<tr><td>${s.name}</td><td>${s.unit}</td><td><span class="pill ${pill}">${s.inspected ? 'INSPECTED' : 'SEALED'}</span></td><td>${s.risk}</td><td>${s.inspected ? '' : `<button class="btn small" data-mact="inspect" data-arg="${s.id}">INSPECT</button>`}</td></tr>`;
      }).join('');
      return `<p class="panel-title">STORE INSPECTIONS — ${m.stores.filter(s => s.inspected).length}/${m.stores.length}</p>
        <table class="data-table"><thead><tr><th>UNIT</th><th>NO.</th><th>STATUS</th><th>NOTE</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        <p class="panel-note" style="margin-top:14px">A physical inspection inside the unit is also valid. The Galleria's plan lists five units. There is a sixth.</p>`;
    }
    if (tab === 'security') {
      return `<p class="panel-title">SECURITY GRID</p>
        <div class="mgmt-stats">${this.stat(m.security.online + '/' + m.security.cameras, 'FEEDS', m.security.online < 4 ? 'bad' : 'good')}${this.stat(m.security.armed ? 'ARMED' : 'DISARMED', 'GRID', m.security.armed ? 'good' : 'bad')}${this.stat(m.security.alarms, 'ALARM ZONES')}</div>
        <div class="mgmt-actions">
          <button class="btn small" data-mact="arm">ARM SECURITY — $200</button>
          <button class="btn small" data-mact="cameras">VIEW FEEDS</button>
          <button class="btn small" data-mact="sweep">CAMERA SWEEP — $60</button>
        </div>
        <p class="panel-note" style="margin-top:16px">When the grid is armed, the security office becomes a safe room. Whatever walks the loading dock will not come inside.</p>`;
    }
    if (tab === 'maintenance') {
      const rows = m.maintenance.map(t => `<tr><td>${t.name}</td><td>${money(t.cost)}</td><td>${t.done ? '<span class="pill ok">DONE</span>' : `<button class="btn small" data-mact="repair" data-arg="${t.id}">DISPATCH</button>`}</td></tr>`).join('');
      return `<p class="panel-title">FACILITIES</p><table class="data-table"><thead><tr><th>ITEM</th><th>COST</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
    }
    if (tab === 'reports') {
      const rows = m.reports.map(r => `<tr><td>${r.text}</td><td>${r.done ? '<span class="pill idle">FILED</span>' : `<button class="btn small" data-mact="report" data-arg="${r.id}">ACKNOWLEDGE</button>`}</td></tr>`).join('');
      return `<p class="panel-title">INCOMING REPORTS</p><table class="data-table"><thead><tr><th>REPORT</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        <p class="panel-note" style="margin-top:14px">Filing a report does not make it untrue.</p>`;
    }
    return this.logHtml();
  }
}
