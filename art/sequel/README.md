# 续篇美术生产目录

[第九章](../../sequel/scripts/09.md)使用本篇已验收的夏装母图 [momo_adult_summer_smile](../sprites/momo_adult_summer_smile.png) 与下列新增源图。母图只读引用，不复制。身份和画风来源见[本篇溯源表](../README.md)。每张的输入顺序、实际提示词、工具、日期与重试数见 [prompts](batch-s1/prompts/)。

## 状态表

|ID|类型与用途|原生像素|状态|自检|
|---|---|---|---|---|
|[momo_adult_summer_listen](batch-s1/sprites/momo_adult_summer_listen.png)|夏装闭眼听声|1024×1536|done|合眼微张口，呆毛完整，左腕红绳在|
|[momo_adult_summer_sheepish](batch-s1/sprites/momo_adult_summer_sheepish.png)|夏装侧目难为情|1024×1536|done|玫瑰眼侧看，发夹同侧，双手自然|
|[bg_s1_quay](batch-s1/bg/bg_s1_quay.png)|集市午后母图|941×1672|done|无人，左三铃右长椅，中间留海天|
|[bg_s1_quay_evening](batch-s1/bg/bg_s1_quay_evening.png)|同机位晚照|941×1672|done|棚角、花盆、长椅、渡船目测对齐|
|[cg_c09_heard](batch-s1/cg/cg_c09_heard.png)|「你听！」|941×1672|done|素铃居左约 26%，眼睛约在画高 39%，手腕未入镜|

## 批次记录

### 续篇批次 1 · 2026-12-26

- 完成并自检通过的图为 momo_adult_summer_listen、momo_adult_summer_sheepish、bg_s1_quay、bg_s1_quay_evening、cg_c09_heard。
- needs_review 无，备选无。立绘为透明 PNG 1024×1536，背景、CG 为 RGB PNG 941×1672。
- 对照任务书第 9 节逐张开图目检。无文字、水印、界面、黑边或多余人物。成年桃音短杏金发、粉色内挑染、心形呆毛、画面左侧金心红结、白衬衫一致，无翼。两差分与夏装母图对看，头位、指尖、裙褶未见明显跳动。CG 中只取素铃和桃音，无额外互动。未做程序叠图测偏移、透明度逐点检测或实机裁切。
- 按续篇委托另设目录和分支，沿用共用块，新增听声、侧目、摊位布局与晚照描述。两表情均独立编辑本篇夏装 smile。CG 首稿铃靠左，补充内移与单铃取景后重试一次，采用第二稿。其余首稿。背景提示的目标为 1080×1920，工具实出达到最低规格，未放大。
- 请委托方验收五张新图，重点看表情切换与陶铃近景。未标记验收通过。

### 续篇批次 2 · 2026-12-26

[第十章](../../sequel/scripts/10.md)复用本篇 momo_adult_work_neutral、listening、unsure、smile。新图见 [batch-s2](batch-s2/)，逐张输入和实际提示词见 [prompts](batch-s2/prompts/)。

|ID|状态|自检|
|---|---|---|
|zhou_lan_neutral|done|低髻、浅蓝卷袖、橄榄绿布包，双手入画|
|zhou_lan_hesitant|done|侧看、眉心抬起，微张口|
|zhou_lan_relieved|done|闭眼舒眉，浅笑，包带同侧|
|bg_s2_desk|done|无暖气，长边朝窗，窗帘左上有风口|
|bg_s2_desk_dusk|done|桌椅、窗框、灯位目测一致，窗外叶丛细节略异|
|bg_s2_hall|done|同侧两扇门，近门底透光|
|bg_s2_consult|done|双椅圆桌，右上风口，窗帘合拢|
|cg_c10_plan|done|两室通走廊，笔尖指风口，未拆线槽在左|

- 立绘三张透明 RGBA PNG 1024×1536，背景四张、CG 一张 RGB PNG 941×1672。逐张开图目检，未见文字、水印、界面或多余人物。未做实机裁切或像素叠图。needs_review 无，备选无。待委托方验收，重点看周岚切换和日暮机位。
- 沿用共用块。周岚以风格图和林舒作质感比例参考，两差分独立编辑本批基准。日景实出桌长边沿窗，按此安排试摆后的镜头。暮色前两稿宽或高不足，第三稿达标。会客室首稿窗外冬景，改用日景单参考并合帘重试一次。其余首稿。按续篇要求另存目录和分支。

