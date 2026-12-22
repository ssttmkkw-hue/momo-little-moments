// 全部声音由 Web Audio 现场合成：没有音频文件，也不联网。
// 环境声是几层滤波噪声；音乐是一段八音盒主题和一段轻钢琴琶音；音效是很短的合成提示音。
// 这些都是开发版占位，正式配乐到位后只需替换这一层。
import type { Settings } from './types';

let ctx: AudioContext | null = null;
let gMusic: GainNode, gAmb: GainNode, gSfx: GainNode;
let noiseBuf: AudioBuffer;
let vol: Settings = { speed: 'medium', autoRate: 1, music: 45, amb: 55, sfx: 50, reduceMotion: false };

export function initAudio(s: Settings): void {
  vol = s;
  if (ctx) { ctx.resume(); return; }
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  (window as any).__momoAudio = ctx;
  const master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
  gMusic = ctx.createGain(); gAmb = ctx.createGain(); gSfx = ctx.createGain();
  [gMusic, gAmb, gSfx].forEach((g) => g.connect(master));
  // 两秒白噪声，循环使用
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  applyVolumes(s);
  if (wantAmb) setAmb(wantAmb, true);
  if (wantBgm) setBgm(wantBgm, true);
}

export function applyVolumes(s: Settings): void {
  vol = s;
  if (!ctx) return;
  const t = ctx.currentTime;
  gMusic.gain.setTargetAtTime((s.music / 100) * 0.5, t, 0.1);
  gAmb.gain.setTargetAtTime((s.amb / 100) * 0.9, t, 0.1);
  gSfx.gain.setTargetAtTime((s.sfx / 100) * 0.6, t, 0.1);
}

// ---------- 环境声 ----------
type Layer = { type: BiquadFilterType; f: number; q?: number; g: number; lfo?: number; depth?: number };
const AMB: Record<string, { layers: Layer[]; ticks?: 'clink' | 'bird' | 'murmur' }> = {
  room: { layers: [{ type: 'lowpass', f: 180, g: 0.10 }] },
  quiet: { layers: [{ type: 'lowpass', f: 140, g: 0.07 }] },
  kitchen: { layers: [{ type: 'lowpass', f: 220, g: 0.09 }, { type: 'bandpass', f: 90, q: 6, g: 0.05 }] },
  office: { layers: [{ type: 'lowpass', f: 260, g: 0.10 }, { type: 'bandpass', f: 120, q: 8, g: 0.04 }] },
  night: { layers: [{ type: 'lowpass', f: 120, g: 0.08 }] },
  wind: { layers: [{ type: 'bandpass', f: 520, q: 0.7, g: 0.10, lfo: 0.13, depth: 0.6 }, { type: 'lowpass', f: 160, g: 0.08 }] },
  street: { layers: [{ type: 'lowpass', f: 200, g: 0.14 }, { type: 'bandpass', f: 700, q: 0.6, g: 0.035, lfo: 0.09, depth: 0.7 }] },
  street_day: { layers: [{ type: 'lowpass', f: 300, g: 0.12 }, { type: 'bandpass', f: 1100, q: 0.5, g: 0.03, lfo: 0.11, depth: 0.6 }], ticks: 'bird' },
  park: { layers: [{ type: 'bandpass', f: 900, q: 0.4, g: 0.05, lfo: 0.08, depth: 0.7 }, { type: 'lowpass', f: 200, g: 0.06 }], ticks: 'bird' },
  rain: { layers: [{ type: 'highpass', f: 1800, g: 0.10 }, { type: 'bandpass', f: 520, q: 0.5, g: 0.09, lfo: 0.21, depth: 0.25 }, { type: 'lowpass', f: 150, g: 0.10 }] },
  shop: { layers: [{ type: 'bandpass', f: 420, q: 0.8, g: 0.10, lfo: 0.37, depth: 0.5 }, { type: 'highpass', f: 5200, g: 0.018, lfo: 0.6, depth: 0.5 }, { type: 'lowpass', f: 160, g: 0.08 }], ticks: 'clink' },
  tv: { layers: [{ type: 'bandpass', f: 700, q: 1.1, g: 0.09, lfo: 3.1, depth: 0.85 }, { type: 'lowpass', f: 150, g: 0.07 }] },
  tvlow: { layers: [{ type: 'bandpass', f: 600, q: 1.1, g: 0.03, lfo: 3.1, depth: 0.85 }, { type: 'lowpass', f: 150, g: 0.07 }] },
  water: { layers: [{ type: 'bandpass', f: 3200, q: 0.5, g: 0.028, lfo: 0.9, depth: 0.25 }, { type: 'lowpass', f: 150, g: 0.07 }] },
  dishes: { layers: [{ type: 'bandpass', f: 3200, q: 0.5, g: 0.04, lfo: 0.9, depth: 0.25 }, { type: 'lowpass', f: 150, g: 0.07 }], ticks: 'clink' },
};

