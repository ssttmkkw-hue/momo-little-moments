# 原创美术生产清单与生图提示词

> 2026-12-17 更新：美术由 Codex 生图，且只做竖屏。正式的清单、规格和数量见 [`07_ART_OUTSOURCING_BRIEF.md`](07_ART_OUTSOURCING_BRIEF.md)，逐张提示词和执行方式见 [`08_CODEX_ART_TASK.md`](08_CODEX_ART_TASK.md)，与本文有出入时以它们为准。本文的提示词不再直接使用。

**目的不是让开发 AI 重新设计桃音，而是让已经认得出的桃音拥有本篇需要的成年生活姿态、表情、季节和真实的同一空间。** 本文是制作任务单，暂未生成或批准任何新素材。先执行 `01_REFERENCE_AND_ASSET_INHERITANCE.md` 的实图确认与溯源。

## 1. 资产生产策略：先锁身份、再锁空间、最后画剧情瞬间

### 角色与立绘

1. 导入桃音 B 版已选的人形标准图、配套手机 Q 版与头像，建立 `ref/momo_identity`（参考板可放制作目录，不必全部进入正式网页包）。同时选定男主、6 位旧会员图的参考。
2. 保持实际确定的杏金短发/粉挑染、玫瑰眼、心形呆毛、红线/发饰等身份锚点；如果文字与实际批准图有出入，以图为准。以同一原图作为每个新图的 reference image，优先图生图、编辑/扩图；不能仅凭以下文字“从零生成”。旧 A+C 粉长发候选不是本作身份。
3. 成人用自然成年女性体态、成年面孔、衣服自然厚度；工作服、冬日便装、春季外套、厨房围裙依正文。不要神职婚纱化、幼态化、全套夸张魔法配饰。手机 Q 版为同一成年爱神的非实体表现，避免暗示她能在手机状态接触现实物品。
4. 预算优先级：人形工作装/日常装各一套可用、手机冬装一套，其他季节优先复用经核对的原图。先做每套的中性、认真、温柔笑、浅笑、疲惫/走神、局促/轻微不悦、微红眼眶（成人关键场）差分。有现成合格图就少生成；不是要求每套 × 每表情全部重画。相同衣服同一轮差分裁切一致，图片高度/面部位置统一，避免切表情时跳动。
5. 林舒（30岁普通上班族，成熟自然、周末喜欢做饭与看展）需要 1 张中性标准立绘 + 1 张客气而不夸张的微笑/认真差分；程嘉（32岁设备技术人员，以回访/消息为主）如没有正面实际出场，不必强制做全套立绘，只需普通可信的人物资料头像或按剧本需要补图。第一位普通老会员不使用任何旧配对角色图冒充，可用原创弱辨识度远景/手部和固定姓名标签。男性、女性会员自然个性，不画“相亲失败 = 外貌差”或反派脸。

### 背景、光线与构图

同一场景至少锁定一张母图，绘制窗、暖气、门、桌位平面草图，后续差分从母图编辑。不允许每进一个章节房子/婚介所重新装修。优先满足竖屏手机合适的取景；再为 PC 提供宽幅版本或安全构图（如 9:16 与 16:9 两套针对性裁切/扩图）。不可硬拉伸。含文字截图只由前端排版，不让图像模型生成对话、日历文字或品牌。

- 工作地点：固定会客室与前台；日/晚、雨窗、春日暖光，最终新增的空桌位此前由暖气占用。
- 居处：男主房间/餐桌/沙发/厨房同一住处，可分视角母图（不强行租下豪宅）；阳台围巾、同一台灯与两杯在后续回收。
- 街道：一月黄色灯商店街、四月同一路段有半开樱花、五月同路初夏；店铺/道路位置固定，随季节产生合理差别。
- 面馆：普通暖色安静小店，纸巾盒、餐具、窗外冬夜；无真实商标与顾客正脸特写。
- 一张图不够表现情绪时，可增加同场俯视/近景，但不滥用镜头；绘制一张母图的两种状态，比独立生成二十张互不一致的图更重要。

## 2. P0 首批制作任务（允许复用已批准等价素材）

ID 是建议的本项目资产名；批准后写 manifest。P0 分为纵切必需的 C01/C03/C06，及全篇放行必需的 C04/C07/C08。开发 alpha 允许明确的临时占位；视听定稿时不得缺题目要求的核心画面。为了控制体量，不把每个微小动作拆成独立 CG。可在足够清楚的同一 CG 或母图上以小幅构图变化表现两个步骤。

