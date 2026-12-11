# 技术说明 · P3R 影时间手册

本文说明本站使用的技术、数据组织方式与运行方法。目标是让后来者能在不看完全部源码的情况下，理解站点如何构建、如何取数据、进度存在哪里、以及哪些地方有坑。

---

## 1. 一句话架构

**一个纯静态单页应用，加一个本地 Node 小服务。**

- 前端是手写的原生 JavaScript 单页应用（SPA），用 hash 路由切换页面，没有任何框架。
- 服务端只做三件事：托管静态资源、代理外部资讯采集、读写本地进度数据库。
- 构建脚本把前端、服务端逻辑和全部数据打包成**一个** `dist/server/index.js`，运行时再用 Node 的 `http` 模块把它托起来。

这样做的原因：攻略站数据量小、更新靠人工，不需要数据库服务、不需要 SSR、不需要打包器。全部依赖只有 `html2canvas`（生成长图），其余都是 Node 内置能力。

---

## 2. 技术栈

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 语言 | JavaScript（ESM） | `package.json` 里 `"type": "module"`，全项目原生模块，无 TypeScript、无转译 |
| 运行环境 | Node.js ≥ 22.13 | 依赖内置 `node:sqlite`、`node:http`、`fetch`、`crypto` |
| 前端 | 原生 DOM + 字符串模板 | 无 React/Vue；`innerHTML` 整体重绘 + 事件委托 |
| 路由 | `location.hash` | 形如 `#plan/4`、`#enemies/elite`，无需服务端 rewrite |
| 样式 | 手写 CSS + 自定义属性 | `site.css`、`moon-post.css`，深色满月主题，移动端媒体查询 |
| 进度存储 | `localStorage` + SQLite | 浏览器先行记录，再同步到本地库 |
| 长图导出 | `html2canvas` 1.4.1 | 唯一 npm 依赖，构建时内联进包 |
| 外部数据 | Google News RSS、B 站公开搜索接口、360/Bing 搜索 | 服务端抓取，带缓存与快照降级 |

**刻意不用**：Webpack/Vite、Express、ORM、前端框架、账号体系。

---

## 3. 目录与职责

```
build.mjs              构建入口：把 src/ 打包成单个服务端模块
server.mjs             Node HTTP 适配器：加载构建产物并监听端口
start-local.mjs        启动器：挑空闲端口、设环境变量、可选开浏览器
启动攻略站.cmd         Windows 一键启动
dist/server/index.js   构建产物（勿手改）

src/
  index.html           页面骨架：导航、搜索框、两个 dialog、挂载点 #app
  app.js               全部前端逻辑：路由、渲染、搜索、进度、事件委托（约 68KB）
  site.css             主样式
  moon-post.js/.css    满月月报渲染与长图保存
  progress-sync.js     进度同步客户端：游客模式、待同步队列、批量提交
  progress-api.mjs     进度接口服务端逻辑（构建时内联）
  web-search.mjs       全网搜索聚合（构建时内联）
  feed.mjs / feed.json 攻略快讯采集 + 随站快照
  video-feed.mjs/.json B 站视频采集 + 随站快照
  *-data.js / *.json   攻略数据源（见第 5 节）

tools/
  preview-db.mjs       node:sqlite 适配层 + 迁移执行
  catalog.mjs          数据目录接口（开发/核对用）
  transcribe-*.mjs/py  可选的口播转写脚本（需本机 ffmpeg/Whisper）
  browser-check.mjs    真实浏览器回归（纯 Node CDP，需本机 Chrome + npm start）
  persona-gen/         人格面具数据生成链（roster/中文名/技能/配方 → src/persona-data.js）

drizzle/               建表 SQL
.local/preview-data/   本地进度库 progress.sqlite（运行时生成）
```

---

## 4. 构建与运行方法

### 4.1 `build.mjs` 做了什么

