'use strict';
// Level 3 – Universität Duisburg-Essen (2014–2022), part 4: the story.
// Bachelor: Hörsaal MD 163 (Hebel-Quiz, schlafender Jonah, die Show), Chemiepraktikum, Campus (Papierflieger,
// Beerpong, die Mensa hat zu), Baguette-Laden, GET-1-Klausur. Master: der leere Hörsaal, zuhause, die
// Absolventenfeier. PhD: Reaktorhalle (FSP bei Prof. Wiggers, Lichtbogen bei Prof. Kruis), die Singularität
// und das Unbekannte. The places are built in level3_szenen.js and level3_orte.js, the mini-games are in
// level3_spiele.js, all texts in texte.js (TEXT3, ZEUGNIS3).

const MEM_L3 = [
  { id: 'hebel', title: 'Wer wird Hebelionär?', where: 'Hörsaal MD 163' },
  { id: 'album', title: 'Schlafender Jonah', where: 'Hörsaal MD 163' },
  { id: 'show', title: 'Die spannendste Vorlesung', where: 'Hörsaal MD 163' },
  { id: 'riss', title: 'Der Riss im Türrahmen', where: 'Hörsaal MD 163' },
  { id: 'praktikum', title: '38 Versuche à 20 Seiten', where: 'Chemiepraktikum' },
  { id: 'flieger', title: 'Der Papierflieger-Wettbewerb', where: 'Campus' },
  { id: 'beerpong', title: 'Beerpong 2 gegen 2', where: 'Campus' },
  { id: 'baguette', title: 'Viel zu viel Remoulade', where: 'Baguette-Laden' },
  { id: 'nippel', title: 'Die 3. Nippel-Thematik', where: 'Baguette-Laden' },
  { id: 'get', title: 'GET-1-Klausur', where: 'Seminarraum' },
  { id: 'online', title: 'Online-Vorlesung', where: 'Zuhause' },
  { id: 'abschluss', title: 'Der Abschluss', where: 'Absolventenfeier' },
  { id: 'flamme', title: 'Ich mag Flammen', where: 'Reaktorhalle' },
  { id: 'bogen', title: 'Ich mag Lichtbögen', where: 'Reaktorhalle' },
  { id: 'singularitaet', title: 'Ins Unbekannte', where: '???' },
];