### 续篇批次 3 · 2026-12-26

[第十一章](../../sequel/scripts/11.md)沿用本篇工作装 listening、unsure、smile 与 S2 周岚 neutral、relieved、新桌日景。详见[逐图提示词与参考路径](batch-s3/prompts/)。

|ID|原生像素与格式|状态|目检|
|---|---|---|---|
|[zhou_lan_amused](batch-s3/sprites/zhou_lan_amused.png)|1024×1536 RGBA PNG|done|眼角弯起、露齿笑，低髻、袖口、双手与布包同侧同位|
|[bg_s3_upstairs](batch-s3/bg/bg_s3_upstairs.png)|941×1672 RGB PNG|done|左窗绿叶晨光，浅木长桌两端各一把青椅，中央留白|
|[cg_c11_freight](batch-s3/cg/cg_c11_freight.png)|941×1672 RGB PNG|done|末车蓝色线盘可辨，照片和折纸约在画高 31% 至 61%|

内置生图，沿用 STYLE 与对应类型块。周岚以 S2 基准编辑，唐可可仅参考线质。二楼以本篇婚介所日景定质感，关窗后入画。CG 以二楼图定桌面，首稿纸角过低，拉远重试一次。其余首稿。逐张开图未见文字、界面、水印、黑边或多余人物。复看 S1 陶铃、S2 平面图，未见需回修项。未做像素叠图或实机验证，三张待验收。

### 续篇批次 4 · 2026-12-27

[第十二章](../../sequel/scripts/12.md)复用工作装 listening、夏装 smile / sheepish 和 S2 新桌日暮。输入、实际提示词和重试见[逐图记录](batch-s4/prompts/)。

|ID|原生像素与格式|状态|目检|
|---|---|---|---|
|[momo_adult_summer_suppress](batch-s4/sprites/momo_adult_summer_suppress.png)|1024×1536 RGBA PNG|done|抿嘴弯眼，杏金短发、粉挑染、心形呆毛、左侧发饰、左腕红绳齐全，手位与夏装母图目测相符|
|[bg_s4_class](batch-s4/bg/bg_s4_class.png)|941×1672 RGB PNG|done|左窗夜色，双凳、画板、画架，桌上无壶|
|[bg_s4_noodles](batch-s4/bg/bg_s4_noodles.png)|941×1672 RGB PNG|done|窗外绿叶，空椅居中，醋瓶紧邻筷筒|
|[cg_c12_bag](batch-s4/cg/cg_c12_bag.png)|941×1672 RGB PNG|done|单纸，包与夹子约在画高 28% 至 57%，底线断开|

内置 ImageGen，沿用 STYLE 和各类型块。夏装 smile 作编辑底图，唐可可仅参考线质。面馆首稿沿用冬景出现积雪，改用 S2 新桌参考并指定五月绿叶后重试一次。其余首稿。逐张目检无多余人物、文字、水印、界面或黑边。未做像素叠图和实机裁切。四张待验收，needs_review 无。

### 续篇批次 5 · 2026-12-27

[第十三章](../../sequel/scripts/13.md)复用工作装 neutral、listening、smile，周岚 neutral、amused，S2 新桌日暮与走廊、S3 洽谈间。[逐图提示词](batch-s5/prompts/)记录首稿输入和每次编辑。

|ID|原生像素与格式|状态|目检|
|---|---|---|---|
|[momo_adult_summer_serious](batch-s5/sprites/momo_adult_summer_serious.png)|1024×1536 RGBA PNG|done|眉心轻收、平唇，双眼睁开|
|[momo_adult_summer_relaxed](batch-s5/sprites/momo_adult_summer_relaxed.png)|1024×1536 RGBA PNG|done|眉眼舒展，闭口浅笑，两手自然垂下|
|[bg_s5_hall](batch-s5/bg/bg_s5_hall.png)|941×1672 RGB PNG|done|近门下暗色密封条，窗外绿叶，两门与顶灯位置目测相符|
|[cg_c13_window](batch-s5/cg/cg_c13_window.png)|941×1672 RGB PNG|done|画纸约在画高 27% 至 55%，包底闭合，保留画中夹子，右下角翘起|

