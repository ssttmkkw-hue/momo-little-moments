import './style.css';
import { story, assets, assetUrl, visAt, sfxOf, preload, preloadChapter } from './engine';
import { layout, render } from './stage';
import { initAudio, applyVolumes, sfx, suspendAudio, audioState } from './audio';
import { renderTrack, trackNames } from './music';
import { loadSave, writeSave, probeStorage, canPersist } from './save';
import type { Beat, Pos } from './types';

const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;
const stageEl = $('#stage');
const textbox = $('#textbox');
const nameEl = textbox.querySelector('.name') as HTMLElement;
const whoEl = textbox.querySelector('.who') as HTMLElement;
const tagEl = textbox.querySelector('.tag') as HTMLElement;
const onEl = textbox.querySelector('.on') as HTMLElement;
const offEl = textbox.querySelector('.off') as HTMLElement;
const textEl = textbox.querySelector('.text') as HTMLElement;
const captionEl = $('#caption'), cardEl = $('#card'), noteEl = $('#note'), endEl = $('#endcard');
const titleEl = $('#title');

const TITLE_ART = 'art_title_main';
const CHAR_MS = { slow: 48, medium: 30, fast: 16, instant: 0 } as const;

probeStorage();
const save = loadSave(story.version);
let chIdx = 0;
let idx = 0;
let playing = false;
let typing = false;
let typeTimer = 0;
let waitTimer = 0;
let auto = false;
let skip = false;
let fullText = '';
let lastAdvance = 0;

const chapter = () => story.chapters[chIdx];
const beat = (): Beat => chapter().beats[idx];
const findIdx = (ch: number, beatId: string) => Math.max(0, story.chapters[ch].beats.findIndex((b) => b.id === beatId));

// ---------- 进度 ----------
function record(): void {
  const b = beat();
  const pos: Pos = { ch: chIdx, beatId: b.id };
  save.cur = pos;
  const farCh = save.far ? save.far.ch : -1;
  if (chIdx > farCh || (chIdx === farCh && idx > save.farIdx)) { save.far = pos; save.farIdx = idx; }
  const id = chapter().id;
  if ((save.read[id] ?? -1) < idx) save.read[id] = idx;
  writeSave(save);
}
const isRead = () => (save.read[chapter().id] ?? -1) >= idx + 1; // 下一拍是否读过

// ---------- 显示一拍 ----------
function clearTimers(): void { clearTimeout(typeTimer); clearTimeout(waitTimer); typing = false; }

function setText(n: number): void {
  onEl.textContent = fullText.slice(0, n);
  offEl.textContent = fullText.slice(n);
}

function startTyping(): void {
  const per = skip ? 0 : CHAR_MS[save.settings.speed];
  textbox.classList.remove('done');
  textEl.scrollTop = 0;
  if (!per) { setText(fullText.length); typingDone(); return; }
  typing = true;
  let n = 0;
  const step = () => {
    n++;
    setText(n);
    if (n >= fullText.length) { typingDone(); return; }
    const c = fullText[n - 1];
    typeTimer = window.setTimeout(step, '。！？…—'.includes(c) ? per * 5 : '，、；：'.includes(c) ? per * 2.5 : per);
  };
  typeTimer = window.setTimeout(step, 120);
}

function typingDone(): void {
  typing = false;
  clearTimeout(typeTimer);
  setText(fullText.length);
  textbox.classList.add('done');
  scheduleNext();
}

/** 这一拍显示完之后，要不要自己往下走。 */
function scheduleNext(): void {
  clearTimeout(waitTimer);
  const b = beat();
  if (skip) {
    if (isRead()) waitTimer = window.setTimeout(() => next(), 70);
    else setSkip(false);
    return;
  }
  const rate = save.settings.autoRate;
  if (b.t === 'pause') waitTimer = window.setTimeout(() => next(), b.ms || 2600);
  else if (b.t === 'scene') waitTimer = window.setTimeout(() => next(), 2400);
  else if (!auto) return;
  else if (b.t === 'card') waitTimer = window.setTimeout(() => next(), 3000 * rate);
  else if (b.t === 'end') return;
  else waitTimer = window.setTimeout(() => next(), Math.max(1300, (b.text || '').length * 85 + 700) * rate);
}

