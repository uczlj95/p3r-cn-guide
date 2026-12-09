# 人格面具数据生成链

从上游数据重建 `src/persona-data.js`（全 213 体人格面具）。日常改数据不需要动这个目录，只有需要复核或重新生成时才用。

## 用法

```bash
cd <repo 根目录>
python tools/persona-gen/generate.py
node --check src/persona-data.js
npm run build
```

脚本直接写回 `src/persona-data.js`，并打印覆盖率自检（缺失中文名 / 缺失技能 / 配方覆盖数）。正常应输出 `missing cn names: 0`、`missing skills: 0`。

## 输入文件

| 文件 | 内容 | 来源 |
|---|---|---|
| `roster.txt` | `query\|EnglishName\|EnglishArcana\|level\|dlc`，213 行 | boundlessend/persona3reload_compendium 的 `compendium.tsv` |
| `cn-personas.txt` | 英文名 → 中文名 | aqiu384/megaten-fusion-tool 的 zh-cn locale，少量手工规范化 |
| `skills-full.txt` | 每体完整习得技能（按等级升序） | aqiu384 的 `src/app/p3r/data/demon-data.json` |
| `skills.txt` | 旧版 3 技能，仅作 fallback | 早期提取，供 19 体剧情/队伍面具兜底 |
| `skills-cn.txt` | 英文技能名 → 中文技能名 | aqiu384 zh-cn locale + 按 P3R 中文版命名规律补齐 |
| `fusion-source.txt` | `中文面具名\|合成配方` | 游民星空 / Powerpyx / 娱乐计程车整理页 |

## 脚本内置规则

- `legacy`：保持旧进度 ID 不变（`mithras→mitras`、`cu-chulainn→cu_chulainn` 等）。
- `fusion_alias`：本站译名 → 合成表译名（如「乌列尔→尤利尔」「奥丁→奥汀」），避免因译名差异丢配方。
- `disambiguation`：同名面具在备注里标注 Arcana / 等级 / 是否联动版（洛基、齐天大圣各有两个）。
- `non_fusable`：19 体剧情/队伍面具，标「无法普通合成」。
- `trait` 字段输出「起手：首技能」。P3R 没有 P5R 那种特性（Trait）系统，这里只是首技能的展示标签，前端标签为「起手技能」。

## 已知限制

- 19 体剧情/队伍面具（赫耳墨斯、许普诺斯、美狄亚等）上游无完整技能表，只能用 `skills.txt` 的 3 条兜底。
- 3 体（阿利拉特、莫考伊、格鲁鲁）合成表未收录配方，标「以游戏内天鹅绒房间为准」。
- 合成配方为「可行配方之一」，实际以游戏内天鹅绒房间列表为准。
