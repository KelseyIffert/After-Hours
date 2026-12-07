const PREFIX = 'afterhours.save.v3';

export const Saves = {
  slots() {
    const out = [];
    for (let i = 0; i < 4; i++) {
      const raw = this.raw(i);
      if (!raw) { out.push({ slot: i, empty: true }); continue; }
      try {
        const d = JSON.parse(raw);
        out.push({
          slot: i, empty: false, mode: d.mode, chapter: d.chapter, phase: d.phase,
          savedAt: d.savedAt, name: d.name || `SHIFT ${i + 1}`,
          funds: d.snapshot?.funds, evidence: d.snapshot?.evidence,
          playTime: d.snapshot?.playTime, objectives: d.snapshot?.objectives || [],
        });
      } catch { out.push({ slot: i, empty: true, corrupt: true }); }
    }
    return out;
  },
  raw(i) { try { return localStorage.getItem(`${PREFIX}.${i}`); } catch { return null; } },
  read(i) {
    const raw = this.raw(i);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  },
  write(i, data) {
    try {
      const payload = { ...data, savedAt: Date.now(), name: `SHIFT ${i + 1}` };
      localStorage.setItem(`${PREFIX}.${i}`, JSON.stringify(payload));
      return true;
    } catch (e) { console.error('save failed', e); return false; }
  },
  remove(i) { try { localStorage.removeItem(`${PREFIX}.${i}`); } catch {} },
  latest() {
    let best = null;
    for (let i = 0; i < 4; i++) {
      const d = this.read(i);
      if (d && (!best || d.savedAt > best.savedAt)) best = { ...d, slot: i };
    }
    return best;
  },
  hasAny() { return this.slots().some(s => !s.empty); },
};
