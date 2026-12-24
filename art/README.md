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
| `bg_c05_kitchen` | `bg/bg_c05_kitchen.png` | approved | 941×1672 | 台面前缘约在画高 59% 处 |
| `bg_agency_rest` | `bg/bg_agency_rest.png` | approved | 941×1672 |  |
| `bg_park_may` | `bg/bg_park_may.png` | approved | 941×1672 |  |
| `bg_momo_room_dusk` | `bg/bg_momo_room_dusk.png` | approved | 941×1672 |  |
| `bg_agency_spring` | `bg/bg_agency_spring.png` | approved | 941×1672 | 保留窗下暖气 |
| `bg_agency_sunset` | `bg/bg_agency_sunset.png` | approved | 941×1672 | 窗下暖气已移走，保留空地 |
| `bg_street_winter` | `bg/bg_street_winter.png` | approved | 941×1672 | 冬夜光枝，面包店卷帘半落 |
| `bg_street_spring` | `bg/bg_street_spring.png` | approved | 941×1672 | 四月黄昏，樱花半开 |
| `momo_adult_winter_neutral` | `sprites/momo_adult_winter_neutral.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 56.258%，四角 α 0、0、0、0 |
| `momo_adult_winter_surprised` | `sprites/momo_adult_winter_surprised.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 55.909%，四角 α 0、0、0、0 |
| `momo_adult_winter_smile` | `sprites/momo_adult_winter_smile.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 55.779%，四角 α 0、0、0、0 |
| `momo_adult_winter_ouch` | `sprites/momo_adult_winter_ouch.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 56.075%，四角 α 0、0、0、0，按 6.2 的烫到表情单眼紧闭 |
| `momo_adult_winter_reluctant` | `sprites/momo_adult_winter_reluctant.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 56.140%，四角 α 0、0、0、0 |
| `momo_adult_apron_focused` | `sprites/momo_adult_apron_focused.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.487%，四角 α 0、0、0、0 |
| `momo_adult_apron_proud` | `sprites/momo_adult_apron_proud.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.183%，四角 α 0、0、0、0 |
| `momo_adult_apron_pout` | `sprites/momo_adult_apron_pout.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.021%，四角 α 0、0、0、0 |
| `momo_adult_apron_smile` | `sprites/momo_adult_apron_smile.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.299%，四角 α 0、0、0、0 |
| `momo_adult_apron_waiting` | `sprites/momo_adult_apron_waiting.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.341%，四角 α 0、0、0、0 |
| `momo_adult_spring_smile` | `sprites/momo_adult_spring_smile.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 56.382%，四角 α 0、0、0、0 |
| `momo_adult_spring_surprised` | `sprites/momo_adult_spring_surprised.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 56.120%，四角 α 0、0、0、0 |
| `momo_adult_spring_proud` | `sprites/momo_adult_spring_proud.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 56.029%，四角 α 0、0、0、0 |
| `momo_adult_spring_shy` | `sprites/momo_adult_spring_shy.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 55.956%，四角 α 0、0、0、0 |
| `momo_adult_spring_caring` | `sprites/momo_adult_spring_caring.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 55.855%，四角 α 0、0、0、0 |
| `momo_adult_summer_smile` | `sprites/momo_adult_summer_smile.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.290%，四角 α 0、0、0、0 |
| `momo_adult_summer_excited` | `sprites/momo_adult_summer_excited.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 57.888%，四角 α 0、0、0、0 |
| `momo_adult_summer_proud` | `sprites/momo_adult_summer_proud.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 57.700%，四角 α 0、0、0、0 |
| `momo_adult_summer_thinking` | `sprites/momo_adult_summer_thinking.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.060%，四角 α 0、0、0、0 |
| `momo_adult_summer_gentle` | `sprites/momo_adult_summer_gentle.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 57.734%，四角 α 0、0、0、0 |
| `momo_adult_summer_content` | `sprites/momo_adult_summer_content.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 58.024%，四角 α 0、0、0、0 |
| `momo_phone_spring_neutral` | `sprites/momo_phone_spring_neutral.png` | approved | 1254×1254 | 透明 PNG，α < 16 占 72.298%，四角 α 0、0、0、0，与冬装叠看头身一致，换鞋后鞋底高约 7 px |
| `momo_phone_spring_smile` | `sprites/momo_phone_spring_smile.png` | approved | 1254×1254 | 透明 PNG，α < 16 占 72.416%，四角 α 0、0、0、0 |
| `momo_phone_spring_proud` | `sprites/momo_phone_spring_proud.png` | approved | 1254×1254 | 透明 PNG，α < 16 占 72.038%，四角 α 0、0、0、0 |
| `momo_phone_spring_gentle` | `sprites/momo_phone_spring_gentle.png` | approved | 1254×1254 | 透明 PNG，α < 16 占 72.336%，四角 α 0、0、0、0 |
| `wen_ning_neutral` | `sprites/wen_ning_neutral.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 48.893%，四角 α 0、0、0、0 |
| `wen_ning_uneasy` | `sprites/wen_ning_uneasy.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 48.658%，四角 α 0、0、0、0 |
| `wen_ning_smile` | `sprites/wen_ning_smile.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 48.751%，四角 α 0、0、0、0 |
| `bai_yingyue_neutral` | `sprites/bai_yingyue_neutral.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 53.515%，四角 α 0、0、0、0 |
| `bai_yingyue_earnest` | `sprites/bai_yingyue_earnest.png` | approved | 1024×1536 | 透明 PNG，α < 16 占 53.212%，四角 α 0、0、0、0 |
| `bai_yingyue_smile` | `sprites/bai_yingyue_smile.png` | approved | 1024×1536 | 程序侧抠图，透明 PNG，α < 16 占 53.27%，四角 α 0、0、0、0；原浅灰底稿在 `67958a6` |
| `cheng_jia_avatar` | `sprites/cheng_jia_avatar.png` | approved | 1254×1254 | 暖灰底头像 |
| `cg_c04_tea_before` | `cg/cg_c04_tea_before.png` | approved | 941×1672 | 暗屏中段 y=1014 连续暗区 249 px，约占画宽 26.5%，脸中心约 27% |
| `cg_c04_tea_after` | `cg/cg_c04_tea_after.png` | approved | 941×1672 | 暗屏中段 y=1014 连续暗区 249 px，约占画宽 26.5%，叠图核过桌面道具 |
| `cg_c05_chocolate` | `cg/cg_c05_chocolate.png` | approved | 941×1672 | 盘心约 48%，模具右侧挂耳可能在长屏裁切，六个心形凹槽均在中央 80% 内 |
| `cg_c05_sofa` | `cg/cg_c05_sofa.png` | approved | 941×1672 | 男主未露脸，靠垫贴袖，长屏可能裁到巧克力盒盖左角 |
| `cg_c05_cushions` | `cg/cg_c05_cushions.png` | approved | 941×1672 | 左侧靠垫浅凹，叠图核过边桌、巧克力盒和窗框 |
| `cg_c07_sakura_photo` | `cg/cg_c07_sakura_photo.png` | approved | 941×1672 | 两人自然微笑，红丝带居中，桃音笑时可见两颗小尖牙 |
| `cg_c07_hand_hold` | `cg/cg_c07_hand_hold.png` | approved | 941×1672 | 程序侧无损水平翻转，红绳所在的手由右手变为左手；双方各五指 |
| `cg_c08_glow` | `cg/cg_c08_glow.png` | approved | 941×1672 | 桌沿手约在画高 55%，窗下无暖气 |
| `cg_c08_glow_off` | `cg/cg_c08_glow_off.png` | approved | 941×1672 | 光翼消散，叠图检查头部、双手和家具无明显位移 |
| `cg_c08_relief` | `cg/cg_c08_relief.png` | approved | 941×1672 | 桃音埋在肩头，男主背向镜头，手搭在肩背交界，桃音左腕被挡住 |
| `cg_c08_calendar_end` | `cg/cg_c08_calendar_end.png` | approved | 941×1672 | 最右下格有铅笔圈和小太阳，其余 34 格空白，碟心约 65%，前缘约 68% 紧邻对白区 |

### 批次 3：标题主视觉（1 张）

| ID | 文件 | 状态 | 实际尺寸 | 备注 |
|---|---|---|---|---|
| `art_title_main` | `cg/art_title_main.png` | approved | 941×1672 | 呆毛顶约 26%，眼睛约 36%，灯座和杯底在 70% 线之上，未绘文字或菜单 |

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

### 批次 2 · 全篇其余部分 · 2026-12-22

从批次 1 复验提交 `af68f21` 建立 `art/batch-2`。共 51 张，逐张使用内置 ImageGen，保留原生 PNG 和[实际提示词](prompts/)。没有用代码改像素或放大。

**完成并自检通过的图（50 张）**

- 背景　`bg_c05_kitchen`、`bg_agency_rest`、`bg_park_may`、`bg_momo_room_dusk`、`bg_agency_spring`、`bg_agency_sunset`、`bg_street_winter`、`bg_street_spring`
- 桃音冬装　`momo_adult_winter_neutral`、`momo_adult_winter_surprised`、`momo_adult_winter_smile`、`momo_adult_winter_ouch`、`momo_adult_winter_reluctant`
- 桃音围裙　`momo_adult_apron_focused`、`momo_adult_apron_proud`、`momo_adult_apron_pout`、`momo_adult_apron_smile`、`momo_adult_apron_waiting`
- 桃音春装　`momo_adult_spring_smile`、`momo_adult_spring_surprised`、`momo_adult_spring_proud`、`momo_adult_spring_shy`、`momo_adult_spring_caring`
- 桃音夏装　`momo_adult_summer_smile`、`momo_adult_summer_excited`、`momo_adult_summer_proud`、`momo_adult_summer_thinking`、`momo_adult_summer_gentle`、`momo_adult_summer_content`
- Q 版春装　`momo_phone_spring_neutral`、`momo_phone_spring_smile`、`momo_phone_spring_proud`、`momo_phone_spring_gentle`
- 会员立绘　`wen_ning_neutral`、`wen_ning_uneasy`、`wen_ning_smile`、`bai_yingyue_neutral`、`bai_yingyue_earnest`
- 会员头像　`cheng_jia_avatar`
- 第四、五章 CG　`cg_c04_tea_before`、`cg_c04_tea_after`、`cg_c05_chocolate`、`cg_c05_sofa`、`cg_c05_cushions`
- 第七、八章 CG　`cg_c07_sakura_photo`、`cg_c07_hand_hold`、`cg_c08_glow`、`cg_c08_glow_off`、`cg_c08_relief`、`cg_c08_calendar_end`

**待复核（1 张）**　`bai_yingyue_smile` 用完 4 次重试。前两稿左下角 α 都为 1，按回修单 A 节改出不透明浅灰底，保留第 4 稿。两侧各取 145 px，RGB 均值为 (230.44, 226.63, 229.37)，各通道标准差约 0.56。目测无光晕或投影，但未达到逐像素纯色 `#e9e6e8`。未抠图，需确认程序侧能否按实测底色容差处理。

