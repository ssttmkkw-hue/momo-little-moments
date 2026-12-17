# Codex 生图任务书

**Momo Little Moments / 桃音 · 生活中的点滴｜2026-12-17**

这是交给 Codex 的美术生产任务。你这次**只负责生图**：不写程序、不改剧本、不改 `docs/` 和 `AGENTS.md`。全部产出放在仓库的 `art/` 目录下。

- 画什么、为什么这样画：见 [`07_ART_OUTSOURCING_BRIEF.md`](07_ART_OUTSOURCING_BRIEF.md)。
- 怎么做、提示词、存放、汇报：本文。
- 每张图在故事里的上下文：`scripts/桃音_生活点滴_完整剧本_V0.02.md`。生图前请把剧本读一遍。

## 0. 规则

1. **只用内置 ImageGen 出位图。** 不用 SVG、Canvas、Pillow 或任何代码去画、拼贴、合成画面。代码只允许做：格式转换、读尺寸、无损裁掉纯色边。
2. 不调用其他收费接口，不部署，不上传到仓库以外的地方。
3. **全部竖版**，不出横版。
4. **一张一张做**：生成 → 按第 9 节自检 → 不合格就重新生成 → 合格再做下一张。人物跑偏（脸、发型、年龄变了）一律重生成，不要用代码修。同一张最多重试 4 次，仍不合格就在状态表里标 `needs_review` 并写明问题，继续下一张。
5. **批次之间要停下来**：做完批次 0 就停，汇报，等委托方确认后再做批次 1；批次 1 做完同样停下。批次 0 没通过之前，后面的图一张都不要做。
6. 桃音是成年人。任何图都不得幼态化、性感化；不出现告白、接吻、婚礼、求婚、戒指。
7. 图里不出现文字、数字、商标、水印、签名、边框、界面元素。**画面里的手机屏幕一律是空的暗色屏幕**，屏幕尽量正对镜头并且够大，程序之后会往里面叠内容。
8. 不使用任何现有作品的角色和素材，不模仿具体作品或画师。
9. 记录实际用过的提示词。提示词改动过就记录改动后的版本。

## 1. 目录与文件

```
art/
  README.md            状态表和参考图来源（已建好，由你更新）
  ref/                 身份参考图（已放好，只读）
  sprites/<ID>.png     立绘
  bg/<ID>.png          背景
  cg/<ID>.png          CG 和标题主视觉
  prompts/<ID>.txt     每张图实际使用的提示词
  candidates/          想留给委托方挑选的备选图，命名 <ID>_v2.png、<ID>_v3.png
```

- 文件名就是本文给出的 ID，全小写、下划线。
- 每张图配一个 `art/prompts/<ID>.txt`，内容依次是：实际提示词、使用的参考图路径、工具名、生成日期、重试次数。
- 每完成一张，在 `art/README.md` 的状态表里把那一行改成 `done` 或 `needs_review`，并填实际像素尺寸。
- 只保留定稿和少量值得挑选的备选；废图不要提交。

### 尺寸

按工具能给的**最大原生尺寸**出图，不要用代码放大。

| 类型 | 画幅 | 最低尺寸 |
|---|---|---|
| 背景、CG、标题 | 9:16 竖图 | 941×1672 |
| 成年立绘、会员立绘 | 2:3 竖图 | 1024×1536 |
| 桃音 Q 版 | 1:1 | 1024×1024 |
| 程嘉头像 | 1:1 | 1024×1024 |

### 立绘背景

优先直接生成**透明背景** PNG。工具做不到透明时，用完全均匀的浅灰底 `#e9e6e8`：不要渐变、暗角、光晕、地面阴影，头发丝不要融进底色。抠图由程序侧来做，你不用抠。用了哪一种，写在 `prompts/<ID>.txt` 里。

## 2. 参考图

都在 `art/ref/`，来源记录在 `art/README.md`。

| 键 | 文件 | 用途 |
|---|---|---|
| `MOMO_ID` | `art/ref/momo_adult_f1.png` | 桃音成年身份锚点：脸、发型、发色、发饰、红绳 |
| `MOMO_PHONE_HOODIE` | `art/ref/momo_phone_hoodie.png` | 桃音手机 Q 版，冬季卫衣 |
| `MOMO_PHONE_SHIRT` | `art/ref/momo_phone_shirt.png` | 桃音手机 Q 版，短袖衬衫 |
| `HERO_ID` | `art/ref/hero.png` | 男主：脸、发型、开衫 |
| `STYLE` | `art/ref/style_tang_keke.png` | 只参考上色质感和线条密度，不参考人物、服装、姿势 |
| `WEN_NING_ID` | `art/ref/wen_ning.png` | 温宁身份 |
| `BAI_YINGYUE_ID` | `art/ref/bai_yingyue.png` | 白映月身份 |
| `NEWYEAR` | `art/ref/newyear_scarf_dress.webp` | 只参考元旦那条围巾和粉色连衣裙。这张图里桃音的发色偏粉、发夹带翅膀、男主在笑，**这三点都不要学** |

批次 0 通过以后，会多出几张"已定稿图"，后面的图要拿它们当参考：

| 键 | 文件 | 什么时候开始用 |
|---|---|---|
| `MOMO_BASE` | `art/sprites/momo_adult_work_neutral.png` | 所有成年桃音的图 |
| `MOMO_PHONE_BASE` | `art/sprites/momo_phone_winter_neutral.png` | 所有 Q 版的图 |
| `HERO_REF` | `art/ref/hero_ref.png`（你在批次 0 生成） | 所有有男主的 CG |
| `ROOM` | `art/bg/bg_momo_room_day.png` | 住处的所有图 |
| `AGENCY` | `art/bg/bg_agency_day.png` | 婚介所的所有图 |
| `STREET` | `art/bg/bg_street_summer.png` | 商店街的所有图 |

