# 网页视觉小说技术实现与剧本转写规范

本项目不是一个需要数据库、多人系统或 AI 导演 API 的应用。技术要轻量、长期可编辑、移动优先，所有情感演出可测试、可复现。以下为建议架构，可以选择等价的更简单技术，但验收项不能变。尚未开发。

## 1. 建议工程

优先使用 Vite + TypeScript + CSS，以原生 DOM 或 React（由开发者选择一套即可）实现。网页静态文件可发布到 GitHub Pages 或其他静态站点；没有服务端需求，不绑定特定部署商或对国内网络作未经测试的保证。不能依赖第三方 CDN 加载核心 JS、字体、语音、渲染库或素材。使用相对路径和正确 base 处理子路径部署；微信内置浏览器实际兼容性需要真机验证，而非声称一定可用。

建议目录（可按实际调整）：

```
momo-little-moments/
  AGENTS.md
  README.md
  docs/                         # 本交接包
  scripts/                      # 已定稿候选与历史稿，不被转换器覆盖
  NEXT_STEPS.md
  package.json
  package-lock.json              # 或所选包管理器唯一相应锁文件
  index.html
  src/
    main.ts
    engine/                     # 纯数据驱动、状态机、保存/恢复
    presentation/               # 场景、立绘、CG、字幕、手机物件
    audio/                      # 音乐/环境/人声管理
    ui/                         # 标题、阅读控件、回看、设置
    story/
      chapters/                 # ch01…ch08 可维护数据
      manifest.ts               # 章顺序与版本
    styles/
  tools/
    import-story.*              # Markdown 转写/初始骨架生成；不需在线 AI
    validate-story.*            # 正文映射、资产引用、状态校验
  public/assets/
    manifest.json
    images/{bg,character,cg,prop}
    audio/{bgm,amb,sfx,voice}
  tests/
    story/
    engine/
    e2e/
  docs/production/
    source-map.json
    scene-plan.md
    asset-audit.md
    test-results.md
    CHANGELOG.md
```

优先自动化，不用把一万字硬编码成几十个页面组件。可将 chapter JSON 由 Markdown 一次性导入，然后追加导演元数据；故事作者仍以 Markdown 修改正文，并通过稳定映射同步。不要用每帧重新解析整部剧本。代码格式与依赖版本应锁定。

## 2. 唯一正文及转换规则

源文件：`scripts/桃音_生活点滴_完整剧本_V0.02.md`。本包建立时 Git blob SHA：`a0e399916f03a34dac7563ea0ad0e7b5a28f56b7`。若用户明确更新，记录新版本并重新做正文检验。

- 只取第1章标题到终幕作品名与末句（“还有那么多日子，不必现在就安排好。”）为可阅读正文。首部阅读说明及制作附记不是正片；八章后“本篇完。男主与桃音尚未向彼此告白或确认恋爱关系”是结尾边界说明，不显示该编辑说明为旁白，可给中性的「本篇完」/返回按钮。
- 一级标题「第一章｜围巾放在哪里」等 → chapter title，可做简短章节卡；带完整加粗的日期、场景与视角标记 → 场景元数据（确有必要的可显示一次，不在每句重复）；每段 `**角色：** 正文` → say，保留人物及形态信息；无标签普通段落 → narrate。Markdown 强调及全角符号按照可见文本正确呈现。
- 方括号段落 → 导演注释/效果（背景、CG、音乐、停顿等），不原样显示、不朗读；`---` 为过渡，不做字幕文字。正文中日历、合照、聊天文本、兑换券等「引号内消息」应按语境进入手机/道具演出或保持旁白，不能作为无用内容丢弃。正文包含同一行的破折号/引号/省略号，均按原源可见文本保留。
- 单段较长文字可以在 UI 软分页；数据中保留完整原句及映射，分页后拼接必须一致。不能用 LLM 重新写/提炼/拼接「近义」对白。不要为了高画质生成很多不存在的额外旁白。
- 读完八章前对全部正文做机器校验：从源文件提取预期显示文本和顺序；为每段分配 sourceId，转换结果去掉纯排版标记后按顺序与预期逐段比较。只允许明确列出的章节标题、场次时间的呈现位置变更和制作注释排除；对编辑说明排除列出原因。转写后的对白、内心、会员视角与实体形态必须正确，未覆盖或额外加词均判失败。人工逐章对照原文抽查机器无法判断的含义（手机道具、身份与 POV）。不宣称字符计数单独代表完整性。

## 3. 场景数据协议（设计示例，非现成程序）

将玩家可推进的一段对话/旁白定义为 beat；进入 beat 前的所有背景、表情、音频、相机变化整理为 cue。每个 beat 有唯一稳定 ID。背景、角色、CG、音频的持续状态在进入下一个 beat 后能被应用/恢复，不依赖一次性命令偶然执行。