内置 ImageGen。两张透明立绘以夏装 smile 编辑，唐可可仅供线质。短发、粉挑染、心形呆毛、玫瑰眼、发夹红带与腕绳同侧，头位衣摆目测一致。走廊首稿高度 1671，重试出现冬景，再改回六月。CG 首稿高度 1603，重试一次。逐图未见文字、水印、界面、黑边或多余人物。复看 S1 至 S4 关键 CG，未发现新增 needs_review 项。未实机或像素叠图验证，均待验收。

### 续篇批次 6 · 2026-12-27

[第十四章](../../sequel/scripts/14.md)复用夏装 smile、S1 sheepish、S5 relaxed。[逐图提示词](batch-s6/prompts/)含输入路径。均为内置 ImageGen 首稿，待验收。

|ID|原生像素与格式|状态|目检|
|---|---|---|---|
|[momo_adult_summer_study](batch-s6/sprites/momo_adult_summer_study.png)|1024×1536 RGBA PNG|done|视线向下，闭唇。短发粉挑染、心形呆毛、金心红结、腕绳及衣摆与母图同位|
|[bg_s6_shop](batch-s6/bg/bg_s6_shop.png)|941×1672 RGB PNG|done|蓝棚、七只空钩、收拢的长伞|
|[bg_s6_shop_rain](batch-s6/bg/bg_s6_shop_rain.png)|941×1672 RGB PNG|done|同机位，台灯亮，石路积水，钩数一致|
|[bg_s6_stop](batch-s6/bg/bg_s6_stop.png)|941×1672 RGB PNG|done|左侧排练室，右侧空白站牌，湿地返光|
|[cg_c14_shoes](batch-s6/cg/cg_c14_shoes.png)|941×1672 RGB PNG|done|深蓝伞下实鞋一双，三组铅笔站姿，鞋底约在画高 60% 以内|

夏装 smile 作编辑底图，唐可可仅参考线质。外景参考本篇婚介所日景质感。CG 输入男主半身参考及 S4 习作，棕色系带鞋为本章新设。逐张目检未见文字、水印、界面、黑边或额外人物。needs_review 无。未实机验证或像素叠图。

## S7 · [午休到几点](../../sequel/scripts/15.md)

[内置 ImageGen 实际提示词与输入记录](batch-s7/prompts/)。上轮自动保存的两张教室图原样保留。本轮续做三张，均首稿。

|源图|规格 PNG|状态|目检|
|---|---|---|---|
|[bg_s7_room](batch-s7/bg/bg_s7_room.png)|941×1672 RGB|done|窗和把杆在左，叠椅在右|
|[bg_s7_ready](batch-s7/bg/bg_s7_ready.png)|941×1672 RGB|done|同机位，桌旁两把蓝椅|
|[cg_c15_lunch](batch-s7/cg/cg_c15_lunch.png)|941×1672 RGB|done|纸袋封口、手机背面及两侧椅子可辨|
|[bg_s7_stop](batch-s7/bg/bg_s7_stop.png)|941×1672 RGB|done|承接 S6 左楼右站，路面干燥|
|[momo_adult_work_time](batch-s7/sprites/momo_adult_work_time.png)|1024×1536 RGBA|done|工作装 neutral 编辑，唐可可仅供线质。视线右下，发饰、腕绳同侧，双手保留|

逐图未见多余人物、文字、水印、界面或黑边。复看 S4 画室与包、S5 窗边画稿、S6 鞋稿，包的夹子和提带延续，画室为木凳，无排练把杆。未发现新增 needs_review 项。待验收，未实机或逐像素对齐。

## S8 · [过了十二点](../../sequel/scripts/16.md)

[实际提示词与输入](batch-s8/prompts/)。工作装沿用本篇与 S7。四张均为不透明原生 PNG，首稿逐张打开复看，无人物、可读文字、水印、黑边。待验收，未实机。

|图|尺寸|状态|目检|
|---|---|---|---|
|[bg_s8_counter](batch-s8/bg/bg_s8_counter.png)|941×1672 RGB|done|左楼梯右托盘，定稿日景参考色调，art/ref 仅参考线质|
|[cg_c16_receipt](batch-s8/cg/cg_c16_receipt.png)|941×1672 RGB|done|同窗台，蓝牌钥匙与白粉两联在字幕区上方|
|[bg_s8_empty](batch-s8/bg/bg_s8_empty.png)|941×1672 RGB|done|对照 S7 room，左窗把杆、空桌和右侧椅摞位置一致，阴天独立空镜，未逐像素验证|
|[bg_s8_detour](batch-s8/bg/bg_s8_detour.png)|941×1672 RGB|done|S7 stop 反向近景，左路右馆，箭头无字，单独出画|

