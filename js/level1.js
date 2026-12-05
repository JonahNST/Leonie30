'use strict';
// Level 1 – Grundschule Radenberg: the classroom and the schoolyard (layout after Jonah's floor plans).

const MEM_L1 = [
  { id: 'jonah', title: 'Jonah vor der Tür', where: 'Klassenzimmer' },
  { id: 'glastuer', title: 'Die kaputte Glastür', where: 'Klassenzimmer' },
  { id: 'brief', title: 'Mein Abschiedsbuch', where: 'Klassenzimmer' },
  { id: 'meiser', title: 'Frau Meiser', where: 'Klassenzimmer' },
  { id: 'porsche', title: 'Mehmets Porsche', where: 'Klassenzimmer' },
  { id: 'aufsatz', title: 'Özges Mini-Aufsatz', where: 'Klassenzimmer' },
  { id: 'pinkel', title: 'Der Pinkel-Tipp', where: 'Schulhof' },
  { id: 'zaun', title: 'Das Zaun-Duell', where: 'Schulhof' },
  { id: 'stein', title: 'Der Steinkreis', where: 'Schulhof' },
  { id: 'lied', title: 'Das Radenberg-Lied', where: 'Schulhof' },
  { id: 'fussball', title: 'Fußball in der Pause', where: 'Schulhof' },
  { id: 'fangen', title: 'Mädchen fangen Jungs', where: 'Schulhof' },
  { id: 'jonah2', title: 'Freunde auf Probe', where: 'Schulhof' },
];
const YARD_MEM = ['pinkel', 'zaun', 'stein', 'lied', 'fussball', 'fangen', 'jonah2'];

function flipX(img) {
  return sprite(img.width, img.height, (p, c) => { c.translate(img.width, 0); c.scale(-1, 1); c.drawImage(img, 0, 0); });
}
const prop = (img, x, y, sort) => ({ img, x: Math.round(x), y: Math.round(y), sort });
const say = (lines, then) => Game.say(lines, then);
const has = id => Game.has(id);

// ================================================================== CLASSROOM
const CW = 572, CH = 720, FL = 96;
const WIN_L = [[160, 270], [340, 450], [520, 630]], WIN_R = [[150, 260], [340, 450], [520, 630]];
// four group tables; index 1 is Leon's, 0 has Özge's essay, 2 Mehmet's drawing
const TABLES = [
  { x: 150, y: 316, a: 30 }, { x: 137, y: 481, a: 30 },
  { x: 405, y: 347, a: -30 }, { x: 430, y: 524, a: -30 },
];

function drawClassroomBg(p) {
  const r = rng(11);
  // linoleum floor
  p.rect(0, FL, CW, CH - FL, '#8f9592');
  for (let i = 0; i < 3200; i++) p.dot(r() * CW, FL + r() * (CH - FL), r() < 0.5 ? '#a0a6a3' : '#808683');
  for (let y = FL + 150; y < CH; y += 160) p.rect(0, y, CW, 1, '#868c89');
  p.rect(0, FL, CW, 3, 'rgba(40,50,30,0.25)');
  // back wall
  p.rect(0, 0, CW, FL, '#bcd0a2');
  for (let x = 0; x < CW; x += 16) p.rect(x, 7, 1, FL - 14, 'rgba(120,150,100,0.12)');
  p.rect(0, 0, CW, 5, '#5a4632').rect(0, 5, CW, 2, '#7a6248');
  p.rect(0, FL - 7, CW, 7, '#8fa57a').rect(0, FL - 7, CW, 1, '#a9be93');
  // ABC frieze
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', cols = ['#e25a4c', '#3d8bd0', '#5aa84a', '#e9a23b', '#9b59b6'];
  for (let i = 0; i < 26; i++) {
    const x = 126 + i * 12;
    p.rect(x, 8, 10, 11, cols[i % 5]).rect(x + 1, 9, 8, 9, '#fbf8ef').text(abc[i], x + 4, 11, cols[i % 5]);
  }
  // timetable poster
  p.rect(14, 24, 48, 50, '#fbf8ef').rect(14, 24, 48, 8, '#3d8bd0').text('STUNDENPLAN', 16, 26, '#ffffff');
  const subj = ['#e25a4c', '#3d8bd0', '#5aa84a', '#e9a23b', '#9b59b6', '#5aa84a'];
  for (let cx = 0; cx < 5; cx++) for (let cy = 0; cy < 6; cy++) p.rect(17 + cx * 9, 35 + cy * 6, 7, 4, subj[(cx * 2 + cy) % 6]);
  p.rect(16, 69, 44, 1, '#c9c2b0');
  // door (closed state; the open door is drawn on top while open)
  p.rect(65, 14, 60, 82, '#7d868c').rect(65, 14, 60, 2, '#a3abb0');
  p.rect(69, 18, 52, 78, '#b88750').rect(69, 18, 52, 2, '#d4a46a').rect(119, 18, 2, 78, '#94683a');
  p.rect(75, 24, 12, 38, '#9fd0e8').rect(76, 25, 3, 36, 'rgba(255,255,255,0.45)').rect(75, 42, 12, 1, '#7d868c');
  p.rect(110, 56, 8, 3, '#cfd5d9').rect(110, 56, 8, 1, '#ffffff');
  p.ellipse(100, 36, 6, 6, '#ffd23f').ellipse(100, 36, 4, 4, '#ffe680');
  for (let a = 0; a < 8; a++) p.dot(100 + Math.round(Math.cos(a * 0.785) * 9), 36 + Math.round(Math.sin(a * 0.785) * 9), '#ffb52a');
  // coat rail with backpacks and gym bags
  p.rect(128, 36, 70, 4, C.woodD).rect(128, 36, 70, 1, C.wood);
  const bags = [['#d6332a', '#ffd23f'], ['#3d8bd0', '#e9f2ff'], ['#5aa84a', '#ffd23f'], ['#9b59b6', '#f4a3d8'], ['#e9a23b', '#3d8bd0']];
  bags.forEach(([c1, c2], i) => {
    const x = 131 + i * 13;
    p.rect(x + 4, 40, 2, 4, '#4a4a4a');
    if (i === 2) { p.rect(x, 44, 11, 22, '#2e3a5a').rect(x + 1, 44, 9, 2, '#4a5a7a').rect(x + 4, 41, 3, 4, '#2e3a5a'); return; }
    p.rect(x, 44, 12, 18, c1).rect(x, 44, 12, 3, shade(c1, 0.25)).rect(x + 2, 50, 8, 6, c2).rect(x + 2, 58, 8, 2, '#e8e8e8').rect(x, 61, 12, 1, shade(c1, -0.35));
  });
  // chalkboard with wings
  p.rect(199, 20, 218, 60, '#8d969c').rect(199, 20, 218, 1, '#c4ccd1');
  p.rect(201, 22, 34, 56, '#2b5540').rect(381, 22, 34, 56, '#2b5540').rect(237, 22, 142, 56, '#31604a');
  p.rect(235, 22, 2, 56, '#8d969c').rect(379, 22, 2, 56, '#8d969c');
  for (const bx of [201, 381]) {
    for (let x = bx + 3; x < bx + 34; x += 6) p.rect(x, 22, 1, 56, 'rgba(220,240,220,0.10)');
    for (let y = 26; y < 78; y += 6) p.rect(bx, y, 34, 1, 'rgba(220,240,220,0.10)');
  }
  for (let y = 30; y < 78; y += 9) p.rect(239, y, 138, 1, 'rgba(220,240,220,0.06)');
  const chalk = '#eef0e6';
  p.text('HAUSAUFGABEN:', 243, 27, chalk).rect(243, 33, textWidth('HAUSAUFGABEN:'), 1, 'rgba(238,240,230,0.5)');
  p.text('MATHEBUCH S. 42', 243, 37, chalk).text('NR. 3 UND 4', 243, 45, chalk);
  p.text('MITTWOCH', 330, 27, '#ffd77a');
  // doodle: football goal with a ball
  p.frame(306, 54, 26, 14, chalk).rect(306, 54, 26, 1, chalk);
  for (let x = 309; x < 331; x += 4) p.rect(x, 55, 1, 13, 'rgba(238,240,230,0.35)');
  p.ellipse(342, 63, 3, 3, chalk).dot(342, 63, '#31604a');
  p.rect(337, 60, 2, 1, chalk).rect(334, 62, 2, 1, chalk);
  p.text('TOR!', 350, 60, '#f2a0a0');
  p.text('♥', 210, 30, '#f2a0a0').text('1+1=2', 386, 28, chalk);
  p.rect(201, 78, 214, 3, '#7d868c').rect(262, 77, 8, 2, '#f4f4f0').rect(274, 77, 6, 2, '#f8d0d0').rect(296, 76, 12, 4, '#c9a24a');
  // clock frame (hands are drawn live)
  p.ellipse(432, 32, 10, 10, '#4a4a4a').ellipse(432, 32, 8, 8, '#fbf7ea');
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.dot(432 + Math.round(Math.sin(a) * 6), 32 - Math.round(Math.cos(a) * 6), '#5a4636'); }
  // tiles + sink in the corner
  p.rect(494, 26, 64, 70, '#f4f2ec');
  for (let y = 26; y < 96; y += 8) p.rect(494, y, 64, 1, '#d6d2c6');
  for (let y = 26, k = 0; y < 96; y += 8, k++) for (let x = 494 + (k % 2) * 4; x < 558; x += 8) p.rect(x, y, 1, 8, '#d6d2c6');
  p.rect(508, 32, 28, 20, '#9aa3a9').rect(509, 33, 26, 18, '#cfe6f2').rect(511, 35, 4, 12, 'rgba(255,255,255,0.6)');
  p.rect(542, 40, 12, 18, '#e8e8e8').rect(542, 54, 12, 2, '#9aa3a9').rect(545, 56, 6, 4, '#ffffff');
  p.rect(497, 58, 7, 10, '#5aa84a').rect(499, 56, 3, 3, '#e8e8e8');
  // windows on the side walls
  p.rect(0, 0, 12, CH, '#56664a').rect(10, 0, 2, CH, '#748763');
  p.rect(CW - 12, 0, 12, CH, '#56664a').rect(CW - 12, 0, 2, CH, '#748763');
  for (const [side, wins] of [[0, WIN_L], [1, WIN_R]]) {
    for (const [y0, y1] of wins) {
      const gx = side ? CW - 10 : 1, sx = side ? CW - 17 : 12;
      p.rect(gx, y0, 9, y1 - y0, '#a8d8f0');
      p.rect(gx, y0, 9, 2, '#ffffff').rect(gx, y1 - 2, 9, 2, '#ffffff').rect(gx, Math.round((y0 + y1) / 2), 9, 2, '#ffffff');
      p.rect(gx + 3, y0 + 4, 2, y1 - y0 - 8, 'rgba(255,255,255,0.5)');
      p.rect(sx, y0 - 2, 5, y1 - y0 + 4, '#e8e4dc').rect(side ? sx : sx + 4, y0 - 2, 1, y1 - y0 + 4, '#b9b2a2');
      for (let k = 0; k < 2; k++) {
        const py = y0 + 22 + k * 70, px = side ? CW - 16 : 13;
        p.rect(px, py + 4, 4, 5, '#c66b3d').ellipse(px + 2, py + 2, 3, 3, k ? '#5f9e3a' : '#4f8a35').dot(px + 1, py, '#e0405a');
      }
    }
  }
  p.rect(0, CH - 14, CW, 14, '#56664a').rect(0, CH - 14, CW, 2, '#748763');
  // reading corner rug (next to the book shelves)
  p.rect(158, 613, 150, 86, '#c85a3a').rect(161, 616, 144, 80, '#e9a23b').rect(165, 620, 136, 72, '#c85a3a');
  for (let i = 0; i < 5; i++) p.ellipse(180 + i * 26, 656, 6, 6, ['#ffd23f', '#5aa84a', '#3d8bd0'][i % 3]);
  for (let x = 160; x < 306; x += 4) { p.rect(x, 610, 2, 3, '#f4e6c8'); p.rect(x, 699, 2, 3, '#f4e6c8'); }
}

