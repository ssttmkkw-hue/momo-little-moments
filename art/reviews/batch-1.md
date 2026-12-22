# 批次 1 验收与回修单

- 验收对象：分支 `art/batch-1`，提交 `19498f1`（含批次 0 的 `3fb81a9`）。
- 验收日期：2026-12-18。验收方：程序侧。
- 结论：批次 1 的 27 张里 **19 张通过，8 张回修**。批次 0 的 5 张和 `ref/hero_ref.png` 通过，六组都采用主选。
- **回修通过之前不要开始批次 2。**

通过的图已在 [`../README.md`](../README.md) 状态表里标为 `approved`，**不要再改动它们**。要回修的 8 张标为 `needs_review`。

## 怎么回修

1. 继续在 `art/batch-1` 分支上做，先拉取最新提交。
2. 只重做下面列出的 8 张，生成后覆盖同名文件，同时更新对应的 `art/prompts/<ID>.txt`（保留旧记录，在后面追加回修用的提示词、参考图、日期、重试次数）。
3. 规则仍按 `docs/08_CODEX_ART_TASK.md` 第 0 节：只用内置 ImageGen 出图，不用代码修图、抠图、合成。本单与任务书不一致的地方，以本单为准。
4. 每张回修好就把状态表里那一行改回 `done`，备注写「回修」和这次的实测数值。
5. 全部做完后在 `art/README.md` 的「批次记录」里追加一段「批次 1 回修」，格式见本单最后一节，然后提交、推送、停下等确认。

## A. 透明通道是坏的（5 张，必须重做）

批次记录里写的是「17 张均为透明 PNG，已核对原生尺寸和透明通道」，实测有 5 张不是。人物以外的区域本该完全透明，这 5 张几乎整张不透明，底下是黑底加一圈暖色光晕，叠到背景上会带一个黑框。

| ID | 完全透明像素占比 | 四个角的 alpha（左上、右上、左下、右下） |
|---|---:|---|
| `momo_adult_work_neutral`（合格，作对照） | 58% | 0、0、0、0 |
| `momo_adult_work_proud` | 0% | 179、159、167、175 |
| `momo_adult_work_tired` | 0% | 176、133、202、214 |
| `momo_adult_work_unsure` | 0% | 182、171、179、188 |
| `momo_adult_work_sulky` | 0% | 120、127、186、191 |
| `lin_shu_neutral`（合格，作对照） | 55% | 0、0、0、0 |
| `lin_shu_sincere` | 26% | 200、192、98、213 |

「完全透明」指 alpha 小于 16。

**这 5 张的人物本身是合格的**：表情对，和底图的位置偏差不到 1 像素。重做时这两点要保持住。

做法：

- 桃音 4 张：沿用任务书 5.3 节的做法，`{STYLE}` + `{EXPR_EDIT}` + 原表情描述，参考图 1 仍是 `momo_adult_work_neutral`。
- `lin_shu_sincere`：见 B 节，参考图改为 `lin_shu_polite`。
- 不要把别的图的透明通道复制过来，也不要用代码抠图。
- 如果同一张连续两次都出不了合格的透明底，改出**纯色不透明浅灰底 `#e9e6e8`**，在状态表备注里写「浅灰底」。程序侧会抠图。浅灰底必须均匀，不带渐变、光晕和投影。

**透明通道的检查方法（以后每一张立绘都照这个查）：**

1. 读 alpha 数值。四个角必须都是 0；完全透明像素占比要和同一套的 `neutral` 相差不超过 3 个百分点。
2. 把图分别叠在一张纯深色底和一张纯浅色底上各看一眼，人物边缘不能有黑边、白边或光晕。叠出来的图只用来看，不提交。
3. 在状态表备注和汇报里写出实测的占比。

任务书第 0 节第 1 条说代码只能做格式转换、读尺寸、裁纯色边。这里补充一条：**用代码读像素值做检查是允许的**，用代码改像素仍然不允许。

## B. 林舒三张不是同一个身体（`lin_shu_neutral`、`lin_shu_sincere`）

`lin_shu_polite` 和 `lin_shu_sincere` 互相对得上，`lin_shu_neutral` 和它们对不上：

- 包：`neutral` 的包矮一些、底部更圆，前袋缝线位置更低；另外两张的包更高更方。
- 背带：粗细和走向不同。
- 大衣：翻领形状和三颗扣子的位置都不同。

表情一切换，包和扣子会跳。

做法：**以 `lin_shu_polite` 为身体底图**，重做另外两张。

- `lin_shu_neutral`：`{STYLE}` + `{EXPR_EDIT}` + `Expression: neutral and attentive, calm but slightly guarded, lips closed with no smile.`，参考图 1 传 `lin_shu_polite`。
- `lin_shu_sincere`：`{STYLE}` + `{EXPR_EDIT}` + 任务书 5.5 节里 `sincere` 的描述，参考图 1 传 `lin_shu_polite`。这张同时解决 A 节的透明通道问题。

