'use strict';
// Procedurally drawn props for the classroom and the schoolyard.
const C = {
  ink: '#2b1b16',
  wood: '#c89a62', woodD: '#9a6c3c', woodL: '#e0b77e', woodDD: '#6b4528',
  desk: '#e2c79a', deskEdge: '#a8814f', deskSeam: '#c9ab78',
  steel: '#9aa3a9', steelD: '#6c7277', steelL: '#cdd5da',
  chair: '#e8b830', chairD: '#b98a1c', seat: '#c78a4e', seatD: '#9a6234',
  paver: ['#a3a29b', '#9b9a93', '#aaa9a2', '#96958e'], paverGap: '#7f7e78',
  grass: '#6aa043', grassD: '#4f8233', grassL: '#88bb55',
  roof: '#5d6166', roofD: '#4a4e53', roofL: '#787d83', slate: '#4d535b', slateL: '#646b74',
};

// ---------------------------------------------------------------- classroom
// A group of four desks pushed together, rotated by `deg`. Returns sprite + anchor.
function groupTableSprite(deg, seed) {
  const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const hw = 46, hh = 37, lift = 15, cw = 150, ch = 140, ox = 75, oy = 72;
  const rot = (x, y, up = 0) => [ox + x * ca - y * sa, oy + x * sa + y * ca - up];
  const r = rng(seed);
  const img = outlined(cw, ch, p => {
    for (const [lx, ly] of [[-hw + 5, -hh + 5], [hw - 5, -hh + 5], [hw - 5, hh - 5], [-hw + 5, hh - 5], [0, hh - 5], [0, -hh + 5]]) {
      const [x, y] = rot(lx, ly);
      p.rect(x - 1, y - lift, 3, lift, C.steelD).rect(x - 1, y - lift, 1, lift, C.steel);
    }
    const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
    for (let k = 4; k >= 1; k--) p.poly(corners.map(([x, y]) => rot(x, y, lift - k)), k > 2 ? C.woodDD : C.deskEdge);
    p.poly(corners.map(([x, y]) => rot(x, y, lift)), C.desk);
    // desk seams and a light rim
    const seam = (x0, y0, x1, y1) => { const [ax, ay] = rot(x0, y0, lift), [bx, by] = rot(x1, y1, lift); p.line(ax, ay, bx, by, C.deskSeam); };
    seam(0, -hh + 1, 0, hh - 1); seam(-hw + 1, 0, hw - 1, 0);
    // school things on the desks
    const things = ['#3d7cc9', '#c8392f', '#e9a23b', '#5aa84a', '#8e5cc0', '#f4f1e6'];
    for (let i = 0; i < 5; i++) {
      const qx = (i % 2 ? 1 : -1) * (10 + r() * 22), qy = (i % 3 - 1) * 14 + (r() - 0.5) * 8;
      const [x, y] = rot(qx, qy, lift);
      const kind = Math.floor(r() * 4);
      if (kind === 0) p.rect(x - 5, y - 3, 10, 7, '#fbfaf3').rect(x - 4, y - 2, 8, 1, '#c9d3e0').rect(x - 4, y, 8, 1, '#c9d3e0');
      else if (kind === 1) p.rect(x - 5, y - 3, 10, 7, things[Math.floor(r() * 6)]).rect(x - 5, y - 3, 1, 7, 'rgba(0,0,0,0.25)');
      else if (kind === 2) p.rect(x - 6, y - 2, 12, 4, things[Math.floor(r() * 5)]).rect(x - 6, y - 2, 12, 1, 'rgba(255,255,255,0.35)');
      else p.rect(x - 1, y - 6, 3, 7, '#9fd0f0').rect(x - 1, y - 7, 3, 2, '#3d7cc9');
    }
  });
  return { img, ox: ox + 1, oy: oy + 1, poly: [[-hw - 3, -hh - 3], [hw + 3, -hh - 3], [hw + 3, hh + 3], [-hw - 3, hh + 3]].map(([x, y]) => [x * ca - y * sa, x * sa + y * ca]) };
}

