'use strict';
// Level 2 – Gymnasium Wülfrath, 2011: the classroom (2. Etage), the escape through the building
// (level2_flucht.js) and the schoolyard. Layout after Jonah's plans in Grundrisse/Level 2.

const MEM_L2 = [
  { id: 'muenz', title: 'Münz Münz', where: 'Klassenzimmer' },
  { id: 'tischrennen', title: 'Das Tischrennen', where: 'Klassenzimmer' },
  { id: 'flucht', title: 'Die große Flucht', where: 'Schulgebäude' },
  { id: 'treffpunkt', title: 'Treffpunkt Schulhof', where: 'Schulhof' },
  { id: 'kreis', title: 'Der Kreis', where: 'Schulhof' },
  { id: 'streichholz', title: 'Ich schmeiß eine Runde!', where: 'Schulhof' },
  { id: 'rundlauf', title: 'Rundlauf mit Tennisball', where: 'Schulhof' },
  { id: 'wurf', title: 'Der Wurf aufs Dach', where: 'Schulhof' },
  { id: 'dach', title: 'Auf dem Turnhallendach', where: 'Schulhof' },
  { id: 'strafe', title: 'Ab zum Hausmeister', where: 'Schulhof' },
  { id: 'kavita', title: 'Neu in unserer Klasse', where: 'Schulhof' },
  { id: 'hermann', title: 'Hermann teilt alles', where: 'Schulhof' },
  { id: 'jonahEnde', title: 'Jonah am Eingang', where: 'Schulhof' },
];
// everything that has to happen on the schoolyard before the gong
const HOF_TASKS = ['kreis', 'streichholz', 'rundlauf', 'wurf', 'dach', 'strafe', 'kavita'];

