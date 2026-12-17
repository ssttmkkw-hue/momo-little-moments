# art/ 美术生产目录

本目录存放《桃音 · 生活中的点滴》的美术源图。任务说明见 [`docs/08_CODEX_ART_TASK.md`](../docs/08_CODEX_ART_TASK.md)，需求见 [`docs/07_ART_OUTSOURCING_BRIEF.md`](../docs/07_ART_OUTSOURCING_BRIEF.md)。

这里是制作目录，不是网页直接使用的素材。程序侧会从这里挑选、抠图、压缩后放进 `public/assets/`。

## 参考图来源

`ref/` 下的图只作身份和画风参考，不进游戏。前作仓库指 `ssttmkkw-hue/heart-tutoring`，固定提交 `3ea995eceeb987a1ceb335f832da11083844c103`。

| 文件 | 尺寸 | 来源 | 分类 | 本文件 blob SHA |
|---|---|---|---|---|
| `ref/momo_adult_f1.png` | 1664×2496 | 委托方本机 `1204_桃音美术/桃音_B版定稿/01_人形_最喜欢/桃音_衬衫款_F1.png`；前作仓库同图为 `claude/game/public/assets/taoyin_human.webp` | 委托方旧素材（Seedream 生成，委托方选定的 B 版） | `3bbe46494a6ebe1f6a1dd5096073632d27d7000d` |
| `ref/momo_phone_hoodie.png` | 2048×2048 | 委托方本机 `1204_桃音美术/桃音_B版定稿/05_Q版_小翅膀/桃音Q版_W4_卫衣得意_02.png`；前作仓库同图为 `taoyin_ghost_hoodie.webp` | 委托方旧素材（Seedream 生成） | `15d90a8a9be1c449b621128c2067892c4ba8f00a` |
| `ref/momo_phone_shirt.png` | 2048×2048 | 委托方本机 `1204_桃音美术/桃音_B版定稿/05_Q版_小翅膀/桃音Q版_W1_衬衫叉腰_02.png`；前作仓库同图为 `taoyin_ghost.webp` | 委托方旧素材（Seedream 生成） | `5cbe89128690a9f94b6c854b45cd23100af024e3` |
| `ref/hero.png` | 1024×1536 | 前作仓库 `codex/美术/缺项补绘/补绘图/P02.png` | 委托方旧素材（Codex 生成） | `0816b05b61da93ac738a0dbcd7c472b70a4b3b30` |
| `ref/style_tang_keke.png` | 1024×1536 | 前作仓库 `codex/新确定版美术/女会员实装立绘/tang_keke_neutral.png` | 委托方旧素材（Codex 生成） | `97217137e271fb15018744b0f6cbff5e38d56f7e` |
| `ref/wen_ning.png` | 1024×1536 | 前作仓库 `codex/新确定版美术/女会员实装立绘/wen_ning_neutral.png` | 委托方旧素材（Codex 生成） | `a2899eb6976a3d45451f6f1de3dea83e8dc4ed79` |
| `ref/bai_yingyue.png` | 1024×1536 | 前作仓库 `codex/新确定版美术/女会员实装立绘/bai_yingyue_neutral.png` | 委托方旧素材（Codex 生成） | `7e37e6186d71563f63028eb4791c37ac624e933c` |
| `ref/newyear_scarf_dress.webp` | 1080×1920 | 前作仓库 `claude/game/public/assets/cg/window_photo.webp` | 委托方旧素材（生成方未核对） | `743ce097a52677d99497de3f5a4fa90da1820907` |
| `ref/hero_ref.png` | 1024×1536 | 批次 0 使用内置 ImageGen，根据 `ref/hero.png` 生成，见[提示词](prompts/hero_ref.txt) | 男主双视图，仅用于后续 CG 参考 | `f064b8b143a46a14d695eda080cd530d6474a5da` |

## 状态表

状态取值：`todo`（未做）、`done`（已生成并自检通过）、`needs_review`（重试后仍有问题，问题写在备注）、`approved`（委托方已确认）。`approved` 只由委托方或程序侧填写。

### 批次 0：身份与空间定稿（5 张）