## S9 · [走到凉席店](../../sequel/scripts/17.md)

[提示词、输入及重试记录](batch-s9/prompts/)。下列均为 941×1672 RGB 不透明 PNG，逐张打开检查，无人物、可读文字、水印或边框。待验收，未实机。

|图|状态|目检|
|---|---|---|
|[bg_s9_mats](batch-s9/bg/bg_s9_mats.png)|done|右侧两张蓝边竹席，左巷转弯，坡度较缓|
|[bg_s9_turn](batch-s9/bg/bg_s9_turn.png)|done|左站桩右水管，桥灯与天线在屋顶上方，无水面|
|[bg_s9_bus](batch-s9/bg/bg_s9_bus.png)|done|双人蓝座、上方双风口，窗外树影横移|
|[cg_c17_laces](batch-s9/cg/cg_c17_laces.png)|done|首稿鞋尖落入字幕区，重画一次改俯拍，鞋眼空、鞋带分置，底部留出木地板|

## S10 · [一人坐一头](../../sequel/scripts/18.md)

[提示词与输入记录](batch-s10/prompts/)。内置 ImageGen，均为 941×1672 RGB 不透明 PNG。逐张目检无人物、可读字、水印、界面或边框。待验收，未实机。

|图|状态|目检|
|---|---|---|
|[bg_s10_bench](batch-s10/bg/bg_s10_bench.png)|done|长凳两头原木色，中段绿漆。对街滚筒可辨，右下漆桶可能被字幕遮住，另有对白提示。|
|[cg_c18_lid](batch-s10/cg/cg_c18_lid.png)|done|前两稿高 1671，重试两次。右端木纹、左缘绿漆、米饭青椒炒蛋与横筷在字幕上方。|
|[bg_s10_hall](batch-s10/bg/bg_s10_hall.png)|done|从 S8 窗口朝门看，两凳一阴一晒，沿用木台、托盘与绣球花。|

## S11 · [厨房里的第二把椅子](../../sequel/scripts/19.md)

[提示词与输入](batch-s11/prompts/)。原生 941×1672 不透明 PNG，逐张目检，无可读文字、水印、边框或多余人物，待验收及实机核对。

|图|状态|自检|
|---|---|---|
|[bg_s11_market](batch-s11/bg/bg_s11_market.png)|done|初稿墙顶虚化，重画一次。落水管连续，青椒和冰柜盖在字幕上方。|
|[bg_s11_kitchen](batch-s11/bg/bg_s11_kitchen.png)|done|第五章厨房夏暮差分，左水槽右冰箱，窗外绿叶。搬椅前空镜。|
|[cg_c19_chairs](batch-s11/cg/cg_c19_chairs.png)|done|两把木椅各四腿，左座摊书，纸面两团影子尚未修改。|

## S12 · 从哪头亮起

[第二十章](../../sequel/scripts/20.md) · [逐图提示词与输入](batch-s12/prompts/)。内置 ImageGen，五张均为 941×1672 RGB PNG。沿用 S9 机位，唐可可仅参考线质。逐图目检无文字、界面、水印、黑边或人物。待验收，未实机验证。

|图|状态|自检|
|---|---|---|
|[bg_s12_blue](batch-s12/bg/bg_s12_blue.png)|done|误报前空镜。检修灯尚不明显，误报时切立绘近景。|
|[bg_s12_ends](batch-s12/bg/bg_s12_ends.png)|done|从全亮版编辑，中灯暗，两端及梁下灯亮，屋顶遮水。|
|[bg_s12_lit](batch-s12/bg/bg_s12_lit.png)|done|三盏全亮，站桩、天线和水管与 S9 对位。|
|[bg_s12_mats](batch-s12/bg/bg_s12_mats.png)|done|两张席子和巷口保留，壁灯照亮店面。|
|[cg_c20_noodles](batch-s12/cg/cg_c20_noodles.png)|done|初稿露出全亮桥灯，重画一次改俯拍。两份面与汁罐清楚，左盒上缘靠近菜单区。|