**参考图的用法：身份和空间靠参考图锁，不靠文字。** 每次生成都把对应的参考图作为输入图传进去，不要只贴文字描述。

### 对前作桃音图要改的三点

`MOMO_ID` 是俏皮的夏装前倾姿势，本作要的是安静的冬春日常，所以：

- 姿势改成自然站直，神情收一些。
- 上色向 `STYLE` 那种更柔和的淡彩靠拢，饱和度降一档；脸、发型、配色保持 `MOMO_ID`。
- 体态是普通的成年女性，胸部不突出。

## 3. 共用提示词块

下面的块在后面各条里用花括号引用，例如 `{STYLE}`。使用时把整段文字替换进去。

### `{STYLE}`

```text
Original premium anime visual-novel illustration for a quiet contemporary slice-of-life story about two adults in ordinary working life. Refined thin softly colored linework, soft painterly cel shading with gentle gradients, low-to-medium saturation palette of peach, misty apricot, ivory, warm wood, winter blue and tea brown, natural light decided by the scene, believable everyday objects and materials. Restrained, calm, lived-in mood. No sparkles, no floating hearts, no glow filter, no lens flare. No text, letters, numbers, logos, watermark, signature, border or UI.
```

### `{MOMO}`

```text
Taoyin, a clearly adult young woman in her early twenties, petite, with ordinary natural adult proportions about seven heads tall, small modest bust, no emphasis on chest or thighs, not a child. Short airy apricot-gold bob ending just above the jaw with peach-pink inner streaks and slightly tousled bangs (keep the hair SHORT), one small curved heart-shaped ahoge, rose-pink eyes, a small gold heart hair clip with a thin crimson ribbon bow on the same side of the head as in the reference (do not mirror), a thin red thread tied around her left wrist, a tiny fang visible only when she laughs. Ordinary human form: no wings, no halo, no magic effects.
```

### `{MOMO_PHONE}`

```text
Taoyin in her non-physical phone form: the same adult goddess drawn as a 2.5-head chibi mascot with small fluffy white feather wings. Short apricot-gold bob with peach-pink inner streaks, heart-shaped ahoge, rose-pink eyes, small fang, gold heart hair clip with crimson ribbon bow on the same side as in the reference (do not mirror), red thread on the wrist. Cute but not infantile: no baby features, no pacifier-like look. Crisp clean outlines readable at small sizes.
```

### `{HERO}`

```text
The male protagonist, an ordinary calm man in his mid-twenties with a slim build, short tousled dark-brown hair and brown eyes, exactly as in the hero reference. Not an idol face.
```

### `{SPRITE}`

```text
Knee-up standing character sprite. Standing naturally upright, facing the viewer with a very slight three-quarter turn, shoulders relaxed, both hands visible and resting naturally, eye-level camera. No leaning forward, no pointing, no hands on hips, no wink. Vertical 2:3 canvas, the complete hair silhouette inside the frame with a small margin above the head, body cropped at the knees, character centered. Transparent background; if transparency is unavailable use a perfectly flat even pale grey (#e9e6e8) backdrop with no gradient, vignette, glow or cast shadow. Single character only.
```

### `{OUTFIT_EDIT}`

用于"同一个桃音换一套衣服"。参考图 1 传 `MOMO_BASE`，参考图 2 传 `MOMO_ID`。

```text
Outfit change of the approved sprite. Reference image 1 is the approved sprite: keep its canvas size, framing, character size and position, head position, face, hairstyle, hair ornaments, body proportions, line weight and rendering finish exactly identical. Reference image 2 confirms the character identity. Change only the clothing as described below, with the minimal arm adjustment the new clothes need.
```

### `{EXPR_EDIT}`

用于表情差分。参考图 1 传该套服装已定稿的 `neutral`（围裙那套传 `focused`，春装和夏装传 `smile`）。

```text
Expression edit of the approved sprite. Reference image 1 is the exact sprite to edit. Keep the canvas size, framing, character size and position, head position, outfit, colors, line weight, lighting and background exactly identical. Change only the facial expression and, where stated, a minimal shoulder or hand adjustment, so that swapping the two images in a scene reads as the same person changing expression. Do not change the hairstyle, the hair ornaments or their side.
```

### `{BG}`

```text
Environment illustration composed from scratch in native vertical portrait 9:16 for a mobile visual novel. No people, no characters. Measured from the top: keep y=0-8% visually quiet for a menu; y=23-57% is where a large character sprite's head will be overlaid, so keep this band low-contrast and uncluttered in the center; y=68-100% sits behind a dialogue box and should hold only quiet floor, table edge or furniture bases. Keep everything that identifies the place inside the central 80% of the width. Clean believable perspective, coherent depth, an ordinary modest real place, not luxurious.
```

### `{BG_VARIANT}`

参考图 1 传该空间的母图。

```text
Lighting and season edit of the reference background. Keep the camera, perspective, architecture, furniture and every object in exactly the same position and shape. Change only the time of day, weather, season and lighting as described below. No people.
```

### `{CG}`

```text
Key-event illustration in native vertical portrait 9:16, one coherent authored shot, full bleed. Keep the important faces, hands and objects within y=10-66% and within the central 80% of the width; the bottom 32% sits behind a dialogue box and may only hold table surface, floor or other continuation. Preserve the exact identity of every supplied character reference and the layout of every supplied location reference. Natural adult anatomy, anatomically correct hands with five fingers, modest everyday clothing, no erotic framing. Any phone shown has a blank dark screen facing the camera.
```

### `{PAIR_EDIT}`

用于成对 CG 的第二张。参考图 1 传已定稿的第一张。