// School chair; `face` is where a pupil sitting on it would look.
function chairSprite(face) {
  return outlined(18, 30, p => {
    if (face === 'up') {
      p.rect(3, 17, 2, 13, C.chairD).rect(13, 17, 2, 13, C.chairD).rect(2, 14, 14, 6, C.seat).rect(2, 14, 14, 1, shade(C.seat, 0.25));
      p.rect(3, 4, 2, 14, C.chair).rect(13, 4, 2, 14, C.chair);
      p.rect(1, 2, 16, 8, C.seat).rect(1, 2, 16, 2, shade(C.seat, 0.25)).rect(1, 9, 16, 1, C.seatD);
    } else if (face === 'down') {
      p.rect(3, 1, 2, 16, C.chair).rect(13, 1, 2, 16, C.chair).rect(1, 0, 16, 7, C.seat).rect(1, 6, 16, 1, C.seatD);
      p.rect(2, 16, 14, 5, C.seat).rect(2, 16, 14, 1, shade(C.seat, 0.25)).rect(2, 20, 14, 1, C.seatD);
      p.rect(3, 21, 2, 9, C.chair).rect(13, 21, 2, 9, C.chair).rect(3, 21, 2, 9, C.chairD);
    } else {
      p.rect(2, 2, 3, 20, C.chair).rect(1, 1, 5, 10, C.seat).rect(1, 1, 5, 1, shade(C.seat, 0.25));
      p.rect(2, 17, 14, 4, C.seat).rect(2, 17, 14, 1, shade(C.seat, 0.25));
      p.rect(3, 21, 2, 9, C.chairD).rect(13, 21, 2, 9, C.chair);
    }
  });
}

function teacherDeskSprite() {
  return outlined(100, 52, p => {
    p.rect(0, 0, 100, 12, C.wood).rect(0, 0, 100, 2, C.woodL).rect(0, 11, 100, 1, C.woodD);
    p.rect(2, 12, 96, 36, C.woodD).rect(4, 14, 30, 32, C.wood).rect(66, 14, 30, 32, C.wood);
    for (const y of [16, 26, 36]) p.rect(68, y, 26, 8, C.woodL).rect(68, y + 7, 26, 1, C.woodD).rect(79, y + 3, 4, 2, C.woodDD);
    p.rect(36, 14, 28, 22, shade(C.woodD, -0.15));
    p.rect(2, 48, 6, 4, C.woodDD).rect(92, 48, 6, 4, C.woodDD);
    // on top: exercise books, mug, apple, pen cup
    for (let i = 0; i < 4; i++) p.rect(8, 6 - i * 2, 20, 3, ['#3d7cc9', '#e9a23b', '#c8392f', '#5aa84a'][i]).rect(8, 6 - i * 2, 20, 1, 'rgba(255,255,255,0.4)');
    p.rect(38, 2, 18, 8, '#fbfaf3').rect(40, 4, 12, 1, '#b9c4d2').rect(40, 6, 10, 1, '#b9c4d2');
    p.rect(62, 0, 7, 8, '#f4f1e6').rect(69, 2, 2, 3, '#f4f1e6').rect(63, 1, 5, 2, '#7a4a24');
    p.ellipse(80, 5, 4, 4, '#d6332a').dot(79, 3, '#ff8a80').rect(80, 0, 1, 2, '#5a3b26');
    p.rect(89, 1, 6, 8, '#3d7cc9').rect(90, -2, 1, 3, '#e9a23b').rect(92, -3, 1, 4, '#c8392f');
  });
}

function cabinetSprite() {
  return outlined(72, 50, p => {
    p.rect(0, 8, 72, 42, C.wood).rect(0, 8, 72, 3, C.woodL).rect(0, 47, 72, 3, C.woodDD);
    p.rect(3, 13, 32, 32, C.woodL).rect(37, 13, 32, 32, C.woodL).rect(4, 14, 30, 30, C.wood).rect(38, 14, 30, 30, C.wood);
    p.rect(31, 26, 2, 6, C.woodDD).rect(39, 26, 2, 6, C.woodDD);
    // globe and paper trays on top
    p.rect(10, 6, 12, 2, C.woodDD).rect(15, 2, 2, 5, C.steelD).ellipse(16, -2, 7, 7, '#3d8bd0');
    p.rect(12, -6, 5, 3, '#5aa84a').rect(17, -1, 4, 4, '#5aa84a').rect(11, 0, 3, 2, '#5aa84a').dot(13, -5, '#e8f4ff');
    p.rect(40, 2, 24, 6, '#5d6d7e').rect(41, 0, 22, 3, '#fbfaf3').rect(42, -3, 20, 3, '#e6ecf2');
  });
}