1. 扫描 `src/`，把所有 `.html/.js/.css/.json/.svg/.webp/.png` 读进内存；图片转 base64。
2. 额外读入 `node_modules/html2canvas/dist/html2canvas.min.js`，一起内联。
3. 读取 `feed.json`、`video-feed.json` 作为离线快照。
4. 把 `feed.mjs`、`video-feed.mjs` 的 `import snapshot` 行和 `export` 关键字去掉，使它们能直接拼进同一个作用域。
5. 读取 `web-search.mjs`、`progress-api.mjs` 源码。
6. **生成进度键白名单**：把任务、清单、社群、委托、每日安排、人格面具、暗影的 ID 拼成 `类型/id` 数组；这是服务端校验的唯一依据。
7. 生成一个 `export default { async fetch(request, env, ctx) }` 处理器：`/api/progress`、`/api/web-search`、`/api/feed`、`/api/videos` 四个接口，其余路径从内存资源表返回。
8. 写成 `dist/server/index.js` 并打印资源数与进度键数。

产物是一个 **Worker 风格模块**（`fetch(request, env)`），不绑定具体平台；当前只提供了 Node 适配器。

### 4.2 运行时链路

```
浏览器 ──HTTP──> node:http (server.mjs)
                    ├─ /api/local-catalog  → tools/catalog.mjs（仅本地）
                    ├─ /api/progress       → 校验 Origin/大小 → worker.fetch(env={PROGRESS_DB, authenticatedUserId})
                    └─ 其他                  → worker.fetch → 内存资源表 / 上游采集
```

- `server.mjs` 每次启动都会重新生成 `dist/server/index.js`。默认仅监听 `127.0.0.1`，设置 `GUIDE_LAN=1` 后监听 `0.0.0.0` 并共享本机进度。
- `/api/progress` 额外做访问防护：接受 `localhost`、`127.0.0.1` 及 RFC 1918 私有局域网 IPv4 地址的同源请求，要求使用实际服务端口；POST 校验 `Origin`，请求体上限 50 KB。
- 其余接口和静态资源全部交给构建产物处理。

### 4.3 启动细节

`start-local.mjs` 从 `PORT`（默认 4288）开始用 `net.createServer` 探测端口，被占用就 +1；然后设置：

- `GUIDE_LOCAL_WORK=.local`
- `GUIDE_PREVIEW_DB=.local/preview-data/progress.sqlite`

非 Windows 或设了 `GUIDE_NO_BROWSER=1` 时不会自动打开浏览器。

### 4.4 常用命令

```sh
npm ci          # 安装依赖
npm run build   # 构建 dist/server/index.js
npm start       # 重新构建并启动本地服务
```

改了 `src/` 后重启服务即可触发构建，更新打包的资源与数据。`tools/catalog.mjs` 是 `server.mjs` 直接 import 的，改它只需重启、不用构建。

---

## 5. 数据组织方法

站点没有 CMS，攻略内容就是仓库里的 JS/JSON 文件，按主题拆分：

| 内容 | 文件 | 规模 |
| --- | --- | --- |
| 章节、主线、社群 | `src/missions.json` | 6 章 / 42 任务 / 22 社群 |
| 分类清单（日程、社群、爬塔…） | `src/play-guides.js` | 6 分类 / 20 篇 |
| 伊丽莎白委托 | `src/requests.json` | 101 条 |
| 每日安排 | `src/daily-plan.json` | 260 天 / 56 关键节点 |
| 人格面具与合成 | `src/persona-data.js` | 213 体（170 配方 / 21 联动 DLC / 19 剧情队伍 / 3 通用占位；同名条目按 Arcana 区分；完整习得技能 5—9 条，起手技能取首技能）；生成链 `tools/persona-gen/` 可重建 |
| 暗影弱点与打法 | `src/enemy-data.js` | 51 条（BOSS/守卫/蒙纳多/精英） |
| 社群对话选项 | `src/dialogue-options.js` | 22 Arcana × RANK 1–10 |
| 社群好感点数 | `src/confidant-points.js` | 22 Arcana 逐级所需点数 / 每轮最佳好感 / 结局影响 |
| 攻略快讯快照 | `src/feed.json` | 采集结果 |
| B 站视频快照 | `src/video-feed.json` | 采集结果 |

设计约定：

