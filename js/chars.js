'use strict';
// Characters: Leon and Jonah come from their 8-bit art sheets, everybody else is drawn here.

// ---------------------------------------------------------------- sheet characters (Leon, Jonah)
// Sheet layout: front | back | side (facing right), all frames the same size.
class SheetChar {
  constructor(img, fw, split) {
    this.img = img; this.fw = fw; this.fh = img.height; this.split = split; this.mid = Math.floor(fw / 2);
  }
  // (x, y) is the point between the feet; dip > 0 bends the knees by that many pixels.
  draw(ctx, x, y, dir, walkT, moving, dip = 0) {
    const { img, fw, fh, split: S, mid: M } = this;
    const fi = dir === 'up' ? 1 : dir === 'down' ? 0 : 2;
    const sx0 = fi * fw, dx = Math.round(x - fw / 2), dy = Math.round(y - fh + 1);
    const ph = moving ? Math.floor(walkT * 9) % 4 : 1;
    const bob = moving && ph % 2 === 1 ? 1 : 0;
    const lUp = ph === 0 ? 2 : 0, rUp = ph === 2 ? 2 : 0, LH = fh - S, d = Math.round(dip);
    ctx.save();
    if (dir === 'left') { ctx.translate(dx * 2 + fw, 0); ctx.scale(-1, 1); }
    ctx.drawImage(img, sx0, S, M, LH, dx, dy + S - lUp + d, M, LH - d);
    ctx.drawImage(img, sx0 + M, S, fw - M, LH, dx + M, dy + S - rUp + d, fw - M, LH - d);
    ctx.drawImage(img, sx0, 0, fw, S, dx, dy + bob + d, fw, S);
    ctx.restore();
  }
  // A single extra frame of the sheet (e.g. Kavita's kick = frame 3), drawn in one piece.
  drawFrame(ctx, x, y, fi, flip) {
    const { img, fw, fh } = this, dx = Math.round(x - fw / 2), dy = Math.round(y - fh + 1);
    ctx.save();
    if (flip) { ctx.translate(dx * 2 + fw, 0); ctx.scale(-1, 1); }
    ctx.drawImage(img, fi * fw, 0, fw, fh, dx, dy, fw, fh);
    ctx.restore();
  }
  // Lying flat on the belly (seen from above: back of the head and back), head to the left;
  // (x, y) is the middle of the body on the floor.
  drawLying(ctx, x, y) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.rotate(-Math.PI / 2);
    ctx.drawImage(this.img, this.fw, 0, this.fw, this.fh, -this.fw / 2, -this.fh / 2, this.fw, this.fh);
    ctx.restore();
  }
  // Only the top `rows` of the front view, e.g. a head peeking out of a bush.
  drawPeek(ctx, x, y, rows) {
    ctx.drawImage(this.img, 0, 0, this.fw, rows, Math.round(x - this.fw / 2), Math.round(y - rows), this.fw, rows);
  }
}

// ---------------------------------------------------------------- procedural kids
// look: { skin, hair, style, shirt, pants, shoes, skirt, shorts, stripes, bib, cap, accent, short }
const KID_W = 34, KID_H = 58;
const kidCache = new Map();
let kidLookId = 0;

function kidColors(L) {
  const shoes = L.shoes || '#3a3a46';
  return {
    skin: L.skin, skinD: shade(L.skin, -0.13), skinL: shade(L.skin, 0.18),
    hair: L.hair, hairD: shade(L.hair, -0.32), hairL: shade(L.hair, 0.28),
    shirt: L.shirt, shirtD: shade(L.shirt, -0.25), shirtL: shade(L.shirt, 0.22),
    pants: L.pants, pantsD: shade(L.pants, -0.25), pantsL: shade(L.pants, 0.18),
    shoes, shoesL: shade(shoes, 0.45), eye: '#3b2416', lip: '#b8584a', mouth: '#6e2420',
    blush: shade(L.skin, -0.05) === L.skin ? '#f0a090' : '#f2a28e',
  };
}

// Half width of the head at row y (head rows 3..27, centred between pixel 16 and 17).
function headHW(y) {
  const t = (y - 15) / 12.5;
  return Math.round(12 * Math.sqrt(Math.max(0, 1 - t * t)));
}

function kidFrame(L, dir, frame = 1, pose = 'stand', mood = {}) {
  if (!L.id) L.id = ++kidLookId;
  const key = `${L.id}|${dir}|${frame}|${pose}|${mood.mouth || ''}|${mood.eyes || ''}|${mood.sweat ? 1 : 0}`;
  let c = kidCache.get(key);
  if (!c) {
    c = outlined(KID_W, KID_H, p => drawKid(p, L, kidColors(L), dir, frame, pose, mood));
    kidCache.set(key, c);
  }
  return c;
}

