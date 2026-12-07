export class Emitter {
  constructor() { this.map = new Map(); }
  on(evt, fn) {
    if (!this.map.has(evt)) this.map.set(evt, new Set());
    this.map.get(evt).add(fn);
    return () => this.off(evt, fn);
  }
  off(evt, fn) { this.map.get(evt)?.delete(fn); }
  emit(evt, payload) {
    const set = this.map.get(evt);
    if (set) for (const fn of [...set]) { try { fn(payload); } catch (e) { console.error(e); } }
    const any = this.map.get('*');
    if (any) for (const fn of [...any]) { try { fn(evt, payload); } catch (e) { console.error(e); } }
  }
  clear() { this.map.clear(); }
}
export const bus = new Emitter();