function bookshelfSprite(seed) {
  return outlined(56, 64, p => {
    p.rect(0, 0, 56, 64, C.woodD).rect(0, 0, 56, 4, C.wood);
    const r = rng(seed);
    const cols = ['#c0392b', '#2e86ab', '#e9a23b', '#4f8a35', '#8e44ad', '#f4f1e6', '#d35400', '#f2c94c'];
    for (const sy of [5, 25, 45]) {
      p.rect(2, sy, 52, 16, '#4a3020');
      let x = 3;
      while (x < 51) {
        const bw = 3 + Math.floor(r() * 3), bh = 10 + Math.floor(r() * 5);
        if (x + bw > 53) break;
        if (r() < 0.12) { p.rect(x, sy + 16 - 4, 8, 4, cols[Math.floor(r() * 8)]); x += 9; continue; }
        p.rect(x, sy + 16 - bh, bw, bh, cols[Math.floor(r() * cols.length)]).rect(x, sy + 18 - bh, bw, 1, 'rgba(255,255,255,0.35)');
        x += bw + (r() < 0.15 ? 2 : 0);
      }
      p.rect(0, sy + 16, 56, 3, C.wood);
    }
  });
}

function beanbagSprite(col) {
  return outlined(30, 22, p => {
    p.ellipse(15, 13, 14, 8, shade(col, -0.2)).ellipse(15, 11, 13, 8, col).ellipse(11, 8, 5, 3, shade(col, 0.25));
  });
}

function binSprite() {
  return outlined(16, 18, p => {
    p.rect(1, 3, 14, 15, '#5d6d7e').rect(1, 3, 14, 2, '#7f8fa0').rect(0, 2, 16, 2, '#4a5866');
    p.rect(4, 0, 4, 3, '#fbfaf3').rect(8, 1, 5, 2, '#e6d9b0');
  });
}

function plantPotSprite(seed) {
  return outlined(22, 34, p => {
    const r = rng(seed);
    for (let i = 0; i < 7; i++) {
      const ang = -Math.PI / 2 + (r() - 0.5) * 2.4, d = 4 + r() * 6;
      p.ellipse(11 + Math.cos(ang) * d, 13 + Math.sin(ang) * d, 4, 3, ['#3f7a2e', '#4f8a35', '#6aa84f'][i % 3]);
    }
    p.rect(5, 22, 12, 12, '#c66b3d').rect(4, 20, 14, 3, '#d98454');
  });
}

// The broken glass door leaning against the wall (drawn straight into the room background).
function drawGlassDoor(p, x, y) {
  // y = floor line; the door leans so its top is 3px further left
  const w = 40, h = 86;
  p.rect(x - 4, y - 2, w + 10, 4, 'rgba(40,30,20,0.25)');
  p.poly([[x + 3, y - h], [x + 3 + w, y - h], [x + w, y], [x, y]], '#8d9aa3');
  p.poly([[x + 7, y - h + 5], [x - 1 + w, y - h + 5], [x - 4 + w, y - 6], [x + 4, y - 6]], '#a9d4ec');
  // missing chunk, cracks and highlights
  p.poly([[x + 18, y - 52], [x + 30, y - 44], [x + 26, y - 30], [x + 15, y - 36]], '#c7d9b0');
  p.poly([[x + 19, y - 50], [x + 28, y - 44], [x + 25, y - 33], [x + 16, y - 37]], '#b4c99c');
  const cr = '#f4fbff';
  p.line(x + 22, y - 42, x + 10, y - 74, cr).line(x + 22, y - 42, x + 36, y - 70, cr).line(x + 22, y - 42, x + 8, y - 18, cr);
  p.line(x + 22, y - 42, x + 34, y - 14, cr).line(x + 15, y - 60, x + 26, y - 64, cr).line(x + 12, y - 28, x + 20, y - 22, cr);
  p.line(x + 10, y - 80, x + 14, y - 80, '#ffffff').line(x + 9, y - 76, x + 11, y - 76, '#ffffff');
  p.rect(x + 30, y - 46, 3, 2, '#c9a24a');
  // shards on the floor
  for (const [sx, sy] of [[x - 6, y + 4], [x + 12, y + 6], [x + 30, y + 5], [x + 44, y + 3], [x + 22, y + 8]]) {
    p.poly([[sx, sy], [sx + 4, sy - 2], [sx + 3, sy + 2]], '#cfeeff').dot(sx + 2, sy - 1, '#ffffff');
  }
}

