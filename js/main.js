'use strict';
// ------------------------------------------------------------------ game flow, dialogs and UI
const FONT_UI = '"Pixelify Sans", monospace';
const FONT_HAND = '"Schoolbell", "Comic Sans MS", cursive';
const SAVE_KEY = 'leon30-progress';
const VOICE = {
  leon: 420, jonah: 330, meiser: 760, info: 0, matthias: 380,
  rosenbleck: 190, commandeur: 600, sonnenschein: 240, dierrich: 700, lieberrich: 640,
  lieber: 680, toholt: 170, zimmer: 760, szameitat: 260, mueschenich: 640, hermann: 400,
  kadir: 300, tom: 360, sokolowski: 220, elon: 280, betreuer: 520, tutor: 700, ersti: 480, orga: 560,
  chefin: 640, kollegin: 680, aufsicht: 250, kavita: 720, lisa: 760, kruis: 200, wiggers: 260, jonahOff: 330, leonOff: 420,
};
// Level 3 sprite sheets: [frame width, row where the legs start]; every sheet has a <name>_portrait.png
const SHEETS3 = {
  leon3b: [24, 43], jonah3b: [25, 43], kadir: [26, 44], tom: [24, 42], leon3m: [25, 44], jonah3m: [26, 44],
  kavita3: [25, 43], lisa: [23, 43], leon3p: [30, 46], jonah3p: [32, 48], kruis: [27, 43], wiggers: [27, 45],
};