(() => {
  const st = () => Game.state;
  const place = (n, x, y, face) => { n.x = x; n.y = y; n.auto = null; n.moving = false; if (face) n.face = face; };
  const arrived = (...ns) => () => ns.every(n => !n.auto);
  const since = t0 => Game.t - t0;

  // black for a moment: fn() moves people or changes the scene while nobody can see it
  function* blackout(fn) {
    Game.fadeDir = 1;
    yield { until: () => Game.fade >= 1 };
    fn();
    Game.fadeDir = -1;
    yield { until: () => Game.fade <= 0 };
  }
  const fadeTo = (key, spawn, after) => blackout(() => { Game.goto(key, spawn, true); if (after) after(World.scene); });

  // Bachelor, Master, graduation gown, PhD: Leon's sprite (and the portraits) change with the phase
  const SHEET = { b: 'leon3b', m: 'leon3m', g: 'leon3g', p: 'leon3p' };
  function setPhase(ph) { st().phase = ph; World.leon = Game.res[SHEET[ph]] || Game.res.leon3m; }

  // ================================================================== BACHELOR: Hörsaal MD 163
  function* lectureScript() {
    const s = st(), sc = World.scene, pl = World.player, { jonah, kadir, tom } = sc;
    yield* L3.card('Bachelor', 'Wintersemester 2014/15', null, 0.6);
    yield { say: TEXT3.vlIntro };
    yield { say: TEXT3.hebelFrage };
    s.quiz = yield* L3.play(L3.quiz(Object.assign({}, TEXT3.hebelQuiz, { phone: TEXT3.hebelPhone, wrong: TEXT3.hebelWrong })));
    Game.found('hebel');
    yield { say: TEXT3.hebelRight };
    // the lecture goes on ... and on ... and Jonah falls asleep
    yield { say: TEXT3.einschlafen.slice(0, 1) };
    jonah.sleep = true;
    yield { wait: 2.4 };
    kadir.face = 'left'; tom.face = 'right'; pl.face = 'right';
    yield { say: TEXT3.einschlafen.slice(1) };
    yield { wait: 0.3 };
    L3.flash(0.9); Sound.shutter();
    yield { wait: 0.9 };
    Game.found('album');
    yield { say: TEXT3.albumAfter };
    kadir.face = tom.face = pl.face = 'up';
    // fast forward: the most exciting lecture ever – and Jonah sleeps through all of it
    yield { say: TEXT3.ffStart };
    L3.fx.ff = true; Sound.play('hoersaalFF');
    s.show = { t: 0 };
    yield { until: () => s.show.done };
    L3.fx.ff = false; Sound.play('hoersaal');
    Game.found('show');
    yield { wait: 0.8 };
    jonah.sleep = false; jonah.face = 'left';
    pl.face = 'right'; kadir.face = 'left'; tom.face = 'right';
    yield { say: TEXT3.aufwachen };
    yield { say: TEXT3.vlEnde };
    s.lectureOver = true;
    World.camFocus = null;
    yield { say: TEXT3.jonahAfter };
  }

  // leaving the lecture hall: the crack in the door frame, then off to the lab course
  L3.onExitHoersaal = () => { if (!st().rissDone) Game.runScript(rissScript()); };
  function* rissScript() {
    const s = st(), sc = World.scene, pl = World.player, j = sc.jonah, R0 = L3.HS.rows[0];
    s.rissDone = true;
    pl.face = 'right';
    L2.walkPath(j, [[j.x, R0], [618, R0], [pl.x - 28, pl.y + 4]], 160, null, 'right');
    yield { until: arrived(j) };
    yield { say: TEXT3.riss };
    Game.found('riss');
    yield { wait: 0.5 };
    if (baustelle()) { yield { until: () => !Game.toasts.length }; return openBaustelle(); }
    yield* fadeTo('labor', { x: L3.LB.door[0], y: L3.LB.door[1] - 34, face: 'up' });
    yield { wait: 0.3 };
    yield { say: TEXT3.laborIntro };
    s.laborIntro = true; s.benchDone = [false, false, false];
  }

  // ================================================================== Baustelle
  // While BAUSTELLE3 (texte.js) is on, the level ends after the lecture hall: a construction sign, then back to
  // the level list (not counted as done). index.html?komplett plays the whole level anyway, for testing.
  const baustelle = () => BAUSTELLE3 && !/[?&]komplett\b/.test(location.search);
  function openBaustelle() {
    Sound.error();
    Game.overlay = {
      kind: 'baustelle', t: 0,
      then: () => {
        Game.mode = 'fade'; Game.fadeDir = 1;
        Game.fadeAction = () => { Game.mode = 'chapters'; Game.menu = 2; Sound.play('title'); };
      },
    };
    Game.mode = 'overlay';
  }
  function drawBaustelle(ctx, G) {
    const o = G.overlay, pop = Math.min(1, o.t * 4), B = TEXT3.baustelle;
    ctx.fillStyle = 'rgba(18,12,8,0.7)'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pop;
    const w = 440, h = 216, x = (W - w) / 2, y = 52;
    G.panel(ctx, x, y, w, h, '#fff2cf');
    // yellow and black warning stripes at the top and the bottom of the sign
    const stripes = sy => {
      ctx.save();
      ctx.beginPath(); ctx.rect(x + 14, sy, w - 28, 16); ctx.clip();
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(x + 14, sy, w - 28, 16);
      ctx.fillStyle = '#2b2118';
      for (let sx = x - 2; sx < x + w; sx += 28) {
        ctx.beginPath(); ctx.moveTo(sx, sy + 16); ctx.lineTo(sx + 14, sy + 16); ctx.lineTo(sx + 30, sy); ctx.lineTo(sx + 16, sy); ctx.fill();
      }
      ctx.restore();
    };
    stripes(y + 14); stripes(y + h - 30);
    // two traffic cones next to the text
    const cone = (cx, by) => {
      for (let r = 0; r < 12; r++) {
        ctx.fillStyle = r === 4 || r === 5 || r === 8 || r === 9 ? '#ffffff' : '#f07a2a';
        const half = 3 + r;
        ctx.fillRect(cx - half, by - 40 + r * 3, half * 2, 3);
      }
      ctx.fillStyle = '#3b2416'; ctx.fillRect(cx - 20, by - 4, 40, 5);
    };
    cone(x + 46, y + h - 42); cone(x + w - 46, y + h - 42);
    G.text(ctx, B.title, W / 2, y + 78, 30, '#c8463a', 'center', 700);
    B.lines.forEach((s, i) => G.text(ctx, s, W / 2, y + 120 + i * 26, 16, '#3b2416', 'center', 600));
    ctx.restore();
    if (o.t > 0.5) G.shadowText(ctx, 'ENTER: zurück zur Level-Auswahl', W / 2, y + h + 30, 14, '#fff2cf', 'center', 600);
  }

  // ================================================================== Chemiepraktikum
  L3.runBench = i => {
    const s = st();
    if (!s.laborIntro) return;
    if (s.benchDone[i]) return say(TEXT3.benchAgain);
    Game.runScript(benchScript(i));
  };
  function* benchScript(i) {
    const s = st(), b = L3.LB.benches[i], pl = World.player;
    pl.auto = { x: b.x + L3.LB.bw / 2, y: L3.LB.by + 50, speed: 110, ghost: true, face: 'up' };
    yield { until: () => !pl.auto };
    const game = b.kind === 'titr' ? L3.titration() : b.kind === 'flame' ? L3.flametest() : L3.destill();
    s[b.kind] = yield* L3.play(game);
    s.benchDone[i] = true;
    if (s.benchDone.every(Boolean)) {
      s.laborDone = true;
      Game.found('praktikum');
      yield { say: TEXT3.laborDone };
    } else yield { say: TEXT3.laborDone1 };
  }
  L3.onExitLabor = () => {
    if (!st().laborDone) return say(TEXT3.laborWait);
    if (!st().campus) Game.runScript(campusScript());
  };
  function* campusScript() {
    st().campus = true;
    yield* fadeTo('campus', { x: L3.CP.start[0], y: L3.CP.start[1], face: 'right' }, sc => L3.setFollowers(sc, [sc.jonah, sc.kadir, sc.tom], -1, 0));
    yield { say: TEXT3.campusIntro };
  }

  // ================================================================== Campus
  // the O-Woche paper plane contest (starts by itself when Leon comes close)
  L3.onFlieger = () => Game.runScript(fliegerScript());
  function* fliegerScript() {
    const s = st(), sc = World.scene, pl = World.player, CP = L3.CP, friends = [sc.jonah, sc.kadir, sc.tom];
    sc.followPause = true;
    pl.auto = { x: 640, y: 742, speed: 120, ghost: true, face: 'up' };
    [[612, 754], [670, 748], [698, 760]].forEach(([x, y], i) => { friends[i].auto = { x, y, speed: 140, face: 'up' }; });
    yield { until: () => !pl.auto && friends.every(n => !n.auto) };
    yield { say: TEXT3.fliegerIntro };
    Sound.whoosh();
    s.planes = [];
    CP.erstiY.forEach((y, i) => {
      if (i === 2) return;                     // this one has other plans
      s.planes.push({ x0: CP.start0 + 12, y0: y - 46, x1: CP.start0 + 80 + Math.random() * 160, y1: y - 2, t: -i * 0.2, dur: 1.2 + Math.random() * 0.6, arc: 14 + Math.random() * 20 });
    });
    yield { wait: 2.6 };
    yield { say: TEXT3.fliegerChew };
    const e = sc.erstis[2];
    for (let k = 0; k < 3; k++) { World.puff(e.x + 4, e.y - 82, 'text', { text: 'MAMPF', vy: -10, life: 0.6, col: '#ffffff' }); Sound.pok(0.6); yield { wait: 0.5 }; }
    World.puff(e.x + 10, e.y - 74, 'text', { text: 'PFFT!', vy: -12, life: 0.8, col: '#ffffff' });
    s.spit = { x0: e.x + 8, y0: e.y - 52, x1: CP.finish + 24, y1: e.y - 2, t: 0, dur: 0.9 };
    Sound.whoosh();
    yield { wait: 0.95 };
    Sound.splat();
    yield { wait: 0.7 };
    Sound.cheer();
    yield { say: TEXT3.fliegerEnd };
    Game.found('flieger');
    L3.resumeFollow(sc);
    if (!Game.has('beerpong')) yield { say: TEXT3.pongHint };
  }

  // Beerpong: Leon and Jonah against Kadir and Tom
  L3.onPong = () => {
    if (Game.has('beerpong')) return say(TEXT3.beerpongAgain);
    Game.runScript(pongScript());
  };
  function* pongScript() {
    const s = st(), sc = World.scene, pl = World.player, P = L3.CP.pong;
    sc.followPause = true;
    pl.auto = { x: P.x - 66, y: P.y + 2, speed: 120, ghost: true, face: 'right' };
    sc.orga.auto = { x: P.x, y: P.y - 46, speed: 100, face: 'down' };
    sc.jonah.auto = { x: P.x - 70, y: P.y - 24, speed: 140, face: 'right' };
    sc.kadir.auto = { x: P.x + 68, y: P.y - 24, speed: 140, face: 'left' };
    sc.tom.auto = { x: P.x + 66, y: P.y + 4, speed: 140, face: 'left' };
    yield { until: () => !pl.auto && arrived(sc.orga, sc.jonah, sc.kadir, sc.tom)() };
    yield { say: TEXT3.beerpongIntro };
    yield { say: TEXT3.beerpongRules };
    s.pong = yield* L3.play(L3.beerpong());
    yield { say: s.pong.win ? TEXT3.beerpongWin : TEXT3.beerpongLose };
    Game.found('beerpong');
    L3.resumeFollow(sc);
    yield { say: TEXT3.mensaHint };
  }

  // the Mensa is closed: Baguette or Culinarium? (Baguette.)
  L3.onMensa = () => {
    if (!Game.has('beerpong')) return say(TEXT3.mensaFirst);
    if (!st().mensa) Game.runScript(mensaScript());
  };
  function* mensaScript() {
    const s = st(), sc = World.scene, pl = World.player;
    s.mensa = true;
    sc.followPause = true;
    pl.face = 'up';
    yield { say: TEXT3.mensaZu };
    if (Game.choice === 1) yield { say: TEXT3.culinarium };
    yield { say: TEXT3.wieHin };
    // ... a cross-fade, and we are there
    L3.crossTo('baguette', { x: 262, y: 322, face: 'up' }, 1.8);
    yield { wait: 2.0 };
    yield* baguetteScript();
  }

  // ================================================================== Baguette-Laden
  function* baguetteScript() {
    const s = st(), sc = World.scene, pl = World.player, { chefin, kollegin, jonah, kadir, tom } = sc, B = L3.BG.behind;
    yield { say: TEXT3.baguetteIntro };
    // the two go out for a smoke, Leon takes over the counter
    L2.walkPath(chefin, [[476, B], [476, 300], [274, 362]], 120, null, 'down');
    L2.walkPath(kollegin, [[476, B], [476, 310], [246, 362]], 110, null, 'down');
    yield { until: arrived(chefin, kollegin) };
    s.smoking = true;
    L2.walkPath(pl, [[476, 300], [476, B - 4], [300, B - 4]], 120, null, 'down');
    yield { until: () => !pl.auto };
    yield { say: TEXT3.baguetteRules };
    s.bag = yield* L3.play(L3.baguette());
    Game.found('baguette');
    s.smoking = false;
    L2.walkPath(chefin, [[386, 200]], 120, null, 'up');
    yield { until: arrived(chefin) };
    yield { say: TEXT3.baguetteDone };
    // eating at the table by the window
    yield* blackout(() => {
      place(chefin, 300, B, 'down'); place(kollegin, 200, B, 'down');
      place(pl, 392, 302, 'up');
      place(jonah, 352, 276, 'right'); place(kadir, 432, 276, 'left'); place(tom, 392, 238, 'down');
      s.eating = true;
    });
    yield { say: TEXT3.essen };
    Game.found('nippel');
    yield { wait: 0.4 };
    // ... the GET exam is TODAY
    const [sx, sy] = L3.SR.seatPos(...L3.SR.seats.leon);
    yield* fadeTo('seminar', { x: sx, y: sy, face: 'up' });
    yield* examScript();
  }

  // ================================================================== GET-1-Klausur
  function* examScript() {
    const s = st(), sc = World.scene, pl = World.player;
    yield { wait: 0.4 };
    yield { say: TEXT3.klausurIntro };
    s.exam = yield* L3.play(L3.exam(TEXT3.klausurFragen));
    yield { say: TEXT3.klausurEnde };
    Game.found('get');
    // afterwards the four of them meet at the door
    yield* blackout(() => {
      for (const n of sc.npcs) if (n.id === 'extra') n.hidden = true;
      place(pl, 46, 280, 'right');
      place(sc.jonah, 90, 266, 'left'); place(sc.kadir, 98, 298, 'left'); place(sc.tom, 64, 318, 'up');
    });
    yield { say: TEXT3.klausurTreffen };
    yield { say: s.exam.pass ? TEXT3.klausurPass : TEXT3.klausurFail };
    yield { say: TEXT3.klausurGehen };
    s.examDone = true;
  }

  // ================================================================== MASTER
  L3.onExitSeminar = () => { if (!st().master) Game.runScript(masterScript()); };
  function* masterScript() {
    const s = st();
    s.master = true;
    yield* L3.card('Master', 'Ein paar Semester später ...', () => {
      setPhase('m');
      // the experiments are gone – only the hole in the ceiling is still there
      s.nails = false; s.laser = false; s.ball = undefined; s.balloons = null; s.beams = [];
      Game.goto('hoersaal2', { x: L3.HS.seat.leon, y: L3.HS.rows[0], face: 'up' }, true);
    });
    const sc = World.scene, pl = World.player;
    yield { wait: 0.8 };
    pl.face = 'right'; sc.jonah.face = 'left';
    yield { say: TEXT3.masterHall };
    yield { wait: 0.5 };
    // zoom out: the lecture hall is only on Leon's laptop – it is 2020
    const img = L3.snap();
    Game.goto('zuhause', { x: L3.ZH.chair[0], y: L3.ZH.chair[1], face: 'up' }, true);
    World.scene.screenImg = img;
    L3.fx.zoom = { img, t: 0, dur: 2.6, rect: L3.ZH.rect };
    yield { wait: 2.9 };
    L3.fx.zoom = null;
    yield { say: TEXT3.zuhause };
    Game.found('online');
    s.homeIntro = true;
  }

  // the graduation: gowns, flowers from Kavita and Lisa, a photo
  L3.onExitZimmer = () => { if (!st().feier) Game.runScript(feierScript()); };
  function* feierScript() {
    const s = st();
    s.feier = true;
    yield { say: TEXT3.zuhauseTuer };
    yield* fadeTo('abschluss', { x: 304, y: 228, face: 'down' }, sc => { setPhase('g'); place(sc.jonah, 338, 228, 'down'); });
    const sc = World.scene, pl = World.player, { jonah, kavita, lisa } = sc;
    yield { wait: 0.8 };
    L2.walkPath(kavita, [[392, 236]], 100, null, 'left');
    L2.walkPath(lisa, [[420, 214]], 100, null, 'left');
    yield { until: arrived(kavita, lisa) };
    pl.face = 'right'; jonah.face = 'right';
    yield { say: TEXT3.abschluss.slice(0, 4) };
    s.flowers = true; Sound.sparkle();
    yield { wait: 0.6 };
    yield { say: TEXT3.abschluss.slice(4) };
    // Lisa takes the photo, Leon and Jonah shake hands
    L2.walkPath(lisa, [[322, 302]], 110, null, 'up');
    L2.walkPath(kavita, [[440, 252]], 90, null, 'left');
    yield { until: arrived(kavita, lisa) };
    pl.face = 'right'; jonah.face = 'left';
    yield { wait: 0.9 };
    pl.face = 'down'; jonah.face = 'down';
    yield { wait: 0.6 };
    L3.flash(1.2); Sound.shutter();
    yield { wait: 1.3 };
    yield { say: TEXT3.abschlussFoto };
    Game.found('abschluss');
    yield { wait: 0.6 };
    // cross-fade into the PhD
    setPhase('p');
    L3.crossTo('halle', { x: L3.RK.start[0], y: L3.RK.start[1], face: 'up' }, 2.2);
    const h = World.scene;
    L3.setFollowers(h, [h.jonah], 1, 0);
    L3.banner('PhD', 'Promotion an der UDE');
    yield { wait: 2.6 };
    yield { say: TEXT3.phdIntro };
    yield { say: TEXT3.phdHint };
  }

  // ================================================================== PhD: Reaktorhalle
  // Prof. Wiggers (FSP) asks Leon, Prof. Kruis (Lichtbogen) asks Jonah – and Leon helps
  L3.onWiggers = () => {
    if (Game.has('flamme')) return say(TEXT3.wiggersAgain);
    Game.runScript(fspScript());
  };
  function* fspScript() {
    const s = st(), sc = World.scene, pl = World.player;
    sc.followPause = true;
    L3.faceTo(sc.wiggers, pl.x, pl.y);
    yield { say: TEXT3.wiggers };
    s.fsp = yield* L3.play(L3.reactorGame(L3.FSP));
    yield { say: TEXT3.wiggersDone };
    Game.found('flamme');
    L3.resumeFollow(sc);
    yield* giantCheck();
  }
  L3.onKruis = () => {
    if (Game.has('bogen')) return say(TEXT3.kruisAgain);
    Game.runScript(arcScript());
  };
  function* arcScript() {
    const s = st(), sc = World.scene, pl = World.player, k = sc.kruis, j = sc.jonah;
    sc.followPause = true;
    // Prof. Kruis wants Jonah: Jonah steps up next to Leon
    const [jx, jy] = World.freeSpot(pl.x, pl.y + 24, j);
    j.auto = { x: jx, y: jy, speed: 130 };
    yield { until: arrived(j) };
    L3.faceTo(j, k.x, k.y); L3.faceTo(k, j.x, j.y);
    yield { say: TEXT3.kruis };
    s.arc = yield* L3.play(L3.reactorGame(L3.ARC));
    yield { say: TEXT3.kruisDone };
    Game.found('bogen');
    L3.resumeFollow(sc);
    yield* giantCheck();
  }

  // both synthesis routes work: the third, giant reactor wakes up and forms a singularity
  function* giantCheck() {
    if (!Game.has('flamme') || !Game.has('bogen')) return;
    const s = st(), sc = World.scene, pl = World.player, j = sc.jonah, [gx, gy] = L3.RK.giant;
    sc.followPause = true;
    yield { wait: 1.0 };
    World.camFocus = { x: gx, y: gy - 100 };
    s.giant = true; s.giantT = 0;
    Sound.rumble();
    yield { wait: 2.2 };
    yield { say: TEXT3.singularitaet };
    // space-time breaks open, the two are pulled in – together
    Sound.warp();
    pl.auto = { x: gx - 14, y: gy + 26, speed: 80, ghost: true, face: 'up' };
    j.auto = { x: gx + 14, y: gy + 26, speed: 80, face: 'up' };
    let t0 = Game.t;
    yield { until: () => { L3.fx.warp = Math.min(0.6, since(t0) * 0.2); return !pl.auto && !j.auto; } };
    const draw0 = j.draw;
    j.draw = (ctx, n, w) => { ctx.globalAlpha = n.alpha ?? 1; draw0(ctx, n, w); ctx.globalAlpha = 1; };
    t0 = Game.t; Sound.warp();
    yield {
      until: () => {
        const u = Math.min(1, since(t0) / 2.6);
        pl.lift = j.lift = Math.round(u * u * 130); pl.alpha = j.alpha = 1 - u * u;
        L3.fx.warp = 0.6 + u * 0.9;
        return u >= 1;
      },
    };
    yield { say: TEXT3.insUnbekannte };
    L3.flash(1.6); Sound.thud();
    World.camFocus = null; L3.fx.warp = 0; pl.alpha = undefined;
    j.draw = draw0; j.alpha = undefined; j.lift = 0;
    Game.goto('unbekannt', { x: 290, y: 236, face: 'down' }, true);
    Game.found('singularitaet');
    yield { wait: 2.4 };
    // PLATZHALTER: TEXT3.finale – den Abschlussdialog schreibt Jonah selbst
    yield { say: TEXT3.finale };
    yield { wait: 1.2 };
    Game.openZeugnis();
  }

  // ================================================================== grades on the certificate
  function reactorGrade(r) {
    if (!r) return '–';
    return !r.wrongs ? 'sehr gut (fehlerfrei)' : r.wrongs <= 2 ? `gut (${r.wrongs}× daneben)` : `befriedigend (${r.wrongs}× daneben)`;
  }
  function labGrade(s) {
    const parts = [s.titr ? (s.titr.ok ? 'zartrosa' : 'flamingopink') : null, s.flame ? `${s.flame.score}/3 Flammen` : null, s.dest ? (s.dest.hot ? `${s.dest.hot}× Siedeverzug` : 'ohne Siedeverzug') : null].filter(Boolean);
    if (!parts.length) return '–';
    const pts = (s.titr && s.titr.ok ? 1 : 0) + (s.flame ? s.flame.score / 3 : 0) + (s.dest && !s.dest.hot ? 1 : 0);
    return `${pts >= 2.6 ? 'sehr gut' : pts >= 1.6 ? 'gut' : 'bestanden'} (${parts.join(', ')})`;
  }

  // ================================================================== level object
  const LEVEL3_ = {
    n: 3,
    memories: MEM_L3,
    zeugnis: ZEUGNIS3,
    build(res) {
      this.scenes = Object.assign({}, L3.buildBachelor(res), L3.buildRest(res));
    },
    start() {
      L3.resetFx(); L3.mg = null;
      setPhase('b');
      Game.goto('hoersaal', { x: L3.HS.seat.leon, y: L3.HS.rows[0], face: 'up' }, true);
      Game.runScript(lectureScript());
    },
    portraits(res) {
      const ph = Game.state.phase || 'b', k = ph === 'p' ? '3p' : ph === 'b' ? '3b' : '3m';
      return {
        leon: res[`leon${k}P`], jonah: res[`jonah${k}P`], kadir: res.kadirP, tom: res.tomP,
        kavita: res.kavita3P, lisa: res.lisaP, kruis: res.kruisP, wiggers: res.wiggersP,
      };
    },
    drawOverlay(ctx, G, kind) {
      if (kind === 'tafel3') L3.drawTafel3(ctx, G);
      else if (kind === 'baustelle') drawBaustelle(ctx, G);
    },
    lookOf(who) { return L3.LOOKS[who] || null; },
    grades() {
      const s = Game.state, q = s.quiz, ex = s.exam, pong = s.pong, bag = s.bag;
      return [
        ['Technische Mechanik (Hebel)', !q ? '–' : !q.tries ? (q.jokers ? `gut (mit ${q.jokers} Joker${q.jokers > 1 ? 'n' : ''})` : 'sehr gut (ohne Joker)') : `befriedigend (${q.tries}× daneben)`],
        ['Wach bleiben in Mechanik', 'sehr gut (Jonah: ungenügend)'],
        ['Chemiepraktikum', labGrade(s)],
        ['Beerpong', !pong ? '–' : pong.win ? `sehr gut (gewonnen, ${pong.hits} Treffer)` : `ausreichend (${pong.hits} Treffer)`],
        ['Baguette belegen', !bag ? '–' : `${bag.wrong ? `gut (${bag.wrong} Extrawunsch${bag.wrong > 1 ? 'e' : ''})` : 'sehr gut'}, Remoulade: viel zu viel`],
        ['GET 1', !ex ? '–' : ex.pass ? '1,0 (alles richtig!)' : `5,0 (${ex.right} von 4 richtig)`],
        ['Flammensprühpyrolyse', reactorGrade(s.fsp)],
        ['Lichtbogenreaktor', reactorGrade(s.arc)],
        ['Freundschaft', 'summa cum laude'],
      ];
    },
  };
  window.LEVEL3 = LEVEL3_;
})();
