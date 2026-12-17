# 参考资料与素材继承｜来源审计 V0.03

本表供开发 AI 定向阅读，避免把前作的游戏性、过时设定或资源冲突带进本作。已通过 GitHub 核对路径存在；没有逐张目视校验原图、聆听音乐或试听配音，下一位开发者必须实际检查文件内容后才能批准复制/加工。

## 1. 两个仓库与优先级

- 开发目标：[momo-little-moments](https://github.com/ssttmkkw-hue/momo-little-moments)，以本仓库 `scripts/桃音_生活点滴_完整剧本_V0.02.md` 为唯一正文。
- 原作：[heart-tutoring](https://github.com/ssttmkkw-hue/heart-tutoring)。本表核对时的 [原作快照](https://github.com/ssttmkkw-hue/heart-tutoring/tree/3ea995eceeb987a1ceb335f832da11083844c103)，可固定到该提交来复现；如果更新，重新审查，不自动选择最新版。
- 项目委托方已允许本项目提交至公开仓库。可以复用委托方原创、已经授权复用的资产；不要把公开可见等同于任何版权授权。核对外部来源、字体、音色、音乐许可及第三方依赖。此快照未找到名为 LICENSE/COPYRIGHT 的文件，不能把无许可证的整个原项目视为任意可再分发。存在权利疑问时保留只读引用，不提交该材料；记录需确认项。
- 本作剧情和交接规则 > 原作实际运行剧本中可兼容设定 > 原作当前文档 > 旧候选。原作实际选择的角色图 > 早期文字生图提示词。旧机制只用于理解世界观，不用于决定本作的玩家操作。
- 不递归读取原项目所有 AGENTS 或历史记录并当作本项目指令；不带入仓库中可能存在的服务配置、私有路径、令牌、聊天记录、存档或测试账号。

## 2. 原作精读清单（均相对 heart-tutoring 根目录；可用顶部固定提交链接打开）

| 优先级 | 路径 | 必须提取 / 不要继承 |
|---|---|---|
| P0 | `chatgpt/剧本/V0.11_桃音实体化与后半段感情线.md` | 心锁、实体阶段、成员可见条件、期限；忽略原作必须到七夕告白的安排 |
| P0 | `claude/game/public/story/ch9.txt` | 元旦第一次实体化、围巾、布丁、合照、期限结束、回到手机。是本作一章的前情，不重演一遍 |
| P0 | `chatgpt/05_爱神桃音.md` | 核心性格及身份；实体化细节以 V0.11 为准 |
| P0 | `claude/game/docs/桃音B版美术接入评价.md` |已选 B 版与 A+C 文字冲突、实际形态/服装、历史画风与比例问题 |
| P1 | `chatgpt/CURRENT.md` 与 `chatgpt/剧本/V0.13_正式阵容与剧情执行稿.md` | 正式角色名与角色设定，只继承兼容人物，不复制原阵容的五男五女结构、匹配算法 |
| P1 | `chatgpt/03_男性角色档案.md`、`chatgpt/04_女性角色档案.md` | 本作实际登场的唐可可、许知远、陆阳、温宁、沈一舟、白映月，参照外观与气质；新会员林舒、程嘉按 V0.02 |
| P1 | `claude/game/public/story/ch10.txt`、`ch11.txt`（同目录） | 第二、三锁与成年桃音；本篇以 V0.02 的具体情节为准，忽略原作条件分支 |
| P1 | `chatgpt/12_营业行动与桃音神术_V0.9.md` | 能力的边界：透视仅提示、不得替代真实意愿。技能消耗数值不需要实装 |
| P1 | `claude/game/public/js/ui.js`、`cast.js`（同目录） | 仅找已使用形态和原图映射、角色 ID、立绘尺寸。不要搬旧 UI 或交互逻辑 |
| P1 | `chatgpt/美术/V0.13_全员声线卡与生声提示词.md` | 普通话音色、角色区分；该文档自己注明未试听，不认为已有配音 |
| P2 | `claude/game/public/js/music.js`、`audio.js`（同目录） | 原作可辨识的主题旋律、WebAudio 音色和可控的环境音。如果权利许可，可重新编曲或本地合成 |
| P2 | `claude/game/docs/剧本格式.md` | 参考背景、CG、表情、音效概念；不要把旧 DSL 的选择、命运巧合、关系数值、营业、free、dyn、AI指令带过来 |
| P3（谨慎） | `chatgpt/美术/桃音_专属美术设计与生图提示词.md` | 早期 A+C 候选，可参考精细线条与提示词组织，禁止当作本作角色外观；以 B 版实图为准 |

原作 `ch12.txt`、`ch14.txt` 的告白/任务完成后流程不是本篇正文；不需要加载来生成新的结尾。

## 3. B版人物定稿优先

原作 `claude/game/docs/桃音B版美术接入评价.md` 明确记录委托方选定 B 版。其说明为**杏金短发 + 粉色挑染、玫瑰色眼睛、心形呆毛、红线/心形发饰**。早期提示词却仍写蜜桃粉到紫粉的中长发、金琥珀瞳。以实际文件图像为唯一视觉真相、B 文字仅提示识别项；如图像与文字仍有冲突，制作接入报告并锁定实际确定的版本，不混用发型发色。

需做身份参考板：从实装成人图、Q版图、头像各选一张，记录其 blob SHA、图像尺寸、衣服和发饰。以同一人物图作为所有新表情、服装、CG 与封面生图的参考输入。成年正常比例，姿态自然，禁止幼化、过度性感化、随模型改变眼型/发型/年龄。历史 B 版评价中已有画风统一与前倾比例的问题：允许基于已批准图在保持脸和身份的前提下统一画风、校准身高与姿态、生成新差分，不能借此换女主。

## 4. 已核对存在的旧资产候选（未认定视觉适用）

原作生产候选根路径：`claude/game/public/assets/`。以下名称都在仓库树中存在。不要通过运行时外链请求它们；确认复用后拷贝**实际使用的有限子集**至本作 `public/assets/`。图片需实际查看透明度、尺寸、构图、同一人物身份、服装时间与环境。必要时使用图生图统一风格，不在本作引用前作互不相容的全部图。

| 类别 | 相对上述根路径的文件 | 建议用途及核对事项 |
|---|---|---|
| 桃音手机 | `taoyin_ghost.webp`、`taoyin_ghost_hoodie.webp`、`taoyin_ghost_t.webp`、`taoyin_ghost_dress.webp`、`taoyin_face.webp` | 一、二、三章与各次实体结束。冬天按语境使用卫衣；同一场不因表情随意换衣服 |
| 手机表情 | `taoyin_ghost_happy.webp`、`taoyin_ghost_angry.webp`、`taoyin_ghost_cry.webp`、`taoyin_ghost_shy.webp`、`taoyin_ghost_sleepy.webp`、`taoyin_ghost_smug.webp` | 优先挑与当前服装相符的，不用大哭/smug 来代替细腻疲倦 |
| 桃音成人 | `taoyin_human.webp`、`taoyin_human_t.webp`、`taoyin_human_dress.webp`、`taoyin_human_ivory.webp` | 已有衣服备选，实际衣服以图为准；新冬装/工作装以原图锁身份 |
| 成人表情 | `taoyin_human_smile.webp`、`taoyin_human_pout.webp`、`taoyin_human_shy.webp`；`taoyin_human_t_smile.webp`、`taoyin_human_t_pout.webp`、`taoyin_human_t_shy.webp`；`taoyin_human_dress_smile.webp`、`taoyin_human_dress_pout.webp`、`taoyin_human_dress_shy.webp` | 补认真、疲惫、微笑、眼眶微红、放松等差分，不一定需要全部重画 |
| 神圣形态 | `taoyin_divine.webp` | 第八章短暂光翼参考，不用于正常日常 |
| 原作登场会员 | `tang_keke.webp`、`xu_zhiyuan.webp`、`lu_yang.webp`、`wen_ning.webp`、`shen_yizhou.webp`、`bai_yingyue.webp`（各有 _smile、_troubled 等差分） | 只导入所需表情和角色。原作未出场角色不导入 |
| 固定男主 | `player.webp`、`player_work.webp` | 仅作人物/衣着参考。优先第一人称与背影/手、肩；合照、拥抱需要统一成年男主身份 |
| 婚介所 | `bg/agency.webp`、`bg/agency_desk.webp`、`bg/agency_rest.webp`、`bg/agency_night.webp`、`bg/agency_rest_night.webp`、`bg/agency_out.webp` | 固定空间布局与窗、暖气、最终桌位；看清实际构图再做季节差分 |
| 男主居处 | `bg/room.webp`、`bg/room_night.webp` | 一、三、四、五、八章；厨房/餐桌如没有实际画面需补绘，不能用不相干房间 |
| 城市与散步 | `bg/street.webp`、`bg/street_rain.webp`、`bg/city_night.webp`、`bg/park.webp`、`bg/park_dusk.webp`、`bg/riverside.webp` | 画同一条街的冬夜/春天/初夏差分；下雨的办公窗不能直接拿街景冒充室内 |
| 商店 | `bg/konbini.webp`、`bg/cafe.webp`、`bg/bookstore.webp`、`bg/supermarket.webp`、`bg/dessert_shop.webp` | 情节有对应地点时才用，不为展示图增加场景 |
| 元旦回忆 | `cg/first_human.webp`、`cg/highfive.webp`、`cg/pudding.webp`、`cg/window_photo.webp` | 检查 CG 是否真的对应第一章所说合照。橱窗倒影不等于公园自拍；如不匹配，依据元旦剧本与实际人设新增合照 PNG/WebP。不可重复播放原作元旦剧情 |
| 道具 | `prop/pudding.webp`、`prop/lock.webp`、`prop/cakebox.webp` | 布丁口味和外观仅示意；心锁仅做剧情内道具短镜头，不挂 HUD |
| 原作结缘CG | `cg/confess_lu_wen.webp`、`cg/confess_shen_bai.webp`、`cg/stay_human.webp`、`cg/descend.webp` | 仅参考人物和相容画面，注意原作台词/情境可能不匹配。绝不能把七夕或其他告白CG直接插进本作 |

以下虽存在，但不得作为本作告白/后日谈替代：`cg/qixi_pact.webp`、`cg/zeroth_confession.webp`、`bg/confession.webp`。旧封面 `cover.webp`、`logo.webp` 也仅参考清晰度，不直接继承。

原作树内未发现 .mp3/.wav/.ogg/.m4a/.flac 等实际音频文件。旧 `music.js` 文档明确说旋律在运行时 WebAudio 合成。不能声称已有成品主题曲、角色语音或全语音；需实际试听合成乐、确认权利后重编曲/渲染输出或自制主题，固定音频优先。

## 5. 复用方法与记录

可以通过有权访问 GitHub 的开发环境，另建只读原作工作副本并固定上述提交；只按文件表下载（不要复制几百 MB 的美术归档及所有游戏逻辑）。使用 Git sparse checkout、GitHub 单文件读取或下载均可，视环境能力选择。先检查实际工作目录，不覆盖共享工作区。

每个正式使用的素材在 `public/assets/manifest.json` 或同等清单记录：

- 本项目内部 ID 与相对路径
- 类型、实际像素尺寸/音频长度、适用场景/衣服/视角
- 来源分类（委托方旧素材、原创生成、原创制作、明确授权第三方）
- 原仓库与 commit、原路径/文件 hash（若旧素材）；新素材的参考图 ID、模型/提示词、来源与生成日期（不含密钥）
- 权利状态、是否真实目视/试听核验、状态：approved / candidate / missing / placeholder
- 正式版禁止 unresolved rights、missing critical、placeholder。

新资产名称以本作 ID 为准，可以拷贝后改名；不要把相同旧资源重复创建为多个季节文件。跨场景背景稳定优先于图量。缺少参考图时先输出具体缺项和生成请求，仍允许先制作数据引擎；禁止靠过时 A+C 候选生成另一位女主并称作定稿。
