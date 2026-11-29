'use strict';
// Level 2 – Gymnasium Wülfrath (2011), part 2: the escape through the school building.
// Floors after Jonah's plans (Grundrisse/Level 2): 2. Etage, Treppenhaus, 1. Etage, Aula (Erdgeschoss).
// Plan units are scaled by 5; the building is 1280 x 1300 px on every floor.
// Teachers patrol back and forth like in a real-time tactics game and sweep their torches;
// Leon must not step into a light cone. Standing still in a hiding spot makes him invisible.

(() => {
  const BW = 1280, BH = 1300;
  const WALL_TOP = '#3d3944', WALL_EDGE = '#5d5866', FACE = '#d8d0bc', FACE_D = '#c2b9a3';
  // difficulty: the torch cones are longer and wider than the values given per teacher
  const CONE_RANGE = 1.28, CONE_WIDTH = 1.22;

  // ---------------------------------------------------------------- teachers
  L2.LOOKS = {
    rosenbleck: { skin: '#f0c4a0', hair: '#4a3a32', style: 'bald', h: 80, top: '#34405e', shirt: '#e8eaf2', tie: '#8a2a2a', pants: '#34343e' },
    commandeur: { skin: '#f6d0b0', hair: '#f0d48a', style: 'long', h: 80, top: '#8a2a3a', shirt: '#f4f0e8', pants: '#2a2a34', lip: '#b8404a' },
    sonnenschein: { skin: '#f0c8a8', hair: '#cfcfd4', style: 'short', h: 76, old: true, glasses: true, top: '#7a6a4a', shirt: '#e8e0c8', pants: '#5a5040' },
    dierrich: { skin: '#f4cdb0', hair: '#bdbdc6', style: 'bob', h: 66, old: true, chubby: true, top: '#6a8aa8', shirt: '#f0e8e8', skirt: '#4a4a5a', legs: '#c9a58c' },
    lieberrich: { skin: '#f2c8a4', hair: '#6a4028', style: 'shoulder', h: 76, top: '#3a8a7a', pants: '#2e3a5a' },
  };

  // path: [[x, y, wait, lookAngle?], ...] walked back and forth (or in a loop)
  function teacher(id, path, o = {}) {
    const t = L2.teacherNpc(id, L2.LOOKS[id], Object.assign({
      path, speed: 52, range: 130, half: 0.42, loop: false, noLabel: true, start: 0,
    }, o));
    t.range *= CONE_RANGE; t.half *= CONE_WIDTH; t.speed *= 1.08;
    t.reset = () => {
      const [x, y] = t.path[t.start], last = t.start === t.path.length - 1;
      const i = t.loop ? (t.start + 1) % t.path.length : last ? t.start - 1 : t.start + 1;
      Object.assign(t, { x, y, i, dirStep: !t.loop && last ? -1 : 1, wait: 0.5, sweepT: 0, alert: 0, shock: false, moving: false, cone: null, frozen: false });
      t.baseA = angleTo(t, t.path[t.i]); t.lookA = t.baseA; faceFrom(t);
    };
    t.reset();
    return t;
  }
  const angleTo = (t, wp) => Math.atan2(wp[1] - t.y, wp[0] - t.x);
  function faceFrom(t) {
    const a = t.lookA, c = Math.cos(a), s = Math.sin(a);
    t.face = Math.abs(c) > Math.abs(s) ? (c < 0 ? 'left' : 'right') : (s < 0 ? 'up' : 'down');
  }
  function nextIndex(t) {
    if (t.loop) return (t.i + 1) % t.path.length;
    let n = t.i + t.dirStep;
    if (n >= t.path.length || n < 0) { t.dirStep = -t.dirStep; n = t.i + t.dirStep; }
    return n;
  }
  function updateTeacher(t, dt, sc) {
    const ease = sc.ease ? 0.85 : 1;
    if (t.wait > 0) {
      t.wait -= dt; t.sweepT += dt; t.moving = false;
      t.lookA = t.baseA + Math.sin(t.sweepT * 2.2) * 0.75;
    } else {
      const wp = t.path[t.i], dx = wp[0] - t.x, dy = wp[1] - t.y, d = Math.hypot(dx, dy), sp = t.speed * ease * dt;
      if (d <= sp) {
        t.x = wp[0]; t.y = wp[1];
        t.i = nextIndex(t);
        t.wait = wp[2] || 0;
        t.sweepT = 0;
        t.baseA = wp[3] !== undefined ? wp[3] : angleTo(t, t.path[t.i]);
      } else {
        t.x += dx / d * sp; t.y += dy / d * sp; t.moving = true;
        t.walkT = (t.walkT || 0) + dt;
        const want = Math.atan2(dy, dx);
        t.baseA = want;
        t.sweepT += dt;
        t.lookA = want + Math.sin(t.sweepT * 2.6) * 0.22;
      }
    }
    faceFrom(t);
    t.cone = cone(t, sc);
  }

  // ---------------------------------------------------------------- light
  function rayRect(ox, oy, dx, dy, r, maxT) {
    let t0 = 0, t1 = maxT;
    const p = [-dx, dx, -dy, dy], q = [ox - r.x, r.x + r.w - ox, oy - r.y, r.y + r.h - oy];
    for (let i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-9) { if (q[i] < 0) return maxT; continue; }
      const t = q[i] / p[i];
      if (p[i] < 0) { if (t > t1) return maxT; if (t > t0) t0 = t; } else { if (t < t0) return maxT; if (t < t1) t1 = t; }
    }
    return t0;
  }
  function castRay(ox, oy, a, R, rects) {
    const dx = Math.cos(a), dy = Math.sin(a);
    let best = R;
    for (const r of rects) { const t = rayRect(ox, oy, dx, dy, r, best); if (t < best) best = t; }
    return best;
  }
  const range = (t, sc) => t.range * (sc.ease ? 0.78 : 1);
  function cone(t, sc) {
    const ox = t.x + Math.cos(t.lookA) * 6, oy = t.y - 2 + Math.sin(t.lookA) * 4, R = range(t, sc);
    const pts = [[ox, oy]], N = 22;
    for (let i = 0; i <= N; i++) {
      const a = t.lookA - t.half + (2 * t.half) * i / N;
      const d = castRay(ox, oy, a, R, sc.opaque);
      pts.push([ox + Math.cos(a) * d, oy + Math.sin(a) * d]);
    }
    return pts;
  }
  function sees(t, sc, pl) {
    const lx = pl.x, ly = pl.y - 4, dx = lx - t.x, dy = ly - t.y, d = Math.hypot(dx, dy);
    if (d < 20) return true;
    if (Game.state.hiding && d > 28) return false;
    if (d > range(t, sc)) return false;
    let da = Math.atan2(dy, dx) - t.lookA;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    if (Math.abs(da) > t.half + 0.05) return false;
    return castRay(t.x, t.y - 2, Math.atan2(dy, dx), d, sc.opaque) >= d - 3;
  }

  let darkC = null;
  function drawLight(ctx, w, sc) {
    if (!darkC) darkC = makeCanvas(W, H);
    const [dc, dx] = darkC, cam = w.cam, pl = w.player;
    dx.globalCompositeOperation = 'source-over';
    dx.clearRect(0, 0, W, H);
    dx.fillStyle = sc.dark || 'rgba(8,10,30,0.56)'; dx.fillRect(0, 0, W, H);
    dx.globalCompositeOperation = 'destination-out';
    const poly = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x - cam.x, y - cam.y) : c.moveTo(x - cam.x, y - cam.y)); c.closePath(); };
    for (const L of sc.lights || []) {
      const g = dx.createLinearGradient(0, L.y - cam.y, 0, L.y + L.h - cam.y);
      g.addColorStop(0, `rgba(0,0,0,${L.a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      dx.fillStyle = g; dx.fillRect(L.x - cam.x, L.y - cam.y, L.w, L.h);
    }
    const lg = dx.createRadialGradient(pl.x - cam.x, pl.y - 30 - cam.y, 4, pl.x - cam.x, pl.y - 30 - cam.y, 46);
    lg.addColorStop(0, 'rgba(0,0,0,0.55)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
    dx.fillStyle = lg; dx.fillRect(pl.x - cam.x - 50, pl.y - cam.y - 80, 100, 100);
    for (const t of sc.teachers) {
      if (!t.cone || t.hidden || !sc.active) continue;
      const [ox, oy] = t.cone[0], R = range(t, sc);
      const g = dx.createRadialGradient(ox - cam.x, oy - cam.y, 3, ox - cam.x, oy - cam.y, R);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.75, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0.5)');
      dx.fillStyle = g; poly(dx, t.cone); dx.fill();
    }
    ctx.drawImage(dc, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const t of sc.teachers) {
      if (!t.cone || t.hidden || !sc.active) continue;
      ctx.fillStyle = t.alert > 0 ? 'rgba(255,120,90,0.16)' : 'rgba(255,228,140,0.13)';
      poly(ctx, t.cone); ctx.fill();
    }
    ctx.restore();
  }

  // hiding spots are marked with a dashed outline on the floor
  function drawHides(ctx, sc) {
    const p = new Pix(ctx);
    for (const h of sc.hides) {
      const on = Game.state.hiding && Game.state.hideRect === h;
      const col = on ? '#9fe89f' : 'rgba(255,255,255,0.45)';
      for (let x = h.x; x < h.x + h.w; x += 6) { p.rect(x, h.y, 3, 1, col); p.rect(x, h.y + h.h - 1, 3, 1, col); }
      for (let y = h.y; y < h.y + h.h; y += 6) { p.rect(h.x, y, 1, 3, col); p.rect(h.x + h.w - 1, y, 1, 3, col); }
    }
  }

  // ---------------------------------------------------------------- drawing helpers
  function floorTiles(p, x, y, w, h, seed, base = '#aaa69c') {
    const r = rng(seed);
    p.rect(x, y, w, h, base);
    for (let i = 0; i < (w * h) / 55; i++) p.dot(x + r() * w, y + r() * h, r() < 0.5 ? shade(base, 0.06) : shade(base, -0.06));
    for (let yy = y + 40; yy < y + h; yy += 40) p.rect(x, yy, w, 1, shade(base, -0.08));
    for (let xx = x + 40; xx < x + w; xx += 40) p.rect(xx, y, 1, h, shade(base, -0.05));
  }
  // a room or wall block; face: wall face (with doors) along its bottom edge
  function block(p, b) {
    const fh = b.face ? 46 : 0, topH = b.h - fh;
    p.rect(b.x, b.y, b.w, topH, WALL_TOP);
    const r = rng(b.x * 7 + b.y);
    for (let i = 0; i < b.w * topH / 220; i++) p.dot(b.x + r() * b.w, b.y + r() * topH, '#45414c');
    p.rect(b.x, b.y, b.w, 2, WALL_EDGE).rect(b.x, b.y + topH - 2, b.w, 2, WALL_EDGE).rect(b.x, b.y, 2, topH, WALL_EDGE).rect(b.x + b.w - 2, b.y, 2, topH, WALL_EDGE);
    if (fh) {
      const fy = b.y + topH;
      p.rect(b.x, fy, b.w, fh, b.faceCol || FACE).rect(b.x, fy, b.w, 3, shade(b.faceCol || FACE, 0.18));
      p.rect(b.x, b.y + b.h - 5, b.w, 5, '#6e655a');
      for (let x = b.x + 44; x < b.x + b.w - 4; x += 88) p.rect(x, fy + 3, 1, fh - 8, FACE_D);
      for (const d of b.doors || []) frontDoor(p, d.x, fy, fh, d);
      for (const it of b.items || []) wallItem(p, it, fy);
    }
    for (const d of b.sideDoors || []) {
      p.rect(d.x - 3, d.y, 6, d.h, d.open ? '#1c1a20' : '#9a6a3a').rect(d.x - 3, d.y, 6, 2, '#c89a5a').rect(d.x - 3, d.y + d.h - 2, 6, 2, '#6a4a2a');
      if (d.label) p.rect(d.x + (d.left ? -24 : 6), d.y - 10, 18, 8, '#f4f4f0').text(d.label, d.x + (d.left ? -23 : 7), d.y - 8, '#3a3a46');
    }
  }
  function frontDoor(p, x, fy, fh, d) {
    const w = d.w || 34, y = fy + 6, h = fh - 6, col = d.col || '#9a6a3a';
    p.rect(x - 2, y - 2, w + 4, h + 2, '#7e786c');
    if (d.open) { p.rect(x, y, w, h, '#1c1a20'); p.rect(x, y, 5, h, col); return; }
    p.rect(x, y, w, h, col).rect(x, y, w, 2, shade(col, 0.22)).rect(x + w / 2, y, 1, h, shade(col, -0.2));
    if (!d.plain) p.rect(x + 6, y + 5, w - 12, 11, '#9fc0d0').rect(x + 7, y + 6, 3, 9, 'rgba(255,255,255,0.45)');
    p.rect(x + w - 7, y + Math.floor(h / 2), 4, 2, '#d8d8d8');
    if (d.label) p.rect(x + w + 4, y + 3, d.label.length * 4 + 3, 8, '#f4f4f0').text(d.label, x + w + 6, y + 5, '#3a3a46');
  }
  function wallItem(p, it, fy) {
    const y = fy + (it.dy || 8);
    if (it.k === 'board') {
      p.rect(it.x, y, it.w || 56, 26, '#7a5a3a').rect(it.x + 2, y + 2, (it.w || 56) - 4, 22, '#c8a26a');
      const r = rng(it.x);
      for (let i = 0; i < 6; i++) p.rect(it.x + 4 + r() * ((it.w || 56) - 16), y + 4 + r() * 12, 8, 7, ['#fdfbf3', '#ffe680', '#a8d8f0', '#f8c0c8'][i % 4]);
    } else if (it.k === 'ext') {
      p.rect(it.x, y + 6, 7, 16, '#c8392f').rect(it.x + 1, y + 4, 5, 3, '#2a2a30').rect(it.x + 2, y + 8, 2, 10, '#e86a5a');
    } else if (it.k === 'exit') {
      p.rect(it.x, y - 4, 30, 10, '#2e9a4a').rect(it.x + 2, y - 2, 6, 6, '#ffffff').text('EXIT', it.x + 11, y - 2, '#ffffff');
    } else if (it.k === 'poster') {
      p.rect(it.x, y, 22, 28, it.col || '#3d8bd0').rect(it.x + 3, y + 3, 16, 12, '#fdfbf3').rect(it.x + 3, y + 18, 16, 2, '#fdfbf3').rect(it.x + 3, y + 22, 10, 2, '#fdfbf3');
    } else if (it.k === 'lockers') {
      for (let i = 0; i < it.n; i++) {
        const x = it.x + i * 15;
        p.rect(x, fy + 4, 14, 37, i % 2 ? '#5a7a9a' : '#53718e').rect(x, fy + 4, 14, 1, '#7a9aba');
        for (let k = 0; k < 3; k++) p.rect(x + 3, fy + 8 + k * 2, 8, 1, '#3a5a7a');
        p.rect(x + 10, fy + 22, 2, 4, '#c8c8c8');
      }
    } else if (it.k === 'clock') {
      p.ellipse(it.x, y + 6, 6, 6, '#3a3a40').ellipse(it.x, y + 6, 5, 5, '#f4f4f0').rect(it.x, y + 2, 1, 4, '#2a2a30').rect(it.x, y + 6, 3, 1, '#2a2a30');
    }
  }
  // the Aula seen far below through the open middle of the building, with the balustrade around it
  function voidPit(p, v, seed, opts = {}) {
    const r = rng(seed);
    p.rect(v.x, v.y, v.w, v.h, '#1c1a22');
    for (let y = v.y + 30; y < v.y + v.h - 4; y += 15) for (let x = v.x + 8; x < v.x + v.w - 8; x += 15) p.rect(x, y, 14, 14, r() < 0.5 ? '#302e38' : '#2a2832');
    const px = v.x + Math.round(v.w * 0.62), py = v.y + Math.round(v.h * 0.48);
    p.rect(px, py, 46, 26, '#0e0c12').rect(px + 3, py + 3, 40, 5, '#2c2a34').rect(px + 30, py + 20, 14, 10, '#0e0c12');
    for (let i = 0; i < 10; i++) { const cx = v.x + 50 + r() * (v.w - 100), cy = v.y + 70 + r() * (v.h - 110); p.rect(cx, cy, 7, 6, '#3c3a48').rect(cx, cy, 7, 1, '#4c4a58'); }
    if (opts.benches) p.rect(v.x + 16, v.y + v.h - 60, v.w - 32, 44, '#3a3442').rect(v.x + 16, v.y + v.h - 60, v.w - 32, 2, '#4a4452');
    // slab edge and gallery below seen at the far (north) side
    p.rect(v.x, v.y, v.w, 18, '#8a8680').rect(v.x, v.y + 18, v.w, 4, '#5a5650').rect(v.x, v.y + 22, v.w, 8, 'rgba(0,0,0,0.35)');
    // balustrade: white parapet, red handrail
    p.rect(v.x - 4, v.y - 4, v.w + 8, 5, '#c8392f').rect(v.x - 4, v.y + 1, v.w + 8, 10, '#eeebe4').rect(v.x - 4, v.y + 11, v.w + 8, 2, '#b8b4aa');
    p.rect(v.x - 4, v.y, 5, v.h + 4, '#eeebe4').rect(v.x - 4, v.y, 2, v.h + 4, '#c8392f');
    p.rect(v.x + v.w - 1, v.y, 5, v.h + 4, '#eeebe4').rect(v.x + v.w + 2, v.y, 2, v.h + 4, '#c8392f');
    p.rect(v.x - 4, v.y + v.h - 1, v.w + 8, 3, '#c8392f').rect(v.x - 4, v.y + v.h + 2, v.w + 8, 7, '#eeebe4').rect(v.x - 4, v.y + v.h + 9, v.w + 8, 2, '#b8b4aa');
    for (let x = v.x + 30; x < v.x + v.w; x += 60) p.rect(x, v.y + v.h + 2, 1, 7, '#d8d4cc');
  }
  // stairs going down towards the bottom of the map (steps get darker the deeper they are)
  function stairsDown(p, x, y, w, h, light = '#cfc8b8', rails = true) {
    const step = 12, n = Math.floor(h / step);
    for (let i = 0; i < n; i++) {
      const c = shade(light, -0.55 * i / n);
      p.rect(x, y + i * step, w, step, c).rect(x, y + i * step, w, 2, shade(c, 0.18)).rect(x, y + i * step + step - 2, w, 2, shade(c, -0.25));
    }
    if (rails) p.rect(x, y, 4, h, '#c8392f').rect(x + w - 4, y, 4, h, '#c8392f');
  }
  function bigPlant(seed) {
    const r = rng(seed);
    return outlined(30, 40, p => {
      p.rect(8, 28, 14, 11, '#b06a3a').rect(8, 28, 14, 2, '#c88a5a').rect(10, 38, 10, 1, '#8a4a2a');
      for (let i = 0; i < 16; i++) {
        const a = r() * Math.PI * 2, d = 3 + r() * 9;
        p.ellipse(15 + Math.cos(a) * d, 17 + Math.sin(a) * d * 0.8, 3, 4, r() < 0.5 ? '#3f8a3a' : '#2f6e2e');
      }
      p.rect(14, 18, 2, 11, '#4a6a2a');
    });
  }
  function benchProp() {
    return outlined(58, 22, p => {
      p.rect(0, 4, 58, 8, '#9a6a3a').rect(0, 4, 58, 2, '#c08a52').rect(0, 12, 58, 2, '#6e4a2a');
      p.rect(4, 14, 4, 7, '#3a3a40').rect(50, 14, 4, 7, '#3a3a40');
    });
  }
  function vending() {
    return outlined(34, 58, p => {
      p.rect(0, 0, 34, 58, '#c8392f').rect(0, 0, 34, 3, '#e86a5a').rect(3, 6, 20, 36, '#1e2a3a');
      for (let y = 9; y < 40; y += 8) for (let x = 5; x < 21; x += 5) p.rect(x, y, 3, 5, ['#ffd23f', '#5ccf5c', '#3d8bd0', '#f08ad0'][(x + y) % 4]);
      p.rect(25, 8, 6, 14, '#2a2a30').rect(26, 10, 4, 2, '#7cf07c').rect(4, 46, 18, 7, '#1a1a20');
    });
  }
  function pianoProp() {
    return outlined(64, 50, p => {
      p.poly([[2, 8], [44, 4], [62, 18], [60, 34], [30, 38], [2, 30]], '#141218');
      p.poly([[4, 10], [43, 6], [59, 19], [57, 31], [30, 35], [4, 28]], '#24222a');
      p.rect(2, 30, 30, 8, '#0c0a10').rect(4, 31, 26, 3, '#f4f4f0');
      for (let x = 5; x < 30; x += 3) p.rect(x, 31, 1, 2, '#141218');
      p.rect(6, 38, 3, 10, '#141218').rect(50, 34, 3, 12, '#141218').rect(26, 38, 3, 10, '#141218');
    });
  }
  function pillarProp(h = 70) {
    return outlined(26, h + 10, p => {
      p.rect(0, 0, 26, 10, '#9a968e').rect(0, 0, 26, 2, '#b4b0a8');
      p.rect(2, 10, 22, h, '#cbc6ba').rect(2, 10, 4, h, '#e0dbd0').rect(20, 10, 4, h, '#a8a296');
    });
  }

  // ---------------------------------------------------------------- shared scene logic
  function stealthScene(o) {
    const sc = Object.assign({
      w: BW, h: BH, props: [], solids: [], zones: [], npcs: [], opaque: [], hides: [], lights: [], teachers: [],
      surface: 'floor', music: 'sneak', outside: '#0d0b10', active: false,
    }, o);
    for (const t of sc.teachers) sc.npcs.push(t);
    sc.onEnter = function (w) {
      for (const t of sc.teachers) t.reset();
      sc.entry = { x: w.player.x, y: w.player.y, face: w.player.face };
      Game.state.hiding = false;
      if (o.enter) o.enter.call(sc, w);
    };
    sc.update = function (dt, w) {
      const st = Game.state, pl = w.player;
      if (o.tick) o.tick.call(sc, dt, w);
      if (!sc.active) return;
      for (const t of sc.teachers) if (!t.frozen) updateTeacher(t, dt, sc);
      // hiding: standing still inside a hiding spot
      const inHide = sc.hides.find(h => pl.x > h.x && pl.x < h.x + h.w && pl.y > h.y && pl.y < h.y + h.h);
      st.hiding = !!inHide && !pl.moving;
      st.hideRect = inHide || null;
      pl.alpha = st.hiding ? 0.55 : undefined;
      if (Game.mode !== 'play') return;
      for (const t of sc.teachers) {
        if (sees(t, sc, pl)) t.alert += dt * 6; else t.alert = Math.max(0, t.alert - dt * 1.6);
        if (t.alert >= 1) { Game.runScript(caughtScript(sc, t)); return; }
      }
      for (const ex of sc.exits) {
        if (pl.x > ex.x && pl.x < ex.x + ex.w && pl.y > ex.y && pl.y < ex.y + ex.h && (!ex.key || Input.down[ex.key])) { pl.alpha = undefined; ex.go(); return; }
      }
    };
    sc.drawGround = function (ctx) { if (sc.active) drawHides(ctx, sc); };
    sc.drawScreen = function (ctx, w) { drawLight(ctx, w, sc); };
    sc.drawUI = function (ctx, G) {
      if (!sc.active) return;
      const cam = World.cam;
      for (const t of sc.teachers) {
        const sx = t.x - cam.x, sy = t.y - 100 - cam.y;
        if (sx < -40 || sx > W + 40 || sy < -20 || sy > H + 40) continue;
        const name = NAMES[t.id];
        G.ctx.font = `700 10px ${FONT_UI}`;
        const nw = G.ctx.measureText(name).width + 10;
        ctx.fillStyle = 'rgba(30,20,30,0.75)'; ctx.fillRect(Math.round(sx - nw / 2), Math.round(sy), nw, 13);
        G.text(ctx, name, sx, sy + 10, 10, '#ffe8b0', 'center', 700);
        if (t.alert > 0.05) G.text(ctx, t.alert > 0.5 ? '!' : '?', sx, sy - 4, 20, t.alert > 0.5 ? '#ff6a4a' : '#ffd23f', 'center', 700);
      }
      const st = Game.state;
      G.panel(ctx, W / 2 - 92, 8, 184, 30, '#fff2cf');
      G.text(ctx, `Flucht · erwischt: ${st.caught || 0}×`, W / 2, 28, 13, '#5e3c22', 'center', 700);
      if (st.hiding) G.text(ctx, 'Versteckt', W / 2, 52, 14, '#9fe89f', 'center', 700);
    };
    return sc;
  }

  function* caughtScript(sc, t) {
    const st = Game.state, pl = World.player;
    st.caught = (st.caught || 0) + 1;
    sc.caughtHere = (sc.caughtHere || 0) + 1;
    for (const o of sc.teachers) o.frozen = true;
    t.shock = true; t.alert = 1;
    t.lookA = Math.atan2(pl.y - t.y, pl.x - t.x); faceFrom(t); t.cone = cone(t, sc);
    Sound.alarm();
    pl.alpha = undefined;
    yield { wait: 0.7 };
    yield { say: [[t.id, TEXT2.caught[t.id]], ...TEXT2.caughtAgain] };
    for (const o of sc.teachers) o.frozen = false;
    t.shock = false;
    if (sc.caughtHere === 3 && !sc.ease) { sc.ease = true; Game.queue(TEXT2.easier); }
    Game.goto(sc.id, sc.entry);
  }

  const goTo = (key, spawn) => () => { Sound.door(); Game.goto(key, spawn); };

  // ================================================================ 2. ETAGE
  function buildEtage2(res) {
    const blocks = [
      { x: 10, y: 0, w: 245, h: 370, name: 'treppe', sideDoors: [{ x: 255, y: 214, h: 74, open: true }] },
      { x: 255, y: 0, w: 290, h: 200, face: true, doors: [{ x: 300, label: '2.03' }, { x: 470, label: '2.04' }], items: [{ k: 'lockers', x: 345, n: 7 }, { k: 'ext', x: 528 }] },
      { x: 545, y: 0, w: 335, h: 200, face: true, doors: [{ x: 694, label: '2.05', open: true }], items: [{ k: 'board', x: 590 }, { k: 'clock', x: 780, dy: 4 }, { k: 'poster', x: 820, col: '#e9a23b' }] },
      { x: 880, y: 0, w: 400, h: 200, face: true, doors: [{ x: 930, label: '2.06' }, { x: 1180, label: '2.07' }], items: [{ k: 'lockers', x: 1000, n: 6 }, { k: 'poster', x: 1120, col: '#5aa84a' }] },
      { x: 1120, y: 200, w: 160, h: 375, face: true, sideDoors: [{ x: 1120, y: 300, h: 48, left: true, label: '2.08' }], items: [{ k: 'exit', x: 1180, dy: 14 }] },
      { x: 0, y: 370, w: 260, h: 460, sideDoors: [{ x: 260, y: 470, h: 48, label: '2.01' }, { x: 260, y: 680, h: 48, label: '2.02' }] },
      { x: 0, y: 830, w: 260, h: 470, sideDoors: [{ x: 260, y: 1000, h: 48, label: '2.12' }] },
      { x: 255, y: 920, w: 510, h: 380 },
    ];
    const V = { x: 365, y: 295, w: 660, h: 515 };
    const bg = sprite(BW, BH, p => {
      p.rect(0, 0, BW, BH, '#2a2730');
      floorTiles(p, 255, 195, 1025, 730, 21);
      for (const b of blocks) block(p, b);
      // doors of the bottom rooms (seen from above)
      for (const dx of [330, 520, 690]) p.rect(dx, 920, 40, 6, '#9a6a3a').rect(dx, 918, 40, 2, '#c89a5a');
      voidPit(p, V, 5);
      // the big stairs: the white flight goes down, the grey one lies below it
      stairsDown(p, 765, 895, 240, 405, '#d4cdbd');
      stairsDown(p, 1009, 895, 271, 405, '#7a766e', false);
      p.rect(1003, 895, 8, 405, '#eeebe4').rect(1005, 895, 4, 405, '#c8392f');
      p.rect(765, 892, 515, 4, '#c8392f');
      p.text('TREPPE', 850, 910, '#7a6a5a');
    });
    const props = [], solids = blocks.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h }));
    solids.push({ x: V.x - 4, y: V.y - 4, w: V.w + 8, h: V.h + 14 }, { x: 1003, y: 895, w: 277, h: 405 });
    const opaque = blocks.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h }));
    const plant = bigPlant(3);
    const addPlant = (x, y) => { props.push(prop(plant, x - 15, y - 38, y)); solids.push({ cx: x, cy: y - 3, r: 9 }); opaque.push({ x: x - 9, y: y - 10, w: 18, h: 10 }); };
    addPlant(420, 214); addPlant(1048, 214); addPlant(300, 905); addPlant(1262, 600);
    props.push(prop(vending(), 1082, 158, 216)); solids.push({ x: 1082, y: 200, w: 34, h: 16 }); opaque.push({ x: 1082, y: 196, w: 34, h: 20 });
    props.push(prop(benchProp(), 560, 896, 916)); solids.push({ x: 560, y: 900, w: 58, h: 16 });
    const hides = [
      { x: 398, y: 200, w: 46, h: 30 }, { x: 1022, y: 200, w: 58, h: 30 },
      { x: 270, y: 880, w: 60, h: 38 }, { x: 1230, y: 590, w: 46, h: 46 }, { x: 262, y: 520, w: 30, h: 40 },
    ];
    const zones = [];
    const Z = (id, x, y, w, h, hx, hy, use) => zones.push({ id, x, y, w, h, hx, hy, use });
    Z('klasse', 690, 196, 44, 14, 712, 150, () => say(TEXT2.klasseZu));
    for (const [dx, yy] of [[300, 196], [470, 196], [930, 196], [1180, 196]]) Z('locked', dx, yy, 34, 14, dx + 17, 150, () => say(TEXT2.locked));
    const t1 = teacher('commandeur', [[312, 330, 1.8, -Math.PI / 2], [312, 860, 1.4, Math.PI / 2]], { start: 1, speed: 56 });
    const t2 = teacher('rosenbleck', [[1070, 320, 1.6, -Math.PI / 2], [1070, 700, 0.4], [900, 852, 1.6], [520, 852, 1.8, Math.PI]], { start: 3, speed: 50, range: 140 });
    const jonah = L2.sheetNpc(res.jonah2, { id: 'jonah', x: 680, y: 236, hidden: true, solid: 0 });
    const matthias = L2.sheetNpc(res.matthias, { id: 'matthias', x: 744, y: 236, hidden: true, solid: 0 });
    const sc = stealthScene({
      id: 'etage2', title: '2. Etage', bg, props, solids, opaque, hides, zones, teachers: [t1, t2],
      exits: [
        { x: 240, y: 214, w: 26, h: 74, key: 'left', go: goTo('treppe', { x: 80, y: 108, face: 'down' }) },
        { x: 765, y: 1120, w: 240, h: 60, go: goTo('etage1', { x: 1150, y: 872, face: 'up' }) },
      ],
      enter() {
        const st = Game.state;
        sc.npcs = [t1, t2, jonah, matthias];
        if (!st.splitDone) { sc.active = false; for (const t of sc.teachers) t.hidden = true; Game.runScript(L2.splitScript(sc, jonah, matthias)); }
        else { sc.active = true; for (const t of sc.teachers) t.hidden = false; }
      },
    });
    return sc;
  }

  // Jonah and Matthias split up in the corridor, then the teachers come with reinforcement.
  L2.splitScript = function* (sc, jonah, matthias) {
    const pl = World.player;
    jonah.hidden = false; matthias.hidden = false;
    jonah.x = 676; jonah.y = 236; matthias.x = 748; matthias.y = 236;
    jonah.face = 'down'; matthias.face = 'down';
    yield { wait: 0.4 };
    yield { say: TEXT2.split };
    jonah.auto = { x: 470, y: 250, speed: 150 };
    matthias.auto = { x: 1000, y: 250, speed: 150 };
    Sound.whee();
    yield { wait: 1.2 };
    jonah.hidden = true; matthias.hidden = true; jonah.auto = null; matthias.auto = null;
    Game.state.splitDone = true;
    for (const t of sc.teachers) { t.hidden = false; t.reset(); }
    sc.active = true;
    pl.face = 'down';
    Sound.play('sneak');
    yield { say: TEXT2.fleeInfo };
  };

  // ================================================================ TREPPENHAUS
  // The narrow stairwell with half landings ("Podest"): from every floor a flight goes down to the half landing,
  // turns round, and the next flight goes on down in the opposite direction to the floor below.
  // Drawn unrolled from left to right: 2. Etage → flight A ↓ → Podest → flight B ↑ → 1. Etage → flight C ↓ → Podest →
  // flight D ↑ → Erdgeschoss. Solid walls between the flights; Herr Sonnenschein walks the whole way up and down.
  const TR = {
    w: 458, h: 566, face: 40, top: 86, fl: 176, pod: 436, bot: 526,
    A: [40, 120], B: [134, 214], C: [244, 324], D: [338, 418],
    doors: { '2': 62, '1': 160, 'E': 360 },
  };
  // depth: 0 = 2. Etage, 1 = 1. Etage, 2 = Erdgeschoss (the deeper, the darker)
  const depthCol = (base, d) => shade(base, -0.17 * d);
  function flight(p, x0, x1, y0, y1, dTop, dBot) {
    const step = 12, n = Math.floor((y1 - y0) / step), south = dBot > dTop;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * step, c = depthCol('#d6cebc', lerp(dTop, dBot, (i + 0.5) / n));
      p.rect(x0, y, x1 - x0, step, c);
      if (south) p.rect(x0, y + step - 4, x1 - x0, 1, shade(c, 0.16)).rect(x0, y + step - 3, x1 - x0, 3, shade(c, -0.3));   // nosing + riser
      else p.rect(x0, y, x1 - x0, 1, shade(c, -0.35)).rect(x0, y + 1, x1 - x0, 1, shade(c, 0.14));                        // edge of the step below
    }
    // handrail on the outer side, arrow showing the way down
    const ax = (x0 + x1) / 2, ay = (y0 + y1) / 2;
    for (let k = -1; k <= 1; k++) {
      const yy = ay + k * 60;
      if (south) p.rect(ax - 1, yy - 8, 3, 10, 'rgba(255,255,255,0.25)').rect(ax - 4, yy + 2, 9, 2, 'rgba(255,255,255,0.25)').rect(ax - 2, yy + 4, 5, 2, 'rgba(255,255,255,0.25)');
      else p.rect(ax - 1, yy - 2, 3, 10, 'rgba(255,255,255,0.25)').rect(ax - 4, yy - 4, 9, 2, 'rgba(255,255,255,0.25)').rect(ax - 2, yy - 6, 5, 2, 'rgba(255,255,255,0.25)');
    }
  }
  function buildTreppe() {
    const { w: TW, h: TH, A, B, C, D } = TR;
    const walls = [
      { x: 0, y: 0, w: A[0], h: TH }, { x: D[1], y: 0, w: TW - D[1], h: TH }, { x: 0, y: 0, w: TW, h: TR.top },
      { x: A[1], y: TR.top, w: B[0] - A[1], h: TR.pod - TR.top },        // between A and B (and the 2. / 1. Etage)
      { x: B[1], y: TR.fl, w: C[0] - B[1], h: TR.bot - TR.fl },          // between B and C (and the two half landings)
      { x: C[1], y: TR.top, w: D[0] - C[1], h: TR.pod - TR.top },        // between C and D (and the 1. Etage / Erdgeschoss)
    ];
    // the outer wall at the bottom has two niches (radiators) to hide in
    const niches = [{ x: 46, w: 40 }, { x: 250, w: 40 }];
    const bottom = [{ x: 0, y: 556, w: TW, h: 10 }, { x: 0, y: TR.bot, w: 46, h: 30 }, { x: 86, y: TR.bot, w: 164, h: 30 }, { x: 290, y: TR.bot, w: TW - 290, h: 30 }];
    const bg = sprite(TW, TH, p => {
      p.rect(0, 0, TW, TH, '#2a2730');
      // floors: the three landings and the two half landings
      floorTiles(p, A[0], TR.top, A[1] - A[0], TR.fl - TR.top, 3, depthCol('#b8b2a6', 0));
      floorTiles(p, B[0], TR.top, C[1] - B[0], TR.fl - TR.top, 5, depthCol('#b8b2a6', 1));
      floorTiles(p, D[0], TR.top, D[1] - D[0], TR.fl - TR.top, 7, depthCol('#b8b2a6', 2));
      floorTiles(p, A[0], TR.pod, B[1] - A[0], TR.bot - TR.pod, 9, depthCol('#b8b2a6', 0.5));
      floorTiles(p, C[0], TR.pod, D[1] - C[0], TR.bot - TR.pod, 11, depthCol('#b8b2a6', 1.5));
      for (const n of niches) floorTiles(p, n.x, TR.bot, n.w, 30, n.x, depthCol('#b8b2a6', n.x < 200 ? 0.5 : 1.5));
      // the four flights
      flight(p, A[0], A[1], TR.fl, TR.pod, 0, 0.5);
      flight(p, B[0], B[1], TR.fl, TR.pod, 1, 0.5);
      flight(p, C[0], C[1], TR.fl, TR.pod, 1, 1.5);
      flight(p, D[0], D[1], TR.fl, TR.pod, 2, 1.5);
      // walls (tops) and the wall face with the doors at the top
      for (const wl of [...walls, ...bottom]) {
        p.rect(wl.x, wl.y, wl.w, wl.h, WALL_TOP).rect(wl.x, wl.y, wl.w, 2, WALL_EDGE);
        if (wl.x > 0) p.rect(wl.x, wl.y, 2, wl.h, WALL_EDGE);
        if (wl.x + wl.w < TW) p.rect(wl.x + wl.w - 2, wl.y, 2, wl.h, WALL_EDGE);
      }
      // red handrails along the walls between the flights
      for (const x of [A[1] - 3, B[0], C[1] - 3, D[0]]) p.rect(x, TR.fl, 3, TR.pod - TR.fl, '#c8392f');
      p.rect(B[1] - 3, TR.fl, 3, TR.pod - TR.fl, '#c8392f').rect(C[0], TR.fl, 3, TR.pod - TR.fl, '#c8392f');
      const fy = TR.face;
      p.rect(A[0], fy, D[1] - A[0], TR.top - fy, FACE).rect(A[0], fy, D[1] - A[0], 3, shade(FACE, 0.18)).rect(A[0], TR.top - 5, D[1] - A[0], 5, '#6e655a');
      p.rect(A[1], fy, B[0] - A[1], TR.top - fy, FACE_D).rect(C[1], fy, D[0] - C[1], TR.top - fy, FACE_D);
      for (const [k, dx] of Object.entries(TR.doors)) {
        frontDoor(p, dx, fy, TR.top - fy, { w: 36, col: '#9a6a3a' });
        p.rect(dx + 2, fy - 12, 32, 10, '#2e9a4a').text(k === 'E' ? 'EG' : k + '.OG', dx + (k === 'E' ? 12 : 6), fy - 10, '#ffffff');
      }
      // small windows between the doors
      for (const wx of [104, 212, 290, 404]) p.rect(wx - 8, fy + 10, 16, 22, '#7aa8c8').rect(wx - 6, fy + 12, 4, 18, '#b8d8ec');
      // radiators in the niches
      for (const n of niches) { p.rect(n.x + 4, 548, n.w - 8, 8, '#c9c4b8'); for (let x = n.x + 6; x < n.x + n.w - 6; x += 4) p.rect(x, 549, 2, 6, '#a8a296'); }
      p.text('2. ETAGE', A[0] + 6, TR.fl - 12, '#7a6a5a').text('1. ETAGE', B[0] + 50, TR.fl - 12, '#6a5a4a').text('ERDGESCHOSS', D[0] + 6, TR.fl - 12, '#5a4a3a');
      p.text('PODEST', A[0] + 60, TR.bot - 12, '#6a5a4a').text('PODEST', C[0] + 60, TR.bot - 12, '#5a4a3a');
    });
    const solids = [...walls, ...bottom].map(s => ({ x: s.x, y: s.y, w: s.w, h: s.h }));
    const opaque = solids.map(s => ({ x: s.x, y: s.y, w: s.w, h: s.h }));
    const props = [];
    // a big plant on the 1. Etage landing, with a hiding place behind it
    props.push(prop(bigPlant(12), 218, 70, 108)); solids.push({ cx: 233, cy: 105, r: 9 }); opaque.push({ x: 224, y: 96, w: 18, h: 10 });
    const hides = [{ x: 46, y: TR.bot - 2, w: 40, h: 32 }, { x: 250, y: TR.bot - 2, w: 40, h: 32 }, { x: 244, y: 88, w: 34, h: 26 }];
    const t = teacher('sonnenschein', [
      [80, 474, 1.6, -Math.PI / 2], [174, 482, 0.2], [174, 150, 0.2], [229, 150, 1.4, -Math.PI / 2], [284, 150, 0.2],
      [284, 482, 0.2], [378, 482, 0.2], [378, 140, 1.8, -Math.PI / 2],
    ], { start: 4, speed: 41, range: 118, half: 0.45 });
    const door = (k, go) => ({ x: TR.doors[k], y: TR.top, w: 36, h: 14, key: 'up', go });
    const sc = stealthScene({
      id: 'treppe', title: 'Treppenhaus', w: TW, h: TH, bg, props, solids, opaque, hides, teachers: [t], dark: 'rgba(8,10,30,0.5)',
      lights: [{ x: A[0], y: TR.top, w: D[1] - A[0], h: 70, a: 0.3 }],
      exits: [
        door('2', goTo('etage2', { x: 276, y: 252, face: 'right' })),
        door('1', goTo('etage1', { x: 276, y: 252, face: 'right' })),
        door('E', () => { Game.state.route = 'treppe'; goTo('aula', { x: AULA.stairDoor.x + 22, y: AULA.stairDoor.y + 34, face: 'right' })(); }),
      ],
      enter() {
        sc.active = true;
        if (!Game.state.saidTreppe) { Game.state.saidTreppe = true; Game.queue(TEXT2.enterTreppe); }
      },
    });
    return sc;
  }

  // ================================================================ 1. ETAGE
  function buildEtage1() {
    const blocks = [
      { x: 10, y: 0, w: 245, h: 370, sideDoors: [{ x: 255, y: 214, h: 74, open: true }] },
      { x: 255, y: 0, w: 625, h: 200, face: true, glass: true },
      { x: 880, y: 0, w: 400, h: 205, face: true, doors: [{ x: 960, label: '1.06' }], items: [{ k: 'board', x: 1030 }, { k: 'ext', x: 1120 }, { k: 'poster', x: 1180, col: '#e9a23b' }] },
      { x: 1085, y: 205, w: 195, h: 605, sideDoors: [{ x: 1085, y: 236, h: 48, left: true, label: '1.07' }, { x: 1085, y: 640, h: 48, left: true, label: '1.08' }] },
    ];
    const V = { x: 215, y: 290, w: 665, h: 630 };
    const bg = sprite(BW, BH, p => {
      p.rect(0, 0, BW, BH, '#2a2730');
      floorTiles(p, 255, 195, 1025, 730, 37);
      // the lower parts of this floor (light grey on the plan): left corridor with stairs, entrance hall
      stairsDown(p, 0, 370, 215, 930, '#a8a294', false);
      p.rect(212, 370, 4, 930, '#c8392f');
      floorTiles(p, 215, 920, 550, 380, 41, '#7c776e');
      p.text('EINGANGSBEREICH', 420, 1100, '#5a554e');
      for (const b of blocks) block(p, b);
      // the glass box with the library
      const gb = blocks[1], gy = gb.y + gb.h - 46;
      p.rect(gb.x, gy, gb.w, 46, '#5a7a8a');
      for (let x = gb.x + 4; x < gb.x + gb.w - 4; x += 40) {
        p.rect(x, gy + 4, 36, 38, '#8ab4c8').rect(x + 2, gy + 6, 6, 34, 'rgba(255,255,255,0.35)');
        for (let k = 0; k < 3; k++) p.rect(x + 10, gy + 10 + k * 10, 22, 6, ['#c8392f', '#3d8bd0', '#e9a23b'][(x / 40 + k) % 3 | 0]);
      }
      p.rect(gb.x + 300, gy - 12, 64, 10, '#f4f4f0').text('BIBLIOTHEK', gb.x + 302, gy - 10, '#3a3a46');
      // the fist-sized hole in the wall of room 1.08/1.09
      p.rect(1081, 470, 8, 10, '#14121a').rect(1082, 471, 3, 3, '#3a3640').dot(1080, 469, '#8a8680').dot(1089, 480, '#8a8680');
      voidPit(p, V, 9);
      // the big stairs: from the 2. Etage we arrive in the bottom right, the next flight goes down on the left
      p.rect(765, 920, 245, 130, '#2a2730');
      stairsDown(p, 765, 920, 245, 130, '#d4cdbd');
      stairsDown(p, 1010, 895, 270, 405, '#6e6a62', false);
      p.rect(1003, 895, 8, 405, '#eeebe4').rect(1005, 895, 4, 405, '#c8392f');
      p.rect(765, 1050, 245, 250, '#3a3640');
    });
    const solids = blocks.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h }));
    solids.push({ x: 0, y: 370, w: 216, h: 930 }, { x: V.x - 4, y: V.y - 4, w: V.w + 8, h: V.h + 14 }, { x: 215, y: 920, w: 550, h: 380 },
      { x: 1003, y: 895, w: 277, h: 405 }, { x: 765, y: 1050, w: 245, h: 250 });
    const opaque = blocks.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h }));
    const props = [];
    const plant = bigPlant(8);
    const addPlant = (x, y) => { props.push(prop(plant, x - 15, y - 38, y)); solids.push({ cx: x, cy: y - 3, r: 9 }); opaque.push({ x: x - 9, y: y - 10, w: 18, h: 10 }); };
    addPlant(900, 222); addPlant(1262, 830); addPlant(560, 214);
    const pil = pillarProp(60);
    for (const [x, y] of [[895, 560]]) { props.push(prop(pil, x - 13, y - 70, y)); solids.push({ x: x - 12, y: y - 8, w: 24, h: 8 }); opaque.push({ x: x - 12, y: y - 10, w: 24, h: 10 }); }
    const hides = [{ x: 872, y: 205, w: 50, h: 32 }, { x: 1232, y: 812, w: 46, h: 46 }, { x: 870, y: 560, w: 50, h: 30 }, { x: 532, y: 202, w: 50, h: 30 }];
    const zones = [];
    const Z = (id, x, y, w, h, hx, hy, use) => zones.push({ id, x, y, w, h, hx, hy, use });
    Z('loch', 1068, 450, 20, 50, 1076, 430, () => say(TEXT2.loch));
    Z('glas', 260, 196, 610, 14, 600, 150, () => say(TEXT2.glaskasten));
    Z('locked', 960, 200, 34, 14, 977, 155, () => say(TEXT2.locked));
    for (const dy of [236, 640]) Z('locked', 1070, dy, 16, 48, 1076, dy - 20, () => say(TEXT2.locked));
    // she walks the right corridor and shines down the stairs at its end
    const t = teacher('lieberrich', [[972, 330, 1.2], [972, 878, 2.6, Math.PI / 2]], { start: 0, speed: 54, range: 128 });
    const sc = stealthScene({
      id: 'etage1', title: '1. Etage', bg, props, solids, opaque, hides, zones, teachers: [t],
      exits: [
        { x: 240, y: 214, w: 26, h: 74, key: 'left', go: goTo('treppe', { x: 178, y: 108, face: 'down' }) },
        { x: 765, y: 1012, w: 245, h: 40, go: () => { Game.state.route = 'gross'; goTo('aula', { x: AULA.arrive.x, y: AULA.arrive.y, face: 'up' })(); } },
      ],
      enter() {
        sc.active = true;
        if (!Game.state.saidEtage1) { Game.state.saidEtage1 = true; Game.queue(TEXT2.enterEtage1); }
      },
    });
    return sc;
  }

  // ================================================================ AULA (Erdgeschoss)
  // A roughly square hall: glass doors to the schoolyard in the north, the stairwell in the top left corner,
  // tiered benches on the left and in front of the stage at the bottom, the big stairs arrive bottom right.
  const AULA = { w: 1000, h: 860, top: 110, stairDoor: { x: 196, y: 196 }, arrive: { x: 880, y: 694 }, doors: [300, 800] };
  function buildAula() {
    const AW = AULA.w, AH = AULA.h, G = AULA.top, [D1, D2] = AULA.doors;
    const stair = { x: 8, y: 0, w: 188, h: 300, sideDoors: [{ x: 196, y: AULA.stairDoor.y, h: 74, open: true }] };
    const bg = sprite(AW, AH, p => {
      p.rect(0, 0, AW, AH, '#2a2730');
      // dark slate tiles of the Aula
      const r = rng(55);
      for (let y = G; y < AH; y += 20) for (let x = 0; x < AW; x += 20) p.rect(x, y, 19, 19, ['#4a4852', '#45434d', '#4e4c56'][Math.floor(r() * 3)]);
      // glass front along the north side (to the schoolyard)
      p.rect(196, 0, AW - 196, G, '#6a7a88');
      for (let x = 202; x < AW - 40; x += 46) p.rect(x, 8, 42, G - 16, '#9cc4d8').rect(x + 3, 12, 8, G - 24, 'rgba(255,255,255,0.4)').rect(x, 54, 42, 3, '#d8d8d8');
      for (const dx of AULA.doors) {
        p.rect(dx - 4, 4, 78, G - 4, '#f4f4f0').rect(dx + 2, 10, 32, G - 14, '#cfeaf6').rect(dx + 36, 10, 32, G - 14, '#cfeaf6').rect(dx + 31, 56, 8, 3, '#7a7a80');
        p.rect(dx + 6, 12, 6, G - 18, 'rgba(255,255,255,0.6)').rect(dx + 40, 12, 6, G - 18, 'rgba(255,255,255,0.6)');
        p.rect(dx + 4, 66, 62, 13, '#2e9a4a').rect(dx + 6, 68, 9, 9, '#ffffff').text('AUSGANG', dx + 18, 70, '#ffffff');
        p.rect(dx - 2, G, 74, 16, '#5a4a3a').rect(dx, G + 2, 70, 12, '#6e5a46');
      }
      p.rect(196, G - 8, AW - 196, 8, '#3a3844');
      block(p, stair);
      // tiered benches on the left and in front of the stage, stairs in the bottom corners
      for (let k = 0; k < 5; k++) p.rect(64 + k * 8, 320, 170 - k * 16, 240, shade('#8a6a4a', -k * 0.08)).rect(64 + k * 8, 320, 170 - k * 16, 3, shade('#a88a62', -k * 0.06));
      for (let k = 0; k < 5; k++) p.rect(290, 680 + k * 36, 470, 36, shade('#8a6a4a', -k * 0.07)).rect(290, 680 + k * 36, 470, 4, shade('#a88a62', -k * 0.06));
      p.rect(0, 600, 270, 50, '#9a9488').rect(0, 600, 270, 2, '#b4ae9e');
      stairsDown(p, 60, 650, 120, 210, '#9a9488', false);
      stairsDown(p, 790, 700, 210, 160, '#bdb6a6');
      p.text('BÜHNE', 506, 846, '#2a2020');
    });
    const solids = [
      { x: 0, y: 0, w: D1, h: G }, { x: D1 + 70, y: 0, w: D2 - D1 - 70, h: G }, { x: D2 + 70, y: 0, w: AW - D2 - 70, h: G },
      { x: stair.x, y: stair.y, w: stair.w, h: stair.h }, { x: 0, y: 300, w: 64, h: AH - 300 }, { x: 64, y: 320, w: 170, h: 240 },
      { x: 0, y: 600, w: 270, h: AH - 600 }, { x: 290, y: 680, w: 470, h: AH - 680 }, { x: 790, y: 716, w: 210, h: AH - 716 },
    ];
    const opaque = [{ x: stair.x, y: stair.y, w: stair.w, h: stair.h }, { x: 0, y: 0, w: AW, h: 56 }];
    const props = [];
    const pil = pillarProp(80);
    // pillars under the corners of the galleries above
    for (const [x, y] of [[270, 296], [856, 296], [270, 640], [856, 640]]) { props.push(prop(pil, x - 13, y - 90, y)); solids.push({ x: x - 12, y: y - 8, w: 24, h: 8 }); opaque.push({ x: x - 12, y: y - 12, w: 24, h: 12 }); }
    props.push(prop(pianoProp(), 540, 420, 468)); solids.push({ x: 542, y: 432, w: 60, h: 36 }); opaque.push({ x: 542, y: 434, w: 60, h: 34 });
    const chair = outlined(14, 18, p => { p.rect(1, 6, 12, 3, '#2a2a30').rect(2, 0, 10, 6, '#2a2a30').rect(2, 9, 2, 8, '#2a2a30').rect(10, 9, 2, 8, '#2a2a30'); });
    for (const [x, y] of [[470, 400], [500, 400], [470, 500], [530, 524], [440, 452]]) { props.push(prop(chair, x - 7, y - 16, y)); solids.push({ x: x - 6, y: y - 5, w: 12, h: 5 }); }
    const plant = bigPlant(21);
    for (const [x, y] of [[982, 300], [982, 520]]) { props.push(prop(plant, x - 15, y - 38, y)); solids.push({ cx: x, cy: y - 3, r: 9 }); opaque.push({ x: x - 9, y: y - 10, w: 18, h: 10 }); }
    const hides = [{ x: 246, y: 296, w: 48, h: 30 }, { x: 832, y: 296, w: 48, h: 30 }, { x: 530, y: 468, w: 90, h: 30 }, { x: 272, y: 640, w: 30, h: 30 },
      { x: 832, y: 640, w: 48, h: 30 }, { x: 944, y: 300, w: 46, h: 30 }, { x: 944, y: 520, w: 46, h: 30 }];
    const zones = [{ id: 'piano', x: 540, y: 460, w: 66, h: 20, hx: 572, hy: 400, use: () => say(TEXT2.piano) }];
    const t = teacher('dierrich', [[316, 236, 1.6], [800, 236, 1.6], [800, 600, 1.2], [316, 600, 1.4]], { loop: true, start: 2, speed: 50, range: 132 });
    const toYard = side => () => {
      const st = Game.state;
      st.escaped = true;
      Sound.door();
      Game.goto('hof', L2.yardArrival(side));
    };
    const sc = stealthScene({
      id: 'aula', title: 'Aula', w: AW, h: AH, bg, props, solids, opaque, hides, zones, teachers: [t], dark: 'rgba(8,10,30,0.42)',
      lights: [{ x: 196, y: G - 10, w: AW - 196, h: 180, a: 0.45 }],
      exits: [
        { x: D1, y: G - 2, w: 70, h: 20, key: 'up', go: toYard('l') },
        { x: D2, y: G - 2, w: 70, h: 20, key: 'up', go: toYard('r') },
        { x: 182, y: AULA.stairDoor.y, w: 22, h: 74, key: 'left', go: goTo('treppe', { x: 378, y: 108, face: 'down' }) },
      ],
      enter() {
        sc.active = true;
        if (!Game.state.saidAula) { Game.state.saidAula = true; Game.queue(TEXT2.enterAula); }
      },
    });
    return sc;
  }

  L2.buildBuilding = res => ({ etage2: buildEtage2(res), treppe: buildTreppe(), etage1: buildEtage1(), aula: buildAula() });
})();
