import storyJson from './generated/story.json';
import assetsJson from './generated/assets.json';
import type { Story, Chapter, Vis, Cue, AssetInfo } from './types';

export const story = storyJson as unknown as Story;
export const assets = assetsJson as unknown as Record<string, AssetInfo>;

export function assetUrl(id: string): string {
  const info = assets[id];
  const dir = info ? info.kind : 'bg';
  return `${import.meta.env.BASE_URL}assets/${dir}/${id}.webp`;
}

export function emptyVis(): Vis {
  return {
    bg: 'black', cg: '', photo: '', photoFlag: '', momoMode: 'none', momoSprite: '',
    guest: '', prop: '', propLabel: '', amb: '', bgm: '', bgmLv: 1, pov: 'male', locks: 0,
  };
}

/** 把一条演出指令作用到持续状态上。一次性的音效不在这里。 */
export function applyCue(v: Vis, c: Cue): void {
  const a = String(c[1] ?? '');
  switch (c[0]) {
    case 'bg': v.bg = a; break;
    case 'cg': v.cg = a; break;
    case 'photo': v.photo = a; v.photoFlag = String(c[2] ?? ''); break;
    case 'momo': v.momoMode = a as Vis['momoMode']; v.momoSprite = String(c[2] ?? ''); break;
    case 'guest': v.guest = a; break;
    case 'prop': v.prop = a; v.propLabel = String(c[2] ?? ''); break;
    case 'amb': v.amb = a; break;
    case 'bgm': v.bgm = a; v.bgmLv = c[2] != null ? Number(c[2]) / 100 : 1; break;
    case 'pov': v.pov = a as Vis['pov']; break;
    case 'locks': v.locks = Number(c[1]) || 0; break;
  }
}

/** 从章首重放到第 idx 拍（含），得到这一拍的持续状态。存档恢复、跳转都走这里。 */
export function visAt(ch: Chapter, idx: number): Vis {
  const v = emptyVis();
  for (let i = 0; i <= idx && i < ch.beats.length; i++) {
    for (const c of ch.beats[i].cues || []) applyCue(v, c);
  }
  return v;
}

export function sfxOf(ch: Chapter, idx: number): string[] {
  return (ch.beats[idx].cues || []).filter((c) => c[0] === 'sfx').map((c) => String(c[1]));
}

const loaded = new Map<string, Promise<void>>();
export function preload(id: string): Promise<void> {
  if (!id || id === 'black' || !assets[id]) return Promise.resolve();
  let p = loaded.get(id);
  if (!p) {
    p = new Promise<void>((res) => {
      const im = new Image();
      im.onload = () => res();
      im.onerror = () => { console.warn('[素材] 加载失败', id); res(); };
      im.src = assetUrl(id);
    });
    loaded.set(id, p);
  }
  return p;
}

/** 按出现顺序预取一章的图，同时最多 3 张。 */
export async function preloadChapter(ch: Chapter): Promise<void> {
  const q = [...ch.assets];
  const worker = async () => { while (q.length) await preload(q.shift()!); };
  await Promise.all([worker(), worker(), worker()]);
}