function drawKid(p, L, c, dir, f, pose, mood) {
  const cx = 17, walking = pose === 'walk', sitting = pose === 'sit';
  const bob = walking && f % 2 === 1 ? 1 : 0;
  const oy = (sitting ? 5 : 0) + bob;
  if (dir === 'side') return drawKidSide(p, L, c, f, pose, mood, oy);
  const back = dir === 'up';
  const bare = L.skirt || L.shorts;
  // ---- legs and shoes
  if (sitting) {
    const sw = f % 2;
    p.rect(cx - 8, 47, 16, 4, bare ? c.skin : c.pants).rect(cx - 8, 47, 16, 1, bare ? c.skinL : c.pantsL);
    if (L.skirt) p.rect(cx - 9, 44, 18, 5, L.skirt).rect(cx - 9, 44, 18, 1, shade(L.skirt, 0.2));
    if (L.shorts) p.rect(cx - 8, 46, 16, 3, c.pants);
    const legC = bare ? c.skin : c.pants, legD = bare ? c.skinD : c.pantsD;
    p.rect(cx - 7, 51, 5, 3, legC).rect(cx + 2, 51, 5, 3, legC).rect(cx - 3, 51, 1, 3, legD).rect(cx + 6, 51, 1, 3, legD);
    p.rect(cx - 8 - sw, 54, 7, 3, c.shoes).rect(cx + 1 + sw, 54, 7, 3, c.shoes);
    if (!back) p.rect(cx - 8 - sw, 54, 7, 1, c.shoesL).rect(cx + 1 + sw, 54, 7, 1, c.shoesL);
  } else {
    const lUp = walking && f === 0 ? 2 : 0, rUp = walking && f === 2 ? 2 : 0;
    const legC = bare ? c.skin : c.pants, legD = bare ? c.skinD : c.pantsD;
    for (const [lx, up] of [[cx - 7, lUp], [cx + 1, rUp]]) {
      p.rect(lx, 43, 6, 9 - up, legC).rect(lx + (lx < cx ? 5 : 0), 43, 1, 9 - up, legD);
      if (!bare) p.rect(lx + 1, 46, 1, 3 - up > 0 ? 3 : 1, c.pantsL);
      if (L.socks && bare) p.rect(lx, 49 - up, 6, 3, L.socks);
      const sy = 52 - up;
      p.rect(lx - (lx < cx ? 1 : 0), sy, 7, 5, c.shoes);
      if (!back) p.rect(lx - (lx < cx ? 1 : 0), sy + 2, 7, 2, c.shoesL).rect(lx - (lx < cx ? 1 : 0), sy + 4, 7, 1, shade(c.shoes, -0.3));
      else p.rect(lx - (lx < cx ? 1 : 0), sy, 7, 1, shade(c.shoes, 0.2));
    }
    if (L.shorts) p.rect(cx - 8, 42, 16, 4, c.pants).rect(cx - 8, 42, 16, 1, c.pantsL);
  }
  // ---- torso
  const ty = 28 + oy;
  if (L.skirt) {
    const sk = L.skirt;
    p.poly([[cx - 9, ty + 12], [cx + 9, ty + 12], [cx + 11, ty + 19], [cx - 11, ty + 19]], sk);
    p.rect(cx - 10, ty + 18, 20, 1, shade(sk, -0.25));
    for (let x = cx - 7; x < cx + 8; x += 4) p.rect(x, ty + 14, 1, 5, shade(sk, -0.15));
  }
  const tw = L.wide ? 10 : 9;   // half torso width ('wide' = a bit broader build)
  p.rect(cx - tw, ty, tw * 2, 15, c.shirt);
  p.rect(cx - tw, ty, 2, 15, c.shirtD).rect(cx + tw - 2, ty, 2, 15, c.shirtD);
  if (L.stripes) for (let y = ty + 3; y < ty + 15; y += 4) p.rect(cx - tw, y, tw * 2, 2, L.stripes);
  if (!back && L.print) drawPrint(p, L.print, cx, ty);
  if (L.bib) {
    p.rect(cx - 8, ty + 1, 16, 14, L.bib).rect(cx - 8, ty + 1, 16, 1, shade(L.bib, 0.3)).rect(cx - 8, ty + 13, 16, 2, shade(L.bib, -0.2));
    if (back) p.text(String(L.number || 7), cx - 1, ty + 5, shade(L.bib, -0.45));
  }
  p.rect(cx - tw, ty + 14, tw * 2, 1, c.shirtD);
  // ---- arms
  const swingL = walking ? (f === 0 ? 1 : f === 2 ? -1 : 0) : 0;
  const arm = (ax, sw) => {
    const sl = L.short ? 5 : 11;
    p.rect(ax, ty + 1 + sw, 3, sl, c.shirt).rect(ax + (ax < cx ? 0 : 2), ty + 1 + sw, 1, sl, c.shirtD);
    if (L.short) p.rect(ax, ty + 6 + sw, 3, 6, c.skin);
    p.rect(ax, ty + 12 + sw, 3, 3, c.skin).rect(ax, ty + 14 + sw, 3, 1, c.skinD);
  };
  if (pose === 'cheer') {
    // both arms up
    for (const ax of [cx - tw - 3, cx + tw]) {
      p.rect(ax, ty - 12, 3, 14, L.short ? c.skin : c.shirt).rect(ax, ty - 15, 3, 3, c.skin);
      if (L.short) p.rect(ax, ty - 2, 3, 4, c.shirt);
    }
    p.rect(cx - 2, 25 + oy, 4, 4, c.skinD);
    drawHead(p, L, c, cx, oy, back, mood);
    return;
  }
  arm(cx - tw - 3, swingL);
  if (pose === 'wipe') {
    const wx = cx + tw + (f ? 2 : 0);
    p.rect(wx, ty - 14, 3, 15, c.shirt).rect(wx + 2, ty - 14, 1, 15, c.shirtD);
    if (L.tool === 'chalk') p.rect(wx, ty - 17, 3, 3, c.skin).rect(wx + 1, ty - 20, 1, 3, '#f4f4f0');
    else p.rect(wx - 1, ty - 19, 5, 5, '#f2c94c').rect(wx - 1, ty - 19, 5, 1, '#f8e08a').rect(wx, ty - 15, 3, 1, c.skin);
  } else arm(cx + tw, -swingL);
  // ---- neck and head
  p.rect(cx - 2, 25 + oy, 4, 4, c.skinD);
  drawHead(p, L, c, cx, oy, back, mood);
}

function drawPrint(p, kind, cx, ty) {
  if (kind === 'star') p.rect(cx - 1, ty + 4, 2, 6, '#ffd23f').rect(cx - 3, ty + 6, 6, 2, '#ffd23f');
  else if (kind === 'ball') p.ellipse(cx - 1, ty + 7, 3, 3, '#ffffff').rect(cx - 2, ty + 6, 2, 2, '#2b2b2b');
  else if (kind === 'heart') p.text('♥', cx - 2, ty + 5, '#ff7a9a');
  else if (kind === 'dino') p.rect(cx - 4, ty + 7, 7, 4, '#5ccf5c').rect(cx + 1, ty + 4, 3, 4, '#5ccf5c').rect(cx - 5, ty + 9, 2, 1, '#5ccf5c').dot(cx + 2, ty + 5, '#1b1b1b');
  else if (kind === 'num') p.text('10', cx - 4, ty + 5, '#ffffff');
}

