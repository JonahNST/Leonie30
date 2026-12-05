'use strict';
// Level 3 – Universität Duisburg-Essen, part 2: the mini-games.
// A mini-game is an object { kind, done, result, update(dt), draw(ctx) }. The flow scripts run it with
// `const r = yield* L3.play(game)`; every scene calls L3.updateMini(dt) and L3.drawMini(ctx).
const L3 = {};

(() => {
  const text = (...a) => Game.text(...a);
  const panel = (ctx, x, y, w, h, c) => Game.panel(ctx, x, y, w, h, c || '#fff2cf');
  const free = () => Game.mode === 'script';            // no input while a dialog box is open
  const hit = k => free() && Input.hit(k);
  const held = k => free() && !!Input.down[k];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const blink = (t, f = 3) => Math.floor(t * f) % 2 === 0;

  L3.mg = null;
  L3.play = function* (mg) {
    L3.mg = mg;
    yield { until: () => mg.done };
    L3.mg = null;
    return mg.result;
  };
  L3.updateMini = dt => { if (L3.mg && !L3.mg.done) L3.mg.update(dt); };
  L3.drawMini = ctx => { if (L3.mg) L3.mg.draw(ctx); };

  // a little message line at the bottom of a mini-game ("Richtig!", hints ...)
  const say = (g, str, col = '#3b2416', t = 2) => { g.msg = { str, col, t }; };
  const tickMsg = (g, dt) => { if (g.msg && (g.msg.t -= dt) <= 0) g.msg = null; };
  const drawMsg = (ctx, g, y) => { if (g.msg) text(ctx, g.msg.str, W / 2, y, 15, g.msg.col, 'center', 700); };
  const help = (ctx, str, y = H - 8) => { ctx.fillStyle = 'rgba(30,18,10,0.7)'; ctx.fillRect(0, y - 13, W, 18); text(ctx, str, W / 2, y, 11, '#fff2cf', 'center', 600); };

  // ================================================================== 1. "Wer wird Hebelionär?"
  // Q = { q, a: [A, B, C, D], right, audience: [%], phone: lines }
  const hexPath = (ctx, x, y, w, h) => {
    const k = h / 2;
    ctx.beginPath();
    ctx.moveTo(x, y + k); ctx.lineTo(x + k, y); ctx.lineTo(x + w - k, y); ctx.lineTo(x + w, y + k); ctx.lineTo(x + w - k, y + h); ctx.lineTo(x + k, y + h);
    ctx.closePath();
  };
  const hexBox = (ctx, x, y, w, h, fill, stroke = '#d8b450') => {
    ctx.strokeStyle = stroke; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 30, y + h / 2); ctx.lineTo(x, y + h / 2); ctx.moveTo(x + w, y + h / 2); ctx.lineTo(x + w + 30, y + h / 2); ctx.stroke();
    hexPath(ctx, x, y, w, h); ctx.fillStyle = fill; ctx.fill(); ctx.stroke();
  };

  L3.quiz = Q => ({
    kind: 'quiz', t: 0, sel: 0, row: 'a', jsel: 0, armed: -1, lock: -1, lockT: 0, out: [], used: {}, tries: 0, rev: null, bars: null, done: false,
    update(dt) {
      this.t += dt; tickMsg(this, dt);
      if (this.rev) {
        this.rev.t += dt;
        if (this.rev.t > 2.3) {
          if (this.rev.ok) { this.done = true; this.result = { tries: this.tries, jokers: Object.keys(this.used).length }; return; }
          this.out.push(this.rev.i); this.rev = null; this.lock = -1; this.armed = -1;
          this.sel = [0, 1, 2, 3].find(i => !this.out.includes(i));
          Game.say(Q.wrong);
        }
        return;
      }
      if (this.lock >= 0) {
        this.lockT += dt;
        if (this.lockT > 1.8) {
          const ok = this.lock === Q.right;
          this.rev = { i: this.lock, ok, t: 0 };
          if (ok) Sound.success(); else { Sound.error(); this.tries++; }
        }
        return;
      }
      const okAns = i => !this.out.includes(i);
      if (this.row === 'a') {
        const move = (to) => { if (to >= 0 && to < 4 && okAns(to)) { this.sel = to; this.armed = -1; Sound.click(); } };
        if (hit('left')) move(this.sel % 2 ? this.sel - 1 : this.sel);
        if (hit('right')) move(this.sel % 2 ? this.sel : this.sel + 1);
        if (hit('down')) move(this.sel < 2 ? this.sel + 2 : this.sel);
        if (hit('up')) { if (this.sel >= 2) move(this.sel - 2); else { this.row = 'j'; this.armed = -1; Sound.click(); } }
        if (hit('ok')) {
          if (this.armed === this.sel) { this.lock = this.sel; this.lockT = 0; Sound.tone(220, 0.6, { type: 'triangle', vol: 0.12 }); }
          else { this.armed = this.sel; Sound.select(); }
        }
      } else {
        if (hit('left')) { this.jsel = (this.jsel + 2) % 3; Sound.click(); }
        if (hit('right')) { this.jsel = (this.jsel + 1) % 3; Sound.click(); }
        if (hit('down')) { this.row = 'a'; Sound.click(); }
        if (hit('ok')) {
          const j = ['5050', 'pub', 'tel'][this.jsel];
          if (this.used[j]) { Sound.error(); return; }
          this.used[j] = true; Sound.sparkle();
          if (j === '5050') {
            const wrong = shuffle([0, 1, 2, 3].filter(i => i !== Q.right && !this.out.includes(i)));
            this.out.push(...wrong.slice(0, Math.max(0, wrong.length - 1)));
          } else if (j === 'pub') this.bars = Q.audience;
          else Game.say(Q.phone);
          this.row = 'a';
          if (this.out.includes(this.sel)) this.sel = Q.right;
        }
      }
    },
    draw(ctx) {
      const y0 = 150;
      const g = ctx.createLinearGradient(0, y0, 0, H);
      g.addColorStop(0, 'rgba(8,10,40,0.92)'); g.addColorStop(1, 'rgba(20,24,80,0.96)');
      ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0);
      ctx.fillStyle = '#d8b450'; ctx.fillRect(0, y0, W, 2);
      text(ctx, 'WER WIRD HEBELIONÄR?', 20, y0 + 20, 14, '#ffd86a', 'left', 700);
      // jokers
      ['50:50', 'PUBLIKUM', 'TELEFON'].forEach((lb, i) => {
        const x = 360 + i * 94, y = y0 + 6, used = Object.values(this.used).length && this.used[['5050', 'pub', 'tel'][i]];
        const sel = this.row === 'j' && this.jsel === i;
        ctx.fillStyle = used ? 'rgba(60,60,80,0.9)' : sel ? '#e8902a' : '#1e2a7a';
        ctx.beginPath(); ctx.ellipse(x + 40, y + 11, 42, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#d8b450'; ctx.lineWidth = 1.5; ctx.stroke();
        text(ctx, lb, x + 40, y + 15, 10, used ? '#8a8aa0' : '#ffffff', 'center', 700);
        if (used) { ctx.strokeStyle = '#e25a4c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 6, y + 18); ctx.lineTo(x + 74, y + 4); ctx.stroke(); }
      });
      // question
      hexBox(ctx, 46, y0 + 34, W - 92, 50, '#101a5a');
      const ql = Game.wrap(ctx, Q.q, W - 150, 13);
      ql.forEach((ln, i) => text(ctx, ln, W / 2, y0 + 55 + i * 15 - (ql.length - 1) * 7, 13, '#ffffff', 'center', 600));
      // answers
      Q.a.forEach((a, i) => {
        const x = i % 2 ? 336 : 46, y = y0 + 100 + Math.floor(i / 2) * 44, w = 266, h = 34;
        let fill = '#101a5a';
        if (this.out.includes(i)) fill = '#2a2a3a';
        else if (this.rev && this.rev.i === i) fill = this.rev.ok ? (blink(this.rev.t, 6) ? '#3aa84a' : '#2a7a3a') : '#c8302a';
        else if (this.lock === i) fill = '#e8902a';
        else if (this.armed === i) fill = blink(this.t, 4) ? '#e8902a' : '#a8601a';
        else if (this.row === 'a' && this.sel === i) fill = '#2a3aa8';
        hexBox(ctx, x, y, w, h, fill);
        if (!this.out.includes(i)) {
          text(ctx, 'ABCD'[i] + ':', x + 22, y + 22, 13, '#ffd86a', 'left', 700);
          const ls = Game.wrap(ctx, a, w - 70, 11);
          ls.forEach((ln, k) => text(ctx, ln, x + 42, y + 21 + k * 12 - (ls.length - 1) * 6, 11, '#ffffff', 'left', 600));
        }
        if (this.bars) {
          const bh = Math.round(this.bars[i] * 0.3);
          ctx.fillStyle = '#ffd86a'; ctx.fillRect(x + w - 40, y + 30 - bh, 10, bh);
          text(ctx, this.bars[i] + '%', x + w - 46, y + 29, 9, '#ffd86a', 'right', 600);
        }
      });
      let hint = '←→↑↓: wählen · ENTER: einloggen';
      if (this.armed >= 0 && this.lock < 0) hint = 'Ist das Ihre endgültige Antwort?  ENTER: ja · Pfeile: ändern';
      if (this.row === 'j') hint = '←→: Joker wählen · ENTER: Joker ziehen · ↓: zurück';
      if (this.lock >= 0 && !this.rev) hint = '...';
      help(ctx, hint);
    },
  });

  // ================================================================== 2. Chemiepraktikum
  const bench = (ctx, title) => {
    panel(ctx, 70, 30, W - 140, 300, '#eef2ee');
    text(ctx, title, W / 2, 58, 17, '#24305e', 'center', 700);
    ctx.fillStyle = '#2a2a30'; ctx.fillRect(84, 292, W - 168, 10);
    ctx.fillStyle = '#4a4a52'; ctx.fillRect(84, 292, W - 168, 2);
  };

  // ---- Titration: hold ENTER until the solution just turns pale pink
  L3.titration = () => ({
    kind: 'titr', t: 0, v: 0, ve: 8.6 + Math.random() * 4, acc: 0, holdT: 0, drops: [], flash: 0, tries: 0, res: null, done: false,
    update(dt) {
      this.t += dt; tickMsg(this, dt);
      for (const d of this.drops) d.y += dt * 160;
      const land = this.drops.filter(d => d.y > 214);
      if (land.length) {
        this.drops = this.drops.filter(d => d.y <= 214);
        for (let i = 0; i < land.length; i++) { this.v += 0.05; Sound.tone(1800 + Math.random() * 300, 0.02, { type: 'sine', vol: 0.03 }); }
        const d = this.v - this.ve;
        this.flash = d < -2 ? 0.25 : d < 0 ? 0.25 + (2 + d) * 0.6 : 0;
      }
      this.flash = Math.max(0, this.flash - dt);
      if (this.res) {
        this.res.t += dt;
        if (this.res.t > 2.4) {
          if (this.res.ok || this.tries >= 2) { this.done = true; this.result = { ok: this.res.ok, tries: this.tries }; }
          else { this.res = null; this.v = 0; this.ve = 8.6 + Math.random() * 4; }
        }
        return;
      }
      if (held('ok')) {
        this.holdT += dt;
        this.acc += dt * (this.holdT > 0.9 ? 9 : 2.2);
        while (this.acc >= 1) { this.acc--; this.drops.push({ y: 150 }); }
      } else { this.holdT = 0; this.acc = Math.min(this.acc, 0.8); }
      if (hit('down') && !this.drops.length) {
        const d = this.v - this.ve;
        if (d < 0) { say(this, 'Noch farblos – da fehlt noch Lauge.', '#7a4a24'); Sound.error(); }
        else if (d <= 0.25) { this.res = { ok: true, t: 0 }; say(this, 'Zartrosa – perfekt titriert!', '#2a7a3a', 3); Sound.success(); }
        else { this.tries++; this.res = { ok: false, t: 0 }; say(this, this.tries >= 2 ? 'Pink wie ein Flamingo ... na ja, Protokoll schönschreiben!' : 'Pink wie ein Flamingo! Übertitriert – nochmal.', '#c8302a', 3); Sound.error(); }
      }
    },
    draw(ctx) {
      bench(ctx, 'Versuch 1: Säure-Base-Titration');
      const p = new Pix(ctx), bx = 300;
      // stand and burette with scale
      p.rect(bx - 60, 100, 4, 192, '#6a6a72').rect(bx - 80, 286, 60, 6, '#5a5a62').rect(bx - 58, 112, 50, 3, '#6a6a72');
      p.rect(bx - 4, 70, 10, 76, '#dfe8ee').frame(bx - 5, 69, 12, 78, '#8a98a4');
      const lvl = 72 + Math.min(70, this.v * 2.6);
      p.rect(bx - 4, lvl, 10, 146 - lvl, '#cfe0f4');
      for (let k = 0; k <= 25; k++) p.rect(bx + 6, 72 + k * 2.8, k % 5 ? 2 : 4, 1, '#4a5a6a');
      p.rect(bx - 1, 146, 4, 8, '#8a98a4').rect(bx - 7, 148, 16, 3, held('ok') ? '#e8902a' : '#3a4a8a');
      for (const d of this.drops) p.rect(bx, d.y, 2, 3, '#bfe4ff');
      // Erlenmeyer flask with the indicator colour
      const d = this.v - this.ve;
      let col = 'rgba(225,235,245,0.9)';
      if (d >= 0 && d <= 0.25) col = '#f8c8dc';
      else if (d > 0.25) col = d > 1.5 ? '#c8287a' : '#e8509a';
      const fl = [[bx - 14, 214], [bx + 16, 214], [bx + 44, 284], [bx - 42, 284]];
      p.poly(fl, col);
      if (this.flash > 0) { ctx.globalAlpha = Math.min(1, this.flash); p.ellipse(bx + 1, 250, 10, 5, '#f4a0c8'); ctx.globalAlpha = 1; }
      p.poly([[bx - 8, 178], [bx + 10, 178], [bx + 10, 214], [bx - 8, 214]], 'rgba(225,235,245,0.6)');
      ctx.strokeStyle = '#8a98a4'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx - 8, 178); ctx.lineTo(bx - 8, 210); ctx.lineTo(bx - 44, 286); ctx.lineTo(bx + 46, 286); ctx.lineTo(bx + 10, 210); ctx.lineTo(bx + 10, 178); ctx.stroke();
      // readout and notes
      panel(ctx, 380, 90, 170, 90, '#fffaf0');
      text(ctx, 'Verbrauch NaOH', 465, 114, 12, '#5e3c22', 'center', 700);
      text(ctx, this.v.toFixed(2).replace('.', ',') + ' mL', 465, 142, 22, '#24305e', 'center', 700);
      text(ctx, 'Indikator: Phenolphthalein', 465, 166, 10, '#7a5a3a', 'center');
      text(ctx, 'Ziel: gerade eben zartrosa.', 465, 206, 11, '#5e3c22', 'center', 600);
      text(ctx, 'Wird das Rosa langsamer weg,', 465, 222, 10, '#7a5a3a', 'center');
      text(ctx, 'bist du fast da!', 465, 235, 10, '#7a5a3a', 'center');
      drawMsg(ctx, this, 318);
      help(ctx, 'ENTER halten: Lauge tropft (lange halten = Strahl) · ↓: fertig titriert');
    },
  });

  // ---- Flammenfärbung: which salt colours the flame like that?
  const SALTS = [['Natrium', '#ffb22a', '#ffe08a'], ['Kupfer', '#2ad870', '#a8f4c0'], ['Lithium', '#e8203a', '#ff8a9a'], ['Kalium', '#a878f0', '#e0c8ff'], ['Calcium', '#ff6a2a', '#ffb08a']];
  L3.flametest = () => {
    const rounds = shuffle(SALTS.slice()).slice(0, 3);
    return {
      kind: 'flame', t: 0, r: 0, rounds, sel: 0, opts: null, score: 0, res: null, done: false,
      setup() {
        const right = this.rounds[this.r];
        this.opts = shuffle([right, ...shuffle(SALTS.filter(s => s !== right)).slice(0, 2)]);
        this.sel = 0; this.res = null; this.inT = 0;
      },
      update(dt) {
        this.t += dt; tickMsg(this, dt);
        if (!this.opts) this.setup();
        this.inT += dt;
        if (this.res) {
          this.res.t += dt;
          if (this.res.t > 1.8) { this.r++; if (this.r >= 3) { this.done = true; this.result = { score: this.score }; } else this.setup(); }
          return;
        }
        if (this.inT < 0.8) return;
        if (hit('left')) { this.sel = (this.sel + 2) % 3; Sound.click(); }
        if (hit('right')) { this.sel = (this.sel + 1) % 3; Sound.click(); }
        if (hit('ok')) {
          const ok = this.opts[this.sel] === this.rounds[this.r];
          if (ok) { this.score++; Sound.success(); say(this, 'Richtig: ' + this.rounds[this.r][0] + '!', '#2a7a3a'); }
          else { Sound.error(); say(this, 'Nee – das war ' + this.rounds[this.r][0] + '.', '#c8302a'); }
          this.res = { t: 0, ok };
        }
      },
      draw(ctx) {
        bench(ctx, `Versuch 2: Flammenfärbung (${Math.min(3, this.r + 1)}/3)`);
        if (!this.opts) return;
        const p = new Pix(ctx), cx = 250, salt = this.rounds[this.r], inn = Math.min(1, this.inT / 0.8);
        // Bunsen burner
        p.rect(cx - 18, 278, 36, 14, '#3a3a42').rect(cx - 6, 220, 12, 60, '#8a8a92').rect(cx - 6, 220, 3, 60, '#aaaab2').rect(cx - 10, 254, 20, 6, '#5a5a62');
        // flame: blue core plus the salt colour
        const fl = Math.sin(this.t * 18) * 2, fh = 70 + fl;
        ctx.globalAlpha = 0.85;
        p.ellipse(cx, 218 - fh / 2, 12, fh / 2, inn > 0.5 ? salt[1] : '#6a9aff');
        p.ellipse(cx, 214 - fh / 3, 7, fh / 3, inn > 0.5 ? salt[2] : '#a8c8ff');
        p.ellipse(cx, 214, 5, 8, '#4a6aff');
        ctx.globalAlpha = 1;
        // magnesia stick with the sample coming in from the right
        const sx = cx + 90 - inn * 84;
        p.rect(sx, 186, 110, 3, '#e8e8e0').rect(sx - 4, 184, 6, 7, '#f4f4ec');
        // options
        this.opts.forEach((o, i) => {
          const x = 380, y = 110 + i * 46, sel = i === this.sel;
          let c = sel ? '#ffe0a0' : '#fff6dc';
          if (this.res && o === salt) c = '#a8e8a8';
          else if (this.res && sel && !this.res.ok) c = '#f4a0a0';
          panel(ctx, x, y, 170, 38, c);
          text(ctx, (sel ? '▶ ' : '') + o[0], x + 85, y + 25, 15, '#3b2416', 'center', 700);
        });
        drawMsg(ctx, this, 318);
        help(ctx, '←→: Element wählen · ENTER: tippen');
      },
    };
  };

  // ---- Destillation: keep the head temperature between 76 and 80 °C
  L3.destill = () => ({
    kind: 'dest', t: 0, T: 24, vT: 0, prog: 0, hot: 0, done: false,
    update(dt) {
      this.t += dt; tickMsg(this, dt);
      if (this.prog >= 1) { this.endT = (this.endT || 0) + dt; if (this.endT > 1.6) { this.done = true; this.result = { hot: this.hot }; } return; }
      const heat = held('ok');
      this.vT += ((heat ? 11 : -7) + (Math.random() - 0.5) * 18) * dt;
      this.vT = clamp(this.vT * (1 - dt * 0.9), -9, 12);
      this.T = clamp(this.T + this.vT * dt * 2.2, 20, 99);
      if (this.T >= 76 && this.T <= 80) this.prog = Math.min(1, this.prog + dt / 7);
      if (this.T > 86) {
        this.prog = Math.max(0, this.prog - dt * 0.08);
        if (!this.bump) { this.bump = true; this.hot++; say(this, 'Siedeverzug! Zu heiß – Hitze runter!', '#c8302a'); Sound.alarm(); }
      } else if (this.T < 84) this.bump = false;
      if (this.prog >= 1) { say(this, 'Reines Ethanol im Kolben. Destillation geschafft!', '#2a7a3a', 3); Sound.success(); }
    },
    draw(ctx) {
      bench(ctx, 'Versuch 3: Destillation');
      const p = new Pix(ctx), shake = this.T > 86 ? Math.round(Math.sin(this.t * 40) * 1.5) : 0;
      // heating mantle and round-bottom flask
      const glow = clamp((this.T - 20) / 70, 0, 1);
      p.ellipse(190, 266, 40, 16, '#5a4a42').rect(150, 262, 80, 26, '#4a3a32');
      p.ellipse(190, 262, 30, 8, `rgb(${120 + Math.round(glow * 135)},${60 + Math.round(glow * 40)},40)`);
      p.ellipse(190 + shake, 236, 28, 26, 'rgba(220,232,240,0.85)').ellipse(190 + shake, 246, 24, 14, '#e8d8a0');
      if (this.T > 70) for (let i = 0; i < 4; i++) p.dot(178 + shake + ((this.t * 30 + i * 13) % 24), 250 - ((this.t * 40 + i * 9) % 14), '#ffffff');
      p.rect(184 + shake, 172, 12, 40, 'rgba(220,232,240,0.9)');
      // thermometer
      p.rect(205, 120, 6, 60, '#f4f4f4').frame(204, 119, 8, 62, '#8a98a4');
      const th = Math.round((this.T - 20) / 80 * 56);
      p.rect(207, 178 - th, 2, th, '#d8302a').ellipse(208, 180, 3, 3, '#d8302a');
      // condenser (diagonal) and receiver
      ctx.strokeStyle = 'rgba(160,190,210,0.95)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(196, 176); ctx.lineTo(330, 226); ctx.stroke();
      ctx.strokeStyle = 'rgba(120,170,220,0.7)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(200, 177); ctx.lineTo(326, 224); ctx.stroke();
      if (this.T >= 76 && this.T <= 80 && Math.floor(this.t * 4) % 2) p.rect(330, 232, 2, 4, '#bfe4ff');
      p.poly([[318, 244], [346, 244], [358, 286], [306, 286]], 'rgba(220,232,240,0.85)');
      const fill = Math.round(this.prog * 34);
      p.poly([[352 - fill * 0.2, 286 - fill], [312 + fill * 0.2, 286 - fill], [306, 286], [358, 286]], '#cfe8ff');
      // temperature gauge
      panel(ctx, 400, 92, 150, 186, '#fffaf0');
      text(ctx, 'Kopftemperatur', 475, 114, 12, '#5e3c22', 'center', 700);
      text(ctx, this.T.toFixed(1).replace('.', ',') + ' °C', 475, 144, 22, this.T > 86 ? '#c8302a' : this.T >= 76 && this.T <= 80 ? '#2a7a3a' : '#24305e', 'center', 700);
      ctx.fillStyle = '#e8dcc8'; ctx.fillRect(420, 160, 110, 14);
      ctx.fillStyle = 'rgba(60,170,80,0.6)'; ctx.fillRect(420 + (76 - 20) / 80 * 110, 160, 4 / 80 * 110, 14);
      ctx.fillStyle = '#d8302a'; ctx.fillRect(420 + clamp((this.T - 20) / 80, 0, 1) * 110 - 1, 157, 3, 20);
      text(ctx, 'Ziel: 76–80 °C', 475, 192, 11, '#5e3c22', 'center', 600);
      text(ctx, 'Destillat', 475, 220, 12, '#5e3c22', 'center', 700);
      ctx.fillStyle = '#e8dcc8'; ctx.fillRect(420, 228, 110, 12);
      ctx.fillStyle = '#5aa0e2'; ctx.fillRect(420, 228, 110 * this.prog, 12);
      text(ctx, Math.round(this.prog * 100) + ' %', 475, 260, 13, '#24305e', 'center', 700);
      drawMsg(ctx, this, 318);
      help(ctx, 'ENTER halten: heizen · loslassen: abkühlen lassen · halte 76–80 °C');
    },
  });

  // ================================================================== 3. Beerpong 2 gegen 2
  // Seen from Leon's end of the table. Our six cups are in front, Kadir's and Tom's at the far end.
  const FAR = [[0, 0], [-1, 1], [1, 1], [-2, 2], [0, 2], [2, 2]];
  const cupFar = ([c, r]) => ({ x: W / 2 + c * 13, y: 112 - r * 9, r: 8 });
  const cupNear = ([c, r]) => ({ x: W / 2 + c * 22, y: 262 + r * 14, r: 13 });
  L3.beerpong = () => ({
    kind: 'pong', t: 0, turn: 0, phase: 'aim', ax: 0, pw: 0, far: FAR.map(c => ({ ...cupFar(c), on: true })), near: FAR.map(c => ({ ...cupNear(c), on: true })),
    ball: null, hits: 0, throws: 0, wait: 0, done: false,
    who() { return ['leon', 'jonah', 'kadir', 'tom'][this.turn % 4]; },
    nextTurn() {
      this.turn++; this.phase = 'aim'; this.t0 = this.t; this.wait = 0.9;
      if (!this.far.some(c => c.on) || !this.near.some(c => c.on)) { this.phase = 'end'; this.wait = 2.6; }
    },
    throwAt(tx, ty, toFar, cup) {
      const sx = toFar ? W / 2 + (this.who() === 'jonah' ? 40 : -10) : W / 2 + (this.who() === 'tom' ? 30 : -30);
      const sy = toFar ? 350 : 70;
      this.ball = { sx, sy, tx, ty, t: 0, dur: toFar ? 0.95 : 0.85, toFar, cup };
      Sound.whoosh();
    },
    update(dt) {
      this.t += dt;
      if (this.wait > 0) { this.wait -= dt; if (this.phase === 'end' && this.wait <= 0) { this.done = true; this.result = { win: !this.far.some(c => c.on), hits: this.hits, throws: this.throws }; } return; }
      if (this.ball) {
        const b = this.ball;
        b.t += dt / b.dur;
        if (b.t >= 1) {
          if (b.cup) { b.cup.on = false; b.cup.splash = 1; Sound.pok(1.2); Sound.cheer && Sound.cheer(); if (b.toFar && this.who() === 'leon') this.hits++; }
          else Sound.tock(0.1);
          this.ball = null; this.nextTurn();
        }
        return;
      }
      const who = this.who();
      if (who === 'leon') {
        if (this.phase === 'aim') {
          this.ax = Math.sin((this.t - (this.t0 || 0)) * 2.6) * 46;
          if (hit('ok')) { this.phase = 'power'; this.pt0 = this.t; Sound.click(); }
        } else if (this.phase === 'power') {
          this.pw = (Math.sin((this.t - this.pt0) * 3.1 - Math.PI / 2) + 1) / 2;
          if (hit('ok')) {
            this.throws++;
            const tx = W / 2 + this.ax, ty = 196 - this.pw * 130;
            const cup = this.far.find(c => c.on && Math.hypot(c.x - tx, (c.y - ty) * 1.5) < c.r + 2);
            this.throwAt(tx, ty, true, cup || null);
          }
        }
        return;
      }
      // the others throw by themselves; Kadir and Tom miss a bit more when they are far ahead
      const toFar = who === 'jonah', cups = (toFar ? this.far : this.near).filter(c => c.on);
      const lead = this.far.filter(c => c.on).length - this.near.filter(c => c.on).length;
      const p = toFar ? 0.42 : clamp(0.36 - lead * 0.05, 0.18, 0.45);
      if (Math.random() < p && cups.length) { const c = cups[Math.floor(Math.random() * cups.length)]; this.throwAt(c.x, c.y, toFar, c); }
      else {
        const c = cups[Math.floor(Math.random() * cups.length)] || { x: W / 2, y: toFar ? 110 : 270 };
        this.throwAt(c.x + (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 20), c.y + (Math.random() - 0.5) * 30, toFar, null);
      }
    },
    draw(ctx) {
      const p = new Pix(ctx);
      ctx.fillStyle = 'rgba(30,40,30,0.88)'; ctx.fillRect(0, 0, W, H);
      // the table in perspective
      p.poly([[W / 2 - 90, 70], [W / 2 + 90, 70], [W / 2 + 230, 330], [W / 2 - 230, 330]], '#3a5a8a');
      p.poly([[W / 2 - 86, 74], [W / 2 + 86, 74], [W / 2 + 222, 326], [W / 2 - 222, 326]], '#4a6aa0');
      p.rect(W / 2 - 1, 74, 2, 252, '#ffffff');
      const drawCup = (c, s) => {
        if (!c.on) { if (c.splash > 0) { c.splash -= World.dtLast * 1.5; ctx.globalAlpha = Math.max(0, c.splash); p.ellipse(c.x, c.y - 2, c.r + 4, (c.r + 4) * 0.5, '#f4e8a0'); ctx.globalAlpha = 1; } return; }
        p.poly([[c.x - c.r, c.y - c.r * 1.3], [c.x + c.r, c.y - c.r * 1.3], [c.x + c.r * 0.75, c.y], [c.x - c.r * 0.75, c.y]], '#d8302a');
        p.ellipse(c.x, c.y - c.r * 1.3, c.r, Math.max(2, c.r * 0.38), '#f4f4f4').ellipse(c.x, c.y - c.r * 1.3, c.r - 2, Math.max(1, c.r * 0.28), '#e8c040');
        p.rect(c.x - c.r * 0.8, c.y - c.r * 0.45, c.r * 1.6, 1, '#f4f4f4');
      };
      for (const c of this.far) drawCup(c);
      for (const c of this.near) drawCup(c);
      // opponents at the far end, Jonah next to us
      text(ctx, 'Kadir & Tom', W / 2, 52, 13, '#ffd86a', 'center', 700);
      text(ctx, 'Leon & Jonah', W / 2, 352, 13, '#ffd86a', 'center', 700);
      // aim and power
      const who = this.who();
      if (who === 'leon' && !this.ball && this.wait <= 0) {
        const tx = W / 2 + this.ax;
        p.rect(tx - 1, 80, 2, 120, 'rgba(255,255,255,0.5)');
        if (this.phase === 'power') {
          ctx.fillStyle = '#2a2a30'; ctx.fillRect(W - 60, 90, 18, 200);
          const g = ctx.createLinearGradient(0, 290, 0, 90); g.addColorStop(0, '#3aa84a'); g.addColorStop(0.6, '#f2c230'); g.addColorStop(1, '#d8302a');
          ctx.fillStyle = g; ctx.fillRect(W - 57, 290 - this.pw * 197, 12, this.pw * 197);
          text(ctx, 'KRAFT', W - 51, 84, 10, '#ffffff', 'center', 700);
          const ty = 196 - this.pw * 130;
          ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(tx, ty, 6, 3, 0, 0, Math.PI * 2); ctx.stroke();
        }
      }
      if (this.ball) {
        const b = this.ball, x = lerp(b.sx, b.tx, b.t), y = lerp(b.sy, b.ty, b.t) - Math.sin(b.t * Math.PI) * (b.toFar ? 120 : 70);
        const s = b.toFar ? lerp(5, 3, b.t) : lerp(3, 5, b.t);
        p.ellipse(lerp(b.sx, b.tx, b.t), lerp(b.sy, b.ty, b.t), s, s * 0.4, 'rgba(0,0,0,0.3)');
        p.ellipse(x, y, s, s, '#ffffff').dot(x - 1, y - 1, '#ffffff');
      }
      const names = { leon: 'Leon', jonah: 'Jonah', kadir: 'Kadir', tom: 'Tom' };
      if (this.phase === 'end') text(ctx, this.far.some(c => c.on) ? 'Kadir & Tom gewinnen!' : 'Leon & Jonah gewinnen!', W / 2, 190, 26, '#ffd86a', 'center', 700);
      else text(ctx, `${names[who]} wirft`, 24, 64, 15, '#ffffff', 'left', 700);
      text(ctx, `Treffer Leon: ${this.hits}`, W - 24, 64, 12, '#ffffff', 'right', 600);
      help(ctx, who === 'leon' && this.phase !== 'end' ? (this.phase === 'aim' ? 'ENTER: Richtung festlegen' : 'ENTER: Wurfkraft festlegen') : '...');
    },
  });

  // ================================================================== 4. Leon am Baguette-Tresen
  const ING = [
    ['Hähnchen', '#d8a060'], ['Thunfisch', '#c8a8a0'], ['Salami', '#c8483a'], ['Käse', '#f2d040'], ['Ei', '#fff4c0'],
    ['Salat', '#5ab84a'], ['Tomate', '#e8402a'], ['Gurke', '#7ac85a'], ['Zwiebeln', '#e8d8f0'], ['Mais', '#f8d820'],
    ['Remoulade', '#f4ecc8'], ['FERTIG', '#8ad08a'],
  ];
  const ORDERS = [
    { who: 'jonah', name: 'Jonah', want: ['Hähnchen', 'Käse', 'Salat'] },
    { who: 'kadir', name: 'Kadir', want: ['Thunfisch', 'Ei', 'Zwiebeln'] },
    { who: 'tom', name: 'Tom', want: ['Salami', 'Käse', 'Gurke'] },
    { who: 'leon', name: 'Leon (für dich)', want: ['Hähnchen', 'Mais', 'Tomate'] },
  ];
  const REMO = 5;     // squirts until it is "viel zu viel"
  L3.baguette = () => ({
    kind: 'baguette', t: 0, o: 0, sel: 0, on: [], remo: 0, wrong: 0, totalRemo: 0, done: false, nextT: 0,
    update(dt) {
      this.t += dt; tickMsg(this, dt);
      if (this.nextT > 0) { this.nextT -= dt; if (this.nextT <= 0) { this.o++; this.on = []; this.remo = 0; if (this.o >= ORDERS.length) { this.done = true; this.result = { wrong: this.wrong, remo: this.totalRemo }; } } return; }
      if (hit('left')) { this.sel = (this.sel + ING.length - 1) % ING.length; Sound.click(); }
      if (hit('right')) { this.sel = (this.sel + 1) % ING.length; Sound.click(); }
      if (hit('ok')) {
        const [name] = ING[this.sel], ord = ORDERS[this.o];
        if (name === 'FERTIG') {
          const missing = ord.want.filter(w => !this.on.includes(w));
          if (this.remo < 3) { Sound.error(); say(this, `${ord.name.split(' ')[0]}: „Und die Remoulade?! Viiiel mehr!"`, '#c8302a', 2.4); return; }
          if (this.remo < REMO) { Sound.error(); say(this, `${ord.name.split(' ')[0]}: „Noch ein bisschen Remoulade. Mindestens."`, '#c8302a', 2.4); return; }
          if (missing.length) { this.wrong += missing.length; say(this, `${ord.name.split(' ')[0]}: „Da fehlt ${missing[0]} ... egal, Hauptsache Remoulade!"`, '#7a4a24', 2.4); }
          else say(this, `${ord.name.split(' ')[0]}: „Perfekt. Viel zu viel Remoulade!"`, '#2a7a3a', 2.4);
          Sound.success(); this.nextT = 1.8; return;
        }
        if (name === 'Remoulade') {
          this.remo++; this.totalRemo++; Sound.tone(140, 0.2, { type: 'sawtooth', vol: 0.05, slide: -40 });
          const lines = ['Platsch!', 'Noch mehr!', 'MEHR!', 'Ja, genau so!', 'Viel zu viel. Perfekt.', 'Okay, jetzt ist gut ...', 'Leon?!'];
          say(this, lines[Math.min(lines.length - 1, this.remo - 1)], '#7a4a24', 1.2);
          return;
        }
        if (this.on.includes(name)) { Sound.error(); say(this, `${name} ist schon drauf.`, '#7a4a24', 1.2); return; }
        if (this.on.length >= 6) { Sound.error(); say(this, 'Das Baguette ist voll!', '#7a4a24', 1.2); return; }
        this.on.push(name); Sound.pok(0.8);
        if (!ord.want.includes(name)) { this.wrong++; say(this, `${ord.name.split(' ')[0]}: „${name}? Na gut ..."`, '#7a4a24', 1.4); }
      }
    },
    draw(ctx) {
      const p = new Pix(ctx), ord = ORDERS[Math.min(this.o, ORDERS.length - 1)];
      ctx.fillStyle = 'rgba(30,20,12,0.9)'; ctx.fillRect(0, 0, W, H);
      // the order slip
      panel(ctx, 16, 16, 196, 150, '#fffaf0');
      text(ctx, `Bestellung ${Math.min(this.o + 1, 4)}/4`, 114, 40, 13, '#c8463a', 'center', 700);
      text(ctx, ord.name, 114, 58, 14, '#3b2416', 'center', 700);
      ord.want.forEach((w, i) => text(ctx, (this.on.includes(w) ? '✔ ' : '• ') + w, 40, 82 + i * 17, 13, this.on.includes(w) ? '#2a7a3a' : '#3b2416', 'left', 600));
      text(ctx, (this.remo >= REMO ? '✔ ' : '• ') + 'Remoulade: viel zu viel', 40, 82 + 3 * 17, 13, this.remo >= REMO ? '#2a7a3a' : '#c8463a', 'left', 700);
      // the baguette on the board
      p.rect(250, 110, 340, 70, '#c8a070').rect(250, 110, 340, 3, '#e0bc8a');
      p.ellipse(420, 145, 150, 22, '#d89848').ellipse(420, 141, 146, 16, '#f0d8a0');
      this.on.forEach((n, i) => {
        const col = ING.find(g => g[0] === n)[1];
        for (let k = 0; k < 9; k++) p.ellipse(296 + k * 31 + (i % 2) * 6, 141 - i * 2, 13, 4, k % 2 ? col : shade(col, -0.1));
      });
      for (let k = 0; k < this.remo; k++) {
        const x = 300 + ((k * 53) % 240), drip = Math.min(40, k * 6);
        p.ellipse(x, 134 - k, 18 + k * 2, 7 + k, '#f4ecc8').rect(x - 2, 134, 4, drip, '#f4ecc8');
      }
      if (this.remo >= REMO) p.ellipse(420, 182, 120 + this.remo * 4, 6, '#f4ecc8');
      // the glass display with the ingredients
      p.rect(0, 210, W, 150, '#5a4a3a').rect(0, 210, W, 4, '#8a7a6a');
      ING.forEach(([name, col], i) => {
        const x = 12 + i * 52, y = 228, sel = i === this.sel;
        p.rect(x, y, 48, 70, sel ? '#ffe0a0' : '#d8e8ee').rect(x + 3, y + 3, 42, 40, '#ffffff');
        if (name === 'FERTIG') { p.rect(x + 10, y + 12, 28, 22, col); text(ctx, '✔', x + 24, y + 30, 16, '#1e5a2a', 'center', 700); }
        else if (name === 'Remoulade') { p.rect(x + 16, y + 6, 16, 32, '#f4ecc8').rect(x + 20, y + 2, 8, 5, '#c8302a').rect(x + 16, y + 14, 16, 8, '#2a6ac8'); }
        else for (let k = 0; k < 6; k++) p.ellipse(x + 12 + (k % 3) * 12, y + 16 + Math.floor(k / 3) * 14, 6, 5, k % 2 ? col : shade(col, -0.12));
        text(ctx, name, x + 24, y + 60, name.length > 8 ? 8 : 10, '#3b2416', 'center', 700);
        if (sel) { ctx.strokeStyle = '#c8463a'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 48, 70); }
      });
      drawMsg(ctx, this, 200);
      help(ctx, '←→: Zutat wählen · ENTER: drauf damit · „FERTIG": Baguette übergeben');
    },
  });

  // ================================================================== 5. GET-1-Klausur (multiple choice)
  L3.exam = Q => ({
    kind: 'exam', t: 0, q: 0, sel: 0, ans: [], done: false, phase: 'q',
    update(dt) {
      this.t += dt;
      if (this.phase === 'q') {
        const n = Q[this.q].a.length;
        if (hit('up')) { this.sel = (this.sel + n - 1) % n; Sound.click(); }
        if (hit('down')) { this.sel = (this.sel + 1) % n; Sound.click(); }
        if (hit('ok')) {
          this.ans[this.q] = this.sel; Sound.tone(900, 0.05, { type: 'square', vol: 0.05 });
          this.q++; this.sel = 0;
          if (this.q >= Q.length) { this.phase = 'res'; this.resT = 0; }
        }
      } else {
        this.resT += dt;
        if (this.resT > 1 && hit('ok')) {
          const right = this.ans.filter((a, i) => a === Q[i].right).length;
          this.done = true; this.result = { right, pass: right === Q.length, ans: this.ans };
        }
      }
    },
    draw(ctx) {
      ctx.fillStyle = 'rgba(18,12,8,0.6)'; ctx.fillRect(0, 0, W, H);
      const x = 90, y = 10, w = W - 180, h = 340;
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x + 5, y + 6, w, h);
      ctx.fillStyle = '#fdfbf3'; ctx.fillRect(x, y, w, h);
      for (let ly = y + 40; ly < y + h; ly += 12) { ctx.fillStyle = '#e4ecf4'; ctx.fillRect(x + 6, ly, w - 12, 1); }
      text(ctx, 'Klausur: Grundlagen der Elektrotechnik 1', x + 16, y + 22, 13, '#24305e', 'left', 700);
      text(ctx, 'Name: Leon', x + w - 16, y + 22, 13, '#2a4aa8', 'right', 400, FONT_HAND);
      if (this.phase === 'q') {
        const it = Q[this.q];
        text(ctx, `Aufgabe ${this.q + 1} von ${Q.length}`, x + 16, y + 44, 11, '#7a6a5a', 'left', 600);
        let yy = y + 64;
        const qs = it.big ? 10 : 13;
        for (const para of it.q.split('\n')) {
          Game.wrap(ctx, para, w - 40, qs).forEach(ln => { text(ctx, ln, x + 18, yy, qs, '#2a2a3a', 'left', 600); yy += qs + 3; });
          yy += 2;
        }
        yy += 4;
        it.a.forEach((a, i) => {
          const sel = i === this.sel, ls = Game.wrap(ctx, a, w - 70, it.big ? 10 : 12);
          const bh = ls.length * (it.big ? 12 : 14) + 8;
          if (sel) { ctx.fillStyle = '#fff0b8'; ctx.fillRect(x + 14, yy - 12, w - 28, bh); }
          ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 1; ctx.strokeRect(x + 22.5, yy - 7.5, 9, 9);
          if (sel && blink(this.t, 2)) text(ctx, '✗', x + 27, yy + 1, 12, '#2a4aa8', 'center', 700);
          ls.forEach((ln, k) => text(ctx, ln, x + 40, yy + k * (it.big ? 12 : 14), it.big ? 10 : 12, '#2a2a3a', 'left', it.big ? 600 : 400));
          yy += bh + 2;
        });
        help(ctx, '↑↓: Antwort wählen · ENTER: ankreuzen und weiter');
      } else {
        const right = this.ans.filter((a, i) => a === Q[i].right).length, pass = right === Q.length;
        text(ctx, 'Ergebnis', W / 2, y + 70, 20, '#24305e', 'center', 700);
        Q.forEach((it, i) => {
          const ok = this.ans[i] === it.right;
          text(ctx, `Aufgabe ${i + 1}`, x + 60, y + 104 + i * 26, 14, '#2a2a3a', 'left', 600);
          text(ctx, ok ? '✔ richtig' : '✗ falsch', x + w - 60, y + 104 + i * 26, 14, ok ? '#2a7a3a' : '#c8302a', 'right', 700);
        });
        text(ctx, pass ? 'BESTANDEN' : 'NICHT BESTANDEN', W / 2, y + 240, 26, pass ? '#2a7a3a' : '#c8302a', 'center', 700);
        text(ctx, pass ? 'Alle Aufgaben richtig – Respekt!' : 'Bestanden hat nur, wer alle Aufgaben richtig hat.', W / 2, y + 264, 12, '#5a4a3a', 'center', 600);
        ctx.save(); ctx.translate(x + w - 70, y + h - 50); ctx.rotate(-0.2);
        ctx.strokeStyle = pass ? 'rgba(40,140,60,0.7)' : 'rgba(200,50,40,0.7)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
        text(ctx, pass ? '1,0' : '5,0', 0, 7, 18, pass ? 'rgba(40,140,60,0.8)' : 'rgba(200,50,40,0.8)', 'center', 700);
        ctx.restore();
        if (this.resT > 1) help(ctx, 'ENTER: abgeben');
      }
    },
  });

  // ================================================================== 6. Reaktoren: Mechanismen zuordnen
  // R = { title, success, hint(chosen, slot), slots: [{ name, info, x, y, lx?, ly? }], draw(ctx, p, t, k, g) }
  // k = number of stages that already work; the schematic should stay left of x = W - 226 (cards and messages)
  L3.reactorGame = R => ({
    kind: 'reactor', t: 0, k: 0, sel: 0, cards: shuffle(R.slots.map(s => s.name)), wrongs: 0, okT: 0, done: false,
    update(dt) {
      this.t += dt; tickMsg(this, dt);
      if (this.k >= R.slots.length) { this.okT += dt; if (this.okT > 4 && hit('ok')) { this.done = true; this.result = { wrongs: this.wrongs }; } return; }
      const left = this.cards.filter(c => !R.slots.slice(0, this.k).some(s => s.name === c));
      if (this.sel >= left.length) this.sel = 0;
      if (hit('up')) { this.sel = (this.sel + left.length - 1) % left.length; Sound.click(); }
      if (hit('down')) { this.sel = (this.sel + 1) % left.length; Sound.click(); }
      if (hit('ok')) {
        const slot = R.slots[this.k];
        if (left[this.sel] === slot.name) {
          this.k++; this.sel = 0; Sound.success();
          say(this, slot.info, '#2a5a3a', 4);
          if (this.k >= R.slots.length) { Sound.fanfare(); say(this, R.success, '#2a7a3a', 99); }
        } else { this.wrongs++; Sound.error(); this.shake = 0.4; say(this, R.hint(left[this.sel], slot), '#c8302a', 3); }
      }
      this.shake = Math.max(0, (this.shake || 0) - dt);
    },
    draw(ctx) {
      const p = new Pix(ctx);
      ctx.fillStyle = '#0e1a24'; ctx.fillRect(0, 0, W, H);
      for (let x = 0; x < W; x += 16) { ctx.fillStyle = 'rgba(80,140,180,0.08)'; ctx.fillRect(x, 0, 1, H); }
      for (let y = 0; y < H; y += 16) { ctx.fillStyle = 'rgba(80,140,180,0.08)'; ctx.fillRect(0, y, W, 1); }
      text(ctx, R.title, 20, 26, 16, '#ffd86a', 'left', 700);
      ctx.save();
      if (this.shake) ctx.translate(Math.round(Math.sin(this.t * 60) * 3), 0);
      R.draw(ctx, p, this.t, this.k, this);
      // slots: a dot on the schematic and a label (left or right of it) connected by a thin line
      R.slots.forEach((s, i) => {
        const done = i < this.k, cur = i === this.k;
        const lx = s.lx ?? s.x + 18, ly = s.ly ?? s.y;
        const label = done ? s.name : cur ? '?' : String(i + 1);
        ctx.font = `700 10px ${FONT_UI}`;
        const tw = ctx.measureText(label).width + 12, left = lx < s.x;
        ctx.strokeStyle = done ? '#7ae08a' : cur ? '#ffd86a' : 'rgba(200,220,240,0.4)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(left ? lx + tw + 2 : lx - 2, ly); ctx.stroke();
        ctx.fillStyle = done ? '#7ae08a' : cur && blink(this.t, 3) ? '#ffd86a' : '#4a6a8a';
        ctx.beginPath(); ctx.arc(s.x, s.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = done ? 'rgba(30,80,40,0.9)' : cur ? 'rgba(120,90,20,0.9)' : 'rgba(30,50,70,0.9)';
        ctx.fillRect(lx, ly - 9, tw, 15);
        text(ctx, label, lx + 6, ly + 2, 10, '#ffffff', 'left', 700);
      });
      ctx.restore();
      // the cards (right column)
      const x0 = W - 222, cw = 214;
      let my = 40;
      if (this.k < R.slots.length) {
        const left = this.cards.filter(c => !R.slots.slice(0, this.k).some(s => s.name === c));
        panel(ctx, x0, 40, cw, 36 + left.length * 24, '#fff2cf');
        text(ctx, `Was passiert bei ${this.k + 1}?`, x0 + cw / 2, 60, 12, '#c8463a', 'center', 700);
        left.forEach((c, i) => {
          const y = 70 + i * 24, sel = i === this.sel;
          if (sel) { ctx.fillStyle = '#ffe0a0'; ctx.fillRect(x0 + 8, y, cw - 16, 21); }
          text(ctx, (sel ? '▶ ' : '   ') + c, x0 + 12, y + 15, c.length > 24 ? 10 : 11, sel ? '#c8463a' : '#3b2416', 'left', 700);
        });
        my = 40 + 36 + left.length * 24 + 8;
      }
      // what just happened, below the cards
      if (this.msg) {
        const ls = Game.wrap(ctx, this.msg.str, cw - 20, 11).slice(0, 7);
        ctx.fillStyle = 'rgba(10,20,30,0.88)'; ctx.fillRect(x0, my, cw, 14 + ls.length * 14);
        ctx.strokeStyle = this.msg.col === '#c8302a' ? '#ff9a8a' : '#7ae08a'; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, my + 0.5, cw - 1, 13 + ls.length * 14);
        ls.forEach((ln, i) => text(ctx, ln, x0 + 10, my + 18 + i * 14, 11, this.msg.col === '#c8302a' ? '#ff9a8a' : '#c8f0d0', 'left', 600));
      }
      help(ctx, this.k < R.slots.length ? '↑↓: Begriff wählen · ENTER: zuordnen' : (this.okT > 4 ? 'ENTER: weiter' : 'Die Synthese läuft ...'));
    },
  });
})();