function showBeat(b: Beat): void {
  clearTimers();
  const talk = b.t === 'say' || b.t === 'nar';
  textbox.classList.toggle('on', talk);
  captionEl.classList.toggle('on', b.t === 'scene');
  cardEl.classList.toggle('on', b.t === 'card');
  noteEl.classList.toggle('on', b.t === 'note');
  endEl.classList.toggle('on', b.t === 'end');
  if (talk) {
    textbox.classList.toggle('nar', b.t === 'nar');
    nameEl.dataset.who = b.sp || '';
    whoEl.textContent = b.sp || '';
    tagEl.textContent = b.tag || '';
    fullText = b.text || '';
    startTyping();
    return;
  }
  if (b.t === 'scene') captionEl.textContent = b.text || '';
  if (b.t === 'card') {
    const [num, title] = (b.text || '').split('｜');
    (cardEl.querySelector('small') as HTMLElement).textContent = num;
    (cardEl.querySelector('b') as HTMLElement).textContent = title || '';
  }
  if (b.t === 'note') {
    noteEl.className = 'on ' + (b.style || 'memo');
    noteEl.replaceChildren(Object.assign(document.createElement('p'), { textContent: (b.text || '').replace(/^「|」$/g, '') }));
  }
  if (b.t === 'end') {
    (endEl.querySelector('b') as HTMLElement).textContent = b.title || '';
    (endEl.querySelector('em') as HTMLElement).textContent = b.text || '';
  }
  scheduleNext();
}

/** 进入某一拍。fresh 为真表示是正常读到这里，才播放一次性的音效。 */
function enter(ch: number, i: number, fresh: boolean): void {
  const changedChapter = ch !== chIdx || !playing;
  chIdx = ch; idx = i;
  playing = true;
  stageEl.classList.add('playing');
  render(visAt(chapter(), idx));
  if (fresh && !skip) sfxOf(chapter(), idx).forEach(sfx);
  showBeat(beat());
  record();
  if (changedChapter) void preloadChapter(chapter());
  if (idx === chapter().beats.length - 12 && story.chapters[chIdx + 1]) void preloadChapter(story.chapters[chIdx + 1]);
}

function next(): void {
  if (!playing) return;
  if (idx + 1 < chapter().beats.length) { enter(chIdx, idx + 1, true); return; }
  if (chIdx + 1 < story.chapters.length) { enter(chIdx + 1, 0, true); return; }
  finish();
}

function advance(): void {
  if (!playing || openSheet()) return;
  const now = performance.now();
  if (now - lastAdvance < 140) return; // 连点、按键连发不连跳
  lastAdvance = now;
  if (skip) { setSkip(false); return; }
  if (typing) { clearTimeout(typeTimer); typingDone(); return; }
  if (beat().t === 'end') { finish(); return; }
  next();
}

function finish(): void {
  clearTimers();
  setAuto(false); setSkip(false);
  save.finished = true; writeSave(save);
  $('#fin').hidden = false;
}

function setAuto(on: boolean): void {
  auto = on;
  textbox.querySelector('[data-act="auto"]')!.classList.toggle('active', on);
  if (on) { setSkip(false); if (!typing) scheduleNext(); } else if (!skip && beat().t !== 'pause' && beat().t !== 'scene') clearTimeout(waitTimer);
}
function setSkip(on: boolean): void {
  skip = on;
  textbox.querySelector('[data-act="skip"]')!.classList.toggle('active', on);
  if (on) { auto = false; textbox.querySelector('[data-act="auto"]')!.classList.remove('active'); if (typing) { clearTimeout(typeTimer); typingDone(); } else scheduleNext(); }
}

// ---------- 标题、菜单 ----------
const sheets = ['menu', 'chapters', 'settings', 'backlog', 'confirm'];
const openSheet = () => sheets.find((id) => !$('#' + id).hidden) || (!$('#fin').hidden ? 'fin' : '');
function closeSheets(): void { sheets.forEach((id) => ($('#' + id).hidden = true)); }
function show(id: string): void { closeSheets(); $('#' + id).hidden = false; clearTimeout(waitTimer); if (auto) setAuto(false); if (skip) setSkip(false); }

