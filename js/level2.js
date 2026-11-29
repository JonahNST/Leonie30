'use strict';
// Level 2 – Gymnasium Wülfrath, 2011: the classroom (2. Etage), the escape through the building
// (level2_flucht.js) and the schoolyard. Layout after Jonah's plans in Grundrisse/Level 2.

const MEM_L2 = [
  { id: 'muenz', title: 'Münz Münz', where: 'Klassenzimmer' },
  { id: 'tischrennen', title: 'Das Tischrennen', where: 'Klassenzimmer' },
  { id: 'flucht', title: 'Die große Flucht', where: 'Schulgebäude' },
  { id: 'treffpunkt', title: 'Treffpunkt Schulhof', where: 'Schulhof' },
  { id: 'kreis', title: 'Der Kreis', where: 'Schulhof' },
  { id: 'rundlauf', title: 'Rundlauf mit Tennisball', where: 'Schulhof' },
  { id: 'wurf', title: 'Der Wurf aufs Dach', where: 'Schulhof' },
  { id: 'dach', title: 'Auf dem Turnhallendach', where: 'Schulhof' },
  { id: 'kavita', title: 'Die Neue', where: 'Schulhof' },
  { id: 'jonahEnde', title: 'Jonah am Eingang', where: 'Schulhof' },
];
// everything that has to happen on the schoolyard before the gong
const HOF_TASKS = ['kreis', 'rundlauf', 'wurf', 'dach', 'kavita'];

