'use strict';
// All sounds are synthesized with WebAudio, no audio files needed.
const midi = n => 440 * Math.pow(2, (n - 69) / 12);

// Music loops: lead per eighth note (0 = rest, -1 = hold), bass per quarter note.
const TRACKS = {
  title: {
    bpm: 128, leadType: 'square', leadVol: 0.05, bassVol: 0.2, hat: true, kick: true,
    lead: [
      72, 0, 76, 79, 84, 0, 79, 76, 77, 0, 81, 84, 81, -1, -1, 0,
      79, 0, 83, 86, 83, 0, 79, 0, 84, -1, -1, 0, 76, 79, 84, 0,
      81, 0, 79, 0, 77, 0, 76, 0, 74, 0, 76, 77, 79, -1, -1, 0,
      76, 79, 84, 0, 74, 77, 83, 0, 84, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [48, 43, 48, 43, 41, 48, 41, 48, 43, 50, 43, 50, 48, 43, 48, 52, 45, 52, 45, 52, 50, 45, 43, 50, 48, 43, 43, 50, 48, 43, 48, 0],
  },
  classroom: {
    bpm: 88, leadType: 'triangle', leadVol: 0.16, bassVol: 0.18, hat: false, kick: false,
    lead: [
      77, 0, 81, 0, 84, 0, 81, 0, 79, -1, -1, 81, 77, -1, -1, 0,
      74, 0, 77, 0, 81, 0, 79, 0, 76, -1, -1, 0, 72, -1, -1, 0,
      77, 0, 81, 0, 84, 0, 86, 0, 84, 0, 81, 0, 79, 0, 77, 0,
      79, -1, -1, 76, 77, 0, 79, 0, 77, -1, -1, -1, -1, -1, 0, 0,
    ],
    bass: [41, 48, 45, 48, 48, 43, 41, 48, 50, 45, 46, 41, 48, 43, 48, 43, 41, 48, 45, 48, 46, 41, 48, 43, 48, 43, 48, 52, 41, 48, 41, 0],
  },
  yard: {
    bpm: 120, leadType: 'square', leadVol: 0.042, bassVol: 0.19, hat: true, kick: true,
    lead: [
      79, 0, 83, 86, 91, 0, 86, 83, 84, 0, 88, 0, 86, 0, 83, 0,
      81, 0, 84, 88, 86, 0, 84, 83, 81, -1, -1, 83, 79, -1, -1, 0,
      79, 0, 83, 86, 88, 0, 86, 83, 84, 0, 83, 81, 83, 0, 79, 0,
      81, 83, 84, 86, 88, 0, 90, 0, 91, -1, -1, 0, 86, 0, 79, 0,
    ],
    bass: [43, 50, 43, 50, 48, 43, 43, 50, 45, 52, 50, 45, 50, 45, 43, 50, 43, 50, 52, 47, 48, 43, 43, 50, 45, 52, 50, 45, 43, 50, 43, 50],
  },
  // Level 2: lazy classroom groove, sneaking through the dark school, busy schoolyard
  klasse2: {
    bpm: 96, leadType: 'triangle', leadVol: 0.14, bassVol: 0.18, hat: true, kick: false,
    lead: [
      74, 0, 0, 71, 74, 0, 76, 0, 79, -1, 76, 0, 74, -1, -1, 0,
      71, 0, 0, 69, 71, 0, 74, 0, 67, -1, -1, -1, 0, 0, 0, 0,
      74, 0, 0, 71, 74, 0, 76, 0, 79, -1, 81, 0, 83, -1, 81, 79,
      76, 0, 74, 0, 71, 0, 74, -1, 67, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [43, 0, 50, 0, 40, 0, 47, 0, 36, 0, 43, 0, 38, 0, 45, 0, 43, 0, 50, 0, 40, 0, 47, 0, 36, 0, 38, 0, 43, 0, 43, 0],
  },
  sneak: {
    bpm: 92, leadType: 'square', leadVol: 0.035, bassVol: 0.2, hat: true, kick: true,
    lead: [
      69, 0, 0, 72, 0, 0, 71, 0, 69, 0, 0, 0, 0, 0, 64, 0,
      65, 0, 0, 69, 0, 0, 68, 0, 64, -1, -1, 0, 0, 0, 0, 0,
      69, 0, 0, 72, 0, 0, 76, 0, 75, 0, 0, 72, 0, 0, 71, 0,
      69, 0, 68, 0, 69, 0, 71, 0, 64, -1, -1, 0, 0, 0, 0, 0,
    ],
    bass: [45, 45, 52, 45, 41, 41, 48, 41, 45, 45, 52, 45, 40, 40, 47, 44, 45, 45, 52, 45, 41, 41, 48, 41, 38, 38, 45, 40, 45, 0, 40, 0],
  },
  hof2: {
    bpm: 126, leadType: 'square', leadVol: 0.04, bassVol: 0.19, hat: true, kick: true,
    lead: [
      74, 0, 78, 81, 86, 0, 81, 78, 79, 0, 83, 0, 81, 0, 78, 0,
      76, 0, 79, 83, 81, 0, 79, 78, 76, -1, -1, 78, 74, -1, -1, 0,
      74, 0, 78, 81, 83, 0, 81, 78, 79, 0, 78, 76, 78, 0, 74, 0,
      76, 78, 79, 81, 83, 0, 85, 0, 86, -1, -1, 0, 81, 0, 74, 0,
    ],
    bass: [50, 57, 50, 57, 55, 50, 50, 57, 52, 59, 57, 52, 57, 52, 50, 57, 50, 57, 59, 54, 55, 50, 50, 57, 52, 59, 57, 52, 50, 57, 50, 57],
  },
  // Level 3: lecture hall (and its fast-forward), campus, lab, baguette shop, exam, home office, graduation,
  // the reactor hall and the unknown
  hoersaal: {
    bpm: 92, leadType: 'triangle', leadVol: 0.15, bassVol: 0.17, hat: false, kick: false,
    lead: [
      72, 0, 74, 0, 77, -1, 76, 0, 74, 0, 72, 0, 69, -1, -1, 0,
      70, 0, 72, 0, 74, -1, 72, 0, 70, 0, 69, 0, 67, -1, -1, 0,
      72, 0, 74, 0, 77, -1, 79, 0, 81, 0, 79, 0, 77, -1, 76, 0,
      74, 0, 72, 0, 70, 0, 69, 0, 65, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [41, 48, 45, 48, 46, 41, 48, 43, 46, 53, 50, 53, 48, 43, 48, 43, 41, 48, 45, 48, 46, 41, 50, 46, 46, 48, 50, 48, 41, 48, 41, 0],
  },
  campus: {
    bpm: 124, leadType: 'square', leadVol: 0.04, bassVol: 0.19, hat: true, kick: true,
    lead: [
      67, 0, 71, 74, 79, 0, 76, 74, 72, 0, 76, 0, 74, 0, 71, 0,
      69, 0, 72, 76, 74, 0, 72, 71, 69, -1, -1, 71, 67, -1, -1, 0,
      67, 0, 71, 74, 79, 0, 81, 79, 76, 0, 79, 77, 76, 0, 74, 0,
      72, 74, 76, 77, 79, 0, 78, 0, 79, -1, -1, 0, 74, 0, 67, 0,
    ],
    bass: [43, 50, 43, 50, 48, 43, 48, 43, 45, 52, 45, 52, 50, 45, 43, 50, 43, 50, 43, 50, 48, 43, 48, 43, 45, 52, 50, 45, 43, 50, 43, 50],
  },
  labor: {
    bpm: 112, leadType: 'square', leadVol: 0.035, bassVol: 0.17, hat: true, kick: false,
    lead: [
      74, 0, 77, 0, 74, 0, 81, 0, 79, 0, 77, 0, 76, 0, 74, 0,
      73, 0, 76, 0, 79, 0, 76, 0, 74, -1, -1, 0, 0, 0, 69, 0,
      74, 0, 77, 0, 81, 0, 86, 0, 84, 0, 81, 0, 77, 0, 79, 0,
      76, 0, 73, 0, 76, 0, 79, 0, 74, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [38, 45, 38, 45, 41, 45, 41, 45, 45, 40, 45, 40, 38, 45, 38, 45, 38, 45, 38, 45, 41, 48, 41, 48, 45, 40, 45, 40, 38, 45, 38, 0],
  },
  baguette: {
    bpm: 104, leadType: 'triangle', leadVol: 0.14, bassVol: 0.16, hat: true, kick: false,
    lead: [
      72, 0, 76, 79, 76, 0, 72, 0, 74, 0, 77, 81, 77, 0, 74, 0,
      76, 0, 79, 84, 79, 0, 76, 0, 74, -1, -1, 72, 71, -1, -1, 0,
      72, 0, 76, 79, 81, 0, 79, 76, 77, 0, 74, 77, 76, 0, 72, 0,
      74, 0, 72, 71, 69, 0, 67, 0, 72, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [48, 52, 55, 52, 50, 53, 57, 53, 52, 55, 59, 55, 43, 47, 50, 47, 48, 52, 55, 52, 50, 53, 57, 53, 43, 47, 50, 47, 48, 43, 48, 0],
  },
  klausur: {
    bpm: 84, leadType: 'square', leadVol: 0.03, bassVol: 0.16, hat: true, kick: false,
    lead: [
      69, 0, 0, 0, 72, 0, 0, 0, 71, 0, 0, 0, 68, 0, 0, 0,
      69, 0, 0, 0, 72, 0, 0, 0, 76, 0, 0, 0, 75, -1, -1, 0,
      69, 0, 0, 0, 72, 0, 0, 0, 71, 0, 0, 0, 68, 0, 0, 0,
      64, 0, 0, 0, 65, 0, 0, 0, 64, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [45, 0, 45, 0, 44, 0, 44, 0, 45, 0, 45, 0, 40, 0, 40, 0, 45, 0, 45, 0, 44, 0, 44, 0, 41, 0, 40, 0, 45, 0, 45, 0],
  },
  zuhause: {
    bpm: 76, leadType: 'triangle', leadVol: 0.14, bassVol: 0.15, hat: false, kick: false,
    lead: [
      76, -1, -1, 0, 74, 0, 71, 0, 72, -1, -1, 0, 71, 0, 67, 0,
      69, -1, -1, 0, 71, 0, 72, 0, 71, -1, -1, -1, -1, -1, 0, 0,
      76, -1, -1, 0, 74, 0, 71, 0, 72, -1, -1, 0, 74, 0, 76, 0,
      74, -1, -1, 0, 72, 0, 71, 0, 64, -1, -1, -1, -1, -1, 0, 0,
    ],
    bass: [40, 47, 40, 47, 36, 43, 36, 43, 33, 40, 33, 40, 35, 42, 35, 42, 40, 47, 40, 47, 36, 43, 36, 43, 38, 45, 38, 45, 40, 47, 40, 0],
  },
  feier: {
    bpm: 116, leadType: 'square', leadVol: 0.045, bassVol: 0.18, hat: true, kick: true,
    lead: [
      72, 0, 72, 0, 76, -1, 72, 0, 79, -1, -1, 0, 76, 0, 72, 0,
      74, 0, 74, 0, 77, -1, 74, 0, 81, -1, -1, 0, 79, -1, -1, 0,
      72, 0, 76, 0, 79, 0, 84, 0, 83, 0, 81, 0, 79, 0, 77, 0,
      76, 0, 79, 0, 74, 0, 77, 0, 72, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [48, 55, 48, 55, 48, 55, 48, 55, 50, 57, 50, 57, 55, 50, 55, 50, 48, 55, 52, 55, 53, 57, 55, 53, 55, 50, 55, 43, 48, 55, 48, 0],
  },
  reaktor: {
    bpm: 132, leadType: 'square', leadVol: 0.04, bassVol: 0.2, hat: true, kick: true,
    lead: [
      74, 0, 74, 77, 0, 74, 81, 0, 79, 0, 77, 0, 76, 0, 77, 0,
      74, 0, 74, 77, 0, 74, 82, 0, 81, -1, -1, 0, 77, 0, 76, 0,
      74, 0, 74, 77, 0, 74, 81, 0, 84, 0, 82, 0, 81, 0, 79, 0,
      77, 0, 76, 0, 74, 0, 73, 0, 74, -1, -1, -1, 0, 0, 0, 0,
    ],
    bass: [38, 38, 50, 38, 34, 34, 46, 34, 36, 36, 48, 36, 33, 33, 45, 33, 38, 38, 50, 38, 34, 34, 46, 34, 33, 33, 45, 33, 38, 50, 38, 0],
  },
  unbekannt: {
    bpm: 70, leadType: 'triangle', leadVol: 0.13, bassVol: 0.13, hat: false, kick: false,
    lead: [
      76, -1, -1, -1, 79, -1, -1, -1, 83, -1, -1, -1, -1, -1, -1, 0,
      81, -1, -1, -1, 79, -1, -1, -1, 76, -1, -1, -1, -1, -1, -1, 0,
      76, -1, -1, -1, 79, -1, -1, -1, 84, -1, -1, -1, 83, -1, -1, -1,
      81, -1, -1, -1, 79, -1, -1, -1, 76, -1, -1, -1, -1, -1, 0, 0,
    ],
    bass: [40, 0, 47, 0, 43, 0, 50, 0, 45, 0, 52, 0, 40, 0, 47, 0, 40, 0, 47, 0, 36, 0, 43, 0, 38, 0, 45, 0, 40, 0, 47, 0],
  },
};
// the lecture in fast-forward: same tune, eight times as hectic
TRACKS.hoersaalFF = Object.assign({}, TRACKS.hoersaal, { bpm: 300, leadType: 'square', leadVol: 0.04, hat: true, kick: true });

const Sound = {
  ctx: null, master: null, sfx: null, music: null, muted: false,
  track: null, trackName: null, pending: null, beat: 0, next: 0, musicLevel: 0.15,

  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.5;
    this.master.connect(this.ctx.destination);
    this.sfx = this.ctx.createGain(); this.sfx.gain.value = 0.7; this.sfx.connect(this.master);
    this.music = this.ctx.createGain(); this.music.gain.value = this.musicLevel; this.music.connect(this.master);
    this.song = this.ctx.createGain(); this.song.gain.value = 0.55; this.song.connect(this.master);
    setInterval(() => this.tick(), 30);
    if (this.pending) { const p = this.pending; this.pending = null; this.play(p); }
  },

  now() { return this.ctx ? this.ctx.currentTime : performance.now() / 1000; },

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
  },

  // Switch the background loop ('title' | 'classroom' | 'yard' | null).
  play(name) {
    if (!this.ctx) { this.pending = name; return; }
    if (this.trackName === name) return;
    this.trackName = name; this.track = TRACKS[name] || null;
    this.beat = 0; this.next = this.ctx.currentTime + 0.15;
  },

  // Lower the loop while something else (song, fanfare) plays.
  duck(on) {
    if (!this.music) return;
    const g = this.music.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(on ? 0.0001 : this.musicLevel, t + (on ? 0.25 : 1.2));
  },

  tick() {
    if (!this.ctx || this.ctx.state !== 'running' || !this.track) return;
    const tr = this.track, stepDur = 60 / tr.bpm / 2;
    while (this.next < this.ctx.currentTime + 0.15) {
      const delay = this.next - this.ctx.currentTime, i = this.beat % tr.lead.length;
      const m = tr.lead[i];
      if (m > 0) {
        let len = 1;
        while (tr.lead[(i + len) % tr.lead.length] === -1 && len < 8) len++;
        this.tone(midi(m), stepDur * (len - 0.1), { type: tr.leadType, vol: tr.leadVol, delay, dest: this.music });
      }
      if (this.beat % 2 === 0) {
        const b = tr.bass[(this.beat / 2) % tr.bass.length];
        if (b) this.tone(midi(b), stepDur * 1.8, { type: 'triangle', vol: tr.bassVol, delay, dest: this.music });
      }
      if (tr.hat && this.beat % 2 === 1) this.noise(0.03, { vol: 0.035, freq: 7500, filter: 'highpass', delay, dest: this.music });
      if (tr.kick && this.beat % 4 === 0) this.tone(110, 0.09, { type: 'sine', vol: 0.22, slide: -70, delay, dest: this.music });
      this.beat++; this.next += stepDur;
    }
  },

  tone(freq, dur, o = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + (o.delay || 0);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = o.type || 'square';
    osc.frequency.setValueAtTime(freq, t);
    if (o.slide) osc.frequency.linearRampToValueAtTime(Math.max(20, freq + o.slide), t + dur);
    if (o.detune) osc.detune.value = o.detune;
    const v = o.vol ?? 0.15;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + (o.attack || 0.005));
    if (o.sustain) g.gain.setValueAtTime(v, t + dur * o.sustain);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(o.dest || this.sfx);
    osc.start(t); osc.stop(t + dur + 0.02);
  },

  noise(dur, o = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + (o.delay || 0);
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = o.filter || 'bandpass'; f.frequency.value = o.freq || 1200; f.Q.value = o.q || 1;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(o.vol ?? 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(o.dest || this.sfx);
    src.start(t); src.stop(t + dur + 0.02);
  },

  // ------------------------------------------------------------ effects
  blip(f = 640) { this.tone(f + Math.random() * 80, 0.035, { type: 'square', vol: 0.035 }); },
  step(surface) {
    if (surface === 'floor') this.noise(0.03, { vol: 0.045, freq: 1800, q: 1.2 });
    else if (surface === 'leaves') this.noise(0.06, { vol: 0.06, freq: 3200, q: 0.6 });
    else this.noise(0.035, { vol: 0.06, freq: 700, q: 0.8 });
  },
  select() { this.tone(660, 0.06, { vol: 0.08 }); this.tone(990, 0.08, { vol: 0.08, delay: 0.05 }); },
  click() { this.tone(1400, 0.02, { vol: 0.06 }); },
  error() { this.tone(180, 0.18, { type: 'sawtooth', vol: 0.08, slide: -60 }); },
  sparkle() { [1568, 2093, 2637].forEach((f, i) => this.tone(f, 0.12, { type: 'triangle', vol: 0.07, delay: i * 0.06 })); },
  memory() {
    [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.14, { type: 'square', vol: 0.05, delay: i * 0.07 }));
    this.tone(2093, 0.4, { type: 'triangle', vol: 0.08, delay: 0.3 });
  },
  success() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.16, { type: 'square', vol: 0.07, delay: i * 0.09 }));
    this.tone(1046, 0.5, { type: 'triangle', vol: 0.12, delay: 0.36 });
  },
  fanfare() {
    const n = [[523, 0], [523, .12], [523, .24], [659, .36], [784, .6], [659, .84], [784, .96], [1046, 1.2]];
    n.forEach(([f, d]) => this.tone(f, 0.22, { type: 'square', vol: 0.08, delay: d }));
    this.tone(1046, 0.9, { type: 'triangle', vol: 0.14, delay: 1.2 });
    [262, 330, 392].forEach(f => this.tone(f, 1.6, { type: 'triangle', vol: 0.06, delay: 1.2 }));
  },
  // The school gong: three soft bell strokes.
  gong() {
    [[784, 0], [659, 0.75], [523, 1.5]].forEach(([f, d]) => {
      this.tone(f, 1.9, { type: 'sine', vol: 0.22, delay: d });
      this.tone(f * 2.76, 0.7, { type: 'sine', vol: 0.04, delay: d });
      this.tone(f / 2, 1.6, { type: 'triangle', vol: 0.06, delay: d });
    });
  },
  kick(power = 1) {
    this.noise(0.05, { vol: 0.25 * power, freq: 400, filter: 'lowpass' });
    this.tone(140, 0.09, { type: 'triangle', vol: 0.3 * power, slide: -80 });
  },
  cheer() {
    for (let i = 0; i < 6; i++) this.noise(0.35, { vol: 0.07, freq: 900 + i * 260, q: 3, delay: i * 0.05 });
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.12, { type: 'square', vol: 0.05, delay: 0.1 + i * 0.08 }));
  },
  door() { this.tone(220, 0.25, { type: 'sawtooth', vol: 0.04, slide: 120 }); this.tone(90, 0.08, { type: 'square', vol: 0.08, delay: 0.25 }); },
  poof() { this.noise(0.3, { vol: 0.16, freq: 800, q: 0.5 }); },
  whee() { this.tone(1300, 0.9, { type: 'sine', vol: 0.1, slide: -900 }); },
  ouch() { this.tone(700, 0.08, { type: 'square', vol: 0.07, slide: 300 }); this.tone(520, 0.25, { type: 'square', vol: 0.07, slide: -280, delay: 0.09 }); },
  hop() { this.tone(420, 0.08, { type: 'square', vol: 0.05, slide: 380 }); },
  tock(vol = 0.08) { this.tone(1800, 0.03, { type: 'triangle', vol }); this.noise(0.02, { vol: vol * 0.8, freq: 3000, q: 4 }); },
  bird() {
    const f = 2600 + Math.random() * 900;
    for (let i = 0; i < 3; i++) this.tone(f, 0.07, { type: 'sine', vol: 0.018, slide: 600, delay: i * 0.11 });
  },
  buzz() { this.tone(180 + Math.random() * 40, 0.3, { type: 'sawtooth', vol: 0.012, slide: 30 }); },
  caught() { this.tone(880, 0.1, { vol: 0.07 }); this.tone(660, 0.1, { vol: 0.07, delay: 0.1 }); this.tone(440, 0.25, { vol: 0.07, delay: 0.2 }); },
  // ---- Level 2
  coinTick(f = 1) { this.tone(2400 + Math.random() * 400, 0.02, { type: 'triangle', vol: 0.025 * f }); },
  coinDrop() {
    for (let i = 0; i < 9; i++) this.tone(2600 - i * 90, 0.03, { type: 'triangle', vol: 0.05, delay: i * 0.05 + i * i * 0.006 });
    this.noise(0.08, { vol: 0.06, freq: 3000, q: 3, delay: 0.62 });
  },
  coinSpin() { [1900, 2500].forEach((f, i) => this.tone(f, 0.08, { type: 'triangle', vol: 0.05, delay: i * 0.03 })); this.noise(0.05, { vol: 0.05, freq: 4000, q: 2 }); },
  flick() { this.noise(0.03, { vol: 0.2, freq: 3500, q: 2 }); this.tone(900, 0.05, { type: 'square', vol: 0.05, slide: -400 }); },
  jolt() { this.tone(90, 0.12, { type: 'triangle', vol: 0.3, slide: -40 }); this.noise(0.1, { vol: 0.08, freq: 500, q: 1 }); },
  scrape() { this.noise(0.18, { vol: 0.05, freq: 900, q: 6 }); },
  alarm() { for (let i = 0; i < 4; i++) this.tone(i % 2 ? 1500 : 1900, 0.11, { type: 'square', vol: 0.06, delay: i * 0.12 }); },
  whoosh() { this.noise(0.45, { vol: 0.12, freq: 700, q: 0.7 }); this.tone(500, 0.45, { type: 'sine', vol: 0.05, slide: 900 }); },
  pok(f = 1) { this.tone(420 * f, 0.05, { type: 'triangle', vol: 0.18, slide: -150 }); this.noise(0.02, { vol: 0.05, freq: 1600, q: 2 }); },
  thud() { this.tone(70, 0.25, { type: 'sine', vol: 0.35, slide: -30 }); this.tone(1200, 0.5, { type: 'sine', vol: 0.05, slide: -900, delay: 0.1 }); },
  clap(delay = 0) { this.noise(0.06, { vol: 0.12, freq: 1500, q: 0.8, delay }); },
  // ---- Level 3
  shutter() { this.noise(0.04, { vol: 0.2, freq: 4000, q: 1 }); this.tone(1200, 0.03, { type: 'square', vol: 0.05, delay: 0.05 }); this.noise(0.05, { vol: 0.15, freq: 2500, q: 1, delay: 0.08 }); },
  zap() { this.tone(1800, 0.15, { type: 'sawtooth', vol: 0.05, slide: -1400 }); },
  pop() { this.noise(0.08, { vol: 0.3, freq: 1200, q: 0.6 }); },
  rocket() { this.noise(1.6, { vol: 0.25, freq: 400, q: 0.4 }); this.tone(80, 1.6, { type: 'sawtooth', vol: 0.08, slide: 200 }); },
  rumble() { this.noise(1.2, { vol: 0.2, freq: 120, q: 0.5, filter: 'lowpass' }); this.tone(45, 1.2, { type: 'sine', vol: 0.3 }); },
  warp() { this.tone(200, 2.5, { type: 'sine', vol: 0.12, slide: 1600 }); this.tone(400, 2.5, { type: 'triangle', vol: 0.05, slide: -300 }); },
  splat() { this.noise(0.12, { vol: 0.2, freq: 600, q: 0.8 }); this.tone(160, 0.12, { type: 'triangle', vol: 0.2, slide: -90 }); },
  // A simple beat for the knee-bending circle: kick on every beat, clap on 2 and 4. Returns the time of beat 0.
  playBeat(bpm, beats) {
    if (!this.ctx) return this.now();
    const t0 = this.ctx.currentTime + 0.4, b = 60 / bpm;
    for (let i = 0; i < beats; i++) {
      const d = t0 - this.ctx.currentTime + i * b;
      this.tone(110, 0.12, { type: 'sine', vol: 0.3, slide: -70, delay: d, dest: this.song });
      if (i % 2) this.noise(0.06, { vol: 0.1, freq: 1500, q: 0.8, delay: d, dest: this.song });
      this.noise(0.03, { vol: 0.03, freq: 7000, filter: 'highpass', delay: d + b / 2, dest: this.song });
      const m = [62, 66, 69, 66, 64, 67, 71, 67][i % 8];
      this.tone(midi(m), b * 0.45, { type: 'square', vol: 0.03, delay: d, dest: this.song });
    }
    return t0;
  },

  // Plays a sung melody [syllable, midi, eighths] with a little band. Returns the start time.
  playSong(song) {
    if (!this.ctx) return this.now();
    const e = 60 / song.bpm / 2, t0 = this.ctx.currentTime + 0.35;
    let t = 0;
    for (const [, m, len] of song.notes) {
      const d = t0 - this.ctx.currentTime + t * e, dur = len * e * 0.92;
      if (m > 0) {
        this.tone(midi(m), dur, { type: 'square', vol: 0.06, delay: d, dest: this.song, sustain: 0.6 });
        this.tone(midi(m), dur, { type: 'square', vol: 0.035, delay: d, dest: this.song, detune: 9, sustain: 0.6 });
        this.tone(midi(m - 12), dur, { type: 'triangle', vol: 0.09, delay: d, dest: this.song, sustain: 0.6 });
      }
      t += len;
    }
    // band: root on the first beat, fifth on the second beat of every bar, hats in between
    const roots = { C: 48, F: 41, G: 43 }, bl = song.barLen || 4, half = bl / 2;
    song.chords.forEach((c, i) => {
      const bar = song.pickup + i * bl, r = roots[c];
      this.tone(midi(r), e * half * 0.9, { type: 'triangle', vol: 0.2, delay: t0 - this.ctx.currentTime + bar * e, dest: this.song });
      this.tone(midi(r + 7), e * half * 0.9, { type: 'triangle', vol: 0.16, delay: t0 - this.ctx.currentTime + (bar + half) * e, dest: this.song });
      for (let k = 1; k < bl; k++) if (k !== half) this.noise(0.03, { vol: 0.025, freq: 7000, filter: 'highpass', delay: t0 - this.ctx.currentTime + (bar + k) * e, dest: this.song });
    });
    return t0;
  },
};