```text
Edit of the reference illustration, which is the approved first shot of a matched pair. Keep the camera, framing, lighting, room and every object that is not mentioned below exactly where it is, so the two images can be cross-faded. Change only what is described below.
```

## 4. 批次 0：身份与空间定稿（6 张，做完停下）

这一批决定后面所有图的样子。每张都多出 1 到 2 张备选放进 `art/candidates/`，方便委托方挑。

### `momo_adult_work_neutral` → `art/sprites/`

参考图 1 `MOMO_ID`，参考图 2 `STYLE`。

```text
{STYLE}
Use case: identity-preserve. Create a new sprite of the SAME woman shown in reference image 1: {MOMO}
Reference image 2 benchmarks the softer painterly finish and line density only; do not copy its character, outfit or pose.
{SPRITE}
Outfit: a peach-cream soft knit cardigan worn open over an ivory blouse with a small neat collar, and a tea-brown knee-length A-line skirt. Ordinary office wear for a small consulting office, natural fabric thickness.
Expression: neutral and attentive, a calm professional look with a faint friendly softness, mouth closed.
```

中文要点：桃音工作装中性表情，全作所有成年桃音图的基准。站直、不眨眼、不叉腰。

### `momo_phone_winter_neutral` → `art/sprites/`

参考图 1 `MOMO_PHONE_HOODIE`，参考图 2 `MOMO_ID`。

```text
{STYLE}
Use case: identity-preserve. Create a new pose of the SAME chibi shown in reference image 1: {MOMO_PHONE}
Keep her outfit from reference image 1: a pink zip hoodie with small feather ears on the hood, cream inner top, red tiered skirt, white socks and pink sneakers. Reference image 2 confirms the face and hair colors.
Full body including the wings, floating upright in a simple relaxed pose with both hands resting in front of her, facing the viewer. Expression: neutral and calm with a small closed-mouth smile. Square 1:1 canvas, transparent background (or flat even #e9e6e8), no ground shadow, single character.
```

中文要点：Q 版冬装中性表情，所有 Q 版图的基准。原参考图是坐着指人，这里改成安静地浮着。

### `hero_ref` → `art/ref/hero_ref.png`

参考图 1 `HERO_ID`。这张只给后面的 CG 当参考，不进游戏。

```text
{STYLE}
Use case: identity-preserve. Character reference sheet of the SAME man shown in reference image 1: {HERO}
Two bust-up views side by side on one canvas: on the left a front view with a neutral, slightly awkward expression (not smiling, not frowning); on the right a three-quarter view with a natural relaxed smile. Slate blue-grey knit cardigan over a cream shirt as in the reference. Flat even pale grey backdrop. Vertical 2:3 canvas.
```

中文要点：男主的脸只在两张合照里露出。左边的"没笑也没皱眉"用于元旦合照，右边的自然笑用于樱花合照。

### `bg_momo_room_day` → `art/bg/`

无参考图。这是住处的母图。

```text
{STYLE}
{BG}
A small ordinary one-room city apartment, seen from the protagonist's own seat at a plain wooden table for two. The camera looks across the table to the empty chair on the opposite side and to the window behind it on the left. On the table near the window: one amber-shaded desk lamp (off) and a small phone charging stand beside it. Under the window a plain white room heater. On the windowsill one small potted flower. The far edge of the table sits around y=60-64%. In the right background, kept quiet and soft, the edge of a sofa and a low shelf. Early January morning: the curtain is not fully drawn and cool pale daylight falls across the back of the empty chair. Winter sky outside, no greenery.
```

中文要点：机位是"男主坐在桌前，看向桌对面那把椅子和窗"。这个机位在第三、四、八章反复用，桌、椅、窗、台灯、充电架、暖气的位置从此固定。

### `bg_agency_day` → `art/bg/`

无参考图。这是婚介所的母图。

```text
{STYLE}
{BG}
A small independent matchmaking agency occupying a single modest room, seen from near the entrance beside the reception desk. Warm wood and ivory walls with only a few small peach accents, not a pink room. Lower left foreground: the corner of a wooden reception desk with a closed laptop, a desk lamp and a blue folder. Center right: a small consultation table with two simple chairs. On the right wall a large window with a pale curtain; directly below the window a white room heater occupies the window corner. On the left wall a pinned appointment sheet drawn as a blank grid with no readable writing, and a slim shelf of folders. Light wood floor. A winter morning in January, soft even daylight, bare branches outside.
```

中文要点：前台桌在左下，会客桌椅在中右，窗在右，**窗下是暖气**（第八章暖气会被挪走）。暖木色和象牙白为主，不要粉色少女风。

### `bg_street_summer` → `art/bg/`

无参考图。这是商店街的母图。

```text
{STYLE}
{BG}
A narrow ordinary neighborhood shopping street receding toward the upper center. Small shops with warm yellow hanging shop lamps (unlit in daylight) and blank signboards without any writing. Fixed shops, in order from near to far: on the right a florist with buckets of flowers and a fruit shop with wooden crates of apples; on the left a bakery with a glass display window, a small shop whose window shows two knitted yarn dolls, and a stationery shop. At middle distance a side lane branches off to the right; at that corner stands one cherry tree with a plain wooden bench beneath it. Late May, early summer: the cherry tree is fully green, soft late-afternoon light, clear sky. No people.
```

中文要点：店铺位置和岔路口的樱花树、长椅从此固定。冬夜和春天两张都从这张改。

**批次 0 做完后停下，按第 10 节汇报。**

## 5. 批次 1：纵切（第一、三、六章）

前提：批次 0 已由委托方确认。从这里开始，成年桃音的图都要带 `MOMO_BASE`，男主的图都要带 `HERO_REF`，空间的图都要带对应母图。

