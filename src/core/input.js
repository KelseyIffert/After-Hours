import { clamp } from './utils.js';

const BLOCK = ['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyE', 'KeyF', 'KeyC', 'KeyQ'];

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();
    this.lookX = 0;
    this.lookY = 0;
    this.moveX = 0; // touch stick
    this.moveY = 0;
    this.sensitivity = 1;
    this.invertY = false;
    this.locked = false;
    this.enabled = true;
    this.onAction = null;
    this.onEscape = null;
    this.onLockChange = null;
    this.touchRun = false;
    this.touchCrouch = false;
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this._bind();
  }

  _bind() {
    window.addEventListener('keydown', (e) => {
      if (BLOCK.includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      this.pressed.add(e.code);
      if (e.code === 'Escape') this.onEscape?.();
      if (this.enabled) this._keyAction(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.moveX = 0; this.moveY = 0; });

    document.addEventListener('mousemove', (e) => {
      if (!this.locked || !this.enabled) return;
      this.lookX += e.movementX * 0.0022 * this.sensitivity;
      this.lookY += e.movementY * 0.0022 * this.sensitivity * (this.invertY ? -1 : 1);
    });

    this.canvas.addEventListener('mousedown', () => {
      if (!this.locked && this.enabled) this.requestLock();
    });

    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      this.onLockChange?.(this.locked);
    });

    this._bindTouch();
  }

  _keyAction(code) {
    const map = {
      KeyE: 'interact', KeyF: 'flashlight', KeyC: 'camera', Tab: 'inventory',
      KeyV: 'camMode', KeyQ: 'secondary', Space: 'jump', ShiftLeft: 'run',
      ControlLeft: 'crouch', KeyJ: 'journal', KeyM: 'map', KeyH: 'hide',
    };
    if (map[code]) this.onAction?.(map[code], code);
  }

  requestLock() {
    if (this.isTouch) return;
    try {
      const res = this.canvas.requestPointerLock?.();
      if (res && typeof res.catch === 'function') res.catch(() => {});
    } catch {}
  }
  releaseLock() { try { document.exitPointerLock?.(); } catch {} }

  down(code) { return this.keys.has(code); }
  consumePressed(code) {
    if (this.pressed.has(code)) { this.pressed.delete(code); return true; }
    return false;
  }
  get forward() { return (this.down('KeyW') || this.down('ArrowUp') ? 1 : 0) - (this.down('KeyS') || this.down('ArrowDown') ? 1 : 0) - this.moveY; }
  get strafe() { return (this.down('KeyD') || this.down('ArrowRight') ? 1 : 0) - (this.down('KeyA') || this.down('ArrowLeft') ? 1 : 0) + this.moveX; }
  get shift() { return this.down('ShiftLeft') || this.down('ShiftRight') || this.touchRun; }
  get ctrl() { return this.down('ControlLeft') || this.down('ControlRight') || this.touchCrouch; }

  look(dt) {
    const x = clamp(this.lookX, -0.5, 0.5);
    const y = clamp(this.lookY, -0.5, 0.5);
    this.lookX = 0; this.lookY = 0;
    return { x, y };
  }

  endFrame() { this.pressed.clear(); }

  _bindTouch() {
    const stick = document.getElementById('stick');
    const knob = document.getElementById('stick-knob');
    const touchRoot = document.getElementById('touch');
    if (!stick || !touchRoot) return;

    let active = false, cx = 0, cy = 0, pid = null;
    const start = (e) => {
      const t = e.changedTouches ? e.changedTouches[0] : e;
      const r = stick.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      active = true; pid = t.identifier ?? 'm';
      move(t);
      e.preventDefault();
    };
    const move = (e) => {
      if (!active) return;
      const list = e.changedTouches ? [...e.changedTouches] : [e];
      const t = list.find(x => (x.identifier ?? 'm') === pid) || list[0];
      const dx = t.clientX - cx, dy = t.clientY - cy;
      const r = stick.getBoundingClientRect().width / 2;
      const len = Math.hypot(dx, dy) || 1;
      const clamped = Math.min(len, r) / r;
      this.moveX = (dx / len) * clamped;
      this.moveY = (dy / len) * clamped;
      knob.style.transform = `translate(${(dx / len) * clamped * r * 0.55}px, ${(dy / len) * clamped * r * 0.55}px)`;
      e.preventDefault();
    };
    const end = () => {
      active = false; pid = null; this.moveX = 0; this.moveY = 0;
      knob.style.transform = 'translate(0,0)';
    };
    stick.addEventListener('touchstart', start, { passive: false });
    stick.addEventListener('touchmove', move, { passive: false });
    stick.addEventListener('touchend', end);
    stick.addEventListener('touchcancel', end);
    stick.addEventListener('mousedown', start);

    // right-side look drag
    let lookActive = false, lx = 0, ly = 0, lpid = null;
    const onStart = (e) => {
      const t = e.changedTouches ? e.changedTouches[0] : e;
      if (t.clientX < window.innerWidth * 0.34) return;
      if (e.target.closest?.('.t-btn, .stick')) return;
      lookActive = true; lx = t.clientX; ly = t.clientY; lpid = t.identifier ?? 'm';
    };
    const onMove = (e) => {
      if (!lookActive) return;
      const list = e.changedTouches ? [...e.changedTouches] : [e];
      const t = list.find(x => (x.identifier ?? 'm') === lpid) || list[0];
      this.lookX += (t.clientX - lx) * 0.004 * this.sensitivity;
      this.lookY += (t.clientY - ly) * 0.004 * this.sensitivity;
      lx = t.clientX; ly = t.clientY;
      e.preventDefault();
    };
    const onEnd = () => { lookActive = false; lpid = null; };
    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', onEnd);
    document.addEventListener('touchcancel', onEnd);

    touchRoot.querySelectorAll('[data-act]').forEach(btn => {
      const act = btn.dataset.act;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (act === 'run') { this.touchRun = !this.touchRun; btn.classList.toggle('run-on', this.touchRun); return; }
        if (act === 'crouch') { this.touchCrouch = !this.touchCrouch; btn.classList.toggle('run-on', this.touchCrouch); return; }
        this.onAction?.(act, null);
      });
    });
  }
}