| ID / 场次 | 交付内容、构图及必须准确的细节 | 制作方式 |
|---|---|---|
| art_title_main | 已成年桃音、初夏室内、台灯/两只杯子/留白；不出现告白、婚礼、情侣称谓，留标题及按钮安全区 | 新主视觉，不沿用旧封面；最后做，身份已统一 |
| bg_momo_room_day / bg_momo_room_night | 同一房间的日、夜，窗帘、椅背、桌边、台灯有固定位置 | 优先实际查看旧 room 两张，编辑/补足 |
| bg_agency_day / bg_agency_night / bg_agency_rain | 同一婚介所前台、窗、咨询椅；雨景需可坐窗边 | 旧图核对后做一致差分 |
| cg_c01_newyear_photo | 前作元旦公园自拍：桃音剪刀手、借来的围巾、男主没来得及笑；只是手机背景 | 先查旧 window_photo 是否匹配；否则新画；去除原作标题/对白 |
| cg_c03_noodle_shop | 男主第一人称餐桌上的面、煎饺、纸巾盒旁手机；Q 版只在手机内；冬夜小店 | 新画 |
| cg_c03_lamp | 同一男主房间的手机充电架、台灯、空着的半张桌面，厨房工作音另配 | 新画或基于 room 母图 |
| cg_c04_tea_before / cg_c04_tea_after | 成年桃音在桌对面捧茶；下一画面同座空着、第二杯未喝完、杯盖/角度/光向不变 | 同一母图，第二张做编辑 |
| bg_c05_kitchen / cg_c05_cushions | 同一住所厨房工作台、模具与两只手，另有两人并坐午后沙发的 CG；依正文保留形状不完美和衣袖距离 | 核对是否有合格旧图，不适配则新增母图及沙发关键画面 |
| cg_c06_rain_window / cg_c06_leaning | 婚介所雨窗两把椅子、橘皮，先各自坐，后她主动靠成年男主的肩；情绪松弛而不是悲剧大哭 | 锁定同一镜头、场景、衣服及成年比例，同母图编辑 |
| bg_street_winter / bg_street_spring / bg_street_summer | 同一条带黄色店灯的小路，冬夜、春日半开樱花、五月初夏，店铺相同 | 旧街景为母图取样，但要实际验证构图；补差分 |
| cg_c07_sakura_photo | 春日半开樱花的自然合照，两人都笑，和元旦的构图有呼应而非复制 | 新画（同成人身份参考） |
| cg_c07_hand_hold | 两位成年人的手掌、袖口、树影，手指结构准确，姿势自然、自愿、无戒指 | 可用上图场景连续编辑/近景 |
| cg_c08_glow / cg_c08_relief | 原婚介所，光翼短暂出现在成年桃音身后；淡去后仍人形，轻柔、短时拥抱，不做求婚/接吻姿态 | 旧 divine & stay_human 只参考核对，新增相容画面或可控合成 |
| cg_c08_calendar_end | 同一餐桌两只杯、焦糖布丁碟、铅笔与台历、台灯；只圈一个周日位置，其余大面积空格 | 新画/场景编辑；格子及圈由代码排版辅助，避免模型乱写日期 |

如没有足够生成资源，先完成纵切三个场次必需背景与 c06 靠肩 CG。全八章先采用经过验证的旧背景/立绘推进，明确报告缺项；视听定稿时逐步替换。绝不为了赶进度用三角形、emoji、廉价 SVG 代替关键 CG 或用不相干的网上动漫图拼凑。

## 3. 可直接交给生图模型的提示词

以下英文提示词适合有图像参考能力的生成/编辑模型；中文模型可按意义翻译。每次先附 **已确认桃音 B 版成人/手机原图、相关场景母图、男主参考（若入镜）**。指定身份、服装、镜头、比例和构图，不靠角色名称保证相似。图输出要人工看；不要把提示词的叙述文字直接用于界面。

### 通用前置（每一张都附）

> Create an original premium anime visual-novel illustration for Momo Little Moments, a quiet contemporary romance about two adults in ordinary working life. Faithfully preserve the identity of the supplied APPROVED character reference, including exact face, eyes, hair silhouette, hair ornament, body proportions and recognizable details. Do not redesign the heroine. Preserve the supplied location reference and lighting continuity when provided. A refined, hand-painted anime background, harmonious clean character rendering, soft but natural light and readable facial expression; textured cloth, wood and glass, believable small everyday objects. Restrained, comfortable, lived-in, not grandiose or melodramatic. Natural adult anatomy, modest contemporary clothing, no erotic framing, no existing franchise characters, no logo, no text, no watermark. Keep important faces and relational gestures within a crop-safe central composition and reserve the lower dialogue-safe region without putting essential detail there. Generate framing adapted to requested portrait or landscape, not stretched.