function drawHead(p, L, c, cx, oy, back, mood) {
  const st = L.style || 'short';
  const longHair = st === 'long' || st === 'braid';
  // long hair behind the shoulders
  if (longHair) p.rect(cx - 13, 12 + oy, 26, back ? 24 : 21, c.hair).rect(cx - 13, (back ? 35 : 32) + oy, 26, 1, c.hairD);
  // head
  for (let y = 3; y <= 27; y++) {
    const hw = headHW(y);
    p.rect(cx - hw, y + oy, hw * 2, 1, c.skin);
    if (y > 20) { p.dot(cx - hw, y + oy, c.skinD); p.dot(cx + hw - 1, y + oy, c.skinD); }
  }
  if (!longHair) { p.rect(cx - 14, 15 + oy, 2, 4, c.skin).rect(cx + 12, 15 + oy, 2, 4, c.skin).dot(cx - 13, 16 + oy, c.skinD).dot(cx + 12, 16 + oy, c.skinD); }
  // hair
  const fr = x => {
    const dx = x - 16.5, ax = Math.abs(dx), jag = (x * 5) % 3 === 0 ? 1 : 0;
    switch (st) {
      case 'bowl': return ax > 9 ? 19 : 12;
      case 'spiky': return ax > 9 ? 15 : 9 + jag;
      case 'buzz': return ax > 10 ? 12 : 7;
      case 'curly': return ax > 9 ? 17 : 10 + ((x % 3 === 0) ? 2 : 0);
      case 'long': case 'braid': return ax > 8 ? 30 : 9 + jag;
      case 'pigtails': case 'ponytail': return ax > 9 ? 14 : 9 + jag;
      case 'bob': return ax > 9 ? 23 : ax > 7 ? 12 : 9 + jag;
      case 'cap': return ax > 9 ? 14 : 9;
      default: return ax > 9 ? 16 : 10 + jag;
    }
  };
  for (let y = 1; y <= 30; y++) {
    const hw = Math.max(headHW(y) + 1, longHair && y > 12 ? 13 : 0);
    if (hw <= 1) continue;
    for (let x = cx - hw; x < cx + hw; x++) {
      if (back ? (y <= (st === 'bob' ? 26 : 24) || (longHair && y <= 34)) : y <= fr(x)) {
        const edge = !back && y === fr(x);
        p.dot(x, y + oy, edge ? c.hairD : ((x + y * 3) % 7 === 0 ? c.hairL : (x * y) % 5 === 0 ? c.hairD : c.hair));
      }
    }
  }
  // highlight on top
  for (let x = cx - 6; x < cx + 4; x += 2) p.dot(x, 3 + oy, c.hairL);
  if (st === 'spiky') for (let x = cx - 9; x < cx + 9; x += 3) p.rect(x, oy, 2, 3, c.hair).dot(x, oy, c.hairL);
  if (st === 'curly') for (let x = cx - 12; x < cx + 12; x += 4) p.ellipse(x + 2, 2 + oy, 2, 2, c.hair);
  if (st === 'pigtails') {
    for (const sx of [-1, 1]) {
      const tx = cx + sx * 15 - (sx > 0 ? 1 : 0);
      p.ellipse(tx, 20 + oy, 3, 6, c.hair).dot(tx, 16 + oy, c.hairL);
      p.rect(tx - 1, 13 + oy, 3, 2, L.accent || '#e25a8a');
    }
  }
  if (st === 'ponytail' && back) { p.ellipse(cx, 28 + oy, 3, 7, c.hair).rect(cx - 2, 21 + oy, 4, 2, L.accent || '#5aa0e2'); }
  if (st === 'braid' && back) for (let y = 30; y < 42; y += 3) p.rect(cx - 2, y + oy, 4, 2, c.hairD);
  if (st === 'cap') {
    const cc = L.cap || '#d94a3a';
    p.ellipse(cx, 7 + oy, 12, 6, cc).rect(cx - 12, 7 + oy, 24, 4, cc).rect(cx - 12, 10 + oy, 24, 1, shade(cc, -0.3));
    if (!back) p.rect(cx - 9, 11 + oy, 18, 2, shade(cc, -0.15)).rect(cx - 2, 4 + oy, 4, 3, '#ffffff');
    else p.rect(cx - 3, 9 + oy, 6, 2, shade(cc, -0.35));
  }
  if (L.band && !back) p.rect(cx - 11, 8 + oy, 22, 2, L.band);
  if (back) {
    p.rect(cx - 5, 25 + oy, 10, 3, c.skin).rect(cx - 5, 25 + oy, 10, 1, c.hairD);
    if (!longHair && st !== 'pigtails') p.rect(cx - 14, 15 + oy, 2, 4, c.skin).rect(cx + 12, 15 + oy, 2, 4, c.skin);
    return;
  }
  // ---- face
  const eyes = mood.eyes || 'open';
  const ey = 16 + oy;
  for (const [ex, right] of [[cx - 6, false], [cx + 3, true]]) {
    p.rect(ex, ey - 2, 3, 1, c.hairD);
    if (eyes === 'open') {
      p.rect(ex, ey, 3, 1, c.eye);
      if (!right) p.dot(ex, ey + 1, '#ffffff').dot(ex + 1, ey + 1, '#dbe9ff').dot(ex + 2, ey + 1, c.eye).rect(ex + 1, ey + 2, 2, 1, c.eye);
      else p.dot(ex, ey + 1, '#dbe9ff').dot(ex + 1, ey + 1, c.eye).dot(ex + 2, ey + 1, '#ffffff').rect(ex, ey + 2, 2, 1, c.eye);
    } else if (eyes === 'closed') {
      p.dot(ex + 1, ey + 1, c.eye).dot(ex, ey + 2, c.eye).dot(ex + 2, ey + 2, c.eye);
    } else if (eyes === 'wince') {
      if (!right) p.dot(ex, ey, c.eye).dot(ex + 1, ey + 1, c.eye).dot(ex + 2, ey + 1, c.eye).dot(ex, ey + 2, c.eye);
      else p.dot(ex + 2, ey, c.eye).dot(ex + 1, ey + 1, c.eye).dot(ex, ey + 1, c.eye).dot(ex + 2, ey + 2, c.eye);
    } else p.rect(ex, ey + 1, 3, 1, c.eye);
  }
  p.rect(cx - 10, 19 + oy, 2, 1, c.blush).rect(cx + 8, 19 + oy, 2, 1, c.blush);
  p.rect(cx - 1, 19 + oy, 2, 1, c.skinD);
  const my = 22 + oy, m = mood.mouth || 'smile';
  if (m === 'smile') p.rect(cx - 2, my, 4, 1, c.lip).dot(cx - 3, my - 1, c.lip).dot(cx + 2, my - 1, c.lip);
  else if (m === 'open') p.rect(cx - 2, my - 1, 4, 2, c.mouth).rect(cx - 1, my + 1, 2, 1, '#e0716a');
  else if (m === 'o') p.rect(cx - 1, my - 2, 2, 4, c.mouth).dot(cx - 2, my - 1, c.mouth).dot(cx + 1, my - 1, c.mouth).dot(cx - 2, my, c.mouth).dot(cx + 1, my, c.mouth);
  else if (m === 'grimace') p.rect(cx - 3, my - 1, 6, 2, '#ffffff').frame(cx - 4, my - 2, 8, 4, c.mouth).dot(cx, my - 1, c.mouth);
  else if (m === 'grin') p.rect(cx - 3, my - 1, 6, 1, '#ffffff').rect(cx - 3, my, 6, 1, c.mouth).dot(cx - 4, my - 2, c.lip).dot(cx + 3, my - 2, c.lip);
  else p.rect(cx - 2, my, 4, 1, c.lip);
  if (L.freckles) p.dot(cx - 8, 20 + oy, c.skinD).dot(cx - 6, 21 + oy, c.skinD).dot(cx + 5, 21 + oy, c.skinD).dot(cx + 7, 20 + oy, c.skinD);
  if (L.glasses) { p.frame(cx - 7, ey - 1, 5, 5, '#3a3a46').frame(cx + 2, ey - 1, 5, 5, '#3a3a46').rect(cx - 2, ey + 1, 4, 1, '#3a3a46'); }
  if (mood.sweat) p.rect(cx + 11, 7 + oy, 2, 3, '#bfe4ff').dot(cx + 11, 6 + oy, '#bfe4ff').dot(cx + 12, 9 + oy, '#ffffff');
}

