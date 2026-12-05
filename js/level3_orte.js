'use strict';
// Level 3 – Universität Duisburg-Essen, part 3: Baguette-Laden, Seminarraum (GET-Klausur), Leons Zimmer (Master
// im Lockdown), Absolventenfeier, Reaktorhalle (PhD) and das Unbekannte; plus the close-up of the mechanics board
// and the two reactor schematics for the assignment game.

(() => {
  const st = () => Game.state;
  const Z = (...a) => L3.Z(...a);
  const floorTiles = (p, x0, y0, w, h, a, b, s = 16) => {
    for (let y = y0; y < y0 + h; y += s) for (let x = x0; x < x0 + w; x += s) p.rect(x, y, s, s, ((x - x0) / s + (y - y0) / s) % 2 ? a : b);
  };
  const walls = (solids, w, h, top) => solids.push({ x: 0, y: 0, w, h: top }, { x: 0, y: 0, w: 12, h }, { x: w - 12, y: 0, w: 12, h });
  const stool = () => outlined(12, 14, p => { p.ellipse(6, 3, 5, 3, '#c8463a').rect(5, 5, 2, 8, '#7a7e86').rect(2, 12, 8, 2, '#7a7e86'); });

  // ================================================================== BAGUETTE-LADEN
  // Counter straight across from the door, the ingredients behind glass left of the till.
  const BG = L3.BG = { w: 520, h: 380, FL: 80, cy: 128, door: [260, 360], behind: 112, tables: [[130, 268], [392, 268]] };

  function drawBaguetteBg(p) {
    const { w, h, FL } = BG;
    floorTiles(p, 0, FL, w, h - FL, '#c8865a', '#b8784e');
    p.rect(0, FL, w, 3, 'rgba(40,30,20,0.25)');
    p.rect(0, FL, w, 52, 'rgba(60,40,30,0.12)');       // the floor behind the counter
    p.rect(0, 0, w, FL, '#f2e2c4').rect(0, 0, w, 5, '#9a7a5a').rect(0, FL - 5, w, 5, '#c8a882');
    // the menu board
    p.rect(150, 8, 230, 60, '#3a2a22').rect(153, 11, 224, 54, '#2a2a2a');
    p.text('BAGUETTE', 230, 15, '#ffd23f', 2);
    const menu = [['HÄHNCHEN', '3,50'], ['THUNFISCH', '3,50'], ['SALAMI', '3,50'], ['REMOULADE', 'JA!']];
    menu.forEach(([a, b], i) => { p.text(a, 168, 32 + i * 8, '#f4f4f0'); p.text(b, 352 - textWidth(b), 32 + i * 8, i === 3 ? '#ff9a8a' : '#f4f4f0'); });
    // drinks fridge and a coffee machine
    p.rect(24, 10, 52, 70, '#d8dcdc').rect(28, 14, 44, 58, '#9ad0e8');
    for (let y = 18; y < 70; y += 14) for (let x = 31; x < 70; x += 7) p.rect(x, y, 4, 10, ['#e83a2a', '#3a9a3a', '#f2c230', '#2a6ac8'][(x + y) % 4]);
    p.rect(420, 30, 40, 40, '#3a3a40').rect(426, 36, 28, 12, '#5a5a62').rect(434, 56, 12, 10, '#f4f4f0');
    // walls, door at the bottom
    p.rect(0, 0, 12, h, '#e2cfac').rect(w - 12, 0, 12, h, '#e2cfac');
    p.rect(0, h - 12, w, 12, '#e2cfac').rect(0, h - 12, w, 2, '#f2e2c4').rect(236, h - 12, 48, 12, '#6a5a4a');
  }
  function counterSprite() {
    return outlined(380, 58, p => {
      p.rect(0, 18, 380, 12, '#e8e0d0').rect(0, 18, 380, 2, '#fbf6ea');
      p.rect(0, 30, 380, 28, '#8a5a32').rect(0, 30, 380, 2, '#6a4224');
      for (let x = 30; x < 380; x += 60) p.rect(x, 34, 40, 20, '#9a6a3a');
      // the glass display with the ingredients (left of the till)
      p.rect(52, 0, 190, 22, '#cfe6ee').rect(52, 0, 190, 2, '#ffffff');
      const cols = ['#d8a060', '#c8a8a0', '#c8483a', '#f2d040', '#fff4c0', '#5ab84a', '#e8402a', '#7ac85a', '#e8d8f0', '#f8d820', '#f4ecc8'];
      cols.forEach((c, i) => p.rect(56 + i * 17, 8, 14, 10, c).rect(56 + i * 17, 8, 14, 1, shade(c, 0.3)));
      // the till
      p.rect(266, 6, 26, 14, '#5a5a62').rect(270, 2, 18, 6, '#3a3a40').rect(272, 3, 14, 3, '#7ae08a');
    });
  }
  function bistroTable() {
    return outlined(40, 34, p => { p.ellipse(20, 8, 19, 8, '#e8e4dc').ellipse(20, 7, 17, 6, '#f6f2ea').rect(18, 14, 4, 16, '#7a7e86').rect(10, 30, 20, 3, '#7a7e86'); });
  }
  L3.BAGUETTE = outlined(22, 8, p => { p.ellipse(11, 4, 10, 3, '#d89848').rect(3, 2, 16, 2, '#f4ecc8').rect(5, 1, 3, 1, '#5ab84a').rect(12, 1, 3, 1, '#c8483a'); });

  function buildBaguette(res) {
    const bg = sprite(BG.w, BG.h, p => drawBaguetteBg(p));
    const props = [], solids = [], zones = [];
    walls(solids, BG.w, BG.h, BG.FL + 4);
    solids.push({ x: 0, y: BG.h - 12, w: 236, h: 12 }, { x: 284, y: BG.h - 12, w: BG.w - 284, h: 12 });
    props.push(prop(counterSprite(), 69, BG.cy - 28, BG.cy + 30));
    solids.push({ x: 70, y: BG.cy + 4, w: 380, h: 24 });
    for (const [x, y] of BG.tables) {
      props.push(prop(bistroTable(), x - 20, y - 20, y + 12)); solids.push({ cx: x, cy: y - 10, r: 14, sy: 2 });
      for (const [sx, sy] of [[-26, 0], [26, 0]]) props.push(prop(stool(), x + sx - 6, y + sy - 12, y + sy));
    }
    Z(zones, 'tresen', 120, BG.cy + 28, 200, 14, 220, BG.cy - 40, () => say(TEXT3.tresen), { when: () => !st().shift });
    Z(zones, 'kuehlschrank', 24, BG.FL, 52, 14, 50, 40, () => say([['leon', 'Cola, Fanta, Ayran. Alles da.']]));
    const chefin = L3.adult('chefin', L3.LOOKS.chefin, { x: 300, y: BG.behind, face: 'down', solid: 0 });
    const kollegin = L3.adult('kollegin', L3.LOOKS.kollegin, { x: 200, y: BG.behind, face: 'down', solid: 0 });
    const jonah = L3.person('jonah', res.jonah3b, { x: 230, y: BG.h - 40, face: 'up', solid: 0 });
    const kadir = L3.person('kadir', res.kadir, { x: 290, y: BG.h - 40, face: 'up', solid: 0 });
    const tom = L3.person('tom', res.tom, { x: 320, y: BG.h - 30, face: 'up', solid: 0 });
    const sc = L3.scene({
      id: 'baguette', title: 'Baguette-Laden', w: BG.w, h: BG.h, bg, props, solids, zones, npcs: [chefin, kollegin, jonah, kadir, tom],
      music: 'baguette', outside: '#2a1e16', chefin, kollegin, jonah, kadir, tom,
      onEnter() { World.camFocus = null; },
      update(dt, w) {
        if (st().smoking && Math.random() < dt * 6) for (const n of [chefin, kollegin]) w.puff(n.x + 6, n.y - 58, 'dust', { vx: (Math.random() - 0.5) * 8, vy: -16, life: 1.6 });
      },
      extraObjs(objs) {
        if (!st().eating) return;
        for (const [x, y] of BG.tables.slice(1)) objs.push({ sort: y + 13, draw: ctx => { ctx.drawImage(L3.BAGUETTE, x - 18, y - 22); ctx.drawImage(L3.BAGUETTE, x - 2, y - 17); } });
      },
    });
    return sc;
  }

  // ================================================================== SEMINARRAUM (GET-1-Klausur)
  const SR = L3.SR = { w: 600, h: 400, FL: 96, cols: [70, 170, 270, 370, 470], rows: [170, 240, 310], door: { y0: 250, y1: 310 }, aufsicht: [300, 140] };
  // desks of our four: [col, row]
  SR.seats = { leon: [2, 2], jonah: [4, 1], kadir: [0, 1], tom: [3, 0] };
  SR.seatPos = (c, r) => [SR.cols[c] + 20, SR.rows[r] + 34];

  function drawSeminarBg(p) {
    const r = rng(47), { w, h, FL } = SR;
    p.rect(0, FL, w, h - FL, '#7a8290');
    for (let i = 0; i < 3000; i++) p.dot(r() * w, FL + r() * (h - FL), r() < 0.5 ? '#828a98' : '#727a88');
    p.rect(0, FL, w, 3, 'rgba(40,40,30,0.25)');
    p.rect(0, 0, w, FL, '#ecebe6').rect(0, 0, w, 5, '#9a988e').rect(0, FL - 5, w, 5, '#c8c6bc');
    // whiteboard
    p.rect(150, 12, 300, 72, '#9aa3a9').rect(153, 15, 294, 66, '#fbfbf8');
    p.text('KLAUSUR: GRUNDLAGEN DER', 166, 22, '#2a4aa8').text('ELEKTROTECHNIK 1', 166, 30, '#2a4aa8');
    p.text('BEARBEITUNGSZEIT: 120 MIN', 166, 44, '#2a2a3a').text('HILFSMITTEL: KEINE', 166, 52, '#2a2a3a');
    p.text('VIEL ERFOLG!', 166, 66, '#c8302a');
    // clock, windows
    p.ellipse(520, 40, 12, 12, '#3a3a40').ellipse(520, 40, 10, 10, '#fbf7ea').line(520, 40, 520, 32, '#2b1b16').line(520, 40, 526, 42, '#2b1b16');
    p.rect(30, 16, 90, 56, '#a8d8f0').rect(30, 42, 90, 2, '#ffffff').rect(74, 16, 2, 56, '#ffffff');
    p.rect(0, 0, 12, h, '#dcdad2').rect(10, 0, 2, h, '#f4f2ea').rect(w - 12, 0, 12, h, '#dcdad2');
    p.rect(0, h - 12, w, 12, '#dcdad2').rect(0, h - 12, w, 2, '#f4f2ea');
    // the door in the left wall
    const { y0, y1 } = SR.door;
    p.rect(0, y0 - 4, 12, y1 - y0 + 8, '#7d868c').rect(2, y0, 8, y1 - y0, '#a8743e').rect(3, (y0 + y1) / 2, 2, 6, '#cfd5d9');
  }
  const examDesk = outlined(40, 26, p => { p.rect(0, 0, 40, 14, '#d8c8a8').rect(0, 0, 40, 2, '#ece0c4').rect(0, 14, 40, 3, '#a8946e').rect(2, 17, 2, 9, '#6a6e74').rect(36, 17, 2, 9, '#6a6e74').rect(12, 3, 14, 9, '#fdfbf3'); });
  const examChair = outlined(16, 18, p => { p.rect(1, 0, 14, 8, '#3a4a6a').rect(1, 0, 14, 2, '#5a6a8a').rect(2, 8, 2, 10, '#6a6e74').rect(12, 8, 2, 10, '#6a6e74'); });

  function buildSeminar(res) {
    const bg = sprite(SR.w, SR.h, p => drawSeminarBg(p));
    const props = [], solids = [], zones = [], npcs = [];
    walls(solids, SR.w, SR.h, SR.FL + 4); solids.push({ x: 0, y: SR.h - 12, w: SR.w, h: 12 });
    props.push(prop(outlined(100, 30, p => { p.rect(0, 0, 100, 16, '#c8a070').rect(0, 0, 100, 2, '#e0b77e').rect(0, 16, 100, 12, '#a8784a').rect(60, 3, 24, 10, '#fdfbf3'); }), 250, 100, 128));
    solids.push({ x: 250, y: 108, w: 100, h: 20 });
    const taken = Object.values(SR.seats).map(([c, r]) => c + ',' + r), rr = rng(4711);
    SR.rows.forEach((y, ri) => SR.cols.forEach((x, ci) => {
      props.push(prop(examDesk, x - 1, y - 1, y + 16)); solids.push({ x, y: y + 4, w: 40, h: 14 });
      props.push(prop(examChair, x + 11, y + 26, y + 44));
      if (!taken.includes(ci + ',' + ri) && rr() < 0.6) npcs.push(L3.extra(L3.randomAdult(rr), x + 20, y + 34, 'up'));
    }));
    const aufsicht = L3.adult('aufsicht', L3.LOOKS.aufsicht, { x: SR.aufsicht[0], y: SR.aufsicht[1], face: 'down', talk: () => say(TEXT3.aufsichtAfter) });
    const put = (id, sheet) => { const [x, y] = SR.seatPos(...SR.seats[id]); return L3.person(id, sheet, { x, y, face: 'up', solid: 0 }); };
    const jonah = put('jonah', res.jonah3b), kadir = put('kadir', res.kadir), tom = put('tom', res.tom);
    npcs.push(aufsicht, jonah, kadir, tom);
    Z(zones, 'tuer', 12, SR.door.y0, 22, SR.door.y1 - SR.door.y0, 22, SR.door.y0 - 10, () => L3.onExitSeminar(), { marker: () => !!st().examDone, when: () => !!st().examDone });
    Z(zones, 'tafel4', 150, SR.FL, 300, 14, 300, 50, () => say([['leon', 'Hilfsmittel: keine. Nicht mal Remoulade.']]));
    return L3.scene({
      id: 'seminar', title: 'Seminarraum · GET-1-Klausur', w: SR.w, h: SR.h, bg, props, solids, zones, npcs,
      music: 'klausur', aufsicht, jonah, kadir, tom,
      onEnter() { World.camFocus = null; },
    });
  }

  // ================================================================== LEONS ZIMMER (Master, 2020)
  const ZH = L3.ZH = { w: 480, h: 340, FL: 90, screen: [203, 56, 64, 40], chair: [235, 172], door: [70, 328] };

  function drawZimmerBg(p) {
    const r = rng(2020), { w, h, FL } = ZH;
    p.rect(0, FL, w, h - FL, '#b88a5a');
    for (let y = FL; y < h; y += 10) { p.rect(0, y, w, 1, '#a07448'); for (let x = (y / 10 % 3) * 40; x < w; x += 120) p.rect(x, y, 1, 10, '#a07448'); }
    p.rect(0, FL, w, 3, 'rgba(40,30,20,0.25)');
    // wallpaper
    p.rect(0, 0, w, FL, '#d8e4c8');
    for (let y = 8; y < FL - 6; y += 12) for (let x = (y / 12 % 2) * 8; x < w; x += 16) p.rect(x, y, 2, 2, '#c4d4b0');
    p.rect(0, 0, w, 5, '#8a9a7a').rect(0, FL - 5, w, 5, '#c0cca8');
    // the window: blue sky, an empty street
    p.rect(330, 10, 100, 64, '#f4f4f0').rect(334, 14, 92, 56, '#9ad0f0').rect(334, 54, 92, 16, '#8a8e94').rect(334, 60, 92, 1, '#f4f4f0');
    p.rect(379, 14, 2, 56, '#f4f4f0');
    p.ellipse(356, 28, 9, 4, '#ffffff').ellipse(404, 22, 7, 3, '#ffffff');
    // calendar
    p.rect(100, 16, 40, 48, '#fdfbf3').rect(100, 16, 40, 10, '#c8302a').text('2020', 106, 18, '#ffffff');
    for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) p.rect(104 + x * 6, 30 + y * 8, 4, 5, (x + y * 6) % 7 === 3 ? '#c8302a' : '#c8c4bc');
    p.rect(0, 0, 12, h, '#c4d0b4').rect(w - 12, 0, 12, h, '#c4d0b4').rect(0, h - 12, w, 12, '#c4d0b4').rect(0, h - 12, w, 2, '#d8e4c8');
    p.rect(46, h - 12, 48, 12, '#6a5a4a');
    for (let i = 0; i < 60; i++) p.dot(14 + r() * (w - 28), FL + 6 + r() * (h - FL - 20), '#a87e50');
  }
  const deskZ = outlined(130, 34, p => { p.rect(0, 0, 130, 20, '#c89a62').rect(0, 0, 130, 2, '#e0b77e').rect(0, 20, 130, 12, '#a8784a').rect(4, 20, 4, 14, '#8a5a34').rect(122, 20, 4, 14, '#8a5a34'); p.rect(8, 4, 12, 10, '#f4f4f0').rect(104, 6, 14, 6, '#3a6a9a'); });
  const bedZ = outlined(96, 120, p => { p.rect(0, 0, 96, 120, '#7a5a3a').rect(4, 4, 88, 112, '#e8e8f0').rect(10, 8, 76, 22, '#ffffff').rect(4, 40, 88, 76, '#5a7ab0').rect(4, 40, 88, 3, '#7a9ad0'); });
  const toiletPaper = outlined(70, 70, p => {
    for (let row = 0; row < 6; row++) for (let k = 0; k <= row; k++) {
      const x = 35 - row * 5.5 + k * 11, y = 8 + row * 10;
      p.ellipse(Math.round(x), y + 4, 5, 5, '#f4f4f0').ellipse(Math.round(x), y + 4, 2, 2, '#c8c0b0');
    }
  });
  const sourdough = outlined(40, 40, p => {
    p.rect(0, 22, 40, 18, '#a8784a').rect(0, 22, 40, 2, '#c89a62');
    p.rect(8, 2, 16, 22, '#dfe8ee').rect(10, 8, 12, 14, '#f0e6c8').rect(8, 2, 16, 2, '#c8302a').dot(14, 10, '#d8c8a0').dot(18, 14, '#d8c8a0');
    p.ellipse(32, 18, 6, 4, '#c88a4a');
  });

  function buildZimmer(res) {
    const bg = sprite(ZH.w, ZH.h, p => drawZimmerBg(p));
    const props = [], solids = [], zones = [];
    walls(solids, ZH.w, ZH.h, ZH.FL + 4);
    solids.push({ x: 0, y: ZH.h - 12, w: 46, h: 12 }, { x: 94, y: ZH.h - 12, w: ZH.w - 94, h: 12 });
    props.push(prop(deskZ, 169, 91, 124)); solids.push({ x: 170, y: 96, w: 130, h: 28 });
    props.push(prop(bedZ, 368, 150, 270)); solids.push({ x: 368, y: 150, w: 96, h: 120 });
    props.push(prop(toiletPaper, 18, 96, 166)); solids.push({ x: 20, y: 130, w: 66, h: 36 });
    props.push(prop(sourdough, 120, 250, 290)); solids.push({ x: 120, y: 272, w: 40, h: 18 });
    Z(zones, 'laptop', 190, 124, 90, 20, 235, 46, () => say(TEXT3.laptop));
    Z(zones, 'klopapier', 18, 166, 70, 16, 52, 90, () => say(TEXT3.klopapier));
    Z(zones, 'sauerteig', 116, 290, 48, 16, 140, 240, () => say(TEXT3.sauerteig));
    Z(zones, 'fenster', 330, ZH.FL, 100, 14, 380, 40, () => say(TEXT3.fenster));
    Z(zones, 'kalender', 96, ZH.FL, 48, 14, 120, 20, () => say(TEXT3.kalender));
    Z(zones, 'tuer', 46, ZH.h - 26, 48, 18, 70, ZH.h - 60, () => L3.onExitZimmer(), { marker: () => !!st().homeIntro, when: () => !!st().homeIntro });
    const sc = L3.scene({
      id: 'zuhause', title: 'Zuhause · Master 2020', w: ZH.w, h: ZH.h, bg, props, solids, zones, npcs: [],
      music: 'zuhause', screenImg: null,
      onEnter() { World.camFocus = null; },
      extraObjs(objs) {
        objs.push({ sort: 125, draw: ctx => {
          const [x, y, w, h] = ZH.screen, p = new Pix(ctx);
          p.rect(x - 6, y + h + 1, w + 12, 6, '#3a3e48').rect(x - 6, y + h + 1, w + 12, 1, '#6a6e78');
          p.rect(x - 2, y - 2, w + 4, h + 4, '#22262e');
          if (sc.screenImg && !L3.fx.zoom) ctx.drawImage(sc.screenImg, x, y, w, h);
          else if (!L3.fx.zoom) p.rect(x, y, w, h, '#101418');
          if (sc.screenImg && !L3.fx.zoom) p.rect(x + w - 14, y + h - 10, 12, 8, '#2a2a30').text('J', x + w - 10, y + h - 9, '#8a8a96');
        } });
      },
    });
    ZH.rect = () => [ZH.screen[0] - World.cam.x, ZH.screen[1] - World.cam.y, ZH.screen[2], ZH.screen[3]];
    return sc;
  }

  // ================================================================== ABSOLVENTENFEIER (2022)
  const AB = L3.AB = { w: 648, h: 380, FL: 110, leon: [292, 226], jonah: [348, 226] };
  function drawFeierBg(p) {
    const r = rng(2022), { w, h, FL } = AB;
    p.rect(0, FL, w, h - FL, '#c8945e');
    for (let y = FL; y < h; y += 8) for (let x = (y / 8 % 2) * 12; x < w; x += 24) p.rect(x, y, 12, 8, '#bc8854').rect(x, y, 12, 1, '#a87a48');
    p.rect(0, FL, w, 3, 'rgba(40,30,20,0.3)');
    // wood panelling
    for (let x = 0; x < w; x += 12) p.rect(x, 0, 12, FL, ['#8a5a32', '#7a4a28', '#946238'][(x / 12) % 3]).rect(x, 0, 1, FL, '#5a3a20');
    p.rect(0, 0, w, 6, '#4a2a18').rect(0, FL - 8, w, 8, '#5a3a20').rect(0, FL - 8, w, 1, '#8a5a32');
    // banner
    p.rect(160, 14, 328, 24, '#7a1f2e').rect(162, 16, 324, 20, '#8e2a3a');
    p.text('ABSOLVENTENFEIER 2022', 324 - textWidth('ABSOLVENTENFEIER 2022', 2) / 2, 19, '#ffffff', 2);
    p.rect(60, 46, 64, 40, '#e8e0cc').text('UDE', 80, 52, '#2a6aa8', 2).rect(70, 70, 44, 2, '#2a6aa8');
    p.rect(0, 0, 12, h, '#6a4224').rect(w - 12, 0, 12, h, '#6a4224').rect(0, h - 12, w, 12, '#6a4224');
    for (let i = 0; i < 40; i++) p.dot(14 + r() * (w - 28), FL + 4 + r() * (h - FL - 20), '#d8a46e');
  }
  const flowerPot = outlined(34, 46, p => {
    p.rect(8, 30, 18, 16, '#c8b89a').rect(8, 30, 18, 2, '#e0d4bc');
    const cols = ['#e8304a', '#f2c230', '#f08ad0', '#ffffff', '#e8604a'];
    for (let i = 0; i < 14; i++) p.ellipse(4 + (i * 7) % 26, 6 + Math.floor(i / 4) * 7, 4, 4, i % 3 ? '#4f8a35' : cols[i % 5]);
    for (let i = 0; i < 8; i++) p.ellipse(6 + (i * 5) % 24, 4 + (i % 3) * 6, 3, 3, cols[i % 5]);
  });
  L3.BOUQUET = outlined(12, 18, p => {
    p.poly([[2, 8], [10, 8], [7, 18], [5, 18]], '#f4f0e8');
    for (const [x, y, c] of [[3, 3, '#e8304a'], [8, 2, '#f2c230'], [6, 6, '#f08ad0'], [2, 7, '#ffffff'], [10, 6, '#e8304a']]) p.ellipse(x, y, 2, 2, c);
    p.rect(5, 8, 2, 4, '#4f8a35');
  });
  const lecternF = outlined(40, 52, p => { p.rect(0, 0, 40, 10, '#7a4a28').rect(0, 0, 40, 2, '#9a6a3a').rect(4, 10, 32, 40, '#6a3a20').rect(12, 20, 16, 12, '#e8e0cc').text('UDE', 15, 24, '#2a6aa8'); });

  function buildFeier(res) {
    const bg = sprite(AB.w, AB.h, p => drawFeierBg(p));
    const props = [], solids = [], zones = [], npcs = [];
    walls(solids, AB.w, AB.h, AB.FL + 4); solids.push({ x: 0, y: AB.h - 12, w: AB.w, h: 12 });
    props.push(prop(lecternF, 140, 100, 152)); solids.push({ x: 140, y: 130, w: 40, h: 22 });
    for (const x of [40, 560]) { props.push(prop(flowerPot, x, 96, 142)); solids.push({ x: x + 6, y: 126, w: 22, h: 16 }); }
    // the audience
    const r = rng(2023);
    for (const y of [296, 336]) for (let x = 60; x < 600; x += 34) {
      if (x > 290 && x < 360) continue;
      if (r() < 0.75) npcs.push(L3.extra(L3.randomAdult(r), x, y, 'up'));
    }
    const leonG = L3.gown(res.leon3m, 24), jonahG = L3.gown(res.jonah3m, 23);
    res.leon3g = leonG; res.jonah3g = jonahG;
    const jonah = L3.person('jonah', jonahG, { x: AB.jonah[0], y: AB.jonah[1], face: 'down', solid: 0 });
    const kavita = L3.person('kavita', res.kavita3, { x: AB.w + 30, y: 236, face: 'left', solid: 0 });
    const lisa = L3.person('lisa', res.lisa, { x: AB.w + 60, y: 214, face: 'left', solid: 0 });
    npcs.push(jonah, kavita, lisa);
    return L3.scene({
      id: 'abschluss', title: 'Absolventenfeier', w: AB.w, h: AB.h, bg, props, solids, zones, npcs,
      music: 'feier', jonah, kavita, lisa,
      onEnter() { World.camFocus = null; },
      extraObjs(objs) {
        if (!st().flowers) return;
        const pl = World.player;
        objs.push({ sort: pl.y + 1, draw: ctx => ctx.drawImage(L3.BOUQUET, Math.round(pl.x + 4), Math.round(pl.y - 34)) });
        objs.push({ sort: jonah.y + 1, draw: ctx => ctx.drawImage(L3.BOUQUET, Math.round(jonah.x - 16), Math.round(jonah.y - 34)) });
      },
    });
  }

  // ================================================================== REAKTORHALLE (PhD)
  const RK = L3.RK = { w: 960, h: 560, FL: 110, fsp: [190, 300], arc: [770, 300], giant: [480, 250], start: [470, 500] };
  function drawHalleBg(p) {
    const r = rng(1822), { w, h, FL } = RK;
    p.rect(0, FL, w, h - FL, '#8c8e8a');
    for (let i = 0; i < 7000; i++) p.dot(r() * w, FL + r() * (h - FL), r() < 0.5 ? '#969894' : '#828480');
    p.rect(0, FL, w, 3, 'rgba(30,30,30,0.3)');
    // yellow and black safety markings around the big reactor
    const [gx, gy] = RK.giant;
    for (let x = gx - 130; x < gx + 130; x += 8) p.rect(x, gy + 20, 4, 4, '#f2c230').rect(x + 4, gy + 20, 4, 4, '#2a2a2a');
    for (const [x0, x1] of [[110, 290], [680, 860]]) p.rect(x0, 340, x1 - x0, 2, '#f2c230');
    // the wall: grey panels, high windows, pipes, gas bottles, warning signs
    p.rect(0, 0, w, FL, '#a8acb0');
    for (let x = 0; x < w; x += 48) p.rect(x, 0, 1, FL, '#8e9296');
    for (let x = 30; x < w; x += 160) p.rect(x, 10, 90, 22, '#c8dcea').rect(x + 44, 10, 2, 22, '#8e9296');
    for (const [y, c] of [[40, '#3a6ac8'], [50, '#f2c230'], [58, '#c8302a'], [66, '#3a9a4a']]) p.rect(0, y, w, 5, c).rect(0, y, w, 1, shade(c, 0.3));
    for (let x = 60; x < w; x += 120) p.rect(x, 38, 6, 34, '#6a6e74');
    for (let i = 0; i < 6; i++) p.rect(420 + i * 14, 74, 10, 34, ['#3a7a3a', '#8a8a92', '#3a6ac8'][i % 3]).rect(422 + i * 14, 72, 6, 3, '#4a4a4a');
    for (const x of [96, 860]) p.poly([[x, 76], [x + 12, 98], [x - 12, 98]], '#f2c230').rect(x - 1, 82, 2, 9, '#2a2a2a').rect(x - 1, 93, 2, 2, '#2a2a2a');
    p.rect(0, 0, 12, h, '#9a9ea2').rect(w - 12, 0, 12, h, '#9a9ea2').rect(0, h - 12, w, 12, '#9a9ea2');
  }
  // Flammensprühpyrolyse: steel cylinder on a frame, conical bottom with the burner, a window for the flame,
  // the exhaust pipe to the filter housing on top
  const FSP_IMG = outlined(90, 232, p => {
    for (const x of [16, 70]) p.rect(x, 150, 4, 82, '#5a5e64');
    p.rect(16, 200, 58, 3, '#5a5e64');
    for (let x = 18; x < 72; x++) { const t = (x - 45) / 27; p.rect(x, 26, 1, 126, shade('#b8bec6', -0.35 * t * t + 0.05)); }
    for (const y of [26, 60, 100, 146]) p.rect(16, y, 58, 4, '#8a9098').rect(16, y, 58, 1, '#d0d6dc');
    p.poly([[18, 152], [72, 152], [53, 190], [37, 190]], '#9aa0a8');
    p.rect(38, 190, 14, 12, '#6a6e74').rect(42, 202, 6, 8, '#4a4e54');
    p.ellipse(45, 116, 11, 11, '#3a4048').ellipse(45, 116, 9, 9, '#1a1e24');
    p.rect(40, 4, 10, 24, '#9aa0a8').rect(40, 4, 46, 8, '#9aa0a8').rect(66, 0, 22, 30, '#7a8088').rect(68, 4, 18, 4, '#5a6068');
  });
  // Lichtbogenreaktor: steel chamber with a big window, the linear drive for the tungsten cathode on top
  const ARC_IMG = outlined(120, 190, p => {
    for (const x of [20, 96]) p.rect(x, 150, 4, 40, '#5a5e64');
    p.rect(10, 60, 100, 92, '#9aa0a8').rect(10, 60, 100, 3, '#c8ced4').rect(10, 148, 100, 4, '#6a7078');
    for (const x of [10, 106]) p.rect(x, 60, 4, 92, '#7a8088');
    p.ellipse(60, 104, 22, 22, '#3a4048').ellipse(60, 104, 19, 19, '#12161c');
    p.rect(54, 14, 12, 48, '#8a9098').rect(56, 14, 3, 48, '#c0c6cc').rect(44, 0, 32, 16, '#4a5a7a').rect(46, 2, 10, 4, '#7ae08a');
    p.rect(0, 120, 12, 6, '#3a9a4a').rect(108, 80, 12, 6, '#7a8088');
  });
  const PSU_IMG = outlined(44, 64, p => { p.rect(0, 0, 44, 64, '#5a6a7a').rect(0, 0, 44, 3, '#7a8a9a').rect(6, 8, 32, 12, '#1a2a1a').text('85A', 12, 11, '#7ae08a'); for (let i = 0; i < 3; i++) p.ellipse(10 + i * 12, 32, 4, 4, '#2a2a30'); p.rect(4, 46, 36, 14, '#4a5a6a'); });
  // the third, extremely large reactor: platform, coil rings and a round portal in the middle
  const GIANT_IMG = outlined(260, 246, p => {
    p.rect(10, 200, 240, 46, '#6a6e74').rect(10, 200, 240, 4, '#8a8e94');
    for (let x = 0; x < 240; x += 20) p.rect(10 + x, 206, 10, 6, x % 40 ? '#2a2a2a' : '#f2c230');
    for (let x = 50; x < 210; x++) { const t = (x - 130) / 80; p.rect(x, 20, 1, 182, shade('#7a8088', -0.4 * t * t + 0.05)); }
    for (const y of [40, 90, 150]) p.ellipse(130, y, 96, 14, '#4a4e58').ellipse(130, y - 2, 92, 11, '#6a6e78').ellipse(130, y - 2, 80, 7, '#7a8088');
    p.ellipse(130, 112, 46, 46, '#3a3e48').ellipse(130, 112, 40, 40, '#16181e');
    p.rect(50, 0, 160, 22, '#5a5e64').rect(50, 0, 160, 3, '#8a8e94');
    for (let i = 0; i < 6; i++) p.rect(60 + i * 26, 22, 4, 180, '#5a5e66');
  });

  function buildHalle(res) {
    const bg = sprite(RK.w, RK.h, p => drawHalleBg(p));
    const props = [], solids = [], zones = [];
    walls(solids, RK.w, RK.h, RK.FL + 4); solids.push({ x: 0, y: RK.h - 12, w: RK.w, h: 12 });
    const [fx, fy] = RK.fsp, [ax, ay] = RK.arc, [gx, gy] = RK.giant;
    props.push(prop(FSP_IMG, fx - 45, fy - 230, fy)); solids.push({ x: fx - 30, y: fy - 40, w: 60, h: 40 });
    props.push(prop(ARC_IMG, ax - 60, ay - 188, ay)); solids.push({ x: ax - 44, y: ay - 40, w: 88, h: 40 });
    props.push(prop(PSU_IMG, ax + 70, ay - 64, ay)); solids.push({ x: ax + 70, y: ay - 20, w: 44, h: 20 });
    props.push(prop(GIANT_IMG, gx - 130, gy - 244, gy)); solids.push({ x: gx - 120, y: gy - 46, w: 240, h: 46 });
    const wiggers = L3.person('wiggers', res.wiggers, { x: fx + 76, y: fy + 34, face: 'left', zw: 44 });
    const kruis = L3.person('kruis', res.kruis, { x: ax - 80, y: ay + 34, face: 'right', zw: 44 });
    const jonah = L3.person('jonah', res.jonah3p, { x: RK.start[0] + 34, y: RK.start[1], face: 'up', solid: 0 });
    wiggers.talk = () => L3.onWiggers(); wiggers.marker = () => !Game.has('flamme');
    kruis.talk = () => L3.onKruis(); kruis.marker = () => !Game.has('bogen');
    jonah.talk = () => say(Game.has('bogen') ? [['jonah', 'Lichtbögen. Ich sag ja.']] : [['jonah', 'Komm, wir fragen Prof. Kruis, was er mit seinem Lichtbogen macht.']]);
    Z(zones, 'riese', gx - 60, gy, 120, 20, gx, gy - 150, () => say(TEXT3.riesenreaktor), { when: () => !st().giant });
    const sc = L3.scene({
      id: 'halle', title: 'Reaktorhalle · PhD', w: RK.w, h: RK.h, bg, props, solids, zones, npcs: [wiggers, kruis, jonah],
      music: 'reaktor', wiggers, kruis, jonah,
      onEnter() { World.camFocus = null; },
      update(dt, w) {
        const s = st();
        if (s.giant) s.giantT = (s.giantT || 0) + dt;
        if (Math.random() < dt * (Game.has('bogen') ? 10 : 2)) w.puff(ax + (Math.random() - 0.5) * 20, ay - 84 + (Math.random() - 0.5) * 20, 'spark', { vx: (Math.random() - 0.5) * 30, vy: -10, life: 0.3 });
      },
      extraObjs(objs) {
        const s = st();
        objs.push({ sort: fy + 1, draw: ctx => {     // the flame behind the FSP window
          const p = new Pix(ctx), on = Game.has('flamme'), fl = Math.floor(Game.t * 14) % 3;
          p.ellipse(fx, fy - 112 + 4, on ? 5 : 2, on ? 8 + fl : 3, on ? '#ff8a2a' : '#4a6aff');
          if (on) p.ellipse(fx, fy - 110 + 4, 3, 5, '#ffe08a');
        } });
        objs.push({ sort: ay + 1, draw: ctx => {     // the arc behind the chamber window
          const on = Game.has('bogen'), a = on ? 0.6 + Math.random() * 0.4 : 0.15;
          ctx.fillStyle = `rgba(170,210,255,${a})`; ctx.beginPath(); ctx.ellipse(ax, ay - 86, on ? 10 : 4, on ? 14 : 6, 0, 0, Math.PI * 2); ctx.fill();
          if (on) { ctx.fillStyle = '#ffffff'; ctx.fillRect(ax - 1, ay - 98, 2, 22); }
        } });
        objs.push({ sort: gy + 1, draw: ctx => drawPortal(ctx, gx, gy - 132, s) });
      },
    });
    return sc;
  }
  // the portal of the big reactor: dark at first, later a singularity with a glowing, turning ring
  function drawPortal(ctx, x, y, s) {
    if (!s.giant) return;
    const t = s.giantT || 0, g = Math.min(1, t / 3), R = 14 + g * 26;
    ctx.save();
    for (let k = 0; k < 3; k++) {
      ctx.strokeStyle = `rgba(${180 + k * 25},${90 + k * 50},255,${0.35 + 0.2 * g})`; ctx.lineWidth = 3 - k;
      ctx.beginPath(); ctx.ellipse(x, y, R + 6 + k * 5 + Math.sin(t * 5 + k) * 2, (R + 6 + k * 5) * 0.9, t * (1 + k * 0.4), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = '#000000'; ctx.beginPath(); ctx.arc(x, y, R * 0.75, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f4e8ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R * 0.78, t * 4, t * 4 + Math.PI * 1.3); ctx.stroke();
    ctx.restore();
  }

  // ================================================================== DAS UNBEKANNTE
  function buildUnbekannt(res) {
    const w = W, h = H, r = rng(30);
    const bg = sprite(w, h, p => {
      p.rect(0, 0, w, h, '#06040e');
      for (let i = 0; i < 320; i++) p.dot(r() * w, r() * h, ['#ffffff', '#c8d8ff', '#ffe8c8', '#8a8aa8'][Math.floor(r() * 4)]);
    });
    const jonah = L3.person('jonah', res.jonah3p, { x: 360, y: 230, face: 'down', solid: 0, noShadow: true });
    return L3.scene({
      id: 'unbekannt', title: '???', w, h, bg, props: [], solids: [], zones: [], npcs: [jonah], music: 'unbekannt', outside: '#06040e', jonah,
      onEnter() {
        World.camFocus = null;
        // floating: Leon without a shadow on the floor
        World.player.drawOverride = (ctx, pl) => World.leon.draw(ctx, pl.x, pl.y - pl.lift, pl.face, pl.walkT, pl.moving, 0);
      },
      update(dt, w2) {
        const t = Game.t;
        jonah.lift = 14 + Math.sin(t * 1.3 + 1) * 5;
        w2.player.lift = 14 + Math.sin(t * 1.3) * 5;
        if (Math.random() < dt * 6) w2.puff(Math.random() * W, Math.random() * H, 'spark', { life: 0.8 });
      },
      drawGround(ctx) {
        const t = Game.t;
        for (let k = 0; k < 5; k++) {
          ctx.fillStyle = ['rgba(120,60,200,0.10)', 'rgba(60,120,220,0.09)', 'rgba(220,80,160,0.07)', 'rgba(80,200,200,0.06)', 'rgba(255,200,120,0.05)'][k];
          ctx.beginPath(); ctx.ellipse(324 + Math.cos(t * 0.2 + k * 1.3) * 120, 180 + Math.sin(t * 0.17 + k) * 70, 160 - k * 18, 70 + k * 6, t * 0.05 + k, 0, Math.PI * 2); ctx.fill();
        }
      },
    });
  }

  // ================================================================== close-up: the overfull mechanics board
  L3.drawTafel3 = (ctx, G) => {
    const o = G.overlay, pop = Math.min(1, o.t * 4), r = rng(1630);
    ctx.fillStyle = 'rgba(18,12,8,0.6)'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pop;
    const x = 30, y = 24, w = 588, h = 300;
    ctx.fillStyle = '#6c7277'; ctx.fillRect(x - 8, y - 8, w + 16, h + 22);
    ctx.fillStyle = '#2e5a44'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i < 12; i++) ctx.fillRect(x + r() * w, y + r() * h, 60 + r() * 120, 10 + r() * 24);
    const WH = '#eef2ee', BL = '#8ab8ff', RD = '#ff9a8a', GR = '#a8f0a0', YE = '#f2e6a0';
    const ln = (pts, col = WH, wd = 1.4) => G.crayon(ctx, r, col, wd, pts);
    const tx = (s, px, py, size, col = WH) => G.text(ctx, s, px, py, size, col, 'left', 400, FONT_HAND);
    const support = (px, py, col) => { ln([[px, py], [px - 5, py + 7], [px + 5, py + 7], [px, py]], col); };
    const arrow = (px, py, len, col) => { ln([[px, py - len], [px, py]], col); ln([[px - 3, py - 4], [px, py], [px + 3, py - 4]], col); };
    const cw = w / 6, chh = h / 4;
    const cells = ['beam', 'table', 'qm', 'formula', 'truss', 'beam', 'qm', 'lever', 'table', 'formula', 'beam', 'qm', 'table', 'truss', 'formula', 'qm', 'beam', 'table', 'formula', 'beam', 'truss', 'qm', 'table', 'formula'];
    const formulas = [['ΣF = 0', 'ΣM = 0', 'M(x) = F·x'], ["w'' = −M / EI", 'σ = M / W', 'τ = Q / A'], ['F₁ · a = F₂ · b', 'A = F·b / l', 'B = F·a / l'], ['q(x) = −dQ/dx', 'Q(x) = dM/dx', 'I = b h³ / 12']];
    cells.forEach((kind, i) => {
      const cx = x + (i % 6) * cw + 8, cy = y + Math.floor(i / 6) * chh + 8, col = [WH, WH, BL, GR, YE][i % 5];
      if (kind === 'beam') {
        ln([[cx, cy + 34], [cx + 74, cy + 34]], col, 2); support(cx + 4, cy + 35, col); support(cx + 70, cy + 35, col);
        arrow(cx + 30, cy + 33, 18, RD); arrow(cx + 52, cy + 33, 12, RD); tx('F', cx + 26, cy + 12, 11, RD); tx('q₀', cx + 56, cy + 18, 10, RD);
        tx('Fall ' + (i % 7 + 1), cx, cy + 6, 10, col);
      } else if (kind === 'table') {
        for (let k = 0; k <= 4; k++) ln([[cx, cy + 4 + k * 12], [cx + 80, cy + 4 + k * 12]], col, 1);
        for (const k of [0, 26, 52, 80]) ln([[cx + k, cy + 4], [cx + k, cy + 52]], col, 1);
        ['Fall', 'Q', 'M', 'w'].forEach((s, k) => tx(s, cx + 3 + k * 20, cy + 14, 8, col));
        for (let k = 0; k < 3; k++) tx(['F/2', 'Fl/4', 'Fl³/48EI'][k], cx + 28, cy + 26 + k * 12, 7, col);
      } else if (kind === 'qm') {
        ln([[cx, cy + 10], [cx + 76, cy + 10]], col, 2);
        ln([[cx, cy + 30], [cx + 76, cy + 30]], col, 1); ln([[cx, cy + 22], [cx + 38, cy + 22], [cx + 38, cy + 38], [cx + 76, cy + 38]], BL);
        ln([[cx, cy + 56], [cx + 76, cy + 56]], col, 1); ln([[cx, cy + 56], [cx + 38, cy + 44], [cx + 76, cy + 56]], GR);
        tx('Q', cx - 2, cy + 28, 9, BL); tx('M', cx - 2, cy + 52, 9, GR);
      } else if (kind === 'truss') {
        const pts = [[cx, cy + 48], [cx + 24, cy + 14], [cx + 48, cy + 48], [cx + 72, cy + 14], [cx + 92, cy + 48]];
        ln(pts, col); ln([[cx, cy + 48], [cx + 92, cy + 48]], col); ln([[cx + 24, cy + 14], [cx + 72, cy + 14]], col);
        support(cx, cy + 49, col); support(cx + 92, cy + 49, col); tx('S₁', cx + 8, cy + 30, 9, RD); tx('S₂', cx + 54, cy + 30, 9, RD);
      } else if (kind === 'lever') {
        ln([[cx, cy + 40], [cx + 86, cy + 26]], YE, 2); ln([[cx + 20, cy + 37], [cx + 14, cy + 50], [cx + 26, cy + 50], [cx + 20, cy + 37]], YE);
        ctx.fillStyle = '#c8c8c0'; ctx.fillRect(cx - 2, cy + 26, 14, 10);
        arrow(cx + 80, cy + 24, 14, RD); tx('Hebel!', cx + 30, cy + 12, 13, RD); tx('a', cx + 6, cy + 54, 9, WH); tx('b', cx + 50, cy + 48, 9, WH);
      } else {
        formulas[i % 4].forEach((s, k) => tx(s, cx, cy + 14 + k * 15, 11, k === 2 ? RD : col));
      }
    });
    // and in every gap: more
    tx('klausurrelevant!!', x + w - 150, y + h - 8, 14, RD);
    tx('→ Übung 7', x + 8, y + h - 6, 11, BL);
    ln([[x + 210, y + 150], [x + 260, y + 140]], RD); ln([[x + 252, y + 136], [x + 260, y + 140], [x + 252, y + 146]], RD);
    ctx.restore();
    if (o.t > 0.5 && Math.floor(G.t * 2) % 2 === 0) G.text(ctx, 'ENTER: weiter', W - 14, H - 8, 12, '#fff6dc', 'right', 600);
  };

  // ================================================================== the reactor schematics for the assignment game
  const C1 = '#c8d8e8';
  const label = (ctx, s, x, y, size = 10, col = C1, al = 'center') => Game.text(ctx, s, x, y, size, col, al, 600);
  const fspSlot = (name, y, info, hint) => ({ name, y, x: 300 - 8 - Math.min(44, Math.max(2, (292 - y) * 0.26)), lx: 16, info, hint });
  L3.FSP = {
    title: 'Flammensprühpyrolyse: Was passiert wo? (von unten nach oben)',
    success: 'Die Synthese läuft! Die Nanopartikel landen im Filter.',
    slots: [
      fspSlot('Zerstäubung', 292, 'Zerstäubung: Das Dispersions-O₂ zerreißt die Flüssigkeit an der Kapillare in feine Tropfen.', 'Ganz unten kommt die Flüssigkeit aus der Kapillare. Was macht das Dispersionsgas damit?'),
      fspSlot('Zündung und Verdampfung', 262, 'Zündung und Verdampfung: Die Pilotflamme (CH₄/O₂) zündet das Spray, Lösungsmittel und Precursor verdampfen.', 'Hier trifft das Spray auf die kleine Pilotflamme.'),
      fspSlot('Tropfenzerfall', 222, 'Tropfenzerfall: Leichtsieder verdampfen zuerst, die Tropfen überhitzen und platzen (Puffing, Mikroexplosion).', 'Die Tropfen werden heiß, das Leichte verdampft zuerst, und dann ... puff!'),
      fspSlot('Nukleation', 180, 'Nukleation: Aus dem übersättigten Dampf entstehen die ersten Keime.', 'Aus dem Dampf entstehen die allerersten, winzigen Teilchen.'),
      fspSlot('Koagulation und Sinterung', 138, 'Koagulation und Sinterung: Partikel stoßen zusammen und sintern in wenigen Millisekunden zu Primärpartikeln.', 'Kleine Partikel stoßen zusammen und verschmelzen in der heißen Zone.'),
      fspSlot('Aggregation und Abkühlung', 92, 'Aggregation und Abkühlung: Aggregate (feste Sinterhälse) und Agglomerate (weich) wandern zum Filter.', 'Ganz oben wird es kühler. Was passiert auf dem Weg zum Filter?'),
    ],
    hint: (chosen, slot) => `„${chosen}"? Nicht hier. ${slot.hint}`,
    draw(ctx, p, t, k, g) {
      const cx = 300;
      ctx.fillStyle = 'rgba(120,150,170,0.08)'; ctx.fillRect(cx - 92, 60, 184, 240);
      p.rect(cx - 96, 60, 4, 240, '#5a6a78').rect(cx + 92, 60, 4, 240, '#5a6a78');
      p.rect(cx - 70, 42, 140, 16, '#7a7e86');
      for (let x = cx - 66; x < cx + 66; x += 4) p.rect(x, 44, 2, 12, '#9aa0a8');
      label(ctx, 'Filter', cx, 38);
      p.rect(cx - 40, 300, 80, 20, '#6a6e74').rect(cx - 40, 300, 80, 2, '#8a8e94').rect(cx - 2, 292, 4, 10, '#b8bcc4');
      label(ctx, 'Precursor in Lösungsmittel + Dispersions-O₂', cx, 333);
      const lit = k >= 2;
      for (const sx of [-14, 14]) p.ellipse(cx + sx, 294, 3, 5, lit ? '#6a9aff' : '#2a3a5a');
      if (lit) {
        const f = Math.sin(t * 17) * 2;
        ctx.globalAlpha = 0.5; p.poly([[cx - 4, 292], [cx + 4, 292], [cx + 52 + f, 124], [cx + 30, 74], [cx - 30, 74], [cx - 52 - f, 124]], '#ff7a1a');
        ctx.globalAlpha = 0.7; p.poly([[cx - 3, 290], [cx + 3, 290], [cx + 32, 150], [cx + 14, 100], [cx - 14, 100], [cx - 32, 150]], '#ffc23a');
        ctx.globalAlpha = 0.9; p.poly([[cx - 2, 288], [cx + 2, 288], [cx + 12, 204], [cx, 156], [cx - 12, 204]], '#fff0b0');
        ctx.globalAlpha = 1;
      }
      if (k >= 1) for (let i = 0; i < 18; i++) {
        const ph = (t * 0.9 + i / 18) % 1, side = i % 2 ? 1 : -1, spread = ((i * 7) % 5) / 4;
        p.rect(cx + side * ph * 24 * spread, 292 - ph * 62, 2, 2, '#7ab8ff');
      }
      if (k >= 3) for (let i = 0; i < 5; i++) {
        const ph = (t * 1.3 + i * 0.21) % 1;
        ctx.globalAlpha = 1 - ph; p.ring(cx + (i - 2) * 12, 224 - i * 3, 1 + ph * 6, 1 + ph * 6, '#ffffff'); ctx.globalAlpha = 1;
      }
      if (k >= 4) for (let i = 0; i < 22; i++) if ((t * 3 + i * 0.37) % 1 > 0.3) p.dot(cx + ((i * 37) % 52) - 26, 170 + ((i * 13) % 20), '#ffffff');
      if (k >= 5) for (let i = 0; i < 7; i++) {
        const ph = (t * 0.8 + i / 7) % 1, bx = cx + ((i * 23) % 60) - 30, by = 132 + ((i * 11) % 14);
        if (ph > 0.75) p.rect(bx - 1, by - 1, 3, 3, '#ffffff'); else p.dot(bx - 4 * (1 - ph), by, '#ffffff').dot(bx + 4 * (1 - ph), by, '#ffffff');
      }
      if (k >= 6) {
        for (let i = 0; i < 9; i++) {
          const ph = (t * 0.5 + i / 9) % 1, bx = cx + ((i * 29) % 64) - 32, by = 112 - ph * 54;
          p.rect(bx, by, 2, 2, '#ffffff').rect(bx + 2, by + 1, 2, 2, '#e8e8f0').rect(bx + 1, by + 3, 2, 2, '#ffffff');
        }
        label(ctx, 'Partikel im Filter:', W - 115, 290, 12, '#7ae08a');
        label(ctx, Math.floor(g.okT * 987654).toLocaleString('de-DE'), W - 115, 310, 16, '#7ae08a');
      }
    },
  };
  const AX = 306;   // the arc schematic: cathode tip at (AX, 154), chamber from AX - 96 to AX + 112
  const arcSlot = (name, dx, y, ly, info, hint) => ({ name, x: AX + dx, y, ly, lx: 12, info, hint });
  L3.ARC = {
    title: 'Lichtbogenreaktor: Was passiert wo? (von oben nach unten)',
    success: 'Der Bogen brennt stabil, und im Dampf entstehen Nanopartikel!',
    slots: [
      arcSlot('Thermionische Emission', 0, 154, 150, 'Thermionische Emission: Die über 3000 K heiße Wolframspitze (Kathode) sendet Elektronen aus.', 'Die Wolframspitze glüht. Was tun die Elektronen da?'),
      arcSlot('Ohmsche Heizung', 3, 196, 194, 'Ohmsche Heizung: Der Strom heizt die Bogensäule auf viele tausend Kelvin.', 'Der Strom fließt durch die Bogensäule und heizt sie auf.'),
      arcSlot('Elektroneneintritt in die Anode', -12, 238, 270, 'Elektroneneintritt in die Anode: Austrittsarbeit, Anodenfall und Elektronenenthalpie heizen den Graphittiegel.', 'Wo landen die Elektronen? Im Tiegel – und sie bringen Energie mit.'),
      arcSlot('Verdampfung aus dem Schmelzbad', 26, 240, 236, 'Verdampfung aus dem Schmelzbad: Das geschmolzene Metall im Tiegel verdampft.', 'Das Metall im Tiegel schmilzt und ...'),
      arcSlot('Partikelbildung im Dampf', 70, 168, 112, 'Partikelbildung im Dampf: Der Dampf kühlt im Gasstrom (N₂ oder Ar) ab und bildet Nanopartikel.', 'Der Metalldampf kühlt im Gasstrom ab und ...'),
    ],
    hint: (chosen, slot) => `„${chosen}"? Nicht hier. ${slot.hint}`,
    draw(ctx, p, t, k, g) {
      const cx = AX;
      ctx.fillStyle = 'rgba(120,150,170,0.08)'; ctx.fillRect(cx - 96, 50, 208, 260);
      p.frame(cx - 96, 50, 208, 260, '#5a6a78');
      p.rect(cx - 4, 34, 8, 110, '#a8acb4').rect(cx - 4, 34, 2, 110, '#d0d4da').poly([[cx - 4, 144], [cx + 4, 144], [cx, 156]], '#a8acb4');
      if (k >= 1) p.poly([[cx - 2, 148], [cx + 2, 148], [cx, 155]], '#ffe8a0');
      label(ctx, 'W-Kathode (−)', cx + 12, 66, 10, C1, 'left');
      p.rect(cx - 50, 236, 100, 50, '#3a3a40').rect(cx - 44, 238, 88, 8, k >= 3 ? (Math.floor(t * 8) % 2 ? '#ff8a2a' : '#ffa040') : '#8a6a4a');
      label(ctx, 'Graphittiegel = Anode (+)', cx, 302);
      // gas inlet and outlet
      for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; p.rect(cx - 92 + ph * 36, 204 + i * 10, 8, 1, '#9ad0f0'); }
      label(ctx, 'N₂ / Ar', cx - 70, 198, 10, '#9ad0f0');
      p.rect(cx + 104, 150, 8, 30, '#5a6a78'); label(ctx, 'zum Filter', cx + 98, 142, 10, C1, 'right');
      if (k >= 1) for (let i = 0; i < 8; i++) { const ph = (t * 1.6 + i / 8) % 1; p.dot(cx + Math.sin(i * 3.1 + t * 4) * 3 * ph, 156 + ph * 78, '#8ab8ff'); }
      if (k >= 2) {
        const a = 0.55 + Math.random() * 0.35;
        ctx.fillStyle = `rgba(160,200,255,${a * 0.5})`;
        ctx.beginPath(); ctx.moveTo(cx - 3, 156); ctx.lineTo(cx + 3, 156); ctx.lineTo(cx + 26, 238); ctx.lineTo(cx - 26, 238); ctx.closePath(); ctx.fill();
        ctx.fillStyle = `rgba(240,248,255,${a})`;
        ctx.beginPath(); ctx.moveTo(cx - 1, 156); ctx.lineTo(cx + 1, 156); ctx.lineTo(cx + 8, 238); ctx.lineTo(cx - 8, 238); ctx.closePath(); ctx.fill();
      }
      if (k >= 4) for (let i = 0; i < 7; i++) {
        const ph = (t * 0.6 + i / 7) % 1;
        ctx.fillStyle = `rgba(255,170,90,${0.35 * (1 - ph)})`;
        ctx.beginPath(); ctx.arc(cx + 20 + ph * 80, 230 - ph * 70, 4 + ph * 8, 0, Math.PI * 2); ctx.fill();
      }
      if (k >= 5) {
        for (let i = 0; i < 14; i++) { const ph = (t * 0.5 + i / 14) % 1; p.rect(cx + 44 + ph * 58, 186 - ph * 30 + ((i * 7) % 9), 2, 2, '#ffffff'); }
        label(ctx, 'Partikel im Filter:', W - 115, 290, 12, '#7ae08a');
        label(ctx, Math.floor(g.okT * 876543).toLocaleString('de-DE'), W - 115, 310, 16, '#7ae08a');
      }
    },
  };

  L3.buildRest = res => ({ baguette: buildBaguette(res), seminar: buildSeminar(res), zuhause: buildZimmer(res), abschluss: buildFeier(res), halle: buildHalle(res), unbekannt: buildUnbekannt(res) });
})();