## S13 · [水里那半个](../../sequel/scripts/21.md)

[实际提示词与输入](batch-s13/prompts/)。ImageGen 原生不透明 PNG，均为 941×1672。逐张目检无文字、水印、边框或额外人物。待验收与实机裁切检查。

|图|状态|自检|
|---|---|---|
|[桥头](batch-s13/bg/bg_s13_steps.png)|done|中央扶手下接河岸，先给无字幕空镜。|
|[河岸](batch-s13/bg/bg_s13_bank.png)|done|沿用阶下矮灯及对岸屋窗，石凳在镜外。|
|[夜站](batch-s13/bg/bg_s13_night.png)|done|S12 全亮版入夜，检修灯仍亮。|
|[终场](batch-s13/bg/bg_s13_final.png)|done|一朵金菊在桥上方，站桩与桥灯位置延续。|
|[碎倒影](batch-s13/cg/cg_c21_wake.png)|done|初稿船浪偏低，重画一次，浪线穿过画面中部。|

## S14 · 第二十二章《别替我扶着》

2026-12-28 JST，内置 ImageGen。三张均为原生 941×1672 PNG，逐张目检，无文字、水印或边框。待验收，未实机验证。[提示词与输入顺序](batch-s14/prompts/)中 draft.png 和 map2.png 分别指地图第一、二稿，仅保留提示词。

|图|状态|自检|
|---|---|---|
|[窗边双椅](batch-s14/bg/bg_s14_window.png)|done|婚介所夜景近机位。夏叶、暖气、圆桌与双椅，顶灯开启。首稿。|
|[旧书脱页](batch-s14/cg/cg_c22_map.png)|done|重画两次。首稿误作树叶且窗外有雪，二稿高度不足。第三稿纸页、河弯及折缝可辨，无地址。|
|[背影写生](batch-s14/cg/cg_c22_back.png)|done|首稿。沿用 hero_ref 发形与窗边夜景，左肩低，左手五指可辨。掌根靠近字幕区，净画面展示后退回背景。|

## S15 · 第二十三章《印浅一点》

2026-12-28 JST，内置 ImageGen，四张均为原生 941×1672 PNG，首稿，逐张目检，无可读文字、标志、水印或界面。待验收，未实机验证。[实际提示词与参考顺序](batch-s15/prompts/)

|图|状态|自检|
|---|---|---|
|[双门午景](batch-s15/bg/bg_s15_shop.png)|done|左蒸笼右复印机，拼桌接缝不明显，分桌动作只在电话中提及。|
|[复印台](batch-s15/bg/bg_s15_counter.png)|done|右门内机位，货架、垂叶与柜台方位一致。|
|[深印件](batch-s15/cg/cg_c23_copy.png)|done|对照 S14 背影和 hero_ref，左肩外三道浅线可辨。|
|[修收音机](batch-s15/cg/cg_c23_radio.png)|done|父亲背对镜头，右侧小手搭碟沿，螺丝可见。旧照纸边属于场内物件。|

## S16 · 第二十四章《再走一遍》

[实际提示词及输入](batch-s16/prompts/)逐图记录。内置 ImageGen，四图均为 941 × 1672 PNG，首稿。逐张目检无文字、界面、水印或黑边。复查 S4 晚课与 S13 河岸，窗向、画架与沿河栏杆相符。新机位不作像素叠合。待验收，未实机验证。

|图|状态|自检|
|---|---|---|
|[晚课桌面](batch-s16/bg/bg_s16_desk.png)|done|左窗右画架，蓝本合起，桌上空纸不作浅印件。|
|[桥下](batch-s16/bg/bg_s16_arch.png)|done|左桥墩右河面，中央可放夏装立绘。|
|[桥面俯视](batch-s16/bg/bg_s16_down.png)|done|左上步道，近栏位于字幕区。|
|[挥本倒影](batch-s16/cg/cg_c24_wave.png)|done|以夏装 smile 和 momo_adult_f1 核对发色与红带。白页和倒置头部在上三分之二，手随水纹碎开。|

## S17 · [小杯](../../sequel/scripts/25.md)

[输入与逐图提示词](batch-s17/prompts/)。三张原生 RGB PNG 均为 941×1672，已逐张目检，无可读字、水印、边框或人物误入。待验收，未实机。凉席店沿用 S9，桃音沿用工作装。

