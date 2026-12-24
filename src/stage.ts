// 舞台：把某一拍的持续状态（Vis）画到 DOM 上。只做"应该是什么样"，不关心怎么走到这里。
import { assetUrl, preload } from './engine';
import { setAmb, setBgm } from './audio';
import type { Vis } from './types';

const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;

/** 两张叠放的图交替淡入，用来做背景、CG、表情的切换。 */
class Fader {
  private a = new Image();
  private b = new Image();
  private front = this.a;
  private tok = 0;
  cur = '';
  /** 新图真正显示出来的那一刻调用（叠在图上的东西要跟着它走，不能抢先）。 */
  onShow: (() => void) | null = null;
  constructor(parent: HTMLElement) {
    for (const im of [this.a, this.b]) { im.alt = ''; im.decoding = 'async'; im.draggable = false; parent.appendChild(im); }
  }
  set(id: string): void {
    if (id === 'black') id = '';
    if (id === this.cur) return;
    this.cur = id;
    const tok = ++this.tok;
    const prev = this.front;
    if (!id) { this.a.classList.remove('on'); this.b.classList.remove('on'); return; }
    const next = prev === this.a ? this.b : this.a;
    preload(id).then(() => {
      if (tok !== this.tok) return;
      next.src = assetUrl(id);
      const show = () => {
        if (tok !== this.tok) return;
        next.classList.add('on'); prev.classList.remove('on'); this.front = next;
        this.onShow?.();
      };
      (next.decode ? next.decode() : Promise.resolve()).then(show, show);
    });
  }
}

// CG 里手机屏幕的位置（占图的百分比）。画面里的屏幕是留空的，Q 版桃音由这里叠上去。
const SLOTS: Record<string, [number, number, number, number]> = {
  cg_c03_noodle_shop: [68.4, 34.2, 18.2, 20.6],
  cg_c03_lamp: [25.6, 33.5, 10.3, 13.0],
};

const stage = $('#stage');
const backdrop = $('#backdrop');
const mk = (parent: HTMLElement, cls: string) => { const d = document.createElement('div'); d.className = cls; parent.appendChild(d); return d; };

const bgCover = mk($('#bg'), 'cover');
const bgF = new Fader(bgCover);
const spGuest = new Fader(mk($('#sprites'), 'sp guest fader'));
const spMomo = new Fader(mk($('#sprites'), 'sp momo fader'));
const cgCover = mk($('#cg'), 'cover');
const cgF = new Fader(cgCover);
const slotEl = mk(cgCover, 'slot');
const slotF = new Fader(mk(slotEl, 'chibi fader'));
const phoneEl = $('#phone');
const phoneF = new Fader(phoneEl.querySelector('.chibi') as HTMLElement);
phoneEl.querySelector('.chibi')!.classList.add('fader');
const textbox = $('#textbox');
const miniChibi = mk(textbox.querySelector('.mini') as HTMLElement, 'chibi fader');
(textbox.querySelector('.mini img') as HTMLElement).remove();
const miniF = new Fader(miniChibi);
const photoEl = $('#photo');
const photoImg = photoEl.querySelector('img') as HTMLImageElement;
const propEl = $('#prop');
const locksEl = $('#locks');

export function layout(): void {
  const w = stage.clientWidth, h = stage.clientHeight;
  stage.style.setProperty('--u', `${w / 100}px`);
  // 让 9:16 的图铺满舞台：长屏手机上左右各裁掉一点（美术按这个安全区画的）
  const cw = Math.max(w, (h * 941) / 1672);
  stage.style.setProperty('--cw', `${cw}px`);
  stage.style.setProperty('--ch', `${(cw * 1672) / 941}px`);
}

let lastBackdrop = '';
let lastPhoto = '';
export function render(v: Vis): void {
  const cgUp = !!v.cg, photoUp = !!v.photo;
  bgF.set(v.bg);
  const cgChanged = cgF.cur !== v.cg;
  cgF.set(v.cg);
  const still = v.cg || (v.bg !== 'black' ? v.bg : '');
  if (still !== lastBackdrop) { lastBackdrop = still; backdrop.style.backgroundImage = still ? `url(${assetUrl(still)})` : 'none'; }

  const adult = v.momoMode === 'adult' && !cgUp && !photoUp ? v.momoSprite : '';
  const guest = !cgUp && !photoUp ? v.guest : '';
  spMomo.set(adult);
  spGuest.set(guest);
  stage.classList.toggle('pair', !!adult && !!guest);

  // 手机里的桃音放在哪：CG 里有屏幕就叠进屏幕；有 CG 或照片但没屏幕就用对话框上的小头像；否则是手机
  let where: 'none' | 'phone' | 'slot' | 'mini' = 'none';
  if (v.momoMode === 'phone') where = cgUp && SLOTS[v.cg] && !photoUp ? 'slot' : cgUp || photoUp ? 'mini' : 'phone';
  phoneF.set(where === 'phone' ? v.momoSprite : '');
  slotF.set(where === 'slot' ? v.momoSprite : '');
  miniF.set(where === 'mini' ? v.momoSprite : '');
  phoneEl.classList.toggle('on', where === 'phone');
  phoneEl.classList.toggle('side', where === 'phone' && !!guest);
  stage.classList.toggle('sidephone', where === 'phone' && !!guest);
  textbox.classList.toggle('hasmini', where === 'mini');
  // 屏幕叠图要等对应的 CG 真正换上来再出现，否则会先贴在上一张图上
  const placeSlot = () => {
    slotEl.classList.toggle('on', where === 'slot');
    if (where === 'slot') {
      const [x, y, w, h] = SLOTS[v.cg];
      Object.assign(slotEl.style, { left: x + '%', top: y + '%', width: w + '%', height: h + '%' });
    }
  };
  if (cgChanged && where === 'slot') { slotEl.classList.remove('on'); cgF.onShow = placeSlot; } else { cgF.onShow = null; placeSlot(); }

  photoEl.classList.toggle('on', photoUp);
  photoEl.classList.toggle('bubbles', photoUp && v.photoFlag === 'bubbles');
  if (photoUp && v.photo !== lastPhoto) { lastPhoto = v.photo; photoImg.src = assetUrl(v.photo); }

  propEl.classList.toggle('on', !!v.prop);
  if (v.prop) {
    (propEl.querySelector('img') as HTMLImageElement).src = assetUrl(v.prop);
    (propEl.querySelector('span') as HTMLElement).textContent = v.propLabel;
  }

  locksEl.classList.toggle('on', v.locks > 0);
  locksEl.querySelectorAll('i').forEach((el, i) => el.classList.toggle('lit', i < v.locks));

  textbox.dataset.pov = v.pov;
  (textbox.querySelector('.pov') as HTMLElement).textContent = v.pov === 'momo' ? '桃音视角' : v.pov === 'member' ? '会员视角' : '';

  setAmb(v.amb);
  setBgm(v.bgm, v.bgmLv);
}
