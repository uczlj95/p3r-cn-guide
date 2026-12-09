# Persona 3 Reload 中文攻略站 · 影时间手册

按当前进度查攻略：勾掉做过的事，页面只留下接下来能做的。收录 260 天日程、22 条社群全 RANK、101 条委托、213 体人格面具、51 个 BOSS 与精英。

![影时间手册首页：主视觉与社区精选](docs/images/overview.png)

## 怎么用

需要 Node.js **22.13 或更高**。

1. 点 **Code → Download ZIP** 解压，Windows 直接双击 **`启动攻略站.cmd`**。
2. 首次启动会联网装依赖、构建站点，然后自动打开浏览器。
3. 终端窗口别关，关掉站点就停了。地址默认 `http://127.0.0.1:4288/`；端口被占会自动顺延，以终端打印的那行为准。

macOS / Linux：

```sh
npm ci && npm run build && npm start
```

## 有哪些页

| 地址               | 内容                                 |
| ---------------- | ---------------------------------- |
| `#plan` 每日安排     | 4月—3月逐日安排，含社群对话选项、BOSS 节点，可筛选后批量勾选 |
| `#chapters` 章节攻略 | 一章还剩哪些主线、社群、委托、限时事项                |
| `#lists` 分类清单    | 社群解锁前置链、爬塔与收集核对                    |
| `#confidants` 社群 | 解锁条件、逐级好感需求、每轮最佳答案、恋爱线影响           |
| `#requests` 委托大全 | 101 条伊丽莎白委托的期限、奖励与做法               |
| `#personas` 人格面具 | 按 Arcana / 等级 / 获取方式筛选，两体对比与合成配方   |
| `#enemies` 暗影图鉴  | 弱点、抗性、异常威胁、推荐队伍与分步打法               |
| `#progress` 我的进度 | 勾完事项后，列出接下来能做的并标记时限                |
| `#paper` 满月月报    | 把当前进度导成 PNG 长图                     |

## 进度存在哪

`.local/preview-data/progress.sqlite`。这是普通文件，关掉服务后连 `.local/` 一起复制就能换电脑；删掉它就重置。

断网只有两处降级：全网搜攻略退到站内结果，B 站视频退到随站快照，其余功能照常。

## 数据从哪来

章节、社群解锁、委托整理自游侠网、游民星空、3DM、IGN、Game8 等公开攻略，暗影弱点交叉核对 Game8、IGN 与 B 站 wiki；逐日安排基于 3DM「猎猫人老贾」的全社群路线。同人整理，可能有滞后，**具体数值以游戏内为准**。人格面具已补全 213 体（170 条有配方、21 条联动 DLC、19 条剧情获得、3 条以天鹅绒房间为准）。

实现细节、数据结构与扩展方式见 [TECH.md](TECH.md)。

## 参考项目

工程结构参考了 [GTA 6 中文攻略站](https://github.com/Jack-Cherish/dsi/tree/main/gta6-cn-guide)（仓库 [Jack-Cherish/dsi](https://github.com/Jack-Cherish/dsi)）：一键启动脚本、`src/` 构建打包、hash 路由、本地 SQLite 进度这套做法都沿用它。攻略内容与数据为本站独立整理，与该项目无关。

## 授权

- **代码**：`build.mjs`、`server.mjs`、`start-local.mjs`、`tools/` 及 `src/*.js` 中的逻辑部分采用 [MIT](LICENSE)，可自由使用、修改、分发，保留版权声明即可。
- **攻略内容与数据**：`src/` 下的日程、社群、委托、面具、暗影等数据采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh)，转载需署名并注明来源链接，不得用于商业用途。
- **游戏素材**：`src/hero-banner.jpg`、`src/cover-sheet.jpg` 等画面、立绘与商标版权归 Atlus / SEGA 所有，不在上述授权范围内。

## 声明

本站为非官方玩家攻略，与 Atlus / SEGA 无隶属关系，未获其授权或背书。攻略内容由玩家整理，具体数值与文本请以游戏内为准。