const MILK = { x: 524, y: 214 };
function milkCrateSprite() {
  return outlined(40, 30, p => {
    // cartons sticking out of the crate: rows of vanilla, strawberry and chocolate, one plain milk
    const cols = [['#f6e08a', '#fff4c0'], ['#f49ab8', '#ffd0de'], ['#8a5a3a', '#b8865e']];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
      const plain = r === 0 && i === 5, [c, l] = plain ? ['#f4f4f8', '#ffffff'] : cols[(i + r) % 3];
      const x = 3 + i * 6, y = 2 + r * 5;
      p.rect(x, y, 5, 8, c).rect(x, y, 5, 2, l);
      if (plain) p.rect(x + 1, y + 3, 3, 2, '#3d8bd0');
      p.rect(x + 3, y - 2, 1, 2, '#f4f4f0');   // straw
    }
    // the plastic crate
    p.rect(0, 12, 40, 18, '#2e7ac8').rect(0, 12, 40, 2, '#5aa0e8').rect(0, 28, 40, 2, '#1e5a9a');
    for (let x = 4; x < 38; x += 7) p.rect(x, 16, 4, 9, '#245f9e');
  });
}

function buildClassroom(res) {
  const bg = sprite(CW, CH, p => drawClassroomBg(p));
  const props = [], solids = [], zones = [];
  // back wall, side walls, bottom wall
  solids.push({ x: 0, y: 0, w: CW, h: FL + 3 }, { x: 0, y: 0, w: 16, h: CH }, { x: CW - 16, y: 0, w: 16, h: CH }, { x: 0, y: CH - 16, w: CW, h: 16 });
  // glass door + sink as wall props
  const glass = sprite(64, 112, p => drawGlassDoor(p, 12, 100));
  props.push(prop(glass, 432, 0, 104));
  solids.push({ x: 440, y: 96, w: 50, h: 12 }, { x: 496, y: 96, w: 62, h: 10 });
  props.push(prop(sprite(64, 50, p => {
    p.rect(14, 18, 34, 24, '#e6e3dc').rect(16, 42, 30, 8, '#cfcbc1');
    p.ellipse(31, 16, 22, 6, '#ffffff').ellipse(31, 16, 18, 4, '#d8e4ea').rect(30, 4, 3, 8, '#9aa3a9').rect(26, 4, 10, 2, '#cdd5da');
  }), 496, 58, 106));
  // tables and chairs
  const chairs = { up: chairSprite('up'), down: chairSprite('down'), right: chairSprite('side') };
  chairs.left = flipX(chairs.right);
  TABLES.forEach((t, i) => {
    const s = groupTableSprite(t.a, 40 + i * 7);
    props.push(prop(s.img, t.x - s.ox, t.y - s.oy, t.y + 6));
    solids.push({ poly: s.poly.map(([x, y]) => [t.x + x * 1.08, t.y + y * 1.08]) });
    const a = t.a * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    for (const [lx, ly] of [[-22, -47], [22, -47], [-22, 47], [22, 47], [-57, 0], [57, 0]]) {
      if (i === 1 && lx === 57) continue;   // Leon's chair is pulled back (he is standing there)
      const cx = t.x + lx * ca - ly * sa, cy = t.y + lx * sa + ly * ca;
      const vx = t.x - cx, vy = t.y - cy;
      const face = Math.abs(vy) > Math.abs(vx) ? (vy < 0 ? 'up' : 'down') : (vx > 0 ? 'right' : 'left');
      props.push(prop(chairs[face], cx - 10, cy - 30, cy));
      solids.push({ x: cx - 7, y: cy - 6, w: 14, h: 7 });
    }
  });
  props.push(prop(chairs.left, 238, 478, 508));
  solids.push({ x: 240, y: 502, w: 14, h: 7 });
  // teacher desk, cabinet, reading corner, plants, bin
  props.push(prop(teacherDeskSprite(), 300, 128, 182));
  solids.push({ x: 302, y: 152, w: 98, h: 30 });
  props.push(prop(cabinetSprite(), 470, 651, 703));
  solids.push({ x: 470, y: 681, w: 74, h: 24 });
  // book shelves at the bottom wall: an Antolin sign and the game "Puschy" on top
  const antolin = sprite(58, 78, (p, c) => {
    c.drawImage(bookshelfSprite(5), 0, 12);
    p.rect(4, 1, 50, 12, '#3b2416').rect(5, 2, 48, 10, '#ffd23f').text('ANTOLIN', 5 + (48 - textWidth('ANTOLIN')) / 2, 5, '#c8392f');
  });
  const puschy = sprite(58, 78, (p, c) => {
    c.drawImage(bookshelfSprite(9), 0, 12);
    p.rect(9, 3, 40, 11, '#3b2416').rect(10, 4, 38, 9, '#3d8bd0').rect(10, 4, 38, 2, '#7cc3f2').rect(10, 11, 38, 2, '#e25a4c');
    p.text('PUSCHY', 10 + (38 - textWidth('PUSCHY')) / 2, 6, '#ffffff');
  });
  props.push(prop(antolin, 30, 625, 703), prop(puschy, 90, 625, 703));
  solids.push({ x: 30, y: 681, w: 118, h: 24 });
  props.push(prop(beanbagSprite('#3d8bd0'), 176, 641, 663), prop(beanbagSprite('#e25a8a'), 246, 653, 675));
  solids.push({ cx: 191, cy: 656, r: 13 }, { cx: 261, cy: 668, r: 13 });
  props.push(prop(plantPotSprite(4), 20, 116, 150), prop(plantPotSprite(12), 528, 595, 629));
  solids.push({ x: 22, y: 140, w: 22, h: 12 }, { x: 530, y: 619, w: 22, h: 12 });
  // papers on the desks: Mehmet's Porsche drawing and Özge's tiny essay
  const porschePaper = outlined(16, 12, p => {
    p.rect(0, 0, 16, 12, '#fdfbf3').rect(0, 0, 16, 3, '#9fd0f0').rect(0, 9, 16, 3, '#7cc35a');
    p.rect(3, 5, 10, 3, '#e0302a').rect(5, 4, 5, 1, '#e0302a').dot(6, 4, '#a8ddf5').dot(4, 8, '#2b2b2b').dot(11, 8, '#2b2b2b');
  }, '#9a8a6a');
  const essayPaper = outlined(14, 16, p => {
    p.rect(0, 0, 14, 16, '#fdfbf3');
    for (let y = 2; y < 15; y += 2) p.rect(1, y, 12, 1, '#b8c4dc');
  }, '#9a8a6a');
  const tE = TABLES[0], tP = TABLES[2];
  props.push(prop(essayPaper, tE.x - 14, tE.y - 32, tE.y + 7), prop(porschePaper, tP.x - 2, tP.y - 30, tP.y + 7));
  props.push(prop(binSprite(), 184, 104, 122));
  solids.push({ x: 184, y: 112, w: 18, h: 10 });
  // the crate with the milk cartons for the break: vanilla, strawberry, chocolate – and one plain milk
  props.push(prop(milkCrateSprite(), MILK.x - 21, MILK.y - 30, MILK.y));
  solids.push({ x: MILK.x - 20, y: MILK.y - 10, w: 40, h: 10 });

  // ---- interactables
  const Z = (id, x, y, w, h, hx, hy, use, extra = {}) => zones.push(Object.assign({ id, x, y, w, h, hx, hy, use }, extra));
  Z('door', 64, 96, 62, 16, 95, 64, () => Game.state.jonahGone ? goYard() : say(TEXT.doorBlocked));
  Z('board', 238, 96, 140, 14, 308, 44, () => say(TEXT.board));
  Z('timetable', 14, 96, 50, 14, 38, 30, () => say(TEXT.timetable));
  Z('coats', 128, 96, 52, 14, 160, 40, () => say(TEXT.coats));
  Z('clock', 418, 96, 22, 14, 432, 22, () => {
    const n = new Date(), hh = String(n.getHours()).padStart(2, '0'), mm = String(n.getMinutes()).padStart(2, '0');
    say([['leon', `Die Uhr zeigt ${hh}:${mm} Uhr. Komisch – ich dachte, es ist große Pause ...`]]);
  });
  Z('glassdoor', 440, 100, 52, 22, 466, 44, () => say(has('glastuer') ? TEXT.glassdoorAgain : TEXT.glassdoor, () => Game.found('glastuer')), { marker: () => !has('glastuer') });
  Z('sink', 496, 100, 62, 14, 528, 52, () => say(TEXT.sink));
  for (const [y0, y1] of WIN_L) Z('window', 14, y0, 18, y1 - y0, 24, y0 + 20, () => say(TEXT.window));
  for (const [y0, y1] of WIN_R) Z('window', CW - 32, y0, 18, y1 - y0, CW - 24, y0 + 20, () => say(TEXT.windowR));
  Z('desk', 182, 466, 50, 66, 168, 446, () => {
    if (has('brief')) return Game.openLetter(() => say(TEXT.deskAfter));
    say(TEXT.desk, () => Game.openLetter(() => say(TEXT.deskAfter, () => Game.found('brief'))));
  }, { marker: () => !has('brief') });
  Z('porsche', tP.x - 66, tP.y - 62, 132, 124, tP.x + 6, tP.y - 36, () => {
    if (has('porsche')) return Game.openPaper('porsche', () => say(TEXT.porscheAfter));
    say(TEXT.porsche, () => Game.openPaper('porsche', () => say(TEXT.porscheAfter, () => Game.found('porsche'))));
  }, { marker: () => !has('porsche') });
  Z('aufsatz', tE.x - 66, tE.y - 62, 132, 124, tE.x - 7, tE.y - 36, () => {
    if (has('aufsatz')) return Game.openPaper('aufsatz', () => say(TEXT.aufsatzAfter));
    say(TEXT.aufsatz, () => Game.openPaper('aufsatz', () => say(TEXT.aufsatzAfter, () => Game.found('aufsatz'))));
  }, { marker: () => !has('aufsatz') });
  Z('cabinet', 468, 655, 78, 30, 506, 641, () => say(TEXT.cabinet));
  Z('books', 28, 655, 122, 30, 88, 615, () => say(TEXT.books));
  Z('beanbag', 170, 641, 116, 36, 226, 625, () => say(TEXT.beanbag));
  Z('bin', 180, 106, 26, 20, 193, 92, () => say(TEXT.bin));
  Z('milch', MILK.x - 24, MILK.y - 14, 48, 22, MILK.x, MILK.y - 52, () => say(TEXT.milch));
  Z('plant', 18, 128, 30, 26, 31, 104, () => say(TEXT.plant));
  Z('plant', 526, 607, 30, 26, 539, 583, () => say(TEXT.plant));

  // ---- people
  const meiserSpr = [teacherSprite(false, false), teacherSprite(true, false), teacherSprite(false, true), teacherSprite(true, true)];
  const meiser = {
    id: 'meiser', x: 438, y: 172, face: 'down', solid: 10, tall: 18,
    draw(ctx, n, w) {
      ctx.fillStyle = 'rgba(30,25,20,0.25)';
      ctx.beginPath(); ctx.ellipse(n.x, n.y, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      const f = meiserSpr[(n.blinkT < 0 ? 1 : 0) + (n.talking && Math.floor(w.t * 8) % 2 ? 2 : 0)];
      ctx.drawImage(f, Math.round(n.x - 20), Math.round(n.y - 77));
    },
    talk() {
      const st = Game.state;
      if (st.pauseOver) return Game.finalTalk();
      if (!has('meiser')) {
        const lines = [...TEXT.meiserFirst];
        if (!st.jonahGone) lines.push(...TEXT.meiserJonah);
        return say(lines, () => Game.found('meiser'));
      }
      say(st.jonahGone ? TEXT.meiserAgain : TEXT.meiserJonah);
    },
    marker: () => !has('meiser') || (Game.state.pauseOver && !Game.state.finalDone),
  };
  const jonah = {
    id: 'jonah', x: 96, y: 124, face: 'down', tall: -40, zw: 80, zh: 46, zdy: 16, lying: true,
    draw(ctx, n, w) {
      if (n.lying) {
        ctx.fillStyle = 'rgba(30,25,20,0.25)';
        ctx.beginPath(); ctx.ellipse(n.x, n.y - 2, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
        res.jonah.drawLying(ctx, n.x, n.y - 14 + (Math.sin(w.t * 2) > 0.95 ? -1 : 0));
      } else {
        ctx.fillStyle = 'rgba(30,25,20,0.25)';
        ctx.beginPath(); ctx.ellipse(n.x, n.y, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
        res.jonah.draw(ctx, n.x, n.y, n.face, n.walkT || 0, n.moving);
      }
    },
    talk() { Game.runScript(jonahLeaves(this)); },
    marker: () => !has('jonah'),
  };
  const tafel = {
    id: 'tafel', x: 302, y: 108, face: 'up', pose: 'wipe', solid: 9, frame: 0,
    look: { skin: '#f8d4b4', hair: '#f0d070', style: 'long', shirt: '#e25a8a', pants: '#3a5a9a', tool: 'chalk' },
    behave(n, dt) { n.wt = (n.wt || 0) + dt; n.frame = Math.floor(n.wt * 3) % 2; if (Math.random() < dt * 2) Game.dust(n.x + 14 + (n.frame ? 2 : 0), n.y - 76); },
    talk() { this.face = 'down'; this.pose = 'stand'; say(TEXT.jenny, () => { this.face = 'up'; this.pose = 'wipe'; }); },
  };
  const scene = {
    id: 'classroom', title: 'Klassenzimmer', w: CW, h: CH, bg, props, solids, zones, npcs: [meiser, jonah, tafel],
    surface: 'floor', music: 'classroom',
    jonahBlock: { x: 58, y: 103, w: 76, h: 34 },
    onEnter() {
      if (!Game.state.jonahGone && !solids.includes(this.jonahBlock)) solids.push(this.jonahBlock);
      if (Game.state.pauseOver && !Game.state.backInfo) { Game.state.backInfo = true; Game.queue(TEXT.backInClass); }
    },
    update(dt, w) {
      const pl = w.player;
      if (Game.state.jonahGone && Game.mode === 'play' && pl.y < 110 && pl.x > 70 && pl.x < 120 && Input.down.up) goYard();
      if (Math.random() < dt * 0.6) {
        const [y0, y1] = WIN_L[Math.floor(Math.random() * 3)];
        w.puff(30 + Math.random() * 120, y0 + Math.random() * (y1 - y0), 'spark', { life: 0.8 });
      }
      if (Math.random() < dt * 1.5) w.puff(448 + Math.random() * 36, 30 + Math.random() * 60, 'spark', { life: 0.5 });
    },
    drawGround(ctx, w) {
      // sunbeams from the left windows
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const [y0, y1] of WIN_L) {
        const g = ctx.createLinearGradient(12, 0, 240, 0);
        g.addColorStop(0, 'rgba(255,230,170,0.13)'); g.addColorStop(1, 'rgba(255,230,170,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(12, y0); ctx.lineTo(12, y1); ctx.lineTo(240, y1 + 110); ctx.lineTo(240, y0 + 110); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      if (Game.state.doorOpen) {
        const p = new Pix(ctx);
        p.rect(69, 18, 52, 78, '#2c2622').rect(69, 18, 52, 6, '#1c1814').rect(69, 86, 52, 10, '#4a4038');
        p.rect(69, 18, 8, 78, '#b88750').rect(75, 18, 2, 78, '#94683a');
      }
      // live clock hands
      const p = new Pix(ctx), now = new Date();
      const hr = (now.getHours() % 12 + now.getMinutes() / 60) / 12 * Math.PI * 2, mn = now.getMinutes() / 60 * Math.PI * 2;
      for (let i = 0; i <= 4; i++) p.dot(432 + Math.round(Math.sin(hr) * i), 32 - Math.round(Math.cos(hr) * i), '#2b1b16');
      for (let i = 0; i <= 6; i++) p.dot(432 + Math.round(Math.sin(mn) * i), 32 - Math.round(Math.cos(mn) * i), '#7a2a2a');
    },
  };
  return scene;
}

function* jonahLeaves(n) {
  yield { say: TEXT.jonah };
  const w = World;
  n.lying = false; n.y = 132; n.x = 96; n.face = 'up';
  Sound.poof();
  for (let i = 0; i < 10; i++) w.puff(n.x + (Math.random() - 0.5) * 40, n.y - 6, 'dust', { vx: (Math.random() - 0.5) * 30, vy: -10 - Math.random() * 10, life: 0.6 });
  yield { wait: 0.5 };
  Game.state.doorOpen = true; Sound.door();
  yield { wait: 0.3 };
  n.auto = { x: 96, y: 98, speed: 80 };
  yield { until: () => !n.auto };
  n.hidden = true;
  Game.state.jonahGone = true;
  const sc = w.scene, i = sc.solids.indexOf(sc.jonahBlock);
  if (i >= 0) sc.solids.splice(i, 1);
  yield { wait: 0.3 };
  Game.found('jonah');
  yield { say: TEXT.jonahGone };
}

function goYard() {
  Sound.door();
  Game.goto('yard', { x: 1026, y: 1144, face: 'right' });
}
function goClassroom() {
  Sound.door();
  Game.goto('classroom', { x: 96, y: 118, face: 'down' });
}

// ================================================================== SCHOOLYARD
const YW = 1320, YH = 1380;
const PITCH = { x0: 412, x1: 908, y0: 120, y1: 370, my0: 198, my1: 292 };
const FOREST = { x0: 990, x1: 1262, y0: 106, y1: 372 };
const FOREST_TREES = [[1037, 152], [1130, 190], [1211, 307], [1039, 325], [1115, 262], [1216, 150]];
const STONE = { x: 765, y: 500 };
const STAIRS = { x0: 1092, x1: 1262, y0: 400, y1: 700 };
const SLIDE_Y = 690;
const DOOR = { y0: 1120, y1: 1160 };   // classroom side door in the east wall of the right building   // the slide runs along the front edge of the big stairs

// Grey interlocking pavers: subtle joints and a little colour variation, like the real yard.
function drawPavers(p, x0, y0, x1, y1, seed, dark = 0) {
  const r = rng(seed);
  p.rect(x0, y0, x1 - x0, y1 - y0, shade('#aaa89f', dark));
  const joint = shade('#9d9b92', dark);
  for (let y = y0, row = 0; y < y1; y += 8, row++) {
    p.rect(x0, y, x1 - x0, 1, joint);
    for (let x = x0 - ((row % 2) * 8); x < x1; x += 16) {
      if (r() < 0.22) p.rect(x + 1, y + 1, 15, 7, shade(C.paver[Math.floor(r() * 4)], dark + 0.04));
      if (r() < 0.05) p.rect(x + 1, y + 1, 15, 7, shade('#9f9d94', dark));
      p.rect(x, y + 1, 1, 7, joint);
    }
  }
  for (let i = 0; i < (x1 - x0) * (y1 - y0) / 220; i++) p.dot(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), shade(r() < 0.5 ? '#b8b6ad' : '#96948b', dark));
}

function drawRoof(p, x, y, w, h, seed, opts = {}) {
  const r = rng(seed);
  // gravel roof inside a light concrete parapet
  p.rect(x, y, w, h, '#a3a7ab');
  p.rect(x + 5, y + 5, w - 10, h - 10, C.roof).rect(x + 5, y + 5, w - 10, 2, '#43474b');
  for (let i = 0; i < w * h / 9; i++) p.dot(x + 6 + r() * (w - 12), y + 7 + r() * (h - 13), r() < 0.5 ? C.roofL : C.roofD);
  for (let i = 0; i < w * h / 4000; i++) p.ellipse(x + 20 + r() * (w - 40), y + 20 + r() * (h - 40), 8 + r() * 14, 5 + r() * 8, 'rgba(40,44,48,0.18)');
  p.rect(x, y, w, 1, '#c4c8cc').rect(x, y, 1, h, '#c4c8cc');
  // slate-clad parapet (like the real school) or a coloured trim
  const trim = opts.trim || null;
  if (trim) p.rect(x, y, w, 8, trim).rect(x, y, w, 2, shade(trim, 0.3)).rect(x, y + 7, w, 1, shade(trim, -0.3));
  else {
    p.rect(x, y, w, 9, C.slate);
    for (let sx = x; sx < x + w; sx += 6) p.rect(sx, y + 1 + (Math.floor((sx - x) / 6) % 2) * 3, 5, 3, C.slateL);
    p.rect(x, y + 8, w, 1, '#33373c');
  }
  // skylights and vents
  for (let i = 0; i < (opts.skylights ?? Math.floor(w * h / 26000)); i++) {
    const sx = x + 20 + r() * (w - 60), sy = y + 24 + r() * (h - 60);
    p.rect(sx + 3, sy + 3, 30, 18, 'rgba(0,0,0,0.25)').rect(sx, sy, 30, 18, '#b9cdd8').rect(sx + 2, sy + 2, 26, 14, '#dceaf2').rect(sx + 4, sy + 3, 8, 2, '#ffffff');
  }
  for (let i = 0; i < Math.floor(w * h / 30000); i++) {
    const vx = x + 14 + r() * (w - 30), vy = y + 20 + r() * (h - 40);
    p.rect(vx + 2, vy + 2, 10, 10, 'rgba(0,0,0,0.25)').rect(vx, vy, 10, 10, '#8d969c').rect(vx, vy, 10, 2, '#b8c0c6');
  }
}

function drawYardBg(p, ctx) {
  const r = rng(77);
  drawPavers(p, 0, 0, YW, YH, 5);
  // a few darker patches, cracks, drains
  for (let i = 0; i < 26; i++) p.ellipse(220 + r() * 1000, 120 + r() * 600, 10 + r() * 22, 5 + r() * 9, 'rgba(60,60,55,0.06)');
  for (const [dx, dy] of [[520, 420], [960, 640], [300, 520], [1150, 980]]) p.rect(dx, dy, 14, 14, '#6c6b66').rect(dx + 2, dy + 2, 10, 10, '#55544f').rect(dx + 2, dy + 6, 10, 1, '#6c6b66').rect(dx + 6, dy + 2, 1, 10, '#6c6b66');
  // ---- outside the fence: hedge and trees on top and right
  p.rect(0, 0, YW, 88, '#4f7a33');
  for (let i = 0; i < 70; i++) p.ellipse(r() * YW, 30 + r() * 50, 18 + r() * 14, 12 + r() * 8, ['#3f6e2a', '#4f8233', '#5f9e3a'][Math.floor(r() * 3)]);
  for (let i = 0; i < 90; i++) p.dot(r() * YW, 20 + r() * 66, '#8cc66a');
  p.rect(1270, 0, 50, YH, '#4f7a33');
  for (let i = 0; i < 40; i++) p.ellipse(1282 + r() * 40, r() * YH, 16, 14, ['#3f6e2a', '#4f8233', '#5f9e3a'][Math.floor(r() * 3)]);
  // mesh fence (green, like the real one)
  for (let x = 190; x < 1272; x += 3) p.rect(x, 74, 1, 16, 'rgba(40,80,50,0.55)');
  p.rect(190, 72, 1082, 2, '#2f5a3a').rect(190, 89, 1082, 2, '#2f5a3a');
  for (let x = 190; x < 1272; x += 48) p.rect(x, 66, 3, 26, '#2f5a3a');
  for (let y = 90; y < 1190; y += 3) p.rect(1268, y, 2, 1, 'rgba(40,80,50,0.55)');
  p.rect(1266, 90, 2, 1100, '#2f5a3a');
  // ---- forest floor
  ctx.save();
  ctx.beginPath(); ctx.moveTo(FOREST.x0 + 10, FOREST.y0 - 16); ctx.lineTo(FOREST.x1 + 8, FOREST.y0 - 16); ctx.lineTo(FOREST.x1 + 8, FOREST.y1 + 6);
  ctx.lineTo(1150, FOREST.y1 + 14); ctx.lineTo(FOREST.x0 + 30, FOREST.y1 + 2); ctx.lineTo(FOREST.x0 - 8, 300); ctx.lineTo(FOREST.x0 - 4, 160); ctx.closePath();
  ctx.fillStyle = '#6b5a3a'; ctx.fill(); ctx.clip();
  for (let i = 0; i < 520; i++) p.ellipse(FOREST.x0 - 10 + r() * 300, FOREST.y0 - 20 + r() * 300, 3 + r() * 9, 2 + r() * 5, ['#5f8a3a', '#6a9a40', '#7a6a44', '#5a4a30'][Math.floor(r() * 4)]);
  for (let i = 0; i < 420; i++) p.rect(FOREST.x0 - 10 + r() * 300, FOREST.y0 - 20 + r() * 300, 2, 1, ['#d9a02a', '#e07a2a', '#b85a2a', '#c9b23a'][Math.floor(r() * 4)]);
  ctx.restore();
  for (const [tx, ty] of FOREST_TREES) p.ellipse(tx + 6, ty + 2, 30, 9, 'rgba(30,40,20,0.3)');
  // ---- football pitch
  const L = 'rgba(250,250,245,0.85)', P = PITCH;
  p.rect(P.x0, P.y0, P.x1 - P.x0, 2, L).rect(P.x0, P.y1, P.x1 - P.x0 + 2, 2, L).rect(P.x0, P.y0, 2, P.y1 - P.y0, L).rect(P.x1, P.y0, 2, P.y1 - P.y0, L);
  p.rect(660, P.y0, 2, P.y1 - P.y0, L).ring(661, 245, 40, 40, L).ring(661, 245, 39, 39, L).ellipse(661, 245, 2, 2, L);
  for (const [gx, d] of [[P.x0, 1], [P.x1, -1]]) {
    p.rect(Math.min(gx, gx + d * 60), 175, 60, 2, L).rect(Math.min(gx, gx + d * 60), 315, 60, 2, L).rect(gx + d * 60, 175, 2, 142, L);
    p.ellipse(gx + d * 44, 245, 1, 1, L);
  }
  // ---- climbing frame rubber mat and stone circle ground
  p.rect(404, 452, 222, 62, '#2b2d30');
  for (let i = 0; i < 400; i++) p.dot(404 + r() * 222, 452 + r() * 62, r() < 0.5 ? '#3a3d41' : '#232528');
  // the "Steinkreis": a massive concrete ring with a round recess in the middle
  const SX = STONE.x, SY = STONE.y;
  p.ellipse(SX + 3, SY + 9, 50, 39, 'rgba(0,0,0,0.22)');
  p.ellipse(SX, SY + 7, 48, 38, '#83878b');                       // outer face of the ring
  for (let a = 0.15; a < Math.PI - 0.15; a += 0.5) p.rect(SX + Math.cos(a) * 46, SY + 7 + Math.sin(a) * 36 - 5, 1, 6, '#73777b');
  p.ellipse(SX, SY, 48, 38, '#c3c6c8');                           // top of the ring
  for (let i = 0; i < 260; i++) {
    const a = r() * Math.PI * 2, d = 0.6 + r() * 0.38;
    p.dot(SX + Math.cos(a) * 48 * d, SY + Math.sin(a) * 38 * d, r() < 0.5 ? '#b3b6b8' : '#d3d6d8');
  }
  p.ring(SX, SY, 47, 37, '#d8dbdd');
  for (const a of [0.5, 2.1, 3.6, 5.1]) p.line(SX + Math.cos(a) * 29, SY + Math.sin(a) * 22, SX + Math.cos(a) * 47, SY + Math.sin(a) * 37, '#a3a6a9');
  p.ellipse(SX, SY, 29, 22, '#74787c');                           // inner wall of the recess
  p.ellipse(SX, SY + 5, 27, 17, '#6a5c40');                       // ground inside the recess
  for (let i = 0; i < 60; i++) p.dot(SX - 22 + r() * 44, SY - 6 + r() * 24, r() < 0.5 ? '#5a4c32' : '#7c6c4a');
  p.ellipse(SX + 4, SY + 8, 15, 7, '#7d6b3a').ellipse(SX + 2, SY + 7, 11, 5, '#8f7d44').ellipse(SX + 7, SY + 9, 4, 2, '#9fd27a');
  p.ring(SX, SY, 29, 22, '#5f6367');
  for (let i = 0; i < 8; i++) p.dot(SX - 44 + r() * 20, SY - 4 + r() * 16, '#7f9a5a');  // a bit of moss
  // ---- basketball court
  const B = 'rgba(250,240,120,0.75)';
  p.rect(360, 575, 352, 2, B).rect(360, 700, 352, 2, B).rect(536, 575, 2, 127, B);
  p.rect(388, 612, 46, 2, B).rect(388, 664, 46, 2, B).rect(434, 612, 2, 54, B).ring(434, 639, 20, 20, B);
  p.rect(640, 612, 46, 2, B).rect(640, 664, 46, 2, B).rect(640, 612, 2, 54, B).ring(640, 639, 20, 20, B);
  // ---- painted games: Mensch-ärgere-dich-nicht dots and hopscotch
  const dotCols = ['#e25a4c', '#3d8bd0', '#5aa84a', '#f2c94c'];
  for (let i = 0; i < 9; i++) for (const [dx, dy] of [[0, 1], [1, 0]]) {
    const x = 860 + (dx ? i * 11 - 44 : 0), y = 630 + (dy ? i * 11 - 44 : 0);
    p.ellipse(x, y, 4, 4, '#f4f4f0');
  }
  for (let k = 0; k < 4; k++) for (let i = 0; i < 3; i++) {
    const [ax, ay] = [[-30, -30], [30, -30], [30, 30], [-30, 30]][k];
    p.ellipse(860 + ax + (i % 2) * 9 - 4, 630 + ay + (i > 1 ? 9 : 0) - 4, 4, 4, dotCols[k]);
  }
  const hx = 214, hy = 560, Y = 'rgba(255,215,60,0.9)';
  const squares = [[0, 0], [0, 1], [-1, 2], [1, 2], [0, 3], [-1, 4], [1, 4], [0, 5]];
  squares.forEach(([cx, cy], i) => {
    const x = hx + 22 + cx * 22, y = hy + 150 - cy * 26;
    p.frame(x - 11, y - 13, 22, 26, Y).frame(x - 10, y - 12, 20, 24, Y);
    p.text(String(i + 1), x - 1, y - 2, '#f4f4f0');
  });
  p.ellipse(hx + 22, hy - 6, 16, 9, 'rgba(120,180,255,0.6)').text('HIMMEL', hx + 11, hy - 8, '#ffffff');
  // chalk drawings
  p.ring(600, 690, 9, 9, '#f4f4f0').ellipse(600, 690, 4, 4, '#ffe066');
  for (let a = 0; a < 8; a++) p.line(600 + Math.cos(a) * 11, 690 + Math.sin(a) * 11, 600 + Math.cos(a) * 15, 690 + Math.sin(a) * 15, '#ffe066');
  p.text('LEON', 300, 690, '#f4f4f0').text('♥', 320, 700, '#ff9ab0');
  // ---- big stairs (three wide steps rising to the east)
  const S = STAIRS;
  [[S.x0, 1124, '#a9a59a'], [1124, 1194, '#b7b3a8'], [1194, S.x1, '#c4c0b5']].forEach(([x0, x1, col], i) => {
    p.rect(x0, S.y0, x1 - x0, S.y1 - S.y0, col);
    for (let k = 0; k < 160; k++) p.dot(x0 + r() * (x1 - x0), S.y0 + r() * (S.y1 - S.y0), shade(col, r() < 0.5 ? -0.08 : 0.08));
    // riser of the step: a shaded face plus a bright nosing
    p.rect(x0, S.y0, 7, S.y1 - S.y0, shade(col, -0.32)).rect(x0 + 7, S.y0, 1, S.y1 - S.y0, shade(col, -0.15)).rect(x0 + 8, S.y0, 2, S.y1 - S.y0, shade(col, 0.18));
    for (let y = S.y0 + 50; y < S.y1; y += 50) p.rect(x0 + 10, y, x1 - x0 - 10, 1, shade(col, -0.12));
  });
  p.rect(S.x0, S.y1, S.x1 - S.x0, 4, '#7d796f').rect(S.x0, S.y0 - 2, S.x1 - S.x0, 2, '#7d796f');
  // ---- top-left school building (we see its south facade)
  drawRoof(p, 0, -10, 192, 372, 3, { skylights: 2 });
  p.rect(0, 362, 192, 30, C.slate);
  for (let y = 362; y < 392; y += 5) for (let x = (y / 5 % 2) * 4; x < 192; x += 8) p.rect(x, y, 7, 4, C.slateL);
  p.rect(0, 392, 192, 53, '#ece8de').rect(0, 392, 192, 2, '#cfcabe');
  for (const wx of [10, 52, 94, 136]) p.rect(wx, 400, 34, 26, '#ffffff').rect(wx + 2, 402, 30, 22, '#3b5b7a').rect(wx + 16, 402, 2, 22, '#ffffff').rect(wx + 3, 403, 6, 8, '#6f93b5');
  p.rect(0, 440, 192, 5, 'rgba(0,0,0,0.18)');
  // ---- covered walkway (Unterführung) and the building block west of it
  drawRoof(p, 0, 445, 92, 312, 9, { skylights: 1 });
  drawPavers(p, 92, 445, 192, 757, 12, -0.22);
  p.rect(92, 445, 6, 312, 'rgba(0,0,0,0.25)');
  for (let y = 470; y < 740; y += 40) p.rect(100, y, 80, 1, 'rgba(0,0,0,0.12)');
  // ---- bottom buildings (flat roofs), inner courtyard
  drawRoof(p, 0, 757, 256, 623, 21);
  p.rect(98, 742, 92, 18, '#1f1d1b').rect(98, 742, 92, 4, '#3a3632').rect(98, 742, 3, 18, '#55514c').rect(187, 742, 3, 18, '#55514c');
  drawRoof(p, 256, 757, 509, 108, 22, { skylights: 2 });
  drawRoof(p, 256, 1195, 509, 185, 23);
  drawRoof(p, 765, 757, 240, 623, 24);
  p.rect(256, 865, 509, 330, '#5f8f3a');
  for (let i = 0; i < 400; i++) p.dot(260 + r() * 500, 868 + r() * 324, r() < 0.5 ? C.grassL : C.grassD);
  p.rect(420, 865, 18, 330, '#b9a98a').rect(256, 1020, 509, 16, '#b9a98a');
  p.ellipse(340, 950, 46, 34, '#3f7a2e').ellipse(334, 944, 38, 27, '#4f8a35').ellipse(328, 938, 16, 10, '#6aa84f');
  p.ellipse(640, 1110, 50, 26, '#a0743a').ellipse(640, 1110, 44, 21, '#e8d29a');
  for (let i = 0; i < 6; i++) p.ellipse(560 + i * 30, 960, 8, 5, ['#e0405a', '#f2c94c', '#9b59b6'][i % 3]);
  p.rect(256, 865, 509, 6, 'rgba(0,0,0,0.3)');
  // ---- classroom pavilion (white with a yellow trim, like the real one) and its door
  drawRoof(p, 1005, 1190, 267, 190, 31, { trim: '#f2c230', skylights: 2 });
  // side entrance to the classroom in the east wall of the building (red arrow in the plan)
  const D0 = DOOR.y0, D1 = DOOR.y1;
  p.rect(986, D0 - 6, 19, D1 - D0 + 12, '#f2c230').rect(986, D0 - 6, 19, 2, '#f8dc6a').rect(986, D1 + 4, 19, 2, '#b8901a');
  p.rect(990, D0, 15, D1 - D0, '#2a2420').rect(990, D0, 15, 4, '#4a4038');
  p.rect(991, D0 + 4, 4, D1 - D0 - 8, '#b88750').rect(994, D0 + 4, 1, D1 - D0 - 8, '#94683a');
  p.rect(1006, D0 + 4, 13, D1 - D0 - 8, '#6b5a3a').rect(1007, D0 + 6, 11, D1 - D0 - 12, '#8b7344');
  for (let y = D0 + 8; y < D1 - 6; y += 4) p.rect(1008, y, 9, 2, '#7a6338');
  p.rect(950, D0 - 22, 34, 13, '#fbf8ef').rect(950, D0 - 22, 34, 3, '#3d8bd0').text('KLASSE', 954, D0 - 17, '#3d8bd0');
  // area behind the railing and east of the wall
  p.rect(1252, 757, 18, 433, '#4f7a33');
  for (let i = 0; i < 26; i++) p.ellipse(1256 + r() * 12, 760 + r() * 420, 8, 7, ['#3f6e2a', '#4f8233'][Math.floor(r() * 2)]);
}

function buildYard(res) {
  const bg = sprite(YW, YH, (p, c) => drawYardBg(p, c));
  const props = [], solids = [], zones = [];
  const Z = (id, x, y, w, h, hx, hy, use, extra = {}) => zones.push(Object.assign({ id, x, y, w, h, hx, hy, use }, extra));
  // ---- boundaries and buildings
  solids.push(
    { x: 0, y: 0, w: YW, h: 94 }, { x: 1266, y: 0, w: 54, h: YH }, { x: 0, y: 0, w: 192, h: 447 }, { x: 0, y: 445, w: 94, h: 312 },
    { x: 92, y: 750, w: 102, h: 10 }, { x: 0, y: 757, w: 1005, h: 623 }, { x: 1005, y: 1190, w: 315, h: 190 },
    { x: 1250, y: 757, w: 70, h: 440 }, { x: 1066, y: 1170, w: 200, h: 24 },
  );
  // ---- forest
  const trees = FOREST_TREES.map(([x, y], i) => ({ x, y, img: treeSprite(100 + i, true) }));
  trees.push({ x: 290, y: 168, img: treeSprite(7, true) }, { x: 236, y: 336, img: treeSprite(17, false) });
  for (const t of trees) {
    props.push(prop(t.img, t.x - t.img.width / 2, t.y - t.img.height + 4, t.y));
    solids.push({ cx: t.x, cy: t.y - 2, r: 11, sy: 1.6 });
    Z('baum', t.x - 18, t.y - 16, 36, 24, t.x, t.y - 70, () => say(TEXT.baum));
  }
  for (const [x, y, s, w] of [[1000, 112, 1, 44], [1240, 214, 2, 40], [1250, 360, 3, 36], [200, 104, 4, 50], [380, 100, 5, 44], [945, 100, 6, 40], [214, 438, 7, 40]]) {
    const b = bushSprite(s, w);
    props.push(prop(b, x - w / 2, y - 24, y));
    solids.push({ x: x - w / 2 + 4, y: y - 8, w: w - 8, h: 8 });
  }
  // ---- goals
  for (const [gx, dir] of [[PITCH.x0, 1], [PITCH.x1, -1]]) {
    const g = goalSprites(dir, PITCH.my1 - PITCH.my0);
    const sx = gx - g.gx;
    props.push(prop(g.back, sx, PITCH.my0 - g.top, PITCH.my0 + 1));
    props.push(prop(g.post, gx - 2, PITCH.my1 - 34, PITCH.my1 + 1));
    solids.push({ x: dir > 0 ? gx - 24 : gx, y: PITCH.my0 - 4, w: 24, h: 6 }, { x: dir > 0 ? gx - 24 : gx, y: PITCH.my1 - 2, w: 24, h: 6 }, { x: dir > 0 ? gx - 26 : gx + 20, y: PITCH.my0, w: 6, h: PITCH.my1 - PITCH.my0 });
  }
  // ---- climbing frame, hoops, ping pong, slide
  props.push(prop(climbingFrameSprite(), 420, 404, 500));
  solids.push({ x: 422, y: 474, w: 190, h: 28 });
  Z('klettern', 520, 476, 60, 32, 560, 420, () => say(TEXT.klettern));
  props.push(prop(hoopSprite(1), 374, 556, 642), prop(hoopSprite(-1), 668, 552, 638));
  solids.push({ x: 376, y: 636, w: 10, h: 8 }, { x: 690, y: 632, w: 10, h: 8 });
  Z('basket', 368, 628, 34, 26, 392, 566, () => say(TEXT.basket));
  Z('basket', 676, 624, 34, 26, 680, 562, () => say(TEXT.basket));
  props.push(prop(pingPongSprite(), 1094, 790, 846));
  solids.push({ x: 1096, y: 812, w: 96, h: 36 });
  const slideLen = 222, slide = slideSprite(slideLen);
  props.push(prop(slide, 1040, SLIDE_Y - slide.height + 2, SLIDE_Y));
  solids.push({ x: 1040, y: SLIDE_Y - 12, w: slideLen, h: 12 });
  Z('slideTop', 1226, SLIDE_Y - 40, 36, 30, 1244, SLIDE_Y - 92, () => Game.runScript(slideDown(slideLen)));
  Z('slideBottom', 1024, SLIDE_Y - 12, 26, 30, 1040, SLIDE_Y - 48, () => say(TEXT.slideBottom));
  // ---- wall (Mauer) and railing (Zaun)
  for (let a = 757, k = 0; a < 1177; a += 40, k++) {
    const len = Math.min(40, 1177 - a), last = a + len >= 1177;
    props.push(prop(wallSegment(len, last), 1229, a - 21, a + len));
  }
  solids.push({ x: 1230, y: 757, w: 22, h: 420 });
  props.push(prop(railingSprite(158), 1074, 1140, 1171));
  solids.push({ x: 1074, y: 1163, w: 160, h: 10 });
  // ---- covered walkway pillars, benches, bins
  for (const [y, col] of [[500, '#f2c230'], [620, '#d8332a'], [740, '#f2c230']]) {
    props.push(prop(pillarSprite(col, 0), 181, y - 77, y));
    solids.push({ x: 183, y: y - 6, w: 8, h: 7 });
  }
  Z('unterfuehrung', 96, 720, 92, 32, 142, 700, () => say(TEXT.unterfuehrung));
  for (const x of [300, 560]) {
    props.push(prop(benchSprite(), x, 731, 752));
    solids.push({ x, y: 742, w: 52, h: 12 });
    Z('bank', x, 738, 52, 22, x + 26, 716, () => say(TEXT.bank));
  }
  for (const [x, y] of [[420, 752], [984, 748]]) {
    props.push(prop(wheelieBinSprite(), x - 11, y - 31, y));
    solids.push({ x: x - 10, y: y - 8, w: 20, h: 9 });
    Z('tonne', x - 14, y - 16, 28, 22, x, y - 40, () => say(TEXT.tonne));
  }
  // ---- stone circle barrier
  const posts = [];
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.3; posts.push([STONE.x + Math.cos(a) * 56, STONE.y + Math.sin(a) * 45]); }
  const postImg = barrierPostSprite();
  posts.forEach(([x, y], i) => {
    const [nx, ny] = posts[(i + 1) % posts.length];
    props.push({
      x: Math.min(x, nx) - 4, y: Math.min(y, ny) - 20, sort: Math.max(y, ny), img: null,
      draw(ctx, w) {
        const p = new Pix(ctx), sag = 2 + Math.sin(w.t * 2 + i) * 0.6;
        for (let k = 0; k <= 12; k++) {
          const t = k / 12, tx = x + (nx - x) * t, ty = y + (ny - y) * t - 12 + Math.sin(t * Math.PI) * sag;
          p.rect(tx, ty, 2, 2, k % 4 < 2 ? '#d8332a' : '#f4f4f0');
        }
        ctx.drawImage(postImg, Math.round(x - 3), Math.round(y - 19));
      },
    });
  });
  props.push(prop(signSprite(['BETRETEN', 'VERBOTEN!']), 690, 412, 452));
  solids.push({ cx: STONE.x, cy: STONE.y, r: 58, sy: 1.28 }, { x: 712, y: 444, w: 8, h: 8 });
  Z('stein', 700, 430, 130, 140, 765, 430, () => say(has('stein') ? TEXT.steinAgain : TEXT.stein, () => Game.found('stein')), { marker: () => !has('stein') });
  // ---- painted games
  Z('hopse', 208, 700, 56, 52, 236, 676, () => Game.runScript(hopscotch()));
  Z('dots', 820, 590, 80, 80, 860, 572, () => say(TEXT.dots));
  Z('innenhof', 256, 757, 509, 14, 510, 740, () => say(TEXT.innenhof));
  Z('classdoor', 1005, DOOR.y0, 26, DOOR.y1 - DOOR.y0, 1000, DOOR.y0 - 8, () => goClassroom(), { marker: () => Game.state.pauseOver });

  // ---- people
  const npcs = buildYardKids();
  // Jonah stays deep in the hedge until Leon has done everything else on the yard
  const jonahReady = () => YARD_MEM.every(id => id === 'jonah2' || has(id));
  npcs.push({
    id: 'jonah', x: 202, y: 100, face: 'down', noLabel: true, zw: 44, zh: 40, tall: -6,
    when: jonahReady, marker: () => !has('jonah2'),
    draw(ctx, n, w) {
      if (!jonahReady()) return;
      const peek = Math.sin(w.t * 1.4) > 0.2 ? 0 : 3;
      res.jonah.drawPeek(ctx, n.x, n.y - 14 + peek, 30);
    },
    talk() { say(has('jonah2') ? TEXT.jonahYardAgain : TEXT.jonahYard, () => Game.found('jonah2')); },
  });
  const ball = { x: 660, y: 245, vx: 0, vy: 0, z: 0, vz: 0, frames: ballFrames(), roll: 0, last: null, cool: 0, resetT: 0 };
  const scene = {
    id: 'yard', title: 'Schulhof', w: YW, h: YH, bg, props, solids, zones, npcs, ball,
    music: 'yard', outside: '#3f6e2a',
    clouds: [{ x: 200, y: 300, s: 1 }, { x: 900, y: 700, s: 1.3 }, { x: 500, y: 1100, s: 0.9 }],
    surfaceAt(x, y) {
      if (x > FOREST.x0 - 8 && y < FOREST.y1 + 6) return 'leaves';
      return 'yard';
    },
    onEnter() {
      if (!Game.state.yardSeen) { Game.state.yardSeen = true; Game.queue(TEXT.yardArrive); }
    },
    update(dt, w) { updateYard(this, dt, w); },
    extraObjs(objs) {
      objs.push({ sort: ball.y, draw: ctx => {
        drawBall(ctx, ball);
        if (!has('fussball')) ctx.drawImage(World.spr.marker, Math.round(ball.x - 5), Math.round(ball.y - 30 - ball.z + Math.sin(World.t * 4) * 2));
      } });
      if (Game.state.ttBall) objs.push({ sort: 834, draw: ctx => drawPingBall(ctx) });
    },
    drawOver(ctx, w) {
      // drifting cloud shadows
      ctx.fillStyle = 'rgba(20,30,50,0.07)';
      for (const c of this.clouds) {
        ctx.beginPath(); ctx.ellipse(c.x, c.y, 120 * c.s, 60 * c.s, 0, 0, Math.PI * 2); ctx.ellipse(c.x + 70 * c.s, c.y + 20, 80 * c.s, 44 * c.s, 0, 0, Math.PI * 2); ctx.fill();
      }
    },
    tryKick() { return kickBall(this, true); },
  };
  return scene;
}

// ---------------------------------------------------------------- yard kids
function buildYardKids() {
  const K = (o) => Object.assign({ face: 'down', solid: 9 }, o);
  const S = ['#f6c9a0', '#f2c39b', '#e8b08a', '#c98e62', '#8d5a3a', '#f8d4b4', '#d9a27a'];
  const kids = [];
  // the wall doctor and the fence riders
  kids.push(K({
    id: 'mauer', x: 1240, y: 1104, face: 'left', pose: 'sit', lift: 10, sortBias: 14, solid: 0, zw: 44, zh: 34,
    look: { skin: S[1], hair: '#c88a3a', style: 'spiky', shirt: '#3d8bd0', pants: '#2e3a5a', shorts: true, print: 'star' },
    behave(n, dt) { n.wt = (n.wt || 0) + dt; n.frame = Math.floor(n.wt * 2.5) % 2; },
    talk() { say(has('pinkel') ? TEXT.mauerAgain : TEXT.mauer, () => Game.found('pinkel')); },
    marker: () => !has('pinkel'),
  }));
  const fence = (id, x, face, look) => K({
    id, x, y: 1171, face, pose: 'sit', lift: 18, sortBias: 4, solid: 0, zw: 34, zh: 34,
    look, mood: { mouth: 'grimace' },
    behave(n, dt) {
      n.wt = (n.wt || 0) + dt;
      n.mood = { mouth: Math.sin(n.wt * 1.3 + x) > 0.3 ? 'grimace' : 'flat', eyes: Math.sin(n.wt * 0.9 + x) > 0.75 ? 'wince' : 'open', sweat: Math.sin(n.wt * 0.7 + x) > 0 };
      n.lift = 18 + (Math.sin(n.wt * 9 + x) > 0.92 ? 1 : 0);
      if (Math.random() < dt * 0.08) World.puff(n.x, n.y - 82, 'text', { text: 'AUTSCH!', vy: -10, life: 1.3, col: '#ffd77a' });
    },
    talk() { fenceTalk(); },
    marker: id === 'zaun1' ? () => !has('zaun') : null,
  });
  kids.push(fence('zaun1', 1128, 'right', { skin: S[2], hair: '#2b1b16', style: 'buzz', shirt: '#d8332a', pants: '#3a5a9a', stripes: '#f4f4f0' }));
  kids.push(fence('zaun2', 1178, 'left', { skin: S[0], hair: '#e8c070', style: 'bowl', shirt: '#5aa84a', pants: '#5d4a3a', glasses: true }));
  // the choir on the big stairs
  const choir = [
    ['chor', 1152, 470, { skin: S[0], hair: '#b5652a', style: 'pigtails', shirt: '#e25a8a', pants: '#3a5a9a', skirt: '#3a5a9a', socks: '#ffffff', accent: '#ffd23f' }],
    ['chor2', 1162, 572, { skin: S[3], hair: '#2b1b16', style: 'curly', shirt: '#f2c230', pants: '#3a5a9a' }],
    ['chor3', 1222, 432, { skin: S[1], hair: '#6b3e1f', style: 'long', shirt: '#9b59b6', pants: '#2e3a5a', skirt: '#2e3a5a', socks: '#ffffff' }],
    ['chor4', 1232, 520, { skin: S[5], hair: '#e8c070', style: 'short', shirt: '#3d8bd0', pants: '#5d4a3a', print: 'dino' }],
    ['chor5', 1218, 616, { skin: S[2], hair: '#4a2c1d', style: 'ponytail', shirt: '#5aa84a', pants: '#3a5a9a', accent: '#e25a4c' }],
  ];
  choir.forEach(([id, x, y, look], i) => kids.push(K({
    id, speaker: 'chor', x, y, pose: 'sit', look, choir: true, seed: i * 1.7, noLabel: true,
    behave(n, dt) { choirBehave(n, dt); },
    talk() { choirTalk(); },
    marker: id === 'chor' ? () => !has('lied') : null,
  })));
  // football: Leon plays with Christian (keeper Sebastian) against Kevin (keeper Robin, yellow bibs).
  // Nobody on the pitch can be talked to, so ENTER always shoots.
  const foot = [
    ['sebastian', 'A', 'keeper', 428, 245, { skin: S[1], hair: '#2b1b16', style: 'short', shirt: '#2a2a32', pants: '#2a2a32', short: true }],
    ['christian', 'A', 'field', 590, 250, { skin: S[0], hair: '#c88a3a', style: 'spiky', shirt: '#d8332a', pants: '#f4f4f0', shorts: true, short: true, print: 'num' }],
    ['robin', 'B', 'keeper', 892, 245, { skin: S[2], hair: '#6b3e1f', style: 'cap', cap: '#3d8bd0', shirt: '#5aa84a', pants: '#3a5a9a', bib: '#f2d230', number: 1 }],
    ['kevin', 'B', 'field', 730, 240, { skin: S[6], hair: '#4a2c1d', style: 'short', shirt: '#e9a23b', pants: '#2e3a5a', bib: '#f2d230', number: 9 }],
  ];
  foot.forEach(([id, team, role, x, y, look]) => kids.push(K({ id, team, role, x, y, hx: x, hy: y, look, solid: 0, runFactor: 1.4 })));
  // forest: girls catch boys
  kids.push(K({
    id: 'faengerin', x: 996, y: 396, face: 'right', look: { skin: S[0], hair: '#c88a3a', style: 'braid', shirt: '#e25a4c', pants: '#3a5a9a', skirt: '#3a5a9a', socks: '#ffffff' },
    talk() { catchTalk(this); }, marker: () => !has('fangen'), chaser: false,
  }));
  const forest = [
    ['vanessa', 'girl', 1080, 220, { skin: S[2], hair: '#2b1b16', style: 'pigtails', shirt: '#f2c230', pants: '#3a5a9a', skirt: '#d8332a', socks: '#ffffff', accent: '#3d8bd0' }],
    ['kim', 'girl', 1180, 300, { skin: S[5], hair: '#e8c070', style: 'long', shirt: '#5aa84a', pants: '#3a5a9a', accent: '#e25a8a' }],
    ['annkathrin', 'girl', 1020, 140, { skin: S[0], hair: '#b5652a', style: 'ponytail', shirt: '#9b59b6', pants: '#3a5a9a', accent: '#ffd23f' }],
    ['maxine', 'girl', 1240, 120, { skin: S[1], hair: '#6b3e1f', style: 'braid', shirt: '#3d8bd0', pants: '#2e3a5a', skirt: '#f2c230', socks: '#ffffff' }],
    ['renee', 'girl', 1150, 350, { skin: S[3], hair: '#2b1b16', style: 'curly', shirt: '#e25a8a', pants: '#3a5a9a' }],
    ['b1', 'boy', 1150, 140, { skin: S[1], hair: '#6b3e1f', style: 'short', shirt: '#3d8bd0', pants: '#5d4a3a' }],
    ['b2', 'boy', 1060, 290, { skin: S[4], hair: '#1b1210', style: 'curly', shirt: '#e9a23b', pants: '#2e3a5a' }],
    ['b3', 'boy', 1230, 230, { skin: S[0], hair: '#b5652a', style: 'spiky', shirt: '#9b59b6', pants: '#3a5a9a', freckles: true }],
    ['b4', 'boy', 1110, 330, { skin: S[6], hair: '#e8c070', style: 'bowl', shirt: '#5aa84a', pants: '#2e3a5a' }],
  ];
  forest.forEach(([id, kind, x, y, look], i) => kids.push(K({
    id, speaker: kind === 'boy' ? 'fluechtling' : id, kind, x, y, look, solid: 0, runFactor: 1.5, tx: x, ty: y,
    talk() { say(kind === 'boy' ? TEXT.fliehen : [[id, TEXT.maedchen[i % TEXT.maedchen.length]]]); },
  })));
  // ping pong and the king of the climbing frame
  kids.push(K({ id: 'pingpong', x: 1076, y: 834, face: 'right', pose: 'paddle', look: { skin: S[1], hair: '#4a2c1d', style: 'short', shirt: '#d8332a', pants: '#2e3a5a', short: true }, talk() { say(TEXT.tischtennis); } }));
  kids.push(K({ id: 'pingpong2', speaker: 'pingpong', x: 1212, y: 834, face: 'left', pose: 'paddle', look: { skin: S[3], hair: '#2b1b16', style: 'cap', cap: '#5aa84a', shirt: '#f4f4f0', pants: '#3a5a9a', short: true }, talk() { say(TEXT.tischtennis); } }));
  kids.push(K({
    id: 'kletter', x: 448, y: 476, lift: 30, sortBias: 30, solid: 0, zw: 44, zh: 44, zdy: 26,
    look: { skin: S[6], hair: '#6b3e1f', style: 'spiky', shirt: '#e25a4c', pants: '#3a5a9a', print: 'star' },
    behave(n, dt) { n.wt = (n.wt || 0) + dt; n.mood = { mouth: Math.sin(n.wt * 2) > 0.5 ? 'grin' : 'smile' }; },
    talk() { say(TEXT.kletterkind); },
  }));
  return kids;
}

// ---------------------------------------------------------------- yard logic
function updateYard(sc, dt, w) {
  const st = Game.state, pl = w.player;
  // classroom door: walk into it
  if (Game.mode === 'play' && pl.x < 1016 && pl.y > DOOR.y0 + 4 && pl.y < DOOR.y1 && Input.down.left) goClassroom();
  if (Game.mode === 'play' && !st.footballIntro && pl.x > PITCH.x0 && pl.x < PITCH.x1 && pl.y > PITCH.y0 && pl.y < PITCH.y1) {
    st.footballIntro = true;
    say(TEXT.fussball);
  }
  // the hedge where Jonah hides rustles now and then
  if (!has('jonah2') && Math.random() < dt * 1.2) w.puff(186 + Math.random() * 32, 86 + Math.random() * 10, 'leaf', { vy: 8, vx: (Math.random() - 0.5) * 10, life: 1.2, seed: Math.random() * 9, col: '#4f8a35' });
  if (!st.jonahHint && !has('jonah2') && YARD_MEM.every(id => id === 'jonah2' || has(id)) && Game.mode === 'play') {
    st.jonahHint = true;
    Game.queue(TEXT.whereJonah);
  }
  updateFootball(sc, dt, w);
  updateForest(sc, dt, w);
  updatePingPong(sc, dt, w);
  // ambience: stink + flies, falling leaves, birds, clouds
  if (Math.random() < dt * 7) w.puff(STONE.x - 22 + Math.random() * 44, STONE.y - 6 + Math.random() * 16, 'stink', { vy: -9 - Math.random() * 6, life: 2.2, seed: Math.random() * 9 });
  if (!sc.flies) { sc.flies = true; for (let i = 0; i < 4; i++) w.puff(STONE.x - 10 + i * 7, STONE.y - 14 - i * 3, 'fly', { life: 1e9, seed: i * 2.1 }); }
  if (Math.random() < dt * 2) {
    const [tx, ty] = FOREST_TREES[Math.floor(Math.random() * FOREST_TREES.length)];
    w.puff(tx - 40 + Math.random() * 80, ty - 110 + Math.random() * 30, 'leaf', { vy: 10 + Math.random() * 8, vx: 4, life: 6, seed: Math.random() * 9, col: ['#d9a02a', '#e07a2a', '#b85a2a', '#c9b23a', '#6aa84f'][Math.floor(Math.random() * 5)] });
  }
  sc.birdT = (sc.birdT ?? 4) - dt;
  if (sc.birdT < 0) { sc.birdT = 5 + Math.random() * 9; Sound.bird(); }
  const nearStone = Math.hypot(pl.x - STONE.x, pl.y - STONE.y) < 120;
  sc.buzzT = (sc.buzzT ?? 0) - dt;
  if (nearStone && sc.buzzT < 0) { sc.buzzT = 0.8 + Math.random(); Sound.buzz(); }
  for (const c of sc.clouds) { c.x += dt * 9; if (c.x > YW + 300) { c.x = -300; c.y = 100 + Math.random() * 1100; } }
  // all schoolyard memories found: the bell rings
  if (!st.pauseOver && YARD_MEM.every(has) && Game.mode === 'play') {
    st.pauseOver = true;
    Sound.gong();
    Game.runScript((function* () {
      yield { wait: 2.2 };
      yield { say: TEXT.pauseOver };
    })());
  }
}

// ---- football
function kickBall(sc, strong) {
  const b = sc.ball, pl = World.player;
  if (Math.hypot(b.x - pl.x, b.y - (pl.y - 2)) > 24) return false;
  const [fx, fy] = DIRS[pl.face];
  let dx = fx, dy = fy;
  // aim a little towards the ball's side so diagonal shots feel natural
  const ax = b.x - pl.x, ay = b.y - pl.y, al = Math.hypot(ax, ay) || 1;
  dx = dx * 0.7 + ax / al * 0.3; dy = dy * 0.7 + ay / al * 0.3;
  const l = Math.hypot(dx, dy) || 1, sp = strong ? 330 : 200;
  b.vx = dx / l * sp; b.vy = dy / l * sp; b.vz = strong ? 70 : 30; b.last = 'leon';
  Sound.kick(strong ? 1.3 : 0.8);
  return true;
}

function updateFootball(sc, dt, w) {
  const b = sc.ball, P = PITCH, pl = w.player, kids = sc.npcs.filter(n => n.team);
  if (Game.worldPaused()) { for (const k of kids) k.moving = false; return; }
  // ball physics
  b.x += b.vx * dt; b.y += b.vy * dt;
  b.vz -= 400 * dt; b.z = Math.max(0, b.z + b.vz * dt);
  if (b.z === 0) { b.vz = b.vz < -60 ? -b.vz * 0.4 : 0; }
  const fr = Math.exp(-(b.z > 0 ? 0.5 : 1.5) * dt);
  b.vx *= fr; b.vy *= fr;
  b.roll += Math.hypot(b.vx, b.vy) * dt;
  if (b.y < P.y0 + 4) { b.y = P.y0 + 4; b.vy = Math.abs(b.vy) * 0.6; }
  if (b.y > P.y1 - 2) { b.y = P.y1 - 2; b.vy = -Math.abs(b.vy) * 0.6; }
  const inMouth = b.y > P.my0 + 3 && b.y < P.my1 - 3;
  if (b.resetT > 0) {
    b.resetT -= dt;
    if (b.resetT <= 0) { b.x = 660; b.y = 245; b.vx = b.vy = 0; b.z = 0; b.scored = false; }
  }
  for (const [gx, dir] of [[P.x0, -1], [P.x1, 1]]) {
    const past = dir < 0 ? b.x < gx : b.x > gx;
    if (!past) continue;
    if (inMouth || b.scored) {
      if (!b.scored) {
        b.scored = true; b.resetT = 2.2;
        Sound.cheer();
        w.puff(gx - dir * 30, P.my0 - 30, 'text', { text: 'TOR!', s: 2, vy: -14, life: 1.6, col: '#ffd23f' });
        for (let i = 0; i < 24; i++) w.puff(gx - dir * 20, 245, 'confetti', { vx: (Math.random() - 0.5) * 120, vy: -60 - Math.random() * 60, g: 120, life: 1.4, seed: i, col: ['#e25a4c', '#ffd23f', '#5ccf5c', '#3d8bd0'][i % 4] });
        if (b.last === 'leon') {
          Game.state.goals = (Game.state.goals || 0) + 1;
          if (!has('fussball')) Game.later(0.7, () => Game.queue(TEXT.goalFirst, () => Game.found('fussball')));
        }
      }
      const back = gx + dir * 20;
      if (dir < 0 ? b.x < back : b.x > back) { b.x = back; b.vx = -b.vx * 0.2; }
      b.y = clamp(b.y, P.my0 + 3, P.my1 - 3);
    } else { b.x = gx - dir * 1; b.vx = -b.vx * 0.6; }
  }
  // Leon dribbles by running into the ball
  const dl = Math.hypot(b.x - pl.x, b.y - (pl.y - 1));
  if (dl < 11 && pl.moving && b.z < 6 && !b.scored) {
    const [fx, fy] = DIRS[pl.face];
    const sp = (Input.down.run ? 165 : 108) * 1.45;
    b.vx = fx * sp + (b.x - pl.x) * 4; b.vy = fy * sp + (b.y - pl.y) * 4; b.last = 'leon';
    if (Math.hypot(b.vx, b.vy) > 60) Sound.kick(0.35);
  }
  // kids
  b.cool = Math.max(0, b.cool - dt);
  const teamGoal = { A: P.x1, B: P.x0 };
  for (const team of ['A', 'B']) {
    const field = kids.filter(k => k.team === team && k.role === 'field');
    const chaser = field.reduce((a, k) => (Math.hypot(k.x - b.x, k.y - b.y) < Math.hypot(a.x - b.x, a.y - b.y) ? k : a), field[0]);
    for (const k of kids.filter(k => k.team === team)) {
      let tx, ty, sp = 74;
      if (k.role === 'keeper') { tx = k.hx; ty = clamp(b.y, P.my0 + 8, P.my1 - 8); sp = 55; }
      else if (k === chaser && !b.scored) { const dir = team === 'A' ? -1 : 1; tx = b.x + dir * 7; ty = b.y; }
      else { tx = k.hx + (b.x - 660) * 0.35; ty = k.hy + (b.y - 245) * 0.3; sp = 50; }
      const dx = tx - k.x, dy = ty - k.y, d = Math.hypot(dx, dy);
      if (d > 3) {
        const s = Math.min(d, sp * dt);
        k.x += dx / d * s; k.y += dy / d * s; k.moving = true;
        k.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
      } else { k.moving = false; k.face = b.x < k.x ? 'left' : 'right'; }
      // kick
      if (Math.hypot(k.x - b.x, k.y - b.y) < 11 && b.cool <= 0 && b.z < 8 && !b.scored) {
        const gx = teamGoal[team], gy = 245 + (Math.random() - 0.5) * 120;
        let ang = Math.atan2(gy - b.y, gx - b.x) + (Math.random() - 0.5) * (k.role === 'keeper' ? 1.4 : 0.7);
        const sp2 = k.role === 'keeper' ? 190 : 150 + Math.random() * 90;
        b.vx = Math.cos(ang) * sp2; b.vy = Math.sin(ang) * sp2; b.vz = Math.random() * 40; b.cool = 0.55; b.last = team;
        Sound.kick(0.5 * clamp(1 - Math.hypot(pl.x - b.x, pl.y - b.y) / 500, 0, 1));
      }
    }
  }
}

function drawBall(ctx, b) {
  ctx.fillStyle = 'rgba(30,25,20,0.3)';
  ctx.beginPath(); ctx.ellipse(Math.round(b.x), Math.round(b.y), 4, 1.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(b.frames[Math.floor(b.roll / 6) % 3], Math.round(b.x - 4), Math.round(b.y - 8 - b.z));
}

// ---- forest catching game
function updateForest(sc, dt, w) {
  const st = Game.state, F = FOREST, pl = w.player;
  const kids = sc.npcs.filter(n => n.kind);
  const girls = kids.filter(k => k.kind === 'girl'), boys = kids.filter(k => k.kind === 'boy');
  if (Game.worldPaused()) { for (const k of kids) k.moving = false; return; }
  const avoidTrees = (k, vx, vy) => {
    for (const [tx, ty] of FOREST_TREES) {
      const dx = k.x - tx, dy = k.y - ty, d = Math.hypot(dx, dy);
      if (d < 26) { vx += dx / d * 1.6; vy += dy / d * 1.6; }
    }
    return [vx, vy];
  };
  const move = (k, vx, vy, sp) => {
    [vx, vy] = avoidTrees(k, vx, vy);
    const l = Math.hypot(vx, vy);
    if (l < 0.01) { k.moving = false; return; }
    k.x = clamp(k.x + vx / l * sp * dt, F.x0 + 8, F.x1 - 6); k.y = clamp(k.y + vy / l * sp * dt, F.y0 + 10, F.y1 - 4);
    k.moving = true; k.face = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'left' : 'right') : (vy < 0 ? 'up' : 'down');
  };
  for (const g of girls) {
    if (st.chase && g === st.chase.girl) continue;
    const prey = boys.filter(b => !b.caughtT).sort((a, b) => Math.hypot(a.x - g.x, a.y - g.y) - Math.hypot(b.x - g.x, b.y - g.y))[0];
    if (!prey) { g.moving = false; continue; }
    move(g, prey.x - g.x + Math.sin(w.t * 3 + g.x) * 8, prey.y - g.y, 60);
    if (Math.hypot(prey.x - g.x, prey.y - g.y) < 9) {
      prey.caughtT = 3; prey.mood = { mouth: 'open', eyes: 'wince' };
      w.puff(prey.x, prey.y - 70, 'text', { text: 'GEFANGEN!', vy: -12, life: 1.2, col: '#ffd77a' });
    }
  }
  for (const b of boys) {
    if (b.caughtT) {
      b.caughtT -= dt; b.moving = false; b.face = 'down';
      if (b.caughtT <= 0) { b.caughtT = 0; b.mood = {}; }
      continue;
    }
    const near = girls.map(g => [g, Math.hypot(g.x - b.x, g.y - b.y)]).sort((a, c) => a[1] - c[1])[0];
    if (near && near[1] < 110) move(b, b.x - near[0].x + (Math.random() - 0.5) * 30, b.y - near[0].y + (Math.random() - 0.5) * 30, 78);
    else {
      if (Math.hypot(b.tx - b.x, b.ty - b.y) < 6 || Math.random() < dt * 0.3) { b.tx = F.x0 + 20 + Math.random() * (F.x1 - F.x0 - 40); b.ty = F.y0 + 20 + Math.random() * (F.y1 - F.y0 - 40); }
      move(b, b.tx - b.x, b.ty - b.y, 40);
    }
  }
  // Leon is being chased
  if (st.chase) {
    const c = st.chase, g = c.girl;
    if (c.delay > 0) { c.delay -= dt; g.moving = false; g.mood = { eyes: 'closed', mouth: 'open' }; return; }
    g.mood = { mouth: 'grin' };
    c.t -= dt;
    const dx = pl.x - g.x, dy = pl.y - g.y, d = Math.hypot(dx, dy);
    if (d > 1) {
      const sp = 90 * dt;
      g.x += dx / d * sp; g.y += dy / d * sp; g.moving = true;
      g.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    }
    if (d < 11) endChase(true);
    else if (c.t <= 0) endChase(false);
  }
}

function catchTalk(n) {
  const lines = has('fangen') ? TEXT.fangenAgain : TEXT.fangen;
  say(lines, choice => {
    if (choice === 0) return say(TEXT.fangenStart, () => startChase(n));
    say(TEXT.fangenNo, () => { if (!has('fangen')) Game.found('fangen'); });
  });
}
function startChase(girl) {
  Game.state.chase = { t: 12, delay: 1.6, girl, home: { x: girl.x, y: girl.y } };
  Game.mode = 'chase';
  girl.runFactor = 1.6;
}
function endChase(caught) {
  const st = Game.state, c = st.chase;
  st.chase = null; Game.mode = 'play';
  st.chaseResult = caught ? 'caught' : (st.chaseResult === 'escaped' ? 'escaped' : 'escaped');
  if (caught) { st.chaseCaught = true; Sound.caught(); } else { st.chaseEscaped = true; Sound.success(); }
  const g = c.girl; g.moving = false; g.face = 'down'; g.mood = {};
  say(caught ? TEXT.fangenCaught : TEXT.fangenEscaped, () => {
    g.auto = { x: c.home.x, y: c.home.y, speed: 80, face: 'right' };
    if (!has('fangen')) Game.found('fangen');
  });
}

// ---- table tennis rally (ambient)
function updatePingPong(sc, dt, w) {
  const st = Game.state;
  st.ttT = (st.ttT || 0) + dt;
  const k1 = sc.npcs.find(n => n.id === 'pingpong'), k2 = sc.npcs.find(n => n.id === 'pingpong2');
  const period = 0.9, ph = (st.ttT % (period * 2)) / period;
  st.ttBall = true;
  const toRight = ph < 1, t = toRight ? ph : ph - 1;
  st.ttPos = { x: toRight ? lerp(1092, 1196, t) : lerp(1196, 1092, t), y: 830 - Math.sin(t * Math.PI) * 18 - 10 + (t > 0.5 ? 0 : 0) };
  const hit = Math.floor(st.ttT / period);
  if (hit !== st.ttHit) {
    st.ttHit = hit;
    const near = clamp(1 - Math.hypot(w.player.x - 1144, w.player.y - 830) / 360, 0, 1);
    if (near > 0) Sound.tock(0.07 * near);
    if (k1 && k2) { (toRight ? k1 : k2).frame = 0; }
  } else if (k1 && k2) { k1.frame = toRight ? 1 : 0; k2.frame = toRight ? 0 : 1; }
}
function drawPingBall(ctx) {
  const p = Game.state.ttPos;
  if (!p) return;
  new Pix(ctx).rect(p.x, p.y, 2, 2, '#ffffff').dot(p.x, p.y + 1, '#d0d0d0');
}

// ---- choir
function choirBehave(n, dt) {
  n.wt = (n.wt || 0) + dt;
  const singing = Game.mode === 'song';
  if (singing) {
    const beat = Game.songBeat || 0;
    n.mood = { mouth: (beat + Math.floor(n.seed * 3)) % 2 ? 'o' : 'open', eyes: 'closed' };
    n.frame = beat % 2;
    if (Math.random() < dt * 1.4) World.puff(n.x + 6, n.y - 70, 'note', { vy: -16, life: 1.6, seed: Math.random() * 9, col: ['#ffd23f', '#ffffff', '#ff9ab0', '#9fd0ff'][Math.floor(Math.random() * 4)] });
  } else {
    n.mood = { mouth: Math.sin(n.wt * 1.7 + n.seed) > 0.6 ? 'open' : 'smile' };
    n.frame = Math.floor(n.wt * 1.2 + n.seed) % 2;
    if (Math.random() < dt * 0.15) World.puff(n.x + 6, n.y - 70, 'note', { vy: -14, life: 1.4, seed: Math.random() * 9, col: '#ffffff' });
  }
}
function choirTalk() {
  if (!has('lied')) return say(TEXT.chor, () => Game.openSong(() => say(TEXT.chorAfter, () => Game.found('lied'))));
  say(TEXT.chorAgain, c => { if (c === 0) Game.openSong(() => {}); });
}

// ---- fence duel
function fenceTalk() {
  if (has('zaun')) return say(TEXT.zaunAgain);
  say(TEXT.zaun, c => {
    if (c === 0) return Game.runScript(fenceRide());
    say(TEXT.zaunNo, () => Game.found('zaun'));
  });
}
function* fenceRide() {
  const pl = World.player, st = Game.state;
  st.fenceJoined = true;
  pl.auto = { x: 1153, y: 1156, speed: 90, ghost: true };
  yield { until: () => !pl.auto };
  Sound.hop();
  pl.y = 1171; pl.face = 'right'; pl.sortBias = 2;
  pl.drawOverride = (ctx, p) => {
    const shake = st.fencePain > 0.5 ? Math.round(Math.sin(World.t * 40)) : 0;
    const img = World.leon.img, fw = World.leon.fw;
    ctx.drawImage(img, fw * 2, 0, fw, 47, Math.round(p.x - fw / 2) + shake, Math.round(p.y - 18 - 47 - 4), fw, 47);
  };
  st.fencePain = 0;
  for (let i = 0; i < 30; i++) { st.fencePain = i / 30; yield { wait: 0.1 }; if (i % 8 === 7) World.puff(pl.x + 8, pl.y - 70, 'drop', { vy: 20, life: 0.6 }); }
  Sound.ouch();
  World.puff(pl.x, pl.y - 86, 'text', { text: 'AUA!', s: 2, vy: -14, life: 1.4, col: '#ff8a80' });
  yield { wait: 0.6 };
  pl.drawOverride = null; pl.sortBias = 0; st.fencePain = 0;
  pl.y = 1152; pl.face = 'down';
  Sound.hop();
  yield { say: TEXT.zaunYes };
  Game.found('zaun');
}

// ---- slide
function* slideDown(len) {
  const pl = World.player;
  const x1 = 1040 + len - 18, x0 = 1046, y = SLIDE_Y;
  pl.x = x1; pl.y = y; pl.face = 'left'; pl.sortBias = 1;
  Sound.whee();
  let t = 0;
  while (t < 1) {
    t = Math.min(1, t + World.dtLast / 1.0);
    const e = t * t * (3 - 2 * t);
    pl.x = lerp(x1, x0, e);
    pl.lift = slideHeight(len, pl.x - 1040) + 4;
    yield { wait: 0 };
  }
  pl.lift = 0; pl.x = 1030; pl.y = SLIDE_Y + 18; pl.sortBias = 0;
  World.puff(pl.x, pl.y - 74, 'text', { text: 'WIIIEE!', vy: -12, life: 1.2, col: '#ffffff' });
  for (let i = 0; i < 6; i++) World.puff(pl.x + (Math.random() - 0.5) * 16, pl.y - 2, 'dust', { vx: (Math.random() - 0.5) * 30, vy: -8, life: 0.5 });
}

// ---- hopscotch
function* hopscotch() {
  const pl = World.player;
  yield { say: TEXT.hopse };
  pl.auto = { x: 236, y: 744, speed: 90, ghost: true, face: 'up' };
  yield { until: () => !pl.auto };
  // one hop per row; on the double squares Leon lands with one foot in each
  for (let row = 0; row < 6; row++) {
    const tx = 236, ty = 720 - row * 26;
    const sx = pl.x, sy = pl.y;
    Sound.hop();
    for (let t = 0; t < 1; t += World.dtLast / 0.28) {
      pl.x = lerp(sx, tx, t); pl.y = lerp(sy, ty, t); pl.lift = Math.sin(t * Math.PI) * 9;
      yield { wait: 0 };
    }
    pl.x = tx; pl.y = ty; pl.lift = 0;
  }
  Sound.sparkle();
  World.puff(pl.x, pl.y - 74, 'text', { text: 'HIMMEL!', vy: -12, life: 1.4, col: '#9fd0ff' });
  yield { wait: 0.4 };
  yield { say: TEXT.hopseDone };
}

// ================================================================== level object
const LEVEL1 = {
  n: 1,
  memories: MEM_L1,
  build(res) {
    this.scenes = { classroom: buildClassroom(res), yard: buildYard(res) };
  },
  start() {
    Game.goto('classroom', { x: 214, y: 494, face: 'left' }, true);
    Game.runScript((function* () {
      yield { wait: 0.6 };
      Sound.gong();
      yield { wait: 1.8 };
      yield { say: TEXT.intro };
    })());
  },
  // remarks for the report card, based on what Leon did
  grades() {
    const st = Game.state, goals = st.goals || 0;
    return [
      ['Sport', 'sehr gut'],
      ['Pausen-Fußball', goals >= 3 ? `sehr gut (${goals} Tore!)` : goals > 0 ? `gut (${goals} ${goals === 1 ? 'Tor' : 'Tore'})` : 'nicht teilgenommen'],
      ['Mädchen fangen Jungs', st.chaseEscaped ? 'sehr gut (nicht erwischt)' : st.chaseCaught ? 'befriedigend (erwischt)' : 'nicht angetreten'],
      ['Zaun-Sitzen', st.fenceJoined ? 'ausreichend (3 Sekunden)' : 'klug verzichtet'],
      ['Musik (Radenberg-Lied)', has('lied') ? 'sehr gut (laut und fröhlich)' : '–'],
      ['Erste Hilfe', has('pinkel') ? 'sehr gut (Pflaster statt Pipi)' : '–'],
      ['Spürnase (Steinkreis)', has('stein') ? 'gut (Nase zugehalten)' : '–'],
    ];
  },
};