let wantAmb = '';
let curAmb: { name: string; out: GainNode; stop: () => void } | null = null;

export function setAmb(name: string, force = false): void {
  if (name === wantAmb && !force) return;
  wantAmb = name;
  if (!ctx) return;
  const t = ctx.currentTime;
  if (curAmb) {
    const old = curAmb;
    old.out.gain.setTargetAtTime(0, t, 0.45);
    setTimeout(old.stop, 2400);
    curAmb = null;
  }
  const def = AMB[name];
  if (!def) return;
  const out = ctx.createGain(); out.gain.value = 0; out.connect(gAmb);
  out.gain.setTargetAtTime(1, t, 0.6);
  const nodes: AudioScheduledSourceNode[] = [];
  for (const L of def.layers) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = L.type; f.frequency.value = L.f; if (L.q) f.Q.value = L.q;
    const g = ctx.createGain(); g.gain.value = L.g;
    src.connect(f); f.connect(g); g.connect(out);
    if (L.lfo) {
      const lfo = ctx.createOscillator(); lfo.frequency.value = L.lfo;
      const lg = ctx.createGain(); lg.gain.value = L.g * (L.depth ?? 0.5);
      lfo.connect(lg); lg.connect(g.gain); lfo.start(); nodes.push(lfo);
    }
    src.start(0, Math.random() * 1.5); nodes.push(src);
  }
  let timer = 0;
  if (def.ticks) {
    const kind = def.ticks;
    const loop = () => {
      if (!ctx) return;
      if (kind === 'clink') clink(out); else if (kind === 'bird') bird(out);
      timer = window.setTimeout(loop, kind === 'bird' ? 2600 + Math.random() * 5200 : 1800 + Math.random() * 3600);
    };
    timer = window.setTimeout(loop, 1200);
  }
  curAmb = { name, out, stop: () => { clearTimeout(timer); nodes.forEach((n) => { try { n.stop(); } catch { /* 已停止 */ } }); out.disconnect(); } };
}

function ping(dst: AudioNode, f: number, t: number, dur: number, g: number, type: OscillatorType = 'sine'): void {
  if (!ctx) return;
  const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
  const a = ctx.createGain(); a.gain.setValueAtTime(0, t);
  a.gain.linearRampToValueAtTime(g, t + 0.008); a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(a); a.connect(dst); o.start(t); o.stop(t + dur + 0.05);
}
function clink(dst: AudioNode): void {
  if (!ctx) return; const t = ctx.currentTime;
  const f = 2100 + Math.random() * 1800;
  ping(dst, f, t, 0.18, 0.012); ping(dst, f * 1.52, t + 0.01, 0.12, 0.006);
}
function bird(dst: AudioNode): void {
  if (!ctx) return; const t0 = ctx.currentTime;
  const base = 3000 + Math.random() * 1400; const n = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) {
    const t = t0 + i * 0.13;
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * 1.35, t + 0.06);
    const a = ctx.createGain(); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(0.008, t + 0.015); a.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(a); a.connect(dst); o.start(t); o.stop(t + 0.12);
  }
}