| ID | 文件 | 状态 | 实际尺寸 | 备注 |
|---|---|---|---|---|
| `momo_adult_work_neutral` | `sprites/momo_adult_work_neutral.png` | approved | 1024×1536 | 透明 PNG |
| `momo_phone_winter_neutral` | `sprites/momo_phone_winter_neutral.png` | approved | 1254×1254 | 透明 PNG |
| `bg_momo_room_day` | `bg/bg_momo_room_day.png` | approved | 941×1672 |  |
| `bg_agency_day` | `bg/bg_agency_day.png` | approved | 941×1672 |  |
| `bg_street_summer` | `bg/bg_street_summer.png` | approved | 941×1672 |  |

另有 `ref/hero_ref.png`（男主参考，不计入素材）：approved，1024×1536

### 批次 1：纵切（第一、三、六章）（27 张）

| ID | 文件 | 状态 | 实际尺寸 | 备注 |
|---|---|---|---|---|
| `bg_momo_room_day_scarf` | `bg/bg_momo_room_day_scarf.png` | approved | 941×1672 |  |
| `bg_momo_room_night` | `bg/bg_momo_room_night.png` | approved | 941×1672 |  |
| `bg_agency_night` | `bg/bg_agency_night.png` | approved | 941×1672 |  |
| `bg_agency_rain` | `bg/bg_agency_rain.png` | approved | 941×1672 |  |
| `cg_c01_scarf_balcony` | `cg/cg_c01_scarf_balcony.png` | approved | 941×1672 |  |
| `cg_c01_newyear_photo` | `cg/cg_c01_newyear_photo.png` | approved | 941×1672 |  |
| `cg_c03_noodle_shop` | `cg/cg_c03_noodle_shop.png` | approved | 941×1672 |  |
| `cg_c03_lamp` | `cg/cg_c03_lamp.png` | approved | 941×1672 |  |
| `cg_c06_rain_window` | `cg/cg_c06_rain_window.png` | approved | 941×1672 | 回修，窗帘中段束起，茶棕裙改及膝，保留半剥的橘子 |
| `cg_c06_leaning` | `cg/cg_c06_leaning.png` | approved | 941×1672 | 回修，以本次雨窗定稿为底，窗帘绑带、半剥的橘子和裙摆位置一致 |
| `momo_adult_work_listening` | `sprites/momo_adult_work_listening.png` | approved | 1024×1536 | 透明 PNG |
| `momo_adult_work_smile` | `sprites/momo_adult_work_smile.png` | approved | 1024×1536 | 透明 PNG |
| `momo_adult_work_proud` | `sprites/momo_adult_work_proud.png` | approved | 1024×1536 | 回修，透明 PNG，α < 16 占 57.429%，四角 α 0、0、0、0，下巴微抬 |
| `momo_adult_work_tired` | `sprites/momo_adult_work_tired.png` | approved | 1024×1536 | 回修，透明 PNG，α < 16 占 57.534%，四角 α 0、0、0、0 |
| `momo_adult_work_unsure` | `sprites/momo_adult_work_unsure.png` | approved | 1024×1536 | 回修，透明 PNG，α < 16 占 57.355%，四角 α 0、0、0、0 |
| `momo_adult_work_sulky` | `sprites/momo_adult_work_sulky.png` | approved | 1024×1536 | 回修，透明 PNG，α < 16 占 57.628%，四角 α 0、0、0、0 |
| `momo_adult_work_relieved` | `sprites/momo_adult_work_relieved.png` | approved | 1024×1536 | 透明 PNG |
| `momo_phone_winter_proud` | `sprites/momo_phone_winter_proud.png` | approved | 1254×1254 | 透明 PNG |
| `momo_phone_winter_pout` | `sprites/momo_phone_winter_pout.png` | approved | 1254×1254 | 透明 PNG |
| `momo_phone_winter_smile` | `sprites/momo_phone_winter_smile.png` | approved | 1254×1254 | 透明 PNG |
| `momo_phone_winter_curious` | `sprites/momo_phone_winter_curious.png` | approved | 1254×1254 | 透明 PNG |
| `momo_phone_winter_blank` | `sprites/momo_phone_winter_blank.png` | approved | 1254×1254 | 透明 PNG |
| `momo_phone_winter_tired` | `sprites/momo_phone_winter_tired.png` | approved | 1254×1254 | 透明 PNG |
| `momo_phone_winter_surprised` | `sprites/momo_phone_winter_surprised.png` | approved | 1254×1254 | 透明 PNG |
| `lin_shu_neutral` | `sprites/lin_shu_neutral.png` | approved | 1024×1536 | 回修，透明 PNG，α < 16 占 54.070%，四角 α 0、0、0、0，以 `lin_shu_polite` 为底 |
| `lin_shu_polite` | `sprites/lin_shu_polite.png` | approved | 1024×1536 | 透明 PNG |
| `lin_shu_sincere` | `sprites/lin_shu_sincere.png` | approved | 1024×1536 | 回修，透明 PNG，α < 16 占 54.017%，四角 α 0、0、0、0，以 `lin_shu_polite` 为底 |