(() => {
  // ================================================================== CLASSROOM (2.05, 2. Etage)
  // Plan: door top left, board on the left wall (teacher's desk in front of it), windows in the bottom wall,
  // tables in three brackets "]" open towards the board (a table on top, two on the right, one at the bottom).
  // Between the brackets and between the two middle rows there are aisles to walk through.
  const CW = 724, CH = 546, FL = 96;
  const HT = { w: 92, h: 32 }, VT = { w: 32, h: 84 };           // table sizes (horizontal / vertical)
  const BX = [282, 437, 592], TOP_Y = 160, BOT_Y = 430, V_Y = [206, 330];
  const TBL_H = [...BX.map(x => [x, TOP_Y]), ...BX.map(x => [x, BOT_Y])];
  const TBL_V = [...BX.map(x => [x + HT.w - VT.w, V_Y[0]]), ...BX.map(x => [x + HT.w - VT.w, V_Y[1]])];
  const COIN = { x: BX[0] + 34, y: TOP_Y + 16 };   // the coin table is the first one of the top row
  const DESK = { x: 58, y: 262, w: 48, h: 90 };    // the teacher's desk in front of the board

  function tableSprite(vert, seed) {
    const w = vert ? VT.w : HT.w, h = vert ? VT.h : HT.h, r = rng(seed);
    return outlined(w, h + 14, p => {
      p.rect(2, 8, 3, h + 4, '#6e7378').rect(w - 5, 8, 3, h + 4, '#6e7378');
      p.rect(0, 0, w, h, '#8d969c').rect(2, 2, w - 4, h - 4, '#5f9a6a');
      for (let i = 0; i < w * h / 40; i++) p.dot(2 + r() * (w - 4), 2 + r() * (h - 4), r() < 0.5 ? '#68a474' : '#578f62');
      p.rect(0, h, w, 3, '#6e7378').rect(0, h, w, 1, '#a3abb0');
      p.rect(3, h + 3, 2, 11, '#5a5f64').rect(w - 5, h + 3, 2, 11, '#5a5f64');
      // things on the table
      if (r() < 0.7) p.rect(6 + r() * (w - 24), 5 + r() * (h - 18), 11, 8, ['#e9f0f8', '#f8e9a0', '#d8e8d0'][Math.floor(r() * 3)]);
      if (r() < 0.5) p.rect(6 + r() * (w - 20), 6 + r() * (h - 14), 8, 2, ['#3d8bd0', '#c8392f', '#2a2a30'][Math.floor(r() * 3)]);
    });
  }
  function chair2(face) {
    return outlined(16, 24, p => {
      const seat = '#c88a4a', seatD = '#9a6230', frame = '#5a5f64';
      if (face === 'up' || face === 'down') {
        p.rect(2, 11, 2, 12, frame).rect(12, 11, 2, 12, frame);
        if (face === 'up') { p.rect(1, 10, 14, 5, seat).rect(1, 10, 14, 1, '#e0a868'); p.rect(2, 1, 12, 7, seat).rect(2, 1, 12, 2, '#e0a868').rect(3, 8, 2, 2, frame).rect(11, 8, 2, 2, frame); }
        else { p.rect(2, 1, 12, 7, seatD).rect(3, 8, 2, 3, frame).rect(11, 8, 2, 3, frame); p.rect(1, 10, 14, 5, seat).rect(1, 10, 14, 1, '#e0a868'); }
      } else {
        p.rect(1, 3, 3, 11, seatD).rect(1, 12, 13, 4, seat).rect(1, 12, 13, 1, '#e0a868');
        p.rect(2, 16, 2, 7, frame).rect(12, 16, 2, 7, frame);
      }
    });
  }
  // the teacher's desk: wooden top with the class register, a mug and the forgotten tally list
  function deskSprite() {
    const { w, h } = DESK;
    return outlined(w, h + 16, p => {
      p.rect(0, 0, w, h, '#8a5a32').rect(2, 2, w - 4, h - 4, '#b07a46').rect(2, 2, w - 4, 2, '#c8945e');
      for (let y = 10; y < h - 4; y += 9) p.rect(3, y, w - 6, 1, '#a46e3e');
      p.rect(0, h, w, 14, '#7a4a28').rect(0, h, w, 2, '#9a6a3a').rect(3, h + 4, w - 6, 8, '#6a4224');
      p.rect(6, 8, 16, 22, '#c8392f').rect(6, 8, 16, 2, '#e05a4a').rect(8, 12, 12, 1, '#f4d0c8');        // class register
      p.rect(28, 12, 8, 8, '#f4f4f0').rect(30, 14, 4, 4, '#5a3a20').rect(36, 14, 2, 4, '#f4f4f0');      // coffee mug
      p.rect(10, 52, 28, 30, '#fdfbf3').rect(10, 52, 28, 3, '#e8e2d0');                                  // tally list
      for (let y = 58; y < 80; y += 4) { p.rect(12, y, 10, 1, '#5a6a9a'); p.rect(24, y, 2 + ((y * 7) % 11), 1, '#3a3a46'); }
      p.rect(26, 40, 14, 2, '#2a2a30').rect(38, 40, 2, 2, '#d8d8d8');                                    // pen
    });
  }
  function teacherChair() {
    return outlined(18, 28, p => {
      p.rect(1, 2, 5, 16, '#3a3a46').rect(1, 2, 5, 2, '#5a5a66');
      p.rect(1, 14, 15, 6, '#3a3a46').rect(1, 14, 15, 1, '#5a5a66');
      p.rect(7, 20, 3, 5, '#5a5f64').rect(2, 25, 14, 2, '#5a5f64');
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
    europeMap(p, 262, 14);
    p.rect(400, 16, 96, 58, '#fdfbf3');
    for (let y = 0; y < 7; y++) for (let x = 0; x < 18; x++) if (!(y < 1 && x > 0 && x < 17) && !(y < 3 && x > 1 && x < 12)) p.rect(402 + x * 5, 19 + y * 7, 4, 6, ['#f8c0c8', '#a8d8f0', '#ffe680', '#c8e8a8'][(x + y) % 4]);
    // the wall clock: 9:35, the big break has just started
    const cx = 532, cy = 38;
    p.ellipse(cx, cy, 13, 13, '#3a3a40').ellipse(cx, cy, 11, 11, '#fbf7ea');
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; p.dot(Math.round(cx + Math.sin(a) * 9), Math.round(cy - Math.cos(a) * 9), k % 3 ? '#9a968e' : '#2b1b16'); }
    const hand = (turn, len, col) => p.line(cx, cy, Math.round(cx + Math.sin(turn * Math.PI * 2) * len), Math.round(cy - Math.cos(turn * Math.PI * 2) * len), col);
    hand(35 / 60, 8, '#2b1b16');
    hand((9 + 35 / 60) / 12, 5, '#2b1b16');
    p.dot(cx, cy, '#c8392f');
    p.rect(580, 30, 120, 66, '#f4f2ec');
    for (let y = 30; y < 96; y += 8) p.rect(580, y, 120, 1, '#d6d2c6');
    p.rect(600, 40, 34, 20, '#9aa3a9').rect(601, 41, 32, 18, '#cfe6f2').rect(650, 44, 30, 40, '#7a8a9a').rect(652, 46, 26, 36, '#9aaaba');
    // the green board on the left wall (with the teacher's desk in front of it)
    p.rect(0, 0, 16, CH, '#cdb65a').rect(14, 0, 2, CH, '#e6cf6e');
    p.rect(0, 180, 14, 270, '#7d868c').rect(2, 186, 10, 258, '#2e5a44');
    for (let y = 196; y < 440; y += 14) p.rect(4, y, 6, 1, 'rgba(230,240,230,0.35)');
    // chalk doodles seen from the side (look at the board for the close-up)
    for (const [y, h] of [[214, 26], [262, 40], [330, 22], [376, 30]]) p.rect(5, y, 4, h, 'rgba(240,244,240,0.55)');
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
    for (let i = 0; i < 18; i++) p.rect(130 + r() * 96, 130 + r() * 380, 1, 6 + r() * 14, '#8a908c');
  }

  // A school map of Europe: sea, the countries in different colours, Wülfrath circled in red.
  function europeMap(p, x, y) {
    p.rect(x, y, 120, 66, '#7a5a3a').rect(x + 3, y + 3, 114, 60, '#9fcbe6');
    for (let k = 0; k < 6; k++) p.rect(x + 3, y + 8 + k * 10, 114, 1, '#93bfdb');
    const P = pts => pts.map(([a, b]) => [x + 3 + a, y + 3 + b]);
    // mainland from Portugal round to the Balkans and Russia
    p.poly(P([[10, 40], [16, 36], [26, 36], [30, 31], [36, 29], [42, 27], [47, 23], [52, 25], [58, 22], [64, 24], [72, 19], [84, 17], [98, 14], [114, 12], [114, 46],
      [104, 44], [96, 47], [92, 52], [86, 55], [82, 49], [76, 46], [70, 46], [64, 40], [58, 38], [54, 40], [48, 42], [42, 44], [36, 48], [30, 52], [22, 56], [14, 55], [9, 50]]), '#a8d48a');
    p.poly(P([[52, 39], [56, 38], [60, 43], [66, 49], [69, 54], [65, 56], [62, 52], [57, 47], [53, 44]]), '#8cc474');       // Italy
    p.poly(P([[60, 55], [64, 54], [64, 57], [60, 57]]), '#8cc474');                                                        // Sicily
    p.poly(P([[48, 2], [58, 0], [70, 1], [80, 4], [86, 10], [82, 16], [76, 12], [71, 17], [66, 22], [62, 20], [60, 14], [56, 20], [51, 22], [46, 16], [44, 9]]), '#b8dc9c'); // Scandinavia
    p.poly(P([[29, 13], [33, 11], [35, 16], [37, 22], [35, 28], [30, 30], [27, 25], [30, 21], [28, 17]]), '#e6b48e');          // Great Britain
    p.poly(P([[21, 19], [25, 18], [26, 23], [22, 25], [20, 22]]), '#9ccc7c');                                              // Ireland
    p.poly(P([[10, 41], [26, 38], [31, 42], [29, 49], [21, 55], [13, 54], [9, 48]]), '#f2d27a');                           // Spain
    p.poly(P([[28, 34], [37, 30], [44, 32], [45, 38], [41, 43], [34, 45], [31, 41]]), '#ecb6bc');                           // France
    p.poly(P([[44, 25], [51, 24], [56, 27], [56, 35], [50, 37], [45, 34], [44, 29]]), '#f4e07a');                           // Germany
    p.poly(P([[56, 25], [66, 24], [69, 31], [62, 34], [57, 33]]), '#c8aee0');                                              // Poland
    p.poly(P([[45, 22], [49, 21], [50, 24], [46, 25]]), '#e8a06a');                                                         // Denmark
    p.poly(P([[70, 34], [84, 30], [92, 36], [90, 44], [80, 46], [72, 42]]), '#d8c08a');                                    // Balkans
    // capitals and the red circle around Wülfrath
    for (const [a, b] of [[49, 28], [37, 36], [19, 47], [33, 22], [60, 46], [62, 29]]) p.dot(x + 3 + a, y + 3 + b, '#3a3a46');
    p.ring(x + 3 + 46, y + 3 + 30, 4, 3, '#d8332a');
    p.text('EUROPA', x + 92, y + 55, '#3a3a46');
  }

  function buildClassroom(res) {
    const bg = sprite(CW, CH, p => drawClassBg(p));
    const props = [], solids = [], zones = [];
    solids.push({ x: 0, y: 0, w: CW, h: FL + 3 }, { x: 0, y: 0, w: 16, h: CH }, { x: CW - 16, y: 0, w: 16, h: CH }, { x: 0, y: CH - 16, w: CW, h: 16 });
    const ch = { up: chair2('up'), down: chair2('down'), right: chair2('side') };
    ch.left = flipX(ch.right);
    TBL_H.forEach(([x, y], i) => {
      props.push(prop(tableSprite(false, 50 + i), x - 1, y - 1, y + HT.h));
      solids.push({ x, y: y + 3, w: HT.w, h: HT.h - 1 });
      const top = i < 3;
      for (const cx of [x + 24, x + 68]) {
        if (i === 0 && cx === x + 24) continue;   // Jonah's place at the coin table stays free
        const cy = top ? y - 4 : y + HT.h + 20;
        props.push(prop(ch[top ? 'down' : 'up'], cx - 8, cy - 22, cy));
        solids.push({ x: cx - 6, y: cy - 5, w: 12, h: 5 });
      }
    });
    TBL_V.forEach(([x, y], i) => {
      props.push(prop(tableSprite(true, 70 + i), x - 1, y - 1, y + VT.h));
      solids.push({ x, y: y + 3, w: VT.w, h: VT.h - 1 });
      for (const cy of [y + 26, y + 66]) {
        props.push(prop(ch.left, x + VT.w + 1, cy - 22, cy));
        solids.push({ x: x + VT.w + 3, y: cy - 5, w: 12, h: 5 });
      }
    });
    // the teacher's desk in front of the board, the teacher's chair between desk and board
    props.push(prop(deskSprite(), DESK.x - 1, DESK.y - 1, DESK.y + DESK.h + 10));
    solids.push({ x: DESK.x, y: DESK.y + 4, w: DESK.w, h: DESK.h + 8 });
    props.push(prop(teacherChair(), 28, 286, 312)); solids.push({ x: 28, y: 306, w: 16, h: 6 });
    props.push(prop(binSprite(), 690, 104, 122)); solids.push({ x: 690, y: 112, w: 18, h: 10 });

    // ---- people
    const matthias = L2.sheetNpc(res.matthias, {
      id: 'matthias', x: BX[0] - 14, y: COIN.y + 10, face: 'right', zw: 44, zh: 46,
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
        // after the race Leon leaves whenever he wants: walking into the open door is enough
        const pl = w.player;
        if (Game.state.mayLeave && Game.mode === 'play' && pl.y < 110 && pl.x > 62 && pl.x < 128 && Input.down.up) leaveClass();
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
        for (let i = 0; i < (st.coin ? st.coin.stains : 0); i++) p.ellipse(COIN.x - 30 + rs() * 70, COIN.y - 10 + rs() * 20, 1 + Math.floor(rs() * 2), 1, '#a8383a');
        if (!st.coinDone) p.ellipse(COIN.x, COIN.y - 4, 2, 2, '#e8c44a');
        if (st.doorOpen) p.rect(60, 18, 70, 78, '#2c2622').rect(60, 18, 9, 78, '#a8743e');
      },
      extraObjs(objs) {
        if (!Game.state.raceOn) return;
        for (const tb of raceTables) objs.push({ sort: tb.y + 52, draw: ctx => ctx.drawImage(tb.img, Math.round(tb.x - VT.w / 2 - 1), Math.round(tb.y - 48)) });
      },
      drawUI(ctx) {
        const st = Game.state;
        if (st.coin && !st.coin.done) L2.drawCoin(ctx, st.coin);
        if (st.race) L2.drawRaceUI(ctx, st.race);
      },
    };
    const Z = (id, x, y, w, h, hx, hy, use, extra = {}) => zones.push(Object.assign({ id, x, y, w, h, hx, hy, use }, extra));
    Z('door', 56, 96, 78, 16, 95, 60, () => Game.state.mayLeave ? leaveClass() : say(Game.state.coinDone ? TEXT2.waitMuenz : [['leon', 'Wir sind doch Streitschlichter. Wir müssen hierbleiben ... eigentlich.']]),
      { marker: () => !!Game.state.mayLeave });
    Z('tafel', 14, 180, 16, 270, 24, 220, () => Game.openPaper('tafel', () => say(TEXT2.tafel)));
    Z('pult', DESK.x - 4, DESK.y, DESK.w + 8, DESK.h + 16, DESK.x + DESK.w / 2, DESK.y - 20, () => Game.openPaper('liste', () => say(TEXT2.liste)));
    Z('poster', 176, 96, 70, 14, 210, 40, () => say([['leon', 'Streitschlichter in der großen Pause: Leon und Matthias. Steht da so. Offiziell.']]));
    Z('karte', 262, 96, 120, 14, 322, 40, () => say([['leon', 'Die Europakarte. Irgendwer hat Wülfrath mit rotem Edding eingekreist.']]));
    Z('uhr', 518, 96, 30, 14, 532, 52, () => say(TEXT2.uhr));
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
    j.auto = { x: 220, y: 136, speed: 80 };
    yield { until: () => !j.auto };
    j.auto = { x: BX[0] + 24, y: TOP_Y - 6, speed: 80, face: 'down' };
    yield { until: () => !j.auto };
    yield { say: TEXT2.intro.slice(9) };
    Game.state.introDone = true;
    pl.face = 'up';
  }

  function* coinScript() {
    const st = Game.state, pl = World.player, sc = World.scene;
    st.coinRunning = true;
    pl.auto = { x: COIN.x - 4, y: COIN.y + 44, speed: 100, ghost: true, face: 'up' };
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
    sc.jonah.x = 258; sc.jonah.y = 236; sc.jonah.face = 'left';
    sc.matthias.x = 260; sc.matthias.y = 300; sc.matthias.face = 'left';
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
    pl.lift = 0; pl.sortBias = 0; pl.x = 256; pl.y = 268; pl.face = 'left';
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
    // Jonah and Matthias jump off the tables and are out of the door; Leon may still look around
    for (const n of [sc.jonah, sc.matthias]) { n.lift = 0; n.sortBias = 0; n.x += 34; Sound.hop(); }
    st.doorOpen = true; Sound.door();
    sc.jonah.auto = { x: 95, y: 104, speed: 140 };
    sc.matthias.auto = { x: 110, y: 104, speed: 140 };
    yield { until: () => !sc.jonah.auto && !sc.matthias.auto };
    sc.jonah.hidden = sc.matthias.hidden = true;
    // the two race tables stay where they stopped
    for (const tb of sc.raceTables) sc.solids.push({ x: tb.x - VT.w / 2, y: tb.y - 44, w: VT.w, h: VT.h - 4 });
    st.mayLeave = true;
    yield { say: TEXT2.lookAround };
  }
  // out of the classroom: the escape through the building begins
  function leaveClass() {
    const st = Game.state;
    if (st.leftClass) return;
    st.leftClass = true; st.doorOpen = true;
    Sound.door();
    Game.goto('etage2', { x: 712, y: 214, face: 'down' });
  }

  // ================================================================== SCHOOLYARD
  // Plan units are scaled by 5.4 (Grundrisse/Level 2/Schulhof.svg).
  const YW = 1380, YH = 1500;
  const GYM = { x: 6, y: 6, w: 200, h: 486, H: 96 };
  // the gym entrance lies higher than the yard: a terrace in front of the gym, stairs go up to it from the yard
  const TERRACE = { x0: 6, x1: 346, y0: 492, y1: 548, face: 18, sx0: 176, sx1: 330, sy1: 632 };
  const CLIMB = { x: 160, y: 508 };
  const TT = { x: 440, y0: 389, y1: 497 };                 // the concrete ping pong table
  const COURT = { x0: 512, x1: 1110, y0: 30, y1: 320 };     // one big basketball court between the two hoops
  const HOOP_Y = 175, HOOPS = [{ pole: 506, rim: 533 }, { pole: 1116, rim: 1089 }];
  const CIRCLE = { x: 821, y: 891, r: 54 };                 // where the friends stand (nothing painted on the ground)
  const DOORS = [[392, 1388], [686, 1388]];                 // glass doors of the main building
  // front stairs; the top landing runs along the building and goes on as a raised walkway (the "Veranda")
  // to the right wing and along it to the north, at the height of the top step
  const STAIRS = { x0: 302, x1: 761, y0: 1253, y1: 1339 };
  const WALK = { y0: 1339, hx0: 829, hy0: 1319, vx0: 1090, vy0: 982, x1: 1161, steps: 22 };
  const ROOF_BALL = { x: 96, y: 322 };
  // things on the gym roof (ground coordinates of the roof): id, x, y
  const ROOF_ITEMS = [['zauberwuerfel', 182, 244], ['zettel', 66, 252], ['tueten', 120, 336], ['roofJunk', 64, 430], ['schokowaffel', 150, 446]];
  L2.yardArrival = side => ({ x: DOORS[side === 'l' ? 0 : 1][0], y: 1374, face: 'up' });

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
  // stairs going up away from the viewer: light treads, the risers face us
  function stepsUp(p, x, y0, w, y1, n, light) {
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = Math.round(y0 + i * h), c = shade(light, -0.05 * (n - 1 - i));
      p.rect(x, y, w, Math.ceil(h), c).rect(x, y, w, 1, shade(c, 0.18));
      p.rect(x, Math.round(y + h) - 5, w, 5, shade(c, -0.22)).rect(x, Math.round(y + h) - 5, w, 1, shade(c, -0.32));
    }
  }
  // stairs going down away from the viewer (north): treads with a thin edge, getting a little darker
  function stepsDown(p, x, y0, w, y1, n, light) {
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = Math.round(y0 + i * h), c = shade(light, -0.08 * (n - 1 - i));
      p.rect(x, y, w, Math.ceil(h), c);
      if (i > 0) for (let k = 1; k <= 3; k++) p.rect(x, y - k, w, 1, `rgba(0,0,0,${0.16 - k * 0.04})`);   // the lower step lies in the shade
      p.rect(x, y, w, 2, shade(c, 0.22)).rect(x, y + 2, w, 1, shade(c, -0.12));                           // the edge of this step
    }
    p.rect(x, y0 - 3, w, 3, 'rgba(0,0,0,0.12)');
  }

  function courtLines(p) {
    const { x0, x1, y0, y1 } = COURT, cy = HOOP_Y, Wl = '#f2f0ea';
    p.rect(x0, y0, x1 - x0, y1 - y0, '#88888c');
    const r = rng(33);
    for (let i = 0; i < 5000; i++) p.dot(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), r() < 0.5 ? '#929296' : '#7e7e82');
    p.frame(x0, y0, x1 - x0, y1 - y0, Wl).frame(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2, Wl);
    const mx = Math.round((x0 + x1) / 2);
    p.rect(mx, y0, 2, y1 - y0, Wl);
    p.ring(mx + 1, cy, 34, 28, Wl);
    for (const [bx, dir] of [[x0, 1], [x1, -1]]) {
      // the key and the free throw circle
      const kx = dir > 0 ? bx : bx - 118;
      p.frame(kx, cy - 46, 118, 92, Wl);
      p.ring(bx + dir * 118, cy, 28, 24, Wl);
      // the three point line
      for (let a = -1.45; a <= 1.45; a += 0.01) {
        const px = Math.round(bx + dir * (18 + Math.cos(a) * 150)), py = Math.round(cy + Math.sin(a) * 128);
        if (py > y0 + 2 && py < y1 - 2) p.rect(px, py, 2, 1, Wl);
      }
    }
  }

  function drawYardBg(p) {
    const r = rng(101);
    // upper yard (asphalt) and courtyard (pavers)
    p.rect(0, 0, YW, YH, '#8e8e92');
    for (let i = 0; i < 24000; i++) p.dot(r() * YW, r() * 760, r() < 0.5 ? '#9a9a9e' : '#828286');
    pavers(p, 0, 724, YW, YH, 7, '#b8b2a6', '#a49e92');
    // lawn next to the gym
    p.rect(206, 10, 140, 482, '#6aa84f');
    for (let i = 0; i < 1600; i++) p.rect(206 + r() * 140, 10 + r() * 482, 1, 2, r() < 0.5 ? '#5f9a44' : '#7cbf5a');
    courtLines(p);
    // the terrace in front of the gym (higher than the yard) and the stairs going up to it
    const T = TERRACE;
    pavers(p, T.x0, T.y0, T.x1, T.y1, 13, '#c4beb0', '#b0aa9c');
    p.rect(T.x0, T.y1, T.x1 - T.x0, T.face, '#a8a294').rect(T.x0, T.y1, T.x1 - T.x0, 2, '#d8d2c4').rect(T.x0, T.y1 + T.face - 3, T.x1 - T.x0, 3, '#86806f');
    for (let x = T.x0 + 30; x < T.x1; x += 44) p.rect(x, T.y1 + 3, 1, T.face - 6, '#9a9486');
    p.rect(T.x1, T.y0, 4, T.y1 + T.face - T.y0, '#86806f').rect(T.x1 + 4, T.y0 + 4, 4, T.y1 + T.face - T.y0, 'rgba(0,0,0,0.18)');
    p.rect(T.x0, T.y1 + T.face, T.sx0 - T.x0, 4, 'rgba(0,0,0,0.18)').rect(T.sx1, T.y1 + T.face, T.x1 - T.sx1, 4, 'rgba(0,0,0,0.18)');
    stepsUp(p, T.sx0, T.y1, T.sx1 - T.sx0, T.sy1, 5, '#cdc7b8');
    p.rect(206, T.y0 - 4, T.x1 - 206, 4, '#86806f').rect(206, T.y0, T.x1 - 206, 2, '#ece8de');
    for (const cx of [T.sx0 - 6, T.sx1]) p.rect(cx, T.y1 - 2, 6, T.sy1 - T.y1 + 2, '#b4ae9e').rect(cx, T.y1 - 2, 6, 2, '#d8d2c4').rect(cx, T.sy1 - 3, 6, 3, '#86806f');
    // the main building: roofs of the two wings and of the front part, red facade edge towards the yard
    flatRoof(p, 16, 832, 259, 668, 3);
    flatRoof(p, 1161, 832, 205, 668, 4);
    flatRoof(p, 275, 1388, 886, 112, 5);
    p.rect(271, 832, 6, 668, '#c8392f').rect(1157, 832, 6, 668, '#c8392f');
    p.rect(16, 828, 259, 6, '#c8392f').rect(1161, 828, 205, 6, '#c8392f').rect(275, 1386, 886, 6, '#c8392f');
    p.text('STÄDTISCHES GYMNASIUM WÜLFRATH', 470, 1420, '#5a5650');
    // the big stairs down to the yard, the landing in front of the doors and the raised walkway at the same height
    const S = STAIRS, Wk = WALK, top = '#d6d0c2';
    stepsDown(p, S.x0, S.y0, S.x1 - S.x0, S.y1, 4, top);
    pavers(p, 277, Wk.y0, Wk.x1, 1388, 15, top, '#c4beb0');
    pavers(p, Wk.hx0, Wk.hy0, Wk.x1, Wk.y0 + 1, 17, top, '#c4beb0');
    pavers(p, Wk.vx0, Wk.vy0, Wk.x1, Wk.hy0 + 1, 19, top, '#c4beb0');
    stepsDown(p, Wk.vx0, Wk.vy0 - Wk.steps, Wk.x1 - Wk.vx0, Wk.vy0, 2, top);
    // edges of the raised parts: light coping stone, shadow on the yard below
    const edgeH = (x0, x1, y) => p.rect(x0, y - 3, x1 - x0, 3, '#ece8de').rect(x0, y, x1 - x0, 1, '#8a8478').rect(x0, y - 7, x1 - x0, 4, 'rgba(0,0,0,0.16)');
    const edgeV = (x, y0, y1) => p.rect(x, y0, 3, y1 - y0, '#ece8de').rect(x - 1, y0, 1, y1 - y0, '#8a8478').rect(x - 6, y0, 5, y1 - y0, 'rgba(0,0,0,0.16)');
    edgeH(277, S.x0, Wk.y0); edgeH(S.x1, Wk.hx0, Wk.y0); edgeH(Wk.hx0, Wk.vx0, Wk.hy0);
    edgeV(Wk.hx0, Wk.hy0, Wk.y0); edgeV(Wk.vx0, Wk.vy0 - Wk.steps, Wk.hy0);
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
  // the low building on the right: one floor, yellow facade, no door on this side
  function lowBuildingSprite() {
    const w = 154, fh = 50, h = 362 + fh;
    return sprite(w, h, p => {
      const r = rng(19);
      p.rect(0, 0, w, h - fh, '#7a7670');
      for (let i = 0; i < 1800; i++) p.dot(r() * w, r() * (h - fh), r() < 0.5 ? '#8a867e' : '#6a665e');
      p.rect(0, 0, w, 4, '#e6c84a').rect(0, h - fh - 4, w, 4, '#f0d86a').rect(0, 0, 4, h - fh, '#e6c84a').rect(w - 4, 0, 4, h - fh, '#e6c84a');
      p.rect(0, h - fh, w, fh, '#e8c440').rect(0, h - fh, w, 3, '#f8dc70').rect(0, h - 4, w, 4, '#b8962a');
      for (let x = 0; x < w; x += 22) p.rect(x, h - fh + 4, 1, fh - 8, '#d4b034');
      for (let x = 12; x < w - 20; x += 34) p.rect(x, h - fh + 10, 24, 22, '#7ab0cc').rect(x + 2, h - fh + 12, 5, 18, 'rgba(255,255,255,0.4)').rect(x - 1, h - fh + 32, 26, 2, '#f4f0e0');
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
  // a basketball hoop seen from the side: pole behind the baseline, arm, backboard edge-on, rim and net
  function hoopSide() {
    return outlined(36, 98, q => {
      q.rect(3, 16, 4, 81, '#7d868c').rect(3, 16, 1, 81, '#a9b2b8').rect(0, 94, 10, 4, '#5d6268');
      q.rect(6, 20, 18, 3, '#7d868c').rect(6, 20, 18, 1, '#a9b2b8');
      q.rect(22, 2, 4, 40, '#f4f4f0').rect(25, 2, 1, 40, '#c8c8cc').rect(22, 14, 4, 12, '#d8332a').rect(23, 16, 2, 8, '#f4f4f0');
      q.ring(30, 36, 5, 2, '#e86a1a');
      for (let i = -3; i <= 3; i += 2) q.line(30 + i, 38, 30 + i * 0.6, 47, '#ffffff');
    });
  }
  // railing on top of the edge of the raised walkway
  function railH(len) {
    return outlined(len, 14, q => {
      q.rect(0, 2, len, 2, '#c8392f').rect(0, 2, len, 1, '#e86a5a');
      for (let x = 0; x < len; x += 26) q.rect(x, 2, 2, 12, '#9a9a9e');
      q.rect(len - 2, 2, 2, 12, '#9a9a9e');
    });
  }
  function railPost() {
    return outlined(3, 16, q => { q.rect(0, 0, 3, 16, '#9a9a9e').rect(0, 0, 3, 2, '#c8392f'); });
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
    // the terrace in front of the gym: its front wall and the low walls beside the stairs
    const T = TERRACE;
    solids.push({ x: 0, y: T.y1, w: T.sx0 - 6, h: T.face }, { x: T.sx0 - 6, y: T.y1, w: 6, h: T.sy1 - T.y1 }, { x: T.sx1, y: T.y1, w: 6, h: T.sy1 - T.y1 },
      { x: T.sx1 + 6, y: T.y1, w: T.x1 - T.sx1 + 2, h: T.face }, { x: T.x1, y: T.y0, w: 8, h: T.y1 - T.y0 + T.face }, { x: 206, y: T.y0 - 4, w: T.x1 - 206, h: 5 });
    // basketball hoops at both ends of the court, facing each other
    const hoop = hoopSide();
    P(hoop, HOOPS[0].pole - 5, HOOP_Y - 95, HOOP_Y);
    P(flipX(hoop), HOOPS[1].pole - 30, HOOP_Y - 95, HOOP_Y);
    for (const h of HOOPS) solids.push({ cx: h.pole, cy: HOOP_Y - 2, r: 6 });
    const trees = [[430, 90, 11, true], [1170, 40, 12, false], [1168, 330, 13, false], [390, 620, 14, false], [960, 470, 15, false], [1300, 600, 16, true], [70, 650, 17, false], [1100, 760, 18, false]];
    for (const [x, y, s, big] of trees) {
      const img = treeSprite(s, big);
      P(img, x - img.width / 2, y - img.height + 8, y);
      solids.push({ cx: x, cy: y - 4, r: big ? 12 : 9 });
    }
    // the raised walkway: edges are walls (you get up only via the stairs or the steps at its north end)
    const Wk = WALK, S = STAIRS;
    solids.push({ x: 277, y: Wk.y0 - 3, w: S.x0 - 277, h: 5 }, { x: S.x1, y: Wk.y0 - 3, w: Wk.hx0 - S.x1, h: 5 }, { x: Wk.hx0, y: Wk.hy0 - 3, w: Wk.vx0 - Wk.hx0, h: 5 },
      { x: Wk.hx0 - 2, y: Wk.hy0 - 3, w: 5, h: Wk.y0 - Wk.hy0 + 3 }, { x: Wk.vx0 - 3, y: Wk.vy0 - Wk.steps, w: 5, h: Wk.hy0 - Wk.vy0 + Wk.steps },
      { x: S.x0 - 4, y: S.y0 + 30, w: 4, h: S.y1 - S.y0 - 30 }, { x: S.x1, y: S.y0 + 30, w: 4, h: S.y1 - S.y0 - 30 });
    P(railH(Wk.hx0 - S.x1), S.x1, Wk.y0 - 14, Wk.y0);
    P(railH(Wk.vx0 - Wk.hx0 + 2), Wk.hx0, Wk.hy0 - 14, Wk.hy0);
    const post = railPost();
    for (let y = Wk.vy0; y <= Wk.hy0; y += 26) P(post, Wk.vx0 - 2, y - 16, y);
    // buildings and edges
    solids.push({ x: 16, y: 832, w: 259, h: 668 }, { x: 1161, y: 832, w: 219, h: 668 }, { x: 275, y: 1392, w: 886, h: 108 });

    const st = () => Game.state;
    const npcs = [];
    // ---- Jonah and Matthias
    const jonah = L2.sheetNpc(res.jonah2, { id: 'jonah', x: -40, y: 1200, hidden: true, zw: 40, zh: 46, talk() { yardTalk('jonah'); }, marker: () => markerFor('jonah') });
    const matthias = L2.sheetNpc(res.matthias, { id: 'matthias', x: -40, y: 1200, hidden: true, zw: 40, zh: 46, talk() { yardTalk('matthias'); } });
    npcs.push(jonah, matthias);
    // ---- the friends, standing in a circle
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
    // ---- the boys at the ping pong table (Lukas blond, Nico ginger)
    const boys = [
      ['lukas', [TT.x - 16, TT.y0 - 18], { skin: '#f6d0b8', hair: '#ecc860', style: 'short', shirt: '#3a4a6a', pants: '#2e3a5a', short: true }],
      ['nico', [TT.x + 16, TT.y0 - 18], { skin: '#f8d8c0', hair: '#c8521e', style: 'spiky', shirt: '#2e6a4a', pants: '#3a3a44' }],
      ['tufan', [TT.x - 16, TT.y1 + 22], { skin: '#c8956a', hair: '#1b1210', style: 'short', shirt: '#c86a2a', pants: '#2a2a30', short: true }],
      ['philipp', [TT.x + 16, TT.y1 + 22], { skin: '#f8d4b4', hair: '#6b3e1f', style: 'curly', shirt: '#d8d8dc', pants: '#3a5a9a' }],
    ].map(([id, [x, y], look]) => ({ id, look, x, y, solid: 9, zw: 34, zh: 40, face: y < TT.y0 ? 'down' : 'up', talk() { yardTalk(id); }, marker: id === 'lukas' ? () => markerFor('rundlauf') : null }));
    npcs.push(...boys);
    // ---- Kavita and her friends
    const kavita = L2.sheetNpc(res.kavita, { id: 'kavita', x: 960, y: 1080, face: 'left', zw: 34, zh: 46, talk() { kavitaTalk(this); }, marker: () => markerFor('kavita') });
    // ---- Hermann with his Schnitzelbrötchen and a Mexikostange – he shares everything
    const hermann = {
      id: 'hermann', look: { skin: '#f6d6bc', hair: '#a8804a', style: 'short', shirt: '#4a7a9a', pants: '#3a3a44', glasses: true },
      x: 744, y: 1036, face: 'down', solid: 9, zw: 34, zh: 40, talk() { hermannTalk(this); }, marker: () => markerFor('hermann'),
      carry(ctx, n) { drawHermannFood(ctx, n, Game.state.hermannShared); },
    };
    const kf = [
      { id: 'kavita1', look: { skin: '#f3c6a0', hair: '#4a2c1d', style: 'ponytail', shirt: '#3d8bd0', pants: '#2a2a30' }, x: 992, y: 1066, face: 'left' },
      { id: 'kavita2', look: { skin: '#e8b48c', hair: '#2b1b16', style: 'bob', shirt: '#f2c230', pants: '#3a5a9a' }, x: 986, y: 1102, face: 'up' },
    ].map(n => Object.assign(n, { solid: 9, zw: 34, zh: 40, talk() { say([[n.id, TEXT2.kavitaFriends[n.id === 'kavita1' ? 0 : 1]]]); } }));
    npcs.push(kavita, ...kf, hermann);
    // ---- Lara (appears after the ball came down from the roof), Herr Rosenbleck (after the climb)
    const lara = { id: 'lara', look: { skin: '#f8d4b4', hair: '#b5652a', style: 'ponytail', shirt: '#f2c230', pants: '#3a3a44' }, x: 300, y: 690, face: 'up', hidden: true, solid: 9, zw: 34, zh: 40, talk() { say(TEXT2.lara); } };
    const rosenbleck = L2.teacherNpc('rosenbleck', L2.LOOKS.rosenbleck, { x: -60, y: 0, hidden: true, light: false, tagRange: 0 });
    npcs.push(lara, rosenbleck);
    // ---- the crowd: groups chatting, kids walking around, basketball players
    const r = rng(2011);
    const crowd = [];
    const groups = [[560, 860, 4], [1000, 900, 3], [420, 1100, 4], [760, 1180, 3], [1020, 1220, 3], [440, 240, 3], [800, 420, 3], [1160, 210, 2], [290, 380, 2], [640, 620, 3], [900, 600, 2]];
    let kid = 0;
    const kidTalk = () => say([['schueler', TEXT2.schueler[Math.floor(Math.random() * TEXT2.schueler.length)]]]);
    for (const [gx, gy, n] of groups) {
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2 + r(), x = gx + Math.cos(a) * 22, y = gy + Math.sin(a) * 14;
        const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, r() < 0.5), x, y, solid: 9, zw: 30, zh: 36, talk: kidTalk };
        faceTo(k, gx, gy);
        crowd.push(k);
      }
    }
    // kids on the front stairs, in little groups: some sit on the steps, one stands in front of them
    const stairGroups = [
      [[328, 1302, 'sit', 'right'], [370, 1302, 'sit', 'left'], [349, 1276, null, 'down']],
      [[506, 1318, 'sit', 'right'], [552, 1318, 'sit', 'left'], [529, 1292, null, 'down'], [578, 1298, null, 'left']],
      [[708, 1302, 'sit', 'right'], [748, 1302, 'sit', 'left'], [728, 1276, null, 'down']],
    ];
    for (const g of stairGroups) for (const [x, y, pose, face] of g) crowd.push({ id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, r() < 0.5), x, y, face, pose, solid: 9, zw: 30, zh: 36, talk: kidTalk });
    npcs.push(...crowd);
    const walkers = [];
    for (let i = 0; i < 7; i++) {
      const box = i < 4 ? [300, 760, 1060, 1230] : [260, 340, 1180, 660];
      const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, r() < 0.5), x: 0, y: 0, solid: 0, zw: 30, zh: 36, box, pause: r() * 3, talk: kidTalk };
      do { k.x = box[0] + r() * (box[2] - box[0]); k.y = box[1] + r() * (box[3] - box[1]); } while (solids.some(s => boxHits(s, { x: k.x - 9, y: k.y - 6, w: 18, h: 8 })));
      k.behave = wanderer;
      walkers.push(k); npcs.push(k);
    }
    // basketball: one kid shoots at each hoop
    const shooters = [[628, 196, 'left', HOOPS[0].rim], [1000, 152, 'right', HOOPS[1].rim]].map(([x, y, face, rim]) => {
      const k = { id: 'kid' + (kid++), speaker: 'schueler', look: L2.randomLook(r, false), x, y, face, solid: 9, zw: 30, zh: 36, hoop: [rim, HOOP_Y], shootT: r() * 3 };
      k.talk = () => say([['schueler', 'Psst, ich ziel gerade!']]);
      npcs.push(k);
      return k;
    });

    const sc = {
      id: 'hof', title: 'Schulhof', w: YW, h: YH, bg, props, solids, zones, npcs, surface: 'stone', music: 'hof2', outside: '#4a5a3a',
      jonah, matthias, friends, boys, kavita, kf, lara, rosenbleck, hermann, crowd, walkers, shooters,
      groundSolids: solids,
      onEnter() { onYardEnter(this); },
      update(dt, w) { updateYard(this, dt, w); },
      extraObjs(objs) {
        const s = Game.state;
        if (s.ttBall) objs.push({ sort: 9000, draw: ctx => drawTTBall(ctx, s.ttBall) });
        if (s.match && s.match.lit) objs.push({ sort: MATCH.y, draw: ctx => drawMatchFlame(ctx, s.match) });
        for (const sh of shooters) if (sh.ball) objs.push({ sort: sh.ball.y + 2, draw: ctx => { const p = new Pix(ctx); p.ellipse(Math.round(sh.ball.x), Math.round(sh.ball.y - sh.ball.z), 3, 3, '#d8702a').dot(Math.round(sh.ball.x) - 1, Math.round(sh.ball.y - sh.ball.z) - 1, '#f8a86a'); } });
        if (s.ballOnRoof) objs.push({ sort: 9500, draw: ctx => drawRoofStuff(ctx) });
      },
      drawOver(ctx) {
        if (Game.state.rund) L2.drawRundWorld(ctx, Game.state.rund);
        if (Game.state.flyBall) drawTTBall(ctx, Game.state.flyBall);
      },
      drawUI(ctx) {
        const s = Game.state;
        if (s.knee && !s.knee.done) L2.drawKneeUI(ctx, s.knee);
        if (s.match && !s.match.done) drawMatchUI(ctx, s.match);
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
    for (const h of HOOPS) Z('basket', h.pole - 14, HOOP_Y - 14, 28, 22, h.rim, HOOP_Y - 110, () => say(TEXT2.basket));
    Z('kaefig', 1004, 630, 190, 14, 1098, 600, () => say(TEXT2.kaefig));
    Z('wiese', 210, 300, 130, 190, 270, 280, () => say(TEXT2.wiese));
    Z('niedrig', 1226, 484, 154, 14, 1300, 450, () => say(TEXT2.niedrig));
    Z('veranda', Wk.vx0 + 4, Wk.vy0 + 4, Wk.x1 - Wk.vx0 - 8, 30, (Wk.vx0 + Wk.x1) / 2, Wk.vy0 - 30, () => say(TEXT2.veranda));
    Z('zaun', 470, 724, 60, 14, 500, 690, () => say(TEXT2.zaun));
    for (const [dx, dy] of DOORS) Z('eingang', dx - 40, dy - 20, 80, 22, dx, dy - 70, () => entranceTalk(), { marker: () => st().gongDone && !st().ended });
    // things on the roof (only while Leon is up there)
    Z('roofBall', ROOF_BALL.x - 16, ROOF_BALL.y - 12, 32, 24, ROOF_BALL.x, ROOF_BALL.y - GYM.H - 30, () => roofBall(), { when: () => st().onRoof && !st().ballFetched, marker: () => true });
    for (const [id, x, y] of ROOF_ITEMS) Z(id, x - 16, y - 12, 32, 24, x, y - GYM.H - 30, () => say(TEXT2[id]), { when: () => st().onRoof });
    Z('roofEdge', CLIMB.x - 24, GYM.y + GYM.h - 26, 48, 20, CLIMB.x, GYM.y + GYM.h - GYM.H - 50, () => say(TEXT2.roofEdge, c => { if (c === 0) Game.runScript(climbDown()); }), { when: () => st().onRoof, marker: () => st().ballFetched });
    return sc;
  }

  // a kid walking slowly from point to point (only to places it can reach in a straight line)
  function pathFree(x0, y0, x1, y1) {
    const sc = World.scene, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6);
    for (let i = 1; i <= n; i++) {
      const x = lerp(x0, x1, i / n), y = lerp(y0, y1, i / n), b = World.footBox(x, y);
      if (sc.solids.some(s => boxHits(s, b))) return false;
    }
    return true;
  }
  function wanderer(n, dt) {
    if (n.pause > 0) { n.pause -= dt; return; }
    const [x0, y0, x1, y1] = n.box;
    for (let k = 0; k < 12; k++) {
      const x = x0 + Math.random() * (x1 - x0), y = y0 + Math.random() * (y1 - y0);
      if (!pathFree(n.x, n.y, x, y)) continue;
      n.auto = { x, y, speed: 34 + Math.random() * 20, done: () => { n.pause = 1 + Math.random() * 4; } };
      return;
    }
    n.pause = 0.5;
  }

  function markerFor(what) {
    const s = Game.state;
    if (!s.metUp || s.busy) return false;
    if (what === 'kreis') return !Game.has('kreis');
    if (what === 'rundlauf') return Game.has('kreis') && !Game.has('rundlauf');
    if (what === 'kavita') return !Game.has('kavita');
    if (what === 'hermann') return !Game.has('hermann');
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
    jonah.x = pl.x - 130; jonah.y = pl.y - 330; matthias.x = pl.x + 170; matthias.y = pl.y - 340;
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
      if (!Game.has('rundlauf')) return Game.runScript(Game.has('streichholz') ? rundlaufScript(sc) : matchesThenRundlauf(sc));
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

  // ---- "Ich schmeiß eine Runde!": matches pinched from the chemistry room. The boys stand in a circle,
  // somebody strikes a match and shouts – and everybody rushes into the middle to sniff the first fumes.
  const MATCH = { x: 568, y: 452, r: 44 };
  function* matchesThenRundlauf(sc) {
    yield* matchScript(sc);
    yield* rundlaufScript(sc);
  }
  function* matchScript(sc) {
    const s = Game.state, pl = World.player, { jonah, matthias, boys } = sc;
    s.busy = true;
    for (const n of [jonah, matthias]) n.hidden = false;
    const ring = [pl, boys[0], boys[1], matthias, boys[2], jonah, boys[3]];   // Leon on the west side
    const spot = (i, f = 1) => { const a = Math.PI + i * Math.PI * 2 / ring.length; return [MATCH.x + Math.cos(a) * MATCH.r * f, MATCH.y + Math.sin(a) * MATCH.r * 0.72 * f]; };
    yield { say: TEXT2.streichholzStart };
    // everybody goes round the table to the open space east of it and forms a circle
    ring.forEach((n, i) => { const [x, y] = spot(i); L2.walkPath(n, L2.tableRoute(TT, n.x, n.y, x, y), 120); });
    yield { until: () => ring.every(n => !n.auto) };
    ring.forEach(n => faceTo(n, MATCH.x, MATCH.y));
    yield { say: TEXT2.streichholzRules };
    const g = s.match = { round: 0, rounds: 3, ranks: [], early: 0, msg: '', lit: false };
    const callers = [boys[1], boys[2], jonah];
    const rush = (n, i) => { const [x, y] = spot(i, 0.3); n.rushing = true; n.auto = { x, y, speed: 190, ghost: n === pl, face: null }; };
    for (let r = 0; r < g.rounds; r++) {
      g.round = r + 1; g.msg = 'Abwarten ...'; g.lit = false;
      yield { wait: 0.5 };
      // nobody knows when it comes
      const wait = 1.4 + Math.random() * 2.6;
      let early = false;
      for (let t = 0; t < wait; t += World.dtLast) { if (Input.hit('ok')) { early = true; break; } yield { wait: 0 }; }
      if (early) {
        g.early++; g.ranks.push(ring.length);
        g.msg = TEXT2.streichholzEarly;
        rush(pl, 0);
        yield { until: () => !pl.auto };
        World.puff(pl.x, pl.y - 70, 'text', { text: '?', s: 2, vy: -10, life: 1, col: '#ffffff' });
        for (const n of ring) if (n !== pl) World.puff(n.x, n.y - 66, 'text', { text: 'HAHA', vy: -10, life: 1.1, col: '#ffd23f' });
        Sound.error();
        yield { wait: 1.2 };
      } else {
        // the call, the match is struck
        const caller = callers[r];
        World.puff(caller.x, caller.y - 74, 'text', { text: TEXT2.streichholzRuf, vy: -6, life: 1.8, col: '#ffd23f' });
        Sound.scrape(); g.lit = true; g.msg = TEXT2.streichholzRuf;
        const react = ring.map(n => (n === pl ? null : 0.2 + Math.random() * 0.45));
        let tLeon = null;
        for (let t = 0; t < 1.4; t += World.dtLast) {
          if (tLeon === null && Input.hit('ok')) { tLeon = t; rush(pl, 0); }
          ring.forEach((n, i) => { if (n !== pl && !n.rushing && t >= react[i]) rush(n, i); });
          if (Math.random() < 0.5) World.puff(MATCH.x + (Math.random() - 0.5) * 6, MATCH.y - 30, 'dust', { vy: -14, vx: (Math.random() - 0.5) * 6, life: 1.1 });
          yield { wait: 0 };
        }
        if (tLeon === null) rush(pl, 0);
        const rank = tLeon === null ? ring.length : 1 + react.filter(x => x !== null && x < tLeon).length;
        g.ranks.push(rank);
        g.msg = tLeon === null ? TEXT2.streichholzSpaet : rank === 1 ? TEXT2.streichholzErster : TEXT2.streichholzPlatz.replace('{n}', rank);
        yield { until: () => ring.every(n => !n.auto) };
        // sniff!
        for (const n of ring) { n.dip = 3; World.puff(n.x + (Math.random() - 0.5) * 8, n.y - 62, 'text', { text: 'SCHNÜFF!', vy: -8, life: 0.9, col: '#f4f0e0' }); }
        Sound.whoosh();
        yield { wait: 0.9 };
        for (const n of ring) n.dip = 0;
        g.lit = false;
      }
      // back to the circle
      ring.forEach((n, i) => { const [x, y] = spot(i); n.rushing = false; n.auto = { x, y, speed: 110, ghost: n === pl }; });
      yield { until: () => ring.every(n => !n.auto) };
      ring.forEach(n => faceTo(n, MATCH.x, MATCH.y));
      yield { wait: 0.6 };
    }
    s.matchRanks = g.ranks; s.matchEarly = g.early;
    g.done = true;
    Game.found('streichholz');
    yield { wait: 0.4 };
    yield { say: TEXT2.streichholzEnd };
    s.match = null;
  }
  function drawMatchUI(ctx, g) {
    const G = Game;
    G.panel(ctx, W / 2 - 120, 46, 240, 46, '#fff2cf');
    G.text(ctx, `Ich schmeiß eine Runde! · Runde ${g.round}/${g.rounds}`, W / 2, 64, 12, '#5e3c22', 'center', 700);
    G.text(ctx, g.msg, W / 2, 82, 12, g.lit ? '#c8463a' : '#3b2416', 'center', 600);
    G.text(ctx, 'ENTER, sobald jemand ruft – nicht zu früh!', W / 2, H - 16, 12, '#ffffff', 'center', 700);
  }
  function drawMatchFlame(ctx, g) {
    if (!g || !g.lit) return;
    const p = new Pix(ctx), x = MATCH.x, y = MATCH.y - 26, fl = Math.floor(World.t * 14) % 2;
    p.rect(x - 1, y + 2, 2, 8, '#e8d0a0').rect(x - 1, y, 2, 2, '#c8302a');
    p.rect(x - 2, y - 4 - fl, 4, 4 + fl, '#ff9a2a').rect(x - 1, y - 6 - fl, 2, 3, '#ffe060').dot(x, y - 2, '#ffffff');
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
    // everybody else gathers on the open side east of the table to watch (round the table, not through it)
    const watchers = order.filter(pp => pp.n !== pl && pp.n !== W8).map(pp => pp.n);
    gatherEast(watchers, 0);
    yield { wait: 0.4 };
    if (winner === 'leon') {
      yield { say: TEXT2.leonWins };
      yield* throwToRoof(pl);
    } else {
      yield { say: [[winner, TEXT2.winnerThrows]] };
      yield* L2.spin(W8);
      // only two, three metres – away from the table, onto a free spot
      const [bx, by] = shortThrowSpot(W8);
      Sound.whoosh();
      yield* flyBall(W8.x, W8.y, bx, by, 0, 30, 0.6, 0);
      Sound.pok(0.8);
      gatherEast([W8], watchers.length);
      yield { wait: 0.6 };
      yield { say: TEXT2.shortThrow };
      // Leon fetches the ball (walking round the table) and shows how it's done
      const [lx, ly] = World.freeSpot(bx - 10, by, pl);
      L2.walkPath(pl, L2.tableRoute(TT, pl.x, pl.y, lx, ly), 120, null, 'right');
      yield { until: () => !pl.auto };
      s.flyBall = null;
      Sound.hop();
      yield* throwToRoof(pl);
    }
    // whatever happened, Leon must be able to walk on
    [pl.x, pl.y] = World.freeSpot(pl.x, pl.y, pl);
    s.rund = null;
    s.busy = false;
  }
  // after the game the others stand together east of the table (the open side of the yard)
  const WATCH = [[514, 378], [536, 402], [514, 426], [536, 450], [514, 474], [536, 498], [514, 522]];
  function gatherEast(npcs, from) {
    npcs.forEach((n, i) => {
      const [x, y] = WATCH[(from + i) % WATCH.length];
      L2.walkPath(n, L2.tableRoute(TT, n.x, n.y, x, y), 110, null, 'left');
    });
  }
  // where the winner's feeble throw lands: a couple of metres away from the table, on free ground
  function shortThrowSpot(n) {
    const away = n.y < TT.y0 ? [-14, -36] : n.y > TT.y1 ? [-14, 36] : n.x < TT.x ? [-36, 0] : [36, 0];
    let [x, y] = World.freeSpot(n.x + away[0], n.y + away[1], World.player);
    if (L2.nearTable(TT, x, y) || L2.nearTable(TT, x - 10, y)) [x, y] = World.freeSpot(n.x + away[0] * 2, n.y + away[1] * 2, World.player);
    return [x, y];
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
    // a Rubik's cube, a note and some little bags of "grass"
    const [, cx, cy] = ROOF_ITEMS[0], [, nx, ny] = ROOF_ITEMS[1], [, tx, ty] = ROOF_ITEMS[2];
    p.rect(cx - 4, cy - up - 4, 9, 9, '#1e1e24');
    const cc = ['#e8402a', '#f4f4f0', '#2a7ad0', '#f2c230', '#3aa84a', '#f08a2a'];
    for (let i = 0; i < 9; i++) p.rect(cx - 3 + (i % 3) * 3, cy - up - 3 + Math.floor(i / 3) * 3, 2, 2, cc[(i * 5 + 1) % 6]);
    p.rect(nx - 6, ny - up - 4, 12, 9, '#fdfbf3').rect(nx - 6, ny - up - 4, 12, 1, '#e8e2d0').rect(nx - 4, ny - up - 1, 8, 1, '#3a3a46').rect(nx - 4, ny - up + 2, 5, 1, '#3a3a46');
    for (const [dx, dy] of [[0, 0], [8, 3], [3, 6]]) p.rect(tx + dx - 3, ty + dy - up - 3, 6, 5, 'rgba(230,240,230,0.75)').rect(tx + dx - 2, ty + dy - up - 1, 4, 2, '#6a9a3a').rect(tx + dx - 3, ty + dy - up - 3, 6, 1, '#c8392f');
    // an empty chocolate wafer wrapper, crumpled up
    const [, wx, wy] = ROOF_ITEMS[4];
    p.poly([[wx - 7, wy - up - 2], [wx + 5, wy - up - 4], [wx + 8, wy - up + 1], [wx - 4, wy - up + 3]], '#c8302a');
    p.rect(wx - 3, wy - up - 2, 6, 2, '#f2d27a').dot(wx + 5, wy - up - 2, '#f4f4f0').dot(wx - 6, wy - up + 1, '#8a1a14');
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
    yield* flyBall(pl.x, pl.y, 300, 676, GYM.H + 30, 40, 0.9, 0);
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
    if (!Game.has('strafe')) yield* strafeScript(sc);
    s.busy = false;
    checkGong();
  }
  // Herr Rosenbleck saw everything: after the 6th lesson Leon has to work for Herr Zimmer, the caretaker
  function* strafeScript(sc) {
    const pl = World.player, R = sc.rosenbleck;
    R.hidden = false; R.x = 620; R.y = 640; R.auto = null;
    yield { wait: 0.3 };
    World.puff(pl.x, pl.y - 78, 'text', { text: '!', s: 2, vy: -10, life: 1, col: '#ffd23f' });
    Sound.alarm();
    L2.walkPath(R, [[300, 662], [250, 600], [pl.x + 38, pl.y + 4]], 140, () => { R.face = 'left'; });
    yield { until: () => !R.auto };
    R.face = 'left'; pl.face = 'right';
    yield { say: TEXT2.strafe };
    Game.found('strafe');
    L2.walkPath(R, [[250, 600], [300, 662], [640, 660]], 120, () => { R.hidden = true; });
  }

  // ---- Hermann shares his Schnitzelbrötchen and his Mexikostange with Leon
  function hermannTalk(n) {
    const s = Game.state;
    if (s.busy) return;
    if (s.hermannShared) return say(TEXT2.hermannAgain);
    say(TEXT2.hermann, () => { s.hermannShared = true; Sound.success(); Game.found('hermann'); });
  }
  function drawHermannFood(ctx, n, shared) {
    const p = new Pix(ctx), x = Math.round(n.x), y = Math.round(n.y), half = shared ? 0.5 : 1;
    // the Schnitzelbrötchen in one hand
    const bw = Math.round(12 * half) + 2;
    p.rect(x - 15, y - 26, bw, 3, '#d8a050').rect(x - 15, y - 23, bw + 1, 2, '#b8762a').rect(x - 15, y - 21, bw, 1, '#6aa84f').rect(x - 15, y - 20, bw, 3, '#d8a050').rect(x - 15, y - 26, bw, 1, '#f0c070');
    // the Mexikostange in the other hand: a long roll with peppers and cheese on top
    const sh = Math.round(22 * half) + 4;
    p.rect(x + 9, y - 18 - sh, 4, sh, '#c88a3a').rect(x + 9, y - 18 - sh, 1, sh, '#e8b060');
    for (let k = 2; k < sh - 1; k += 3) p.dot(x + 10 + (k % 2), y - 18 - sh + k, k % 6 < 3 ? '#d8332a' : '#f2d040');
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
    const away = [[548, 1004], [520, 1022], [572, 1038]];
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
      j.hidden = false; j.auto = null; j.behave = null; j.x = DOORS[0][0] + 26; j.y = DOORS[0][1] - 22; j.face = 'left';
      clearYard(sc);
      Game.later(2.2, () => Game.queue(TEXT2.gong));
    });
  }
  // after the gong the schoolyard is empty in no time: everybody runs to the doors and is gone
  function clearYard(sc) {
    const s = Game.state;
    s.clearT = 0; s.ttBall = null;
    const people = [...sc.crowd, ...sc.walkers, ...sc.shooters, ...sc.friends, ...sc.boys, sc.kavita, ...sc.kf, sc.lara, sc.matthias, sc.hermann];
    for (const n of people) {
      if (n.hidden) continue;
      n.behave = null; n.pose = null; n.ball = null; n.shootT = 1e9; n.talk = null; n.marker = null;
      const [dx, dy] = DOORS[n.x < 540 ? 0 : 1], pts = [];
      if (n.y < 726) pts.push([690 + (Math.random() - 0.5) * 90, 740 + Math.random() * 30]);   // through the gap in the fence
      pts.push([dx + (Math.random() - 0.5) * 50, dy - 6]);
      L2.walkPath(n, pts, 190 + Math.random() * 70, () => { n.hidden = true; });
    }
    sc.leaving = people;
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
        b.x = lerp(sh.x, sh.hoop[0], u); b.y = lerp(sh.y, sh.hoop[1] + 2, u); b.z = lerp(40, 58, u) + Math.sin(Math.PI * u) * 44;
        if (b.t > 0.25) sh.pose = null;
        if (u >= 1) { if (Math.random() < 0.5) w.puff(sh.hoop[0], sh.hoop[1] - 76, 'text', { text: 'KORB!', vy: -10, life: 0.8, col: '#ffd23f' }); sh.ball = null; sh.shootT = 2 + Math.random() * 3; }
      }
    }
    // the ping pong boys play among themselves until Leon joins
    if (!Game.has('rundlauf') && !s.rund && !s.match && !s.gongDone) {
      s.ttT = (s.ttT || 0) + dt;
      const u = (s.ttT % 1.6) / 0.8, dir = u < 1 ? 1 : -1, v = u < 1 ? u : u - 1;
      const a = dir > 0 ? [TT.x, TT.y0 - 14] : [TT.x, TT.y1 + 16], b = dir > 0 ? [TT.x, TT.y1 + 16] : [TT.x, TT.y0 - 14];
      s.ttBall = { x: lerp(a[0], b[0], v) + Math.sin(s.ttT * 3) * 6, y: lerp(a[1], b[1], v), z: 10 + Math.sin(Math.PI * v) * 14 };
    } else s.ttBall = null;
    if (!s.ballFetched && s.flyBall && s.flyBall.z >= GYM.H - 1) s.flyBall.onRoof = true;
    // after the gong: whoever is out of sight is already inside
    if (sc.leaving) {
      s.clearT += dt;
      for (const n of sc.leaving) {
        if (n.hidden) continue;
        const sx = n.x - w.cam.x, sy = n.y - w.cam.y;
        if (s.clearT > 4.5 || sx < -30 || sx > W + 30 || sy < -10 || sy > H + 70) { n.hidden = true; n.auto = null; }
      }
    }
    // jonah marker for the end
    if (s.gongDone && !s.ended && Game.mode === 'play' && Math.hypot(pl.x - DOORS[0][0], pl.y - DOORS[0][1]) < 80) Game.runScript(endScript());
  }

  // ================================================================== close-ups (board, tally list)
  function drawTafel(ctx, G) {
    const o = G.overlay, pop = Math.min(1, o.t * 4), r = rng(2011);
    ctx.fillStyle = 'rgba(18,12,8,0.6)'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pop;
    const x = 54, y = 34, w = 540, h = 280;
    ctx.fillStyle = '#7d868c'; ctx.fillRect(x - 10, y - 10, w + 20, h + 26);
    ctx.fillStyle = '#2e5a44'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i < 9; i++) ctx.fillRect(x + r() * w, y + r() * h, 60 + r() * 120, 14 + r() * 30);   // wiped smudges
    ctx.fillStyle = '#9aa3a9'; ctx.fillRect(x - 10, y + h + 6, w + 20, 6);
    ctx.fillStyle = '#f4f4f0'; ctx.fillRect(x + 60, y + h + 2, 18, 5); ctx.fillStyle = '#e8c44a'; ctx.fillRect(x + 90, y + h + 2, 14, 5);
    const chalk = '#eef2ee', line = (pts, wdt = 2.2, col = chalk) => G.crayon(ctx, r, col, wdt, pts);
    // the maths from the last lesson
    G.text(ctx, 'Mathe:  3x + 7 = 22', x + 24, y + 40, 20, chalk, 'left', 400, FONT_HAND);
    G.text(ctx, '3x = 15', x + 92, y + 70, 20, chalk, 'left', 400, FONT_HAND);
    G.text(ctx, 'x = 5', x + 104, y + 100, 20, chalk, 'left', 400, FONT_HAND);
    line([[x + 100, y + 108], [x + 160, y + 106]], 1.6); line([[x + 100, y + 112], [x + 160, y + 110]], 1.6);
    G.text(ctx, 'HA: S. 112 Nr. 4 a–c', x + 24, y + 140, 16, '#f2e6a0', 'left', 400, FONT_HAND);
    G.text(ctx, 'Bayern Meister!!', x + w - 150, y + h - 18, 17, '#f0c0c8', 'left', 400, FONT_HAND);
    // the cool S
    const S = (sx, sy, k) => {
      const P = (a, b) => [sx + a * k, sy + b * k];
      for (const cx of [0, 1, 2]) { line([P(cx, 1), P(cx, 2.2)]); line([P(cx, 2.9), P(cx, 4.1)]); }
      line([P(0, 1), P(1, 0), P(2, 1)]); line([P(0, 4.1), P(1, 5.1), P(2, 4.1)]);
      line([P(0, 2.2), P(1, 2.9)]); line([P(1, 2.2), P(2, 2.9)]);
      line([P(2, 2.2), P(1.5, 2.55)]); line([P(0, 2.9), P(0.5, 2.55)]);
    };
    S(x + 300, y + 28, 22);
    // and the classic doodle somebody added next to it
    const dx = x + 420, dy = y + 50;
    line([[dx, dy + 8], [dx, dy + 74]]); line([[dx + 22, dy + 8], [dx + 22, dy + 74]]);
    ctx.strokeStyle = chalk; ctx.lineWidth = 2.2; ctx.globalAlpha = 0.85 * pop;
    ctx.beginPath(); ctx.arc(dx + 11, dy + 8, 11, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dx + 11, dy); ctx.lineTo(dx + 11, dy + 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(dx - 3, dy + 84, 12, Math.PI * 1.3, Math.PI * 3.05); ctx.stroke();
    ctx.beginPath(); ctx.arc(dx + 25, dy + 84, 12, Math.PI * 1.95, Math.PI * 3.7); ctx.stroke();
    ctx.globalAlpha = pop;
    ctx.restore();
    if (o.t > 0.5 && Math.floor(G.t * 2) % 2 === 0) G.text(ctx, 'ENTER: weiter', W - 14, H - 8, 12, '#fff6dc', 'right', 600);
  }
  function drawListe(ctx, G) {
    G.paperSheet(ctx, -0.02, (x, y, w, h) => {
      for (let ly = y + 68; ly < y + h - 8; ly += 30) { ctx.fillStyle = '#d8e4f2'; ctx.fillRect(x + 12, ly + 30, w - 24, 1); }
      ctx.fillStyle = '#f0a0a0'; ctx.fillRect(x + 150, y, 1, h);
      G.text(ctx, 'Hausaufgaben vergessen', x + w / 2, y + 40, 26, '#24408e', 'center', 400, FONT_HAND);
      const r = rng(77);
      TEXT2.strichliste.forEach(([name, n], i) => {
        const ly = y + 92 + i * 30;
        G.text(ctx, name, x + 24, ly, 20, '#24408e', 'left', 400, FONT_HAND);
        if (n < 0) { G.text(ctx, '–1', x + 168, ly, 22, '#c8302a', 'left', 400, FONT_HAND); return; }
        for (let k = 0; k < n; k++) {
          const g = Math.floor(k / 5), j = k % 5, bx = x + 168 + g * 46 + j * 7;
          if (j < 4) G.crayon(ctx, r, '#2a2a40', 2, [[bx, ly - 16], [bx + 1, ly + 2]]);
          else G.crayon(ctx, r, '#2a2a40', 2, [[bx - 32, ly - 12], [bx - 1, ly - 2]]);
        }
      });
    });
  }

  function matchGrade(s) {
    const r = s.matchRanks;
    if (!r || !r.length) return '–';
    const avg = r.reduce((a, b) => a + b, 0) / r.length, early = s.matchEarly ? ', einmal zu früh' : '';
    return (avg <= 1.7 ? 'sehr gut (immer ganz vorne)' : avg <= 3.5 ? 'gut (meistens vorne dabei)' : 'ausreichend (oft nur noch Rauch)') + early;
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
      Game.goto('klasse2', { x: COIN.x - 4, y: COIN.y + 48, face: 'up' }, true);
      Game.runScript(introScript());
    },
    portraits(res) { return { leon: res.leon2P, jonah: res.jonah2P, matthias: res.matthiasP, kavita: res.kavitaP }; },
    drawOverlay(ctx, G, kind) {
      if (kind === 'tafel') drawTafel(ctx, G);
      else if (kind === 'liste') drawListe(ctx, G);
    },
    lookOf(who) { return L2.LOOKS[who] || null; },
    grades() {
      const s = Game.state, k = s.kneeScore || 0, c = s.caught || 0;
      const route = s.route === 'treppe' ? 'enges Treppenhaus' : 'große Treppe';
      return [
        ['Münz Münz', !s.coinLosses ? 'sehr gut (Knöchel heil)' : s.coinLosses === 1 ? 'gut (ein roter Knöchel)' : 'ausreichend (rote Knöchel)'],
        ['Tischrennen', s.raceTime ? `gut (${s.raceTime.toFixed(1).replace('.', ',')} Sekunden)` : '–'],
        ['Flucht vor den Lehrern', `${!c ? 'sehr gut (unentdeckt)' : c <= 2 ? `gut (${c}× erwischt)` : `befriedigend (${c}× erwischt)`}, ${route}`],
        ['Im Takt bleiben', `${k >= 13 ? 'sehr gut' : k >= 9 ? 'gut' : k >= 5 ? 'befriedigend' : 'mangelhaft'} (${k} von 16)`],
        ['Streichholz-Runde', matchGrade(s)],
        ['Rundlauf', s.rundPlace === 1 ? 'sehr gut (Sieger!)' : s.rundPlace === 2 ? 'gut (Finale)' : 'befriedigend (früh raus)'],
        ['Weitwurf', 'sehr gut (Turnhallendach)'],
        ['Klettern', Game.has('dach') ? 'gut (Ball zurückgeholt)' : '–'],
        ['Betragen', Game.has('strafe') ? 'mangelhaft (Turnhallendach)' : 'gut'],
        ['Erster Eindruck bei Kavita', Game.has('kavita') ? 'ungenügend (autsch)' : '–'],
      ];
    },
  };
  window.LEVEL2 = LEVEL2_;
})();
