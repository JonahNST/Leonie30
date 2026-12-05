'use strict';
// Level 3 – Universität Duisburg-Essen (2014–2022), part 2: people, screen effects and the Bachelor places
// (Hörsaal MD 163 with the fast-forward show, Chemiepraktikum, Campus with the Keksdosen).
// The other places are in level3_orte.js, the story in level3.js.

(() => {
  const st = () => Game.state;

  // ================================================================== people
  L3.LOOKS = {
    sokolowski: { skin: '#f2c6a4', hair: '#7a4a2a', style: 'bowl', h: 72, top: '#a8c8e8', check: '#8aaad0', pants: '#4a4e5a', shoes: '#3a2a20' },
    elon: { skin: '#f4cdb0', hair: '#3a2c22', style: 'short', h: 82, top: '#1e1e24', pants: '#2a2a34', shoes: '#1a1a1a' },
    betreuer: { skin: '#f0c8a8', hair: '#c8a060', style: 'short', h: 72, glasses: true, top: '#f4f4f0', coat: true, shirt: '#7a9ac0', pants: '#3a4a6a' },
    tutor: { skin: '#f6d0b4', hair: '#c86a2a', style: 'shoulder', h: 66, top: '#3a8ad0', pants: '#2a2a3a', lip: '#c0505a' },
    orga: { skin: '#e8b48c', hair: '#2b1b16', style: 'short', h: 70, top: '#e25a4c', pants: '#3a4a7a' },
    ersti: { skin: '#f3c6a0', hair: '#e8c070', style: 'short', h: 64, top: '#5ccf5c', pants: '#2e3a5a' },
    chefin: { skin: '#d8a47c', hair: '#1e1410', style: 'long', h: 68, top: '#8a2a3a', apron: '#f4ecdc', pants: '#2a2a30', lip: '#a83a3a' },
    kollegin: { skin: '#dcaa80', hair: '#2a1a14', style: 'shoulder', h: 66, top: '#2a4a6a', apron: '#f4ecdc', pants: '#2a2a30', lip: '#a83a3a' },
    aufsicht: { skin: '#f0c8a8', hair: '#8a8a92', style: 'short', h: 74, glasses: true, top: '#5a6a4a', shirt: '#e8e8e0', pants: '#3a3a40' },
  };
  const SKINS = ['#f8d4b4', '#f3c6a0', '#e8b48c', '#d49a6a', '#b97a4e', '#8d5a3a', '#f6d0b8', '#f0c090'];
  const HAIRS = ['#2b1b16', '#4a2c1d', '#6b3e1f', '#b5652a', '#e8c070', '#1b1210', '#8a5a2a', '#3a2418'];
  const TOPS = ['#3a4a6a', '#5a5a64', '#8a2a3a', '#2e6a4a', '#d8d8dc', '#1e1e24', '#6a4a8a', '#c86a2a', '#2a6aa8', '#a8a8b0', '#e25a8a', '#f2c230'];
  const PANTS = ['#2e3a5a', '#3a5a9a', '#2a2a30', '#4a4a52', '#5a4a3a', '#3a4a7a'];
  // a random student (adult sprite) for lecture halls, the campus and the graduation
  L3.randomAdult = r => {
    const pick = a => a[Math.floor(r() * a.length)], girl = r() < 0.45;
    return {
      skin: pick(SKINS), hair: pick(HAIRS), style: girl ? pick(['long', 'shoulder', 'bob', 'long']) : 'short', h: 62 + Math.floor(r() * 9),
      top: pick(TOPS), pants: pick(PANTS), glasses: r() < 0.25, bust: girl && r() < 0.3, lip: girl ? '#c0505a' : undefined,
    };
  };
  L3.person = (id, sheet, o) => L2.sheetNpc(sheet, Object.assign({ id, zw: 40, zh: 46 }, o));
  L3.adult = (id, look, o) => L2.teacherNpc(id, look, Object.assign({ light: false, solid: 9, tall: 18, tagRange: 72 }, o));
  L3.extra = (look, x, y, face = 'up', o) => L2.teacherNpc('extra', look, Object.assign({ x, y, face, light: false, noLabel: true, tagRange: 0, solid: 0 }, o));
  L3.faceTo = (n, x, y) => { const dx = x - n.x, dy = y - n.y; n.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down'); };

  // The graduation gown: built from a Master sheet. Everything from the collar down to just above the shoes
  // becomes a black gown (a little wider at the hem), hands stay visible, the maroon stole runs down the front
  // and the hood lies on the shoulders at the back.
  L3.gown = (sheet, neck) => {
    try { return makeGown(sheet, neck); } catch (e) { return sheet; }   // a file:// page may not read pixels back
  };
  const makeGown = (sheet, neck) => {
    const { img, fw, fh } = sheet;
    const [c, x] = makeCanvas(img.width, fh);
    x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, fh), px = d.data, IW = img.width;
    const at = (X, Y) => (Y * IW + X) * 4;
    const set = (X, Y, col) => { const i = at(X, Y); px[i] = col[0]; px[i + 1] = col[1]; px[i + 2] = col[2]; px[i + 3] = 255; };
    const ROBE = [32, 32, 40], ROBE_L = [56, 56, 68], ROBE_D = [12, 12, 16], STOLE = [122, 31, 46], STOLE_L = [164, 50, 70], WHITE = [240, 240, 236];
    const skin = i => px[i + 3] && px[i] > 170 && px[i] > px[i + 1] + 15 && px[i + 1] > px[i + 2] + 10;
    const hem = fh - 6;
    for (let f = 0; f < 3; f++) {
      const x0 = f * fw, mid = Math.floor(fw / 2);
      const span = Y => { let l = fw, r = -1; for (let X = 0; X < fw; X++) if (px[at(x0 + X, Y) + 3]) { l = Math.min(l, X); r = Math.max(r, X); } return [l, r]; };
      const [L0, R0] = span(neck + 5);
      const cols = [];
      for (let Y = neck; Y <= hem; Y++) {
        let [l, r] = span(Y);
        if (Y >= neck + 3) { l = Math.min(l, L0); r = Math.max(r, R0); }
        if (r < 0) continue;
        const flare = Math.round((Y - neck) / (hem - neck) * 2);
        l = Math.max(0, l - flare); r = Math.min(fw - 1, r + flare);
        cols.push([Y, l, r]);
      }
      for (const [Y, l, r] of cols) {
        for (let X = l; X <= r; X++) {
          if (Y < neck + 22 && skin(at(x0 + X, Y))) continue;          // the hands
          set(x0 + X, Y, X === l || X === r || Y === hem ? ROBE_D : X - l < 2 ? ROBE_L : ROBE);
        }
      }
      if (f === 1) {
        // the hood on the shoulders and down the back
        for (let Y = neck; Y < neck + 3; Y++) for (let X = L0 + 1; X < R0; X++) set(x0 + X, Y, Y === neck ? STOLE_L : STOLE);
        for (let k = 0; k < 6; k++) for (let X = mid - 4 + k; X <= mid + 3 - k; X++) set(x0 + X, neck + 3 + k, STOLE);
      } else {
        const sx = f === 2 ? 1 : 0;   // the glance frame looks a little to the right
        for (let k = 0; k < 4; k++) for (let X = mid - 3 + k; X <= mid + 3 - k; X++) set(x0 + X + sx, neck + k, WHITE);
        for (let Y = neck; Y < neck + 22; Y++) {
          set(x0 + mid - 5 + sx, Y, STOLE); set(x0 + mid - 4 + sx, Y, STOLE_L);
          set(x0 + mid + 3 + sx, Y, STOLE_L); set(x0 + mid + 4 + sx, Y, STOLE);
        }
      }
    }
    x.putImageData(d, 0, 0);
    return new SheetChar(c, fw, sheet.split);
  };

  // ================================================================== friends following Leon (breadcrumb trail)
  // The followers walk exactly where Leon walked, so they never cut through walls.
  L3.setFollowers = (sc, list, dx = 0, dy = 1) => {
    const pl = World.player;
    sc.followers = list; sc.trail = [];
    for (let i = (list.length + 1) * 7; i >= 0; i--) sc.trail.push([pl.x + dx * i * 3, pl.y + dy * i * 3]);
    list.forEach((n, i) => { const t = sc.trail[sc.trail.length - 1 - (i + 1) * 7]; n.x = t[0]; n.y = t[1]; n.solid = 0; n.hidden = false; });
  };
  // after a scripted moment: the trail starts again from where everybody stands now (nobody jumps)
  L3.resumeFollow = sc => {
    const pl = World.player, fl = sc.followers || [];
    const pts = [...fl.slice().reverse().map(n => [n.x, n.y]), [pl.x, pl.y]], tr = [];
    for (let k = 0; k < pts.length - 1; k++) for (let j = 0; j < 7; j++) tr.push([lerp(pts[k][0], pts[k + 1][0], j / 7), lerp(pts[k][1], pts[k + 1][1], j / 7)]);
    tr.push([pl.x, pl.y]);
    sc.trail = tr; sc.followPause = false;
  };
  L3.updateFollow = (sc, dt, w) => {
    if (!sc.followers || sc.followPause) return;
    const pl = w.player, tr = sc.trail;
    let last = tr[tr.length - 1], d = Math.hypot(pl.x - last[0], pl.y - last[1]);
    while (d >= 3) {
      const k = 3 / d;
      tr.push([last[0] + (pl.x - last[0]) * k, last[1] + (pl.y - last[1]) * k]);
      last = tr[tr.length - 1]; d = Math.hypot(pl.x - last[0], pl.y - last[1]);
    }
    if (tr.length > 400) tr.splice(0, tr.length - 400);
    sc.followers.forEach((n, i) => {
      if (n.auto || n.hidden || n.stay) return;
      const t = tr[Math.max(0, tr.length - 1 - (i + 1) * 7)];
      const ax = t[0] - n.x, ay = t[1] - n.y, dd = Math.hypot(ax, ay);
      if (dd < 1) { n.moving = false; return; }
      const step = Math.min(dd, 230 * dt);
      n.x += ax / dd * step; n.y += ay / dd * step; n.moving = true;
      n.face = Math.abs(ax) > Math.abs(ay) ? (ax < 0 ? 'left' : 'right') : (ay < 0 ? 'up' : 'down');
    });
  };

  // ================================================================== screen effects
  // card: a black chapter card (Bachelor/Master/PhD); cross: the last picture fading into the new scene;
  // flash: a camera flash; ff: the fast-forward look; zoom: a picture shrinking into a rectangle; warp: space-time breaks
  L3.fx = {};
  L3.resetFx = () => Object.assign(L3.fx, { card: null, cross: null, flash: 0, ff: false, zoom: null, warp: 0 });
  L3.resetFx();
  L3.snap = () => { const [c, x] = makeCanvas(W, H); x.drawImage(Game.low, 0, 0); return c; };
  L3.crossTo = (key, spawn, dur = 1.4) => { L3.fx.cross = { img: L3.snap(), t: 0, dur }; Game.goto(key, spawn, true); };
  L3.flash = (a = 1) => { L3.fx.flash = a; };
  // t0 > 0 starts the card already black (e.g. right after a fade)
  L3.card = function* (title, sub, swap, t0 = 0) {
    L3.fx.card = { title, sub, t: t0 };
    Sound.gong();
    yield { wait: 0.8 };
    if (swap) swap();
    yield { wait: Math.max(0.4, 2.8 - t0) };
    L3.fx.card = null;
  };
  // the same title without the black background, over the running scene
  L3.banner = (title, sub) => { L3.fx.card = { title, sub, t: 0, banner: true }; };
  L3.updateFx = dt => {
    const f = L3.fx;
    if (f.cross && (f.cross.t += dt) >= f.cross.dur) f.cross = null;
    if (f.card && (f.card.t += dt) > 3.8 && f.card.banner) f.card = null;
    if (f.zoom) f.zoom.t += dt;
    f.flash = Math.max(0, f.flash - dt * 2.2);
  };
  const warpBuf = makeCanvas(W, H);
  L3.drawScreenFx = ctx => {
    const f = L3.fx;
    if (f.warp > 0) {
      const [c, x] = warpBuf;
      x.clearRect(0, 0, W, H); x.drawImage(ctx.canvas, 0, 0);
      for (let y = 0; y < H; y += 3) ctx.drawImage(c, 0, y, W, 3, Math.round(Math.sin(y * 0.045 + Game.t * 5) * f.warp * 12), y, W, 3);
      ctx.fillStyle = `rgba(110,40,200,${Math.min(0.5, f.warp * 0.3)})`; ctx.fillRect(0, 0, W, H);
    }
    if (f.zoom) {
      const z = f.zoom, u = clamp(z.t / z.dur, 0, 1), e = u * u * (3 - 2 * u), [rx, ry, rw, rh] = z.rect();
      ctx.drawImage(z.img, lerp(0, rx, e), lerp(0, ry, e), lerp(W, rw, e), lerp(H, rh, e));
    }
    if (f.cross) { ctx.globalAlpha = clamp(1 - f.cross.t / f.cross.dur, 0, 1); ctx.drawImage(f.cross.img, 0, 0); ctx.globalAlpha = 1; }
    if (f.flash > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.min(1, f.flash)})`; ctx.fillRect(0, 0, W, H); }
  };
  L3.drawUIFx = ctx => {
    const f = L3.fx;
    if (f.ff) {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      for (let y = Math.floor((Game.t * 90) % 6); y < H; y += 6) ctx.fillRect(0, y, W, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, ((Game.t * 0.6) % 1) * H, W, 12);
      if (Math.floor(Game.t * 3) % 2) Game.shadowText(ctx, '▶▶ ×8', W - 20, 66, 22, '#ffffff', 'right', 700, '#3b2416', 2);
    }
    if (f.card && f.card.banner) {
      const t = f.card.t;
      ctx.globalAlpha = clamp(Math.min((t - 0.6) * 2, (3.6 - t) * 2), 0, 1);
      Game.shadowText(ctx, f.card.title, W / 2, 104, 46, '#ffd23f', 'center', 700, '#3b2416', 3);
      Game.shadowText(ctx, f.card.sub, W / 2, 134, 16, '#fff2cf', 'center', 600, '#3b2416', 2);
      ctx.globalAlpha = 1;
    } else if (f.card) {
      const t = f.card.t, a = t < 0.6 ? t / 0.6 : t > 3.0 ? Math.max(0, 1 - (t - 3.0) / 0.6) : 1;
      ctx.fillStyle = `rgba(18,12,8,${a})`; ctx.fillRect(0, 0, W, H);
      const ta = clamp(Math.min((t - 0.4) * 2, (3.3 - t) * 2), 0, 1);
      ctx.globalAlpha = ta;
      Game.text(ctx, f.card.title, W / 2, H / 2 - 4, 46, '#ffd23f', 'center', 700);
      Game.text(ctx, f.card.sub, W / 2, H / 2 + 30, 16, '#e8c48a', 'center', 600);
      ctx.globalAlpha = 1;
    }
  };

  // every Level 3 scene runs the effects, the mini-game and the followers
  L3.scene = o => {
    const sc = Object.assign({ props: [], solids: [], zones: [], npcs: [], surface: 'floor' }, o);
    const upd = o.update, dsc = o.drawScreen, dui = o.drawUI;
    sc.update = (dt, w) => { L3.updateFx(dt); L3.updateMini(dt); if (upd) upd.call(sc, dt, w); L3.updateFollow(sc, dt, w); };
    sc.drawScreen = (ctx, w) => { if (dsc) dsc.call(sc, ctx, w); L3.drawScreenFx(ctx); };
    sc.drawUI = (ctx, G) => { if (dui) dui.call(sc, ctx, G); L3.drawMini(ctx); L3.drawUIFx(ctx); };
    return sc;
  };
  const Z = (zones, id, x, y, w, h, hx, hy, use, extra) => zones.push(Object.assign({ id, x, y, w, h, hx, hy, use }, extra));
  L3.Z = Z;

  // ================================================================== HÖRSAAL MD 163
  // Board on the north wall, the stage with the white experiment table, five tiered rows facing the board.
  // Every row is a long wooden strip: desk top for the row behind, its front panel hides the legs of the row in front.
  const HS = L3.HS = {
    w: 720, h: 520, FL: 96, rows: [262, 312, 362, 412, 462], x0: 120, x1: 600,
    seat: { tom: 300, leon: 336, jonah: 372, kadir: 408 }, prof: [360, 182],
    nails: { x: 150, y: 160 }, pivot: [440, 0], nose: [494, 128], ballR: 12, laser: [544, 98], rocket: [360, 138],
    door: [26, 178], exit: { y0: 410, y1: 470 },
  };
  HS.L = Math.hypot(HS.nose[0] - HS.pivot[0], HS.nose[1] - HS.pivot[1]);
  HS.th0 = Math.atan2(HS.nose[0] - HS.pivot[0], HS.nose[1] - HS.pivot[1]);

  // tiny chalk drawings for the overfull mechanics board: load-case tables, beams, moment curves, trusses, formulas
  function chalkScribbles(p, x, y, w, h, seed) {
    const r = rng(seed), cols = ['#e8eee8', '#e8eee8', '#e8eee8', '#8ab8ff', '#ff9a8a', '#a8f0a0', '#f2e6a0'];
    for (let cy = y + 2; cy < y + h - 7; cy += 9) {
      for (let cx = x + 2; cx < x + w - 11; cx += 11 + Math.floor(r() * 5)) {
        const c = cols[Math.floor(r() * cols.length)], k = r();
        if (k < 0.25) p.frame(cx, cy, 10, 7, c).rect(cx + 3, cy, 1, 7, c).rect(cx, cy + 3, 10, 1, c);
        else if (k < 0.45) p.rect(cx, cy + 3, 10, 1, c).dot(cx + 1, cy + 4, c).dot(cx, cy + 5, c).dot(cx + 2, cy + 5, c).dot(cx + 8, cy + 4, c).dot(cx + 7, cy + 5, c).dot(cx + 9, cy + 5, c).rect(cx + 5, cy, 1, 3, c);
        else if (k < 0.62) { for (let i = 0; i < 9; i++) p.dot(cx + i, cy + 5 - Math.round(Math.sin(i / 8 * Math.PI) * 4), c); p.rect(cx, cy + 6, 10, 1, c); }
        else if (k < 0.75) p.line(cx, cy + 6, cx + 4, cy, c).line(cx + 4, cy, cx + 8, cy + 6, c).rect(cx, cy + 6, 9, 1, c).line(cx + 4, cy, cx + 4, cy + 6, c);
        else { for (let i = 0; i < 3; i++) p.rect(cx + i * 4, cy + 2 + (i % 2), 3, 1, c); p.dot(cx + 1, cy + 5, c).rect(cx + 4, cy + 5, 5, 1, c); }
      }
    }
  }

  function drawHsBg(p) {
    const r = rng(163), { w, h, FL } = HS;
    // light wall with acoustic panels
    p.rect(0, 0, w, FL, '#d9d4c8');
    for (let x = 0; x < w; x += 24) p.rect(x, 8, 1, FL - 14, 'rgba(120,110,90,0.14)');
    p.rect(0, 0, w, 6, '#8a8478').rect(0, 6, w, 2, '#a8a294');
    p.rect(0, FL - 6, w, 6, '#b8b2a4').rect(0, FL - 6, w, 1, '#e0dace');
    // the stage
    p.rect(0, FL, w, 132, '#c2c6cc');
    for (let i = 0; i < 1600; i++) p.dot(r() * w, FL + r() * 132, r() < 0.5 ? '#ccd0d6' : '#b6bac0');
    p.rect(0, FL, w, 3, 'rgba(40,40,30,0.25)');
    // carpet on the tiers, every row a step higher
    const y0 = FL + 132;
    p.rect(0, y0, w, h - y0, '#5e6a80');
    for (let i = 0; i < 5000; i++) p.dot(r() * w, y0 + r() * (h - y0), r() < 0.5 ? '#66728a' : '#566278');
    for (const ry of HS.rows) p.rect(0, ry - 30, w, 2, '#7a869c').rect(0, ry - 28, w, 2, 'rgba(20,24,40,0.35)');
    p.rect(0, y0, w, 2, '#8a94a8');
    // stairs in the aisles
    for (const [ax0, ax1] of [[14, HS.x0], [HS.x1, w - 14]]) {
      p.rect(ax0, y0, ax1 - ax0, h - y0, '#8a8c90');
      for (let y = y0; y < h; y += 13) p.rect(ax0, y, ax1 - ax0, 2, '#a4a6aa').rect(ax0, y + 2, ax1 - ax0, 1, '#6a6c70');
    }
    // the overfull board (three sliding panels)
    for (let k = 0; k < 3; k++) {
      const bx = 110 + k * 168;
      p.rect(bx, 10, 164, 78, '#6c7277').rect(bx + 2, 12, 160, 72, '#2e5a44');
      chalkScribbles(p, bx + 3, 13, 158, 70, 300 + k);
    }
    p.rect(106, 86, 508, 4, '#9aa3a9').rect(160, 85, 14, 2, '#f4f4f0').rect(420, 85, 10, 2, '#8ab8ff');
    // room sign
    p.rect(632, 24, 58, 17, '#3a3a46').rect(634, 26, 54, 13, '#f4f4f0').text('MD 163', 638, 30, '#2a2a3a');
    // side walls and the wall at the back
    p.rect(0, 0, 14, h, '#cfc9bc').rect(12, 0, 2, h, '#e4dfd2');
    p.rect(w - 14, 0, 14, h, '#cfc9bc').rect(w - 14, 0, 2, h, '#e4dfd2');
    p.rect(0, h - 12, w, 12, '#cfc9bc').rect(0, h - 12, w, 2, '#e4dfd2');
    // front door (left wall) – Elon comes in here
    p.rect(0, 112, 14, 72, '#7d868c').rect(2, 116, 10, 66, '#a8743e').rect(10, 116, 2, 66, '#8a5a2e').rect(3, 146, 2, 6, '#cfd5d9');
    // exit (right wall) with the green sign; the crack in the frame is drawn in drawGround
    const { y0: e0, y1: e1 } = HS.exit;
    p.rect(w - 14, e0 - 4, 14, e1 - e0 + 8, '#7d868c').rect(w - 12, e0, 10, e1 - e0, '#a8743e').rect(w - 12, e0, 2, e1 - e0, '#8a5a2e');
    p.rect(w - 10, (e0 + e1) / 2, 2, 6, '#cfd5d9');
    p.rect(w - 14, e0 - 16, 14, 9, '#2a9a4a').rect(w - 12, e0 - 14, 4, 5, '#ffffff');
  }

  function benchRow(seed) {
    const r = rng(seed);
    return outlined(480, 30, p => {
      p.rect(0, 0, 480, 9, '#d8b07a').rect(0, 0, 480, 2, '#ecc898').rect(0, 8, 480, 1, '#b08a5a');
      p.rect(0, 9, 480, 21, '#a8784a').rect(0, 9, 480, 1, '#8a5a34');
      for (let x = 18; x < 480; x += 36) p.rect(x, 12, 1, 18, '#8a5a34').rect(x + 1, 12, 1, 18, '#c0905e');
      for (let i = 0; i < 7; i++) p.rect(8 + r() * 456, 2, 9, 5, ['#f4f4f0', '#e8e0a0', '#a8d0f0', '#f0c8c8'][Math.floor(r() * 4)]);
    });
  }
  function experimentTable() {
    return outlined(220, 40, p => {
      p.rect(0, 0, 220, 26, '#eeeeec').rect(0, 0, 220, 2, '#ffffff').rect(0, 25, 220, 1, '#c8c8c6');
      p.rect(0, 26, 220, 12, '#d0d2d4').rect(0, 26, 220, 1, '#b0b2b4');
      for (let x = 30; x < 220; x += 60) p.rect(x, 28, 1, 10, '#b0b2b4');
      p.rect(14, 6, 26, 15, '#3a3e48').rect(16, 8, 22, 10, '#6ab0e8');
      p.rect(170, 6, 7, 12, '#bfe4ff').rect(170, 12, 7, 6, '#7ac8f0');
      p.rect(186, 10, 18, 6, '#c89a62');
    });
  }
  function lectern() {
    return outlined(36, 48, p => {
      p.rect(0, 0, 36, 12, '#c89a62').rect(0, 0, 36, 2, '#e0b77e').rect(6, 2, 22, 8, '#3a3e48');
      p.rect(2, 12, 32, 34, '#a8784a').rect(2, 12, 32, 2, '#8a5a34').rect(14, 20, 8, 8, '#d8d8d8');
    });
  }
  const NAILS = outlined(92, 16, p => {
    p.rect(0, 6, 92, 10, '#8a5a32').rect(0, 6, 92, 2, '#a8743e');
    for (let x = 3; x < 90; x += 4) for (let y = 0; y < 3; y++) p.rect(x + (y % 2) * 2, 1 + y * 2, 1, 5, '#c8ccd2');
  });
  L3.ROCKET = outlined(16, 46, p => {
    p.rect(4, 8, 8, 30, '#f0f0f4').rect(4, 8, 2, 30, '#ffffff').rect(10, 8, 2, 30, '#c8c8d0');
    p.rect(5, 4, 6, 4, '#d8302a').rect(6, 1, 4, 3, '#d8302a').rect(7, 0, 2, 1, '#d8302a');
    p.ellipse(8, 16, 2, 2, '#5ab0e8').rect(4, 26, 8, 2, '#d8302a');
    p.rect(0, 32, 4, 10, '#3a3a46').rect(12, 32, 4, 10, '#3a3a46').rect(6, 38, 4, 6, '#3a3a46');
  });
  const LASER = outlined(34, 16, p => {
    p.rect(8, 2, 26, 12, '#4a4e58').rect(8, 2, 26, 2, '#6a6e78').rect(0, 5, 10, 5, '#3a3e48').rect(26, 5, 4, 4, '#e83030');
    p.rect(12, 6, 10, 1, '#f2c230').rect(12, 9, 10, 1, '#f2c230');
  });

  function buildHoersaal(res, master) {
    const bg = sprite(HS.w, HS.h, p => drawHsBg(p));
    const props = [], solids = [], zones = [], npcs = [];
    solids.push({ x: 0, y: 0, w: HS.w, h: HS.FL + 4 }, { x: 0, y: 0, w: 14, h: HS.h }, { x: HS.w - 14, y: 0, w: 14, h: HS.h }, { x: 0, y: HS.h - 12, w: HS.w, h: 12 });
    [212, ...HS.rows].forEach((ry, i) => {
      props.push(prop(benchRow(500 + i), HS.x0 - 1, ry - 25, ry + 6));
      solids.push({ x: HS.x0, y: ry + 2, w: HS.x1 - HS.x0, h: 8 });
    });
    props.push(prop(experimentTable(), 249, 117, 157)); solids.push({ x: 250, y: 124, w: 220, h: 34 });
    props.push(prop(lectern(), 559, 104, 152)); solids.push({ x: 560, y: 132, w: 36, h: 20 });
    const R = HS.rows[0], S = HS.seat;
    const jonah = L3.person('jonah', master ? res.jonah3m : res.jonah3b, { x: S.jonah, y: R, face: 'up', solid: 0 });
    npcs.push(jonah);
    let prof = null, elon = null, tom = null, kadir = null;
    if (!master) {
      tom = L3.person('tom', res.tom, { x: S.tom, y: R, face: 'up', solid: 0 });
      kadir = L3.person('kadir', res.kadir, { x: S.kadir, y: R, face: 'up', solid: 0 });
      prof = L3.adult('sokolowski', L3.LOOKS.sokolowski, { x: HS.prof[0], y: HS.prof[1], face: 'down', tagRange: 90 });
      const profDraw = prof.draw;
      prof.draw = (ctx, n, w) => {
        if (!n.lying) return profDraw(ctx, n, w);
        // on the bed of nails, totally relaxed (eyes closed), head to the left
        const img = adultFrame(n.adult, 'down', 1, { light: false, blink: true });
        ctx.save(); ctx.translate(Math.round(n.x), Math.round(n.y - 16)); ctx.rotate(-Math.PI / 2);
        ctx.drawImage(img, -Math.round(img.width / 2), -Math.round(img.height / 2) - 6); ctx.restore();
      };
      elon = L3.adult('elon', L3.LOOKS.elon, { x: HS.door[0], y: HS.door[1], face: 'right', hidden: true, solid: 0 });
      const elonDraw = elon.draw;
      elon.draw = (ctx, n, w) => { elonDraw(ctx, n, w); if (n.carry) ctx.drawImage(L3.ROCKET, Math.round(n.x + (n.face === 'left' ? -22 : 6)), Math.round(n.y - 52)); };
      npcs.push(tom, kadir, prof, elon);
      // the rest of the semester, seen from behind
      const r = rng(1630);
      for (let ri = 0; ri < HS.rows.length; ri++) for (let k = 0; k < 13; k++) {
        const x = 138 + k * 36;
        if (ri === 0 && x >= 282 && x <= 426) continue;
        if (r() < (ri === 0 ? 0.35 : 0.55)) continue;
        npcs.push(L3.extra(L3.randomAdult(r), x + Math.round((r() - 0.5) * 6), HS.rows[ri]));
      }
      const over = () => !!st().lectureOver;
      prof.when = over; prof.talk = () => say(TEXT3.profAfter);
      jonah.when = over; jonah.talk = () => say(TEXT3.jonahAfter);
      kadir.when = over; kadir.talk = () => say(TEXT3.kadirAfter);
      tom.when = over; tom.talk = () => say(TEXT3.tomAfter);
      const z = (id, x, y, w, h, hx, hy, use, extra) => Z(zones, id, x, y, w, h, hx, hy, use, Object.assign({ when: over }, extra));
      z('tafel', 110, 96, 500, 18, 360, 64, () => Game.openPaper('tafel3', () => say(TEXT3.tafel)));
      z('nagelbrett', 146, 150, 100, 40, 196, 136, () => say(TEXT3.nagelbrett));
      z('loch', 320, 158, 80, 36, 360, 108, () => say(TEXT3.loch));
      z('abrissbirne', 420, 150, 60, 40, 440, 116, () => say(TEXT3.abrissbirne));
      z('ausgang', HS.w - 40, HS.exit.y0, 26, HS.exit.y1 - HS.exit.y0, HS.w - 22, HS.exit.y0 - 8, () => L3.onExitHoersaal(), { marker: () => true });
    }
    const sc = L3.scene({
      id: master ? 'hoersaal2' : 'hoersaal', title: 'Hörsaal MD 163', w: HS.w, h: HS.h, bg, props, solids, zones, npcs,
      music: master ? 'zuhause' : 'hoersaal', jonah, tom, kadir, prof, elon, master,
      dialogPos: () => st().lectureOver ? null : (L3.mg ? 'top' : 'bottom'),
      onEnter() { World.camFocus = { x: 360, y: 180 }; },
      update(dt, w) {
        const s = st();
        s.clockT = (s.clockT ?? 495) + dt * (L3.fx.ff ? 40 : 0.03);
        if (!master) updateShow(sc, dt, w);
        if (jonah.sleep) {
          jonah.dip = 6; sc.zT = (sc.zT || 0) - dt;
          if (sc.zT <= 0) { sc.zT = 0.9; w.puff(jonah.x + 6, jonah.y - 56, 'text', { text: 'Z', vx: 8, vy: -14, life: 1.4, col: '#e8f0ff' }); }
        } else jonah.dip = 0;
      },
      drawGround(ctx) { drawHsGround(ctx); },
      extraObjs(objs) {
        const s = st();
        if (s.nails) objs.push({ sort: 177, draw: ctx => ctx.drawImage(NAILS, HS.nails.x - 1, HS.nails.y - 1) });
        if (s.laser) objs.push({ sort: 153, draw: ctx => ctx.drawImage(LASER, HS.laser[0] - 1, HS.laser[1] - 8) });
        if (s.rocket && !s.rocket.fly) objs.push({ sort: 158, draw: ctx => ctx.drawImage(L3.ROCKET, HS.rocket[0] - 8, Math.round(s.rocket.y) - 46) });
      },
      drawOver(ctx) { drawHsOver(ctx); },
    });
    return sc;
  }

  function drawHsGround(ctx) {
    const s = st(), p = new Pix(ctx);
    // the wall clock races during the fast-forward
    const cx = 70, cy = 44, tt = s.clockT ?? 495;
    p.ellipse(cx, cy, 12, 12, '#3a3a40').ellipse(cx, cy, 10, 10, '#fbf7ea');
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; p.dot(Math.round(cx + Math.sin(a) * 8), Math.round(cy - Math.cos(a) * 8), k % 3 ? '#9a968e' : '#2b1b16'); }
    const hand = (turn, len, col) => p.line(cx, cy, Math.round(cx + Math.sin(turn * 2 * Math.PI) * len), Math.round(cy - Math.cos(turn * 2 * Math.PI) * len), col);
    hand(tt / 60, 8, '#2b1b16'); hand(tt / 720, 5, '#2b1b16'); p.dot(cx, cy, '#c8392f');
    // the crack in the exit's door frame
    const e0 = HS.exit.y0, xr = HS.w - 13;
    p.dot(xr, e0 + 6, '#2b2b2b').dot(xr + 1, e0 + 8, '#2b2b2b').dot(xr, e0 + 10, '#2b2b2b').dot(xr + 1, e0 + 12, '#2b2b2b').dot(xr + 1, e0 + 13, '#2b2b2b').dot(xr, e0 + 15, '#2b2b2b');
    if (!s.hole) return;
    // where the rocket went through: a hole in the ceiling, sunlight and rubble on the stage
    const r = rng(7);
    p.poly([[336, 0], [386, 0], [381, 6], [372, 10], [362, 7], [352, 11], [343, 6]], '#8ac8f0');
    p.rect(352, 1, 18, 2, '#ffffff');
    for (let i = 0; i < 16; i++) p.dot(334 + r() * 54, r() * 12, '#5a5a52');
    ctx.fillStyle = 'rgba(255,240,190,0.16)';
    ctx.beginPath(); ctx.moveTo(342, 8); ctx.lineTo(382, 8); ctx.lineTo(424, 206); ctx.lineTo(318, 206); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 22; i++) p.rect(316 + r() * 96, 162 + r() * 40, 2, 2, r() < 0.5 ? '#9a968e' : '#c8c4bc');
  }

  function drawHsOver(ctx) {
    const s = st(), p = new Pix(ctx);
    if (s.ball !== undefined) {
      const [ax, ay] = HS.pivot, bx = Math.round(ax + HS.L * Math.sin(s.ball)), by = Math.round(ay + HS.L * Math.cos(s.ball)), R = HS.ballR;
      p.line(ax, ay, bx, by - R - 2, '#3a3a40');
      p.rect(bx - 2, by - R - 3, 5, 4, '#5a5a62');
      p.ellipse(bx, by, R, R, '#1e1e24').ellipse(bx - 1, by - 1, R - 2, R - 2, '#3a3a44').ellipse(bx - 4, by - 4, 3, 3, '#7a7a86');
    }
    if (s.balloons) for (const b of s.balloons) {
      if (b.popped || b.y === undefined) continue;
      const x = Math.round(b.x + Math.sin(Game.t * 2 + b.x) * 2), y = Math.round(b.y);
      for (let k = 0; k < 14; k += 2) p.dot(x + (Math.floor((y + k) / 3) % 2), y + 9 + k, '#7a6a5a');
      p.ellipse(x, y, 6, 8, b.col).ellipse(x - 2, y - 3, 2, 2, shade(b.col, 0.45)).rect(x - 1, y + 8, 3, 2, shade(b.col, -0.25));
    }
    if (s.beams) for (const bm of s.beams) {
      if (bm.life <= 0) continue;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#ff3030'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(HS.laser[0], HS.laser[1]); ctx.lineTo(bm.x, bm.y); ctx.stroke();
      ctx.strokeStyle = '#ffe0e0'; ctx.lineWidth = 1; ctx.stroke();
    }
    if (s.rocket && s.rocket.fly) {
      const y = Math.round(s.rocket.y), x = HS.rocket[0], fl = 8 + Math.floor(Math.random() * 7);
      p.rect(x - 3, y, 6, fl, '#ffb22a').rect(x - 1, y, 2, fl + 4, '#fff0a0');
      ctx.drawImage(L3.ROCKET, x - 8, y - 46);
    }
  }

  // ---------------------------------------------------------------- the fast-forward show while Jonah sleeps
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  function walkTo(n, x0, y0, x1, y1, u) {
    n.x = lerp(x0, x1, u); n.y = lerp(y0, y1, u); n.moving = u > 0 && u < 1;
    if (n.moving) n.face = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? (x1 < x0 ? 'left' : 'right') : (y1 < y0 ? 'up' : 'down');
  }
  const BALLOONS = ['#e25a4c', '#ffd23f', '#3d8bd0', '#5ccf5c', '#f08ad0', '#ff9a3a'];
  L3.SHOW_END = 19;
  function updateShow(sc, dt, w) {
    const s = st(), sh = s.show;
    if (!sh || sh.done) return;
    if (!s.beams) s.beams = [];
    const prev = sh.t; sh.t += dt;
    const t = sh.t, P = sc.prof, E = sc.elon, at = k => prev < k && t >= k, [px, py] = HS.prof;
    const wow = txt => { for (const n of [sc.tom, sc.kadir]) w.puff(n.x, n.y - 70, 'text', { text: txt, vy: -10, life: 0.9, col: '#ffffff' }); };
    // Leon, Tom and Kadir can't believe their eyes (Jonah sleeps through everything)
    sh.lookT = (sh.lookT || 0) - dt;
    if (sh.lookT <= 0) {
      sh.lookT = 0.22;
      const f = ['up', 'up', 'left', 'right'];
      sc.tom.face = f[Math.floor(Math.random() * 4)]; sc.kadir.face = f[Math.floor(Math.random() * 4)]; w.player.face = f[Math.floor(Math.random() * 4)];
    }
    // 1. the professor lies down on a bed of nails
    if (t < 3.6) {
      s.nails = true;
      if (t < 0.5) walkTo(P, px, py, 196, 186, seg(t, 0, 0.5));
      else if (t < 3.0) { P.lying = true; P.x = 196; P.y = 178; P.moving = false; }
      else { P.lying = false; walkTo(P, 196, 186, 520, 186, seg(t, 3.0, 3.6)); }
      if (at(1.1)) w.puff(196, 116, 'text', { text: 'DRUCK = F/A', vy: -12, life: 1.4, col: '#ffd23f' });
      if (at(1.8)) wow('!!');
    }
    // 2. the wrecking ball swings back to just before his nose
    if (t >= 3.6 && t < 7.6) {
      P.x = 520; P.y = 186; P.moving = false; P.face = 'left';
      let a;
      if (t < 4.2) a = HS.th0 * seg(t, 3.6, 4.2);
      else if (t < 6.2) { const u = t - 4.2; a = HS.th0 * Math.cos(Math.PI * u) * (1 - 0.05 * u); }
      else if (t < 7.1) a = HS.th0 * 0.9;
      else a = HS.th0 * 0.9 * (1 - seg(t, 7.1, 7.6));
      s.ball = a;
      if (at(4.2) || at(5.2)) Sound.whoosh();
      if (at(6.2)) { w.puff(470, 86, 'text', { text: 'ENERGIEERHALTUNG!', vy: -10, life: 1.6, col: '#ffd23f' }); wow('!!!'); }
    }
    if (t >= 7.6 && s.ball !== undefined) s.ball = 0;
    // 3. a giant laser shoots the floating balloons
    if (t >= 7.6) {
      s.laser = true;
      if (!s.balloons) s.balloons = Array.from({ length: 8 }, (_, i) => ({ x: 272 + i * 24, t0: 7.6 + i * 0.22, tp: 8.4 + i * 0.42, col: BALLOONS[i % 6], popped: false }));
      for (const b of s.balloons) {
        if (t < b.t0 || b.popped) continue;
        b.y = 130 - 46 * (t - b.t0);
        if (t >= b.tp) {
          b.popped = true; s.beams.push({ x: b.x, y: b.y, life: 0.15 }); Sound.zap(); Sound.pop();
          for (let k = 0; k < 10; k++) w.puff(b.x, b.y, 'confetti', { vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.7) * 80, g: 140, life: 0.9, col: b.col, seed: Math.random() * 9 });
          w.puff(b.x, b.y - 10, 'text', { text: 'PENG', vy: -14, life: 0.6, col: '#ffffff' });
        }
      }
      if (t < 17.6) P.face = 'left';
    }
    for (const bm of s.beams) bm.life -= dt;
    // 4. Elon Musk comes in, and the rocket goes up through the ceiling
    if (t >= 12) {
      if (at(12)) { E.hidden = false; E.carry = true; Sound.door(); }
      if (t < 13.3) walkTo(E, HS.door[0], HS.door[1], 300, 190, seg(t, 12, 13.3));
      else if (t < 16.6) { E.x = 300; E.y = 190; E.moving = false; E.face = 'right'; }
      else if (t < 17.9) walkTo(E, 300, 190, HS.door[0], HS.door[1], seg(t, 16.6, 17.9));
      else if (!E.hidden) { E.hidden = true; Sound.door(); }
      if (at(13.3)) { E.carry = false; s.rocket = { y: HS.rocket[1], fly: false }; Sound.tock(0.15); }
      for (const [k, n] of [[13.7, '3'], [14.2, '2'], [14.7, '1']]) if (at(k)) { w.puff(HS.rocket[0], 58, 'text', { text: n, s: 3, vy: -6, life: 0.45, col: '#ffffff' }); Sound.blip(880); }
      if (at(15.1)) { s.rocket.fly = true; Sound.rocket(); }
      if (s.rocket && s.rocket.fly) {
        const u = t - 15.1;
        s.rocket.y = HS.rocket[1] - 260 * u * u;
        if (s.rocket.y > -20) for (let k = 0; k < 3; k++) w.puff(HS.rocket[0] + (Math.random() - 0.5) * 10, s.rocket.y + 6, 'dust', { vx: (Math.random() - 0.5) * 60, vy: 20 + Math.random() * 30, life: 1.2 });
        if (s.rocket.y < -80) s.rocket = null;
      }
      if (at(15.82)) {
        s.hole = true; Sound.thud();
        for (let k = 0; k < 24; k++) w.puff(340 + Math.random() * 44, 6, 'dust', { vx: (Math.random() - 0.5) * 40, vy: 30 + Math.random() * 40, g: 220, life: 1.1 });
        wow('!!!');
      }
      if (at(16.3)) w.puff(E.x, E.y - 96, 'text', { text: 'BYE!', vy: -10, life: 1.0, col: '#ffffff' });
    }
    // back to the board as if nothing happened
    if (t >= 17.6 && t < 18.4) walkTo(P, 520, 186, px, py, seg(t, 17.6, 18.4));
    if (t >= 18.4) { P.x = px; P.y = py; P.moving = false; P.face = 'down'; }
    if (t >= L3.SHOW_END) { sh.done = true; sc.tom.face = 'up'; sc.kadir.face = 'up'; w.player.face = 'up'; }
  }

  // ================================================================== CHEMIEPRAKTIKUM
  const LB = L3.LB = { w: 648, h: 400, FL: 96, by: 196, bw: 140, benches: [{ x: 60, kind: 'titr' }, { x: 254, kind: 'flame' }, { x: 448, kind: 'dest' }], door: [324, 384], betreuer: [324, 156] };

  function drawLaborBg(p) {
    const r = rng(38), { w, h, FL } = LB;
    p.rect(0, FL, w, h - FL, '#a6b4ac');
    for (let i = 0; i < 2600; i++) p.dot(r() * w, FL + r() * (h - FL), r() < 0.5 ? '#b0beb6' : '#9aa8a0');
    p.rect(0, FL, w, 3, 'rgba(40,40,30,0.25)');
    // white tiles
    p.rect(0, 0, w, FL, '#eef0ee');
    for (let y = 8; y < FL; y += 10) {
      p.rect(0, y, w, 1, '#d8dcd8');
      for (let x = ((y - 8) / 10) % 2 * 5; x < w; x += 10) p.rect(x, y, 1, 10, '#d8dcd8');
    }
    p.rect(0, 0, w, 8, '#9aa3a9');
    // two fume hoods
    for (const hx of [24, 452]) {
      p.rect(hx, 12, 172, 84, '#c8ccd0').rect(hx + 4, 16, 164, 54, '#2a3a44').rect(hx + 6, 18, 160, 50, '#5a7a8a');
      p.rect(hx + 6, 40, 160, 3, '#f2c230');
      for (let x = hx + 12; x < hx + 160; x += 26) p.rect(x, 50, 8, 16, '#bfe4ff').rect(x + 2, 46, 4, 4, '#8a8a92');
      p.rect(hx, 70, 172, 26, '#e8eaec').rect(hx, 70, 172, 2, '#ffffff').text('ABZUG', hx + 70, 80, '#3a3a46');
    }
    // periodic table, goggles sign, emergency shower
    p.rect(226, 14, 116, 62, '#fdfbf3');
    for (let y = 0; y < 7; y++) for (let x = 0; x < 18; x++) if (!(y < 1 && x > 0 && x < 17) && !(y < 3 && x > 1 && x < 12)) p.rect(230 + x * 6, 18 + y * 8, 5, 7, ['#f8c0c8', '#a8d8f0', '#ffe680', '#c8e8a8'][(x + y) % 4]);
    p.ellipse(370, 36, 12, 12, '#2a6ac8').rect(362, 32, 16, 6, '#ffffff').rect(364, 33, 4, 4, '#2a6ac8').rect(372, 33, 4, 4, '#2a6ac8');
    p.rect(392, 22, 44, 26, '#2a9a4a').text('NOT-', 398, 27, '#ffffff').text('DUSCHE', 396, 37, '#ffffff');
    // walls, the door at the bottom
    p.rect(0, 0, 12, h, '#d8dcd8').rect(10, 0, 2, h, '#f0f2f0').rect(w - 12, 0, 12, h, '#d8dcd8').rect(w - 12, 0, 2, h, '#f0f2f0');
    p.rect(0, h - 12, w, 12, '#d8dcd8').rect(0, h - 12, w, 2, '#f0f2f0');
    p.rect(296, h - 12, 56, 12, '#6a5a4a');
  }
  function labBench(kind) {
    return outlined(140, 52, p => {
      p.rect(0, 14, 140, 12, '#2a2a30').rect(0, 14, 140, 2, '#4a4a52');
      p.rect(0, 26, 140, 24, '#e4e6e2').rect(0, 26, 140, 2, '#c8cac6');
      for (let x = 35; x < 140; x += 35) p.rect(x, 28, 1, 22, '#c8cac6');
      for (let x = 15; x < 140; x += 35) p.rect(x, 36, 6, 2, '#9aa3a9');
      if (kind === 'titr') {
        p.rect(40, 0, 2, 18, '#6a6a72').rect(34, 16, 16, 2, '#6a6a72').rect(44, 0, 4, 14, '#dfe8ee').poly([[42, 18], [50, 18], [54, 24], [38, 24]], '#f4c8dc');
        p.rect(90, 8, 10, 10, '#bfe4ff').rect(104, 10, 8, 8, '#e8f0a0');
      } else if (kind === 'flame') {
        p.rect(46, 8, 6, 10, '#8a8a92').ellipse(49, 4, 3, 5, '#6a9aff');
        p.rect(82, 14, 30, 3, '#c8a070');
        for (let i = 0; i < 4; i++) p.rect(84 + i * 7, 6, 4, 12, ['#ffe08a', '#a8f4c0', '#ff8a9a', '#e0c8ff'][i]);
      } else {
        p.ellipse(40, 12, 8, 7, '#e8d8a0').rect(38, 0, 4, 6, '#dfe8ee').line(42, 2, 100, 10, '#a0bed2').line(42, 3, 100, 11, '#a0bed2').rect(98, 8, 10, 10, '#cfe8ff');
      }
    });
  }

  function buildLabor(res) {
    const bg = sprite(LB.w, LB.h, p => drawLaborBg(p));
    const props = [], solids = [], zones = [];
    solids.push({ x: 0, y: 0, w: LB.w, h: LB.FL + 4 }, { x: 0, y: 0, w: 12, h: LB.h }, { x: LB.w - 12, y: 0, w: 12, h: LB.h }, { x: 0, y: LB.h - 12, w: 296, h: 12 }, { x: 352, y: LB.h - 12, w: LB.w - 352, h: 12 });
    LB.benches.forEach((b, i) => {
      props.push(prop(labBench(b.kind), b.x - 1, LB.by - 15, LB.by + 36));
      solids.push({ x: b.x, y: LB.by + 4, w: LB.bw, h: 32 });
      Z(zones, 'bench' + i, b.x, LB.by + 34, LB.bw, 22, b.x + LB.bw / 2, LB.by - 22, () => L3.runBench(i),
        { marker: () => !!st().laborIntro && !(st().benchDone || [])[i] });
    });
    Z(zones, 'abzug1', 24, LB.FL, 172, 16, 110, 60, () => say(TEXT3.abzug));
    Z(zones, 'abzug2', 452, LB.FL, 172, 16, 538, 60, () => say(TEXT3.abzug));
    Z(zones, 'tuer', 296, LB.h - 26, 56, 18, 324, LB.h - 60, () => L3.onExitLabor(), { marker: () => !!st().laborDone });
    const betreuer = L3.adult('betreuer', L3.LOOKS.betreuer, { x: LB.betreuer[0], y: LB.betreuer[1], face: 'down' });
    betreuer.talk = () => say(st().laborDone ? TEXT3.laborDone.slice(2) : TEXT3.laborWait);
    const jonah = L3.person('jonah', res.jonah3b, { x: 226, y: 244, face: 'down', talk: () => say(TEXT3.laborJonah) });
    const kadir = L3.person('kadir', res.kadir, { x: 420, y: 244, face: 'down', talk: () => say(TEXT3.laborKadir) });
    const tom = L3.person('tom', res.tom, { x: 612, y: 244, face: 'left', talk: () => say(TEXT3.laborTom) });
    return L3.scene({
      id: 'labor', title: 'Chemiepraktikum', w: LB.w, h: LB.h, bg, props, solids, zones, npcs: [betreuer, jonah, kadir, tom],
      music: 'labor', betreuer, jonah, kadir, tom,
      onEnter() { World.camFocus = null; },
      update(dt, w) { if (Math.random() < dt * 1.2) w.puff(40 + Math.random() * 560, 60 + Math.random() * 20, 'drop', { vy: 6, life: 0.6 }); },
    });
  }

  // ================================================================== CAMPUS WITH THE KEKSDOSEN
  // Three round buildings ("Keksdosen"): grey round roofs, bands of red brick and white windows,
  // a recessed ground floor with pillars. The Mensa in the north east, the big square in the south.
  const CP = L3.CP = {
    w: 1240, h: 860,
    keks: [{ x: 400, y: 330, r: 116, H: 118 }, { x: 760, y: 330, r: 104, H: 108 }, { x: 1080, y: 560, r: 90, H: 98 }],
    mensa: { x0: 860, x1: 1210, y0: 112, y1: 182, H: 96, door: 1030 },
    start: [130, 790], start0: 520, finish: 770, erstiY: [600, 622, 644, 666, 688], pong: { x: 960, y: 744 },
  };

  function keksdose(r, Hc, seed) {
    const ry = Math.round(r * 0.42), cw = r * 2 + 4, ch = Hc + ry * 2 + 4, cx = r + 2, top = ry + 2;
    const rr = rng(seed);
    return outlined(cw, ch, (p, c) => {
      const bands = [];
      // from the roof downwards: brick, windows, brick, windows, brick, recessed ground floor
      const fl = Math.round((Hc - 28) / 2);
      for (let k = 0; k < 2; k++) bands.push(['brick', Math.round(fl * 0.42)], ['win', fl - Math.round(fl * 0.42)]);
      bands.push(['brick', 6], ['ground', Hc - bands.reduce((a, b) => a + b[1], 0) - 6]);
      for (let x = -r; x <= r; x++) {
        const s = Math.sqrt(Math.max(0, 1 - (x / r) ** 2)), yTop = Math.round(top + ry * s), light = 1 - 0.38 * (x / r) ** 2 - 0.08 * (x / r);
        const col = (hex, extra = 0) => shade(hex, light - 1 + extra);
        let y = yTop;
        const phi = Math.asin(clamp(x / r, -1, 1));
        for (const [kind, hgt] of bands) {
          if (kind === 'brick') {
            p.rect(cx + x, y, 1, hgt, col('#b4583e'));
            for (let yy = y + 2; yy < y + hgt; yy += 3) p.dot(cx + x, yy, col('#9a4632'));
          } else if (kind === 'win') {
            p.rect(cx + x, y, 1, hgt, col('#dfe6ea'));
            p.rect(cx + x, y + 2, 1, hgt - 4, col('#7a9ab0', 0.05));
            if (Math.abs(((phi * 180 / Math.PI) + 90) % 9) < 1.2) p.rect(cx + x, y + 1, 1, hgt - 2, col('#eef2f4'));
          } else {
            p.rect(cx + x, y, 1, hgt, col('#3a3e44'));
            if (Math.abs(((phi * 180 / Math.PI) + 90) % 18) < 2.2) p.rect(cx + x, y, 1, hgt, col('#c8c8c4'));
          }
          y += hgt;
        }
      }
      // the round roof with a rim and a little skylight
      p.ellipse(cx, top, r, ry, '#8a8e94').ellipse(cx, top - 1, r - 4, ry - 3, '#9ea2a8').ellipse(cx - r * 0.2, top - 3, r * 0.45, ry * 0.4, '#b0b4ba');
      p.ellipse(cx, top, Math.round(r * 0.18), Math.round(ry * 0.3), '#6a7a8a').ellipse(cx, top - 1, Math.round(r * 0.12), Math.round(ry * 0.18), '#9ab8d0');
      for (let i = 0; i < 40; i++) p.dot(cx + (rr() - 0.5) * r * 1.6, top + (rr() - 0.5) * ry * 1.4, '#7e8288');
    });
  }
  // a simple box building seen from the front: roof on top, front face below
  function boxBuilding(w, depth, Hb, face, deco) {
    return outlined(w, depth + Hb, (p, c) => {
      p.rect(0, 0, w, depth, '#8e9298').rect(0, 0, w, 2, '#a8acb2').rect(0, depth - 2, w, 2, '#6a6e74');
      p.rect(0, depth, w, Hb, face).rect(0, depth, w, 2, shade(face, 0.2));
      if (deco) deco(p, depth);
    });
  }
  function pongTable() {
    return outlined(96, 30, p => {
      p.rect(0, 0, 96, 18, '#f4f4f0').rect(0, 0, 96, 2, '#ffffff').rect(0, 18, 96, 4, '#c8c8c4');
      p.rect(4, 22, 3, 8, '#7a7a80').rect(89, 22, 3, 8, '#7a7a80');
      for (const [x, y] of [[6, 3], [12, 3], [6, 9], [12, 9], [9, 6], [3, 6], [80, 3], [86, 3], [80, 9], [86, 9], [83, 6], [89, 6]]) p.rect(x, y, 5, 6, '#d8302a').rect(x, y, 5, 1, '#f4f4f4');
    });
  }

  function drawCampusBg(p) {
    const r = rng(2014), { w, h } = CP;
    p.rect(0, 0, w, h, '#6aa043');
    for (let i = 0; i < 9000; i++) p.dot(r() * w, r() * h, r() < 0.5 ? '#5f9a3a' : '#78ae4e');
    const paveCol = '#b4b0a6', gap = '#a29e94';
    for (const k of CP.keks) p.ellipse(k.x, k.y, k.r + 36, Math.round((k.r + 36) * 0.5), paveCol);
    const pave = (x, y, ww, hh) => {
      p.rect(x, y, ww, hh, paveCol);
      for (let yy = y; yy < y + hh; yy += 8) { p.rect(x, yy, ww, 1, gap); for (let xx = x + ((yy - y) / 8 % 2) * 8; xx < x + ww; xx += 16) p.rect(xx, yy, 1, 8, gap); }
    };
    pave(40, 560, 1160, 270);
    pave(880, 180, 110, 400);
    pave(820, 182, 400, 44);
    pave(100, 380, 60, 200);
    // chalk lines of the paper plane contest
    p.rect(CP.start0, 590, 2, 110, '#f4f4f0');
    for (let y = 590; y < 700; y += 6) p.rect(CP.finish, y, 2, 4, '#f4f4f0');
    p.text('START', CP.start0 - 10, 580, '#f4f4f0').text('ZIEL', CP.finish - 6, 580, '#f4f4f0');
  }

  function buildCampus(res) {
    const bg = sprite(CP.w, CP.h, p => drawCampusBg(p));
    const props = [], solids = [], zones = [];
    solids.push({ x: 0, y: 0, w: CP.w, h: 8 }, { x: 0, y: 0, w: 8, h: CP.h }, { x: CP.w - 8, y: 0, w: 8, h: CP.h }, { x: 0, y: CP.h - 8, w: CP.w, h: 8 });
    CP.keks.forEach((k, i) => {
      const img = keksdose(k.r, k.H, 40 + i), ry = Math.round(k.r * 0.42);
      props.push(prop(img, k.x - k.r - 3, k.y - k.H - ry - 3, k.y + ry));
      solids.push({ cx: k.x, cy: k.y, r: k.r - 2, sy: k.r / ry });
      Z(zones, 'keks' + i, k.x - 40, k.y + ry - 4, 80, 16, k.x, k.y + ry - 40, () => say(TEXT3.keksdose));
    });
    // a corridor between the first two Keksdosen
    props.push(prop(boxBuilding(172, 30, 46, '#c8d4dc', (p, d) => { for (let x = 4; x < 172; x += 12) p.rect(x, d + 8, 1, 36, '#7a8a98'); p.rect(0, d + 6, 172, 2, '#9aa8b4'); }), 500, 262, 338));
    solids.push({ x: 500, y: 306, w: 172, h: 32 });
    // the Mensa
    const M = CP.mensa, mw = M.x1 - M.x0, md = M.y1 - M.y0;
    props.push(prop(boxBuilding(mw, md, M.H, '#e6dfcf', (p, d) => {
      for (let x = 10; x < mw - 10; x += 34) p.rect(x, d + 30, 26, 34, '#7a9ab0').rect(x + 2, d + 32, 6, 30, '#a8c4d4');
      p.rect(30, d + 8, 120, 16, '#2a6aa8').text('MENSA', 64, d + 13, '#ffffff');
      const dx = M.door - M.x0 - 20;
      p.rect(dx, d + 36, 40, M.H - 36, '#5a7a8a').rect(dx + 19, d + 36, 2, M.H - 36, '#3a4a5a').rect(dx + 24, d + 56, 10, 12, '#fdfbf3');
    }), M.x0, M.y0 - M.H, M.y1));
    solids.push({ x: M.x0, y: M.y0, w: mw, h: md });
    Z(zones, 'mensa', M.door - 30, M.y1 - 2, 60, 22, M.door, M.y1 - 50, () => L3.onMensa(), { marker: () => Game.has('beerpong') });
    // trees, benches, a sign
    for (const [x, y, s, big] of [[70, 140, 31, true], [230, 110, 32, false], [600, 130, 33, true], [1190, 330, 34, false], [60, 470, 35, false], [1180, 840, 36, false], [250, 560, 37, false], [690, 520, 38, false], [1210, 650, 39, false]]) {
      const img = treeSprite(s, big);
      props.push(prop(img, x - img.width / 2, y - img.height + 8, y));
      solids.push({ cx: x, cy: y - 4, r: big ? 12 : 9 });
    }
    for (const [x, y] of [[300, 610], [640, 800]]) { props.push(prop(benchSprite(), x, y - 20, y)); solids.push({ x, y: y - 10, w: 50, h: 10 }); }
    const sign = signSprite(['MENSA'], 44);
    props.push(prop(sign, 990, 560 - sign.height, 560)); solids.push({ x: 1006, y: 554, w: 12, h: 6 });
    // the beer pong table
    props.push(prop(pongTable(), CP.pong.x - 48, CP.pong.y - 30, CP.pong.y));
    solids.push({ x: CP.pong.x - 48, y: CP.pong.y - 22, w: 96, h: 22 });
    // people
    const r = rng(2015), npcs = [];
    const erstis = CP.erstiY.map((y, i) => L3.adult(i === 2 ? 'ersti' : 'extra', i === 2 ? L3.LOOKS.ersti : L3.randomAdult(r), { x: CP.start0 + 4, y, face: 'right', noLabel: i !== 2, solid: 8, talk: () => say(TEXT3.erstis) }));
    const tutor = L3.adult('tutor', L3.LOOKS.tutor, { x: 488, y: 584, face: 'right', talk: () => say(Game.has('flieger') ? TEXT3.fliegerEnd.slice(1, 2) : TEXT3.fliegerIntro.slice(0, 1)) });
    const orga = L3.adult('orga', L3.LOOKS.orga, { x: CP.pong.x + 72, y: CP.pong.y - 8, face: 'left', talk: () => L3.onPong(), marker: () => !Game.has('beerpong') });
    const fans = [[CP.pong.x - 96, CP.pong.y + 42, 'up'], [CP.pong.x + 10, CP.pong.y + 40, 'up'], [CP.pong.x + 60, CP.pong.y + 36, 'up']].map(([x, y, f]) => L3.extra(L3.randomAdult(r), x, y, f, { solid: 8 }));
    const jonah = L3.person('jonah', res.jonah3b, { x: CP.start[0], y: CP.start[1] - 20, solid: 0 });
    const kadir = L3.person('kadir', res.kadir, { x: CP.start[0], y: CP.start[1] - 40, solid: 0 });
    const tom = L3.person('tom', res.tom, { x: CP.start[0], y: CP.start[1] - 60, solid: 0 });
    jonah.talk = () => say(Game.has('beerpong') ? TEXT3.mensaHint.slice(0, 1) : [TEXT3.campusIntro[1]]);
    kadir.talk = () => say([TEXT3.campusIntro[2]]);
    tom.talk = () => say([TEXT3.campusIntro[0]]);
    npcs.push(...erstis, tutor, orga, ...fans, jonah, kadir, tom);
    const sc = L3.scene({
      id: 'campus', title: 'Campus Duisburg · Keksdosen', w: CP.w, h: CP.h, bg, props, solids, zones, npcs,
      music: 'campus', surface: 'stone', outside: '#5f9a3a', erstis, tutor, orga, jonah, kadir, tom,
      onEnter() { World.camFocus = null; },
      update(dt, w) {
        const s = st(), pl = w.player;
        if (Math.random() < dt * 0.4) Sound.bird();
        if (!s.fliegerStarted && Game.mode === 'play' && Math.hypot(pl.x - 640, pl.y - 650) < 190) { s.fliegerStarted = true; L3.onFlieger(); }
        if (s.planes) for (const pl2 of s.planes) pl2.t += dt;
        if (s.spit) s.spit.t += dt;
      },
      drawOver(ctx) {
        const s = st(), p = new Pix(ctx);
        if (s.planes) for (const f of s.planes) {
          const u = clamp(f.t / f.dur, 0, 1), x = lerp(f.x0, f.x1, u), y = lerp(f.y0, f.y1, u) - Math.sin(u * Math.PI) * f.arc;
          if (f.t < 0) continue;
          p.poly([[x - 6, y - 2], [x + 6, y], [x - 6, y + 2]], '#ffffff').rect(x - 6, y, 8, 1, '#c8c8d0');
        }
        if (s.spit && s.spit.t >= 0) {
          const f = s.spit, u = clamp(f.t / f.dur, 0, 1), x = lerp(f.x0, f.x1, u), y = lerp(f.y0, f.y1, u) - Math.sin(u * Math.PI) * 30;
          p.ellipse(Math.round(x), Math.round(y), 3, 3, '#d8d8cc').dot(Math.round(x) - 1, Math.round(y) - 1, '#ffffff');
        }
      },
    });
    return sc;
  }

  L3.buildBachelor = res => ({ hoersaal: buildHoersaal(res, false), hoersaal2: buildHoersaal(res, true), labor: buildLabor(res), campus: buildCampus(res) });
})();