### 批次 2：全篇其余部分（51 张）

| ID | 文件 | 状态 | 实际尺寸 | 备注 |
|---|---|---|---|---|
| `bg_c05_kitchen` | `bg/bg_c05_kitchen.png` | todo | | |
| `bg_agency_rest` | `bg/bg_agency_rest.png` | todo | | |
| `bg_park_may` | `bg/bg_park_may.png` | todo | | |
| `bg_momo_room_dusk` | `bg/bg_momo_room_dusk.png` | todo | | |
| `bg_agency_spring` | `bg/bg_agency_spring.png` | todo | | |
| `bg_agency_sunset` | `bg/bg_agency_sunset.png` | todo | | |
| `bg_street_winter` | `bg/bg_street_winter.png` | todo | | |
| `bg_street_spring` | `bg/bg_street_spring.png` | todo | | |
| `momo_adult_winter_neutral` | `sprites/momo_adult_winter_neutral.png` | todo | | |
| `momo_adult_winter_surprised` | `sprites/momo_adult_winter_surprised.png` | todo | | |
| `momo_adult_winter_smile` | `sprites/momo_adult_winter_smile.png` | todo | | |
| `momo_adult_winter_ouch` | `sprites/momo_adult_winter_ouch.png` | todo | | |
| `momo_adult_winter_reluctant` | `sprites/momo_adult_winter_reluctant.png` | todo | | |
| `momo_adult_apron_focused` | `sprites/momo_adult_apron_focused.png` | todo | | |
| `momo_adult_apron_proud` | `sprites/momo_adult_apron_proud.png` | todo | | |
| `momo_adult_apron_pout` | `sprites/momo_adult_apron_pout.png` | todo | | |
| `momo_adult_apron_smile` | `sprites/momo_adult_apron_smile.png` | todo | | |
| `momo_adult_apron_waiting` | `sprites/momo_adult_apron_waiting.png` | todo | | |
| `momo_adult_spring_smile` | `sprites/momo_adult_spring_smile.png` | todo | | |
| `momo_adult_spring_surprised` | `sprites/momo_adult_spring_surprised.png` | todo | | |
| `momo_adult_spring_proud` | `sprites/momo_adult_spring_proud.png` | todo | | |
| `momo_adult_spring_shy` | `sprites/momo_adult_spring_shy.png` | todo | | |
| `momo_adult_spring_caring` | `sprites/momo_adult_spring_caring.png` | todo | | |
| `momo_adult_summer_smile` | `sprites/momo_adult_summer_smile.png` | todo | | |
| `momo_adult_summer_excited` | `sprites/momo_adult_summer_excited.png` | todo | | |
| `momo_adult_summer_proud` | `sprites/momo_adult_summer_proud.png` | todo | | |
| `momo_adult_summer_thinking` | `sprites/momo_adult_summer_thinking.png` | todo | | |
| `momo_adult_summer_gentle` | `sprites/momo_adult_summer_gentle.png` | todo | | |
| `momo_adult_summer_content` | `sprites/momo_adult_summer_content.png` | todo | | |
| `momo_phone_spring_neutral` | `sprites/momo_phone_spring_neutral.png` | todo | | |
| `momo_phone_spring_smile` | `sprites/momo_phone_spring_smile.png` | todo | | |
| `momo_phone_spring_proud` | `sprites/momo_phone_spring_proud.png` | todo | | |
| `momo_phone_spring_gentle` | `sprites/momo_phone_spring_gentle.png` | todo | | |
| `wen_ning_neutral` | `sprites/wen_ning_neutral.png` | todo | | |
| `wen_ning_uneasy` | `sprites/wen_ning_uneasy.png` | todo | | |
| `wen_ning_smile` | `sprites/wen_ning_smile.png` | todo | | |
| `bai_yingyue_neutral` | `sprites/bai_yingyue_neutral.png` | todo | | |
| `bai_yingyue_earnest` | `sprites/bai_yingyue_earnest.png` | todo | | |
| `bai_yingyue_smile` | `sprites/bai_yingyue_smile.png` | todo | | |
| `cheng_jia_avatar` | `sprites/cheng_jia_avatar.png` | todo | | |
| `cg_c04_tea_before` | `cg/cg_c04_tea_before.png` | todo | | |
| `cg_c04_tea_after` | `cg/cg_c04_tea_after.png` | todo | | |
| `cg_c05_chocolate` | `cg/cg_c05_chocolate.png` | todo | | |
| `cg_c05_sofa` | `cg/cg_c05_sofa.png` | todo | | |
| `cg_c05_cushions` | `cg/cg_c05_cushions.png` | todo | | |
| `cg_c07_sakura_photo` | `cg/cg_c07_sakura_photo.png` | todo | | |
| `cg_c07_hand_hold` | `cg/cg_c07_hand_hold.png` | todo | | |
| `cg_c08_glow` | `cg/cg_c08_glow.png` | todo | | |
| `cg_c08_glow_off` | `cg/cg_c08_glow_off.png` | todo | | |
| `cg_c08_relief` | `cg/cg_c08_relief.png` | todo | | |
| `cg_c08_calendar_end` | `cg/cg_c08_calendar_end.png` | todo | | |