### A. 桃音成人差分（2:3 透明立绘）

> Using the approved adult Taoyin sprite as the exact reference, create a knee-up standing sprite of the same adult woman in understated peach-cream soft knit cardigan over a light blouse and a warm skirt appropriate for late winter indoors. The character stands comfortably upright, shoulders natural, eye-level camera, same head scale and feet baseline across editable variants. Warm expression but professional; no magical pose. Transparent background, clean alpha edge. Variant 1 neutral attentive, variant 2 gentle unforced smile, variant 3 mildly tired: eyes still clear, shoulders relaxed, a small breath, absolutely no exaggerated tears, variant 4 thoughtful and momentarily unsure, variant 5 relieved moist-eyed smile. Generate variants as matched separate images, keep the garment, hands, framing and illumination fixed; only the necessary face/posture changes.

### B. 林舒的新角色（2:3 透明立绘）

> Original East Asian adult working woman, age 30, ordinary approachable contemporary city office worker visiting a small relationship consultation office. Tidy medium-length dark brown hair, subtle natural makeup, understated cream blouse and dark neutral coat, practical tote, calm but quietly guarded expression with a slightly tired social smile, realistic adult proportions, no romantic idol costume. Make her recognizably different from the main heroine and the existing cast. Two matched expressions: neutrally attentive and a sincere, bittersweet small smile. Transparent background, knee-up, eye-level.

程嘉如确实需要资料头像：用 32-year-old adult technical employee, neat dark short hair, simple work jacket, reserved warm expression and practical demeanor；不使用「笨拙失败男性」式夸张 stereotype。

### C. c03 留灯与冬夜面馆

> Intimate ordinary winter-night noodle shop seen from the seated male protagonist's eye level. Warm softly lit wooden table, one bowl of steamed noodles, chopsticks and a small plate of pan-fried dumplings, tissue box and one upright smartphone beside it. The real world is entirely natural; the tiny approved chibi Taoyin companion is visible ONLY inside the phone screen if included, never floating above the meal. Warm food steam in foreground, cold blue street through glass, unfocused anonymous customers in the distance. Quiet companionship, not a date, no extra second meal, no readable brand text. Filmic Japanese-inspired anime background, careful perspective, 9:16 portrait composition with a clearly readable phone.

留灯变体：用实际房间母图；“Same ordinary room at late night, a charging phone beside one amber desk lamp, empty half of the table, distant kitchen light, no protagonist close-up, no magical aura, phone-facing view; negative space embodies patient companionship.” CG 不要在手机外画成年桃音。

### D. c04 两杯茶：成对镜头

> Match the supplied room table and adult Taoyin identity. Late-winter evening in the same ordinary apartment. Two personal ceramic cups and a small teapot on a wooden table; adult Taoyin sits across from the viewer in ordinary warm winter clothing, delicately warming her hands with her own cup, looking relaxed and surprised at the warmth, soft golden window-side lamplight. Entirely modest and grounded, no magical props. Her cup and the protagonist's cup are spatially distinct. Medium intimate eye-level composition, steam barely visible.

第二张：以成图作为 edit reference，要求 “Keep camera, lighting, table, both cups, teapot and all room objects exactly in place. Remove the physical woman, empty her chair; her cup is still partially full with lid if indicated, quiet negative space; if a charging phone is shown, only the tiny character may be contained within its screen. Do not redesign the room or the cups.” 注意这张表现实体结束，不是桃音离开/死亡。

### E. c05 安静沙发与巧克力

> Using the approved adult heroine and ordinary apartment references, late-afternoon sunshine across a soft sofa. Adult Taoyin in the same day's simple casual clothes, sitting close to the adult male protagonist on adjacent cushions. They are looking forward quietly, not posing for the viewer. A cushion lightly touches his sleeve, no embrace, no kiss, no exaggerated romance; a small box of imperfect handmade chocolate is on the side table. Warm cloth texture, natural relaxed adult posture, shot focuses on shared space. Generate a consistent empty cushion detail for her return to the phone if needed.