// ---------------------------------------------------------------- schoolyard
function treeSprite(seed, big = true) {
  const w = big ? 112 : 76, h = big ? 140 : 100;
  return outlined(w, h, p => {
    const r = rng(seed), cx = w / 2;
    const th = big ? 44 : 30;
    p.rect(cx - 7, h - th, 14, th, '#6b4a2e').rect(cx - 7, h - th, 4, th, '#86603e').rect(cx + 4, h - th, 3, th, '#4e3420');
    p.rect(cx - 11, h - 4, 22, 4, '#5a3d26').rect(cx - 9, h - 6, 4, 3, '#5a3d26').rect(cx + 5, h - 6, 4, 3, '#5a3d26');
    const greens = ['#3f7a2e', '#4f8a35', '#5f9e3a', '#6aa84f'];
    const autumn = ['#d9a02a', '#e07a2a', '#c9b23a'];
    const crown = big ? 48 : 32, ccy = big ? 52 : 36;
    for (let i = 0; i < (big ? 22 : 14); i++) {
      const ang = r() * Math.PI * 2, d = Math.sqrt(r()) * crown * 0.75;
      const rx = (big ? 16 : 11) + r() * 8, ry = rx * 0.85;
      p.ellipse(cx + Math.cos(ang) * d, ccy + Math.sin(ang) * d * 0.8, rx, ry, greens[i % 3]);
    }
    for (let i = 0; i < (big ? 26 : 16); i++) {
      const ang = r() * Math.PI * 2, d = Math.sqrt(r()) * crown * 0.7;
      const col = r() < 0.22 ? autumn[Math.floor(r() * 3)] : greens[2 + Math.floor(r() * 2)];
      p.ellipse(cx + Math.cos(ang) * d - 4, ccy + Math.sin(ang) * d * 0.8 - 6, 4 + r() * 3, 3 + r() * 2, col);
    }
    for (let i = 0; i < 30; i++) p.dot(cx + (r() - 0.5) * crown * 1.4, ccy + (r() - 0.7) * crown, '#8cc66a');
  });
}

function bushSprite(seed, w = 44) {
  return outlined(w, 28, p => {
    const r = rng(seed);
    for (let i = 0; i < 8; i++) p.ellipse(6 + r() * (w - 12), 15 + r() * 6, 7 + r() * 4, 6 + r() * 3, ['#3f7a2e', '#4f8a35', '#5f9e3a'][i % 3]);
    for (let i = 0; i < 10; i++) p.dot(4 + r() * (w - 8), 8 + r() * 12, '#8cc66a');
    if (r() < 0.5) for (let i = 0; i < 4; i++) p.dot(6 + r() * (w - 12), 10 + r() * 10, '#e0405a');
  });
}