const Game = {
  mode: 'loading', t: 0, fade: 1, fadeDir: -1, state: {}, mem: new Set(), dialog: null,
  script: null, scriptWait: null, toasts: [], timers: [], playT: 0, menu: 0, progress: { done: [] },

  async start() {
    this.canvas = document.getElementById('game');
    this.ctx = this.canvas.getContext('2d');
    [this.low, this.lctx] = makeCanvas(W, H);
    Input.init();
    addEventListener('resize', () => this.resize());
    this.resize();
    const files = ['leon_sprites', 'jonah_sprites', 'leon_portrait', 'jonah_portrait', 'leon_full', 'jonah_full',
      'leon2_sprites', 'jonah2_sprites', 'matthias_sprites', 'leon2_portrait', 'jonah2_portrait', 'matthias_portrait',
      'kavita_sprites', 'kavita_portrait'].map(f => `assets/${f}.png`);
    const k3 = Object.keys(SHEETS3);
    const load3 = Promise.all(k3.flatMap(k => [`assets/${k}_sprites.png`, `assets/${k}_portrait.png`]).map(loadImage));
    const [leonS, jonahS, leonP, jonahP, leonF, jonahF, leon2S, jonah2S, matthiasS, leon2P, jonah2P, matthiasP, kavitaS, kavitaP] = await Promise.all(files.map(loadImage));
    this.res = {
      leon: new SheetChar(leonS, 28, 46), jonah: new SheetChar(jonahS, 32, 47), leonP, jonahP, leonF, jonahF,
      // Level 2 (Gymnasium): Leon, Jonah and Matthias a few years older, and Kavita (4th frame: the kick)
      leon2: new SheetChar(leon2S, 27, 44), jonah2: new SheetChar(jonah2S, 26, 44), matthias: new SheetChar(matthiasS, 29, 44),
      kavita: new SheetChar(kavitaS, 31, 42), leon2P, jonah2P, matthiasP, kavitaP,
    };
    // Level 3 (Universität): Leon and Jonah in three phases (b, m, p), the friends and the professors
    const img3 = await load3;
    k3.forEach((k, i) => { this.res[k] = new SheetChar(img3[2 * i], ...SHEETS3[k]); this.res[k + 'P'] = img3[2 * i + 1]; });
    try {
      await Promise.race([Promise.all([document.fonts.load(`16px ${FONT_UI}`), document.fonts.load(`20px ${FONT_HAND}`)]), new Promise(r => setTimeout(r, 2500))]);
    } catch (e) { /* fallback fonts */ }
    try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && Array.isArray(s.done)) this.progress = s; } catch (e) { /* no storage */ }
    World.init(this.res.leon);
    this.meiserSpr = [teacherSprite(false, false), teacherSprite(false, true)];
    this.balloons = Array.from({ length: 14 }, (_, i) => this.newBalloon(Math.random() * H));
    this.clouds = Array.from({ length: 6 }, (_, i) => ({ x: Math.random() * W, y: 20 + Math.random() * 120, s: 0.6 + Math.random() * 0.8 }));
    this.mode = 'title';
    this.canvas.focus();
    let last = performance.now();
    const loop = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.update(dt); this.render();
      Input.endFrame();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  resize() {
    const s = Math.min(innerWidth / W, innerHeight / H);
    const dpr = window.devicePixelRatio || 1;
    this.canvas.style.width = Math.floor(W * s) + 'px';
    this.canvas.style.height = Math.floor(H * s) + 'px';
    this.canvas.width = Math.floor(W * s * dpr);
    this.canvas.height = Math.floor(H * s * dpr);
    this.SC = this.canvas.width / W;
    World.markerScale = s < 1.5 ? 2 : 1;
  },

  newBalloon(y) {
    return { x: 260 + Math.random() * (W - 270), y: y ?? H + 30, v: 10 + Math.random() * 14, col: ['#e25a4c', '#ffd23f', '#3d8bd0', '#5ccf5c', '#f08ad0', '#ff9a3a'][Math.floor(Math.random() * 6)], ph: Math.random() * 6 };
  },

  // ---------------------------------------------------------------- level & story helpers
  startLevel(n) {
    this.level = n === 3 ? LEVEL3 : n === 2 ? LEVEL2 : LEVEL1;
    this.state = {}; this.mem = new Set(); this.playT = 0; this.toasts = []; this.timers = [];
    this.pending = null; this.script = null; this.dialog = null;
    World.leon = n === 3 ? this.res.leon3b : n === 2 ? this.res.leon2 : this.res.leon;
    World.camFocus = null;
    Object.assign(World.player, { drawOverride: null, alpha: undefined, sortBias: 0, dip: 0, lift: 0 });
    this.level.build(this.res);
    this.mode = 'card'; this.cardT = 0; this.fade = 1; this.fadeDir = -1;
    Sound.play(null);
  },

  goto(key, spawn, instant) {
    const doSwitch = () => {
      this.sceneKey = key;
      const sc = this.level.scenes[key];
      World.setScene(sc, spawn);
      Sound.play(sc.music);
    };
    if (instant) { doSwitch(); return; }
    this.mode = 'fade'; this.fadeDir = 1; this.fadeAction = doSwitch;
  },

  afterFade() {
    if (this.mode === 'fade') this.mode = this.script ? 'script' : 'play';
  },

  // shows lines as soon as the player is free again
  queue(lines, then) { this.pending = { lines, then }; },
  worldPaused() { return ['dialog', 'overlay', 'fade', 'song'].includes(this.mode); },
  later(t, fn) { this.timers.push({ t, fn }); },
  has(id) { return this.mem.has(id); },

  found(id) {
    if (this.mem.has(id)) return;
    this.mem.add(id);
    Sound.memory();
    const m = this.level.memories.find(m => m.id === id);
    this.toasts.push({ title: m ? m.title : id, t: 0 });
    const pl = World.player;
    for (let i = 0; i < 14; i++) World.puff(pl.x + (Math.random() - 0.5) * 30, pl.y - 30 - Math.random() * 40, 'spark', { vy: -20 - Math.random() * 20, life: 0.6 + Math.random() * 0.5 });
  },

  dust(x, y) { World.puff(x + (Math.random() - 0.5) * 6, y, 'dust', { vy: 14, life: 0.5 }); },

  say(lines, then) {
    this.dialog = { lines, i: 0, shown: 0, then, acc: 0, choice: 0 };
    this.mode = 'dialog';
  },

  runScript(gen) {
    this.script = gen; this.scriptWait = null; this.mode = 'script';
    this.stepScript();
  },
  stepScript() {
    for (;;) {
      if (!this.script) return;
      const r = this.script.next();
      if (r.done) { this.script = null; if (this.mode === 'script') this.mode = 'play'; return; }
      const y = r.value;
      // the answer to a question in the lines is kept in Game.choice
      if (y.say) { this.scriptWait = { dialog: true }; this.say(y.say, c => { this.choice = c; }); return; }
      if (y.wait !== undefined) { this.scriptWait = { t: y.wait }; return; }
      if (y.until) { this.scriptWait = { until: y.until }; return; }
    }
  },
  updateScript(dt) {
    const w = this.scriptWait;
    if (!w) return;
    if (w.dialog) { if (this.dialog) return; }
    else if (w.t !== undefined) { w.t -= dt; if (w.t > 0) return; }
    else if (w.until && !w.until()) return;
    this.scriptWait = null;
    this.stepScript();
  },

  finalTalk() {
    this.say(TEXT.final, () => {
      this.found('meiser');
      this.state.finalDone = true;
      this.later(0.6, () => this.openZeugnis());
    });
  },

  openLetter(then) { this.overlay = { kind: 'letter', t: 0, then }; this.mode = 'overlay'; Sound.select(); },
  // kind: 'porsche' (Mehmet's drawing) | 'aufsatz' (Özge's tiny essay)
  openPaper(kind, then) { this.overlay = { kind, t: 0, then }; this.mode = 'overlay'; Sound.select(); },
  openList() { this.overlay = { kind: 'list', t: 0, back: this.mode }; this.mode = 'overlay'; Sound.click(); },
  openZeugnis() {
    this.overlay = { kind: 'zeugnis', t: 0, confetti: [] };
    this.mode = 'overlay';
    Sound.duck(true); Sound.fanfare();
  },
  closeOverlay() {
    const o = this.overlay;
    this.overlay = null;
    if (o.kind === 'zeugnis') {
      const n = this.level.n || 1;
      if (!this.progress.done.includes(n)) this.progress.done.push(n);
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.progress)); } catch (e) { /* private mode */ }
      Sound.duck(false);
      this.mode = 'fade'; this.fadeDir = 1;
      this.fadeAction = () => { this.mode = 'chapters'; this.menu = 0; Sound.play('title'); };
      return;
    }
    this.mode = o.kind === 'list' && o.back === 'chase' ? 'chase' : this.script ? 'script' : 'play';
    if (o.then) o.then();
  },

  openSong(then) {
    this.mode = 'song';
    Sound.duck(true);
    const audio = !!Sound.ctx && Sound.ctx.state === 'running';
    const t0 = Sound.playSong(SONG), e = 60 / SONG.bpm / 2;
    let acc = 0;
    const starts = SONG.notes.map(n => { const s = acc; acc += n[2]; return s; });
    this.song = { t0, g0: this.t + 0.35, audio, e, starts, total: acc, then };
    this.songBeat = 0;
  },
  // seconds since the first note (audio clock when sound runs, game clock otherwise)
  songTime() {
    const s = this.song;
    return s.audio && Sound.ctx.state === 'running' ? Sound.ctx.currentTime - s.t0 : this.t - s.g0;
  },
  updateSong() {
    const s = this.song, el = this.songTime();
    this.songBeat = Math.max(0, Math.floor(el / (s.e * 2)));
    if (el > s.total * s.e + 0.9) {
      this.mode = 'play'; Sound.duck(false);
      const then = s.then; this.song = null;
      if (then) then();
    }
  },

  // ---------------------------------------------------------------- update
  update(dt) {
    this.t += dt;
    World.dtLast = dt;
    if (Input.hit('mute')) Sound.toggleMute();
    for (const b of this.balloons) { b.y -= b.v * dt; if (b.y < -40) Object.assign(b, this.newBalloon()); }
    for (const c of this.clouds) { c.x += dt * 6 * c.s; if (c.x > W + 60) c.x = -60; }
    for (const ts of this.toasts) ts.t += dt;
    this.toasts = this.toasts.filter(ts => ts.t < 3.4);
    for (const tm of this.timers) { tm.t -= dt; if (tm.t <= 0) { tm.done = true; tm.fn(); } }
    this.timers = this.timers.filter(tm => !tm.done);

    if (this.fadeDir > 0) {
      this.fade = Math.min(1, this.fade + dt * 3.2);
      if (this.fade >= 1) { this.fadeDir = -1; const a = this.fadeAction; this.fadeAction = null; if (a) a(); }
    } else if (this.fadeDir < 0) {
      this.fade = Math.max(0, this.fade - dt * 2.4);
      if (this.fade <= 0) { this.fadeDir = 0; this.afterFade(); }
    }

    switch (this.mode) {
      case 'title':
        if (Input.hit('ok')) { Sound.init(); Sound.select(); Sound.play('title'); this.mode = 'chapters'; this.menu = 0; }
        return;
      case 'chapters': return this.updateChapters();
      case 'card':
        this.cardT += dt;
        if ((this.cardT > 3 || (this.cardT > 0.5 && Input.hit('ok'))) && !this.fadeDir) {
          this.fadeDir = 1;
          this.fadeAction = () => { this.mode = 'play'; this.level.start(); };
        }
        return;
      case 'fade': World.update(dt, false); return;
      case 'play':
        if (this.pending) { const p = this.pending; this.pending = null; return this.say(p.lines, p.then); }
        this.playT += dt;
        World.update(dt, true);
        if (this.mode !== 'play') return;
        if (Input.hit('list')) return this.openList();
        if (Input.hit('ok')) {
          const sc = World.scene;
          if (sc.tryKick && sc.tryKick()) return;
          const z = World.nearest();
          if (z) this.interact(z);
        }
        return;
      case 'chase':
        this.playT += dt;
        World.update(dt, true);
        if (Input.hit('list')) this.openList();
        return;
      case 'script': World.update(dt, false); this.updateScript(dt); return;
      case 'dialog': World.update(dt, false); this.updateDialog(dt); if (!this.dialog) this.updateScript(0); return;
      case 'song': World.update(dt, false); this.updateSong(); return;
      case 'overlay': {
        const o = this.overlay;
        o.t += dt;
        if (o.kind === 'zeugnis') {
          if (Math.random() < dt * 40) o.confetti.push({ x: Math.random() * W, y: -6, vx: (Math.random() - 0.5) * 30, vy: 40 + Math.random() * 50, r: Math.random() * 6, c: ['#e25a4c', '#ffd23f', '#5ccf5c', '#3d8bd0', '#f08ad0', '#ffffff'][Math.floor(Math.random() * 6)] });
          for (const c of o.confetti) { c.x += c.vx * dt; c.y += c.vy * dt; c.r += dt * 6; }
          o.confetti = o.confetti.filter(c => c.y < H + 10);
        }
        if (o.t > 0.5 && (Input.hit('ok') || Input.hit('back') || (o.kind === 'list' && Input.hit('list')))) { Sound.click(); this.closeOverlay(); }
        return;
      }
    }
  },

  updateChapters() {
    if (Input.hit('up')) { this.menu = (this.menu + LEVELS.length - 1) % LEVELS.length; Sound.click(); }
    if (Input.hit('down')) { this.menu = (this.menu + 1) % LEVELS.length; Sound.click(); }
    if (Input.hit('back')) { this.mode = 'title'; return; }
    if (Input.hit('ok')) {
      const lv = LEVELS[this.menu];
      if (!lv.ready) { Sound.error(); this.lockedT = 1.2; return; }
      Sound.select();
      this.fadeDir = 1;
      this.fadeAction = () => this.startLevel(lv.n);
    }
    if (this.lockedT) this.lockedT = Math.max(0, this.lockedT - 1 / 60);
  },

  interact(z) {
    if (z.npc) {
      const n = z.npc, pl = World.player;
      this.lastNpc = n;
      if (!n.pose || n.pose === 'stand') {
        const dx = pl.x - n.x, dy = pl.y - n.y;
        if (!n.draw) n.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
      }
      n.talk();
    } else if (z.use) z.use();
  },

  // the NPC that says a line: exact id first, otherwise someone who speaks for that group
  speakerNpc(who) {
    if (!World.scene) return null;
    const npcs = World.scene.npcs.filter(n => !n.hidden), last = this.lastNpc;
    if (last && npcs.includes(last) && (last.speaker || last.id) === who) return last;
    return npcs.find(n => n.id === who) || npcs.find(n => n.speaker === who) || null;
  },

  updateDialog(dt) {
    const d = this.dialog, [who, text, choices] = d.lines[d.i];
    const talking = d.shown < text.length, sp = this.speakerNpc(who);
    if (World.scene) for (const n of World.scene.npcs) n.talking = talking && n === sp;
    if (talking) {
      d.acc += dt * 50;
      while (d.acc >= 1 && d.shown < text.length) {
        d.acc -= 1; d.shown++;
        if (d.shown % 3 === 0 && text[d.shown - 1] !== ' ') {
          const v = VOICE[who] ?? 660;
          if (v) Sound.tone(v + Math.random() * 60, 0.035, { vol: 0.04 }); else Sound.blip();
        }
      }
      if (Input.hit('ok')) d.shown = text.length;
      return;
    }
    if (choices) {
      if (Input.hit('up') || Input.hit('left')) { d.choice = (d.choice + choices.length - 1) % choices.length; Sound.click(); }
      if (Input.hit('down') || Input.hit('right')) { d.choice = (d.choice + 1) % choices.length; Sound.click(); }
    }
    if (Input.hit('ok')) {
      Sound.click();
      d.i++; d.shown = 0; d.acc = 0;
      if (d.i >= d.lines.length) {
        if (World.scene) for (const n of World.scene.npcs) n.talking = false;
        this.dialog = null;
        this.mode = this.script ? 'script' : 'play';
        if (d.then) d.then(d.choice);
      }
    }
  },

  // ---------------------------------------------------------------- rendering
  render() {
    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (this.mode === 'loading') { ctx.fillStyle = '#120c08'; ctx.fillRect(0, 0, this.canvas.width, this.canvas.height); return; }
    const l = this.lctx, inWorld = !['title', 'chapters', 'card'].includes(this.mode) && World.scene;
    if (inWorld) {
      World.draw(l);
      if (this.mode === 'play') World.drawPrompt(l, World.nearest());
    } else if (this.mode === 'card') { l.fillStyle = '#120c08'; l.fillRect(0, 0, W, H); }
    else this.drawSky(l);
    ctx.drawImage(this.low, 0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this.SC, 0, 0, this.SC, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (this.mode === 'title') this.drawTitle(ctx);
    else if (this.mode === 'chapters') this.drawChapters(ctx);
    else if (this.mode === 'card') this.drawCard(ctx);
    else {
      if (this.mode !== 'overlay' && this.mode !== 'song') this.drawHud(ctx);
      if (this.mode !== 'overlay' && World.scene && World.scene.drawUI) World.scene.drawUI(ctx, this);
      if (this.mode === 'dialog') this.drawDialog(ctx);
      if (this.mode === 'song') this.drawSong(ctx);
      if (this.mode === 'overlay') {
        const k = this.overlay.kind;
        if (k === 'letter') this.drawLetter(ctx);
        else if (k === 'zeugnis') this.drawZeugnis(ctx);
        else if (k === 'porsche') this.drawPorsche(ctx);
        else if (k === 'aufsatz') this.drawAufsatz(ctx);
        else if (k !== 'list' && this.level.drawOverlay) this.level.drawOverlay(ctx, this, k);
        else this.drawList(ctx);
      }
      this.drawToasts(ctx);
    }
    if (Sound.muted) this.text(ctx, 'Ton aus (M)', W - 8, H - 8, 11, 'rgba(255,255,255,0.8)', 'right');
    if (this.fade > 0) { ctx.fillStyle = `rgba(18,12,8,${this.fade})`; ctx.fillRect(0, 0, W, H); }
  },

  text(ctx, str, x, y, size, col, align = 'left', weight = 400, font = FONT_UI) {
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = col; ctx.fillText(str, x, y);
  },
  shadowText(ctx, str, x, y, size, col, align = 'center', weight = 700, sh = '#3b2416', off = 2, font = FONT_UI) {
    this.text(ctx, str, x + off, y + off, size, sh, align, weight, font);
    this.text(ctx, str, x, y, size, col, align, weight, font);
  },

  // Stardew-like wooden frame with parchment inside.
  panel(ctx, x, y, w, h, inner = '#f6e3b4') {
    ctx.fillStyle = '#3b2416'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#b5793f'; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = '#d99a55'; ctx.fillRect(x + 2, y + 2, w - 4, 2);
    ctx.fillStyle = '#7a4a24'; ctx.fillRect(x + 5, y + 5, w - 10, h - 10);
    ctx.fillStyle = inner; ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
    ctx.fillStyle = 'rgba(160,110,50,0.15)'; ctx.fillRect(x + 6, y + h - 10, w - 12, 4);
  },

  wrap(ctx, text, maxW, size, font = FONT_UI) {
    ctx.font = `400 ${size}px ${font}`;
    const words = text.split(' '), lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    }
    lines.push(line);
    return lines;
  },

  // pixel sky with clouds, hills and balloons (title + chapter screens)
  drawSky(l) {
    const p = new Pix(l);
    const bands = ['#5fa8e8', '#6db2ec', '#7bbcef', '#8ac6f1', '#9bd0f3', '#acd9f4', '#bfe2f5', '#d2eaf4'];
    bands.forEach((c, i) => p.rect(0, i * 30, W, 30, c));
    p.rect(0, 240, W, 120, '#d2eaf4');
    p.ellipse(560, 62, 22, 22, '#fff4c2').ellipse(560, 62, 18, 18, '#ffe680');
    for (const c of this.clouds) {
      const x = Math.round(c.x), y = Math.round(c.y), s = c.s;
      p.ellipse(x, y, 22 * s, 9 * s, '#ffffff').ellipse(x + 16 * s, y - 6 * s, 14 * s, 9 * s, '#ffffff').ellipse(x - 14 * s, y - 2 * s, 12 * s, 7 * s, '#f4f8fb');
    }
    p.ellipse(110, 360, 260, 90, '#7cbf5a').ellipse(520, 372, 300, 96, '#6aa84f').ellipse(330, 380, 260, 70, '#5f9e3a');
    for (let x = 0; x < W; x += 9) p.rect(x, 330 + Math.round(Math.sin(x * 0.07) * 3), 2, 4, '#4f8a35');
    for (const b of this.balloons) {
      const x = Math.round(b.x + Math.sin(this.t * 1.3 + b.ph) * 4), y = Math.round(b.y);
      for (let k = 0; k < 18; k += 2) p.dot(x + (Math.floor((y + k) / 3) % 2), y + 10 + k, '#7a6a5a');
      p.ellipse(x, y, 7, 9, b.col).ellipse(x - 2, y - 3, 2, 3, shade(b.col, 0.45)).rect(x - 1, y + 9, 3, 2, shade(b.col, -0.25));
    }
  },

  drawTitle(ctx) {
    const bob = Math.sin(this.t * 2) * 3;
    ctx.fillStyle = 'rgba(30,20,10,0.25)'; ctx.beginPath(); ctx.ellipse(118, 334, 62, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.drawImage(this.res.leonF, 49, 36 + bob, 138, 300);
    const cx = 430;
    this.shadowText(ctx, GIFT.dedication, cx, 52, 21, '#ffffff', 'center', 400, '#2a4a7a', 2, FONT_HAND);
    this.shadowText(ctx, GIFT.title, cx, 128, 66, '#ffd23f', 'center', 700, '#3b2416', 4);
    this.text(ctx, GIFT.title, cx, 128, 66, '#ffd23f', 'center', 700);
    this.shadowText(ctx, GIFT.subtitle, cx, 162, 19, '#ffffff', 'center', 600, '#2a4a7a', 2);
    if (Math.floor(this.t * 1.6) % 2 === 0) this.shadowText(ctx, 'Drücke ENTER zum Starten', cx, 222, 20, '#ffffff', 'center', 600, '#2a4a7a', 2);
    this.shadowText(ctx, GIFT.from, cx, 276, 26, '#ffffff', 'center', 400, '#2a4a7a', 2, FONT_HAND);
    ctx.fillStyle = 'rgba(30,20,10,0.35)'; ctx.fillRect(0, H - 22, W, 22);
    this.text(ctx, 'Pfeiltasten: laufen  ·  SHIFT: rennen  ·  ENTER: sprechen & benutzen  ·  TAB: Erinnerungen  ·  M: Ton', W / 2, H - 7, 11, 'rgba(255,248,230,0.9)', 'center');
  },

  drawChapters(ctx) {
    const w = 400, h = 100 + LEVELS.length * 46, x = 124, y = Math.round((H - h) / 2);
    this.panel(ctx, x, y, w, h);
    this.text(ctx, 'Wähle ein Level', W / 2, y + 34, 22, '#3b2416', 'center', 700);
    this.text(ctx, 'Pfeiltasten: auswählen · ENTER: starten · ESC: zurück', W / 2, y + 52, 11, '#9a7a4a', 'center');
    LEVELS.forEach((lv, i) => {
      const ry = y + 66 + i * 46, sel = i === this.menu, done = this.progress.done.includes(lv.n);
      ctx.fillStyle = sel ? '#ffe6a8' : 'rgba(255,255,255,0.25)'; ctx.fillRect(x + 18, ry, w - 36, 40);
      if (sel) { ctx.strokeStyle = '#c8463a'; ctx.lineWidth = 2; ctx.strokeRect(x + 19, ry + 1, w - 38, 38); }
      ctx.fillStyle = lv.ready ? '#c8463a' : '#9a8a6a'; ctx.fillRect(x + 28, ry + 6, 28, 28);
      this.text(ctx, String(lv.n), x + 42, ry + 27, 18, '#ffffff', 'center', 700);
      this.text(ctx, lv.name, x + 68, ry + 19, 16, lv.ready ? '#3b2416' : '#8a7a5a', 'left', 700);
      this.text(ctx, lv.sub, x + 68, ry + 34, 11, '#7a5a3a', 'left');
      if (done) this.text(ctx, '✔ geschafft', x + w - 30, ry + 26, 13, '#3d8a3d', 'right', 700);
      else if (!lv.ready) this.drawLock(ctx, x + w - 46, ry + 10);
      else if (sel && Math.floor(this.t * 2) % 2 === 0) this.text(ctx, '▶ Los!', x + w - 30, ry + 26, 13, '#c8463a', 'right', 700);
    });
    if (this.lockedT) this.text(ctx, 'Dieses Level ist noch geheim ... bald geht es weiter!', W / 2, y + h - 12, 12, '#c8463a', 'center', 600);
  },

  drawLock(ctx, x, y) {
    ctx.fillStyle = '#7a6a4a'; ctx.fillRect(x + 3, y + 9, 16, 13);
    ctx.strokeStyle = '#7a6a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 11, y + 9, 5, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#3b2416'; ctx.fillRect(x + 10, y + 13, 2, 5);
  },

  drawCard(ctx) {
    const a = Math.min(1, this.cardT * 2), n = this.level.n || 1, lv = LEVELS[n - 1];
    ctx.globalAlpha = a;
    this.text(ctx, `LEVEL ${n}`, W / 2, 140, 54, '#ffd23f', 'center', 700);
    this.text(ctx, lv.name, W / 2, 184, 26, '#ffffff', 'center', 700);
    this.text(ctx, lv.sub, W / 2, 212, 15, '#e8c48a', 'center');
    const faces = n === 3 ? [this.res.leon3bP, this.res.jonah3bP] : n === 2 ? [this.res.leon2P, this.res.matthiasP, this.res.jonah2P] : [this.res.leonP, this.res.jonahP];
    const gap = faces.length === 2 ? 208 : 84, x0 = W / 2 - ((faces.length - 1) * gap) / 2 - 24;
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2;
    faces.forEach((f, i) => { ctx.drawImage(f, x0 + i * gap, 236, 48, 48); ctx.strokeRect(x0 + i * gap, 236, 48, 48); });
    if (faces.length === 2) this.text(ctx, '&', W / 2, 268, 20, '#e8c48a', 'center', 700);
    ctx.globalAlpha = 1;
  },

  // HUD panels turn see-through while Leon walks behind them.
  hudAlpha(ctx, x, y, w, h) {
    const pl = World.player, px = pl.x - World.cam.x - 16, py = pl.y - World.cam.y - 62;
    ctx.globalAlpha = px < x + w && px + 32 > x && py < y + h && py + 62 > y ? 0.35 : 1;
  },

  drawHud(ctx) {
    const sc = World.scene, label = `Level ${this.level.n || 1} · ${sc.title}`;
    ctx.font = `700 13px ${FONT_UI}`;
    const lw = Math.max(168, Math.ceil(ctx.measureText(label).width) + 28);
    this.hudAlpha(ctx, 8, 8, lw, 30);
    this.panel(ctx, 8, 8, lw, 30, '#fff2cf');
    this.text(ctx, label, 8 + lw / 2, 28, 13, '#5e3c22', 'center', 700);
    const total = this.level.memories.length, n = this.mem.size, mw = 84;
    this.hudAlpha(ctx, W - mw - 8, 8, mw, 30);
    this.panel(ctx, W - mw - 8, 8, mw, 30, '#fff2cf');
    ctx.drawImage(World.spr.star, W - mw + 6, 17);
    this.text(ctx, `${n}/${total}`, W - 22, 28, 14, '#5e3c22', 'right', 700);
    ctx.globalAlpha = 1;
    if (this.mode === 'chase' && this.state.chase) {
      const c = this.state.chase, s = Math.ceil(c.t);
      this.panel(ctx, W / 2 - 90, 8, 180, 40, '#ffe6a8');
      if (c.delay > 0) this.text(ctx, `${Math.ceil(c.delay * 1.9)} ... LAUF!`, W / 2, 36, 22, '#c8463a', 'center', 700);
      else this.text(ctx, `Lauf weg! ${s}`, W / 2, 36, 22, s <= 3 ? '#c8463a' : '#3b2416', 'center', 700);
    }
    if (this.mode === 'play' && this.playT < 22) {
      const a = Math.min(1, (22 - this.playT) / 3);
      ctx.fillStyle = `rgba(30,18,10,${0.6 * a})`; ctx.fillRect(W / 2 - 220, H - 24, 440, 18);
      this.text(ctx, 'Pfeiltasten: laufen · SHIFT: rennen · ENTER: sprechen & benutzen · TAB: Liste', W / 2, H - 11, 11, `rgba(255,240,210,${a})`, 'center');
    }
  },

  drawToasts(ctx) {
    // below the dialog box when that sits at the top, so the toast never hides what is being said
    const y0 = this.mode === 'dialog' && this.dialog && this.dialogY() < 100 ? 158 : 48;
    this.toasts.forEach((ts, i) => {
      const a = Math.min(1, ts.t * 4, (3.4 - ts.t) * 2);
      const y = y0 + i * 50 - (1 - Math.min(1, ts.t * 4)) * 20;
      ctx.globalAlpha = Math.max(0, a);
      this.panel(ctx, W / 2 - 140, y, 280, 44, '#fff2cf');
      ctx.drawImage(World.spr.star, W / 2 - 124, y + 16);
      this.text(ctx, 'Neue Erinnerung!', W / 2 + 6, y + 20, 12, '#c8463a', 'center', 700);
      this.text(ctx, ts.title, W / 2 + 6, y + 36, 15, '#3b2416', 'center', 700);
      ctx.globalAlpha = 1;
    });
  },

  drawPortrait(ctx, who, px, py) {
    ctx.fillStyle = '#7a4a24'; ctx.fillRect(px - 2, py - 2, 96, 84);
    const pics = this.level && this.level.portraits ? this.level.portraits(this.res) : { leon: this.res.leonP, jonah: this.res.jonahP };
    if (pics[who]) return ctx.drawImage(pics[who], 0, 6, 160, 139, px, py, 92, 80);
    ctx.fillStyle = who === 'meiser' ? '#e9b98a' : '#9fd0e8'; ctx.fillRect(px, py, 92, 80);
    const talk = this.dialog && this.dialog.shown < this.dialog.lines[this.dialog.i][1].length && Math.floor(this.t * 8) % 2;
    if (who === 'meiser') {
      const f = this.meiserSpr[talk ? 1 : 0];
      ctx.drawImage(f, 4, 0, 32, 36, px + 14, py + 2, 64, 72);
      ctx.drawImage(f, 4, 36, 32, 4, px + 14, py + 74, 64, 6);
      return;
    }
    const n = this.speakerNpc(who);
    const look = n ? n.adult || n.look : this.level && this.level.lookOf && this.level.lookOf(who);
    if (look && look.top) {
      // a teacher: head and shoulders of the adult sprite
      const f = adultFrame(look, 'down', 1, { talk, light: false });
      const hy = Math.round(ADULT_H - 1 - 3 - (look.h || 76) * 0.31 - (look.h || 76) * 0.32 + 2 - 12);
      ctx.fillStyle = '#e9c8a0'; ctx.fillRect(px, py, 92, 80);
      ctx.drawImage(f, 2, hy - 12, 40, 36, px + 6, py + 2, 80, 72);
      ctx.drawImage(f, 2, hy + 23, 40, 2, px + 6, py + 74, 80, 6);
      return;
    }
    if (!look) {
      // somebody we can't see: a dark silhouette with a question mark
      ctx.fillStyle = '#5a7a9a'; ctx.beginPath(); ctx.arc(px + 46, py + 32, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(px + 20, py + 52, 52, 28);
      this.text(ctx, '?', px + 46, py + 40, 22, '#d8e8f4', 'center', 700);
      return;
    }
    const f = kidFrame(look, 'down', 1, 'stand', { mouth: talk ? 'open' : 'smile', eyes: 'open' });
    ctx.drawImage(f, 0, 0, 36, 40, px + 10, py, 72, 80);
  },

  // a scene may fix the dialog box at the top or the bottom (e.g. while a mini-game fills the lower half)
  dialogY() {
    const pos = World.scene && World.scene.dialogPos ? World.scene.dialogPos() : null;
    return pos === 'top' ? 50 : pos === 'bottom' ? 252 : World.playerScreenY() > 230 ? 50 : 252;
  },

  drawDialog(ctx) {
    const d = this.dialog;
    if (!d) return;
    const [who, text, choices] = d.lines[d.i];
    const x = 20, w = W - 40, h = 98, y = this.dialogY();
    // 'info' and voices from off screen (jonahOff, leonOff) have no portrait
    const hasPortrait = who !== 'info' && !/Off$/.test(who);
    this.panel(ctx, x, y, w, h);
    const lines = this.wrap(ctx, text, hasPortrait ? w - 140 : w - 40, 17);
    let left = d.shown;
    lines.forEach((ln, i) => {
      const part = ln.slice(0, Math.max(0, left));
      left -= ln.length + 1;
      this.text(ctx, part, x + 18, y + 30 + i * 21, 17, '#3b2416', 'left', 400);
    });
    const done = d.shown >= text.length;
    if (done && !choices && Math.floor(this.t * 3) % 2 === 0) {
      ctx.fillStyle = '#c8463a';
      const ax = hasPortrait ? x + w - 128 : x + w - 22, ay = y + h - 20;
      ctx.beginPath(); ctx.moveTo(ax - 6, ay); ctx.lineTo(ax + 6, ay); ctx.lineTo(ax, ay + 7); ctx.fill();
    }
    if (hasPortrait) this.drawPortrait(ctx, who, x + w - 112, y + 9);
    const name = who === 'info' ? null : (NAMES[who] || who);
    if (name) {
      ctx.font = `700 15px ${FONT_UI}`;
      const nw = ctx.measureText(name).width + 24;
      this.panel(ctx, x + 12, y - 22, nw, 28, '#fff2cf');
      this.text(ctx, name, x + 12 + nw / 2, y - 3, 15, '#7a4a24', 'center', 700);
    }
    if (choices && done) {
      ctx.font = `600 15px ${FONT_UI}`;
      const cw = Math.max(...choices.map(c => ctx.measureText(c).width)) + 48, ch = 16 + choices.length * 24;
      const cx = x + w - cw - (hasPortrait ? 120 : 6), cy = y < 120 ? y + h + 4 : y - ch - 4;
      this.panel(ctx, cx, cy, cw, ch, '#fff2cf');
      choices.forEach((c, i) => {
        const sel = i === d.choice;
        if (sel) { ctx.fillStyle = '#ffe0a0'; ctx.fillRect(cx + 7, cy + 9 + i * 24, cw - 14, 22); }
        this.text(ctx, (sel ? '▶ ' : '   ') + c, cx + 14, cy + 25 + i * 24, 15, sel ? '#c8463a' : '#3b2416', 'left', 600);
      });
    }
  },

  drawSong(ctx) {
    const s = this.song;
    if (!s) return;
    const el = this.songTime() / s.e;
    let cur = -1;
    for (let i = 0; i < s.starts.length; i++) if (el >= s.starts[i] && SONG.notes[i][0]) cur = i;
    const x = 34, w = W - 68, h = 150, y = World.playerScreenY() > 190 ? 8 : H - h - 10;
    this.panel(ctx, x, y, w, h, '#fff6dc');
    this.text(ctx, '♪ ' + SONG.title + ' ♪', W / 2, y + 24, 16, '#c8463a', 'center', 700);
    let k = 0;
    SONG.lines.forEach((line, li) => {
      ctx.font = `600 15px ${FONT_UI}`;
      const parts = line.map(([syl]) => {
        const join = syl.endsWith('-') || syl.endsWith('~');
        return { t: syl.endsWith('~') ? syl.slice(0, -1) + '-' : join ? syl.slice(0, -1) : syl, join };
      });
      const full = parts.filter(p => p.t).map(p => p.t + (p.join ? '' : ' ')).join('').trim();
      let px = W / 2 - ctx.measureText(full).width / 2;
      const ly = y + 50 + li * 24;
      parts.forEach(p => {
        const idx = k++, isCur = idx === cur, past = idx < cur;
        if (!p.t) return;
        const str = p.t + (p.join ? '' : ' ');
        const col = isCur ? '#c8463a' : past ? '#3b2416' : '#b8a27a';
        this.text(ctx, p.t, px, ly - (isCur ? 2 : 0), 15, col, 'left', isCur ? 700 : 600);
        ctx.font = `600 15px ${FONT_UI}`;
        px += ctx.measureText(str).width;
      });
    });
    if (cur < 0) this.text(ctx, 'Gleich geht’s los ...', W / 2, y + h - 12, 11, '#9a7a4a', 'center');
  },

  // A sheet of paper popping up, slightly rotated; draws its content via fn(x, y, w, h).
  paperSheet(ctx, rot, fn) {
    const o = this.overlay, pop = Math.min(1, o.t * 4);
    ctx.fillStyle = 'rgba(18,12,8,0.6)'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pop;
    const x = 104, y = 16, w = 440, h = 328;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x + 5, y + 6, w, h);
    ctx.fillStyle = '#fdfbf3'; ctx.fillRect(x, y, w, h);
    fn(x, y, w, h);
    ctx.restore();
    if (o.t > 0.5 && Math.floor(this.t * 2) % 2 === 0) this.text(ctx, 'ENTER: weiter', W - 14, H - 8, 12, '#fff6dc', 'right', 600);
  },

  // Wax-crayon stroke: the same path drawn a few times with a little jitter.
  crayon(ctx, r, col, width, pts, close = false) {
    ctx.strokeStyle = col; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let k = 0; k < 3; k++) {
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      pts.forEach(([px, py], i) => { const jx = px + (r() - 0.5) * 2.2, jy = py + (r() - 0.5) * 2.2; i ? ctx.lineTo(jx, jy) : ctx.moveTo(jx, jy); });
      if (close) ctx.closePath();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  },
  // Zig-zag scribble fill inside a clip path, like a child colouring in.
  scribble(ctx, r, col, clip, x0, y0, x1, y1, step = 4, width = 3) {
    ctx.save(); clip(); ctx.clip();
    ctx.strokeStyle = col; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.globalAlpha = 0.75;
    ctx.beginPath();
    let up = true;
    for (let x = x0; x <= x1; x += step) { ctx.lineTo(x + (r() - 0.5) * 2, up ? y0 + r() * 4 : y1 - r() * 4); up = !up; }
    ctx.stroke();
    ctx.restore(); ctx.globalAlpha = 1;
  },

  drawPorsche(ctx) {
    this.paperSheet(ctx, 0.02, (x, y) => {
      const r = rng(911), X = v => x + v, Y = v => y + v;
      // sky, sun and grass
      this.scribble(ctx, r, '#7cc3f2', () => { ctx.beginPath(); ctx.rect(X(10), Y(10), 420, 70); }, X(10), Y(10), X(430), Y(78), 6, 4);
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(X(60), Y(52), 24, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; this.crayon(ctx, r, '#f2a51c', 3, [[X(60 + Math.cos(a) * 30), Y(52 + Math.sin(a) * 30)], [X(60 + Math.cos(a) * 44), Y(52 + Math.sin(a) * 44)]]); }
      ctx.fillStyle = '#7a4a1a'; ctx.fillRect(X(51), Y(44), 3, 4); ctx.fillRect(X(65), Y(44), 3, 4);
      ctx.strokeStyle = '#c86a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(60), Y(52), 9, 0.2, Math.PI - 0.2); ctx.stroke();
      this.scribble(ctx, r, '#5aa84a', () => { ctx.beginPath(); ctx.rect(X(10), Y(250), 420, 68); }, X(10), Y(248), X(430), Y(318), 5, 4);
      this.crayon(ctx, r, '#8a8a8a', 6, [[X(16), Y(246)], [X(424), Y(244)]]);
      // the car body (911 side view)
      const body = () => {
        ctx.beginPath();
        ctx.moveTo(X(62), Y(222)); ctx.lineTo(X(64), Y(196));
        ctx.quadraticCurveTo(X(110), Y(178), X(170), Y(174));
        ctx.quadraticCurveTo(X(200), Y(132), X(250), Y(128));
        ctx.quadraticCurveTo(X(330), Y(130), X(372), Y(186));
        ctx.lineTo(X(382), Y(220)); ctx.closePath();
      };
      this.scribble(ctx, r, '#e0302a', body, X(60), Y(124), X(386), Y(224), 3, 4);
      ctx.save(); body(); ctx.strokeStyle = '#8a1a14'; ctx.lineWidth = 3; ctx.globalAlpha = 0.85; ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1;
      // windows
      const win1 = () => { ctx.beginPath(); ctx.moveTo(X(182), Y(172)); ctx.quadraticCurveTo(X(208), Y(140), X(246), Y(138)); ctx.lineTo(X(246), Y(172)); ctx.closePath(); };
      const win2 = () => { ctx.beginPath(); ctx.moveTo(X(256), Y(138)); ctx.quadraticCurveTo(X(310), Y(142), X(336), Y(172)); ctx.lineTo(X(256), Y(172)); ctx.closePath(); };
      this.scribble(ctx, r, '#a8ddf5', win1, X(180), Y(136), X(250), Y(174), 3, 3);
      this.scribble(ctx, r, '#a8ddf5', win2, X(254), Y(136), X(338), Y(174), 3, 3);
      ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
      win1(); ctx.stroke(); win2(); ctx.stroke(); ctx.globalAlpha = 1;
      // door, handle, spoiler, headlight, exhaust smoke
      this.crayon(ctx, r, '#8a1a14', 2, [[X(250), Y(176)], [X(252), Y(214)]]);
      this.crayon(ctx, r, '#2b2b2b', 3, [[X(232), Y(186)], [X(242), Y(186)]]);
      this.crayon(ctx, r, '#2b2b2b', 4, [[X(346), Y(160)], [X(372), Y(152)], [X(370), Y(160)]]);
      ctx.fillStyle = '#ffe680'; ctx.beginPath(); ctx.ellipse(X(84), Y(192), 9, 7, 0, 0, Math.PI * 2); ctx.fill();
      this.crayon(ctx, r, '#c8a020', 2, [[X(76), Y(188)], [X(92), Y(188)], [X(92), Y(198)], [X(76), Y(198)]], true);
      for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(398 + i * 12), Y(206 - i * 6), 6 + i * 2, 0, Math.PI * 2); ctx.stroke(); }
      for (const [lx, ly] of [[20, 170], [14, 190], [24, 210]]) this.crayon(ctx, r, '#6a6a6a', 2, [[X(lx), Y(ly)], [X(lx + 30), Y(ly)]]);
      // wheels
      for (const wx of [120, 318]) {
        ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.arc(X(wx), Y(222), 25, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c9c9c9'; ctx.beginPath(); ctx.arc(X(wx), Y(222), 11, 0, Math.PI * 2); ctx.fill();
        for (let a = 0; a < 5; a++) this.crayon(ctx, r, '#7a7a7a', 2, [[X(wx), Y(222)], [X(wx + Math.cos(a * 1.26) * 10), Y(222 + Math.sin(a * 1.26) * 10)]]);
      }
      this.text(ctx, 'PORSCHE 911', X(232), Y(112), 30, '#c8302a', 'center', 400, FONT_HAND);
      this.text(ctx, 'BRUMM!', X(380), Y(108), 20, '#3d6a2a', 'center', 400, FONT_HAND);
      this.text(ctx, 'Mehmet', X(420), Y(312), 22, '#24408e', 'right', 400, FONT_HAND);
    });
  },

  drawAufsatz(ctx) {
    this.paperSheet(ctx, -0.02, (x, y, w, h) => {
      for (let ly = y + 30; ly < y + h - 6; ly += 9) { ctx.fillStyle = '#d8e4f2'; ctx.fillRect(x + 8, ly, w - 16, 1); }
      ctx.fillStyle = '#f0a0a0'; ctx.fillRect(x + 30, y, 1, h);
      this.text(ctx, AUFSATZ.author, x + w - 14, y + 14, 6, '#24408e', 'right', 400, FONT_HAND);
      this.text(ctx, AUFSATZ.title, x + 36, y + 22, 6, '#24408e', 'left', 400, FONT_HAND);
      // the essay itself: microscopic handwriting filling the whole page
      ctx.font = `400 3px ${FONT_HAND}`;
      const all = AUFSATZ.text.repeat(20), words = all.split(' ');
      let line = '', ly = y + 29;
      for (const wd of words) {
        const test = line ? line + ' ' + wd : wd;
        if (ctx.measureText(test).width > w - 50 && line) {
          this.text(ctx, line, x + 36, ly, 3, '#2a4aa8', 'left', 400, FONT_HAND);
          line = wd; ly += 4.5;
          if (ly > y + h - 8) break;
        } else line = test;
      }
    });
  },

  drawLetter(ctx) {
    const o = this.overlay, pop = Math.min(1, o.t * 4);
    ctx.fillStyle = 'rgba(18,12,8,0.6)'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.rotate(-0.015); ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pop;
    const x = 120, y = 8, w = 408, h = 344;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x + 5, y + 6, w, h);
    ctx.fillStyle = '#fdfbf3'; ctx.fillRect(x, y, w, h);
    for (let ly = y + 70; ly < y + h - 8; ly += 21) { ctx.fillStyle = '#c9daf0'; ctx.fillRect(x + 8, ly, w - 16, 1); }
    ctx.fillStyle = '#f0a0a0'; ctx.fillRect(x + 44, y, 2, h);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(18,12,8,0.6)'; ctx.beginPath(); ctx.arc(x + 18, y + 30 + i * 46, 6, 0, Math.PI * 2); ctx.fill(); }
    this.text(ctx, LETTER.title, x + w / 2 + 16, y + 40, 30, '#24408e', 'center', 400, FONT_HAND);
    this.text(ctx, LETTER.sub, x + w / 2 + 16, y + 58, 11, '#8a7a6a', 'center', 600);
    let ry = y + 86;
    for (const [label, answer] of LETTER.rows) {
      this.text(ctx, label, x + 54, ry, 11, '#6a5a4a', 'left', 600);
      const ls = this.wrap(ctx, answer, w - 80, 19, FONT_HAND);
      ls.forEach((ln, i) => this.text(ctx, ln, x + 62, ry + 19 + i * 21, 19, '#2a4aa8', 'left', 400, FONT_HAND));
      ry += 19 + ls.length * 21 + 8;
    }
    // doodles: football, handball, heart
    const p = new Pix(ctx);
    ctx.save(); ctx.translate(x + w - 60, y + 96);
    p.ellipse(0, 0, 9, 9, '#2b2b2b').ellipse(0, 0, 8, 8, '#ffffff').rect(-2, -2, 5, 5, '#2b2b2b').rect(-7, -1, 3, 3, '#2b2b2b').rect(5, -1, 3, 3, '#2b2b2b').rect(-1, 5, 3, 2, '#2b2b2b').rect(-1, -8, 3, 2, '#2b2b2b');
    ctx.restore();
    ctx.save(); ctx.translate(x + w - 34, y + 124);
    p.ellipse(0, 0, 8, 8, '#2b2b2b').ellipse(0, 0, 7, 7, '#e9a23b').rect(-7, -1, 14, 2, '#2b2b2b').rect(-1, -7, 2, 14, '#2b2b2b');
    ctx.restore();
    this.text(ctx, '♥', x + w - 30, y + 44, 22, '#e25a6a', 'center', 700);
    ctx.restore();
    if (o.t > 0.5 && Math.floor(this.t * 2) % 2 === 0) this.text(ctx, 'ENTER: weiter', W - 14, H - 8, 12, '#fff6dc', 'right', 600);
  },

  drawZeugnis(ctx) {
    const o = this.overlay;
    ctx.fillStyle = 'rgba(18,12,8,0.7)'; ctx.fillRect(0, 0, W, H);
    for (const c of o.confetti) {
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.r);
      ctx.fillStyle = c.c; ctx.fillRect(-3, -1.5, 6, 3); ctx.restore();
    }
    const pop = Math.min(1, o.t * 3);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pop;
    const x = 64, y = 10, w = W - 128, h = H - 20, Z = this.level.zeugnis || ZEUGNIS, n = this.level.n || 1;
    ctx.fillStyle = '#3b2416'; ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = '#fbf8ee'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#9ab0c8'; ctx.lineWidth = 1; ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
    // a long school name moves left so it does not run into Leon's photo
    ctx.font = `600 11px ${FONT_UI}`;
    this.text(ctx, Z.school, Math.min(W / 2, x + w - 94 - ctx.measureText(Z.school).width / 2), y + 26, 11, '#6a6a7a', 'center', 600);
    this.text(ctx, Z.title || 'ZEUGNIS', W / 2, y + 56, 30, '#24305e', 'center', 700);
    this.text(ctx, Z.line || `Klasse ${Z.cls || 4} · ${Z.year} · Fach: Große Pause`, W / 2, y + 72, 11, '#6a6a7a', 'center');
    this.text(ctx, 'für', x + 30, y + 98, 12, '#6a6a7a', 'left');
    this.text(ctx, 'Leon', x + 56, y + 100, 24, '#2a4aa8', 'left', 400, FONT_HAND);
    const pics = this.level.portraits ? this.level.portraits(this.res) : null;
    ctx.drawImage((pics && pics.leon) || (n === 2 ? this.res.leon2P : this.res.leonP), x + w - 84, y + 22, 58, 58);
    ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 2; ctx.strokeRect(x + w - 84, y + 22, 58, 58);
    const grades = this.level.grades();
    grades.push(['Erinnerungen gefunden', `${this.mem.size} von ${this.level.memories.length}`]);
    const remark = this.wrap(ctx, 'Bemerkungen: ' + Z.remark, w - 64, 11);
    // a long list gets tighter rows and the stamp moves down, so the remark never runs into the stamp
    let top = y + 122, step = grades.length > 8 ? 15 : 17, stampY = y + h - 40;
    const remarkEnd = () => top + grades.length * step + 4 + (remark.length - 1) * 13 + 3;
    if (remarkEnd() > stampY - 22) {
      top = y + 114; stampY = y + h - 24;
      step = clamp(Math.floor((stampY - 24 - 7 - (remark.length - 1) * 13 - top) / grades.length), 12, 15);
    }
    const fs = step < 14 ? 11 : 12;
    grades.forEach(([f, g], i) => {
      const ry = top + i * step;
      ctx.fillStyle = i % 2 ? 'rgba(154,176,200,0.12)' : 'rgba(154,176,200,0.25)'; ctx.fillRect(x + 24, ry - 12, w - 48, Math.min(16, step));
      this.text(ctx, f, x + 32, ry, fs, '#3b3b4a', 'left', 600);
      this.text(ctx, g, x + w - 32, ry, fs, '#24305e', 'right', 700);
    });
    const by = top + grades.length * step + 4;
    remark.forEach((ln, i) => this.text(ctx, ln, x + 32, by + i * 13, 11, '#4a4a5a', 'left'));
    this.text(ctx, Z.next, x + 32, y + h - 22, 16, '#3d8a3d', 'left', 700);
    this.text(ctx, Z.sign, x + w - 92, y + h - 30, 22, '#2a4aa8', 'center', 400, FONT_HAND);
    ctx.fillStyle = '#6a6a7a'; ctx.fillRect(x + w - 150, y + h - 26, 116, 1);
    this.text(ctx, Z.signRole || 'Klassenlehrerin', x + w - 92, y + h - 14, 10, '#6a6a7a', 'center');
    // stamp
    const [st1, st2] = Z.stamp || ['GGS', 'RADENBERG'];
    ctx.save(); ctx.translate(x + w - 200, stampY); ctx.rotate(-0.25);
    ctx.strokeStyle = 'rgba(60,90,200,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
    this.text(ctx, st1, 0, -2, 10, 'rgba(60,90,200,0.7)', 'center', 700);
    this.text(ctx, st2, 0, 9, 6, 'rgba(60,90,200,0.7)', 'center', 700);
    ctx.restore();
    ctx.restore();
    if (o.t > 1 && Math.floor(this.t * 2) % 2 === 0) this.text(ctx, `Level ${n} geschafft!  ENTER: weiter`, W / 2, H - 1, 12, '#fff6dc', 'center', 600);
  },

  drawList(ctx) {
    ctx.fillStyle = 'rgba(18,12,8,0.55)'; ctx.fillRect(0, 0, W, H);
    const x = 134, y = 8, w = 380, h = 344;
    this.panel(ctx, x, y, w, h);
    this.text(ctx, `Erinnerungen – Level ${this.level.n || 1}`, W / 2, y + 30, 19, '#3b2416', 'center', 700);
    const step = Math.min(24, 270 / this.level.memories.length);
    this.level.memories.forEach((m, i) => {
      const ry = y + 54 + i * step, got = this.mem.has(m.id);
      if (got) ctx.drawImage(World.spr.star, x + 26, ry - 11);
      else { ctx.strokeStyle = '#b8a27a'; ctx.lineWidth = 1; ctx.strokeRect(x + 27.5, ry - 9.5, 9, 9); }
      this.text(ctx, got ? m.title : '???', x + 48, ry, 14, got ? '#3b2416' : '#a89272', 'left', got ? 700 : 600);
      this.text(ctx, m.where, x + w - 24, ry, 11, '#9a7a4a', 'right');
    });
    this.text(ctx, 'TAB oder ENTER: schließen', W / 2, y + h - 14, 11, '#9a7a4a', 'center');
  },
};

Game.start();