**备选**　无。

**实际出图尺寸与背景**

- 背景 8 张、CG 11 张均为 941×1672。
- 桃音成年 21 张、会员立绘 6 张均为 1024×1536，其中 26 张透明，1 张浅灰底。
- Q 版春装 4 张为 1254×1254 透明底，程嘉头像 1 张为 1254×1254 暖灰底。

**透明通道实测**　30 张透明立绘四角 α 全为 0。按 α < 16 计，同套各表情与基准图最大偏差为 0.591 个百分点。以下实测比例与上方各组 ID 顺序一致，逐图数值也已写入[状态表](#批次-2全篇其余部分51-张)。

- 桃音冬装　56.258%、55.909%、55.779%、56.075%、56.140%
- 桃音围裙　58.487%、58.183%、58.021%、58.299%、58.341%
- 桃音春装　56.382%、56.120%、56.029%、55.956%、55.855%
- 桃音夏装　58.290%、57.888%、57.700%、58.060%、57.734%、58.024%
- Q 版春装　72.298%、72.416%、72.038%、72.336%
- 会员立绘　48.893%、48.658%、48.751%、53.515%、53.212%

**自检与提示词调整**

- 透明立绘已分别在深浅底检查边缘，同套差分叠看了头部、手、衣饰。为保持切换稳定，补充了锁定姿势、发饰方向、裙长和透明边缘的描述。冬装 `ouch` 按第 6.2 节表现烫到时单眼紧闭。Q 版春装保持冬装头身，换鞋后鞋底约高 7 px。温宁和白映月基准图追加 `ref/style_tang_keke.png` 作画风参考。
- 检查了 5 张背景差分和 3 对 CG 的叠图。暖气在婚介所晚霞图中移走。茶桌固定道具、沙发边桌、光翼前后的双手和桌椅位置目测对齐，发丝、织纹和光影存在细微差异。
- 为避开对白框，调整了部分 CG 的视角与道具间距。两张热茶图的手机均平放横置，y=1014 处空白暗区连续 249 px，约占画宽 26.5%。樱花合照把桃音放在右侧以保护丝带，笑时可见两颗小尖牙。拥抱图男主的手在肩背交界，桃音左腕被挡住。台历最右下格有一个圈和下方的小太阳，其余 34 格空白。
- 厨房台面前缘约在画高 59%，热茶图脸中心约 27%，略高于提示词目标。长屏可能裁到巧克力模具挂耳或沙发边盒盖左角。终幕碟心在 65% 左右，碟子前缘约 68%，紧邻对白区。尚未在游戏内实测切换、长屏裁切、手机内容叠加或对白遮挡。

**需要委托方决定的事**　请复核白映月微笑图的浅灰底是否可用，并验收本批。批次 3 未开始。

### 批次 2 验收 · 2026-12-22（程序侧）

验收对象是 `67958a6`。**51 张全部通过**，状态改为 `approved`，不发回修。

委托方的意见：这个游戏是自己玩的，没有发布压力，小问题可以接受，优先尽快做出来。后续验收按这个尺度，只拦会让图用不了的问题。

实测：30 张透明立绘四角 alpha 均为 0，占比与汇报一致；四套新服装与工作装头部位置偏差 3 px 以内，各套表情偏差不到 1 px；5 张背景差分与母图偏移不到 1 px；热茶、沙发、光翼三组成对 CG 固定物件重合。

两张图由程序侧直接处理，没有重新生成：

- `bai_yingyue_smile`：浅灰底稿抠成了透明 PNG（按底色取键，裙子部分借用对齐的 `bai_yingyue_neutral` 轮廓，并去掉了头发外侧一圈近白描边）。回修单 A 节的「四角必须是 0」写得过严，前两稿只有一个角 alpha 为 1，本来可以用。**以后四角 alpha 小于 16 即算合格。**
- `cg_c07_hand_hold`：原图带红绳的是右手，做了无损水平翻转，现在是左手。

记录在案、不改的地方：`cg_c05_sofa` 里桃音神情偏冷，`momo_adult_apron_pout` 更像真生气，程嘉头像画风偏平，冬夜街道没有积雪。

**批次 3 放行。** 按 `docs/08_CODEX_ART_TASK.md` 第 7 节做 `art_title_main` 一张，从本分支最新提交建立 `art/batch-3`。做完汇报即可，全部美术到此结束。

### 批次 3 · 标题主视觉 · 2026-12-22

从批次 2 验收提交 `cc71ef0` 建立 `art/batch-3`。已完成并自检通过 [`art_title_main`](cg/art_title_main.png) 1 张。无 `needs_review`，无备选。原生 941×1672 竖版不透明 PNG，本批无立绘。

- 按第 7 节使用夏装桃音 `momo_adult_summer_gentle` 和暮色住处 `bg_momo_room_dusk` 作为参考。为给作品名和菜单留空间，补充了双手轻搭椅背的姿势、墙面与桌面的占比，选用与终幕呼应的象牙白杯和灰蓝杯。重试 3 次，采用第 4 稿，详见[实际提示词](prompts/art_title_main.txt)。
- 对照原图检查了短发、心形呆毛、金色心形发夹和红丝带、左腕红绳、双手及夏装。画中只有桃音，台灯亮着，两杯并排，无翅膀、文字、水印或界面。
- 目测呆毛顶约在画高 26%，眼睛约在 36%，灯座和杯底约在 69%。上方 25% 主要是暗墙和窗边，下方 30% 是空桌面。尚未在游戏内叠加作品名、菜单或实测长屏裁切。

请委托方验收标题图，无其他待决定事项。本批为美术任务书最后一批。

### 批次 3 验收 · 2026-12-24

`art_title_main` 通过，标为 `approved`。桃音身份与夏装立绘一致，上方暗墙和下方桌面留得够，作品名和菜单叠上去不挡脸。已合入游戏分支并用作标题页。美术任务书到此全部完成，共 84 张。