```ts
type Form = "phone" | "adult-temporary" | "adult-stable" | "offscreen";
type Pov = "male" | "momo" | "member";
type AssetName = string;
interface Scene {
  id: string;                  // c06-s02
  chapterId: string;           // c06
  dateLabel: string;
  locationId: string;
  pov: Pov;
  lockCount: 1 | 2 | 3;        // 内部连续性，不显示 HUD
  momoForm: Form;              // 可被后续明确 cue 变更
  background: AssetName;
  initialCast: { id: string; variant: AssetName; position: string }[];
  beats: Beat[];
}
type Beat =
  | { type: "say"; id: string; sourceId: string; speaker: string;
      text: string; delivery?: "phone" | "adult" | "offscreen";
      voiceId?: AssetName; cuesBefore?: Cue[] }
  | { type: "narrate"; id: string; sourceId: string; text: string;
      pov?: Pov; cuesBefore?: Cue[] }
  | { type: "visualPause"; id: string; sourceDirectiveId: string;
      suggestedMs: number; cuesBefore?: Cue[] }
  | { type: "sceneCard"; id: string; title: string; dateLabel?: string; sourceId?: string };
type Cue =
  | { kind: "bg" | "cg" | "prop"; assetId: AssetName; transition?: "fade" | "cut"; ms?: number }
  | { kind: "clearCg" | "clearProp" | "hideCast" | "stopBgm"; target?: string; ms?: number }
  | { kind: "sprite"; actorId: string; assetId: AssetName; position: string }
  | { kind: "bgm" | "amb" | "sfx"; assetId: AssetName; fadeMs?: number }
  | { kind: "form"; form: Form; lockCount: 1 | 2 | 3 }
  | { kind: "pov"; value: Pov }
  | { kind: "directorNote"; note: string }; // 构建/导演检查用，永不渲染正文
```

可用 JSON 与独立 schema 代替 TS interface。注意 Cue 的必要字段要在实际代码里按种类校验；上述是最小数据示意。能简化时不要为了形式增加过多符号。镜头 zoom、微雨、窗光、画面淡入只是可选属性，不能变成新故事事件。

**转换实例（基于第六章原文）：**

```json
{
  "id": "c06-s02-bXX",
  "sourceId": "stable-v002-map-id",
  "type": "say",
  "speaker": "桃音",
  "text": "借一点肩膀。",
  "delivery": "adult",
  "voiceId": "momo_adult_c06-s02-bXX",
  "cuesBefore": [
    {"kind": "amb", "assetId": "amb_rain_window"},
    {"kind": "cg", "assetId": "cg_c06_rain_window", "transition": "fade", "ms": 400}
  ]
}
```

下一段原文出现真正靠肩动作再切到 `cg_c06_leaning`，不能在请求那句之前提前让桃音抱住男主。示例是待实现的 ID，并未存在正式资产；不要把示例当已有文件。重复使用相同环境 cue 时只维持现有环境，不重复启动声音。每个 sourceId 最好由章号+段序+原文短 hash 组合，后续改稿通过迁移表维持存档映射；不要使用易因插入一段而整体移动的纯数组序号作为永久存档键。

## 4. 心锁与视角状态表（严格剧情约束）

| 时段 | 内部锁数 / 形态 |
|---|---|
| c01–c03 全部 | 1 / phone。Q 版始终在手机（允许作为男主主观视角演出），不能触物、进食、自由在现实房间悬浮，不与会员直接交流 |
| c04-s01 前半 | 1 / phone |
| c04-s01 后半 情人节陆温分别确认 | 2 / phone；道具短镜头。返回住所才按正文变成年实体 |
| c04-s02 | 2 / adult-temporary → phone（茶杯状态匹配） |
| c05-s01、s02 | 2 / adult-temporary → phone；厨房和沙发均在同一有限时段 |
| c05-s03 | 2 / adult-temporary → phone；明确向沈白介绍桃音 |
| c06-s01、s02 | 2 / adult-temporary；林舒正式认识桃音；雨窗靠肩期间实体稳定，夜间才 phone |
| c07-s01 | 2 / phone → adult-temporary，下午工作与便当 |
| c07-s02 | 2 / adult-temporary，手部才可直接接触 |
| c07-s03 | 2 混合回访，按正文与是否实际见过桃音决定人形场或男主转述 |
| c08-s01 | 2 / adult-temporary 参与小聚，回所前已 phone；会员确认镜头 pov=member，不等价于桃音神术 |
| c08-s02 沈白第三对已确认 | 3 / phone → adult-stable（沈白完成）；解除制度期限，随后持续成人 |
| c08-s03…s05 | 3 / adult-stable，自由活动。最后独立 POV、非正式告白 |

内部 form 不是玩家的可编辑资源，绝不基于系统真实时间倒数，也不依赖用户输入。各 beat 必须能从确定的状态恢复，而非播放到某秒才获得锁。会员认识状态由剧情标记核对；Q 版直接对会员台词应报错。不能为了在角色列表显示其他未入场人物而添加新口语。