任务书 5.5 节原本写的是参考图用 `lin_shu_neutral`，这里改用 `lin_shu_polite`。

自检：三张两两叠在一起看，包的轮廓、背带、翻领、扣子、抓背带的手必须重合，只有脸在变。

## C. 雨窗成对镜头前后对不上（`cg_c06_rain_window`、`cg_c06_leaning`）

这两张会在游戏里前后切换，现在有三处不一致：

| 位置 | `cg_c06_rain_window` | `cg_c06_leaning` | 应该是 |
|---|---|---|---|
| 窗帘 | 直直垂着 | 中段束起 | 束起。`bg_agency_rain` 里就是束起的 |
| 橘子 | 剥了一半，看得见橘瓣 | 变成另一颗，接近完整 | 同一颗剥了一半的橘子 |
| 裙子 | 及踝长裙 | 及踝长裙 | 及膝的茶棕色裙，和 `momo_adult_work_neutral` 一致 |

**先做 `cg_c06_rain_window`，定稿后再用它生成 `cg_c06_leaning`。**

`cg_c06_rain_window`：在现有这张的基础上做最小改动，参考图 1 传现有的 `cg_c06_rain_window`，参考图 2 传 `bg_agency_rain`，参考图 3 传 `momo_adult_work_neutral`。提示词要点：

```text
Minimal edit of reference image 1. Keep the camera, room, both chairs, both figures, their poses, the half-peeled orange, the tissue on her lap, the lamp, the schedule board, the binders and the heater exactly as they are.
Change only two things:
1. The curtain is held back at mid-height by a fabric tieback, exactly as in reference image 2.
2. Her skirt is the knee-length tea-brown A-line skirt of reference image 3. Seated, its hem rests at her knees, and her lower legs, ivory socks and brown loafers are visible below it.
```

- 窗帘必须改。
- 裙子尽量改。如果改裙子连续两次都导致人物或椅子跑偏，就保留长裙、只改窗帘，并在状态表备注里写明「裙长未改」。

`cg_c06_leaning`：`{STYLE}` + `{PAIR_EDIT}` + 任务书 5.2 节原来的描述，参考图 1 传**新定稿的** `cg_c06_rain_window`，并追加：

```text
She holds the very same half-peeled orange as in reference image 1, with the same or fewer segments left, never a whole unpeeled orange. The tissue with the peel stays in the same place on her lap. The curtain, its tieback, the lamp, the schedule board, the binders, the heater and both chairs are unchanged. Her heart-shaped ahoge stays an open strand of hair, not a closed floating ring.
```

现在这两张里已经做对、重做时必须保持的地方：

- 两把椅子都完整可见，两人各坐各的椅子。
- 他没有伸手搂她，脸朝窗外，看不到正脸。
- 她是自己靠过去的，神情安静，没有眼泪、爱心和发光。
- 红绳在她的左手腕，发夹和丝带在朝向镜头的那一侧。

自检：两张叠在一起看。除了她的上半身和头、他略微调整的坐姿以外，其余部分都应该重合。

## D. 不用改，但请在批次 2 里注意

下面几点这次接受，不需要回修。

- **`cg_c03_lamp` 的手机偏小**：屏幕宽度约占画面宽度的 11%，`cg_c03_noodle_shop` 是 18%。这张当气氛图用，不重做。批次 2 里凡是屏幕要叠内容的手机，屏幕宽度请做到画面宽度的 18% 以上。
- **Q 版冬装**：`proud`、`curious`、`blank`、`tired` 换了姿势，`tired` 的头比其他几张略大。接受。批次 2 的 `momo_phone_spring_*` 请把头身大小守住。
- **林舒的画风比桃音偏写实**，鼻子和嘴唇画得更细。接受。批次 2 的温宁和白映月请贴近 `ref/style_tang_keke.png` 的柔和画法，不要再往写实走。
- **`cg_c01_newyear_photo`**：桃音左侧的丝带尾巴贴着画面左边缘，长屏手机上会被裁掉一点。接受。
- 批次 2 的所有立绘都按 A 节的方法检查透明通道。

## 回修完成后的汇报

在 `art/README.md` 的「批次记录」里追加：

```
批次 1 回修：
重做并自检通过的图：（列 ID）
仍为 needs_review 的图：（列 ID 和具体问题）
透明通道实测：（每张立绘的完全透明像素占比和四角 alpha，或写「浅灰底」）
林舒三张叠图检查：（重合 / 哪里不重合）
雨窗两张叠图检查：（重合 / 哪里不重合；裙长是否改了）
与本单不一致的地方：
```

只写实际做到的。没做的、没检查的，如实写没做。