// ---------- 音乐 ----------
const N: Record<string, number> = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
function hz(note: string): number {
  // 例如 'A4'、'Bb4'
  const m = /^([A-G])(b|#)?(\d)$/.exec(note)!;
  const semi = N[m[1]] + (m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0) + (Number(m[3]) - 4) * 12;
  return 440 * Math.pow(2, semi / 12);
}
// 桃音主题：F 大调，八小节。每项 [音名, 拍数]
const THEME: [string, number][][] = [
  [['A4', 1], ['C5', 1], ['F5', 1.5], ['E5', 0.5]],
  [['D5', 1], ['C5', 1], ['A4', 2]],
  [['Bb4', 1], ['D5', 1], ['C5', 1.5], ['A4', 0.5]],
  [['G4', 1], ['A4', 1], ['C5', 2]],
  [['A4', 1], ['C5', 1], ['F5', 1.5], ['G5', 0.5]],
  [['A5', 1], ['G5', 1], ['F5', 2]],
  [['Bb4', 1], ['D5', 1], ['G5', 1], ['E5', 1]],
  [['F5', 4]],
];
const THEME_BASS = ['F3', 'D3', 'Bb2', 'C3', 'F3', 'D3', 'Bb2', 'F3'];
const THEME_FIFTH = ['C4', 'A3', 'F3', 'G3', 'C4', 'A3', 'F3', 'C4'];

function box(dst: AudioNode, f: number, t: number, dur: number, g: number): void {
  // 八音盒音色：基音加一个很弱的高八度泛音，指数衰减
  ping(dst, f, t, dur, g, 'sine');
  ping(dst, f * 2, t, dur * 0.5, g * 0.22, 'sine');
  ping(dst, f * 3.01, t, dur * 0.25, g * 0.06, 'sine');
}

let wantBgm = '';
let bgmStop: (() => void) | null = null;

export function setBgm(name: string, force = false): void {
  if (name === wantBgm && !force) return;
  wantBgm = name;
  if (!ctx) return;
  if (bgmStop) { bgmStop(); bgmStop = null; }
  if (!name) return;
  const out = ctx.createGain(); out.gain.value = 1; out.connect(gMusic);
  let alive = true; let timer = 0;
  bgmStop = () => {
    alive = false; clearTimeout(timer);
    out.gain.setTargetAtTime(0, ctx!.currentTime, 0.5);
    setTimeout(() => out.disconnect(), 3000);
  };
  const t0 = ctx.currentTime + 0.25;
  if (name === 'theme' || name === 'theme4') {
    const beat = 60 / 80; const bars = name === 'theme4' ? 4 : 8; const passes = name === 'theme4' ? 1 : 2;
    for (let p = 0; p < passes; p++) {
      for (let b = 0; b < bars; b++) {
        let t = t0 + (p * bars + b) * 4 * beat;
        box(out, hz(THEME_BASS[b]), t, 3.2, 0.05);
        box(out, hz(THEME_FIFTH[b]), t + 2 * beat, 2.2, 0.03);
        for (const [n, len] of THEME[b]) {
          box(out, hz(n), t, 1.6 + len * 0.5, 0.11);
          if (p === 1) box(out, hz(n) * 2, t + 0.02, 1.2, 0.03);
          t += len * beat;
        }
      }
    }
  } else if (name === 'piano') {
    // 轻钢琴：C–Am–F–G 的分解和弦，循环
    const beat = 60 / 92; const chords = [['C3', 'G3', 'E4', 'G4'], ['A2', 'E3', 'C4', 'E4'], ['F2', 'C3', 'A3', 'C4'], ['G2', 'D3', 'B3', 'D4']];
    const order = [0, 1, 2, 3, 2, 1, 2, 1];
    let bar = 0;
    const sched = () => {
      if (!alive || !ctx) return;
      const tb = Math.max(ctx.currentTime + 0.05, t0 + bar * 4 * beat);
      const ch = chords[bar % 4];
      order.forEach((k, i) => {
        const t = tb + i * 0.5 * beat;
        ping(out, hz(ch[k]), t, 1.5, i === 0 ? 0.075 : 0.045, 'triangle');
      });
      bar++;
      timer = window.setTimeout(sched, Math.max(50, (t0 + bar * 4 * beat - ctx.currentTime - 0.3) * 1000));
    };
    sched();
  }
}

// ---------- 音效 ----------
function burst(t: number, dur: number, f: number, g: number, type: BiquadFilterType = 'bandpass'): void {
  if (!ctx) return;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = 1.2;
  const a = ctx.createGain(); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(fl); fl.connect(a); a.connect(gSfx); src.start(t, Math.random()); src.stop(t + dur + 0.05);
}

export function sfx(name: string): void {
  if (!ctx) return;
  const t = ctx.currentTime + 0.02;
  switch (name) {
    case 'kettle': burst(t, 0.05, 2400, 0.25); ping(gSfx, 150, t, 0.12, 0.2); break;
    case 'door': burst(t, 0.16, 260, 0.35, 'lowpass'); burst(t + 0.22, 0.1, 900, 0.12); break;
    case 'phone': for (let i = 0; i < 2; i++) for (let k = 0; k < 6; k++) ping(gSfx, k % 2 ? 620 : 520, t + i * 0.9 + k * 0.07, 0.07, 0.05); break;
    case 'chime': [880, 1318.5, 1760].forEach((f, i) => ping(gSfx, f, t + i * 0.09, 1.8, 0.09)); break;
    case 'shutter': burst(t, 0.03, 3200, 0.3); burst(t + 0.09, 0.05, 1800, 0.25); break;
    case 'glow': [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => ping(gSfx, f, t + i * 0.16, 2.6, 0.06)); break;
    case 'glowout': [1318.5, 1046.5, 783.99, 659.25].forEach((f, i) => ping(gSfx, f, t + i * 0.18, 2.0, 0.045)); break;
  }
}

export function suspendAudio(on: boolean): void {
  if (!ctx) return;
  if (on) ctx.suspend(); else ctx.resume();
}
