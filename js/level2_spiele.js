'use strict';
// Level 2 – Gymnasium Wülfrath (2011), part 1: shared helpers and the mini-games
// (Münz Münz, Tischrennen, Kniewippen im Kreis, Rundlauf, Klettern an der Turnhalle, Durchatmen).
const L2 = {};

(() => {
  const dt = () => World.dtLast || 1 / 60;

  // ---------------------------------------------------------------- people
  // An NPC drawn from a sprite sheet (Jonah, Matthias, Kavita). pose 'kick' uses the 4th frame (Kavita).
  L2.sheetNpc = (sheet, o) => Object.assign({
    face: 'down', solid: 9,
    draw(ctx, n) {
      if (!n.noShadow) {
        ctx.fillStyle = 'rgba(30,25,20,0.25)';
        ctx.beginPath(); ctx.ellipse(Math.round(n.x), Math.round(n.y - (n.lift || 0) * (n.shadowUp ? 1 : 0)), 11, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      }
      if (n.pose === 'kick' && sheet.img.width >= sheet.fw * 4) sheet.drawFrame(ctx, n.x, n.y, 3, n.face === 'left');
      else sheet.draw(ctx, n.x, n.y - (n.lift || 0), n.face, n.walkT || 0, n.moving, n.dip || 0);
    },
  }, o);

  // A teacher (adult sprite with a torch).
  L2.teacherNpc = (id, look, o) => Object.assign({
    id, adult: look, face: 'down', solid: 0, tall: 24, tagRange: 170,
    draw(ctx, n, w) {
      ctx.fillStyle = 'rgba(20,18,30,0.3)';
      ctx.beginPath(); ctx.ellipse(Math.round(n.x), Math.round(n.y), 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      const dir = n.face === 'left' || n.face === 'right' ? 'side' : n.face;
      const frame = n.moving ? Math.floor((n.walkT || 0) * 6) % 4 : 1;
      const mood = { blink: n.blinkT < 0, talk: n.talking && Math.floor(w.t * 8) % 2 === 1, light: n.light !== false, o: !!n.shock };
      const img = adultFrame(look, dir, frame, mood);
      const x = Math.round(n.x - img.width / 2), y = Math.round(n.y - img.height + 2);
      ctx.save();
      if (n.face === 'left') { ctx.translate(x * 2 + img.width, 0); ctx.scale(-1, 1); }
      ctx.drawImage(img, x, y);
      ctx.restore();
    },
  }, o);

  const SKINS = ['#f8d4b4', '#f3c6a0', '#e8b48c', '#d49a6a', '#b97a4e', '#8d5a3a', '#f6d0b8', '#f0c090'];
  const HAIRS = ['#2b1b16', '#4a2c1d', '#6b3e1f', '#b5652a', '#e8c070', '#1b1210', '#8a5a2a', '#3a2418'];
  const SHIRTS = ['#3a4a6a', '#5a5a64', '#8a2a3a', '#2e6a4a', '#d8d8dc', '#1e1e24', '#6a4a8a', '#c86a2a', '#2a6aa8', '#a8a8b0', '#e25a8a', '#f2c230'];
  const PANTS = ['#2e3a5a', '#3a5a9a', '#2a2a30', '#4a4a52', '#5a4a3a', '#3a4a7a'];
  // a random teenager look (for the crowd on the schoolyard)
  L2.randomLook = (r, girl) => {
    const pick = a => a[Math.floor(r() * a.length)];
    return {
      skin: pick(SKINS), hair: pick(HAIRS), shirt: pick(SHIRTS), pants: pick(PANTS),
      style: girl ? pick(['long', 'ponytail', 'bob', 'braid', 'long']) : pick(['short', 'spiky', 'buzz', 'curly', 'short', 'cap']),
      cap: pick(['#d94a3a', '#2a2a30', '#3d8bd0']), shoes: pick(['#f4f4f0', '#2a2a30', '#c8c8c8', '#3a3a46']),
      short: r() < 0.35, stripes: r() < 0.15 ? pick(['#ffffff', '#2a2a30']) : null,
    };
  };

  // Walk an NPC (or the player) along a list of points, then call done.
  L2.walkPath = (n, pts, speed = 100, done, face) => {
    const pl = n === World.player;
    const step = i => {
      if (i >= pts.length) { if (face) n.face = face; if (done) done(); return; }
      const [x, y] = pts[i];
      n.auto = { x, y, speed, ghost: pl, done: () => step(i + 1) };
    };
    step(0);
  };

  // Spin around the own axis (before a big throw).
  L2.spin = function* (n, time = 0.8) {
    const faces = ['down', 'right', 'up', 'left'];
    for (let t = 0, k = 0; t < time; t += 0.07, k++) { n.face = faces[k % 4]; yield { wait: 0.07 }; }
  };

  // little helpers for the UI layer
  const panel = (ctx, x, y, w, h, c) => Game.panel(ctx, x, y, w, h, c || '#fff2cf');
  const text = (...a) => Game.text(...a);
  const keyCap = (ctx, x, y, label, on) => {
    ctx.fillStyle = on ? '#ffd23f' : '#fff6dc'; ctx.fillRect(x, y, 26, 22);
    ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 26, 22);
    text(ctx, label, x + 13, y + 16, 13, '#3b2416', 'center', 700);
  };
  L2.keyCap = keyCap;

  // ---------------------------------------------------------------- Münz Münz
  // Matthias, Jonah and Leon take turns keeping a spinning coin alive. Three rounds.
  const COIN_ORDER = ['matthias', 'jonah', 'leon'];
  const ZONE_LO = 0.07, ZONE_HI = 0.38;
  L2.coinGame = function* () {
    const st = Game.state;
    const g = st.coin = { e: 1, phase: 0, round: 0, turn: 0, turns: 0, stains: 0, state: 'spin', who: 'matthias', msg: '', knuckles: { leon: 0, matthias: 0, jonah: 0 }, flickT: 0, tick: 0 };
    st.coinLosses = 0;
    const spinFrame = () => {
      g.phase += dt() * (5 + 26 * Math.max(0, g.e));
      g.tick += dt() * (3 + 14 * Math.max(0, g.e));
      if (g.tick > 1) { g.tick = 0; Sound.coinTick(0.5 + g.e); }
    };
    Sound.coinSpin();
    for (let round = 0; round < 3; round++) {
      g.round = round; g.e = 1; g.turns = 0; g.state = 'spin';
      let loser = null;
      while (!loser) {
        const who = COIN_ORDER[g.turn % 3];
        g.who = who;
        const decay = 0.34 + g.turns * 0.05 + round * 0.04;
        if (who === 'leon') {
          g.msg = 'Du bist dran! ENTER im grünen Bereich!';
          let res = null;
          while (!res) {
            spinFrame();
            g.e -= decay * dt();
            if (Input.hit('ok')) res = g.e <= ZONE_HI ? 'ok' : 'early';
            else if (g.e <= 0) res = 'late';
            yield { wait: 0 };
          }
          if (res !== 'ok') { loser = 'leon'; g.msg = res === 'early' ? 'Zu früh! Du hast die Münze umgeschnippt.' : 'Zu spät! Die Münze ist umgekippt.'; }
        } else {
          g.msg = `${NAMES[who]} ist dran ...`;
          const failP = 0.1 + g.turns * 0.045 + round * 0.05;
          const fail = Math.random() < failP;
          const target = fail ? (Math.random() < 0.6 ? -0.05 : ZONE_HI + 0.05 + Math.random() * 0.25) : ZONE_LO + 0.03 + Math.random() * (ZONE_HI - ZONE_LO - 0.06);
          while (g.e > target) { spinFrame(); g.e -= decay * dt(); yield { wait: 0 }; }
          if (fail) { loser = who; g.msg = `${NAMES[who]} hat die Münze nicht mehr erwischt!`; }
        }
        if (!loser) { g.e = 1; g.turns++; g.turn++; Sound.coinSpin(); }
      }
      // the coin falls over, then the other two flick it against the loser's knuckles
      g.state = 'fall'; g.e = 0; Sound.coinDrop();
      yield { wait: 1.0 };
      yield { say: TEXT2.muenzLost[loser] };
      g.state = 'flick'; g.loser = loser;
      for (const flicker of COIN_ORDER.filter(p => p !== loser)) {
        g.flicker = flicker; g.flickT = 0;
        g.msg = `${NAMES[flicker]} schnippt ...`;
        while (g.flickT < 1) { g.flickT += dt() * 2.4; yield { wait: 0 }; }
        Sound.flick(); Sound.ouch();
        g.knuckles[loser]++; g.stains += 2; g.hit = 0.35;
        yield { wait: 0.45 };
      }
      if (loser === 'leon') st.coinLosses++;
      g.turn = COIN_ORDER.indexOf(loser) + 1;
      g.state = 'spin'; g.flicker = null;
      if (round < 2) { g.msg = `${NAMES[loser]} dreht die Münze neu an.`; Sound.coinSpin(); yield { wait: 0.6 }; }
    }
    g.done = true;
  };

  // The close-up of the table: hands, the coin and the swing meter.
  L2.drawCoin = (ctx, g) => {
    const p = new Pix(ctx), x = 168, y = 26, w = 312, h = 232;
    panel(ctx, x - 12, y - 12, w + 24, h + 40);
    text(ctx, `Münz Münz · Runde ${Math.min(3, g.round + 1)} von 3`, x + w / 2, y + 6, 14, '#5e3c22', 'center', 700);
    const tx = x + 6, ty = y + 14, tw = w - 12, th = 170;
    p.rect(tx, ty, tw, th, '#8d969c').rect(tx + 3, ty + 3, tw - 6, th - 6, '#5f9a6a');
    const r = rng(31);
    for (let i = 0; i < 260; i++) p.dot(tx + 4 + r() * (tw - 8), ty + 4 + r() * (th - 8), r() < 0.5 ? '#68a474' : '#578f62');
    const rs = rng(77);
    for (let i = 0; i < g.stains; i++) {
      const sx = tx + 50 + rs() * (tw - 100), sy = ty + 26 + rs() * (th - 60);
      p.ellipse(sx, sy, 2 + Math.floor(rs() * 4), 1 + Math.floor(rs() * 3), i % 3 ? '#a8383a' : '#8e2a2e');
    }
    const cx = tx + tw / 2, cy = ty + 82;
    const hands = { matthias: [tx + 60, ty + 42, '#f1f1f4'], jonah: [tx + tw - 60, ty + 42, '#8f8e95'], leon: [cx, ty + th - 26, '#eeeef2'] };
    for (const [who, [hx, hy, sleeve]] of Object.entries(hands)) {
      const red = Math.min(1, g.knuckles[who] * 0.22 + (g.loser === who && g.hit > 0 ? 0.3 : 0));
      const skin = red > 0 ? mixHex('#f4c49a', '#d8484a', red) : '#f4c49a';
      const flip = who === 'leon' ? 1 : -1;
      if (g.who === who && g.state === 'spin') { p.frame(hx - 22, hy - 16, 44, 32, '#ffd23f').frame(hx - 23, hy - 17, 46, 34, '#ffd23f'); }
      p.rect(hx - 9, hy + (flip > 0 ? 6 : -14), 18, 8, sleeve);
      p.rect(hx - 10, hy - 6, 20, 12, skin).rect(hx - 10, hy - 6, 20, 1, shade(skin, 0.2));
      for (let k = 0; k < 4; k++) p.rect(hx - 9 + k * 5, hy - (flip > 0 ? 8 : -6), 4, 2, shade(skin, red > 0.3 ? -0.15 : 0.08));
      p.rect(hx - 10, hy + 5, 20, 1, shade(skin, -0.2));
      text(ctx, NAMES[who], hx, hy + (flip > 0 ? 30 : -18), 11, g.who === who ? '#c8463a' : '#3b2416', 'center', 700);
    }
    // the coin
    if (g.state === 'flick' && g.flicker) {
      const [lx, ly] = hands[g.loser], t = Math.min(1, g.flickT);
      const fx = lerp(cx, lx, t), fy = lerp(cy, ly - 4, t) - Math.sin(t * Math.PI) * 10;
      p.ellipse(fx, fy, 5, 5, '#9a7a2a').ellipse(fx, fy, 4, 4, '#e8c44a').dot(fx - 1, fy - 2, '#fff3b0');
      if (t >= 1) text(ctx, 'SCHNIPP!', lx, ly - 24, 14, '#c8463a', 'center', 700);
    } else if (g.state === 'fall') {
      p.ellipse(cx, cy + 4, 7, 3, '#9a7a2a').ellipse(cx, cy + 3, 6, 2, '#e8c44a');
    } else {
      const wob = g.e < ZONE_HI ? Math.sin(g.phase * 0.7) * (ZONE_HI - g.e) * 14 : 0;
      const half = Math.max(1, Math.round(Math.abs(Math.cos(g.phase)) * 7));
      const ox = Math.round(cx + wob), oy = cy - 2;
      p.rect(ox - 6, oy + 9, 12, 2, 'rgba(0,0,0,0.25)');
      p.rect(ox - half, oy - 7, half * 2, 15, '#9a7a2a').rect(ox - half + 1, oy - 6, Math.max(1, half * 2 - 2), 13, Math.cos(g.phase) > 0 ? '#e8c44a' : '#d4ac36');
      if (half > 3) p.rect(ox - half + 2, oy - 4, 1, 6, '#fff3b0');
    }
    // swing meter
    const bx = x + 36, by = ty + th + 10, bw = w - 72;
    p.rect(bx - 2, by - 2, bw + 4, 14, '#3b2416').rect(bx, by, bw, 10, '#e8dcc0');
    p.rect(bx + ZONE_LO * bw, by, (ZONE_HI - ZONE_LO) * bw, 10, '#7ccf7c');
    p.rect(bx, by, Math.max(0, g.e) * bw, 10, 'rgba(232,180,60,0.75)');
    p.rect(bx + Math.max(0, g.e) * bw - 1, by - 3, 3, 16, '#c8463a');
    text(ctx, 'Schwung', bx, by - 4, 10, '#7a4a24', 'left', 600);
    text(ctx, g.msg || '', x + w / 2, by + 30, 13, '#3b2416', 'center', 600);
  };

  function mixHex(a, b, t) {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const ch = s => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
    return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
  }
  L2.mixHex = mixHex;

  // ---------------------------------------------------------------- Tischrennen
  // The race tables slide along the lane in front of the board, from the door wall to the window wall.
  L2.RACE = { y0: 166, y1: 462, lanes: [150, 205] };
  // One heat: racers = [{ table, who: 'leon' | npc }]; Leon pushes with alternating ◀ ▶, NPCs on their own.
  // stopAt: the heat ends early when the first table passes this y (the teacher comes in).
  L2.raceHeat = function* (racers, stopAt) {
    const st = Game.state, R = L2.RACE;
    const r = st.race = { t: 0, count: 3, last: null, hint: 0, done: false };
    for (const rc of racers) { rc.table.y = R.y0; rc.table.target = R.y0; rc.next = 0.3 + Math.random() * 0.2; }
    for (let i = 3; i > 0; i--) { r.count = i; Sound.tock(); yield { wait: 0.65 }; }
    r.count = 0; Sound.select();
    for (;;) {
      const d = dt();
      r.t += d;
      for (const rc of racers) {
        const tb = rc.table;
        if (rc.who === 'leon') {
          const k = Input.hit('left') ? 'left' : Input.hit('right') ? 'right' : null;
          if (k) {
            if (k !== r.last) { tb.target += 8 + Math.random() * 3; tb.kick = 0.12; tb.side = k === 'left' ? -1 : 1; Sound.jolt(); }
            else { tb.kick = 0.06; Sound.scrape(); r.hint = 0.8; }
            r.last = k;
          }
        } else {
          rc.next -= d;
          if (rc.next <= 0) {
            rc.next = 0.17 + Math.random() * 0.13;
            tb.target += 8 + Math.random() * 3; tb.kick = 0.12; tb.side = -(tb.side || 1); Sound.jolt();
          }
        }
        tb.target = Math.min(tb.target, R.y1);
        tb.y += (tb.target - tb.y) * Math.min(1, d * 22);
        tb.kick = Math.max(0, (tb.kick || 0) - d);
        if (Math.random() < d * 8 && tb.kick > 0) World.puff(tb.x + (Math.random() - 0.5) * 30, tb.y + 48, 'dust', { vy: 6, life: 0.4 });
      }
      r.hint = Math.max(0, r.hint - d);
      // the riders stand on their tables
      for (const rc of racers) {
        const n = rc.who === 'leon' ? World.player : rc.who, tb = rc.table;
        n.x = tb.x + (tb.kick > 0 ? (tb.side || 1) * 2 : 0); n.y = tb.y + 10;
      }
      const lead = Math.max(...racers.map(rc => rc.table.y));
      if (stopAt !== undefined && lead >= stopAt) break;
      if (racers.some(rc => rc.table.y >= R.y1 - 0.5)) break;
      yield { wait: 0 };
    }
    r.done = true;
    return r.t;
  };

  L2.drawRaceUI = (ctx, r) => {
    if (!r || r.done) return;
    panel(ctx, W / 2 - 70, 46, 140, 34, '#ffe6a8');
    if (r.count > 0) text(ctx, `${r.count} ...`, W / 2, 70, 20, '#c8463a', 'center', 700);
    else text(ctx, `Zeit: ${r.t.toFixed(1).replace('.', ',')} s`, W / 2, 69, 17, '#3b2416', 'center', 700);
    if (Game.state.raceLeon && r.count === 0) {
      const blink = Math.floor(Game.t * 6) % 2 === 0;
      keyCap(ctx, W / 2 - 34, H - 40, '◀', r.last !== 'left' && blink);
      keyCap(ctx, W / 2 + 8, H - 40, '▶', r.last !== 'right' && blink);
      if (r.hint > 0) text(ctx, 'Abwechselnd drücken!', W / 2, H - 46, 12, '#ffffff', 'center', 700);
    }
  };

  // ---------------------------------------------------------------- Kniewippen im Kreis
  // Everybody bends the knees slightly on every beat; Leon has to hit the beat with ENTER.
  L2.kneeCircle = function* (people) {
    const st = Game.state, pl = World.player, bpm = 100, warm = 4, beats = 16;
    const g = st.knee = { warm, beats, bt: 60 / bpm, hits: 0, judged: [], fb: null, leonDip: 0, now: 0 };
    Sound.duck(true);
    const t0 = Sound.playBeat(bpm, warm + beats);
    const audio = !!Sound.ctx && Sound.ctx.state === 'running', g0 = Game.t + 0.4;
    const now = () => audio && Sound.ctx.state === 'running' ? Sound.ctx.currentTime - t0 : Game.t - g0;
    while (now() < (warm + beats) * g.bt + 0.35) {
      const t = now(), d = dt();
      g.now = t;
      const ph = t / g.bt, near = Math.round(ph), off = ph - near;
      const bend = near >= 0 && near < warm + beats ? Math.max(0, 1 - Math.abs(off) * 2.4) : 0;
      for (const n of people) n.dip = Math.round(bend * 3);
      if (Input.hit('ok') || Input.hit('down')) {
        g.leonDip = 0.2;
        const b = Math.round(t / g.bt);
        if (b >= warm && b < warm + beats && !g.judged[b]) {
          const err = Math.abs(t - b * g.bt);
          if (err < 0.14) { g.judged[b] = 'hit'; g.hits++; g.fb = { text: err < 0.06 ? 'Perfekt!' : 'Gut!', t: 0.5, col: '#5ccf5c' }; Sound.clap(); }
          else { g.judged[b] = 'miss'; g.fb = { text: 'Daneben!', t: 0.5, col: '#ff8a80' }; }
        }
      }
      // a beat nobody pressed for counts as missed
      const passed = Math.floor((t - 0.15) / g.bt);
      if (passed >= warm && passed < warm + beats && !g.judged[passed]) { g.judged[passed] = 'miss'; g.fb = { text: 'Verpasst!', t: 0.5, col: '#ff8a80' }; }
      g.leonDip = Math.max(0, g.leonDip - d);
      pl.dip = g.leonDip > 0 ? 3 : 0;
      if (g.fb) g.fb.t -= d;
      yield { wait: 0 };
    }
    for (const n of people) n.dip = 0;
    pl.dip = 0;
    Sound.duck(false);
    st.kneeScore = Math.max(st.kneeScore || 0, g.hits);
    g.done = true;
    return g.hits;
  };

  L2.drawKneeUI = (ctx, g) => {
    if (!g || g.done) return;
    const p = new Pix(ctx), x = W / 2 - 190, y = H - 78, w = 380, h = 64;
    panel(ctx, x, y, w, h);
    const lx0 = x + 46, ly = y + 30, speed = 130;
    p.rect(x + 16, ly - 1, w - 32, 2, '#c8a87a');
    p.ellipse(lx0, ly, 11, 11, '#7a4a24').ellipse(lx0, ly, 9, 9, '#fff6dc');
    for (let b = 0; b < g.warm + g.beats; b++) {
      const bx = lx0 + (b * g.bt - g.now) * speed;
      if (bx < x + 14 || bx > x + w - 14) continue;
      if (b < g.warm) { text(ctx, String(g.warm - b), bx, ly + 5, 13, '#9a7a4a', 'center', 700); continue; }
      const j = g.judged[b], col = j === 'hit' ? '#5ccf5c' : j === 'miss' ? '#e25a4c' : '#ffd23f';
      p.ellipse(bx, ly, 6, 6, '#3b2416').ellipse(bx, ly, 5, 5, col);
    }
    text(ctx, `Im Takt: ${g.hits} / ${g.beats}`, x + w - 16, y + 56, 12, '#5e3c22', 'right', 700);
    text(ctx, 'ENTER auf den Takt!', x + 16, y + 56, 12, '#5e3c22', 'left', 600);
    if (g.fb && g.fb.t > 0) text(ctx, g.fb.text, lx0, y - 6, 15, g.fb.col, 'center', 700);
  };

  // ---------------------------------------------------------------- Rundlauf
  // Walking round the ping pong table, never through it: tb = { x, y0, y1 } (table centre line, north and south end).
  L2.tableCorners = tb => ({ NW: [tb.x - 54, tb.y0 - 16], SW: [tb.x - 54, tb.y1 + 24], SE: [tb.x + 54, tb.y1 + 24], NE: [tb.x + 54, tb.y0 - 16] });
  const tableBox = tb => ({ x0: tb.x - 46, x1: tb.x + 46, y0: tb.y0 - 9, y1: tb.y1 + 14 });
  L2.nearTable = (tb, x, y) => { const b = tableBox(tb); return x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1; };
  // dir 1: counter-clockwise (north → west → south → east), -1: clockwise
  function tableRouteDir(tb, x0, y0, x, y, dir) {
    const C = L2.tableCorners(tb), box = tableBox(tb);
    const hits = (ax, ay, bx, by) => {
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 3));
      for (let i = 0; i <= n; i++) { if (L2.nearTable(tb, lerp(ax, bx, i / n), lerp(ay, by, i / n))) return true; }
      return false;
    };
    const order = dir > 0 ? ['NW', 'SW', 'SE', 'NE'] : ['NE', 'SE', 'SW', 'NW'];
    const first = dir > 0 ? (y0 < box.y0 ? 'NW' : y0 > box.y1 ? 'SE' : x0 < tb.x ? 'SW' : 'NE')
      : (y0 < box.y0 ? 'NE' : y0 > box.y1 ? 'SW' : x0 > tb.x ? 'SE' : 'NW');
    const pts = [];
    let k = order.indexOf(first), px = x0, py = y0;
    for (let g = 0; g < 4 && hits(px, py, x, y); g++, k++) { const c = C[order[k % 4]]; pts.push(c); [px, py] = c; }
    pts.push([x, y]);
    return pts;
  }
  // the shorter way round the table from (x0, y0) to (x, y)
  L2.tableRoute = (tb, x0, y0, x, y) => {
    const len = pts => pts.reduce(([L, ax, ay], [bx, by]) => [L + Math.hypot(bx - ax, by - ay), bx, by], [0, x0, y0])[0];
    const a = tableRouteDir(tb, x0, y0, x, y, 1), b = tableRouteDir(tb, x0, y0, x, y, -1);
    return len(a) <= len(b) ? a : b;
  };

  // tb: { x, y0, y1 } table centre line and the two ends (north y0, south y1).
  // players: [{ id, n }] where n is an NPC or World.player. Returns the winner's id.
  L2.rundlauf = function* (tb, players) {
    const st = Game.state, pl = World.player;
    const g = st.rund = { players, out: [], final: null, score: {}, ball: null, ring: null, msg: '', rally: 0, fast: false };
    const spot = side => side === 'N' ? [tb.x, tb.y0 - 16] : [tb.x, tb.y1 + 18];
    // the queues wait where the runners arrive: north queue to the right, south queue to the left
    const qSpot = (side, i) => side === 'N' ? [tb.x + 22 + i * 15, tb.y0 - 26 - i * 9] : [tb.x - 22 - i * 15, tb.y1 + 30 + i * 9];
    const q = { N: [], S: [] };
    players.forEach((pp, i) => q[i % 2 ? 'S' : 'N'].push(pp));
    // nobody ever walks through the table: paths go round its corners
    const C = L2.tableCorners(tb);
    const route = (n, x, y) => L2.tableRoute(tb, n.x, n.y, x, y);
    const place = () => {
      for (const side of ['N', 'S']) q[side].forEach((pp, i) => {
        if (pp.running) return;
        const [x, y] = i === 0 ? spot(side) : qSpot(side, i - 1);
        const n = pp.n, face = side === 'N' ? 'down' : 'up';
        if (Math.hypot(n.x - x, n.y - y) > 2) L2.walkPath(n, route(n, x, y), 120, null, face);
        else n.face = face;
      });
    };
    // after the hit: run round the table counter-clockwise to the back of the other queue
    const runOver = (pp, from) => {
      const to = from === 'N' ? 'S' : 'N';
      pp.running = true;
      L2.walkPath(pp.n, from === 'N' ? [C.NW, C.SW] : [C.SE, C.NE], 150, () => { pp.running = false; place(); });
      q[to].push(pp);
    };
    const flightTime = () => Math.max(0.5, 0.95 - g.rally * 0.025) * (g.fast ? 0.45 : 1);
    // one ball flight from side A to side B; resolves whether the receiver gets it back
    const fly = function* (from, to, receiver) {
      const [ax, ay] = spot(from), [bx, by] = spot(to), T = flightTime();
      const b = g.ball = { x: ax, y: ay, z: 12, t: 0, T, from: [ax, ay], to: [bx, by], bounced: false };
      Sound.pok(1);
      let pressed = null;
      const isLeon = receiver.n === pl && !g.fast;
      while (b.t < T + (isLeon ? 0.16 : 0)) {
        b.t += dt();
        const u = Math.min(1, b.t / T), ub = 0.6;
        b.x = lerp(ax, bx, u); b.y = lerp(ay, by, u);
        b.z = u < ub ? lerp(12, 0, u / ub) + Math.sin(Math.PI * u / ub) * 16 : lerp(0, 12, (u - ub) / (1 - ub)) + Math.sin(Math.PI * (u - ub) / (1 - ub)) * 9;
        if (!b.bounced && u >= ub) { b.bounced = true; Sound.pok(0.7); }
        if (isLeon) {
          g.ring = { x: bx, y: by - 12, r: Math.max(4, 4 + (T - b.t) * 40) };
          if (pressed === null && Input.hit('ok')) pressed = b.t - T;
        }
        yield { wait: 0 };
      }
      g.ring = null;
      if (isLeon) return pressed !== null && Math.abs(pressed) < 0.15;
      const p = g.final ? 0.74 - g.rally * 0.02 : 0.86 - g.rally * 0.02;
      return Math.random() < Math.max(0.5, p);
    };
    const miss = function* (who, to) {
      // the ball flies on past the player
      const b = g.ball, [bx, by] = spot(to), dy = to === 'N' ? -40 : 40;
      for (let t = 0; t < 0.35; t += dt()) { b.y = by + dy * (t / 0.35); b.x = bx + (Math.random() - 0.5) * 2; b.z = Math.max(0, 10 - t * 30); yield { wait: 0 }; }
      g.ball = null;
      Sound.error();
    };
    place();
    yield { until: () => players.every(pp => !pp.n.auto) };
    // ---- Rundlauf until two are left
    let server = 'N';
    while (q.N.length + q.S.length > 2) {
      g.rally = 0;
      let from = q[server].length >= q[server === 'N' ? 'S' : 'N'].length ? server : (server === 'N' ? 'S' : 'N');
      if (q[from].length < 2) from = from === 'N' ? 'S' : 'N';
      g.msg = `${NAMES[q[from][0].id] || 'Leon'} schlägt auf.`;
      yield { wait: g.fast ? 0.2 : 0.6 };
      for (;;) {
        const to = from === 'N' ? 'S' : 'N';
        const hitter = q[from].shift();
        runOver(hitter, from);
        place();
        const receiver = q[to][0];
        g.msg = receiver.n === pl && !g.fast ? 'Du bist dran!' : '';
        const ok = yield* fly(from, to, receiver);
        if (!ok) {
          yield* miss(receiver, to);
          q[to].shift();
          g.out.push(receiver.id);
          const line = receiver.n === pl ? 'Raus!' : TEXT2.outLines[Math.floor(Math.random() * TEXT2.outLines.length)];
          World.puff(receiver.n.x, receiver.n.y - 72, 'text', { text: receiver.n === pl ? 'RAUS!' : 'RAUS!', vy: -12, life: 1.2, col: '#ff8a80' });
          g.msg = `${NAMES[receiver.id] || 'Leon'}: „${line}“`;
          receiver.running = true;
          const k = g.out.length - 1;
          const [ox, oy] = [tb.x - 86 - (k % 2) * 18, tb.y0 + 14 + Math.floor(k / 2) * 24];
          L2.walkPath(receiver.n, route(receiver.n, ox, oy), 120, () => { receiver.n.face = 'right'; }, 'right');
          if (receiver.n === pl) { g.leonOut = true; g.fast = true; yield { wait: 0.8 }; yield { say: TEXT2.leonOut }; }
          server = to;
          place();
          yield { wait: g.fast ? 0.3 : 1.0 };
          break;
        }
        g.rally++;
        from = to;
      }
    }
    // ---- the final: one against one, first to three, nobody runs any more
    const fin = [...q.N, ...q.S];
    g.final = fin.map(pp => pp.id);
    fin.forEach(pp => { g.score[pp.id] = 0; });
    const sides = { N: fin[0], S: fin[1] };
    q.N = [fin[0]]; q.S = [fin[1]];
    place();
    yield { until: () => fin.every(pp => !pp.n.auto) };
    g.msg = TEXT2.finalInfo.replace('{a}', NAMES[fin[0].id] || 'Leon').replace('{b}', NAMES[fin[1].id] || 'Leon');
    yield { wait: g.fast ? 0.6 : 1.4 };
    let serve = 'N';
    while (Math.max(...fin.map(pp => g.score[pp.id])) < 3) {
      g.rally = 0;
      let from = serve;
      for (;;) {
        const to = from === 'N' ? 'S' : 'N', receiver = sides[to];
        g.msg = receiver.n === pl && !g.fast ? 'Du bist dran!' : `${NAMES[fin[0].id] || 'Leon'} ${g.score[fin[0].id]} : ${g.score[fin[1].id]} ${NAMES[fin[1].id] || 'Leon'}`;
        const ok = yield* fly(from, to, receiver);
        if (!ok) {
          yield* miss(receiver, to);
          g.score[sides[from].id]++;
          World.puff(sides[from].n.x, sides[from].n.y - 72, 'text', { text: 'PUNKT!', vy: -12, life: 1, col: '#9fe89f' });
          Sound.tock(0.12);
          break;
        }
        g.rally++;
        from = to;
      }
      serve = serve === 'N' ? 'S' : 'N';
      yield { wait: g.fast ? 0.3 : 0.8 };
    }
    const winner = fin.find(pp => g.score[pp.id] >= 3);
    g.winner = winner.id;
    g.msg = '';
    g.done = true;
    return winner.id;
  };

  L2.drawRundUI = (ctx, g) => {
    if (!g || g.done) return;
    const x = W - 150, y = 46, h = 24 + g.players.length * 15;
    panel(ctx, x, y, 140, h);
    text(ctx, g.final ? 'Finale' : 'Rundlauf', x + 70, y + 20, 13, '#5e3c22', 'center', 700);
    g.players.forEach((pp, i) => {
      const out = g.out.includes(pp.id), ry = y + 34 + i * 15, name = NAMES[pp.id] || 'Leon';
      text(ctx, name, x + 16, ry, 12, out ? '#b8a27a' : '#3b2416', 'left', 600);
      if (out) { ctx.fillStyle = '#c8463a'; ctx.fillRect(x + 14, ry - 5, ctx.measureText(name).width + 4, 2); }
      if (g.final && g.final.includes(pp.id)) text(ctx, String(g.score[pp.id]), x + 124, ry, 12, '#c8463a', 'right', 700);
    });
    if (g.msg) {
      ctx.font = `600 13px ${FONT_UI}`;
      const mw = Math.min(W - 40, ctx.measureText(g.msg).width + 30);
      panel(ctx, W / 2 - mw / 2, H - 44, mw, 34);
      text(ctx, g.msg, W / 2, H - 22, 13, '#3b2416', 'center', 600);
    }
  };

  // ball and timing ring, drawn in the world (call from the scene's drawOver)
  L2.drawRundWorld = (ctx, g) => {
    if (!g) return;
    const p = new Pix(ctx), b = g.ball;
    if (b) {
      p.rect(Math.round(b.x) - 2, Math.round(b.y) - 1, 4, 2, 'rgba(0,0,0,0.3)');
      const bx = Math.round(b.x), by = Math.round(b.y - b.z - 4);
      p.rect(bx - 2, by - 2, 4, 4, '#cfe04a').dot(bx - 1, by - 1, '#f4ffa8').rect(bx - 2, by + 1, 4, 1, '#9ab02a');
    }
    if (g.ring) {
      ctx.strokeStyle = g.ring.r < 9 ? '#5ccf5c' : '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(g.ring.x, g.ring.y, g.ring.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(g.ring.x, g.ring.y, 6, 0, Math.PI * 2); ctx.stroke();
    }
  };

  // ---------------------------------------------------------------- Klettern
  // Leon pulls himself up the concrete struts of the gym wall with alternating ◀ ▶.
  L2.climb = function* (height) {
    const st = Game.state, pl = World.player;
    const c = st.climb = { h: 0, target: 0, last: null, hint: 0, done: false };
    pl.face = 'up';
    while (c.h < height) {
      const d = dt();
      const k = Input.hit('left') ? 'left' : Input.hit('right') ? 'right' : null;
      if (k) {
        if (k !== c.last) { c.target = Math.min(height, c.target + 5); Sound.tock(0.06); }
        else { c.target = Math.max(0, c.target - 4); c.hint = 0.9; Sound.scrape(); }
        c.last = k;
      }
      c.h += (c.target - c.h) * Math.min(1, d * 14);
      if (Math.abs(c.target - c.h) < 0.3) c.h = c.target;
      pl.lift = c.h;
      pl.walkT += d * (Math.abs(c.target - c.h) > 0.5 ? 1 : 0);
      pl.moving = Math.abs(c.target - c.h) > 0.5;
      c.hint = Math.max(0, c.hint - d);
      yield { wait: 0 };
    }
    pl.moving = false;
    c.done = true;
  };

  L2.drawClimbUI = (ctx, c, height) => {
    if (!c || c.done) return;
    const blink = Math.floor(Game.t * 6) % 2 === 0;
    keyCap(ctx, W / 2 - 34, H - 40, '◀', c.last !== 'left' && blink);
    keyCap(ctx, W / 2 + 8, H - 40, '▶', c.last !== 'right' && blink);
    if (c.hint > 0) Game.text(ctx, 'Abwechselnd drücken!', W / 2, H - 46, 12, '#ffffff', 'center', 700);
    const p = new Pix(ctx), x = W - 40, y = 60, h = 140;
    panel(ctx, x - 12, y - 12, 34, h + 24);
    p.rect(x, y, 10, h, '#e8dcc0').rect(x, y + h - (c.h / height) * h, 10, (c.h / height) * h, '#7ccf7c');
  };

  // ---------------------------------------------------------------- Durchatmen (nach Kavitas Tritt)
  L2.recover = function* () {
    const st = Game.state, pl = World.player;
    const r = st.recover = { v: 0, done: false };
    while (r.v < 1) {
      const d = dt();
      r.v += d * 0.12;
      if (Input.hit('ok')) { r.v += 0.09; World.puff(pl.x + 8, pl.y - 40, 'dust', { vy: -12, life: 0.5 }); }
      pl.dip = Math.round(6 * (1 - r.v));
      yield { wait: 0 };
    }
    pl.dip = 0;
    r.done = true;
  };

  L2.drawRecoverUI = (ctx, r) => {
    if (!r || r.done) return;
    const p = new Pix(ctx), x = W / 2 - 150, y = H - 64;
    panel(ctx, x, y, 300, 52);
    Game.text(ctx, TEXT2.recover, W / 2, y + 22, 12, '#3b2416', 'center', 600);
    p.rect(x + 20, y + 30, 260, 10, '#e8dcc0').rect(x + 20, y + 30, 260 * Math.min(1, r.v), 10, '#7ccf7c');
  };
})();