// Small football goal; the opening faces `dir` (+1 = east, -1 = west). Height 34, depth 22.
// Returns the back part (net, far post, crossbar) and the near post as separate sprites.
function goalSprites(dir, mouth) {
  const d = 22, h = 34, w = d + 8, hh = mouth + h + 6;
  const gx = dir > 0 ? d + 2 : 4;                 // goal line inside the sprite
  const bx = gx - dir * d;                         // back of the net
  const back = sprite(w, hh, p => {
    const top = h + 2, y0 = top, y1 = top + mouth;
    const net = 'rgba(255,255,255,0.55)';
    // ground line of the net, back frame and side frames
    p.line(bx, y0, bx, y1, '#d8d8d8').line(gx, y0, bx, y0, '#d8d8d8');
    p.line(bx, y0 - h + 8, bx, y1 - h + 8, '#e8e8e8').line(gx, y0 - h, bx, y0 - h + 8, '#e8e8e8');
    // net mesh: back panel and roof
    for (let y = y0 - h + 8; y < y1; y += 4) p.line(bx, y, bx, y + 1, net);
    for (let k = 0; k <= mouth; k += 5) {
      p.line(bx, y0 - h + 8 + k, bx, y0 + k, net);
      p.line(gx, y0 - h + k, bx, y0 - h + 8 + k, net);
    }
    for (let k = 1; k < 6; k++) { const yy = y0 - h + k * 6; p.line(gx, yy, bx, yy + 1, net); }
    // far post and crossbar
    p.rect(gx - 1, y0 - h, 3, h, '#ffffff').rect(gx + (dir > 0 ? 1 : -1), y0 - h, 1, h, '#c9c9c9');
    p.rect(gx - 1, y0 - h, 3, mouth + 2, '#ffffff').rect(gx - 1, y0 - h, 1, mouth + 2, '#d0d0d0');
  });
  const post = outlined(3, h, p => p.rect(0, 0, 3, h, '#ffffff').rect(2, 0, 1, h, '#c9c9c9'), '#5a5a5a');
  return { back, post, gx, top: h + 2 };
}

function climbingFrameSprite() {
  return outlined(190, 96, p => {
    const post = (x, y0) => p.rect(x, y0, 6, 96 - y0, '#9a6c3c').rect(x, y0, 2, 96 - y0, '#b98a52').rect(x + 5, y0, 1, 96 - y0, '#6b4528');
    // left tower with a platform and a little roof
    post(4, 20); post(46, 20);
    p.rect(2, 44, 52, 8, '#b98a52').rect(2, 44, 52, 2, '#d8a868').rect(2, 51, 52, 1, '#6b4528');
    p.poly([[0, 22], [28, 6], [56, 22]], '#c0503c').poly([[4, 22], [28, 9], [52, 22]], '#d8664c').rect(0, 21, 56, 2, '#8a3a2a');
    for (let y = 56; y < 92; y += 8) p.rect(14, y, 26, 2, '#b98a52');
    p.rect(12, 52, 3, 44, '#9a6c3c').rect(39, 52, 3, 44, '#9a6c3c');
    // monkey bars with hanging rings to the right tower
    post(140, 30); post(180, 30);
    p.rect(50, 30, 136, 6, '#b98a52').rect(50, 30, 136, 2, '#d8a868').rect(50, 35, 136, 1, '#6b4528');
    for (let i = 0; i < 7; i++) {
      const rx = 64 + i * 11, rl = 8 + (i % 2) * 3;
      p.rect(rx, 36, 1, rl, '#5a5a5a');
      p.ring(rx, 36 + rl + 4, 3, 3, ['#d8332a', '#e86a2a', '#d8332a', '#2a6ad8'][i % 4]).ring(rx, 36 + rl + 4, 2, 2, ['#d8332a', '#e86a2a', '#d8332a', '#2a6ad8'][i % 4]);
    }
    p.rect(138, 60, 48, 6, '#b98a52').rect(138, 60, 48, 2, '#d8a868');
    // climbing net between the posts on the right
    for (let x = 146; x < 180; x += 5) p.line(x, 66, x + 4, 94, '#e8d6b0');
    for (let y = 70; y < 94; y += 6) p.line(146, y, 180, y, '#e8d6b0');
  });
}