// Facing right. Sitting means sitting sideways on a fence or wall.
function drawKidSide(p, L, c, f, pose, mood, oy) {
  const cx = 17, walking = pose === 'walk', sitting = pose === 'sit';
  const bare = L.skirt || L.shorts;
  const legC = bare ? c.skin : c.pants;
  if (pose === 'kick') {
    // standing leg plus the kicking leg swung forward
    p.rect(cx - 3, 43, 5, 9, bare ? c.skinD : c.pantsD).rect(cx - 4, 52, 8, 5, shade(c.shoes, -0.25));
    p.rect(cx, 41, 11, 5, legC).rect(cx + 10, 37, 5, 6, legC).rect(cx + 10, 33, 7, 5, c.shoes).rect(cx + 15, 33, 2, 2, c.shoesL);
    if (L.shorts || L.skirt) p.rect(cx - 4, 41, 9, 4, L.skirt || c.pants);
  } else if (sitting) {
    p.rect(cx - 4, 46, 12, 4, legC).rect(cx - 4, 46, 12, 1, bare ? c.skinL : c.pantsL);
    const sw = f % 2;
    p.rect(cx + 4 + sw, 50, 4, 5, legC).rect(cx + 3 + sw, 54, 7, 3, c.shoes).rect(cx + 8 + sw, 54, 2, 1, c.shoesL);
    if (L.skirt) p.rect(cx - 6, 43, 13, 4, L.skirt);
  } else {
    const off = walking ? [3, 0, -3, 0][f] : 0;
    // far leg first (darker)
    const farC = bare ? c.skinD : c.pantsD;
    p.rect(cx - 2 - off, 43, 5, 9, farC).rect(cx - 3 - off, 52, 8, 5, shade(c.shoes, -0.25));
    p.rect(cx - 2 + off, 43, 5, 9, legC).rect(cx - 3 + off, 52, 8, 5, c.shoes).rect(cx + 3 + off, 52, 2, 2, c.shoesL).rect(cx - 3 + off, 56, 8, 1, shade(c.shoes, -0.35));
    if (L.socks && bare) p.rect(cx - 2 + off, 49, 5, 3, L.socks);
    if (L.shorts) p.rect(cx - 4, 42, 10, 4, c.pants);
  }
  const ty = 28 + oy;
  if (L.skirt && !sitting && pose !== 'kick') p.poly([[cx - 6, ty + 12], [cx + 6, ty + 12], [cx + 8, ty + 19], [cx - 8, ty + 19]], L.skirt);
  p.rect(cx - 6, ty, 12, 15, c.shirt).rect(cx - 6, ty, 2, 15, c.shirtD).rect(cx + 5, ty, 1, 15, c.shirtL);
  if (L.stripes) for (let y = ty + 3; y < ty + 15; y += 4) p.rect(cx - 6, y, 12, 2, L.stripes);
  if (L.bib) p.rect(cx - 5, ty + 1, 10, 14, L.bib).rect(cx - 5, ty + 13, 10, 2, shade(L.bib, -0.2));
  // arm
  if (pose === 'paddle') {
    const up = f ? -2 : 1;
    p.rect(cx - 1, ty + 2, 4, 4, c.shirt).rect(cx + 2, ty + 3 + up, 7, 3, c.shirt).rect(cx + 8, ty + 3 + up, 3, 3, c.skin);
    p.ellipse(cx + 14, ty + 1 + up, 3, 4, '#c8392f').rect(cx + 11, ty + 4 + up, 2, 2, '#7a4f2e');
  } else {
    const sw = walking ? [-2, 0, 2, 0][f] : sitting ? 2 : 0;
    p.rect(cx - 2 + sw, ty + 1, 4, L.short ? 5 : 11, c.shirt).rect(cx - 2 + sw, ty + 1, 1, 11, c.shirtD);
    if (L.short) p.rect(cx - 2 + sw, ty + 6, 4, 6, c.skin);
    p.rect(cx - 2 + sw, ty + 12, 4, 3, c.skin);
  }
  p.rect(cx - 1, 25 + oy, 4, 4, c.skinD);
  // head (centre shifted one pixel forward)
  const st = L.style || 'short', longHair = st === 'long' || st === 'braid';
  if (longHair) p.rect(cx - 11, 12 + oy, 12, 22, c.hair).rect(cx - 11, 33 + oy, 12, 1, c.hairD);
  for (let y = 3; y <= 27; y++) { const hw = headHW(y); p.rect(cx + 1 - hw, y + oy, hw * 2, 1, c.skin); }
  p.rect(cx + 12, 18 + oy, 1, 2, c.skin).dot(cx + 12, 19 + oy, c.skinD);
  // hair: whole back half plus a fringe at the front
  for (let y = 1; y <= 24; y++) {
    const hw = headHW(y) + 1;
    for (let x = cx + 1 - hw; x < cx + 1 + hw; x++) {
      const front = x - cx;
      const limit = st === 'buzz' ? (front > 0 ? 7 : 14) : st === 'bowl' ? (front > 6 ? 12 : 21) : st === 'bob' ? (front > 4 ? 10 : front > 0 ? 14 : 24) : (front > 4 ? 10 : front > 0 ? 13 : (longHair ? 30 : 20));
      if (y <= limit) p.dot(x, y + oy, (x * y) % 6 === 0 ? c.hairL : (x + y) % 5 === 0 ? c.hairD : c.hair);
    }
  }
  if (st === 'spiky') for (let x = cx - 8; x < cx + 9; x += 3) p.rect(x, oy, 2, 3, c.hair);
  if (st === 'pigtails') { p.ellipse(cx - 11, 20 + oy, 3, 6, c.hair); p.rect(cx - 12, 13 + oy, 3, 2, L.accent || '#e25a8a'); }
  if (st === 'ponytail') { p.ellipse(cx - 12, 20 + oy, 3, 7, c.hair); p.rect(cx - 11, 13 + oy, 2, 3, L.accent || '#5aa0e2'); }
  if (st === 'cap') {
    const cc = L.cap || '#d94a3a';
    p.ellipse(cx, 7 + oy, 11, 6, cc).rect(cx - 10, 7 + oy, 21, 4, cc).rect(cx + 6, 10 + oy, 9, 2, shade(cc, -0.15));
  }
  if (!longHair && st !== 'pigtails' && st !== 'bob') p.rect(cx - 3, 15 + oy, 3, 4, c.skin).dot(cx - 2, 16 + oy, c.skinD);
  // face
  const eyes = mood.eyes || 'open', ey = 16 + oy, ex = cx + 6;
  p.rect(ex - 1, ey - 2, 3, 1, c.hairD);
  if (eyes === 'open') p.rect(ex, ey, 2, 1, c.eye).dot(ex, ey + 1, '#dbe9ff').dot(ex + 1, ey + 1, c.eye).rect(ex, ey + 2, 2, 1, c.eye);
  else if (eyes === 'wince') p.dot(ex + 1, ey, c.eye).dot(ex, ey + 1, c.eye).dot(ex + 1, ey + 2, c.eye);
  else p.rect(ex, ey + 1, 2, 1, c.eye);
  p.rect(cx + 8, 19 + oy, 2, 1, c.blush);
  const my = 22 + oy, m = mood.mouth || 'smile';
  if (m === 'open' || m === 'o') p.rect(cx + 8, my - 1, 3, 2, c.mouth);
  else if (m === 'grimace') p.rect(cx + 7, my - 1, 4, 2, '#ffffff').rect(cx + 7, my + 1, 4, 1, c.mouth);
  else p.rect(cx + 8, my, 3, 1, c.lip).dot(cx + 10, my - 1, c.lip);
  if (L.glasses) p.frame(ex - 1, ey - 1, 4, 5, '#3a3a46').rect(cx - 1, ey + 1, ex - cx, 1, '#3a3a46');
  if (mood.sweat) p.rect(cx - 4, 6 + oy, 2, 3, '#bfe4ff').dot(cx - 4, 5 + oy, '#bfe4ff');
}

