import { clamp, rand } from './utils.js';

export class AudioEngine {
  constructor(settings = {}) {
    this.ctx = null;
    this.volume = settings.volume ?? 0.8;
    this.dread = 0;
    this.scene = 'hotel';
    this.ready = false;
    this.heartTimer = 0;
    this.heartRate = 0;
    this.creakTimer = 6;
    this.intensity = 0;
    this.muted = false;
  }

  init() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume * 0.9;
    this.master.connect(this.ctx.destination);

    this.sfx = this.ctx.createGain(); this.sfx.gain.value = 0.85; this.sfx.connect(this.master);
    this.amb = this.ctx.createGain(); this.amb.gain.value = 0.75; this.amb.connect(this.master);
    this.mus = this.ctx.createGain(); this.mus.gain.value = 0.55; this.mus.connect(this.master);

    // noise buffer
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;

    this._buildAmbience();
    this.ready = true;
    return this.ctx;
  }

  ensure() {
    const ctx = this.init();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master) this.master.gain.value = this.volume * 0.9;
  }

  _buildAmbience() {
    const ctx = this.ctx;
    const a = this.amb;

    this.droneGain = ctx.createGain(); this.droneGain.gain.value = 0.0;
    this.droneFilter = ctx.createBiquadFilter();
    this.droneFilter.type = 'lowpass'; this.droneFilter.frequency.value = 320; this.droneFilter.Q.value = 3;
    this.droneGain.connect(this.droneFilter); this.droneFilter.connect(a);

    const mk = (freq, type, gain) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
      const g = ctx.createGain(); g.gain.value = gain;
      o.connect(g); g.connect(this.droneGain); o.start();
      return { o, g };
    };
    this.droneA = mk(41, 'sine', 0.5);
    this.droneB = mk(61.5, 'sine', 0.26);
    this.droneC = mk(122.7, 'triangle', 0.07);

    // air / room tone
    const air = ctx.createBufferSource(); air.buffer = this.noiseBuf; air.loop = true;
    this.airFilter = ctx.createBiquadFilter(); this.airFilter.type = 'bandpass';
    this.airFilter.frequency.value = 460; this.airFilter.Q.value = 0.6;
    this.airGain = ctx.createGain(); this.airGain.gain.value = 0.05;
    air.connect(this.airFilter); this.airFilter.connect(this.airGain); this.airGain.connect(a);
    air.start();

    // sub rumble
    const rum = ctx.createBufferSource(); rum.buffer = this.noiseBuf; rum.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 90;
    this.rumbleGain = ctx.createGain(); this.rumbleGain.gain.value = 0.12;
    rum.connect(lp); lp.connect(this.rumbleGain); this.rumbleGain.connect(a);
    rum.start();

    // fluorescent hum (mall)
    this.humGain = ctx.createGain(); this.humGain.gain.value = 0;
    this.humGain.connect(a);
    const hum = ctx.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 120;
    const humF = ctx.createBiquadFilter(); humF.type = 'bandpass'; humF.frequency.value = 240; humF.Q.value = 9;
    hum.connect(humF); humF.connect(this.humGain); hum.start();

    this.droneGain.gain.setTargetAtTime(0.16, ctx.currentTime, 1.2);
  }

  setScene(scene) {
    if (!this.ready) return;
    this.scene = scene;
    const t = this.ctx.currentTime;
    if (scene === 'mall') {
      this.droneA.o.frequency.setTargetAtTime(36, t, 2);
      this.droneB.o.frequency.setTargetAtTime(54.2, t, 2);
      this.airFilter.frequency.setTargetAtTime(620, t, 2);
      this.humGain.gain.setTargetAtTime(0.008, t, 2);
    } else {
      this.droneA.o.frequency.setTargetAtTime(41, t, 2);
      this.droneB.o.frequency.setTargetAtTime(61.5, t, 2);
      this.airFilter.frequency.setTargetAtTime(400, t, 2);
      this.humGain.gain.setTargetAtTime(0, t, 2);
    }
  }

  setDread(v) {
    this.dread = clamp(v, 0, 100);
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.droneGain.gain.setTargetAtTime(0.14 + this.dread / 100 * 0.5, t, 0.6);
    this.droneFilter.frequency.setTargetAtTime(220 + this.dread * 9, t, 0.8);
    this.rumbleGain.gain.setTargetAtTime(0.1 + this.dread / 100 * 0.45, t, 0.5);
    this.heartRate = this.dread > 18 ? 0.42 + (1 - this.dread / 100) * 0.5 : 0;
  }

  setIntensity(v) {
    this.intensity = clamp(v, 0, 1);
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.airGain.gain.setTargetAtTime(0.04 + this.intensity * 0.1, t, 0.8);
  }

  update(dt) {
    if (!this.ready) return;
    if (this.heartRate > 0) {
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.heartTimer = this.heartRate * (0.86 + Math.random() * 0.3);
        this._heart();
      }
    }
    this.creakTimer -= dt;
    if (this.creakTimer <= 0) {
      this.creakTimer = rand(7, 19) - this.dread * 0.05;
      if (Math.random() < 0.65) this.creak();
      else this.distantThud();
    }
  }

  _env(node, when, peak, attack, decay) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), when + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, when + attack + decay);
    node.connect(g);
    return g;
  }

  _tone(freq, dur, type = 'sine', gain = 0.12, when = 0, slideTo = null) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    const g = this._env(o, t, gain, 0.008, dur);
    g.connect(this.sfx);
    o.start(t); o.stop(t + dur + 0.05);
  }

  _noise(dur, type, freq, gain = 0.1, when = 0, q = 1, pan = 0) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this._env(src, t, gain, 0.004, dur);
    const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1);
    src.connect(f); f.connect(g); g.connect(p); p.connect(this.sfx);
    src.start(t); src.stop(t + dur + 0.05);
  }

  _heart() {
    const v = 0.05 + this.dread / 100 * 0.13;
    this._tone(52, 0.16, 'sine', v, 0, 38);
    this._tone(48, 0.13, 'sine', v * 0.7, 0.19, 34);
  }

  click() { this.ensure(); this._noise(0.035, 'highpass', 2400, 0.035); this._tone(880, 0.04, 'square', 0.02); }
  uiHover() { this._tone(420, 0.03, 'sine', 0.012); }
  footstep(running = false, surface = 'carpet') {
    const v = running ? 0.055 : 0.032;
    if (surface === 'tile' || surface === 'concrete') {
      this._noise(0.09, 'bandpass', 700, v, 0, 0.9);
      this._tone(110, 0.06, 'triangle', v * 0.4, 0, 70);
    } else {
      this._noise(0.11, 'lowpass', 380, v, 0, 0.6);
    }
  }
  paper() { this._noise(0.24, 'highpass', 2600, 0.05); }
  pickup() { this._tone(520, 0.08, 'sine', 0.05); this._tone(780, 0.13, 'sine', 0.04, 0.05); }
  door() {
    this._noise(0.5, 'bandpass', 300, 0.06, 0, 1.4);
    this._tone(72, 0.3, 'triangle', 0.05, 0.32, 46);
  }
  locked() {
    this._noise(0.06, 'bandpass', 480, 0.07, 0, 2);
    this._tone(140, 0.06, 'square', 0.03);
  }
  keypad() { this._tone(1200, 0.03, 'square', 0.022); }
  keypadFail() { this._tone(220, 0.18, 'square', 0.04, 0, 130); }
  keypadOk() { this._tone(660, 0.07, 'sine', 0.05); this._tone(990, 0.12, 'sine', 0.045, 0.07); }
  flashlight() { this._noise(0.02, 'highpass', 3200, 0.05); this._tone(1500, 0.02, 'square', 0.012); }
  shutter() { this._noise(0.05, 'highpass', 2000, 0.09); this._noise(0.12, 'bandpass', 800, 0.06, 0.05); }
  stinger() {
    this.ensure();
    this._tone(880, 0.5, 'sawtooth', 0.05, 0, 110);
    this._noise(0.6, 'bandpass', 1400, 0.09, 0, 1.2);
    this._tone(48, 0.8, 'sine', 0.12, 0, 32);
  }
  stingQuiet() {
    this._noise(0.35, 'bandpass', 900, 0.045, 0, 2);
    this._tone(300, 0.4, 'triangle', 0.025, 0, 180);
  }
  whisper(pan = 0) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      this._noise(rand(0.18, 0.4), 'bandpass', rand(900, 2400), 0.028, i * 0.14, 7, pan + rand(-0.2, 0.2));
    }
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = rand(180, 260);
    const g = this._env(o, t, 0.012, 0.3, 1.4);
    const p = ctx.createStereoPanner(); p.pan.value = pan;
    g.connect(p); p.connect(this.sfx); o.start(t); o.stop(t + 1.8);
  }
  distantThud() { this._tone(38, 0.7, 'sine', 0.07, 0, 26); this._noise(0.4, 'lowpass', 200, 0.03); }
  creak() { this._noise(rand(0.6, 1.4), 'bandpass', rand(200, 430), 0.032, 0, 3.5); }
  doorSlam() {
    this._noise(0.16, 'lowpass', 900, 0.16);
    this._tone(55, 0.5, 'sine', 0.13, 0, 30);
  }
  alarm() {
    for (let i = 0; i < 3; i++) { this._tone(520, 0.28, 'square', 0.035, i * 0.42, 380); this._tone(390, 0.28, 'square', 0.028, i * 0.42 + 0.2); }
  }
  elevator() {
    this._tone(58, 1.6, 'sine', 0.07, 0, 44);
    this._noise(1.6, 'lowpass', 300, 0.03);
    this._tone(880, 0.18, 'sine', 0.03, 1.5);
  }
  static(dur = 0.5) { this._noise(dur, 'highpass', 1600, 0.05); }
  thunder() {
    this._noise(2.4, 'lowpass', 180, 0.13, 0, 0.8);
    this._tone(30, 2.2, 'sine', 0.1, 0, 22);
  }
  hurt() {
    this._noise(0.22, 'bandpass', 500, 0.13, 0, 0.7);
    this._tone(120, 0.3, 'sawtooth', 0.06, 0, 55);
  }
  success() { [523, 659, 784].forEach((f, i) => this._tone(f, 0.4, 'sine', 0.05, i * 0.1)); }
  heartbeatBurst() { this._heart(); }
}