// dir: +1 hoop on the left looking east, -1 on the right looking west
function hoopSprite(dir) {
  return outlined(30, 86, p => {
    const px = dir > 0 ? 3 : 23;
    p.rect(px, 14, 4, 72, '#7d868c').rect(px, 14, 1, 72, '#a9b2b8').rect(px - 3, 82, 10, 4, '#5d6268');
    const bx = dir > 0 ? 8 : 14;
    p.rect(px + (dir > 0 ? 3 : -4), 22, 5, 3, '#7d868c');
    p.poly([[bx, 6], [bx + 8, 2], [bx + 8, 30], [bx, 34]], '#f4f4f0');
    p.poly([[bx + 2, 15], [bx + 6, 13], [bx + 6, 22], [bx + 2, 24]], '#d8332a');
    p.poly([[bx + 3, 16], [bx + 5, 15], [bx + 5, 21], [bx + 3, 22]], '#f4f4f0');
    const rx = dir > 0 ? bx + 14 : bx - 6;
    p.ring(rx, 26, 6, 2, '#e86a1a').ring(rx, 26, 5, 2, '#e86a1a');
    for (let i = -4; i <= 4; i += 2) p.line(rx + i, 28, rx + i * 0.6, 37, '#ffffff');
    p.line(rx - 4, 32, rx + 4, 32, '#ffffff');
  });
}

function pingPongSprite() {
  return outlined(96, 58, p => {
    // concrete base and legs
    p.rect(14, 30, 12, 26, '#8d9296').rect(70, 30, 12, 26, '#8d9296').rect(14, 30, 12, 3, '#a9aeb2').rect(70, 30, 12, 3, '#a9aeb2');
    p.rect(0, 20, 96, 12, '#6c7a74').rect(0, 20, 96, 2, '#8a9a92');
    p.rect(0, 0, 96, 22, '#3f6f5a').rect(1, 1, 94, 20, '#4b8268');
    p.rect(1, 1, 94, 1, '#ffffff').rect(1, 20, 94, 1, '#ffffff').rect(1, 1, 1, 20, '#ffffff').rect(94, 1, 1, 20, '#ffffff');
    p.rect(2, 10, 92, 1, 'rgba(255,255,255,0.6)');
    // metal net
    p.rect(47, -6, 2, 28, '#c9cfd3').rect(46, -7, 4, 2, '#7d868c').rect(46, 20, 4, 2, '#7d868c');
    for (let y = -4; y < 20; y += 3) p.dot(48, y, '#7d868c');
  });
}

// Slide running from the top of the stairs (east, high) down to the yard (west).
function slideSprite(len) {
  const h = 40, hh = h + 16;
  return outlined(len, hh, p => {
    const yAt = x => Math.round(hh - 8 - h * Math.pow(x / len, 1.3));
    // supports
    for (const sx of [len * 0.45, len * 0.75, len - 10]) {
      const y = yAt(sx);
      p.rect(sx, y + 6, 3, hh - y - 6, C.steelD).rect(sx, y + 6, 1, hh - y - 6, C.steel);
    }
    // ladder platform at the top
    p.rect(len - 18, hh - h - 14, 16, 4, '#9a6c3c').rect(len - 4, hh - h - 26, 3, h + 26, C.steelD).rect(len - 18, hh - h - 26, 3, h + 26, C.steelD);
    for (let y = hh - h - 20; y < hh; y += 7) p.rect(len - 17, y, 14, 2, C.steel);
    // chute
    for (let x = 0; x < len - 16; x++) {
      const y = yAt(x);
      p.rect(x, y, 1, 3, '#b8c2c8').rect(x, y + 3, 1, 5, '#dde4e8').rect(x, y + 4, 1, 1, '#ffffff').rect(x, y + 8, 1, 2, '#8d969c');
    }
    p.rect(0, hh - 10, 8, 4, '#dde4e8');
  });
}
function slideHeight(len, x) { return 40 * Math.pow(clamp(x / len, 0, 1), 1.3); }

// Galvanised railing to sit on.
function railingSprite(len) {
  return outlined(len, 30, p => {
    for (let x = 0; x < len; x += 22) p.rect(x, 2, 3, 28, '#8d969c').rect(x, 2, 1, 28, '#c4ccd1');
    p.rect(len - 3, 2, 3, 28, '#8d969c');
    p.rect(0, 0, len, 4, '#aab3b9').rect(0, 0, len, 1, '#e4eaee').rect(0, 3, len, 1, '#6c7277');
    p.rect(0, 14, len, 2, '#8d969c').rect(0, 14, len, 1, '#c4ccd1');
  });
}

