# Momo Little Moments · 桃音・生活中的点滴

《心动补习班》（heart-tutoring）分出的独立视觉小说。故事从元旦首次人形结束后开始，写至五月下旬，止于正式告白之前。不是七夕结局后的续作或后日谈。

**温馨都市日常 × 真实爱神工作 × 慢热情感。** 固定八章，质量优先。不做运行时 AI、不做数值养成、不做多路线，重心是剧本、人物与声音画面表现。

## 当前进度

- [V0.02 完整剧本（开发唯一正文）](scripts/桃音_生活点滴_完整剧本_V0.02.md)
- [V0.01 初稿（历史留存）](scripts/桃音_生活点滴_完整剧本_V0.01.md)
- 美术 84 张已全部验收并入库（[`art/`](art/README.md)）。
- **游戏开发版 V0.2 已可从头读到尾**：八章全部正文、背景、立绘表情、CG、按场景编排的合成配乐、存档、回看、章节选择。还没做的事列在 [NEXT_STEPS.md](NEXT_STEPS.md)。

## 运行游戏

需要 Node.js 20 以上。

```
npm install
npm run dev
```

然后打开 <http://127.0.0.1:5277/>。按手机竖屏设计，电脑上显示为居中的竖幅。

| 命令 | 作用 |
|---|---|
| `npm run dev` | 本地运行。会先把 `art/` 的图转成 WebP、把剧本转成数据 |
| `npm run build` | 构建静态站点到 `dist/`，可放到任意静态主机的任意子路径 |
| `npm run validate:story` | 只做校验：正文是否与剧本逐段一致、演出引用的素材是否存在 |

改剧情文字改 `scripts/` 里的 V0.02 剧本；改"哪一句配什么画面和声音"改 [`story/direction.mjs`](story/direction.mjs)。两者改完重新运行即可，不用碰程序。

程序结构：`tools/` 是两个生成脚本，`src/engine.ts` 负责状态与存档恢复，`src/stage.ts` 负责画面，`src/audio.ts` 负责声音，`src/music.ts` 是配乐的谱子和合成器，`src/main.ts` 是阅读流程和菜单。运行时不联网、不调用任何 AI。

## 交给开发 AI

**第一入口：[AI 开发总提示词](docs/00_AI_DEVELOPMENT_PROMPT.md)**。将全文给 Codex、Claude Code 或其他有仓库写权限的开发代理；亦可直接要求它从该文件开始执行。

阅读顺序：

1. [AGENTS.md](AGENTS.md)：项目强约束
2. [AI 开发总提示词](docs/00_AI_DEVELOPMENT_PROMPT.md)
3. [V0.02 完整剧本](scripts/桃音_生活点滴_完整剧本_V0.02.md)
4. [前作参考资料与资产继承](docs/01_REFERENCE_AND_ASSET_INHERITANCE.md)
5. [视觉小说演出导演手册](docs/02_DIRECTION_AND_UI.md)
6. [美术资源清单与生图提示词](docs/03_ART_PRODUCTION.md)
7. [声音、配音与音乐规范](docs/04_SOUND_AND_VOICE.md)
8. [技术实现与剧本转写规范](docs/05_TECHNICAL_SPEC.md)
9. [制作里程碑与验收](docs/06_DELIVERY_AND_QA.md)

## 交给 Codex 生图

美术由 Codex 用内置生图工具制作，开发 AI 不负责生图。给 Codex 一句话即可：「阅读 `docs/08_CODEX_ART_TASK.md`，从批次 0 开始执行。」

- **[Codex 生图任务书](docs/08_CODEX_ART_TASK.md)**：怎么做、逐张提示词、存放位置、自检和汇报。每个批次做完会停下等确认。
- [美术需求单](docs/07_ART_OUTSOURCING_BRIEF.md)：画什么、画成什么样、验收标准。
- [`art/`](art/README.md)：参考图、产出和逐张状态表。

本作只做竖屏，共 84 张；需求单与 `docs/02`、`docs/03` 有出入时以需求单为准，差异列在其第 11 节。

本仓库内 V0.02 及开发交接包优先于前作过时规格。原项目 [heart-tutoring](https://github.com/ssttmkkw-hue/heart-tutoring) 只读参考，不修改、不整仓复制、不继承其 AI 撮合系统。

目标是完成有独立艺术气质的中文网页视觉小说。开发时可以充分利用最新 AI 能力做素材、配音和演出，但读者看到的是事先完成、质量可控的作品。
