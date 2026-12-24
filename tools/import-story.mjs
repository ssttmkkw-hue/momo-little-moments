// 从 scripts/ 的 V0.02 剧本原文生成 src/generated/story.json。
// 正文一个字都不改：对白、旁白、消息原样进数据；方括号演出指示不显示。
// 演出（背景、立绘、表情、CG、声音）来自 story/direction.mjs，按原文句首锚定。
// 用法：node tools/import-story.mjs [--check] [--dump c03]
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = path.join(root, 'scripts', '桃音_生活点滴_完整剧本_V0.02.md');
const GEN = path.join(root, 'src', 'generated');
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const DUMP = args.includes('--dump') ? args[args.indexOf('--dump') + 1] : null;

const CN_NUM = ['一', '二', '三', '四', '五', '六', '七', '八'];
const END_EDITOR_NOTE = /^——\s*本篇完。/; // 编辑说明，不显示为正文
const errors = [];
const warn = [];

function hash(s) { return createHash('sha1').update(s).digest('hex').slice(0, 6); }

// ---------- 1. 解析原文 ----------
function parse(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((l) => /^# 第一章｜/.test(l));
  const end = lines.findIndex((l) => /^## 制作附记/.test(l));
  if (start < 0 || end < 0) throw new Error('找不到正文边界');
  const chapters = [];
  let ch = null;
  let pendingNotes = []; // 方括号指示，挂到下一拍上，仅供导演核对
  const push = (b) => {
    if (pendingNotes.length) { b.notes = pendingNotes; pendingNotes = []; }
    ch.beats.push(b);
  };
  const expected = []; // 预期显示文本（独立于节拍构造的一遍提取），用于正文校验
  for (let i = start; i < end; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line) continue;
    let m;
    if ((m = /^# (第(.)章)｜(.+)$/.exec(line))) {
      const n = CN_NUM.indexOf(m[2]) + 1;
      ch = { id: 'c0' + n, num: m[1], title: m[3], beats: [] };
      chapters.push(ch);
      pendingNotes = [];
      push({ t: 'card', text: `${m[1]}｜${m[3]}`, line: i + 1 });
      expected.push(`${m[1]}｜${m[3]}`);
      continue;
    }
    if (line === '---') { if (ch) pendingNotes.push('〈转场〉'); continue; }
    if (/^\[.*\]$/.test(line)) { pendingNotes.push(line.slice(1, -1)); continue; }
    if (END_EDITOR_NOTE.test(line)) continue;
    if ((m = /^\*\*(.+?)：\*\*\s*(.+)$/.exec(line))) {
      let sp = m[1], tag;
      const t = /^(.+?)（(.+)）$/.exec(sp);
      if (t) { sp = t[1]; tag = t[2]; }
      const b = { t: 'say', sp, text: m[2], line: i + 1 };
      if (tag) b.tag = tag;
      push(b);
      expected.push(`${m[1]}：${m[2]}`);
      continue;
    }
    if ((m = /^\*\*(.+)\*\*$/.exec(line))) {
      if (m[1] === 'LITTLE MOMENTS') { push({ t: 'end', title: m[1], text: '', line: i + 1 }); expected.push(m[1]); continue; }
      push({ t: 'scene', text: m[1], line: i + 1 });
      expected.push(m[1]);
      continue;
    }
    if ((m = /^\*(.+)\*$/.exec(line))) {
      const last = ch.beats[ch.beats.length - 1];
      if (last && last.t === 'end') last.text = m[1]; else push({ t: 'nar', text: m[1], line: i + 1 });
      expected.push(m[1]);
      continue;
    }
    if (/^「.*」$/.test(line)) { push({ t: 'note', text: line, line: i + 1 }); expected.push(line); continue; }
    push({ t: 'nar', text: line, line: i + 1 });
    expected.push(line);
  }
  return { chapters, expected };
}

function shown(b) {
  if (b.t === 'say') return `${b.sp}${b.tag ? `（${b.tag}）` : ''}：${b.text}`;
  if (b.t === 'end') return [b.title, b.text];
  if (b.t === 'pause') return [];
  return b.text;
}

function assignIds(ch) {
  const seen = new Map();
  for (const b of ch.beats) {
    const key = `${b.t}|${b.sp || ''}|${b.text || b.title || ''}`;
    const h = hash(key);
    const n = (seen.get(h) || 0) + 1;
    seen.set(h, n);
    b.id = `${ch.id}-${h}${n > 1 ? '-' + n : ''}`;
  }
}

// ---------- 2. 合并演出 ----------
const BGMS = ['theme', 'sparse', 'release', 'full', 'work', 'everyday', 'spring'];
function normCue(str, assets, where) {
  const [k, a, ...rest] = str.trim().split(/\s+/);
  const need = (id) => { if (!assets[id]) errors.push(`${where}：素材不存在 ${id}`); return id; };
  switch (k) {
    case 'bg': return ['bg', a === 'black' ? 'black' : need('bg_' + a)];
    case 'cg': return ['cg', a === 'off' ? '' : need('cg_' + a)];
    case 'photo': return ['photo', a === 'off' ? '' : need('cg_' + a), rest[0] || ''];
    case 'phone': return a === 'off' ? ['momo', 'none', ''] : ['momo', 'phone', need('momo_phone_' + a)];
    case 'momo': return a === 'off' ? ['momo', 'none', ''] : ['momo', 'adult', need('momo_adult_' + a)];
    case 'guest': return ['guest', a === 'off' ? '' : need(a)];
    case 'prop': return ['prop', a === 'off' ? '' : need(a), rest.join(' ')];
    case 'amb': return [k, a === 'off' ? '' : a];
    case 'bgm': {
      // bgm <曲名> [音量 0–100]。曲名要和 src/music.ts 里的一致
      if (a !== 'off' && !BGMS.includes(a)) errors.push(`${where}：没有这段音乐 ${a}`);
      return a === 'off' ? ['bgm', ''] : rest[0] ? ['bgm', a, +rest[0]] : ['bgm', a];
    }
    case 'sfx': return ['sfx', a];
    case 'pov': return ['pov', a];
    case 'locks': return ['locks', a === 'off' ? 0 : +a];
    case 'fx': return ['fx', a];
    case 'note': return ['note', a];
    default: errors.push(`${where}：不认识的演出指令 ${str}`); return null;
  }
}

function applyDirection(chapters, direction, assets) {
  for (const ch of chapters) {
    const list = direction[ch.id] || [];
    let cursor = -1;
    for (const entry of list) {
      let [anchor, ...cueStrs] = entry;
      const after = anchor.startsWith('+');
      if (after) anchor = anchor.slice(1);
      let idx = -1;
      for (let i = Math.max(cursor, 0); i < ch.beats.length; i++) {
        const b = ch.beats[i];
        if (b.t === 'pause') continue;
        if (i === cursor && !after) continue;
        const s = shown(b);
        const key = Array.isArray(s) ? s[0] : s;
        const plain = b.t === 'say' ? `${b.sp}：${b.text}` : key;
        if (key.startsWith(anchor) || plain.startsWith(anchor) || (b.text || '').startsWith(anchor)) { idx = i; break; }
      }
      const where = `${ch.id}「${anchor}」`;
      if (idx < 0) { errors.push(`${where}：在原文里找不到这个锚点（或顺序不对）`); continue; }
      let pauseMs = 0; const before = []; const own = [];
      for (const cs of cueStrs) {
        const pm = /^pause\s+(\d+)$/.exec(cs);
        if (pm) { pauseMs = +pm[1]; continue; }
        const c = normCue(cs, assets, where);
        if (!c) continue;
        if (c[0] === 'note') { ch.beats[idx].style = c[1]; continue; }
        (pauseMs || after ? own : before).push(c);
      }
      if (after) {
        // 在这句之后插入一个不带文字的停顿镜头
        const p = { t: 'pause', ms: pauseMs || 2600, cues: [...before, ...own] };
        ch.beats.splice(idx + 1, 0, p);
        cursor = idx + 1;
      } else if (pauseMs) {
        // 先停顿（带 pause 之前的演出），再进入这句（带 pause 之后的演出）
        const p = { t: 'pause', ms: pauseMs, cues: before };
        ch.beats.splice(idx, 0, p);
        const b = ch.beats[idx + 1];
        b.cues = [...(b.cues || []), ...own];
        cursor = idx + 1;
      } else {
        const b = ch.beats[idx];
        b.cues = [...(b.cues || []), ...before];
        cursor = idx;
      }
    }
    // 停顿镜头的 id：跟在它前一拍后面，原文改动时也稳定
    let k = 0;
    for (let i = 0; i < ch.beats.length; i++) {
      const b = ch.beats[i];
      if (b.t === 'pause') b.id = `${ch.beats[i - 1]?.id || ch.id}-p${++k}`;
    }
  }
}

// ---------- 3. 校验 ----------
function validate(chapters, expected) {
  // 正文：节拍按顺序还原出的文本必须和独立提取的预期文本逐段相同
  const got = [];
  for (const ch of chapters) for (const b of ch.beats) { const s = shown(b); Array.isArray(s) ? got.push(...s) : got.push(s); }
  if (got.length !== expected.length) errors.push(`正文段数不一致：预期 ${expected.length}，实际 ${got.length}`);
  for (let i = 0; i < Math.min(got.length, expected.length); i++) {
    if (got[i] !== expected[i]) { errors.push(`正文第 ${i + 1} 段不一致：\n  预期 ${expected[i]}\n  实际 ${got[i]}`); break; }
  }
  const ids = new Set();
  for (const ch of chapters) {
    let form = 'none';
    for (const b of ch.beats) {
      if (ids.has(b.id)) errors.push(`节拍 id 重复 ${b.id}`);
      ids.add(b.id);
      for (const c of b.cues || []) {
        if (c[0] === 'momo') form = c[1];
        // 第一把锁期间（第一至三章）桃音只有手机形态
        if (c[0] === 'momo' && c[1] === 'adult' && ['c01', 'c02', 'c03'].includes(ch.id)) errors.push(`${b.id}：第一把锁期间不能出现成年实体`);
      }
      if (b.t === 'say' && b.sp === '桃音' && b.tag === '手机' && form === 'adult') errors.push(`${b.id}（第 ${b.line} 行）：原文标注手机，但此时演出还是实体`);
    }
    if (ch.beats.filter((b) => b.cues?.some((c) => c[0] === 'bg' || c[0] === 'cg')).length === 0) warn.push(`${ch.id} 没有任何背景或 CG`);
  }
}

async function main() {
  const md = await readFile(SCRIPT, 'utf8');
  const { chapters, expected } = parse(md);
  chapters.forEach(assignIds);
  if (chapters.length !== 8) errors.push(`应有 8 章，解析出 ${chapters.length} 章`);

  let assets = {};
  try { assets = JSON.parse(await readFile(path.join(GEN, 'assets.json'), 'utf8')); }
  catch { warn.push('没有 src/generated/assets.json（先运行 npm run assets），跳过素材引用检查'); }
  const direction = (await import(pathToFileURL(path.join(root, 'story', 'direction.mjs')).href)).default;
  applyDirection(chapters, direction, Object.keys(assets).length ? assets : new Proxy({}, { get: () => true }));
  validate(chapters, expected);

  if (DUMP) {
    const ch = chapters.find((c) => c.id === DUMP);
    for (const b of ch.beats) {
      const s = shown(b);
      console.log(`${b.id.padEnd(14)} ${b.t.padEnd(5)} ${(Array.isArray(s) ? s.join(' / ') : s).slice(0, 34).padEnd(34)} ${(b.cues || []).map((c) => c.filter((x) => x !== '').join(' ')).join(' | ')}`);
    }
  }

  // 每章用到的素材，供预加载
  for (const ch of chapters) {
    const used = new Set();
    for (const b of ch.beats) for (const c of b.cues || []) {
      if (['bg', 'cg', 'photo', 'guest', 'prop'].includes(c[0]) && c[1] && c[1] !== 'black') used.add(c[1]);
      if (c[0] === 'momo' && c[2]) used.add(c[2]);
    }
    ch.assets = [...used];
    for (const b of ch.beats) { delete b.notes; delete b.line; }
  }
  const beats = chapters.reduce((n, c) => n + c.beats.length, 0);
  const chars = expected.join('').length;
  const cueCount = chapters.reduce((n, c) => n + c.beats.reduce((m, b) => m + (b.cues?.length || 0), 0), 0);
  for (const w of warn) console.warn('注意：' + w);
  if (errors.length) {
    console.error(`story: 校验失败（${errors.length} 处）`);
    for (const e of errors.slice(0, 40)) console.error(' - ' + e);
    process.exit(1);
  }
  if (!CHECK) {
    await mkdir(GEN, { recursive: true });
    await writeFile(path.join(GEN, 'story.json'), JSON.stringify({ version: 'V0.02', chapters }) + '\n');
  }
  console.log(`story: 8 章，${beats} 拍，正文 ${expected.length} 段 ${chars} 字逐段一致，演出指令 ${cueCount} 条${CHECK ? '（仅校验）' : ''}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