- **数据与视图分离**：`app.js` 只读这些模块，不在页面里硬编码攻略内容。
- **统一 ID**：所有可勾选对象必须有稳定 ID，进度键格式固定为 `类型/id`（如 `enemy/nyx-avatar`、`day/4/4.24`）。
- **出处必留**：每条攻略带 `url` 或 `sources`，页面统一渲染成「查看出处 ↗」。查不到可靠出处的日期或数值直接省略，不写推测值；确实需要展示但无法核实的，写「未知」。
- **中文文案以游戏内为准**：英文攻略的意译会在页面标注。
- **日程缺口的口径**：`daily-plan.json` 不是逐日全集，空缺分三类——① 剧情跳转：4.11—4.17（主角昏迷，4.10 条目已注明）、9.20（9.19「行动不可」延续到 9.21 剧情）；② 原攻略未逐日收录：7.21、11.18—19、11.25—26、12.1—12.12、1.14—1.30，这些日子照常可自由行动，只是没有单独条目；③ 汇总条目：2 月上旬/中旬/下旬与 3 月结业前以区间代替逐日。核对时以正文自身的日历特征为准（电视购物只落在周日、上课只出现在周一至周六、考试只在工作日），不要按缺口反推内容。

---

## 6. 前端实现方法

### 6.1 路由

```js
function route(){
  const [tab,param]=location.hash.slice(1).split('/');
  return {tab:pageInfo[tab]?tab:'home',param:decodeURIComponent(param||'')};
}
```

- `pageInfo` 是白名单，未知 tab 一律回首页，避免脏 hash 造成空页面。
- 参数用于二级筛选：`#plan/4`（4 月）、`#enemies/elite`（精英分组）、`#confidants/town`（社群分组）、`#lists/social`（分类）。
- `hashchange` 时关闭弹窗、重置部分筛选、重绘并滚动定位。

### 6.2 渲染

- 每个页面是一个返回 HTML 字符串的函数（`home()`、`planPage()`、`enemyPage()`…），`render()` 用 `app.innerHTML` 整体替换。
- 所有插值都过 `esc()`，转义 `& < > " '`，防止数据里的引号破坏结构。
- 重绘后对需要保持焦点的输入框手动恢复 `selectionStart`，避免搜索时跳光标。

### 6.3 事件

- **一个** `document` 级 `click` 委托，通过 `button.dataset` 分派（`dayToggle`、`enemyToggle`、`confRank`…）。
- 少量必须即时响应的控件单独绑定（搜索输入、复选框 `change`、dialog 关闭）。
- 好处：重绘后无需重新绑定，逻辑集中在一处；代价是 dataset 命名必须唯一。

### 6.4 交互细节

- 每日安排支持**批量勾选**：按当前筛选结果一次 `markMany`，按住 Shift 可连选一段。
- 快捷键 `/` 打开搜索；Esc 由原生 `<dialog>` 处理。
- 键盘可达性：按钮都有 `aria-pressed` / `aria-label`，导航标 `aria-current`。
- 动效遵守 `prefers-reduced-motion`。

---

## 7. 进度同步方法

这是全站唯一有状态的部分，分三层：

### 7.1 浏览器层（`progress-sync.js`）

- **游客模式**（未连上接口）：直接写 `localStorage` 的旧版键（`p3r-day-checks-v1` 等），保证离线可用。
- **已连接**：每次修改写入独立键 `p3r-sync-v2:<account>:edit:<item>`，形成**待同步队列**；而不是整表覆盖。这样刷新失败或另一个标签页写入都不会互相吞数据。
- `refresh()` 串行化（`working` / `again` 标志），流程是：GET 拉全量 → 若有本地编辑或首次迁移则 POST 批量 → 用返回值覆盖本地行 → 清理已确认的编辑键。
- 触发时机：启动、`online`、页面重新可见、`storage` 事件（跨标签页）、每 20 秒轮询。
- 超时：GET 10 秒、POST 12 秒；失败只改提示文案，不丢本机记录。

### 7.2 协议层（`progress-api.mjs`）

- 身份：对 `authenticatedUserId` 做 SHA-256，得到 `account`；本地固定为 `local-preview`。
- `GET /api/progress` → `{signedIn, account, marks:[{item,checked,stamp}]}`
- `POST /api/progress` 校验：
  - `account` 必须与当前身份一致（防止串号）；
  - `marks` ≤ 250 条；
  - `item` 必须在构建期生成的**白名单**内；
  - `checked` 为布尔；`stamp` 为 `0` 或 `13 位时间戳-UUID`。