// ---------------------------------------------------------------- Frau Meiser
function teacherSprite(blink, talk) {
  return outlined(38, 76, p => {
    const cx = 19, skin = '#f3c6a0', skinD = '#dfa57e', hair = '#4a2c1d', hairD = '#2f1a10', hairL = '#6e4430';
    const top = '#2c2c34', topD = '#1f1f26', topL = '#45454f', inner = '#7a2f45';
    // long hair behind
    p.rect(cx - 12, 14, 24, 30, hair).rect(cx - 12, 43, 24, 1, hairD);
    // boots and jeans
    p.rect(cx - 7, 68, 6, 7, '#5a3826').rect(cx + 1, 68, 6, 7, '#5a3826').rect(cx - 7, 68, 6, 1, '#7a5238').rect(cx + 1, 68, 6, 1, '#7a5238');
    p.rect(cx - 6, 54, 5, 14, '#3b4f7a').rect(cx + 1, 54, 5, 14, '#3b4f7a').rect(cx - 2, 54, 1, 14, '#2c3b5e').rect(cx + 5, 54, 1, 14, '#2c3b5e');
    // long cardigan with a coloured top underneath
    p.rect(cx - 9, 25, 18, 32, top).rect(cx - 9, 25, 2, 32, topD).rect(cx + 7, 25, 2, 32, topD);
    p.rect(cx - 3, 26, 6, 18, inner).rect(cx - 3, 26, 6, 1, shade(inner, 0.3));
    p.rect(cx - 4, 26, 1, 30, topL).rect(cx + 3, 26, 1, 30, topL);
    for (let i = 0; i < 4; i++) p.dot(cx - 2 + i, 29 + (i === 1 || i === 2 ? 1 : 0), '#e8c35a');
    // arms
    p.rect(cx - 12, 26, 3, 22, top).rect(cx + 9, 26, 3, 22, top).rect(cx - 12, 26, 1, 22, topD).rect(cx + 11, 26, 1, 22, topD);
    p.rect(cx - 12, 48, 3, 4, skin).rect(cx + 9, 48, 3, 4, skin);
    // neck and head
    p.rect(cx - 2, 21, 4, 5, skinD);
    p.ellipse(cx, 13, 9, 10, skin);
    // hair framing the face, parted in the middle
    p.ellipse(cx, 6, 10, 6, hair);
    p.rect(cx - 10, 6, 4, 26, hair).rect(cx + 6, 6, 4, 26, hair);
    p.rect(cx - 7, 4, 6, 4, hair).rect(cx + 1, 4, 6, 4, hair).rect(cx - 6, 8, 3, 2, hair).rect(cx + 3, 8, 3, 2, hair);
    p.dot(cx, 3, hairD).dot(cx, 4, hairD).rect(cx - 6, 2, 3, 1, hairL).rect(cx + 3, 2, 3, 1, hairL);
    p.rect(cx - 10, 30, 4, 2, hairD).rect(cx + 6, 30, 4, 2, hairD);
    // face
    p.rect(cx - 6, 10, 3, 1, hairD).rect(cx + 3, 10, 3, 1, hairD);
    if (blink) p.rect(cx - 5, 13, 3, 1, '#3b2416').rect(cx + 2, 13, 3, 1, '#3b2416');
    else {
      p.rect(cx - 5, 12, 3, 1, '#3b2416').rect(cx + 2, 12, 3, 1, '#3b2416');
      p.dot(cx - 5, 13, '#ffffff').rect(cx - 4, 13, 2, 2, '#4a2c1d').dot(cx + 4, 13, '#ffffff').rect(cx + 2, 13, 2, 2, '#4a2c1d');
    }
    p.rect(cx - 8, 16, 2, 1, '#f0a08a').rect(cx + 6, 16, 2, 1, '#f0a08a');
    p.dot(cx, 16, skinD);
    if (talk) p.rect(cx - 2, 18, 4, 2, '#7a2a2a').rect(cx - 1, 19, 2, 1, '#d9706a');
    else p.rect(cx - 2, 19, 4, 1, '#b5524a').dot(cx - 3, 18, '#b5524a').dot(cx + 2, 18, '#b5524a');
  });
}

