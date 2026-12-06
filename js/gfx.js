'use strict';
// Logical resolution: the world is drawn pixel-exact at this size and scaled up.
const W = 648, H = 360, T = 24;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  return [c, x];
}

// Small seeded random so textures look the same every time.
function rng(seed) {
  return function () {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour.
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => clamp(Math.round(amt > 0 ? c + (255 - c) * amt : c * (1 + amt)), 0, 255);
  const r = f(n >> 16), g = f(n >> 8 & 255), b = f(n & 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// 3x5 bitmap font for chalkboards, signs and labels.
const FONT = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110',
  E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101',
  I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111',
  M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100',
  Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101',
  Y: '101101010010010', Z: '111001010100111', 'Ä': '101010101111101', 'Ö': '101010101101010',
  'Ü': '101000101101111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111',
  3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111',
  7: '111001010010010', 8: '111101111101111', 9: '111101111001110', '.': '000000000000010',
  ':': '000010000010000', '-': '000000111000000', '!': '010010010000010', '/': '001001010100100',
  '+': '000010111010000', '♥': '000101111111010', ' ': '000000000000000', ',': '000000000010100',
  '?': '110001010000010', '(': '010100100100010', ')': '010001001001010', '=': '000111000111000',
  "'": '010010000000000', '"': '101101000000000', '★': '010111010101000', '#': '101111101111101',
};

class Pix {
  constructor(ctx) { this.c = ctx; }
  rect(x, y, w, h, col) {
    this.c.fillStyle = col;
    this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    return this;
  }
  dot(x, y, col) { return this.rect(x, y, 1, 1, col); }
  // Filled ellipse built from horizontal spans (crisp, no anti-aliasing).
  ellipse(cx, cy, rx, ry, col) {
    for (let y = -ry; y <= ry; y++) {
      const t = y / (ry + 0.5);
      const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
      this.rect(cx - hw, cy + y, hw * 2 + 1, 1, col);
    }
    return this;
  }
  ring(cx, cy, rx, ry, col) {
    for (let a = 0; a < Math.PI * 2; a += 0.04) {
      this.dot(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), col);
    }
    return this;
  }
  // Rectangle with 1px cut corners.
  box(x, y, w, h, col) {
    this.rect(x + 1, y, w - 2, h, col);
    this.rect(x, y + 1, w, h - 2, col);
    return this;
  }
  frame(x, y, w, h, col) {
    this.rect(x, y, w, 1, col); this.rect(x, y + h - 1, w, 1, col);
    this.rect(x, y, 1, h, col); this.rect(x + w - 1, y, 1, h, col);
    return this;
  }
  // Scanline polygon fill, pixel exact.
  poly(pts, col) {
    let y0 = Infinity, y1 = -Infinity;
    for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    this.c.fillStyle = col;
    for (let y = Math.floor(y0); y < Math.ceil(y1); y++) {
      const sy = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
        if ((ay <= sy && by > sy) || (by <= sy && ay > sy)) xs.push(ax + (sy - ay) / (by - ay) * (bx - ax));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const a = Math.round(xs[k]), b = Math.round(xs[k + 1]);
        if (b > a) this.c.fillRect(a, y, b - a, 1);
      }
    }
    return this;
  }
  line(x0, y0, x1, y1, col) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    this.c.fillStyle = col;
    for (;;) {
      this.c.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
    return this;
  }
  text(str, x, y, col, s = 1) {
    let cx = x;
    for (const ch of str.toUpperCase()) {
      const g = FONT[ch] || FONT['?'];
      for (let i = 0; i < 15; i++) {
        if (g[i] === '1') this.rect(cx + (i % 3) * s, y + Math.floor(i / 3) * s, s, s, col);
      }
      cx += 4 * s;
    }
    return this;
  }
}
function textWidth(str, s = 1) { return str.toUpperCase().length * 4 * s - s; }

// Draws a sprite with a 1px dark outline around its silhouette (Stardew-style).
function outlined(w, h, draw, color = '#2b1b16') {
  const [inner, ix] = makeCanvas(w, h);
  draw(new Pix(ix), ix);
  const [sil, sx] = makeCanvas(w, h);
  sx.drawImage(inner, 0, 0);
  sx.globalCompositeOperation = 'source-in';
  sx.fillStyle = color; sx.fillRect(0, 0, w, h);
  const [out, ox] = makeCanvas(w + 2, h + 2);
  for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2]]) ox.drawImage(sil, dx, dy);
  ox.drawImage(inner, 1, 1);
  return out;
}