### 5.1 背景差分

每条的提示词是 `{STYLE}` + `{BG_VARIANT}` + 下面的描述。

| ID | 参考图 1 | 描述 |
|---|---|---|
| `bg_momo_room_day_scarf` | `ROOM` | `Identical in every way, with one addition: a long cream-white chunky cable-knit scarf with tassels is draped over the back of the empty chair.` |
| `bg_momo_room_night` | `ROOM` | `Winter night. The window is dark blue. The amber desk lamp is on and is the only light source, giving a warm pool of light on the table and the opposite chair; the rest of the room falls into soft shadow.` |
| `bg_agency_night` | `AGENCY` | `Eight in the evening. The window is dark. Only the desk lamp on the reception desk is lit; the consultation chairs are empty and the rest of the room is dim. Quiet, slightly tired mood, not gloomy.` |
| `bg_agency_rain` | `AGENCY` | `An overcast afternoon in mid-March. Fine rain runs down the window glass. Cool subdued daylight from outside with a gentle warm fill from the room lights.` |

中文要点：`bg_momo_room_day_scarf` 是第一章开头"围巾搭在椅背上"，男主把它拿走后切回不带围巾的母图。

### 5.2 CG

**`cg_c01_scarf_balcony`**　无参考图。

```text
{STYLE}
{CG}
Still life, no people and no phone. On a small apartment balcony a long cream-white chunky cable-knit scarf with tassels hangs from a clothes hanger on the drying rail; one end is lifted gently by the wind. Cool clear light of a January morning, pale winter sky, a plain balcony railing and a neighboring rooftop softly out of focus. The scarf is the only subject, placed around y=20-60%.
```

**`cg_c01_newyear_photo`**　参考图 1 `MOMO_BASE`，参考图 2 `HERO_REF`，参考图 3 `NEWYEAR`。

```text
{STYLE}
{CG}
A candid selfie photo taken at arm's length in a city park at dusk on New Year's Day; this image is itself the photograph. Image 1 is Taoyin: {MOMO} Image 2 is the male protagonist: {HERO}
From image 3 take ONLY the clothing: her peach-pink short-sleeved dress with a white collar and red ribbon, and the long cream-white cable-knit scarf with tassels, which is his scarf wrapped around her neck and so long that it trails down to her wrist. Do not take the hair color, hair ornament or the man's expression from image 3.
She is on the left half of the frame, grinning happily and making a peace sign. He is on the right half in a dark down jacket with no scarf, caught before he could smile: not smiling and not frowning, slightly awkward. Their faces do not overlap. Low winter sunset behind them, bare trees, a park bench far behind. Her face around y=30-42%, his around y=24-36%.
```

中文要点：这是"手机里的照片"，程序会拿它当聊天背景，并用气泡盖住男主半张脸，所以两人必须一左一右、脸不重叠。男主**没来得及笑**是全作的伏笔，不能画成笑。

**`cg_c03_noodle_shop`**　无参考图。

```text
{STYLE}
{CG}
First-person view from a man seated alone at a small wooden table in an ordinary, quiet noodle shop on a winter night. On the table: one bowl of steaming noodles, a pair of chopsticks, a small plate of pan-fried dumplings, a tissue box, and one smartphone propped upright against the tissue box with its blank dark screen facing the camera, large enough to read as a second presence at the table. The phone sits around y=30-50%. Warm food steam in the foreground. Through the window behind, a cold blue night street. Far in the background a few unfocused customers without visible faces. Only one meal on the table. Quiet companionship, not a date.
```

中文要点：手机靠着纸巾盒，屏幕朝镜头。只有一份餐。屏幕里的 Q 版桃音由程序叠。

**`cg_c03_lamp`**　参考图 1 `bg_momo_room_night`。

```text
{STYLE}
{CG}
Use the room and camera of reference image 1, framed slightly closer on the table. Late winter night. The phone charging stand has been moved next to the amber desk lamp and a smartphone stands on it with its blank dark screen facing the camera. The lamplight falls on the phone and on the empty half of the table. A faint light comes from a kitchen out of frame. No people, no hands, no magical glow. The empty half of the table is the subject: negative space that reads as patient company.
```

**`cg_c06_rain_window`**　参考图 1 `MOMO_BASE`，参考图 2 `HERO_REF`，参考图 3 `bg_agency_rain`。

```text
{STYLE}
{CG}
The window corner of the agency from reference image 3 on an overcast March afternoon, fine rain running down the glass. Two separate chairs have been placed side by side facing the window. The camera is behind and to the side of the two seated figures, at seated eye level, so that her profile is visible. Image 1 is Taoyin: {MOMO} wearing her peach-cream cardigan, ivory blouse and tea-brown skirt. Image 2 is the male protagonist: {HERO} in his slate blue-grey cardigan, seen only from behind and the side with his face turned to the window.
She sits upright on her own chair, a half-peeled orange in her hands, a tissue with a few pieces of peel on her lap. She looks toward the rain, thoughtful and tired but composed. They are not touching. Medium shot showing both chairs fully.
```

**`cg_c06_leaning`**　参考图 1 已定稿的 `cg_c06_rain_window`。

```text
{STYLE}
{PAIR_EDIT}
She has chosen to lean the side of her head lightly on his shoulder. He has only shifted his posture so that she can rest steadily; he does not put an arm around her and keeps looking at the window. Both remain seated on their own chairs and both chairs stay visible. She still holds the rest of the orange. Her expression is quiet with a small hint of relief; her eyes may be lowered. Natural neck and shoulder anatomy. No embrace, no tears streaming, no hearts, no glow.
```

中文要点：全作最重要的一组。先是两人各坐各的，再是她自己靠过去。不能画成拥抱或大哭。