|画面|状态|自检|
|---|---|---|
|[开店](batch-s17/bg/bg_s17_open.png)|done|左窗高凳，普通椅倒扣，蓝布高于字幕。|
|[里座](batch-s17/bg/bg_s17_seat.png)|done|首张宽 940，重生成一次。窗外蓝车，右侧绿砖柜台，椅已放下。|
|[两辆车](batch-s17/cg/cg_c25_cups.png)|done|左红茶右奶茶，水迹相背。右杯底靠近字幕上沿，先无字停一拍。|

## S18 · 第二十六章《耳朵里的水》

[实际提示词](batch-s18/prompts/)与输入路径逐张记录。四张均为 ImageGen 原生 941×1672 不透明 PNG，已目检，未实机、待验收。复用夏装，无新增立绘。

|图|状态|目检|
|---|---|---|
|[泳馆](batch-s18/bg/bg_s18_pool.png)|done|左柜台右转杆，池水在内窗后，入口无人物。|
|[鞋印](batch-s18/cg/cg_c26_prints.png)|done|重试两次，去掉不连续的门景和方向有误的整圈印迹，保留相向往返的局部。|
|[偏头](batch-s18/cg/cg_c26_tilt.png)|done|发饰在画左，偏头实际向画右，与提示方向相反。正文按本人左肩演出。纸板遮手，窗与暖气同 S14。|
|[迁站](batch-s18/bg/bg_s18_curb.png)|needs_review|橙锥与空底座可辨，底座在字幕区，先无字展示，待实机复核。|

## S19 · 第二十七章《靠窗那一排》

[实际提示词和输入](batch-s19/prompts/)。ImageGen 原生 941×1672 RGB PNG，四张已目检，待验收、未实机。第一视角，无新立绘。

|图|状态|目检|
|---|---|---|
|[新站](batch-s19/bg/bg_s19_stop.png)|needs_review|蓝牌与花墙明确。与旧站均为画右车道，需反向取景理解，实机核对过街方向。|
|[车窗](batch-s19/bg/bg_s19_bus.png)|done|蓝座与吊环清晰，落座前用空镜。|
|[原站](batch-s19/bg/bg_s19_bench.png)|done|与 S18 店窗、树、斑马线一致，底座已拆，长凳偏左，先无字。|
|[包装纸](batch-s19/cg/cg_c27_map.png)|done|两幅小画在字幕线上方，中间为分隔线。仅用于试走前，箭头画在背面。|

## S20 · 第二十八章《空出来的半小时》

[提示词及参考](batch-s20/prompts/) · 内置 ImageGen，原生 PNG，无后处理。首轮早点铺 948×1659 高度不足，留提示词，重出一次。书店首图满架，保留作后续差分，重出一次空架。均未实机。

|图|像素|状态|自检|
|---|---|---|---|
|[早点铺](batch-s20/bg/bg_s20_stall.png)|941×1672|done|摊盘在左，叠凳在右，下方净空。|
|[书店空架](batch-s20/bg/bg_s20_empty.png)|941×1672|done|三层清空，玻璃在左。用作停下后的全景。|
|[上书后](batch-s20/bg/bg_s20_books.png)|941×1672|done|窗框、灯和隔墙位置一致，架顶多花瓶与篮。|
|[挂钩](batch-s20/cg/cg_c28_hook.png)|941×1672|needs_review|两颗十字螺丝清晰，藤篮露边。背板朝向难从全景确认，切入前核对。|

## S21 · 第二十九章《只挂在店里》

[实际提示词与参考路径](batch-s21/prompts/) · 内置 ImageGen 原生 PNG，均为 941×1672。逐张目检，未实机。相册首版纸船压字幕区，重出一次。

|图|状态|自检|
|---|---|---|
|[信封](batch-s21/cg/cg_c29_envelope.png)|done|撕口、铅笔与咖啡，无字，仅落笔前用。|
|[样册](batch-s21/cg/cg_c29_album.png)|done|黄船和双白杠在上半幅，无脸、无单位标记。|
|[旧书陈列](batch-s21/bg/bg_s21_books.png)|done|对照 S20，门垫、吊灯、侧墙草叶画与书架一致。三本书立在架上。|