// One 40px segment of the low stone wall running north-south (top cap visible, height 20).
function wallSegment(len, withEnd) {
  const h = 20;
  return outlined(20, len + (withEnd ? h : 0), p => {
    const r = rng(len * 7 + (withEnd ? 3 : 1));
    p.rect(0, 0, 20, len, '#b6b2a8').rect(0, 0, 3, len, '#8f8b82').rect(17, 0, 3, len, '#cfcbc1');
    for (let y = 0; y < len; y += 10) p.rect(3, y, 14, 1, '#9e9a91');
    for (let i = 0; i < len / 3; i++) p.dot(3 + r() * 14, r() * len, r() < 0.5 ? '#a5a197' : '#c4c0b6');
    if (withEnd) {
      p.rect(0, len, 20, h, '#9d988d');
      for (let y = len; y < len + h; y += 7) p.rect(0, y, 20, 1, '#7f7a70');
      p.rect(9, len, 1, 7, '#7f7a70').rect(4, len + 7, 1, 7, '#7f7a70').rect(14, len + 7, 1, 7, '#7f7a70').rect(9, len + 14, 1, 6, '#7f7a70');
    }
  });
}

function benchSprite() {
  return outlined(50, 22, p => {
    p.rect(3, 12, 3, 10, '#5d6268').rect(44, 12, 3, 10, '#5d6268');
    p.rect(0, 0, 50, 4, '#b98a52').rect(0, 0, 50, 1, '#d8a868').rect(0, 5, 50, 3, '#a87a44');
    p.rect(0, 10, 50, 4, '#c99a5e').rect(0, 10, 50, 1, '#e0b77e').rect(0, 13, 50, 1, '#8a5a32');
  });
}

function wheelieBinSprite() {
  return outlined(20, 30, p => {
    p.rect(1, 6, 18, 22, '#2e3236').rect(1, 6, 2, 22, '#43484e').rect(0, 2, 20, 5, '#3a3f45').rect(0, 2, 20, 1, '#5a6068');
    p.ellipse(4, 28, 2, 2, '#1b1d20').ellipse(16, 28, 2, 2, '#1b1d20');
    p.rect(6, 12, 8, 6, '#4a5056');
  });
}

// Coloured pillar of the covered walkway (yellow / red, like the real ones) with a roof beam stub.
function pillarSprite(col, beamLen) {
  return outlined(10, 76 + beamLen, p => {
    p.rect(0, 0, 10, beamLen + 6, '#55595e').rect(0, 0, 10, 2, '#7a7f85');
    p.rect(3, beamLen + 6, 4, 70, col).rect(3, beamLen + 6, 1, 70, shade(col, 0.35)).rect(6, beamLen + 6, 1, 70, shade(col, -0.3));
    p.rect(2, beamLen + 72, 6, 4, '#6c7277');
  });
}

function barrierPostSprite() {
  return outlined(4, 18, p => {
    for (let y = 0; y < 18; y += 4) p.rect(0, y, 4, 2, '#d8332a').rect(0, y + 2, 4, 2, '#f4f4f0');
  });
}

function signSprite(lines, w = 50) {
  return outlined(w, 40, p => {
    p.rect(w / 2 - 1, 18, 3, 22, '#7d868c');
    p.rect(0, 0, w, 20, '#c8392f').rect(1, 1, w - 2, 18, '#f4f4f0');
    lines.forEach((ln, i) => p.text(ln, (w - textWidth(ln)) / 2, 3 + i * 7, '#c8392f'));
  });
}

function ballFrames() {
  return [0, 1, 2].map(k => outlined(7, 7, p => {
    p.ellipse(3, 3, 3, 3, '#f4f4f0');
    const spots = [[[3, 3], [1, 1], [5, 5]], [[2, 3], [5, 1], [4, 5]], [[4, 3], [1, 4], [5, 2]]][k];
    for (const [x, y] of spots) p.dot(x, y, '#2b2b2b');
    p.dot(2, 1, '#ffffff');
  }, '#3a3a3a'));
}

function puddleSprite() {
  return sprite(40, 18, p => {
    p.ellipse(20, 9, 18, 7, '#7d6b3a').ellipse(18, 8, 13, 5, '#8f7d44').ellipse(24, 10, 6, 2, '#9fd27a');
    p.dot(14, 6, '#c9d68a').dot(26, 8, '#c9d68a');
  });
}