### 5.3 桃音工作装表情（7 张）

提示词：`{STYLE}` + `{EXPR_EDIT}` + `Expression: ` + 下面的描述。参考图 1 `MOMO_BASE`。文件名 `momo_adult_work_<名>`。

| 名 | 描述 |
|---|---|
| `listening` | `listening carefully, eyes soft and focused on the other person, head tilted very slightly, mouth closed.` |
| `smile` | `a gentle unforced smile, eyes warm, lips closed.` |
| `proud` | `a small pleased, slightly smug smile, chin lifted a little, the tiny fang just showing. Playful but restrained.` |
| `tired` | `mildly tired and distracted: eyes still clear but unfocused, shoulders slightly dropped, a small breath through barely parted lips. No tears.` |
| `unsure` | `about to say something and holding it back: brows slightly drawn, eyes lowered to one side, lips parted a little.` |
| `sulky` | `quietly put out after being spoken to sharply: lips pressed together, eyes turned away, no exaggerated pout and no anger mark.` |
| `relieved` | `a relieved smile with slightly reddened, moist eyes, joy and a weight lifted at once. No tears running down the face.` |

### 5.4 桃音 Q 版冬装表情（7 张）

提示词：`{STYLE}` + `{EXPR_EDIT}` + `Expression: ` + 描述。参考图 1 `MOMO_PHONE_BASE`。文件名 `momo_phone_winter_<名>`。姿势可以跟着表情小幅变化，但头身大小、服装、翅膀和画布不变。

| 名 | 描述 |
|---|---|
| `proud` | `energetic and pleased with herself, a confident grin with the small fang, one fist raised a little, wings perked up.` |
| `pout` | `cheeks puffed in a mild unconvinced pout, brows slightly furrowed. Comedic, not angry.` |
| `smile` | `a bright happy open smile, eyes curved.` |
| `curious` | `leaning forward with wide curious eyes and one small hand reaching out toward the viewer, as if trying to touch something beyond the screen.` |
| `blank` | `sitting still and staring blankly, all her usual energy gone, wings drooping, mouth a small flat line. Quietly deflated, no tears.` |
| `tired` | `head lowered and eyes half closed, hands resting in her lap, tired after a long day. No tears.` |
| `surprised` | `eyes wide and sparkling, mouth open in delighted surprise, wings spread.` |

中文要点：`blank` 和 `tired` 是第三章的关键表情，元气收起来了，但不是哭。

### 5.5 林舒（3 张）

**`lin_shu_neutral`**　参考图 1 `STYLE`（只参考质感）。

```text
{STYLE}
Reference image 1 benchmarks the painterly finish only; do not copy its character.
{SPRITE}
An original East Asian woman aged 30, an ordinary approachable city office worker visiting a small matchmaking agency. Tidy medium-length dark brown hair, subtle natural makeup, a cream blouse under a dark neutral wool coat, a practical tote bag on her shoulder. Realistic adult proportions, no idol styling. She must look clearly different from a short-haired blonde heroine. Expression: neutral and attentive, calm but slightly guarded.
```

表情差分：`{STYLE}` + `{EXPR_EDIT}` + 描述，参考图 1 `lin_shu_neutral`。

| 名 | 描述 |
|---|---|
| `polite` | `a polite social smile that does not quite reach her tired eyes.` |
| `sincere` | `a small sincere smile, a little bittersweet, eyes relaxed.` |

**批次 1 做完后停下，按第 10 节汇报。**

## 6. 批次 2：全篇其余部分

前提：批次 1 已确认。

### 6.1 背景

母图 3 张，提示词 `{STYLE}` + `{BG}` + 描述：

| ID | 参考图 | 描述 |
|---|---|---|
| `bg_c05_kitchen` | `ROOM`（只对齐材质、窗的样式和整体色调） | `The small kitchen corner of the same apartment as the reference: a plain counter with a sink, a compact fridge beside it, a small window above the counter, a few ordinary utensils. A late-February morning with clear sunlight coming through the window. The counter top sits around y=60-64%.` |
| `bg_agency_rest` | `AGENCY`（只对齐材质和色调） | `The rest corner of the same agency as the reference: a small low table with two simple seats, a shelf with a kettle and a microwave. Soft noon light in early April.` |
| `bg_park_may` | 无 | `A city park lawn on a late-May afternoon. Under one broad tree a picnic mat with a few snack boxes and two empty places side by side. Other mats far away and out of focus. No people.` |

差分 5 张，提示词 `{STYLE}` + `{BG_VARIANT}` + 描述：

| ID | 参考图 1 | 描述 |
|---|---|---|
| `bg_momo_room_dusk` | `ROOM` | `Late May at twilight. Soft early-summer blue outside the window, the amber desk lamp on. Leafy green visible outside instead of the winter sky.` |
| `bg_agency_spring` | `AGENCY` | `A bright spring day in late March. Sunlight on the window glass, fresh green outside.` |
| `bg_agency_sunset` | `AGENCY` | `May sunset, warm golden light across the room. ONE structural change: the room heater under the window has been removed and that window corner is now empty floor, with space for a desk.` |
| `bg_street_winter` | `STREET` | `A January night. The yellow shop lamps are lit and glow warmly against cold blue air. The cherry tree is bare. The bakery is half shuttered. No people.` |
| `bg_street_spring` | `STREET` | `An April dusk, still a little chilly. The cherry tree is half in bloom. The shop lamps have just come on.` |

`bg_street_summer` 已在批次 0 完成，这里不重做。

### 6.2 桃音成年其余四套服装

每套先出一张基准图，再出表情。

基准图提示词：`{STYLE}` + `{OUTFIT_EDIT}` + `Outfit: ` + 服装描述 + ` Expression: ` + 基准表情描述。参考图 1 `MOMO_BASE`，参考图 2 `MOMO_ID`。