function refreshTitle(): void {
  const cont = titleEl.querySelector('[data-act="continue"]') as HTMLButtonElement;
  const latest = titleEl.querySelector('[data-act="latest"]') as HTMLButtonElement;
  const start = titleEl.querySelector('[data-act="start"]') as HTMLButtonElement;
  const cur = save.cur, far = save.far;
  cont.hidden = !cur;
  start.textContent = cur ? '从头开始' : '开始';
  start.classList.toggle('primary', !cur);
  cont.classList.add('primary');
  const behind = !!cur && !!far && (cur.ch < far.ch || (cur.ch === far.ch && findIdx(cur.ch, cur.beatId) < save.farIdx));
  latest.hidden = !behind;
  if (cur) cont.textContent = behind ? `继续 · ${story.chapters[cur.ch].num}` : '继续';
  if (behind && far) latest.textContent = `最新进度 · ${story.chapters[far.ch].num}`;
  $('#savehint').hidden = canPersist;
}

function toTitle(): void {
  clearTimers(); closeSheets(); $('#fin').hidden = true;
  playing = false; auto = false; skip = false;
  stageEl.classList.remove('playing');
  [textbox, captionEl, cardEl, noteEl, endEl].forEach((el) => el.classList.remove('on'));
  render({ ...visAt(story.chapters[0], -1) });
  refreshTitle();
  titleEl.classList.remove('out');
}

function begin(ch: number, i: number): void {
  initAudio(save.settings);
  closeSheets(); $('#fin').hidden = true;
  titleEl.classList.add('out');
  playing = false;
  enter(ch, i, false);
}

function fillChapters(): void {
  const farCh = save.finished ? story.chapters.length - 1 : save.far ? save.far.ch : -1;
  const list = $('#chapterlist');
  list.replaceChildren(...story.chapters.map((c, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    const s = document.createElement('small'); s.textContent = c.num;
    b.append(s, document.createTextNode(c.title));
    b.disabled = i > farCh && i !== 0;
    b.classList.toggle('cur', playing && i === chIdx);
    b.addEventListener('click', () => begin(i, 0));
    li.appendChild(b);
    return li;
  }));
}

function fillLog(): void {
  const list = $('#loglist');
  const items: HTMLElement[] = [];
  for (let i = 0; i <= idx; i++) {
    const b = chapter().beats[i];
    if (b.t === 'pause' || b.t === 'end') continue;
    const p = document.createElement('p');
    if (b.t === 'card' || b.t === 'scene') { p.className = 'h'; p.textContent = b.text || ''; }
    else if (b.t === 'say') {
      const n = document.createElement('b'); n.dataset.who = b.sp || ''; n.textContent = (b.sp || '') + (b.tag ? `（${b.tag}）` : '');
      p.append(n, document.createTextNode(b.text || ''));
    } else { if (b.t === 'note') p.className = 'n'; p.textContent = b.text || ''; }
    items.push(p);
  }
  list.replaceChildren(...items);
  requestAnimationFrame(() => { list.scrollTop = list.scrollHeight; });
}

let confirmYes: (() => void) | null = null;
function ask(text: string, yes: () => void): void { $('#confirm-text').textContent = text; confirmYes = yes; show('confirm'); }

function syncSettingsUI(): void {
  const s = save.settings;
  ($('#set-speed') as HTMLSelectElement).value = s.speed;
  ($('#set-auto') as HTMLSelectElement).value = String(s.autoRate);
  ($('#set-music') as HTMLInputElement).value = String(s.music);
  ($('#set-amb') as HTMLInputElement).value = String(s.amb);
  ($('#set-sfx') as HTMLInputElement).value = String(s.sfx);
  ($('#set-mute') as HTMLInputElement).checked = s.mute;
  ($('#set-motion') as HTMLInputElement).checked = s.reduceMotion;
  document.documentElement.classList.toggle('reduce', s.reduceMotion);
}
$('#settings').addEventListener('input', () => {
  const s = save.settings;
  s.speed = ($('#set-speed') as HTMLSelectElement).value as typeof s.speed;
  s.autoRate = Number(($('#set-auto') as HTMLSelectElement).value) || 1;
  s.music = Number(($('#set-music') as HTMLInputElement).value);
  s.amb = Number(($('#set-amb') as HTMLInputElement).value);
  s.sfx = Number(($('#set-sfx') as HTMLInputElement).value);
  s.mute = ($('#set-mute') as HTMLInputElement).checked;
  s.reduceMotion = ($('#set-motion') as HTMLInputElement).checked;
  document.documentElement.classList.toggle('reduce', s.reduceMotion);
  applyVolumes(s); writeSave(save);
});