### 批次 3：标题主视觉（1 张）

| ID | 文件 | 状态 | 实际尺寸 | 备注 |
|---|---|---|---|---|
| `art_title_main` | `cg/art_title_main.png` | todo | | |

合计 84 张：背景 15、CG 与标题 18、立绘与头像 51。

## 批次记录

### 批次 0 · 身份与空间定稿 · 2026-12-17

**完成并自检通过的图及备选**　下表列出 5 张素材和 1 张男主参考图。每张保留 1 个备选，均由内置 ImageGen 原生生成。主选状态为 `done`，待委托方确认。

| ID 与主选原图 | 主选特征 | 备选文件 | 备选特征 |
|---|---|---|---|
| [`momo_adult_work_neutral`](sprites/momo_adult_work_neutral.png) | 麻花针织开衫，略侧身 | [`momo_adult_work_neutral_v2.png`](candidates/momo_adult_work_neutral_v2.png) | 素面开衫，更接近正面 |
| [`momo_phone_winter_neutral`](sprites/momo_phone_winter_neutral.png) | 双脚并拢 | [`momo_phone_winter_neutral_v2.png`](candidates/momo_phone_winter_neutral_v2.png) | 一脚轻抬 |
| [`hero_ref`](ref/hero_ref.png) | 右图闭口微笑 | [`hero_ref_v2.png`](candidates/hero_ref_v2.png) | 右图露齿笑 |
| [`bg_momo_room_day`](bg/bg_momo_room_day.png) | 直背椅、浅色窗帘、黄铜台灯 | [`bg_momo_room_day_v2.png`](candidates/bg_momo_room_day_v2.png) | 弯木椅、蓝窗帘、琥珀玻璃灯 |
| [`bg_agency_day`](bg/bg_agency_day.png) | 圆桌、曲木椅、带轮暖气 | [`bg_agency_day_v2.png`](candidates/bg_agency_day_v2.png) | 方桌、软包椅、暖风机 |
| [`bg_street_summer`](bg/bg_street_summer.png) | 浅墙、条纹篷、兔子和小熊 | [`bg_street_summer_v2.png`](candidates/bg_street_summer_v2.png) | 木立面、蓝瓦、两只小熊 |

**标为 `needs_review` 的图**　无。已逐张对照第 9 节自检并核对 PNG 尺寸。长屏裁切时，住处主选的灯座左缘、婚介所主选的暖气右缘及备选暖风机的一部分可能被裁掉。当前按原图估算，尚未在游戏界面中验证裁切和对话框遮挡。

**实际出图尺寸和立绘背景**　主选与备选同规格。成年桃音 1024×1536、冬装 Q 版 1254×1254，均为透明 PNG。男主双视图 1024×1536，浅灰底。三组背景均为 941×1672。未放大、拼接或修图。

**与任务书不一致的地方及提示词调整**　保留第 4 节展开后的提示词，追加发夹与红绳的画面方位、手脚姿态、男主笑容幅度和双视图间距，便于核对身份。背景补充了机位、材质与物件位置，重试时调整桌面高度、预约表留白和店铺前后关系，以减少裁切、遮挡和伪文字。按第 4 节直接交付三张空间母图及备选，未单独制作平面草图。每张原图的实际提示词、参考图、日期、重试次数及未采用稿的提示词均见 [prompts/](prompts/)。