| 基准图 ID | 服装描述 | 基准表情描述 |
|---|---|---|
| `momo_adult_winter_neutral` | `a loose warm oatmeal turtleneck sweater and a long tea-brown skirt, ordinary winter home wear.` | `neutral and relaxed, mouth closed.` |
| `momo_adult_apron_focused` | `a pale peach long-sleeved top with the sleeves rolled up and a plain cream linen apron tied over it.` | `concentrating on a task, eyes lowered a little, lips pressed lightly together.` |
| `momo_adult_spring_smile` | `a light beige spring coat worn open over an ivory top, a soft dusty-rose long skirt, a small crossbody bag.` | `a happy relaxed smile.` |
| `momo_adult_summer_smile` | `a white short-sleeved cotton blouse and a soft sage-green midi skirt, light and modest early-summer wear.` | `a happy relaxed smile.` |

表情提示词：`{STYLE}` + `{EXPR_EDIT}` + `Expression: ` + 描述。参考图 1 传该套的基准图。

| 文件名 | 描述 |
|---|---|
| `momo_adult_winter_surprised` | `pleasantly surprised by a scent, eyes widened a little, lips parted.` |
| `momo_adult_winter_smile` | `a deeply contented smile, eyes half closed.` |
| `momo_adult_winter_ouch` | `wincing at something too hot, one eye squeezed, brows knitted. Small and comedic.` |
| `momo_adult_winter_reluctant` | `reluctant to stop: looking down with a small regretful expression, lips slightly parted.` |
| `momo_adult_apron_proud` | `a small smug smile, the tiny fang just showing.` |
| `momo_adult_apron_pout` | `a stubborn mock glare with a faint pout, clearly about to laugh.` |
| `momo_adult_apron_smile` | `a bright happy smile.` |
| `momo_adult_apron_waiting` | `nervously watching for a reaction, eyes fixed forward, lips pressed together.` |
| `momo_adult_spring_surprised` | `wide-eyed wonder at something small and delicate, lips parted.` |
| `momo_adult_spring_proud` | `a pleased, slightly smug smile, the tiny fang just showing.` |
| `momo_adult_spring_shy` | `hesitant before asking for something: eyes glancing up, a faint blush, a small uncertain smile. Only a hint of shyness.` |
| `momo_adult_spring_caring` | `gentle concern for someone, brows slightly raised, a soft closed-mouth look.` |
| `momo_adult_summer_excited` | `sudden delight, eyes sparkling, mouth open in a happy exclamation.` |
| `momo_adult_summer_proud` | `a pleased, slightly smug smile, the tiny fang just showing.` |
| `momo_adult_summer_thinking` | `pausing mid-thought, eyes turned up to one side, lips slightly parted.` |
| `momo_adult_summer_gentle` | `a soft tender smile, eyes warm.` |
| `momo_adult_summer_content` | `quietly content and at ease, a faint private smile, eyes lowered.` |

### 6.3 桃音 Q 版春季轻装（4 张）

**`momo_phone_spring_neutral`**　参考图 1 `MOMO_PHONE_BASE`，参考图 2 `MOMO_PHONE_SHIRT`。

```text
{STYLE}
Outfit change of the approved chibi. Reference image 1 is the approved chibi: keep its canvas, head and body size, pose, face, hair, wings and rendering exactly identical. Change only the clothing to the outfit shown in reference image 2: a peach puff-sleeved blouse with a round white collar and coral bow, a coral-rose pleated skirt, white socks and brown shoes. Expression: neutral and calm with a small closed-mouth smile.
```

表情：`{STYLE}` + `{EXPR_EDIT}` + `Expression: ` + 描述，参考图 1 `momo_phone_spring_neutral`。

| 文件名 | 描述 |
|---|---|
| `momo_phone_spring_smile` | `a bright happy open smile.` |
| `momo_phone_spring_proud` | `a pleased, confident grin with the small fang.` |
| `momo_phone_spring_gentle` | `a quiet gentle smile, eyes soft, wings relaxed.` |

### 6.4 会员

**`wen_ning_neutral`**　参考图 1 `WEN_NING_ID`。

```text
{STYLE}
Use case: identity-preserve. Create a new sprite of the SAME adult woman shown in reference image 1, keeping her exact face, long straight dark hair, the red hair stick with a gold flower and tassel, and her composed, reserved air.
{SPRITE}
New outfit for a February day indoors: a dark wine-red knit cardigan over a cream high-necked blouse and a long ivory wool skirt. No bare shoulders. Expression: neutral, cool and restrained.
```

**`bai_yingyue_neutral`**　参考图 1 `BAI_YINGYUE_ID`。

```text
{STYLE}
Use case: identity-preserve. Create a new sprite of the SAME adult woman shown in reference image 1, keeping her exact face, short rose-pink bob and silver star hair clip.
{SPRITE}
New outfit suitable from early spring to early summer: a thin dusty-rose knit cardigan over an ivory top with a modest neckline and an ivory midi skirt. No bare shoulders. Expression: neutral, soft and unhurried.
```

表情：`{STYLE}` + `{EXPR_EDIT}` + `Expression: ` + 描述，参考图 1 传各自的 `neutral`。

| 文件名 | 描述 |
|---|---|
| `wen_ning_uneasy` | `self-conscious, eyes lowered to one side, lips pressed together.` |
| `wen_ning_smile` | `a small restrained smile.` |
| `bai_yingyue_earnest` | `saying something honest that is a little hard to say: steady eyes, brows slightly drawn, lips parted.` |
| `bai_yingyue_smile` | `a small soft smile.` |

**`cheng_jia_avatar`**　无参考图。