// ---------------------------------------------------------------- adults (the teachers of Level 2)
// look: { skin, hair, style: 'bald' | 'short' | 'long' | 'shoulder' | 'bob' | 'bowl', h: height in px, chubby, old,
//         glasses, top, shirt, tie, pants, skirt, legs, shoes, check (checked shirt), coat (long lab coat), apron }
// mood: { talk, blink, o (open mouth), light: false hides the torch }
const ADULT_W = 42, ADULT_H = 86;
const adultCache = new Map();
let adultLookId = 0;

function adultFrame(L, dir, frame = 1, mood = {}) {
  if (!L.aid) L.aid = ++adultLookId;
  const key = `${L.aid}|${dir}|${frame}|${mood.talk ? 1 : 0}|${mood.blink ? 1 : 0}|${mood.o ? 1 : 0}|${mood.light === false ? 0 : 1}`;
  let c = adultCache.get(key);
  if (!c) {
    c = outlined(ADULT_W, ADULT_H, p => drawAdult(p, L, dir, frame, mood));
    adultCache.set(key, c);
  }
  return c;
}

function drawAdult(p, L, dir, f, mood) {
  const cx = 21, foot = ADULT_H - 1, h = L.h || 76;
  const c = {
    skin: L.skin, skinD: shade(L.skin, -0.15), skinL: shade(L.skin, 0.25),
    hair: L.hair, hairD: shade(L.hair, -0.3), hairL: shade(L.hair, 0.25),
    top: L.top, topD: shade(L.top, -0.25), topL: shade(L.top, 0.18),
    pants: L.pants || '#3a3f52', shoes: L.shoes || '#2a2420',
  };
  const legLen = Math.round(h * 0.31), torso = Math.round(h * 0.32);
  const g = { cx, foot, legLen, torso, legTop: foot - 3 - legLen, hy: 0, tTop: 0, hw: L.chubby ? 11 : L.thin ? 7 : 9 };
  g.tTop = g.legTop - torso + 2; g.hy = g.tTop - 12;
  if (dir === 'side') return drawAdultSide(p, L, c, g, f, mood);
  const back = dir === 'up', { legTop, tTop, hy, hw } = g;
  const lUp = f === 0 ? 2 : 0, rUp = f === 2 ? 2 : 0;
  if (L.style === 'long') p.rect(cx - 10, hy - 2, 21, back ? 30 : 26, c.hair);
  if (L.style === 'shoulder') p.rect(cx - 10, hy - 2, 21, back ? 19 : 16, c.hair);
  // legs and shoes
  for (const [lx, up] of [[cx - 7, lUp], [cx + 1, rUp]]) {
    const left = lx < cx;
    if (L.skirt) p.rect(lx + 1, legTop, 4, legLen - up, L.legs || c.skin);
    else p.rect(lx, legTop, 6, legLen - up, c.pants).rect(lx + (left ? 5 : 0), legTop, 1, legLen - up, shade(c.pants, -0.25));
    p.rect(lx - (left ? 1 : 0), foot - 3 - up, 7, 4, c.shoes);
    if (!back) p.rect(lx - (left ? 1 : 0), foot - 3 - up, 7, 1, shade(c.shoes, 0.35));
  }
  const skirtEnd = legTop + Math.round(legLen * 0.55);
  if (L.skirt) p.poly([[cx - hw + 1, legTop - 2], [cx + hw - 1, legTop - 2], [cx + hw + 1, skirtEnd], [cx - hw - 1, skirtEnd]], L.skirt);
  // torso
  p.rect(cx - hw, tTop, hw * 2, torso, c.top);
  p.rect(cx - hw, tTop, 2, torso, c.topD).rect(cx + hw - 2, tTop, 2, torso, c.topD);
  if (L.chubby) p.rect(cx - hw - 1, tTop + Math.round(torso * 0.45), hw * 2 + 2, Math.round(torso * 0.38), c.top);
  if (L.bust && !back) {
    const by = tTop + Math.round(torso * 0.2);
    p.rect(cx - hw - 1, by, hw * 2 + 2, 7, c.top).rect(cx - hw + 1, by + 1, hw - 2, 2, c.topL).rect(cx + 1, by + 1, hw - 2, 2, c.topL);
    p.rect(cx, by + 2, 1, 4, c.topD).rect(cx - hw + 1, by + 6, hw * 2 - 2, 1, c.topD);
  }
  if (L.check) {
    for (let k = 1; k < torso; k += 3) p.rect(cx - hw, tTop + k, hw * 2, 1, L.check);
    for (let k = 1; k < hw * 2; k += 3) p.rect(cx - hw + k, tTop, 1, torso, L.check);
  }
  if (L.coat) {
    p.rect(cx - hw - 1, tTop, hw * 2 + 2, torso + 12, c.top).rect(cx - hw - 1, tTop, 2, torso + 12, c.topD).rect(cx + hw - 1, tTop, 2, torso + 12, c.topD);
    if (!back) p.rect(cx, tTop + 6, 1, torso + 6, c.topD).rect(cx - hw + 2, tTop + torso - 2, 3, 2, c.topD);
  } else if (!L.skirt) p.rect(cx - hw, legTop - 2, hw * 2, 2, '#2a2420');
  if (L.apron) {
    const ay = tTop + Math.round(torso * 0.4);
    if (back) p.rect(cx - hw, ay + 3, hw * 2, 1, L.apron);
    else p.rect(cx - hw + 2, ay, hw * 2 - 4, torso - (ay - tTop) + 9, L.apron).rect(cx - 3, tTop, 1, ay - tTop, L.apron).rect(cx + 3, tTop, 1, ay - tTop, L.apron).rect(cx - hw + 2, ay + 4, hw * 2 - 4, 1, shade(L.apron, -0.12));
  }
  if (!back && L.shirt) {
    const v = Math.round(torso * 0.62);
    p.poly([[cx - 3, tTop], [cx + 4, tTop], [cx + 1, tTop + v], [cx, tTop + v]], L.shirt);
    p.dot(cx - 4, tTop + 1, c.topL).dot(cx + 4, tTop + 1, c.topL);
    if (L.tie) p.rect(cx - 1, tTop + 2, 2, Math.round(torso * 0.5), L.tie).dot(cx - 1, tTop + 2, shade(L.tie, 0.3));
  }
  if (back) p.rect(cx - 3, tTop, 7, 2, c.topD);
  // arms; the right one holds the torch towards the viewer
  const sw = f === 0 ? 1 : f === 2 ? -1 : 0;
  const arm = (ax, s) => p.rect(ax, tTop + 1 + s, 3, torso - 5, c.top).rect(ax, tTop + torso - 4 + s, 3, 3, c.skin);
  arm(cx - hw - 3, back ? -sw : sw);
  if (mood.light !== false && !back) {
    const ay = tTop + Math.round(torso * 0.45);
    p.rect(cx + hw, tTop + 1, 3, ay - tTop, c.top);
    p.rect(cx + hw - 2, ay, 5, 3, c.skin);
    p.rect(cx + hw - 3, ay - 2, 6, 6, '#3a3a42').rect(cx + hw - 2, ay - 1, 4, 4, '#fff3a0').dot(cx + hw - 2, ay - 1, '#ffffff');
  } else arm(cx + hw, back ? sw : -sw);
  // neck, head, ears
  p.rect(cx - 2, tTop - 3, 5, 4, c.skinD);
  p.ellipse(cx, hy, 8, 9, c.skin);
  p.rect(cx - 9, hy - 1, 2, 4, c.skin).rect(cx + 8, hy - 1, 2, 4, c.skin);
  drawAdultHair(p, L, c, cx, hy, back ? 'back' : 'front');
  if (back) return;
  // face
  const ey = hy + 1;
  for (const ex of [cx - 5, cx + 3]) {
    p.rect(ex, ey - 2, 3, 1, L.style === 'bald' ? shade(L.skin, -0.4) : c.hairD);
    if (mood.blink) p.rect(ex, ey + 1, 3, 1, '#3b2416');
    else p.rect(ex, ey, 3, 1, '#3b2416').rect(ex + 1, ey + 1, 2, 1, '#3b2416').dot(ex, ey + 1, '#ffffff');
  }
  if (L.old) p.dot(cx - 7, ey + 2, c.skinD).dot(cx + 7, ey + 2, c.skinD).rect(cx - 3, hy - 6, 2, 1, c.skinD).rect(cx + 2, hy - 6, 2, 1, c.skinD);
  p.rect(cx - 1, ey + 3, 2, 1, c.skinD);
  p.rect(cx - 7, ey + 3, 2, 1, '#f2a28e').rect(cx + 6, ey + 3, 2, 1, '#f2a28e');
  const my = hy + 6;
  if (mood.o) p.rect(cx - 1, my - 1, 3, 3, '#6e2420');
  else if (mood.talk) p.rect(cx - 2, my - 1, 5, 2, '#6e2420').rect(cx - 1, my, 3, 1, '#d9706a');
  else p.rect(cx - 2, my, 5, 1, L.lip || '#9a4a3a');
  if (L.glasses) p.frame(cx - 6, ey - 1, 5, 4, '#2a2a30').frame(cx + 2, ey - 1, 5, 4, '#2a2a30').rect(cx - 1, ey, 3, 1, '#2a2a30');
}

