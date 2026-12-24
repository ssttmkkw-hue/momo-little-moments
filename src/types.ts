export type Cue = [string, ...(string | number)[]];

export interface Beat {
  id: string;
  t: 'card' | 'scene' | 'say' | 'nar' | 'note' | 'pause' | 'end';
  text?: string;
  sp?: string;
  tag?: string;
  title?: string;
  style?: string;
  ms?: number;
  cues?: Cue[];
}

export interface Chapter {
  id: string;
  num: string;
  title: string;
  beats: Beat[];
  assets: string[];
}

export interface Story { version: string; chapters: Chapter[] }

export interface AssetInfo { kind: 'bg' | 'cg' | 'sprites'; w: number; h: number }

/** 某一拍开始时应该持续存在的画面与声音状态。由演出指令从章首累积得到，可随时重算。 */
export interface Vis {
  bg: string;
  cg: string;
  photo: string;
  photoFlag: string;
  momoMode: 'none' | 'phone' | 'adult';
  momoSprite: string;
  guest: string;
  prop: string;
  propLabel: string;
  amb: string;
  bgm: string;
  bgmLv: number;      // 这段音乐的相对音量，1 为正常
  pov: 'male' | 'momo' | 'member';
  locks: number;
}

export interface Settings {
  speed: 'slow' | 'medium' | 'fast' | 'instant';
  autoRate: number;
  music: number;
  amb: number;
  sfx: number;
  mute: boolean;
  reduceMotion: boolean;
}

export interface Pos { ch: number; beatId: string }

export interface SaveData {
  schemaVersion: 1;
  scriptVersion: string;
  cur: Pos | null;      // 现在读到哪
  far: Pos | null;      // 读到过的最远处
  farIdx: number;       // far 在章内的序号，仅用于比较
  read: Record<string, number>; // 每章已读到第几拍，快进只跳这些
  finished: boolean;
  settings: Settings;
}