**需要委托方决定的事**　确认六组是否采用主选，或按 ID 指定备选及需调整之处。确认前暂停，未开始批次 1。

### 批次 1 · 第一、三、六章纵切 · 2026-12-17

沿用批次 0 的主选图，从 `art/batch-0` 的 `3fb81a9` 建立 `art/batch-1`。

**完成并自检通过的图**　27 张，状态均为 `done`。点击 ID 查看原图。

| 类型 | 张数 | 实际尺寸 | ID |
|---|---:|---|---|
| 背景差分 | 4 | 941×1672 | [`bg_momo_room_day_scarf`](bg/bg_momo_room_day_scarf.png)、[`bg_momo_room_night`](bg/bg_momo_room_night.png)、[`bg_agency_night`](bg/bg_agency_night.png)、[`bg_agency_rain`](bg/bg_agency_rain.png) |
| 事件 CG | 6 | 941×1672 | [`cg_c01_scarf_balcony`](cg/cg_c01_scarf_balcony.png)、[`cg_c01_newyear_photo`](cg/cg_c01_newyear_photo.png)、[`cg_c03_noodle_shop`](cg/cg_c03_noodle_shop.png)、[`cg_c03_lamp`](cg/cg_c03_lamp.png)、[`cg_c06_rain_window`](cg/cg_c06_rain_window.png)、[`cg_c06_leaning`](cg/cg_c06_leaning.png) |
| 桃音工作装 | 7 | 1024×1536 | [`momo_adult_work_listening`](sprites/momo_adult_work_listening.png)、[`momo_adult_work_smile`](sprites/momo_adult_work_smile.png)、[`momo_adult_work_proud`](sprites/momo_adult_work_proud.png)、[`momo_adult_work_tired`](sprites/momo_adult_work_tired.png)、[`momo_adult_work_unsure`](sprites/momo_adult_work_unsure.png)、[`momo_adult_work_sulky`](sprites/momo_adult_work_sulky.png)、[`momo_adult_work_relieved`](sprites/momo_adult_work_relieved.png) |
| 桃音冬装 Q 版 | 7 | 1254×1254 | [`momo_phone_winter_proud`](sprites/momo_phone_winter_proud.png)、[`momo_phone_winter_pout`](sprites/momo_phone_winter_pout.png)、[`momo_phone_winter_smile`](sprites/momo_phone_winter_smile.png)、[`momo_phone_winter_curious`](sprites/momo_phone_winter_curious.png)、[`momo_phone_winter_blank`](sprites/momo_phone_winter_blank.png)、[`momo_phone_winter_tired`](sprites/momo_phone_winter_tired.png)、[`momo_phone_winter_surprised`](sprites/momo_phone_winter_surprised.png) |
| 林舒 | 3 | 1024×1536 | [`lin_shu_neutral`](sprites/lin_shu_neutral.png)、[`lin_shu_polite`](sprites/lin_shu_polite.png)、[`lin_shu_sincere`](sprites/lin_shu_sincere.png) |

**标为 `needs_review` 的图**　无。**备选图**　本批无新增备选。**立绘背景**　17 张均为透明 PNG，已核对原生尺寸和透明通道。

**与任务书不一致的地方及提示词调整**　以第 5 节原提示词为基础，补充了人物细节、屏幕朝向和构图位置。重试时加强雨痕、上移流苏和餐具、调整手机大小与位置、缩短两椅间距并明确左腕红绳位置，也调整了林舒首稿偏写实的画风。Q 版按第 5.4 节保留伸手、微俯、屈膝和翅膀变化。每张使用的提示词、参考图、生成日期和重试记录见 [prompts/](prompts/)。只提交内置 ImageGen 原图，未拼接、抠图或放大。

**检查范围**　逐张目视对照母图、立绘和雨窗成对 CG，核对了两张暗屏、人物特征、姿势与安全区。未做像素叠图或游戏内切换、长屏裁切和手机内容叠加测试。立绘的发丝、针织纹理和色调存在细微差异，留灯图的手机比面馆图小。建议实机验收时关注这些细节。

**需要委托方决定的事**　请确认本批是否通过，重点看雨窗与借肩的动作衔接、两张手机画面和林舒的两种笑容。确认前暂停，未开始批次 2。

### 批次 1 验收 · 2026-12-18（程序侧）