## 5. 播放器与输入规范

- 点击/触摸舞台或“继续”、键盘 Space/Enter 推进。字动画进行中第一次点击只完整显示当前段，不额外推进；动画完成后点击进入下一段。快速连点、双击、键重复均不能跳过未明确快进的台词；主页/设置、回看与选择控件的点击不冒泡到舞台。
- 自动播放为可选，不默认强迫开启；根据本段文字量与实际音频长度至少给足阅读时间，可调速。建议停顿是额外节奏 hint，用户推进/减少动态时可跳过；自动播放遇到长文字仍要给足时间。初次读的语句不可被“跳过已读”跳过；未读章节默认不开放剧透直达。
- 段落可能跨多行和软分页（手机）。无障碍文本使用真实 DOM，字体可读、按钮 label、焦点顺序、键盘可用、纯鼠标/触屏皆可；避免 canvas 独占所有正文导致复制/辅助阅读困难。不要用 HTML innerHTML 直接渲染不可信的正文/输入，当前故事固定仍推荐安全文本节点或白名单排版。
- 标题、场景切换、CG、道具和立绘独立图层；图资源未加载时可先展示安全替代背景，需记录日志，不能卡死。正式版 P0 缺图为验收失败而不是普通可忽略错误。
- 每章读完可顺序进入下一章。读到结尾后给「回到标题」「回看已读」等中性操作，不弹奖励；不自动接入原作外传。

## 6. 保存与恢复

本地 localStorage（短数据）足够；无需数据库。出现存储受限/不可用时，清楚显示无法持久保存，仍可阅读，不无限弹窗。若选择 IndexedDB 等方案也须有迁移与错误兜底。数据示例：

```json
{
  "schemaVersion": 1,
  "scriptVersion": "V0.02",
  "chapterId": "c06",
  "beatId": "c06-s02-bXX",
  "readThrough": ["c01", "c02", "c03", "c04", "c05"],
  "readBeatIds": ["stable-id"],
  "settings": {"textSpeed": "medium", "auto": false, "reduceMotion": false,
    "musicVolume": 0.4, "voiceVolume": 0.8, "sfxVolume": 0.5}
}
```

自动在安全 beat 边界、章末和离开页面尽力存档；提供清晰的继续入口与重新开始确认。回看、章节回放不意外覆写主进度；如提供回看跳转要说明是重播还是继续阅读。恢复时从对应场景初始状态或已生成的 snapshot 计算持续状态，重新挂载背景、CG、立绘、当前 form、POV、字幕、音乐、环境。一次性 sfx 和光翼过场不得重复触发；当前语音可从头重播（记录策略）。脚本版本变更时检验 beatId 或按 sourceMap 迁移，无法匹配提示从最近章首恢复，不能默默从头覆盖原存档。

## 7. 资源、性能与部署

- 首屏只加载标题和第一章首场所需的资源；章节级资源清单，提前预取下一场的小图和下一句音频；限制并发。大 CG 不同时批量 decode，离场释放不再使用的图/音对象。加载有必要反馈，但不做强制漫长开场。
- 压缩 WebP/AVIF/MP3 等需在视觉及声音真实合格后启用；图像有合理实际尺寸并提供屏幕适配，音频按章/按句取而非打进大 JS 包。建议初始 HTML+CSS+JS 压缩总量约 0.5 MB 内，首进可读所需资源目标 2–4 MB；是优化目标，不凭估算声明结果。静态整包随着实际配音/CG数量自然增长，优先用分章加载而不是为了整包 MB 随意降图质。用真实网络节流测首屏，并报告字节、加载时间与测试条件。
- 字体优先合法已授权、系统简体中文字体；如有自带字体尽量用子集/正确 license，保证罕见汉字与标点。不要将 Google Fonts 等外网作为必要资源。禁止以繁体误转换或乱码破坏人名。
- 静态部署所需 base path、构建产物、缓存更新与测试说明必须写清。若做 Service Worker/PWA，确保版本更新不会一直缓存旧故事，离线仅保证已缓存章节；本篇不必安装，不强制联网。目标是浏览器直接阅读，用户未要求实际公开上线时只提供构建/部署步骤。
- 安全：不使用运行时外部 AI、分析脚本、账号、广告、收集读者数据；不把第三方 key 或原作服务器配置写入前端、本库或提交历史。开发阶段素材生成凭据用环境变量/本地未提交文件。不将用户个人信息写入任何角色素材。

完成后应能执行例如：`npm install`（有锁文件后优先 `npm ci`）、`npm run dev`、`npm run build`、`npm test`、`npm run validate:story`。名称可按实际工程调整，在 README 真实注明；当前只定义要求，尚无这些可执行命令。