```text
{STYLE}
Head-and-shoulders profile portrait of an original East Asian man aged 32, a field technician at an equipment company. Neat short dark hair, a simple work jacket over a plain shirt, a reserved warm expression and a practical, steady manner. Ordinary and likeable; not clumsy, not a comic or failed-looking character. Front view, plain soft warm-grey backdrop, square 1:1 canvas.
```

### 6.5 CG

**`cg_c04_tea_before`**　参考图 1 `momo_adult_winter_neutral`，参考图 2 `bg_momo_room_night`。

```text
{STYLE}
{CG}
The room, table and camera of reference image 2, on a late-winter evening lit by the amber desk lamp. Image 1 is Taoyin: {MOMO} wearing her oatmeal turtleneck sweater. She sits on the chair across the table, warming both hands around her own ceramic cup, looking relaxed and a little surprised at how good the tea smells. On the table: two different everyday ceramic cups (hers and one in the near foreground belonging to the viewer), a small teapot, a small box of chocolates, and a smartphone lying flat with a blank dark screen. Faint steam. Her face around y=28-40%. Grounded and ordinary, no magical effects.
```

**`cg_c04_tea_after`**　参考图 1 已定稿的 `cg_c04_tea_before`。

```text
{STYLE}
{PAIR_EDIT}
The woman is no longer there and her chair is empty. Her cup now has a lid on it and has been moved to the center of the table; it is still partly full. Everything else, including the viewer's cup, the teapot, the chocolates, the phone, the lamp and the light, stays exactly as it was. Quiet negative space. This shows that her time in physical form has ended for today; it is not a farewell and must not look sad or ominous.
```

**`cg_c05_chocolate`**　参考图 1 `bg_c05_kitchen`（只对齐台面和光线）。

```text
{STYLE}
{CG}
Close still life on the kitchen counter of the reference in late-morning window light. A small plate with handmade chocolates: the plumpest heart-shaped piece sits alone in the center, and a few others around it are visibly uneven and imperfect. A used heart-shaped silicone mold and a spoon beside the plate. No people; at most the edge of one hand. The plate sits around y=35-55%.
```

**`cg_c05_sofa`**　参考图 1 `momo_adult_apron_focused`（取服装，不要围裙），参考图 2 `HERO_REF`，参考图 3 `ROOM`（只对齐材质和色调）。

```text
{STYLE}
{CG}
Early-afternoon sunlight across a plain soft sofa in the same apartment as reference image 3. Image 1 is Taoyin: {MOMO} wearing the pale peach long-sleeved top from image 1 WITHOUT the apron. Image 2 is the male protagonist: {HERO} in a plain long-sleeved home top, shown only from the shoulder down or from behind and to the side, face not visible. They sit side by side on adjacent cushions, both looking ahead, not posing for the viewer. A loose cushion beside her lightly touches his sleeve. No embrace, no hand-holding, no head on shoulder. On a side table a small box of handmade chocolates. Her face around y=28-40%.
```

**`cg_c05_cushions`**　参考图 1 已定稿的 `cg_c05_sofa`。

```text
{STYLE}
{PAIR_EDIT}
Both people are gone. The sofa is empty: two cushions sit side by side, and one of them still keeps a shallow dent where someone was leaning. The sunlight, the side table and the box of chocolates stay exactly as they were.
```

**`cg_c07_sakura_photo`**　参考图 1 `momo_adult_spring_smile`，参考图 2 `HERO_REF`，参考图 3 `bg_street_spring`。

```text
{STYLE}
{CG}
A candid selfie photo taken at arm's length at the lane corner of reference image 3 on an April dusk, with the half-bloomed cherry tree behind; this image is itself the photograph. Image 1 is Taoyin: {MOMO} in her light beige spring coat. Image 2 is the male protagonist: {HERO} in his slate blue-grey cardigan. Both are smiling spontaneously and naturally, his smile matching the relaxed smile in image 2. Slightly off-center, casual framing, not a formal couple portrait. No stickers, no flowers held in hands. Her face around y=30-42%, his around y=24-36%, faces not overlapping.
```

中文要点：与元旦合照呼应。同样是自拍，这次他笑了。

**`cg_c07_hand_hold`**　参考图 1 已定稿的 `cg_c07_sakura_photo`（只对齐两人的袖口和光线）。

```text
{STYLE}
{CG}
Close-up of two adult hands on a plain wooden bench under a cherry tree at dusk. Her open palm faces up and his hand rests on it; her fingers are gently closed together around it, loose rather than gripping. Her sleeve is the light beige spring coat with a thin red thread on the wrist; his is the slate blue-grey cardigan. Soft blossom shadows fall across the hands. The corner of a shopping bag is visible beside the bench. Exactly two hands, correct number and joints of fingers, natural proportions. No interlocked fingers, no rings, no faces. The hands sit around y=35-55%.
```

**`cg_c08_glow`**　参考图 1 `MOMO_BASE`，参考图 2 `bg_agency_sunset`。

```text
{STYLE}
{CG}
The agency of reference image 2 at May sunset, the window corner empty. Image 1 is Taoyin: {MOMO} wearing her peach-cream cardigan, ivory blouse and tea-brown skirt. She stands naturally beside the reception desk, one hand resting on the familiar wooden desk edge, looking down at the fingertips of her other hand with quiet disbelief and relief. For this single image only, a soft fleeting golden light and faint delicate wings made of light appear behind her. Not a transformation scene: no costume change, no giant halo, no battle effects, no triumph pose. Her face around y=26-38%.
```

**`cg_c08_glow_off`**　参考图 1 已定稿的 `cg_c08_glow`。