(() => {
  // ================================================================== CLASSROOM (2.05, 2. Etage)
  // Plan: door top left, board on the left wall, windows in the bottom wall,
  // tables in three brackets (top row, two tables on the right, bottom row).
  const CW = 724, CH = 546, FL = 96;
  const TBL_H = [[221, 135], [356, 135], [490, 135], [221, 455], [360, 455], [498, 455]];   // 130 x 48
  const TBL_V = [[296, 188], [436, 188], [576, 188], [301, 338], [443, 338], [584, 338]];   // 48 x 130
  const COIN = { x: 286, y: 159 };   // the coin table is the first one of the top row

  function tableSprite(vert, seed) {
    const w = vert ? 48 : 130, h = vert ? 130 : 48, r = rng(seed);
    return outlined(w, h + 16, p => {
      p.rect(2, 10, 3, h + 5, '#6e7378').rect(w - 5, 10, 3, h + 5, '#6e7378');
      p.rect(0, 0, w, h, '#8d969c').rect(2, 2, w - 4, h - 4, '#5f9a6a');
      for (let i = 0; i < w * h / 40; i++) p.dot(2 + r() * (w - 4), 2 + r() * (h - 4), r() < 0.5 ? '#68a474' : '#578f62');
      p.rect(0, h, w, 4, '#6e7378').rect(0, h, w, 1, '#a3abb0');
      p.rect(3, h + 4, 3, 12, '#5a5f64').rect(w - 6, h + 4, 3, 12, '#5a5f64');
      // things on the table
      if (r() < 0.7) p.rect(10 + r() * (w - 34), 6 + r() * (h - 26), 14, 10, ['#e9f0f8', '#f8e9a0', '#d8e8d0'][Math.floor(r() * 3)]);
      if (r() < 0.5) p.rect(10 + r() * (w - 30), 8 + r() * (h - 24), 10, 3, ['#3d8bd0', '#c8392f', '#2a2a30'][Math.floor(r() * 3)]);
    });
  }
  function chair2(face) {
    return outlined(20, 30, p => {
      const seat = '#c88a4a', seatD = '#9a6230', frame = '#5a5f64';
      if (face === 'up' || face === 'down') {
        p.rect(3, 14, 3, 15, frame).rect(14, 14, 3, 15, frame);
        if (face === 'up') { p.rect(1, 12, 18, 6, seat).rect(1, 12, 18, 1, '#e0a868'); p.rect(2, 2, 16, 8, seat).rect(2, 2, 16, 2, '#e0a868').rect(3, 10, 2, 3, frame).rect(15, 10, 2, 3, frame); }
        else { p.rect(2, 1, 16, 8, seatD).rect(3, 9, 2, 4, frame).rect(15, 9, 2, 4, frame); p.rect(1, 13, 18, 6, seat).rect(1, 13, 18, 1, '#e0a868'); }
      } else {
        p.rect(2, 4, 4, 14, seatD).rect(2, 16, 16, 5, seat).rect(2, 16, 16, 1, '#e0a868');
        p.rect(3, 21, 2, 8, frame).rect(15, 21, 2, 8, frame);
      }
    });
  }

  function drawClassBg(p) {
    const r = rng(23);
    // grey linoleum
    p.rect(0, FL, CW, CH - FL, '#9aa09c');
    for (let i = 0; i < 4200; i++) p.dot(r() * CW, FL + r() * (CH - FL), r() < 0.5 ? '#a6aca8' : '#8e9490');
    p.rect(0, FL, CW, 3, 'rgba(40,40,30,0.25)');
    // yellow back wall
    p.rect(0, 0, CW, FL, '#e6cf6e');
    p.rect(0, 0, CW, 5, '#7a6a3a').rect(0, 5, CW, 2, '#9a8a4a');
    p.rect(0, FL - 7, CW, 7, '#b89a4a').rect(0, FL - 7, CW, 1, '#d8ba6a');
    for (let x = 0; x < CW; x += 18) p.rect(x, 8, 1, FL - 16, 'rgba(150,120,40,0.10)');
    // door (top left) to the corridor
    p.rect(56, 14, 78, 82, '#7d868c').rect(56, 14, 78, 2, '#a3abb0');
    p.rect(60, 18, 70, 78, '#a8743e').rect(60, 18, 70, 2, '#c8945e').rect(127, 18, 3, 78, '#8a5a2e');
    p.rect(68, 26, 18, 30, '#9fd0e8').rect(70, 28, 4, 26, 'rgba(255,255,255,0.45)');
    p.rect(116, 56, 8, 3, '#cfd5d9');
    p.rect(140, 30, 22, 10, '#f4f4f0').text('2.05', 143, 33, '#3a3a46');
    // Streitschlichter poster, map, periodic table, clock, sink
    p.rect(176, 16, 70, 56, '#fdfbf3').rect(176, 16, 70, 10, '#5aa84a').text('STREIT-', 180, 18, '#ffffff');
    p.text('SCHLICHTER', 180, 30, '#2e6a3a').text('GR. PAUSE:', 180, 40, '#3a3a46').text('LEON +', 180, 50, '#c8392f').text('MATTHIAS', 180, 58, '#c8392f');
    p.rect(262, 14, 120, 66, '#7a5a3a').rect(265, 17, 114, 60, '#a8d0e8');
    for (let i = 0; i < 9; i++) p.ellipse(275 + r() * 95, 25 + r() * 45, 4 + r() * 10, 3 + r() * 7, ['#8ac06a', '#d8c070', '#c89a5a'][i % 3]);
    p.text('EUROPA', 300, 70, '#3a3a46');
    p.rect(400, 16, 96, 58, '#fdfbf3');
    for (let y = 0; y < 7; y++) for (let x = 0; x < 18; x++) if (!(y < 1 && x > 0 && x < 17) && !(y < 3 && x > 1 && x < 12)) p.rect(402 + x * 5, 19 + y * 7, 4, 6, ['#f8c0c8', '#a8d8f0', '#ffe680', '#c8e8a8'][(x + y) % 4]);
    p.ellipse(530, 34, 10, 10, '#4a4a4a').ellipse(530, 34, 8, 8, '#fbf7ea').rect(530, 28, 1, 6, '#2b1b16').rect(530, 34, 4, 1, '#7a2a2a');
    p.rect(580, 30, 120, 66, '#f4f2ec');
    for (let y = 30; y < 96; y += 8) p.rect(580, y, 120, 1, '#d6d2c6');
    p.rect(600, 40, 34, 20, '#9aa3a9').rect(601, 41, 32, 18, '#cfe6f2').rect(650, 44, 30, 40, '#7a8a9a').rect(652, 46, 26, 36, '#9aaaba');
    // the green board on the left wall (with the teacher's desk in front of it)
    p.rect(0, 0, 16, CH, '#cdb65a').rect(14, 0, 2, CH, '#e6cf6e');
    p.rect(0, 180, 14, 270, '#7d868c').rect(2, 186, 10, 258, '#2e5a44');
    for (let y = 196; y < 440; y += 14) p.rect(4, y, 6, 1, 'rgba(230,240,230,0.35)');
    p.rect(12, 186, 4, 258, '#9aa3a9');
    // right wall
    p.rect(CW - 16, 0, 16, CH, '#cdb65a').rect(CW - 16, 0, 2, CH, '#e6cf6e');
    // the window wall at the bottom
    p.rect(0, CH - 16, CW, 16, '#cdb65a').rect(0, CH - 16, CW, 2, '#e6cf6e');
    for (const [x0, x1] of [[47, 213], [280, 445], [512, 676]]) {
      p.rect(x0, CH - 14, x1 - x0, 12, '#a8d8f0');
      for (let x = x0; x < x1; x += 42) p.rect(x, CH - 14, 2, 12, '#ffffff');
      p.rect(x0, CH - 14, x1 - x0, 2, '#ffffff').rect(x0, CH - 4, x1 - x0, 2, '#ffffff');
    }
    // the race lane in front of the board: scratches on the floor
    for (let i = 0; i < 18; i++) p.rect(110 + r() * 90, 130 + r() * 380, 1, 6 + r() * 14, '#8a908c');
  }

  function buildClassroom(res) {
    const bg = sprite(CW, CH, p => drawClassBg(p));
    const props = [], solids = [], zones = [];
    solids.push({ x: 0, y: 0, w: CW, h: FL + 3 }, { x: 0, y: 0, w: 16, h: CH }, { x: CW - 16, y: 0, w: 16, h: CH }, { x: 0, y: CH - 16, w: CW, h: 16 });
    const ch = { up: chair2('up'), down: chair2('down'), right: chair2('side') };
    ch.left = flipX(ch.right);
    TBL_H.forEach(([x, y], i) => {
      props.push(prop(tableSprite(false, 50 + i), x - 1, y - 1, y + 48));
      solids.push({ x, y: y + 4, w: 130, h: 44 });
      const top = i < 3;
      for (const cx of [x + 30, x + 96]) {
        if (i === 0 && cx === x + 30) continue;   // Matthias' end of the coin table stays free
        const cy = top ? y - 6 : y + 66;
        props.push(prop(ch[top ? 'down' : 'up'], cx - 10, cy - 28, cy));
        solids.push({ x: cx - 7, y: cy - 6, w: 14, h: 6 });
      }
    });
    TBL_V.forEach(([x, y], i) => {
      props.push(prop(tableSprite(true, 70 + i), x - 1, y - 1, y + 130));
      solids.push({ x, y: y + 4, w: 48, h: 126 });
      for (const cy of [y + 40, y + 100]) {
        props.push(prop(ch.left, x + 50, cy - 28, cy));
        solids.push({ x: x + 52, y: cy - 6, w: 14, h: 6 });
      }
    });
    // teacher's desk in front of the board
    const desk = outlined(54, 90, p => {
      p.rect(0, 0, 54, 74, '#8a5a32').rect(2, 2, 50, 70, '#b07a46').rect(2, 2, 50, 2, '#c8945e');
      p.rect(10, 12, 18, 14, '#f4f4f0').rect(30, 40, 12, 18, '#3d8bd0').rect(8, 50, 14, 4, '#2a2a30');
      p.rect(0, 74, 54, 6, '#6a4224').rect(2, 80, 4, 10, '#5a3a20').rect(48, 80, 4, 10, '#5a3a20');
    });
    props.push(prop(desk, 24, 262, 352)); solids.push({ x: 24, y: 268, w: 56, h: 84 });
    props.push(prop(binSprite(), 690, 104, 122)); solids.push({ x: 690, y: 112, w: 18, h: 10 });

    // ---- people
    const matthias = L2.sheetNpc(res.matthias, {
      id: 'matthias', x: COIN.x - 78, y: COIN.y + 10, face: 'right', zw: 44, zh: 46,
      talk() { talkCoin(); }, marker: () => Game.state.introDone && !Game.state.coinDone && !Game.state.coinRunning,
    });
    const jonah = L2.sheetNpc(res.jonah2, {
      id: 'jonah', x: 92, y: 104, face: 'down', hidden: true, zw: 44, zh: 46,
      talk() { talkCoin(); },
    });
    const teacher = L2.teacherNpc('commandeur', L2.LOOKS.commandeur, { x: 95, y: 96, hidden: true, light: false, tagRange: 0 });
    const raceTables = [{ x: L2.RACE.lanes[0], y: L2.RACE.y0, img: tableSprite(true, 91) }, { x: L2.RACE.lanes[1], y: L2.RACE.y0, img: tableSprite(true, 92) }];
    const sc = {
      id: 'klasse2', title: 'Klassenzimmer', w: CW, h: CH, bg, props, solids, zones, npcs: [matthias, jonah, teacher],
      surface: 'floor', music: 'klasse2', jonah, matthias, teacher, raceTables,
      onEnter() { World.player.alpha = undefined; },
      update(dt, w) {
        if (Math.random() < dt * 0.8) w.puff(60 + Math.random() * 600, CH - 30 - Math.random() * 120, 'spark', { life: 0.8, vy: -6 });
      },
      drawGround(ctx) {
        // daylight from the windows at the bottom
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (const [x0, x1] of [[47, 213], [280, 445], [512, 676]]) {
          const g = ctx.createLinearGradient(0, CH - 16, 0, CH - 220);
          g.addColorStop(0, 'rgba(255,236,180,0.14)'); g.addColorStop(1, 'rgba(255,236,180,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(x0, CH - 16); ctx.lineTo(x1, CH - 16); ctx.lineTo(x1 - 70, CH - 220); ctx.lineTo(x0 - 70, CH - 220); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        const p = new Pix(ctx), st = Game.state;
        // red stains on the coin table, the coin
        const rs = rng(77);
        for (let i = 0; i < (st.coin ? st.coin.stains : 0); i++) p.ellipse(COIN.x - 40 + rs() * 80, COIN.y - 12 + rs() * 24, 1 + Math.floor(rs() * 2), 1, '#a8383a');
        if (!st.coinDone) p.ellipse(COIN.x, COIN.y - 4, 2, 2, '#e8c44a');
        if (st.doorOpen) p.rect(60, 18, 70, 78, '#2c2622').rect(60, 18, 9, 78, '#a8743e');
      },
      extraObjs(objs) {
        if (!Game.state.raceOn) return;
        for (const tb of raceTables) objs.push({ sort: tb.y + 66, draw: ctx => ctx.drawImage(tb.img, Math.round(tb.x - 25), Math.round(tb.y - 66)) });
      },
      drawUI(ctx) {
        const st = Game.state;
        if (st.coin && !st.coin.done) L2.drawCoin(ctx, st.coin);
        if (st.race) L2.drawRaceUI(ctx, st.race);
      },
    };
    const Z = (id, x, y, w, h, hx, hy, use) => zones.push({ id, x, y, w, h, hx, hy, use });
    Z('door', 56, 96, 78, 16, 95, 60, () => say(Game.state.coinDone ? TEXT2.waitMuenz : [['leon', 'Wir sind doch Streitschlichter. Wir müssen hierbleiben ... eigentlich.']]));
    Z('tafel', 14, 180, 16, 270, 24, 220, () => say([['info', 'An der Tafel steht noch die Mathe-Aufgabe von der letzten Stunde. Und jemand hat „Bayern Meister“ in die Ecke geschrieben.']]));
    Z('poster', 176, 96, 70, 14, 210, 40, () => say([['leon', 'Streitschlichter in der großen Pause: Leon und Matthias. Steht da so. Offiziell.']]));
    Z('karte', 262, 96, 120, 14, 322, 40, () => say([['leon', 'Die Europakarte. Irgendwer hat Wülfrath mit Edding dick eingekreist.']]));
    Z('pse', 400, 96, 96, 14, 448, 40, () => say([['leon', 'Das Periodensystem. Chemie ist nach der Pause. Bloß nicht dran denken.']]));
    Z('waschbecken', 580, 96, 120, 14, 640, 50, () => say([['leon', 'Das Waschbecken. Seife ist schon seit Wochen leer.']]));
    Z('fenster', 47, CH - 32, 630, 18, 360, CH - 50, () => say([['leon', 'Draußen auf dem Schulhof ist die halbe Schule. Und wir sitzen hier drin.']]));
    return sc;
  }

  function talkCoin() {
    const st = Game.state;
    if (!st.introDone || st.coinRunning) return;
    if (st.coinDone) return say([['matthias', 'Tischrennen! Wer ist der Schnellste?']]);
    Game.runScript(coinScript());
  }

  function* introScript() {
    const sc = World.scene, pl = World.player, j = sc.jonah;
    yield { wait: 0.6 };
    Sound.gong();
    yield { wait: 2.2 };
    yield { say: TEXT2.intro.slice(0, 4) };
    // Jonah sneaks in through the door
    Game.state.doorOpen = true; Sound.door();
    j.hidden = false; j.x = 95; j.y = 100; j.face = 'down';
    j.auto = { x: 160, y: 200, speed: 90 };
    yield { until: () => !j.auto };
    Game.state.doorOpen = false; Sound.door();
    j.face = 'right';
    yield { say: TEXT2.intro.slice(4, 9) };
    j.auto = { x: COIN.x, y: COIN.y - 32, speed: 80, face: 'down' };
    yield { until: () => !j.auto };
    yield { say: TEXT2.intro.slice(9) };
    Game.state.introDone = true;
    pl.face = 'up';
  }

  function* coinScript() {
    const st = Game.state, pl = World.player, sc = World.scene;
    st.coinRunning = true;
    pl.auto = { x: COIN.x - 30, y: COIN.y + 46, speed: 100, ghost: true, face: 'up' };
    yield { until: () => !pl.auto };
    sc.jonah.face = 'down'; sc.matthias.face = 'right';
    yield { say: TEXT2.muenzStart };
    yield* L2.coinGame();
    st.coinDone = true; st.coinRunning = false;
    Game.found('muenz');
    yield { wait: 0.4 };
    yield { say: TEXT2.muenzEnd };
    yield* raceScript();
  }

  function* raceScript() {
    const st = Game.state, pl = World.player, sc = World.scene, [t0, t1] = sc.raceTables;
    // fade, the two tables are put into the lane in front of the board
    Game.fadeDir = 1;
    yield { until: () => Game.fade >= 1 };
    st.raceOn = true;
    t0.y = t1.y = L2.RACE.y0;
    pl.x = t0.x; pl.y = t0.y + 10; pl.lift = 16; pl.sortBias = 60; pl.face = 'down';
    sc.jonah.x = 236; sc.jonah.y = 236; sc.jonah.face = 'left';
    sc.matthias.x = 240; sc.matthias.y = 296; sc.matthias.face = 'left';
    yield { wait: 0.2 };
    Game.fadeDir = -1;
    yield { until: () => Game.fade <= 0 };
    yield { say: TEXT2.raceInfo };
    st.raceLeon = true;
    const time = yield* L2.raceHeat([{ table: t0, who: 'leon' }]);
    st.raceLeon = false;
    st.raceTime = time;
    Sound.success();
    World.puff(pl.x, pl.y - 90, 'text', { text: 'ZIEL!', s: 2, vy: -12, life: 1.4, col: '#ffd23f' });
    yield { wait: 0.6 };
    yield { say: [['info', TEXT2.raceTime.replace('{t}', time.toFixed(1).replace('.', ','))]] };
    Game.found('tischrennen');
    // Leon gets off, Jonah and Matthias get on
    pl.lift = 0; pl.sortBias = 0; pl.x = 250; pl.y = 260; pl.face = 'left';
    Sound.hop();
    yield { say: TEXT2.raceLeonDone };
    for (const [n, tb] of [[sc.jonah, t0], [sc.matthias, t1]]) { tb.y = L2.RACE.y0; n.x = tb.x; n.y = tb.y + 10; n.lift = 16; n.sortBias = 60; n.face = 'down'; }
    t0.target = t1.target = L2.RACE.y0;
    yield { wait: 0.3 };
    yield* L2.raceHeat([{ table: t0, who: sc.jonah }, { table: t1, who: sc.matthias }], 300);
    st.race = null;
    // the door opens ...
    const T = sc.teacher;
    st.doorOpen = true; Sound.door();
    T.hidden = false; T.x = 95; T.y = 98; T.face = 'down';
    T.auto = { x: 95, y: 124, speed: 60 };
    yield { until: () => !T.auto };
    for (const n of [sc.jonah, sc.matthias]) { n.face = 'up'; World.puff(n.x, n.y - 96, 'text', { text: '!', s: 2, vy: -10, life: 1, col: '#ffd23f' }); }
    pl.face = 'left';
    World.puff(pl.x, pl.y - 78, 'text', { text: '!', s: 2, vy: -10, life: 1, col: '#ffd23f' });
    yield { wait: 1.0 };
    yield { say: TEXT2.teacherSays };
    yield { wait: 0.4 };
    T.face = 'up';
    yield { wait: 0.5 };
    T.auto = { x: 95, y: 96, speed: 60 };
    yield { until: () => !T.auto };
    T.hidden = true; st.doorOpen = false; Sound.door();
    yield { wait: 0.8 };
    yield { say: TEXT2.afterTeacher };
    // off the tables and out of the door
    for (const n of [sc.jonah, sc.matthias]) { n.lift = 0; n.sortBias = 0; n.x += 34; Sound.hop(); }
    st.doorOpen = true; Sound.door();
    sc.jonah.auto = { x: 95, y: 104, speed: 140 };
    sc.matthias.auto = { x: 110, y: 104, speed: 140 };
    pl.auto = { x: 95, y: 106, speed: 140, ghost: true };
    yield { until: () => !pl.auto };
    st.raceOn = false;
    Game.goto('etage2', { x: 712, y: 236, face: 'down' });
  }

  // ================================================================== SCHOOLYARD
  // Plan units are scaled by 5.4 (Grundrisse/Level 2/Schulhof.svg).
  const YW = 1380, YH = 1500;
  const GYM = { x: 6, y: 6, w: 200, h: 486, H: 96 };
  const CLIMB = { x: 160, y: 502 };
  const TT = { x: 440, y0: 389, y1: 497 };                 // the concrete ping pong table
  const CIRCLE = { x: 821, y: 891, r: 54 };                 // the friends' circle
  const DOORS = [[392, 1388], [686, 1388]];                 // glass doors of the main building
  const ROOF_BALL = { x: 96, y: 322 };

  const circleSpot = k => {
    const a = -Math.PI / 2 + k * Math.PI * 2 / 7;
    return [CIRCLE.x + Math.cos(a) * CIRCLE.r, CIRCLE.y + Math.sin(a) * CIRCLE.r * 0.7];
  };
  const faceTo = (n, x, y) => { const dx = x - n.x, dy = y - n.y; n.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down'); };

  function pavers(p, x0, y0, x1, y1, seed, base, joint) {
    const r = rng(seed);
    p.rect(x0, y0, x1 - x0, y1 - y0, base);
    for (let y = y0; y < y1; y += 12) {
      const off = (Math.floor((y - y0) / 12) % 2) * 9;
      p.rect(x0, y, x1 - x0, 1, joint);
      for (let x = x0 - off; x < x1; x += 18) if (x > x0) p.rect(x, y, 1, 12, joint);
    }
    for (let i = 0; i < (x1 - x0) * (y1 - y0) / 90; i++) p.dot(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), r() < 0.5 ? shade(base, 0.07) : shade(base, -0.07));
  }
  function flatRoof(p, x, y, w, h, seed, edge = '#c8392f') {
    const r = rng(seed);
    p.rect(x, y, w, h, '#7a7670');
    for (let i = 0; i < w * h / 25; i++) p.dot(x + r() * w, y + r() * h, r() < 0.5 ? '#8a867e' : '#6a665e');
    p.rect(x, y, w, 5, '#a8a49a').rect(x, y + h - 5, w, 5, '#a8a49a').rect(x, y, 5, h, '#a8a49a').rect(x + w - 5, y, 5, h, '#a8a49a');
    if (edge) { p.rect(x, y + h - 2, w, 2, edge); }
    for (let i = 0; i < Math.floor(w * h / 18000); i++) {
      const ax = x + 20 + r() * (w - 60), ay = y + 20 + r() * (h - 60);
      p.rect(ax, ay, 24, 18, '#9a9690').rect(ax, ay, 24, 3, '#b8b4aa').rect(ax + 4, ay + 6, 16, 8, '#5a5650');
    }
  }

  function drawYardBg(p) {
    const r = rng(101);
    // upper yard (asphalt) and courtyard (pavers)
    p.rect(0, 0, YW, YH, '#8e8e92');
    for (let i = 0; i < 24000; i++) p.dot(r() * YW, r() * 760, r() < 0.5 ? '#9a9a9e' : '#828286');
    pavers(p, 0, 724, YW, YH, 7, '#b8b2a6', '#a49e92');
    // lawn next to the gym
    p.rect(206, 10, 140, 490, '#6aa84f');
    for (let i = 0; i < 1600; i++) p.rect(206 + r() * 140, 10 + r() * 490, 1, 2, r() < 0.5 ? '#5f9a44' : '#7cbf5a');
    // basketball courts
    for (const [hx, hy] of [[529, 160], [1094, 174]]) {
      p.rect(hx - 110, hy - 20, 220, 200, '#c86a4a').rect(hx - 106, hy - 16, 212, 192, '#d47a56');
      p.frame(hx - 106, hy - 16, 212, 192, '#f4f0e8');
      p.frame(hx - 30, hy - 16, 60, 90, '#f4f0e8');
      p.ring(hx, hy + 74, 30, 18, '#f4f0e8');
      p.ring(hx, hy - 16, 96, 120, '#f4f0e8');
      p.rect(hx - 106, hy - 16, 212, 2, '#d47a56');
    }
    // the friends' circle painted on the courtyard
    for (let k = 0; k < 3; k++) p.ring(CIRCLE.x, CIRCLE.y, CIRCLE.r + 6 + k, (CIRCLE.r + 6 + k) * 0.7, '#f4f0e8');
    p.ring(CIRCLE.x, CIRCLE.y, CIRCLE.r - 16, (CIRCLE.r - 16) * 0.7, 'rgba(244,240,232,0.5)');
    // big stairs next to the gym (top left) and in front of the main building
    const steps = (x, y, w, h, n, light) => { for (let i = 0; i < n; i++) { const c = shade(light, -0.06 * i); p.rect(x, y + i * h / n, w, h / n, c).rect(x, y + i * h / n, w, 2, shade(c, 0.2)); } };
    steps(5, 508, 195, 64, 5, '#c8c2b4');
    steps(151, 508, 157, 124, 8, '#c8c2b4');
    steps(302, 1253, 459, 129, 4, '#d2ccbe');
    // the main building: roofs of the two wings and of the front part, red facade edge towards the yard
    flatRoof(p, 16, 832, 259, 668, 3);
    flatRoof(p, 1161, 832, 205, 668, 4);
    flatRoof(p, 275, 1388, 886, 112, 5);
    p.rect(271, 832, 6, 668, '#c8392f').rect(1157, 832, 6, 668, '#c8392f');
    p.rect(16, 828, 259, 6, '#c8392f').rect(1161, 828, 205, 6, '#c8392f').rect(275, 1386, 886, 6, '#c8392f');
    p.text('STÄDTISCHES GYMNASIUM WÜLFRATH', 470, 1420, '#5a5650');
    // glass doors (seen from above as door recesses with a canopy)
    for (const [dx] of DOORS) {
      p.rect(dx - 40, 1386, 80, 22, '#f4f4f0').rect(dx - 36, 1388, 72, 14, '#7ab0cc').rect(dx - 1, 1388, 2, 14, '#f4f4f0');
      p.rect(dx - 46, 1404, 92, 10, '#d8d8dc').rect(dx - 46, 1404, 92, 2, '#f4f4f0');
    }
    // bike racks at the left wing
    for (let i = 0; i < 8; i++) p.rect(290, 760 + i * 10, 26, 2, '#7a7a80');
  }

  function gymSprite() {
    const W2 = GYM.w, H2 = GYM.h;
    return sprite(W2 + 4, H2, (p, c) => {
      const r = rng(17), fy = H2 - GYM.H;
      // flat roof with gravel, skylights and vents
      p.rect(0, 0, W2, fy, '#8a867e');
      for (let i = 0; i < 2600; i++) p.dot(r() * W2, r() * fy, r() < 0.5 ? '#9a968e' : '#7a766e');
      p.rect(0, 0, W2, 6, '#c8c2b4').rect(0, 0, 6, fy, '#c8c2b4').rect(W2 - 6, 0, 6, fy, '#c8c2b4').rect(0, fy - 6, W2, 6, '#d8d2c4');
      for (let y = 80; y < fy - 40; y += 90) p.rect(40, y, 120, 26, '#5a7a8a').rect(42, y + 2, 116, 22, '#8ab4c8').rect(98, y + 2, 4, 22, '#5a7a8a');
      p.rect(150, 40, 30, 22, '#9a9690').rect(150, 40, 30, 4, '#b8b4aa').rect(156, 48, 18, 10, '#5a5650');
      // facade: beige concrete with the horizontal lattice (the climbable struts)
      p.rect(0, fy, W2, GYM.H, '#d8cfb4').rect(0, fy, W2, 4, '#efe8d2');
      for (let y = fy + 12; y < H2 - 10; y += 16) {
        p.rect(4, y, W2 - 8, 6, '#bfb59a').rect(4, y, W2 - 8, 2, '#e8e0c8').rect(4, y + 6, W2 - 8, 2, '#8a826e');
      }
      for (let x = 10; x < W2 - 6; x += 22) p.rect(x, fy + 8, 4, GYM.H - 12, '#c9bfa4').rect(x, fy + 8, 1, GYM.H - 12, '#e8e0c8');
      // graffiti, door and canopy
      p.rect(14, H2 - 34, 46, 28, '#7a4aa8').rect(18, H2 - 30, 14, 18, '#3ab0c8').rect(36, H2 - 26, 18, 12, '#e8c44a');
      p.rect(64, H2 - 38, 30, 34, '#4a4a52').rect(66, H2 - 36, 12, 32, '#7a8a9a').rect(80, H2 - 36, 12, 32, '#7a8a9a');
      p.rect(56, H2 - 46, 46, 6, '#f4f4f0').rect(56, H2 - 40, 46, 2, '#b8b8bc');
      p.text('TURNHALLE', 60, fy + 3, '#7a6a50');
    });
  }
  function lowBuildingSprite() {
    const w = 140, fh = 50, h = 362 + fh;
    return sprite(w, h, p => {
      const r = rng(19);
      p.rect(0, 0, w, h - fh, '#7a7670');
      for (let i = 0; i < 1800; i++) p.dot(r() * w, r() * (h - fh), r() < 0.5 ? '#8a867e' : '#6a665e');
      p.rect(0, 0, w, 4, '#a8a49a').rect(0, h - fh - 4, w, 4, '#b8b4aa');
      p.rect(0, h - fh, w, fh, '#c8c2b4').rect(0, h - fh, w, 3, '#e0dacb');
      for (let x = 10; x < w - 20; x += 34) p.rect(x, h - fh + 10, 24, 22, '#7ab0cc').rect(x + 2, h - fh + 12, 5, 18, 'rgba(255,255,255,0.4)');
      p.rect(w - 30, h - fh + 8, 20, 42, '#5a6a7a');
    });
  }
  function fenceSprite(len) {
    return outlined(len, 30, p => {
      p.rect(0, 2, len, 3, '#6a7a6a').rect(0, 22, len, 3, '#6a7a6a');
      for (let x = 2; x < len; x += 5) p.rect(x, 2, 2, 26, '#7e907e');
      for (let x = 0; x < len; x += 90) p.rect(x, 0, 4, 30, '#4e5e4e');
    });
  }
  function cageSprite() {
    const w = 190, h = 136;
    return outlined(w, h, p => {
      p.rect(0, 30, w, h - 30, '#8a8a8e');
      const bins = ['#3a7a3a', '#2a5a9a', '#c8a020', '#3a3a40', '#3a7a3a'];
      bins.forEach((c, i) => { const x = 12 + i * 36; p.rect(x, 40, 30, 42, c).rect(x - 1, 36, 32, 6, shade(c, 0.2)).rect(x + 4, 82, 6, 4, '#2a2a30').rect(x + 20, 82, 6, 4, '#2a2a30'); });
      for (let x = 0; x <= w; x += 6) p.rect(x, 0, 1, h, 'rgba(60,60,64,0.8)');
      for (let y = 0; y <= h; y += 6) p.rect(0, y, w, 1, 'rgba(60,60,64,0.6)');
      p.frame(0, 0, w, h, '#4a4a50').rect(0, 0, w, 3, '#5a5a60');
    });
  }
  function concreteTableSprite() {
    return outlined(74, 124, p => {
      p.rect(28, 60, 18, 60, '#8a867e').rect(10, 104, 54, 16, '#7a766e');
      p.rect(0, 0, 74, 108, '#a8a49a').rect(3, 3, 68, 102, '#b8b4aa');
      p.rect(3, 53, 68, 3, '#5a5650').rect(0, 52, 74, 2, '#d8d4cc');
      p.rect(36, 3, 2, 102, '#e8e4dc');
      p.rect(0, 108, 74, 5, '#8a867e');
    });
  }
  function verandaRoof(x, y, w, h) {
    return sprite(w, h, p => {
      p.rect(0, 0, w, h, '#d8d8dc');
      for (let i = 0; i < w; i += 16) p.rect(i, 0, 2, h, '#c0c0c6');
      p.rect(0, 0, w, 3, '#f4f4f0').rect(0, h - 3, w, 3, '#a8a8b0');
    });
  }

  function buildYard(res) {
    const bg = sprite(YW, YH, p => drawYardBg(p));
    const props = [], solids = [], zones = [];
    const P = (img, x, y, sort) => { const pr = prop(img, x, y, sort); props.push(pr); return pr; };
    // gym, low building, cage, fence, ping pong table, hoops, trees
    P(gymSprite(), GYM.x, GYM.y, GYM.y + GYM.h);
    solids.push({ x: GYM.x, y: GYM.y, w: GYM.w, h: GYM.h });
    P(lowBuildingSprite(), 1226, 74, 486);
    solids.push({ x: 1226, y: 74, w: 154, h: 412 });
    P(cageSprite(), 1004, 497, 632);
    solids.push({ x: 1004, y: 540, w: 190, h: 92 });
    P(fenceSprite(530), 11, 698, 726);
    P(fenceSprite(530), 842, 694, 722);
    solids.push({ x: 0, y: 716, w: 540, h: 10 }, { x: 842, y: 712, w: 538, h: 10 });
    P(concreteTableSprite(), TT.x - 37, TT.y0 - 4, TT.y1 + 12);
    solids.push({ x: TT.x - 37, y: TT.y0, w: 74, h: TT.y1 - TT.y0 + 8 });
    // basketball hoops facing the yard (board towards the viewer)
    const hoop = outlined(36, 96, q => {
      q.rect(16, 30, 4, 64, '#7d868c').rect(16, 30, 1, 64, '#a9b2b8').rect(12, 92, 12, 4, '#5d6268');
      q.rect(2, 0, 32, 22, '#f4f4f0').frame(2, 0, 32, 22, '#c8c8cc').frame(11, 6, 14, 10, '#d8332a');
      q.ring(18, 26, 7, 2, '#e86a1a').ring(18, 26, 6, 2, '#e86a1a');
      for (let i = -5; i <= 5; i += 2) q.line(18 + i, 28, 18 + i * 0.6, 37, '#ffffff');
    });
    P(hoop, 529 - 19, 160 - 96, 166);
    P(hoop, 1094 - 19, 174 - 96, 180);
    solids.push({ cx: 529, cy: 166, r: 6 }, { cx: 1094, cy: 180, r: 6 });
    const trees = [[640, 60, 11, true], [760, 120, 12, false], [880, 40, 13, true], [330, 560, 14, false], [960, 470, 15, false], [1300, 600, 16, true], [70, 640, 17, false], [1100, 760, 18, false]];
    for (const [x, y, s, big] of trees) {
      const img = treeSprite(s, big);
      P(img, x - img.width / 2, y - img.height + 8, y);
      solids.push({ cx: x, cy: y - 4, r: big ? 12 : 9 });
    }
    // the veranda: pillars, roof drawn over the people (see-through when Leon is under it)
    const pillar = outlined(8, 54, q => q.rect(0, 0, 8, 54, '#d8d8dc').rect(0, 0, 3, 54, '#f4f4f0'));
    for (let x = 836; x < 1150; x += 70) { P(pillar, x, 1312, 1366); solids.push({ x, y: 1360, w: 8, h: 6 }); }
    for (let y = 1000; y < 1300; y += 70) { P(pillar, 1096, y - 54, y); solids.push({ x: 1096, y: y - 6, w: 8, h: 6 }); }
    const vRoofs = [{ x: 826, y: 1262, w: 335, h: 70, img: verandaRoof(0, 0, 335, 70) }, { x: 1091, y: 930, w: 70, h: 330, img: verandaRoof(0, 0, 70, 330) }];
    // buildings and edges
    solids.push({ x: 16, y: 832, w: 259, h: 668 }, { x: 1161, y: 832, w: 219, h: 668 }, { x: 275, y: 1392, w: 886, h: 108 });

    const st = () => Game.state;
    const npcs = [];
    // ---- Jonah and Matthias
    const jonah = L2.sheetNpc(res.jonah2, { id: 'jonah', x: -40, y: 1200, hidden: true, zw: 40, zh: 46, talk() { yardTalk('jonah'); }, marker: () => markerFor('jonah') });
    const matthias = L2.sheetNpc(res.matthias, { id: 'matthias', x: -40, y: 1200, hidden: true, zw: 40, zh: 46, talk() { yardTalk('matthias'); } });
    npcs.push(jonah, matthias);
    // ---- the friends at the circle
    const girls = [
      ['lisa', 5, { skin: '#f6d0b8', hair: '#5a3420', style: 'long', shirt: '#2a6aa8', pants: '#2e3a5a' }, 3],
      ['luisa', 6, { skin: '#f8d4b4', hair: '#f0d070', style: 'bob', shirt: '#e25a4c', pants: '#3a3a44', stripes: '#ffffff', shoes: '#f4f4f0' }, -2],
      ['wowo', 0, { skin: '#f8d4b4', hair: '#c8501e', style: 'long', shirt: '#5aa84a', pants: '#3a4a7a', wide: true }, -2],
      ['alina', 1, { skin: '#f3c6a0', hair: '#8a3a1e', style: 'braid', shirt: '#9b59b6', pants: '#2e3a5a' }, -2],
    ];
    const friends = girls.map(([id, k, look, stretch]) => {
      const [x, y] = circleSpot(k);
      const n = { id, look, x, y, solid: 9, stretch, spot: k, zw: 34, zh: 40, talk() { yardTalk(id); }, marker: id === 'lisa' ? () => markerFor('kreis') : null };
      faceTo(n, CIRCLE.x, CIRCLE.y);
      return n;
    });
    npcs.push(...friends);
    // ---- the boys at the ping pong table
    const boys = [
      ['lukas', [TT.x - 16, TT.y0 - 18], { skin: '#f6d0b8', hair: '#6b3e1f', style: 'short', shirt: '#3a4a6a', pants: '#2e3a5a', short: true }],
      ['nico', [TT.x + 16, TT.y0 - 18], { skin: '#f3c6a0', hair: '#2b1b16', style: 'spiky', shirt: '#c86a2a', pants: '#3a3a44' }],
      ['tufan', [TT.x - 16, TT.y1 + 22], { skin: '#c8956a', hair: '#1b1210', style: 'short', shirt: '#2e6a4a', pants: '#2a2a30', short: true }],
      ['philipp', [TT.x + 16, TT.y1 + 22], { skin: '#f8d4b4', hair: '#e8c070', style: 'curly', shirt: '#d8d8dc', pants: '#3a5a9a' }],
    ].map(([id, [x, y], look]) => ({ id, look, x, y, solid: 9, zw: 34, zh: 40, face: y < TT.y0 ? 'down' : 'up', talk() { yardTalk(id); }, marker: id === 'lukas' ? () => markerFor('rundlauf') : null }));
    npcs.push(...boys);
    // ---- Kavita and her friends
    const kavita = { id: 'kavita', look: { skin: '#b98060', hair: '#1b1210', style: 'long', shirt: '#e25a8a', pants: '#2e3a5a', shoes: '#f4f4f0' }, x: 960, y: 1080, face: 'left', solid: 9, zw: 34, zh: 40, talk() { kavitaTalk(this); } };
    const kf = [
      { id: 'kavita1', look: { skin: '#f3c6a0', hair: '#4a2c1d', style: 'ponytail', shirt: '#3d8bd0', pants: '#2a2a30' }, x: 990, y: 1066, face: 'left' },
      { id: 'kavita2', look: { skin: '#e8b48c', hair: '#2b1b16', style: 'bob', shirt: '#f2c230', pants: '#3a5a9a' }, x: 982, y: 1102, face: 'up' },
    ].map(n => Object.assign(n, { solid: 9, zw: 34, zh: 40, talk() { say([[n.id, TEXT2.kavitaFriends[n.id === 'kavita1' ? 0 : 1]]]); } }));
    npcs.push(kavita, ...kf);
    // ---- Lara (appears after the ball came down from the roof)
    const lara = { id: 'lara', look: { skin: '#f8d4b4', hair: '#b5652a', style: 'ponytail', shirt: '#f2c230', pants: '#3a3a44' }, x: 250, y: 660, face: 'up', hidden: true, solid: 9, zw: 34, zh: 40, talk() { say(TEXT2.lara); } };
    npcs.push(lara);
    // ---- the crowd: groups chatting, kids walking around, basketball players
    const r = rng(2011);
    const groups = [[560, 860, 4], [1000, 900, 3], [420, 1100, 4], [760, 1180, 3], [1040, 1220, 3], [560, 300, 3], [800, 420, 3], [1150, 300, 3], [300, 380, 2], [640, 620, 3], [900, 600, 2], [1240, 900, 0]];
    let kid = 0;
    for (const [gx, gy, n] of groups) {
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2 + r(), x = gx + Math.cos(a) * 22, y = gy + Math.sin(a) * 14;
        const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, r() < 0.5), x, y, solid: 9, zw: 30, zh: 36 };
        faceTo(k, gx, gy);
        k.talk = function () { say([['schueler', TEXT2.schueler[(kid + Math.floor(Math.random() * 99)) % TEXT2.schueler.length]]]); };
        npcs.push(k);
      }
    }
    // kids sitting on the front stairs and walking around
    for (let i = 0; i < 6; i++) {
      const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, r() < 0.5), x: 330 + i * 70 + r() * 20, y: 1290 + (i % 2) * 34, face: 'up', pose: 'sit', solid: 9, zw: 30, zh: 36 };
      k.talk = () => say([['schueler', TEXT2.schueler[Math.floor(Math.random() * TEXT2.schueler.length)]]]);
      npcs.push(k);
    }
    const walkers = [];
    for (let i = 0; i < 7; i++) {
      const box = i < 4 ? [300, 760, 1100, 1240] : [260, 200, 1180, 660];
      const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, r() < 0.5), x: box[0] + r() * (box[2] - box[0]), y: box[1] + r() * (box[3] - box[1]), solid: 0, zw: 30, zh: 36, box, pause: r() * 3 };
      k.behave = wanderer;
      k.talk = () => say([['schueler', TEXT2.schueler[Math.floor(Math.random() * TEXT2.schueler.length)]]]);
      walkers.push(k); npcs.push(k);
    }
    // basketball: one kid shoots at each hoop
    const shooters = [[529, 250], [1094, 264]].map(([x, y], i) => {
      const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, false), x, y, face: 'up', solid: 9, zw: 30, zh: 36, hoop: [[529, 160], [1094, 174]][i], shootT: r() * 3 };
      k.talk = () => say([['schueler', 'Psst, ich ziel gerade!']]);
      npcs.push(k);
      return k;
    });

    const sc = {
      id: 'hof', title: 'Schulhof', w: YW, h: YH, bg, props, solids, zones, npcs, surface: 'stone', music: 'hof2', outside: '#4a5a3a',
      jonah, matthias, friends, boys, kavita, kf, lara, walkers, shooters, vRoofs,
      groundSolids: solids,
      onEnter() { onYardEnter(this); },
      update(dt, w) { updateYard(this, dt, w); },
      extraObjs(objs) {
        const s = Game.state;
        if (s.ttBall) objs.push({ sort: 9000, draw: ctx => drawTTBall(ctx, s.ttBall) });
        for (const sh of shooters) if (sh.ball) objs.push({ sort: sh.ball.y + 2, draw: ctx => { const p = new Pix(ctx); p.ellipse(Math.round(sh.ball.x), Math.round(sh.ball.y - sh.ball.z), 3, 3, '#d8702a').dot(Math.round(sh.ball.x) - 1, Math.round(sh.ball.y - sh.ball.z) - 1, '#f8a86a'); } });
        if (!s.ballFetched && s.ballOnRoof) objs.push({ sort: 9500, draw: ctx => drawRoofStuff(ctx) });
      },
      drawOver(ctx, w) {
        const pl = w.player;
        for (const v of vRoofs) {
          const under = pl.x > v.x && pl.x < v.x + v.w && pl.y > v.y && pl.y < v.y + v.h + 60;
          ctx.globalAlpha = under ? 0.35 : 0.92;
          ctx.drawImage(v.img, v.x, v.y);
          ctx.globalAlpha = 1;
        }
        if (Game.state.rund) L2.drawRundWorld(ctx, Game.state.rund);
        if (Game.state.flyBall) drawTTBall(ctx, Game.state.flyBall);
      },
      drawUI(ctx) {
        const s = Game.state;
        if (s.knee && !s.knee.done) L2.drawKneeUI(ctx, s.knee);
        if (s.rund && !s.rund.done) L2.drawRundUI(ctx, s.rund);
        if (s.climb && !s.climb.done) L2.drawClimbUI(ctx, s.climb, GYM.H);
        if (s.recover && !s.recover.done) L2.drawRecoverUI(ctx, s.recover);
      },
    };
    // ---- interactables
    const Z = (id, x, y, w, h, hx, hy, use, extra = {}) => zones.push(Object.assign({ id, x, y, w, h, hx, hy, use }, extra));
    Z('kreis', CIRCLE.x - 20, CIRCLE.y - 14, 40, 28, CIRCLE.x, CIRCLE.y - 40, () => yardTalk('lisa'));
    Z('climb', CLIMB.x - 30, GYM.y + GYM.h - 4, 60, 16, CLIMB.x, GYM.y + GYM.h - 70, () => climbTalk(), { marker: () => st().ballOnRoof && !st().ballFetched && !st().onRoof, when: () => !st().onRoof });
    Z('turnhalle', 10, GYM.y + GYM.h - 4, 110, 16, 60, GYM.y + GYM.h - 60, () => say(TEXT2.turnhalle), { when: () => !st().onRoof });
    Z('tt', TT.x - 40, TT.y0 + 10, 80, 90, TT.x, TT.y0 - 10, () => yardTalk('lukas'), { when: () => !st().onRoof });
    Z('basket', 500, 150, 60, 30, 529, 110, () => say(TEXT2.basket));
    Z('basket', 1065, 164, 60, 30, 1094, 124, () => say(TEXT2.basket));
    Z('kaefig', 1004, 630, 190, 14, 1098, 600, () => say(TEXT2.kaefig));
    Z('wiese', 210, 300, 130, 190, 270, 280, () => say(TEXT2.wiese));
    Z('niedrig', 1226, 484, 154, 14, 1300, 450, () => say(TEXT2.niedrig));
    Z('veranda', 1100, 1300, 50, 40, 1126, 1270, () => say(TEXT2.veranda));
    Z('zaun', 470, 724, 60, 14, 500, 690, () => say(TEXT2.zaun));
    for (const [dx, dy] of DOORS) Z('eingang', dx - 40, dy - 20, 80, 22, dx, dy - 70, () => entranceTalk(), { marker: () => st().gongDone && !st().ended });
    // things on the roof (only while Leon is up there)
    Z('roofBall', ROOF_BALL.x - 16, ROOF_BALL.y - 12, 32, 24, ROOF_BALL.x, ROOF_BALL.y - GYM.H - 30, () => roofBall(), { when: () => st().onRoof && !st().ballFetched, marker: () => true });
    Z('roofJunk', 44, 416, 44, 28, 64, 430 - GYM.H - 30, () => say(TEXT2.roofJunk), { when: () => st().onRoof });
    Z('roofEdge', CLIMB.x - 24, GYM.y + GYM.h - 26, 48, 20, CLIMB.x, GYM.y + GYM.h - GYM.H - 50, () => say(TEXT2.roofEdge, c => { if (c === 0) Game.runScript(climbDown()); }), { when: () => st().onRoof, marker: () => st().ballFetched });
    return sc;
  }

  // a kid walking slowly from point to point
  function wanderer(n, dt) {
    if (n.pause > 0) { n.pause -= dt; return; }
    const [x0, y0, x1, y1] = n.box;
    n.auto = { x: x0 + Math.random() * (x1 - x0), y: y0 + Math.random() * (y1 - y0), speed: 34 + Math.random() * 20, done: () => { n.pause = 1 + Math.random() * 4; } };
  }

  function markerFor(what) {
    const s = Game.state;
    if (!s.metUp || s.busy) return false;
    if (what === 'kreis') return !Game.has('kreis');
    if (what === 'rundlauf') return Game.has('kreis') && !Game.has('rundlauf');
    if (what === 'jonah') return false;
    return false;
  }

  function onYardEnter(sc) {
    const s = Game.state, pl = World.player;
    pl.alpha = undefined; s.hiding = false;
    if (!s.metUp) Game.runScript(meetUpScript(sc));
  }

  function* meetUpScript(sc) {
    const s = Game.state, pl = World.player, { jonah, matthias } = sc;
    s.busy = true;
    if (!Game.has('flucht')) Game.found('flucht');
    yield { wait: 0.5 };
    yield { say: TEXT2.outside };
    // Jonah and Matthias come running
    jonah.hidden = false; matthias.hidden = false;
    jonah.x = pl.x - 240; jonah.y = pl.y - 120; matthias.x = pl.x + 240; matthias.y = pl.y - 140;
    jonah.auto = { x: pl.x - 34, y: pl.y - 30, speed: 150 };
    matthias.auto = { x: pl.x + 34, y: pl.y - 30, speed: 150 };
    yield { until: () => !jonah.auto && !matthias.auto };
    jonah.face = 'right'; matthias.face = 'left'; pl.face = 'up';
    yield { say: TEXT2.meetUp };
    yield { say: TEXT2.leonRoute[s.route === 'treppe' ? 'treppe' : 'gross'] };
    yield { say: TEXT2.meetUp2 };
    Game.found('treffpunkt');
    // the two go ahead to the circle
    const [jx, jy] = circleSpot(4), [mx, my] = circleSpot(2);
    L2.walkPath(jonah, [[jx, jy]], 90, () => faceTo(jonah, CIRCLE.x, CIRCLE.y));
    L2.walkPath(matthias, [[mx, my]], 90, () => faceTo(matthias, CIRCLE.x, CIRCLE.y));
    s.metUp = true; s.busy = false;
  }

  function yardTalk(id) {
    const s = Game.state, sc = World.scene;
    if (s.busy) return;
    const atCircle = ['lisa', 'luisa', 'wowo', 'alina'].includes(id);
    const atTable = ['lukas', 'nico', 'tufan', 'philipp'].includes(id);
    if (atCircle) {
      if (!Game.has('kreis')) return Game.runScript(circleScript(sc, true));
      if (id === 'lisa') return say(TEXT2.kreisAgain, c => { if (c === 0) Game.runScript(circleScript(sc, false)); });
      return say([[id, TEXT2.maedels[['luisa', 'wowo', 'alina'].indexOf(id) + 1] || TEXT2.maedels[0]]]);
    }
    if (atTable || ((id === 'jonah' || id === 'matthias') && Game.has('kreis') && !Game.has('rundlauf'))) {
      if (!Game.has('kreis')) return say(TEXT2.rundlaufFrueh);
      if (!Game.has('rundlauf')) return Game.runScript(rundlaufScript(sc));
      return say(TEXT2.rundlaufNach);
    }
    if (id === 'jonah') return say(!Game.has('kreis') ? TEXT2.kreisHint : [['jonah', 'Was für ein Wurf, Leon!']]);
    if (id === 'matthias') return say(!Game.has('kreis') ? [['matthias', 'Die anderen warten am Kreis!']] : [['matthias', 'Ich glaub, die Turnhalle hat jetzt einen Tennisball mehr.']]);
  }

  // ---- the friends' circle: chat about camping, then everybody bends the knees in rhythm
  function* circleScript(sc, first) {
    const s = Game.state, pl = World.player, { jonah, matthias, friends } = sc;
    s.busy = true;
    const [lx, ly] = circleSpot(3);
    pl.auto = { x: lx, y: ly, speed: 100, ghost: true };
    yield { until: () => !pl.auto };
    faceTo(pl, CIRCLE.x, CIRCLE.y);
    for (const [n, k] of [[jonah, 4], [matthias, 2]]) { const [x, y] = circleSpot(k); n.x = x; n.y = y; n.auto = null; faceTo(n, CIRCLE.x, CIRCLE.y); }
    if (first) yield { say: TEXT2.kreis };
    else yield { say: [['info', 'Alle gehen im Takt leicht in die Knie. ENTER auf den Takt!']] };
    const hits = yield* L2.kneeCircle([...friends, jonah, matthias]);
    yield { wait: 0.3 };
    yield { say: hits >= 12 ? TEXT2.kreisGood : hits >= 7 ? TEXT2.kreisOk : TEXT2.kreisBad };
    if (first) {
      Game.found('kreis');
      yield { say: TEXT2.kreisAfter };
      L2.walkPath(jonah, [[700, 760], [TT.x - 60, TT.y1 + 40]], 100, () => { jonah.face = 'right'; });
      L2.walkPath(matthias, [[740, 760], [TT.x + 64, TT.y1 + 44]], 100, () => { matthias.face = 'left'; });
    }
    s.busy = false;
  }

  // ---- Rundlauf with the boys, then the big throw onto the gym roof
  function* rundlaufScript(sc) {
    const s = Game.state, pl = World.player, { jonah, matthias, boys } = sc;
    s.busy = true;
    yield { say: TEXT2.rundlaufStart };
    const ps = [{ id: 'leon', n: pl }, ...boys.map(b => ({ id: b.id, n: b })), { id: 'jonah', n: jonah }, { id: 'matthias', n: matthias }];
    // mix the order a bit, but keep Leon in the second place
    const others = ps.slice(1).sort(() => Math.random() - 0.5);
    const order = [others[0], ps[0], ...others.slice(1)];
    for (const n of [jonah, matthias]) { n.hidden = false; }
    Sound.play('hof2');
    const winner = yield* L2.rundlauf(TT, order);
    s.rundWinner = winner;
    s.rundPlace = winner === 'leon' ? 1 : s.rund.final && s.rund.final.includes('leon') ? 2 : 3;
    Game.found('rundlauf');
    const W8 = winner === 'leon' ? pl : order.find(pp => pp.id === winner).n;
    for (const pp of order) { if (pp.n !== pl) pp.n.auto = null; }
    yield { wait: 0.4 };
    if (winner === 'leon') {
      yield { say: TEXT2.leonWins };
      yield* throwToRoof(pl);
    } else {
      yield { say: [[winner, TEXT2.winnerThrows]] };
      yield* L2.spin(W8);
      // only two, three metres
      Sound.whoosh();
      yield* flyBall(W8.x, W8.y, W8.x + 22, W8.y + 26, 0, 30, 0.6, 0);
      Sound.pok(0.8);
      yield { wait: 0.6 };
      yield { say: TEXT2.shortThrow };
      const b = s.flyBall;
      pl.auto = { x: b.x - 10, y: b.y, speed: 110, ghost: true, face: 'right' };
      yield { until: () => !pl.auto };
      s.flyBall = null;
      Sound.hop();
      yield* throwToRoof(pl);
    }
    s.rund = null;
    s.busy = false;
  }

  function* throwToRoof(thrower) {
    const s = Game.state;
    yield* L2.spin(thrower, 0.9);
    thrower.face = 'left';
    Sound.whoosh();
    yield* flyBall(thrower.x, thrower.y, ROOF_BALL.x, ROOF_BALL.y, 30, 300, 1.7, GYM.H, true);
    Sound.pok(0.6);
    s.flyBall = null;
    s.ballOnRoof = true;
    yield { wait: 0.8 };
    World.camFocus = null;
    yield { wait: 0.3 };
    yield { say: TEXT2.wurfShock };
    Game.found('wurf');
    yield { say: TEXT2.ballHint };
  }

  // a ball flying in an arc from (x0,y0) to (x1,y1); z goes from z0 up to `peak` and down to z1
  function* flyBall(x0, y0, x1, y1, z0, peak, T, z1, follow) {
    const s = Game.state, b = s.flyBall = { x: x0, y: y0, z: z0 };
    for (let t = 0; t < T; t += World.dtLast) {
      const u = t / T;
      b.x = lerp(x0, x1, u); b.y = lerp(y0, y1, u);
      b.z = lerp(z0, z1, u) + Math.sin(Math.PI * u) * peak;
      if (follow) World.camFocus = { x: b.x, y: b.y - b.z };
      yield { wait: 0 };
    }
    b.x = x1; b.y = y1; b.z = z1;
  }
  function drawTTBall(ctx, b) {
    const p = new Pix(ctx);
    p.rect(Math.round(b.x) - 2, Math.round(b.y - (b.z >= GYM.H - 1 && b.onRoof ? GYM.H : 0)) - 1, 4, 2, 'rgba(0,0,0,0.25)');
    const x = Math.round(b.x), y = Math.round(b.y - b.z - 3);
    p.rect(x - 2, y - 2, 5, 5, '#cfe04a').dot(x - 1, y - 1, '#f4ffa8').rect(x - 2, y + 2, 5, 1, '#9ab02a');
  }
  // the ball and the old junk lying on the gym roof
  function drawRoofStuff(ctx) {
    const p = new Pix(ctx), up = GYM.H;
    const ball = (x, y, c, c2) => p.ellipse(x, y - up, 4, 4, c).dot(x - 1, y - up - 2, c2);
    ball(46, 210, '#f4f4f0', '#2a2a30'); ball(170, 392, '#e8e8e8', '#3a3a40');
    p.ellipse(64, 430 - up, 7, 3, '#e25a4c').ellipse(64, 430 - up, 4, 1, '#f08a7a');
    p.rect(128, 168 - up, 12, 5, '#3d8bd0').rect(128, 172 - up, 14, 2, '#f4f4f0');
    if (!Game.state.ballFetched) {
      const x = ROOF_BALL.x, y = ROOF_BALL.y - up;
      p.rect(x - 2, y - 2, 5, 5, '#cfe04a').dot(x - 1, y - 1, '#f4ffa8').rect(x - 2, y + 2, 5, 1, '#9ab02a');
    }
  }

  // ---- climbing the gym
  function climbTalk() {
    const s = Game.state;
    if (!s.ballOnRoof || s.ballFetched) return say(TEXT2.turnhalle);
    say(TEXT2.climbAsk, c => { if (c === 0) Game.runScript(climbUp()); });
  }
  // on the roof Leon walks in ground coordinates of the gym and is drawn GYM.H higher;
  // skylights and the vent are obstacles (sprite y + GYM.y + GYM.H)
  function roofSolids() {
    return [{ x: 0, y: 0, w: 260, h: 124 }, { x: 0, y: 0, w: 16, h: 520 }, { x: 198, y: 0, w: 60, h: 520 }, { x: 0, y: 487, w: 260, h: 40 },
      { x: 46, y: 182, w: 120, h: 28 }, { x: 46, y: 272, w: 120, h: 28 }, { x: 46, y: 362, w: 120, h: 28 }, { x: 156, y: 142, w: 30, h: 24 }];
  }
  function* climbUp() {
    const s = Game.state, pl = World.player, sc = World.scene;
    s.busy = true;
    pl.auto = { x: CLIMB.x, y: CLIMB.y, speed: 100, ghost: true, face: 'up' };
    yield { until: () => !pl.auto };
    yield { say: TEXT2.climbInfo };
    pl.sortBias = 3;
    yield* L2.climb(GYM.H);
    // over the edge onto the roof
    pl.y = GYM.y + GYM.h - 14; pl.lift = GYM.H; pl.shadowLift = GYM.H; pl.sortBias = 2000;
    sc.solids = roofSolids();
    s.onRoof = true;
    Sound.hop();
    yield { wait: 0.3 };
    yield { say: TEXT2.roofUp };
    s.busy = false;
  }
  function roofBall() { Game.runScript(roofBallScript()); }
  function* roofBallScript() {
    const s = Game.state, pl = World.player, sc = World.scene;
    s.busy = true;
    yield { say: TEXT2.roofBall };
    s.ballFetched = true;
    pl.face = 'down';
    Sound.whoosh();
    // the ball flies down onto the schoolyard, out of sight
    yield* flyBall(pl.x, pl.y, 300, 760, GYM.H + 30, 40, 0.9, 0);
    s.flyBall = null;
    yield { wait: 0.5 };
    Sound.thud();
    yield { say: TEXT2.aua };
    yield { say: TEXT2.afterAua };
    Game.found('dach');
    sc.lara.hidden = false;
    s.busy = false;
  }
  function* climbDown() {
    const s = Game.state, pl = World.player, sc = World.scene;
    s.busy = true;
    pl.auto = { x: CLIMB.x, y: GYM.y + GYM.h - 14, speed: 90, ghost: true, face: 'down' };
    yield { until: () => !pl.auto };
    pl.y = CLIMB.y; pl.shadowLift = 0; pl.sortBias = 3; pl.face = 'up';
    for (let h = GYM.H; h > 0; h -= World.dtLast * 110) { pl.lift = h; pl.moving = true; pl.walkT += World.dtLast; yield { wait: 0 }; }
    pl.lift = 0; pl.moving = false; pl.sortBias = 0; pl.face = 'down';
    sc.solids = sc.groundSolids;
    s.onRoof = false;
    Sound.hop();
    s.busy = false;
    checkGong();
  }

  // ---- Kavita
  function kavitaTalk(k) {
    const s = Game.state;
    if (s.busy) return;
    if (Game.has('kavita')) return say(TEXT2.kavitaGone);
    Game.runScript(kavitaScript(k));
  }
  function* kavitaScript(k) {
    const s = Game.state, pl = World.player, sc = World.scene;
    s.busy = true;
    // Leon steps up to her from the left (her friends stand on the right), so the kick can be seen
    pl.auto = { x: k.x - 28, y: k.y + 1, speed: 90, ghost: true, face: 'right' };
    yield { until: () => !pl.auto };
    k.face = 'left';
    yield { say: TEXT2.kavita };
    // no answer – a kick
    yield { wait: 0.5 };
    k.pose = 'kick';
    Sound.thud();
    pl.dip = 6;
    World.puff(pl.x, pl.y - 80, 'text', { text: 'UFF!', s: 2, vy: -12, life: 1.4, col: '#ff8a80' });
    for (let i = 0; i < 6; i++) World.puff(pl.x + (Math.random() - 0.5) * 30, pl.y - 64, 'spark', { vy: -10, life: 0.8 });
    yield { wait: 0.5 };
    k.pose = null;
    yield { say: TEXT2.kavitaAfter };
    // Kavita and her friends walk off
    const away = [[1250, 640], [1222, 660], [1270, 676]];
    [k, ...sc.kf].forEach((n, i) => { n.auto = { x: away[i][0], y: away[i][1], speed: 70, face: 'down' }; });
    yield* L2.recover();
    yield { say: TEXT2.recovered };
    Game.found('kavita');
    s.busy = false;
    checkGong();
  }

  // ---- the end of the break
  function checkGong() {
    const s = Game.state;
    if (s.gongDone || s.onRoof || !HOF_TASKS.every(id => Game.has(id))) return;
    s.gongDone = true;
    Game.later(1.2, () => {
      Sound.gong();
      const sc = World.scene, j = sc.jonah;
      // Jonah waits at the left door of the main building
      j.hidden = false; j.auto = null; j.x = DOORS[0][0] + 26; j.y = DOORS[0][1] - 22; j.face = 'left';
      Game.later(2.2, () => Game.queue(TEXT2.gong));
    });
  }
  function entranceTalk() {
    const s = Game.state;
    if (!s.gongDone) return say(TEXT2.eingangPause);
    if (!s.ended) Game.runScript(endScript());
  }
  function* endScript() {
    const s = Game.state, pl = World.player, j = World.scene.jonah;
    s.ended = true; s.busy = true;
    faceTo(j, pl.x, pl.y); faceTo(pl, j.x, j.y);
    yield { say: TEXT2.jonahEnd };
    Game.found('jonahEnde');
    yield { wait: 0.8 };
    Game.openZeugnis();
  }

  function updateYard(sc, dt, w) {
    const s = Game.state, pl = w.player;
    // basketball shooters
    for (const sh of sc.shooters) {
      sh.shootT -= dt;
      if (!sh.ball && sh.shootT <= 0) { sh.ball = { x: sh.x, y: sh.y, z: 40, t: 0 }; sh.pose = 'cheer'; }
      if (sh.ball) {
        const b = sh.ball; b.t += dt;
        const u = Math.min(1, b.t / 0.9);
        b.x = lerp(sh.x, sh.hoop[0], u); b.y = lerp(sh.y, sh.hoop[1] + 4, u); b.z = lerp(40, 66, u) + Math.sin(Math.PI * u) * 40;
        if (b.t > 0.25) sh.pose = null;
        if (u >= 1) { if (Math.random() < 0.5) w.puff(sh.hoop[0], sh.hoop[1] - 70, 'text', { text: 'KORB!', vy: -10, life: 0.8, col: '#ffd23f' }); sh.ball = null; sh.shootT = 2 + Math.random() * 3; }
      }
    }
    // the ping pong boys play among themselves until Leon joins
    if (!Game.has('rundlauf') && !s.rund) {
      s.ttT = (s.ttT || 0) + dt;
      const u = (s.ttT % 1.6) / 0.8, dir = u < 1 ? 1 : -1, v = u < 1 ? u : u - 1;
      const a = dir > 0 ? [TT.x, TT.y0 - 14] : [TT.x, TT.y1 + 16], b = dir > 0 ? [TT.x, TT.y1 + 16] : [TT.x, TT.y0 - 14];
      s.ttBall = { x: lerp(a[0], b[0], v) + Math.sin(s.ttT * 3) * 6, y: lerp(a[1], b[1], v), z: 10 + Math.sin(Math.PI * v) * 14 };
    } else s.ttBall = null;
    if (!s.ballFetched && s.flyBall && s.flyBall.z >= GYM.H - 1) s.flyBall.onRoof = true;
    // jonah marker for the end
    if (s.gongDone && !s.ended && Game.mode === 'play' && Math.hypot(pl.x - DOORS[0][0], pl.y - DOORS[0][1]) < 80) Game.runScript(endScript());
  }

  // ================================================================== level object
  const LEVEL2_ = {
    n: 2,
    memories: MEM_L2,
    zeugnis: ZEUGNIS2,
    build(res) {
      this.scenes = Object.assign({ klasse2: buildClassroom(res), hof: buildYard(res) }, L2.buildBuilding(res));
    },
    start() {
      Game.goto('klasse2', { x: COIN.x - 30, y: COIN.y + 50, face: 'up' }, true);
      Game.runScript(introScript());
    },
    portraits(res) { return { leon: res.leon2P, jonah: res.jonah2P, matthias: res.matthiasP }; },
    lookOf(who) { return L2.LOOKS[who] || null; },
    grades() {
      const s = Game.state, k = s.kneeScore || 0, c = s.caught || 0;
      const route = s.route === 'treppe' ? 'enges Treppenhaus' : 'große Treppe';
      return [
        ['Münz Münz', !s.coinLosses ? 'sehr gut (Knöchel heil)' : s.coinLosses === 1 ? 'gut (ein roter Knöchel)' : 'ausreichend (rote Knöchel)'],
        ['Tischrennen', s.raceTime ? `gut (${s.raceTime.toFixed(1).replace('.', ',')} Sekunden)` : '–'],
        ['Flucht vor den Lehrern', `${!c ? 'sehr gut (unentdeckt)' : c <= 2 ? `gut (${c}× erwischt)` : `befriedigend (${c}× erwischt)`}, ${route}`],
        ['Im Takt bleiben', `${k >= 13 ? 'sehr gut' : k >= 9 ? 'gut' : k >= 5 ? 'befriedigend' : 'mangelhaft'} (${k} von 16)`],
        ['Rundlauf', s.rundPlace === 1 ? 'sehr gut (Sieger!)' : s.rundPlace === 2 ? 'gut (Finale)' : 'befriedigend (früh raus)'],
        ['Weitwurf', 'sehr gut (Turnhallendach)'],
        ['Klettern', Game.has('dach') ? 'gut (Ball zurückgeholt)' : '–'],
        ['Umgang mit der Neuen', Game.has('kavita') ? 'ungenügend (autsch)' : '–'],
      ];
    },
  };
  window.LEVEL2 = LEVEL2_;
})();