function act(name: string): void {
  switch (name) {
    case 'start':
      if (save.cur) ask('从第一章开头重新读。读到过的章节和最新进度都会保留。', () => begin(0, 0));
      else begin(0, 0);
      break;
    case 'continue': if (save.cur) begin(save.cur.ch, findIdx(save.cur.ch, save.cur.beatId)); break;
    case 'latest': if (save.far) begin(save.far.ch, findIdx(save.far.ch, save.far.beatId)); break;
    case 'chapters': fillChapters(); show('chapters'); break;
    case 'settings': syncSettingsUI(); show('settings'); break;
    case 'menu': if (playing) show('menu'); break;
    case 'log': if (playing) { fillLog(); show('backlog'); } break;
    case 'auto': setAuto(!auto); break;
    case 'skip': setSkip(!skip); break;
    case 'totitle': toTitle(); break;
    case 'yes': { const f = confirmYes; confirmYes = null; closeSheets(); f?.(); break; }
    case 'close': closeSheets(); if (playing && !typing) scheduleNext(); break;
  }
}

// ---------- 输入 ----------
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const btn = t.closest('[data-act]') as HTMLElement | null;
  if (btn) { e.stopPropagation(); act(btn.dataset.act!); return; }
  if (t.closest('.overlay')) return; // 菜单里的点击不推进正文
  if (t.closest('#stage')) advance();
});
document.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  const sheet = openSheet();
  if (e.key === 'Escape') { if (sheet && sheet !== 'fin') act('close'); else if (playing) act('menu'); return; }
  if (sheet || !playing) return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
  else if (e.key === 'ArrowUp' || e.key === 'PageUp') act('log');
  else if (e.key === 'a' || e.key === 'A') act('auto');
});
stageEl.addEventListener('wheel', (e) => { if (playing && !openSheet() && e.deltaY < -30) act('log'); }, { passive: true });
window.addEventListener('resize', layout);
document.addEventListener('visibilitychange', () => {
  suspendAudio(document.hidden);
  if (document.hidden) { if (auto) setAuto(false); if (skip) setSkip(false); writeSave(save); }
});
window.addEventListener('pagehide', () => writeSave(save));

// ---------- 启动 ----------
layout();
syncSettingsUI();
(titleEl.querySelector('.title-art') as HTMLElement).style.backgroundImage = `url(${assetUrl(TITLE_ART)})`;
$('#backdrop').style.backgroundImage = `url(${assetUrl(TITLE_ART)})`;
refreshTitle();
void preload(TITLE_ART).then(() => preloadChapter(story.chapters[save.cur ? save.cur.ch : 0]));

// 开发与测试用：在控制台里查看状态、跳到任意一拍、检查素材
(window as any).__momo = {
  story, save,
  state: () => ({ ch: chapter().id, idx, beat: beat(), vis: visAt(chapter(), idx), typing, auto, skip, playing }),
  next: () => { if (typing) { clearTimeout(typeTimer); typingDone(); } next(); },
  goto: (chId: string, at: number | string = 0) => {
    const ch = story.chapters.findIndex((c) => c.id === chId);
    begin(ch, typeof at === 'number' ? at : findIdx(ch, at));
  },
  find: (chId: string, prefix: string) => story.chapters.find((c) => c.id === chId)!.beats.findIndex((b) => (b.text || '').startsWith(prefix)),
  renderTrack, trackNames, audio: audioState,
  checkAssets: async () => {
    const bad: string[] = [];
    for (const id of Object.keys(assets)) { const r = await fetch(assetUrl(id), { method: 'HEAD' }); if (!r.ok) bad.push(id); }
    return { total: Object.keys(assets).length, bad };
  },
};