// Hair on top of an adult head; view is 'front', 'back' or 'side' (facing right).
function drawAdultHair(p, L, c, cx, hy, view) {
  const st = L.style;
  const half = y => Math.round(8 * Math.sqrt(Math.max(0, 1 - ((y - hy) / 9.5) ** 2)));
  // fills the head outline row by row; in the side view only up to xMax (the back of the head)
  const fill = (y0, y1, extra = 1, xMax = 99) => {
    for (let y = y0; y <= y1; y++) {
      const w = half(y) + extra, x0 = cx - w, x1 = Math.min(cx + w, xMax);
      if (x1 >= x0) p.rect(x0, y, x1 - x0 + 1, 1, c.hair);
    }
  };
  const tex = (y0, y1, x0, x1) => { for (let x = x0; x <= x1; x += 3) p.dot(x, y0 + (x % 2), c.hairL).dot(x + 1, y1, c.hairD); };
  if (st === 'bald') {
    if (view === 'side') p.rect(cx - 8, hy - 2, 5, 6, c.hair).dot(cx - 1, hy - 8, c.skinL).rect(cx - 2, hy - 8, 3, 1, c.skinL);
    else {
      p.rect(cx - 9, hy - 2, 3, 5, c.hair).rect(cx + 7, hy - 2, 3, 5, c.hair);
      if (view === 'back') p.rect(cx - 8, hy, 17, 5, c.hair).rect(cx - 7, hy + 5, 15, 1, c.hairD);
      p.rect(cx - 4, hy - 8, 4, 1, c.skinL).dot(cx - 5, hy - 7, c.skinL);
    }
    return;
  }
  const len = { short: 3, long: 10, shoulder: 9, bob: 6, bowl: 4 }[st] || 3;
  if (view === 'back') { fill(hy - 10, hy + len, st === 'short' ? 1 : 2); tex(hy - 9, hy + len - 1, cx - 6, cx + 6); return; }
  if (view === 'side') {
    fill(hy - 10, hy - 6, 1);
    fill(hy - 6, hy + len, st === 'short' ? 1 : 2, cx - 1);
    if (st === 'bowl') { fill(hy - 6, hy - 4, 1); p.rect(cx - 2, hy - 3, 9, 1, c.hairD); }
    tex(hy - 9, hy - 2, cx - 6, cx + 4);
    return;
  }
  fill(hy - 10, hy - 6, 1);
  tex(hy - 9, hy - 7, cx - 6, cx + 6);
  if (st === 'bowl') {
    // the bowl cut: a thick straight fringe down to the eyebrows and hair over the ears
    fill(hy - 6, hy - 4, 1);
    p.rect(cx - 7, hy - 3, 15, 1, c.hairD);
    p.rect(cx - 10, hy - 6, 3, 10, c.hair).rect(cx + 8, hy - 6, 3, 10, c.hair);
    p.rect(cx - 10, hy + 4, 3, 1, c.hairD).rect(cx + 8, hy + 4, 3, 1, c.hairD);
    return;
  }
  if (st === 'short') { p.rect(cx - 9, hy - 6, 2, 5, c.hair).rect(cx + 8, hy - 6, 2, 5, c.hair); return; }
  if (st === 'bob') p.rect(cx - 7, hy - 6, 15, 2, c.hair);
  else p.dot(cx, hy - 9, c.hairD).dot(cx, hy - 8, c.hairD).dot(cx, hy - 7, c.hairD);
  const side = st === 'bob' ? 13 : st === 'shoulder' ? 17 : 22;
  p.rect(cx - 10, hy - 6, 3, side, c.hair).rect(cx + 8, hy - 6, 3, side, c.hair);
  p.rect(cx - 10, hy - 6 + side, 3, 1, c.hairD).rect(cx + 8, hy - 6 + side, 3, 1, c.hairD);
}