```text
{STYLE}
{PAIR_EDIT}
The golden light and the wings of light have completely faded. She stands exactly as before, an ordinary adult woman in the sunset-lit office, same pose, same expression.
```

中文要点：这是全作唯一出现光翼的画面。`_off` 用来表现"光散去后她还是普通人形"。

**`cg_c08_relief`**　参考图 1 已定稿的 `cg_c08_glow_off`，参考图 2 `HERO_REF`。

```text
{STYLE}
{CG}
The same office, light and clothing as reference image 1. Taoyin has stepped up to the male protagonist ({HERO}, in a cream shirt with rolled sleeves, seen from behind and to the side, face not visible) and is giving him a brief hug, her face buried against his shoulder. One of his hands rests lightly on her back, patting it. Medium shot, both figures standing. A short, relieved hug between two adults: no kiss, no proposal or confession pose, no lifting or spinning. Her head around y=26-38%.
```

**`cg_c08_calendar_end`**　参考图 1 `bg_momo_room_dusk`。

```text
{STYLE}
{CG}
Still life on the table of reference image 1 at late-May twilight, the amber desk lamp on. Two familiar everyday ceramic cups, two small dessert plates with only traces of caramel pudding left, a plain pencil, and one open tabletop calendar standing almost square-on to the camera. The calendar page shows only a clean empty grid of day cells with no numbers and no writing. In ONE cell of the right-most column there is a single small pencil circle, and just below it a tiny casually drawn sun. Every other cell is empty. No people, no hands, no hearts, no wedding items. The calendar sits around y=28-52%. Quiet, everyday, with a lot of open space.
```

中文要点：全作最后一个画面。重点是那些空着的格子。格子里不要有任何数字和字。

**批次 2 做完后停下，按第 10 节汇报。**

## 7. 批次 3：标题主视觉

前提：批次 2 已确认。

**`art_title_main`**　参考图 1 `momo_adult_summer_gentle`，参考图 2 `bg_momo_room_dusk`。

```text
{STYLE}
Title key visual in native vertical portrait 9:16, full bleed. The apartment of reference image 2 on an early-summer evening. Image 1 is Taoyin: {MOMO} in her white short-sleeved blouse and sage-green skirt, standing by the window with a calm, natural expression, turned slightly toward the room. On the table the amber desk lamp is lit and two everyday ceramic cups stand side by side. Keep y=0-25% as quiet wall or window light for a title to be overlaid, and y=70-100% as quiet table or floor for menu buttons. Her face around y=34-46%. No confession, wedding or couple imagery; she is alone in the frame.
```

## 8. 数量与批次总表

| 批次 | 内容 | 张数 |
|---|---|---|
| 0 | 桃音工作装基准、Q 版冬装基准、3 张空间母图；另有 `hero_ref` 1 张不计入素材 | 5 |
| 1 | 背景差分 4、CG 6、桃音工作装表情 7、Q 版冬装表情 7、林舒 3 | 27 |
| 2 | 背景 8、桃音其余四套 21、Q 版春装 4、会员 7、CG 11 | 51 |
| 3 | 标题主视觉 | 1 |
| 合计 | | 84 |

分类合计：背景 15、CG 与标题 18、立绘与头像 51。逐张清单见 `art/README.md`。

## 9. 自检

每张图生成后，对照参考图逐项检查。任何一项不过就重新生成。

**所有图**

- 画面里没有文字、数字、商标、水印、边框。
- 没有多余的人、多余的手、重复的饰品。
- 不是横图裁成的竖图，没有上下黑边。

**有桃音的图**

- 杏金色短发、粉色内挑染、心形呆毛、玫瑰色眼睛都在；头发没有变长、没有变成粉发。
- 金色心形发夹和红丝带在，位置与参考图同侧，没有左右镜像，没有变成带翅膀的发夹。
- 左手腕有红绳（看得见手腕时）。
- 是成年人的脸和体态，胸部不突出，衣服不暴露。
- 成年形态没有翅膀（`cg_c08_glow` 除外）；Q 版有翅膀。

**立绘**

- 同一套服装的各个表情叠在一起时，头的位置、大小、衣服都没有位移。
- 站直，没有前倾、指人、叉腰、眨眼。
- 背景是透明的，或是完全均匀的浅灰；没有渐变、光晕、投影。
- 头发的完整轮廓（含呆毛）在画布内。

**背景**

- 没有人物。
- 差分和母图叠在一起时，家具、门窗、物件位置一致。
- `bg_agency_sunset` 的窗下没有暖气；其余四张婚介所都有。
- 三张商店街的店铺位置一致，樱花树分别是枯枝、半开、全绿。

**CG**

- 脸、手、关键物件在画面高度 10% 到 66% 之间，没有落在最下面三分之一。
- 手指数量和关节正确。
- 手机屏幕是空的暗色。
- 成对的两张叠在一起时，没有改动的部分对得上。
- 男主只在 `cg_c01_newyear_photo` 和 `cg_c07_sakura_photo` 露正脸；元旦那张他没有笑。
- 画的是提示词描述的那个瞬间，没有多出拥抱、牵手、亲吻。

## 10. 汇报

每个批次做完，在回复里按下面的格式汇报，并把同样的内容写进 `art/README.md` 的"批次记录"一节：

```
批次：
完成并自检通过的图：（列 ID）
标为 needs_review 的图：（列 ID 和具体问题）
放了备选的图：（列 ID 和备选文件名）
实际出图尺寸：（按类型）
立绘背景：透明 / 浅灰底
与任务书不一致的地方：（提示词做了哪些改动、为什么）
需要委托方决定的事：
```

只写实际做到的。没做的、没检查的，如实写没做。

提交方式：每个批次提交到独立分支 `art/batch-0`、`art/batch-1`……并推送，不要合并到 main，由委托方看过后合并。