### F. c06 雨窗靠肩（全作核心之一）

> Continuity shot inside the SAME established matchmaking-office window corner, overcast afternoon, fine rain running down the glass, subdued cool outside light and gentle warm room fill. Two separate chairs moved side by side. The approved adult Taoyin is wearing the same modest work cardigan as the consultation scene, sitting beside the adult male protagonist in his own consistent clothing. Half-peeled orange and tissue visible on her lap or hands. In the FIRST shot she sits upright independently, thoughtful and tired but dignified, facing toward the rainy window. In the SECOND matching shot, she has chosen to lean the side of her head gently on his shoulder, he simply adjusts his posture so she can rest, both remain seated, two separate chairs visible; expression quiet, a tiny hint of relief, not a melodramatic breakdown. No touching outside the described shoulder contact, no kiss, no heroic rescue imagery, no tears streaming or symbolic hearts. Natural shoulders and neck, correct human anatomy, quiet medium shot showing exactly the posture described, a small peel on the tissue, preserve identical window, chair positions, time, clothes and color. Create the second shot as an edit of the first, not an unrelated newly composed scene.

### G. c07 春日合照与手

> Two consistent ADULT characters, approved Taoyin B and the same adult male protagonist, on the SAME formerly winter shopping street, half-bloomed cherry blossoms at early spring dusk. Casual jacket sleeves, candid slightly off-center selfie, both now smiling spontaneously; a realistic relaxed composition with their faces at arm-length selfie perspective. Not a formal couple announcement, no romantic stickers or flowers held for a romantic proposal. Compare to the first New Year photo while using new seasonal clothes and expressions.

手的近景独立镜头（避免用合照裁出畸形手）：
> Close-up of two adult hands resting loosely together at the wooden park bench, matching their spring sleeves, soft cherry-blossom shadows across hands and bag beside the bench. Natural hand and finger structure, gently accepted contact, no rings, no interlocked over-designed fingers, no sexual framing, no additional hands. Correct number and joints of fingers; subtle evening warmth.

### H. c08 光翼与稳定实体

> In the already established small matchmaking office at May sunset, keep familiar desk edge and window position. Original approved adult Taoyin standing naturally, soft fleeting gold light and delicate wing-like light behind her, not a grand costume transformation or triumph scene. Her hand touching the same wooden desk edge, eyes looking at her own stable fingertips with quiet disbelief and relief. No battle effects, no giant halo, no wedding or confession. Generate a matched non-glowing state after the brief light fades. If creating the next adult embrace shot, use these same identities, clothing and office, her short voluntary hug and his relaxed accepting posture, framed at medium distance; no kiss.

### I. c08 台历终幕

> Still life in the SAME established apartment dining corner at late May twilight. Two familiar everyday ceramic cups, two small dessert plates with traces of caramel pudding, a plain pencil and an ordinary open tabletop calendar. One future Sunday is marked by a single small hand-drawn circle, other grid boxes spacious and empty; leave calendar cells blank if needed so a UI overlay can place dates accurately. Window shows soft early-summer blue twilight, amber table lamp creates natural quiet warmth. No portraits, no hands, no love icons, no wedding items, no captions or illegible fake lettering. Poetic but utterly everyday. Film-like restrained composition, allow title fade in separately from the image.

## 4. 输出规格/质检

- 保留可编辑/无损母图或生成原图，正式网页用合适的 WebP/AVIF（透明立绘需保 alpha；保兼容格式）。母图宽高建议与场景实际用途匹配：竖图至少约 1080×1920、宽图约 1920×1080；成年立绘 2:3 或已确认画幅，透明原图至少约 1200 px 高。不要机械放大低清图冒充细节。
- 终端按需交付合理尺寸、质量，压缩以眼睛、发饰、窗雨、手指等细节不失真为验收。正式图最好提供手机/宽屏构图变体；文件命名稳定、大小写一致。
- 出图后 100% 放大查眼睛、发色、手、姿势、衣领、脸年龄、光向、室内位置；同人物多图并排比较。把图放进实际 UI，检查人脸/手/物件是否被文字或安全区遮挡。不要只在素材浏览器看一眼就说合格。
- P1 以后（有资源再做）：差异化光照、窗雨层/茶蒸汽层、开场围巾晾晒近景、巧克力不规整的实物特写、办公室窗角桌位。P2：轻微眨眼/呼吸、微小风动或景深。运动必须自然、可关闭，不能修补不了解的关键剧情画面。