function drawAdultSide(p, L, c, g, f, mood) {
  const { cx, foot, legLen, legTop, tTop, hy, torso } = g;
  const off = [3, 0, -3, 0][f];
  const legC = L.skirt ? (L.legs || c.skin) : c.pants;
  if (L.style === 'long') p.rect(cx - 9, hy - 2, 9, 27, c.hair);
  if (L.style === 'shoulder') p.rect(cx - 9, hy - 2, 9, 17, c.hair);
  p.rect(cx - 2 - off, legTop, 5, legLen, shade(legC, -0.2)).rect(cx - 3 - off, foot - 3, 8, 4, shade(c.shoes, -0.25));
  p.rect(cx - 2 + off, legTop, 5, legLen, legC).rect(cx - 3 + off, foot - 3, 8, 4, c.shoes).rect(cx + 2 + off, foot - 3, 3, 1, shade(c.shoes, 0.35));
  const skirtEnd = legTop + Math.round(legLen * 0.55);
  if (L.skirt) p.poly([[cx - 6, legTop - 2], [cx + 6, legTop - 2], [cx + 8, skirtEnd], [cx - 8, skirtEnd]], L.skirt);
  const sw = L.chubby ? 8 : L.thin ? 5 : 6;
  p.rect(cx - sw, tTop, sw * 2, torso, c.top).rect(cx - sw, tTop, 2, torso, c.topD).rect(cx + sw - 1, tTop, 1, torso, c.topL);
  if (L.chubby) p.rect(cx - sw + 2, tTop + Math.round(torso * 0.45), sw * 2, Math.round(torso * 0.38), c.top);
  if (L.bust) { const by = tTop + Math.round(torso * 0.2); p.rect(cx + sw, by + 1, 3, 5, c.top).rect(cx + sw, by + 1, 3, 1, c.topL).rect(cx + sw, by + 6, 2, 1, c.topD); }
  if (!L.skirt) p.rect(cx - sw, legTop - 2, sw * 2, 2, '#2a2420');
  if (L.check) {
    for (let k = 1; k < torso; k += 3) p.rect(cx - sw, tTop + k, sw * 2, 1, L.check);
    for (let k = 1; k < sw * 2; k += 3) p.rect(cx - sw + k, tTop, 1, torso, L.check);
  }
  if (L.coat) p.rect(cx - sw, tTop, sw * 2 + 1, torso + 12, c.top).rect(cx - sw, tTop, 2, torso + 12, c.topD);
  if (L.shirt) p.rect(cx + sw - 3, tTop, 2, Math.round(torso * 0.6), L.shirt);
  if (L.tie) p.rect(cx + sw - 2, tTop + 2, 2, Math.round(torso * 0.5), L.tie);
  if (L.apron) p.rect(cx + sw - 2, tTop + Math.round(torso * 0.4), 3, Math.round(torso * 0.6) + 9, L.apron);
  if (mood.light !== false) {
    const ay = tTop + 4;
    p.rect(cx - 2, ay - 3, 5, 6, c.top).rect(cx + 2, ay, 9, 3, c.top).rect(cx + 11, ay, 3, 3, c.skin);
    p.rect(cx + 13, ay - 1, 6, 5, '#3a3a42').rect(cx + 19, ay - 1, 1, 5, '#fff3a0');
  } else {
    const s = [-2, 0, 2, 0][f];
    p.rect(cx - 2 + s, tTop + 1, 4, torso - 4, c.top).rect(cx - 2 + s, tTop + torso - 3, 4, 3, c.skin);
  }
  p.rect(cx - 1, tTop - 3, 4, 4, c.skinD);
  p.ellipse(cx + 1, hy, 8, 9, c.skin);
  p.rect(cx + 9, hy + 1, 1, 3, c.skin).dot(cx + 9, hy + 3, c.skinD);
  drawAdultHair(p, L, c, cx + 1, hy, 'side');
  if (!['long', 'shoulder', 'bob', 'bowl'].includes(L.style)) p.rect(cx - 2, hy, 2, 3, c.skinD);
  const ey = hy + 1;
  p.rect(cx + 4, ey - 2, 3, 1, L.style === 'bald' ? shade(L.skin, -0.4) : c.hairD);
  if (mood.blink) p.rect(cx + 5, ey + 1, 2, 1, '#3b2416');
  else p.rect(cx + 5, ey, 2, 2, '#3b2416').dot(cx + 5, ey, '#ffffff');
  const my = hy + 6;
  if (mood.o || mood.talk) p.rect(cx + 6, my - 1, 3, 2, '#6e2420');
  else p.rect(cx + 6, my, 3, 1, L.lip || '#9a4a3a');
  if (L.glasses) p.frame(cx + 3, ey - 1, 5, 4, '#2a2a30').rect(cx - 1, ey, 4, 1, '#2a2a30');
}
