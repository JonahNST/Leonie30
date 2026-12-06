'use strict';
// Scenes, camera, collisions, player & NPC movement and y-sorted drawing.
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function boxHits(s, b) {
  if (s.off) return false;
  if (s.poly) {
    for (const [x, y] of [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h], [b.x + b.w / 2, b.y + b.h / 2]]) if (pointInPoly(x, y, s.poly)) return true;
    return s.poly.some(([x, y]) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h);
  }
  if (s.r) {
    const nx = clamp(s.cx, b.x, b.x + b.w), ny = clamp(s.cy, b.y, b.y + b.h);
    return (nx - s.cx) ** 2 + ((ny - s.cy) * (s.sy || 1)) ** 2 < s.r * s.r;
  }
  return b.x < s.x + s.w && b.x + b.w > s.x && b.y < s.y + s.h && b.y + b.h > s.y;
}

const World = {
  t: 0, scene: null, cam: { x: 0, y: 0 }, particles: [],
  player: { x: 0, y: 0, face: 'down', walkT: 0, moving: false, stepAcc: 0, auto: null, lift: 0, hidden: false },

  init(leonChar) {
    this.leon = leonChar;
    this.spr = { marker: markerSprite(), star: starSprite() };
  },

  setScene(scene, spawn) {
    this.scene = scene;
    const pl = this.player;
    pl.x = spawn.x; pl.y = spawn.y; pl.face = spawn.face || 'down';
    pl.auto = null; pl.moving = false; pl.lift = 0; pl.hidden = false; pl.pose = null;
    this.particles = [];
    if (scene.onEnter) scene.onEnter(this);
    this.updateCamera();
  },

  footBox(x, y) { return { x: x - 7, y: y - 4, w: 14, h: 5 }; },

  collides(x, y, who) {
    const sc = this.scene, b = this.footBox(x, y);
    if (b.x < 0 || b.y < 0 || b.x + b.w > sc.w || b.y + b.h > sc.h) return true;
    for (const s of sc.solids) if (boxHits(s, b)) return true;
    for (const n of sc.npcs) {
      if (!n.solid || n.hidden || n === who) continue;
      if (boxHits({ cx: n.x, cy: n.y - 2, r: n.solid, sy: 1.6 }, b)) return true;
    }
    if (who && who !== this.player && !this.player.hidden) {
      if (boxHits({ cx: this.player.x, cy: this.player.y - 2, r: 8, sy: 1.6 }, b)) return true;
    }
    return false;
  },

  // The nearest position around (x, y) where `who` does not collide (searching outwards in rings).
  freeSpot(x, y, who) {
    if (!this.collides(x, y, who)) return [x, y];
    for (let r = 2; r <= 90; r += 2) {
      for (let k = 0; k < 16; k++) {
        const a = k / 16 * Math.PI * 2, nx = Math.round(x + Math.cos(a) * r), ny = Math.round(y + Math.sin(a) * r);
        if (!this.collides(nx, ny, who)) return [nx, ny];
      }
    }
    return [x, y];
  },

  update(dt, canMove) {
    this.t += dt;
    const sc = this.scene, pl = this.player;
    if (!sc) return;
    let dx = 0, dy = 0;
    if (pl.auto) {
      const ax = pl.auto.x - pl.x, ay = pl.auto.y - pl.y, d = Math.hypot(ax, ay);
      if (d < 2) { const a = pl.auto; pl.auto = null; if (a.face) pl.face = a.face; if (a.done) a.done(); }
      else { dx = ax / d; dy = ay / d; }
    } else if (canMove) {
      // safety net: if Leon ended up inside something (e.g. a figure walked into him), step to the nearest free spot
      if (!pl.hidden && !pl.lift && this.collides(pl.x, pl.y, pl)) [pl.x, pl.y] = this.freeSpot(pl.x, pl.y, pl);
      if (Input.down.left) dx -= 1;
      if (Input.down.right) dx += 1;
      if (Input.down.up) dy -= 1;
      if (Input.down.down) dy += 1;
    }
    pl.moving = dx !== 0 || dy !== 0;
    if (pl.moving) {
      if (Math.abs(dx) > Math.abs(dy) + 0.01) pl.face = dx < 0 ? 'left' : 'right';
      else if (dy !== 0) pl.face = dy < 0 ? 'up' : 'down';
      const run = !pl.auto && Input.down.run;
      const sp = (pl.auto ? (pl.auto.speed || 100) : run ? 165 : 108) * dt, len = Math.hypot(dx, dy);
      const nx = pl.x + dx / len * sp, ny = pl.y + dy / len * sp;
      const ghost = pl.auto && pl.auto.ghost;
      if (ghost || !this.collides(nx, pl.y, this.player)) pl.x = nx;
      if (ghost || !this.collides(pl.x, ny, this.player)) pl.y = ny;
      pl.walkT += dt * (run ? 1.5 : 1);
      pl.stepAcc += dt * (run ? 1.5 : 1);
      if (pl.stepAcc > 0.27) { pl.stepAcc = 0; Sound.step(sc.surfaceAt ? sc.surfaceAt(pl.x, pl.y) : sc.surface); }
    } else pl.walkT = 0;

    for (const n of sc.npcs) this.updateNpc(n, dt);
    if (sc.update) sc.update(dt, this);
    for (const p of this.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; p.life -= dt; if (p.spin) p.a = (p.a || 0) + p.spin * dt; }
    this.particles = this.particles.filter(p => p.life > 0);
    this.updateCamera();
  },

  updateNpc(n, dt) {
    n.blinkT = (n.blinkT ?? Math.random() * 3) - dt;
    if (n.blinkT < -0.13) n.blinkT = 2 + Math.random() * 3;
    if (n.auto) {
      const ax = n.auto.x - n.x, ay = n.auto.y - n.y, d = Math.hypot(ax, ay);
      const sp = (n.auto.speed || 90) * dt;
      if (d <= sp + 0.5) {
        n.x = n.auto.x; n.y = n.auto.y; n.moving = false;
        const a = n.auto; n.auto = null; if (a.face) n.face = a.face; if (a.done) a.done();
      } else {
        n.x += ax / d * sp; n.y += ay / d * sp; n.moving = true;
        n.face = Math.abs(ax) > Math.abs(ay) ? (ax < 0 ? 'left' : 'right') : (ay < 0 ? 'up' : 'down');
      }
    }
    if (n.moving) n.walkT = (n.walkT || 0) + dt * (n.runFactor || 1);
    if (n.behave && !n.auto && !n.frozen) n.behave(n, dt, this);
  },

  updateCamera() {
    const sc = this.scene, pl = this.player;
    // camFocus (e.g. a ball in flight) takes the camera away from Leon for a moment
    const f = this.camFocus, fx = f ? f.x : pl.x, fy = f ? f.y : pl.y - (pl.lift || 0) - 26;
    this.cam.x = sc.w <= W ? Math.round((sc.w - W) / 2) : clamp(Math.round(fx - W / 2), 0, sc.w - W);
    this.cam.y = sc.h <= H ? Math.round((sc.h - H) / 2) : clamp(Math.round(fy - H / 2), 0, sc.h - H);
  },

  // Where on screen the player is (for moving dialog boxes out of the way).
  playerScreenY() { return this.player.y - this.cam.y; },

  probe() {
    const pl = this.player, [fx, fy] = DIRS[pl.face];
    return { x: pl.x + fx * 15, y: pl.y - 3 + fy * 15 };
  },

  zones() {
    const sc = this.scene, out = [];
    for (const z of sc.zones) if (!z.off && (!z.when || z.when())) out.push(z);
    for (const n of sc.npcs) {
      if (n.hidden || !n.talk || (n.when && !n.when())) continue;
      const zw = n.zw || 30, zh = n.zh || 36;
      out.push({ id: n.id, npc: n, x: n.x - zw / 2, y: n.y - zh + 14 + (n.zdy || 0), w: zw, h: zh, hx: n.x, hy: n.y - 62 - (n.lift || 0) - (n.tall || 0), marker: n.marker });
    }
    return out;
  },

  // The interactable the player is facing (or standing right next to).
  nearest() {
    const pr = this.probe(), pl = this.player;
    const inside = (z, x, y) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h;
    let best = null, bestD = 1e9;
    for (const z of this.zones()) {
      const facing = inside(z, pr.x, pr.y);
      const near = inside({ x: z.x - 4, y: z.y - 4, w: z.w + 8, h: z.h + 8 }, pl.x, pl.y - 3);
      if (!facing && !near) continue;
      const d = Math.hypot(z.x + z.w / 2 - pr.x, z.y + z.h / 2 - pr.y) - (facing ? 1000 : 0) - (z.npc ? 5 : 0);
      if (d < bestD) { bestD = d; best = z; }
    }
    return best;
  },

  puff(x, y, kind, o = {}) {
    this.particles.push(Object.assign({ x, y, vx: 0, vy: 0, life: 1, max: 1, kind }, o));
    const p = this.particles[this.particles.length - 1]; p.max = p.life;
  },

  // ---------------------------------------------------------------- drawing
  drawPlayer(ctx) {
    const pl = this.player;
    if (pl.drawOverride) return pl.drawOverride(ctx, pl);
    ctx.fillStyle = 'rgba(30,25,20,0.28)';
    ctx.beginPath(); ctx.ellipse(Math.round(pl.x), Math.round(pl.y - (pl.shadowLift || 0)), 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    if (pl.alpha !== undefined) ctx.globalAlpha = pl.alpha;
    this.leon.draw(ctx, pl.x, pl.y - pl.lift, pl.face, pl.walkT, pl.moving, pl.dip || 0);
    ctx.globalAlpha = 1;
  },

  // A kid sprite, optionally with bent knees (dip) or longer legs (stretch).
  drawKidImg(ctx, img, x, y, flip, dip = 0, stretch = 0) {
    ctx.save();
    if (flip) { ctx.translate(x * 2 + img.width, 0); ctx.scale(-1, 1); }
    if (!dip && !stretch) ctx.drawImage(img, x, y);
    else {
      const LS = 44, LH = img.height - LS, d = Math.round(dip);
      ctx.drawImage(img, 0, 0, img.width, LS, x, y + d - stretch, img.width, LS);
      ctx.drawImage(img, 0, LS, img.width, LH, x, y + LS + d - stretch, img.width, LH - d + stretch);
    }
    ctx.restore();
  },

  drawNpc(ctx, n) {
    if (n.draw) return n.draw(ctx, n, this);
    const lift = n.lift || 0;
    if (!lift && !n.noShadow) {
      ctx.fillStyle = 'rgba(30,25,20,0.25)';
      ctx.beginPath(); ctx.ellipse(Math.round(n.x), Math.round(n.y), 11, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    const dir = n.face === 'left' || n.face === 'right' ? 'side' : n.face;
    let pose = n.pose || 'stand', frame = n.frame ?? 1;
    if (n.moving) { pose = 'walk'; frame = Math.floor((n.walkT || 0) * 8) % 4; }
    const mood = Object.assign({}, n.mood);
    if (n.blinkT < 0 && (!mood.eyes || mood.eyes === 'open')) mood.eyes = 'blink';
    if (n.talking && Math.floor(this.t * 8) % 2) mood.mouth = n.mood && n.mood.mouth === 'o' ? 'smile' : 'open';
    const img = kidFrame(n.look, dir, frame, pose, mood);
    const x = Math.round(n.x - 18), y = Math.round(n.y - 58 - lift);
    this.drawKidImg(ctx, img, x, y, n.face === 'left', n.dip || 0, n.stretch || 0);
    if (n.carry) n.carry(ctx, n, this);
  },

  draw(ctx) {
    const sc = this.scene, cam = this.cam, pl = this.player;
    ctx.fillStyle = sc.outside || '#120c08'; ctx.fillRect(0, 0, W, H);
    const sx = Math.max(0, cam.x), sy = Math.max(0, cam.y);
    const dx = sx - cam.x, dy = sy - cam.y;
    const sw = Math.min(W - dx, sc.w - sx), sh = Math.min(H - dy, sc.h - sy);
    if (sw > 0 && sh > 0) ctx.drawImage(sc.bg, sx, sy, sw, sh, dx, dy, sw, sh);
    ctx.save();
    ctx.translate(-cam.x, -cam.y);
    if (sc.drawGround) sc.drawGround(ctx, this);
    const objs = [], vx0 = cam.x - 140, vx1 = cam.x + W + 140, vy0 = cam.y - 40, vy1 = cam.y + H + 200;
    for (const pr of sc.props) {
      if (pr.hidden || pr.sort < vy0 || pr.y > vy1 || pr.x > vx1 || pr.x + (pr.img ? pr.img.width : 200) < vx0) continue;
      objs.push(pr);
    }
    for (const n of sc.npcs) if (!n.hidden && n.x > vx0 && n.x < vx1 && n.y > vy0 && n.y - 80 < vy1) objs.push({ sort: n.y + (n.sortBias || 0), npc: n });
    if (!pl.hidden) objs.push({ sort: pl.y + (pl.sortBias || 0), player: true });
    if (sc.extraObjs) sc.extraObjs(objs, this);
    objs.sort((a, b) => a.sort - b.sort);
    for (const o of objs) {
      if (o.player) this.drawPlayer(ctx);
      else if (o.npc) this.drawNpc(ctx, o.npc);
      else if (o.draw) o.draw(ctx, this);
      else ctx.drawImage(o.img, o.x, o.y);
    }
    this.drawParticles(ctx);
    if (sc.drawOver) sc.drawOver(ctx, this);
    // name tags over people Leon is standing close to
    if (Game.mode === 'play' || Game.mode === 'chase') {
      const p = new Pix(ctx), near = this.nearest();
      for (const n of sc.npcs) {
        const name = NAMES[n.id];
        if (!name || n.hidden || n.noLabel || Math.hypot(n.x - pl.x, n.y - pl.y) > (n.tagRange || 64)) continue;
        const ww = textWidth(name) + 6, hy = n.y - 66 - (n.lift || 0) - (n.tall || 0) - (near && near.npc === n ? 14 : 0) - (n.marker && n.marker() ? 10 + 16 * this.markerScale : 0);
        const x = Math.round(n.x - ww / 2), y = Math.round(hy);
        p.box(x, y, ww, 9, '#3b2416').text(name, x + 3, y + 2, '#fff6dc');
      }
    }
    // quest markers
    for (const z of this.zones()) if (z.marker && z.marker()) this.drawMarker(ctx, z.hx, z.hy - 10);
    ctx.restore();
    if (sc.drawScreen) sc.drawScreen(ctx, this);
  },

  // The bouncing "!" with its foot at (x, y). On small screens (phones) it is drawn twice as big,
  // otherwise it shrinks to a few pixels there and is easy to miss. Game.resize sets markerScale.
  markerScale: 1,
  drawMarker(ctx, x, y) {
    const m = this.spr.marker, k = this.markerScale, w = m.width * k, h = m.height * k;
    ctx.drawImage(m, Math.round(x - w / 2), Math.round(y - h + Math.sin(this.t * 4) * 2 * k), w, h);
  },

  drawParticles(ctx) {
    const p = new Pix(ctx);
    for (const pa of this.particles) {
      const a = clamp(pa.life / pa.max, 0, 1);
      if (pa.kind === 'dust') {
        ctx.fillStyle = `rgba(220,210,190,${0.6 * a})`;
        const s = Math.round(2 + (1 - a) * 3); ctx.fillRect(Math.round(pa.x - s / 2), Math.round(pa.y - s / 2), s, s);
      } else if (pa.kind === 'stink') {
        ctx.fillStyle = `rgba(150,190,60,${0.55 * Math.min(a * 2, 1) * (1 - a * 0.3)})`;
        const wob = Math.round(Math.sin((this.t + pa.seed) * 6) * 2);
        ctx.fillRect(Math.round(pa.x + wob), Math.round(pa.y), 2, 3); ctx.fillRect(Math.round(pa.x - wob), Math.round(pa.y - 4), 2, 3);
      } else if (pa.kind === 'note') {
        ctx.globalAlpha = Math.min(1, a * 2);
        const x = Math.round(pa.x + Math.sin((this.t + pa.seed) * 3) * 3), y = Math.round(pa.y);
        p.rect(x, y, 3, 2, pa.col).rect(x + 2, y - 6, 1, 7, pa.col).rect(x + 3, y - 6, 2, 1, pa.col);
        ctx.globalAlpha = 1;
      } else if (pa.kind === 'leaf') {
        const x = Math.round(pa.x + Math.sin((this.t + pa.seed) * 2) * 6), y = Math.round(pa.y);
        ctx.globalAlpha = Math.min(1, a * 3);
        p.rect(x, y, 2, 1, pa.col).dot(x + (Math.floor(this.t * 4 + pa.seed) % 2), y + 1, pa.col);
        ctx.globalAlpha = 1;
      } else if (pa.kind === 'spark') {
        ctx.globalAlpha = a;
        p.rect(pa.x, pa.y, 1, 1, '#ffffff');
        if (a > 0.5) p.dot(pa.x - 1, pa.y, '#ffffff').dot(pa.x + 1, pa.y, '#ffffff').dot(pa.x, pa.y - 1, '#ffffff').dot(pa.x, pa.y + 1, '#ffffff');
        ctx.globalAlpha = 1;
      } else if (pa.kind === 'confetti') {
        ctx.fillStyle = pa.col; ctx.fillRect(Math.round(pa.x), Math.round(pa.y), 2, Math.floor(this.t * 10 + pa.seed) % 2 ? 1 : 2);
      } else if (pa.kind === 'text') {
        ctx.globalAlpha = Math.min(1, a * 2);
        const w = textWidth(pa.text, pa.s || 1);
        p.text(pa.text, Math.round(pa.x - w / 2) + 1, Math.round(pa.y) + 1, '#2b1b16', pa.s || 1).text(pa.text, Math.round(pa.x - w / 2), Math.round(pa.y), pa.col || '#ffffff', pa.s || 1);
        ctx.globalAlpha = 1;
      } else if (pa.kind === 'fly') {
        p.dot(pa.x + Math.cos(this.t * 9 + pa.seed) * 7, pa.y + Math.sin(this.t * 7 + pa.seed * 2) * 4, '#1b1b1b');
      } else if (pa.kind === 'drop') {
        ctx.globalAlpha = a; p.rect(pa.x, pa.y, 2, 3, '#bfe4ff'); ctx.globalAlpha = 1;
      }
    }
  },

  drawPrompt(ctx, z) {
    if (!z) return;
    const p = new Pix(ctx);
    const label = 'ENTER', w = textWidth(label) + 8;
    const hx = Math.round(z.hx - this.cam.x), hy = Math.round(z.hy - this.cam.y);
    const x = Math.round(hx - w / 2), y = Math.round(hy - 14 + Math.sin(this.t * 5));
    p.box(x - 1, y - 1, w + 2, 11, C.ink).box(x, y, w, 9, '#fff6dc');
    p.rect(hx - 1, y + 9, 3, 2, C.ink).dot(hx, y + 9, '#fff6dc');
    p.text(label, x + 4, y + 2, '#5e3c22');
  },
};

function markerSprite() {
  return outlined(8, 14, p => {
    p.rect(2, 0, 4, 9, '#ffd23f').rect(2, 0, 4, 1, '#fff2a8').rect(2, 11, 4, 3, '#ffd23f');
  });
}
function starSprite() {
  return outlined(11, 11, p => {
    p.rect(5, 0, 1, 11, '#ffd23f').rect(0, 4, 11, 2, '#ffd23f').rect(3, 2, 5, 6, '#ffd23f').rect(2, 7, 2, 3, '#ffd23f').rect(7, 7, 2, 3, '#ffd23f');
    p.dot(4, 3, '#fff2a8').dot(5, 1, '#fff2a8');
  });
}