- 写入用一条 SQL 完成 JSON 批量 upsert：

```sql
INSERT INTO progress_marks(owner,item,checked,stamp)
SELECT ?, json_extract(value,'$.item'), json_extract(value,'$.checked'), json_extract(value,'$.stamp')
FROM json_each(?)
WHERE 1
ON CONFLICT(owner,item) DO UPDATE SET checked=excluded.checked, stamp=excluded.stamp
WHERE excluded.stamp > progress_marks.stamp
```

`stamp` 单调递增，保证**旧请求晚到也不会覆盖新状态**（last-write-wins by logical clock）。

### 7.3 存储层

- `node:sqlite` 的 `DatabaseSync`，文件 `.local/preview-data/progress.sqlite`。
- 建表由 `drizzle/0000_progress_marks.sql` 执行，`preview_migrations` 表记录已跑过的迁移。
- `tools/preview-db.mjs` 把 `prepare/bind/run/all` 包装成接近 D1 的接口，所以同一份 `progress-api.mjs` 既能跑本地，也能换到支持 `env.DB` 的托管运行时。

> 注意：页面上的「已同步到云端」是沿用的旧文案，实际写入的是**本机 SQLite**。这是已知的表述不准确点。

---

## 8. 外部数据采集方法

三个采集器结构一致：**多源并发 → 过滤 → 内存缓存 → 失败回退随站快照**。

### 8.1 攻略快讯（`feed.mjs`）

- 源：Google News RSS，按「热门攻略」「游戏资讯」两组关键词查询。
- `Promise.allSettled` 并发，单个源失败时用快照中同分类条目补齐。
- 去重按 URL，同一 URL 可挂多个分类。
- 缓存 5 分钟；返回 `status: live | cached | snapshot`，页面据此显示来源状态。

### 8.2 B 站视频（`video-feed.mjs`）

- 源：`api.bilibili.com/x/web-interface/search/type`，无需登录。
- 硬校验：`bvid` 必须匹配 `BV[0-9A-Za-z]{10}`；标题/简介/标签必须同时命中 P3R 与攻略类关键词。
- 封面只接受 B 站域名；播放量排序取前 30；缓存 10 分钟，部分失败时 30 秒后重试。
- 顶层变量统一加 `v` 前缀——因为构建时它与 `feed.mjs` 拼在同一作用域，曾因 `queries` 重名翻车。

### 8.3 全网搜索（`web-search.mjs`）

降级链：

1. **360 搜索**（HTML 解析 `li.res-list`，优先 `data-mdurl`）；
2. **Google News RSS**；
3. **必应 RSS**（再用 `Intl.Segmenter` 按词过滤，剔除只有品牌名、没有主题词的结果）。

统一约束：只接受 http/https、拒绝带账号密码的 URL、剔除站内已知的聚合站与视频站、标题/摘要/域名至少要命中 P3R 相关词。查询自动补「Persona 3 Reload」「攻略」。进程内 LRU 式缓存 3 分钟 / 最多 128 条。

### 8.4 外部依赖与断网表现

服务端只有三个外部接口，其余网络请求都发生在浏览器侧。

| 依赖 | 入口 | 超时 | 不可达时 |
| --- | --- | --- | --- |
| 攻略快讯 | `/api/feed` → Google News RSS | 8s | 按分类回退 `feed.json` 快照，页面标「上次采集快照」 |
| B 站视频 | `/api/videos` → `api.bilibili.com` | 9s | 按话题回退 `video-feed.json` 快照，30s 后重试 |
| 全网搜索 | `/api/web-search` → 360 / Google News / 必应 | 5.5s / 6s / 5s | 三源依次失败后只返回站内结果，并给百度/必应直达链接 |

浏览器侧直连、不经过上述接口的：

- **视频封面**：`video-feed.json` 中约 30 条封面指向 `i0/i1/i2.hdslb.com`，断网时封面缺失，标题、UP 主、播放量照常显示。
- **站外出处链接**：`missions.json` 64 条、`enemy-data.js` 16 条、`play-guides.js` 10 条、`social.json` 10 条、`requests.json` 2 条，点击时才请求外站。
- **数据目录页**：`data-directory.html` 的「全网搜索」按钮直接调 `/api/web-search`，与主站搜索共用同一降级链。