function sprite(w, h, draw) {
  const [c, x] = makeCanvas(w, h);
  draw(new Pix(x), x);
  return c;
}

function loadImage(src) {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

// ---------------------------------------------------------------- input
const Input = {
  down: {}, pressed: {},
  map(e) {
    switch (e.key) {
      case 'ArrowUp': case 'w': case 'W': return 'up';
      case 'ArrowDown': case 's': case 'S': return 'down';
      case 'ArrowLeft': case 'a': case 'A': return 'left';
      case 'ArrowRight': case 'd': case 'D': return 'right';
      case 'Enter': case ' ': case 'e': case 'E': return 'ok';
      case 'Escape': case 'Backspace': return 'back';
      case 'Shift': return 'run';
      case 'Tab': case 'q': case 'Q': return 'list';
      case 'm': case 'M': return 'mute';
    }
    return null;
  },
  press(k) { if (!this.down[k]) this.pressed[k] = true; this.down[k] = true; },
  release(k) { this.down[k] = false; },
  init() {
    addEventListener('keydown', e => {
      const k = this.map(e);
      if (!k) return;
      e.preventDefault();
      if (!e.repeat) this.press(k); else this.down[k] = true;
    });
    addEventListener('keyup', e => { const k = this.map(e); if (k) this.release(k); });
    const reset = () => { this.down = {}; this.fingers.clear(); this.held = new Set(); };
    addEventListener('blur', reset);
    document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
    // no long-press menu and no pinch zoom (iOS) anywhere in the game
    addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('gesturestart', e => e.preventDefault());
    this.initTouch();
  },
  // Touch buttons. The arrow pad works like a real D-pad: while the finger stays down, the direction follows it, even
  // when it slides off a button or out of the pad (3x3 grid: sides = one direction, corners = diagonal, middle = stop).
  // OK and ★ stay pressed until the finger lifts. Every touch is preventDefault-ed, so the phone neither selects the
  // button text nor opens a long-press menu – that used to cancel the touch and stop Leon mid-walk.
  fingers: new Map(), held: new Set(),
  initTouch() {
    const box = document.getElementById('touch'), pad = box && box.querySelector('.pad');
    if (!box) return;
    const sync = () => {
      const now = new Set();
      for (const f of this.fingers.values()) f.keys.forEach(k => now.add(k));
      for (const k of this.held) if (!now.has(k)) this.release(k);
      for (const k of now) if (!this.held.has(k)) this.press(k);
      this.held = now;
    };
    const padKeys = (x, y) => {
      const r = pad.getBoundingClientRect(), mid = r.width / 6, keys = [];
      const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
      if (dx < -mid) keys.push('left'); else if (dx > mid) keys.push('right');
      if (dy < -mid) keys.push('up'); else if (dy > mid) keys.push('down');
      return keys;
    };
    box.addEventListener('touchstart', e => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const btn = t.target.closest && t.target.closest('[data-k]');
        if (t.target.closest && t.target.closest('.pad')) this.fingers.set(t.identifier, { pad: true, keys: padKeys(t.clientX, t.clientY) });
        else if (btn) this.fingers.set(t.identifier, { keys: [btn.dataset.k] });
      }
      sync();
    }, { passive: false });
    box.addEventListener('touchmove', e => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const f = this.fingers.get(t.identifier);
        if (f && f.pad) f.keys = padKeys(t.clientX, t.clientY);
      }
      sync();
    }, { passive: false });
    const end = e => {
      e.preventDefault();
      for (const t of e.changedTouches) this.fingers.delete(t.identifier);
      // drop fingers whose touchend never arrived
      const alive = new Set(Array.from(e.touches, t => t.identifier));
      for (const id of this.fingers.keys()) if (!alive.has(id)) this.fingers.delete(id);
      sync();
    };
    box.addEventListener('touchend', end, { passive: false });
    box.addEventListener('touchcancel', end, { passive: false });
    // mouse or pen on the on-screen buttons (touch is handled above)
    box.querySelectorAll('[data-k]').forEach(b => {
      const k = b.dataset.k;
      b.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') { e.preventDefault(); this.press(k); } });
      for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) {
        b.addEventListener(ev, e => { if (e.pointerType !== 'touch') this.release(k); });
      }
    });
  },
  hit(k) { if (this.pressed[k]) { this.pressed[k] = false; return true; } return false; },
  endFrame() { this.pressed = {}; },
};
