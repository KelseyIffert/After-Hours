import * as THREE from 'three';

const cache = new Map();

function noise(ctx, size, amount, alpha, hue = '0,0,0') {
  for (let i = 0; i < amount; i++) {
    const x = Math.random() * size, y = Math.random() * size;
    const r = Math.random() * 1.6 + 0.3;
    ctx.fillStyle = `rgba(${hue},${Math.random() * alpha})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
  }
}

function grime(ctx, size, count, color = '0,0,0', alpha = 0.2) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * size, y = Math.random() * size;
    const r = Math.random() * size * 0.22 + 10;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${color},${alpha * Math.random()})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
}

function make(key, size, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache.set(key, t);
  return t;
}

const DRAW = {
  carpet(ctx, s) {
    ctx.fillStyle = '#2b1826'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(122,80,130,0.16)'; ctx.lineWidth = 1;
    const step = s / 8;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const cx = x * step + step / 2, cy = y * step + step / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - step * 0.34); ctx.lineTo(cx + step * 0.24, cy);
      ctx.lineTo(cx, cy + step * 0.34); ctx.lineTo(cx - step * 0.24, cy);
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 2, 0, 6.3); ctx.fillStyle = 'rgba(150,110,160,.1)'; ctx.fill();
    }
    noise(ctx, s, 4200, 0.1, '10,4,10');
    grime(ctx, s, 8, '0,0,0', 0.3);
  },
  carpetTeal(ctx, s) {
    ctx.fillStyle = '#1d3234'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(120,170,160,.1)'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const y = (i / 5) * s;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y + s * 0.05); ctx.stroke();
    }
    noise(ctx, s, 5000, 0.14, '8,16,16');
    grime(ctx, s, 10, '0,0,0', 0.34);
  },
  wallpaper(ctx, s) {
    ctx.fillStyle = '#2b3734'; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = 'rgba(150,175,160,.055)';
    for (let x = 0; x < s; x += 26) ctx.fillRect(x, 0, 10, s);
    ctx.fillStyle = 'rgba(10,14,14,.16)';
    for (let x = 13; x < s; x += 26) ctx.fillRect(x, 0, 2, s);
    // damask
    ctx.strokeStyle = 'rgba(160,180,168,.07)';
    for (let y = 0; y < s; y += 64) for (let x = 0; x < s; x += 64) {
      ctx.beginPath(); ctx.ellipse(x + 32, y + 32, 9, 18, 0, 0, 6.3); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + 32, y + 32, 18, 9, 0, 0, 6.3); ctx.stroke();
    }
    grime(ctx, s, 12, '12,10,8', 0.3);
    noise(ctx, s, 3000, 0.07, '8,10,8');
  },
  wallpaperRed(ctx, s) {
    ctx.fillStyle = '#33202c'; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = 'rgba(140,60,74,.1)';
    for (let x = 0; x < s; x += 42) ctx.fillRect(x, 0, 16, s);
    ctx.strokeStyle = 'rgba(190,120,140,.055)';
    for (let y = 0; y < s; y += 56) for (let x = 0; x < s; x += 56) {
      ctx.beginPath(); ctx.moveTo(x + 28, y + 8); ctx.lineTo(x + 44, y + 28); ctx.lineTo(x + 28, y + 48); ctx.lineTo(x + 12, y + 28); ctx.closePath(); ctx.stroke();
    }
    grime(ctx, s, 14, '8,6,10', 0.35);
    noise(ctx, s, 3600, 0.08, '14,8,10');
  },
  marble(ctx, s) {
    ctx.fillStyle = '#1a2233'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 12; i++) {
      ctx.strokeStyle = `rgba(${180 + Math.random() * 40},${185 + Math.random() * 40},${210},${0.03 + Math.random() * 0.07})`;
      ctx.lineWidth = Math.random() * 1.6 + 0.3;
      ctx.beginPath();
      let x = Math.random() * s, y = 0;
      ctx.moveTo(x, y);
      while (y < s) { x += (Math.random() - 0.5) * 40; y += Math.random() * 30 + 8; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    grime(ctx, s, 7, '0,0,0', 0.3);
    noise(ctx, s, 2200, 0.06);
  },
  tile(ctx, s) {
    ctx.fillStyle = '#0f1622'; ctx.fillRect(0, 0, s, s);
    const n = 4, step = s / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const shade = 26 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${shade},${shade + 10},${shade + 22})`;
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
      ctx.fillStyle = 'rgba(210,220,240,.03)';
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, 2);
    }
    grime(ctx, s, 10, '4,6,10', 0.4);
    noise(ctx, s, 3200, 0.08);
  },
  concrete(ctx, s) {
    ctx.fillStyle = '#2b2f36'; ctx.fillRect(0, 0, s, s);
    noise(ctx, s, 9000, 0.12, '15,17,20');
    grime(ctx, s, 14, '8,10,14', 0.42);
    ctx.strokeStyle = 'rgba(10,12,16,.4)';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); let x = Math.random() * s, y = 0; ctx.moveTo(x, y);
      while (y < s) { x += (Math.random() - 0.5) * 26; y += Math.random() * 26; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  },
  wood(ctx, s) {
    ctx.fillStyle = '#2f2129'; ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 32) {
      ctx.fillStyle = `rgba(${30 + Math.random() * 14},${18 + Math.random() * 10},${24 + Math.random() * 10},.7)`;
      ctx.fillRect(0, y, s, 31);
      ctx.fillStyle = 'rgba(8,4,8,.5)'; ctx.fillRect(0, y + 30, s, 2);
      for (let i = 0; i < 14; i++) {
        ctx.strokeStyle = 'rgba(90,60,70,.08)'; ctx.beginPath();
        const yy = y + Math.random() * 28;
        ctx.moveTo(0, yy); ctx.bezierCurveTo(s * 0.3, yy + 3, s * 0.6, yy - 3, s, yy + 1); ctx.stroke();
      }
    }
    grime(ctx, s, 8, '10,6,10', 0.3);
  },
  metal(ctx, s) {
    ctx.fillStyle = '#343a44'; ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 2) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.015})`;
      ctx.fillRect(x, 0, 1, s);
    }
    for (let i = 0; i < 20; i++) {
      ctx.strokeStyle = `rgba(200,210,230,${Math.random() * 0.05})`; ctx.lineWidth = 0.6;
      ctx.beginPath();
      const y = Math.random() * s;
      ctx.moveTo(0, y); ctx.lineTo(s, y + (Math.random() - 0.5) * 6); ctx.stroke();
    }
    grime(ctx, s, 8, '6,8,10', 0.35);
  },
  ceiling(ctx, s) {
    ctx.fillStyle = '#1e2229'; ctx.fillRect(0, 0, s, s);
    const n = 4, step = s / n;
    ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = 2;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(s, i * step); ctx.stroke();
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.02})`;
      ctx.fillRect(x * step + 3, y * step + 3, step - 6, step - 6);
    }
    grime(ctx, s, 8, '0,0,0', 0.4);
    noise(ctx, s, 2200, 0.06);
  },
  fabric(ctx, s) {
    ctx.fillStyle = '#3b3048'; ctx.fillRect(0, 0, s, s);
    noise(ctx, s, 7000, 0.1, '20,16,26');
    ctx.strokeStyle = 'rgba(255,255,255,.02)';
    for (let i = 0; i < s; i += 3) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke(); }
  },
  darkPanel(ctx, s) {
    ctx.fillStyle = '#161b25'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(120,140,180,.06)'; ctx.lineWidth = 1;
    for (let x = 0; x < s; x += 64) for (let y = 0; y < s; y += 128) ctx.strokeRect(x + 4, y + 4, 56, 120);
    noise(ctx, s, 2400, 0.05);
  },
  shoppingTile(ctx, s) {
    ctx.fillStyle = '#131b27'; ctx.fillRect(0, 0, s, s);
    const n = 2, step = s / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      ctx.fillStyle = `rgb(${22 + Math.random() * 8},${30 + Math.random() * 10},${44 + Math.random() * 12})`;
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
    }
    grime(ctx, s, 9, '0,0,0', 0.34);
    noise(ctx, s, 3200, 0.06);
  },
  dirt(ctx, s) {
    ctx.fillStyle = '#232528'; ctx.fillRect(0, 0, s, s);
    noise(ctx, s, 12000, 0.16, '10,11,12');
    grime(ctx, s, 18, '0,0,0', 0.4);
  },
  asphalt(ctx, s) {
    ctx.fillStyle = '#161a20'; ctx.fillRect(0, 0, s, s);
    noise(ctx, s, 14000, 0.14, '30,34,40');
    grime(ctx, s, 12, '0,0,0', 0.4);
  },
};

export function getTexture(name, rx = 1, ry = 1) {
  const drawer = DRAW[name] || DRAW.concrete;
  const base = make(name, 512, drawer);
  if (rx === 1 && ry === 1) return base;
  const key = `${name}_${rx}_${ry}`;
  if (cache.has(key)) return cache.get(key);
  const t = base.clone();
  t.needsUpdate = true;
  t.repeat.set(rx, ry);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  cache.set(key, t);
  return t;
}

export function clearTextureCache() {
  for (const t of cache.values()) t.dispose?.();
  cache.clear();
}
