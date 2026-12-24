import type { SaveData, Settings } from './types';

const KEY = 'momo-little-moments/save/v1';

export const defaultSettings = (): Settings => ({
  speed: 'medium', autoRate: 1, music: 45, amb: 55, sfx: 50, mute: false,
  reduceMotion: typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
});

const blank = (version: string): SaveData => ({
  schemaVersion: 1, scriptVersion: version, cur: null, far: null, farIdx: -1,
  read: {}, finished: false, settings: defaultSettings(),
});

/** 存储不可用时（隐私模式等）仍可阅读，只是不持久。 */
export let canPersist = true;

export function loadSave(version: string): SaveData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank(version);
    let d: SaveData;
    try { d = JSON.parse(raw) as SaveData; } catch {
      // 存档读不出来：原样留一份备份，然后当作新档，之后照常保存
      localStorage.setItem(KEY + '/broken', raw);
      console.warn('[存档] 内容损坏，已备份到', KEY + '/broken');
      return blank(version);
    }
    if (!d || d.schemaVersion !== 1) return blank(version);
    return { ...blank(version), ...d, settings: { ...defaultSettings(), ...d.settings } };
  } catch {
    canPersist = false;
    return blank(version);
  }
}

export function writeSave(d: SaveData): void {
  if (!canPersist) return;
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { canPersist = false; }
}

export function probeStorage(): void {
  try { localStorage.setItem(KEY + '/probe', '1'); localStorage.removeItem(KEY + '/probe'); }
  catch { canPersist = false; }
}