验收对象是 `19498f1`。批次 0 的 5 张和 `ref/hero_ref.png` 通过，六组都采用主选。批次 1 的 27 张里 19 张通过，状态改为 `approved`；8 张回修，状态改为 `needs_review`：

- 透明通道损坏：`momo_adult_work_proud`、`momo_adult_work_tired`、`momo_adult_work_unsure`、`momo_adult_work_sulky`、`lin_shu_sincere`。
- 林舒三张身体不一致：`lin_shu_neutral`。
- 雨窗成对镜头前后对不上：`cg_c06_rain_window`、`cg_c06_leaning`。

具体问题、做法和自检方法见 [回修单](reviews/batch-1.md)。回修通过之前不开始批次 2。

### 批次 1 回修 · 2026-12-18

按 [回修单](reviews/batch-1.md) 重做并自检通过 8 张，均标为 `done`，等待程序侧复验。本次没有仍为 `needs_review` 的图。已通过的 19 张未改动。

**立绘与透明通道实测**　以下 6 张均为 1024×1536 透明 PNG。以 α < 16 计完全透明像素，四角顺序为左上、右上、左下、右下。

| 回修立绘 | 完全透明像素占比 | 四角 α |
|---|---:|---|
| [`momo_adult_work_proud`](sprites/momo_adult_work_proud.png) | 57.429% | 0、0、0、0 |
| [`momo_adult_work_tired`](sprites/momo_adult_work_tired.png) | 57.534% | 0、0、0、0 |
| [`momo_adult_work_unsure`](sprites/momo_adult_work_unsure.png) | 57.355% | 0、0、0、0 |
| [`momo_adult_work_sulky`](sprites/momo_adult_work_sulky.png) | 57.628% | 0、0、0、0 |
| [`lin_shu_neutral`](sprites/lin_shu_neutral.png) | 54.070% | 0、0、0、0 |
| [`lin_shu_sincere`](sprites/lin_shu_sincere.png) | 54.017% | 0、0、0、0 |

桃音以 `momo_adult_work_neutral`（57.888%）为对照，林舒以本次 `lin_shu_neutral` 为对照，差值均小于 0.6 个百分点。逐张在深色底和浅色底查看，未见黑边、白边或光晕。桃音四张与底图叠看，身体位置稳定，`proud` 下巴微抬。

**林舒三张叠图检查**　以 `lin_shu_polite` 为底重做其余两张。三张两两以 50% 不透明度叠看，包轮廓和前袋缝线、背带、翻领、三颗扣子、握带的手均目视重合。衣料明暗和局部线条略有差异。

**雨窗两张叠图检查**　先定稿 [`cg_c06_rain_window`](cg/cg_c06_rain_window.png)，再以它为唯一参考生成 [`cg_c06_leaning`](cg/cg_c06_leaning.png)，均为 941×1672。两张窗帘均在中段束起，茶棕裙均改为及膝。叠看时，绑带、半剥的橘子、纸巾与橘皮、裙摆、鞋袜、两把椅子、灯、排期板、文件夹和暖气位置重合。桃音自己靠过去，男主仍面朝窗外，没有伸手搂她。

**与回修单的差异及检查范围**　未发现其他未解决的回修项。叠图核对了位置，发丝、针织纹理、雨痕和橘瓣细节仍有轻微差异。未在游戏内测试切换。只提交内置 ImageGen 原图，未改像素，检查用的叠图未提交。实际提示词、参考图、日期和重试次数已追加至 [prompts/](prompts/)。

### 批次 1 复验 · 2026-12-18（程序侧）

复验对象是 `e63ad52`。回修的 8 张全部通过，状态改为 `approved`。批次 1 的 27 张至此全部通过。

- 透明通道：6 张回修立绘四角 alpha 均为 0，完全透明占比 54%–58%，与汇报的数值一致；人物以外没有残留的不透明像素。
- 林舒三张两两叠合，包、背带、翻领、扣子、握带的手重合。
- 雨窗两张的窗帘、橘子、纸巾、裙长一致。
- 已通过的 19 张和批次 0 的图未被改动。

未在游戏内测试切换，留到程序侧接入时验。

**批次 2 放行。** 按 `docs/08_CODEX_ART_TASK.md` 第 6 节执行，从本分支的最新提交建立 `art/batch-2`。同时遵守 [回修单](reviews/batch-1.md) 的 A 节（每张立绘的透明通道检查方法，实测数值写进备注）和 D 节（手机屏幕宽度、Q 版头身大小、会员画风）。做完后停下汇报，不开始批次 3。