开发工具里会联网的只有 `tools/refresh-video-snapshot.mjs`（手动采集 B 站快照，9s 超时），不参与运行；`tools/transcribe-video.mjs` 走本机 ffmpeg / Whisper，不需要网络。

### 8.5 手工更新快照

两个快照文件同时承担「离线兜底」与「首屏数据」，更新后必须重新构建，因为 `src/` 会在构建时打进产物：

```sh
node tools/refresh-video-snapshot.mjs   # 写 src/video-feed.json
node tools/refresh-feed-snapshot.mjs    # 写 src/feed.json
npm run build                           # 不重建则页面仍是旧快照
```

重启服务后生效，`fetchedAt` 会变成本次采集时间。

两个脚本的共同约束：**采不到就退出，不改文件**。视频脚本在 `byBvid` 为空时抛错；快讯脚本在全部来源失败时以退出码 1 结束。原因是 `getFeed()` 失败时会用现有快照补齐，直接写入会把 12 条缩成 8 条并把时间戳改掉，等于用一次失败的采集覆盖掉可用数据。

前置条件：

- 视频快照依赖 `api.bilibili.com`，需要带 UA 与 Referer，风控时返回 HTML（解析报错即触发保护）；
- 快讯快照依赖 Google News RSS，国内网络通常不可达，需要能访问 Google 的环境，否则工具会直接拒绝写入。

---

## 9. 样式方法

- 颜色、间距、圆角走 CSS 自定义属性，主题集中在 `:root`；整体是深蓝夜色 + 满月点缀。
- 布局以 `max-width` 容器 + `grid`/`flex` 为主，无 UI 库。
- 断点约 720px：侧栏折叠、工具栏按钮缩小、表格横向滚动；1320px：顶栏导航与搜索按钮收紧（按容器实际宽度 `视口 − 7vw` 而非视口宽度定断点，避免 1181–1319px 横向溢出）。
- 资源缓存策略：文本 `no-cache`（改完刷新即生效），图片 `max-age=86400`。
- 所有页面带 `nosniff` 响应头。

---

## 10. 安全与边界

- 静态资源路径是构建期固定表，不存在目录穿越。
- 进度接口：同源校验 + Origin 校验 + 请求体上限 + 字段白名单 + stamp 格式校验。
- 外部抓取只读公开页面；不登录、不存 Cookie、不下发用户凭据。
- 前端所有数据插值转义；外链统一 `rel="noopener noreferrer"`。
- 已知限制：
  - 进度只在本机，多设备不同步；
  - Game8 有 CloudFront 反爬，抓取失败时改走 GameFAQs / 公开摘要；
  - 部分合成配方、弱点数值以游戏内实际显示为准；
  - 口播转写需本机 `ffmpeg` + Whisper，未内置。

---

## 11. 扩展一个模块的最小步骤

以新增「XX 图鉴」为例：

1. 新建 `src/xx-data.js`，导出数组，每条带稳定 `id`。
2. `src/app.js`：import 数据 → 加 `pageInfo` 项 → 写 `xxPage()` → 在 `render()` 分支注册 → 在事件委托里加 dataset 分支。
3. `src/index.html`：导航加入口。
4. `build.mjs`：把 `xx.map(x=>'xx/'+x.id)` 加进 `progressKeys`（否则勾选会被服务端 400 拒绝）。
5. `src/progress-sync.js`：若需要游客模式，补 `legacy` 键。
6. `src/site.css`：补样式。
7. `npm run build` → 重启 → 浏览器逐页验证。
8. 更新 `README.md` 与 `tools/catalog.mjs`。

---

## 12. 当前规模（构建时实测）

- 资源：22 个构建资源（含内联 html2canvas）
- 进度键：**714** 个（任务 42、清单 20、社群 22、委托 101、日程 260、面具 213、旧面具兼容 5、暗影 51）
- 接口：`/api/progress`、`/api/web-search`、`/api/feed`、`/api/videos`、`/api/local-catalog`
- 依赖：1 个（`html2canvas@1.4.1`）
