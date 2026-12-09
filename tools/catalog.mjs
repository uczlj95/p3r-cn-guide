import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {readFile,readdir} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {fileURLToPath} from 'node:url';
import {topics,topicSources} from '../src/play-guides.js';
import {personas} from '../src/persona-data.js';
import {enemies,groups as enemyGroups,enemySources} from '../src/enemy-data.js';

const src = new URL('../src/', import.meta.url);
const site = 'http://127.0.0.1:' + (process.env.PORT || 4288);
const read = (base,name) => readFile(new URL(name,base),'utf8');
const json = async (base,name) => JSON.parse(await read(base,name));

export async function catalog() {
  const sets = [];
  const add = (name,place,note,rows=[],href='') => sets.push({name,place,note,rows,href});

  const missionData = await json(src,'missions.json');
  const mapped = new Map(missionData.missions.map(m => [m.id,m]));
  const snap = await json(src,'feed.json');

  add('P3R 章节目录','src/missions.json → chapters','按剧情时间线划分的六个章节与重点任务。',missionData.chapters,site+'/missions.json');
  add('主线、委托与限时事项','src/missions.json → missions','任务步骤、前置关系、出处与易错过标记。',missionData.missions.map(m => ({...m,章节:missionData.chapters.find(c => c.id === m.chapter)?.title})),site+'/missions.json');
  add('社群（Confidant）资料','src/missions.json → confidants','23条社群线的 Arcana、开放日期、地点与前置条件。',missionData.confidants,site+'/missions.json');
  add('玩法分类清单','src/play-guides.js','日程、社群、爬塔、面具、委托与收集核对六个分类。',topics.flatMap(t => t.articles.map(a => ({...a,分类:t.name,来源:topicSources(a,mapped.get(a.mission))}))),site+'/#lists');
  add('人格面具图鉴','src/persona-data.js','面具等级、Arcana、特性、技能与合成配方。',personas,site+'/#personas');
  add('暗影图鉴','src/enemy-data.js','主线 BOSS、塔尔塔罗斯守卫与蒙纳多强敌的弱点、抗性、打法与对应日程。',enemies.map(e => ({...e,分类:enemyGroups.find(g => g.id === e.group)?.name,出处:enemySources(e)[0]})),site+'/#enemies');

  let feed;
  try {
    const r = await fetch(site+'/api/feed',{signal:AbortSignal.timeout(12000)});
    if (r.ok) feed = await r.json();
  } catch {}
  add('攻略快讯','/api/feed · 内存缓存','Google 新闻检索与随站快照。此次接口状态：'+(feed?.status||'暂不可用')+'。',feed?.items||[],site+'/api/feed');
  add('快讯快照','src/feed.json','随版本保存的备用文章列表。',snap.items,site+'/feed.json');

  const social = await json(src,'social.json');
  for (const [platform,title] of Object.entries({bilibili:'B 站精选',douyin:'抖音精选',xiaohongshu:'小红书精选'})) {
    add(title,'src/social.json → '+platform,'人工整理的公开页面入口，点击跳转到平台搜索结果。',social.platforms[platform]?.items||[],site+'/social.json');
  }

  const videoSnap = await json(src,'video-feed.json');
  let videoLive;
  try {
    const r = await fetch(site+'/api/videos',{signal:AbortSignal.timeout(12000)});
    if (r.ok) videoLive = await r.json();
  } catch {}
  const videoRows = (videoLive?.items||videoSnap.items).map(v => ({
    标题:v.title, UP主:v.author, 分区:v.topic, 链接:v.url, BV:v.bvid,
    播放:v.play, 收藏:v.favorites, 点赞:v.like, 时长秒:v.duration, 发布:v.pubdate,
    封面:v.cover, 简介:v.description
  }));
  add('B 站视频采集原始记录','/api/videos · B 站公开搜索接口','按 P3R 关键词实时采集的真实视频元数据；接口不可达时回退随站快照。此次接口状态：'+(videoLive?.status||'暂不可用')+'。',videoRows,site+'/api/videos');
  add('视频采集随站快照','src/video-feed.json','随版本保存的真实视频采集快照，供离线检索。',videoSnap.items,site+'/video-feed.json');

  try {
    const transcripts = await json(src,'transcripts.json');
    add('口播稿转写记录','src/transcripts.json · 可选本地 Whisper 转写','需本机 ffmpeg/Whisper 环境，运行 node tools/transcribe-video.mjs <BV号>-p<分P> 后生成。',transcripts.records||[],site+'/transcripts.json');
  } catch {
    add('口播稿转写（可选）','tools/transcribe-video.mjs','本机未检测到 ffmpeg/Whisper 环境；该能力与站点主体解耦，按需启用，不影响攻略功能。',[],site+'/video-feed.json');
  }

  const dbFile = process.env.GUIDE_PREVIEW_DB || path.resolve('.local/preview-data/progress.sqlite');
  try {
    const db = new DatabaseSync(dbFile,{readOnly:true});
    try {
      add('本机玩家进度','SQLite / .local/preview-data/progress.sqlite / progress_marks','每次打开目录时读取本机数据库。',db.prepare("select substr(owner,1,8)||'…' owner,item,checked,stamp from progress_marks").all(),site+'/#progress');
    } finally { db.close(); }
  } catch {}

  add('浏览器玩家进度与待同步修改','攻略站来源下的 localStorage','勾选状态先保存在浏览器，再同步到本机数据库。不同浏览器和地址分别保存。',[],site+'/#progress');
  add('全网搜索接口','/api/web-search?q=… · 服务进程内存','聚合公开搜索结果，进程内短期缓存，查询时自动补充 P3R 关键词。',[],site+'/api/web-search?q='+encodeURIComponent('社群解锁'));
  add('站内搜索','浏览器内存 · missions.json / play-guides.js / persona-data.js','按任务名、角色、Arcana、玩法步骤与快讯标题匹配。',[],site+'/#home');
  return sets;
}
