import {moonPost, saveMoonPost} from './moon-post.js';
import {createProgressSync} from './progress-sync.js';
import {topics, topicSources} from './play-guides.js';
import {personas, arcanaOrder} from './persona-data.js';
import {enemies, groups as enemyGroups, elementOrder, enemySources, allSources} from './enemy-data.js';
import {dialogueData, dialogueSources, dialogueArcanas, getDialogue, rankFromText} from './dialogue-options.js';
import {rankPoints, pointRules, confidantEnding, totalPoints} from './confidant-points.js';

(async function guideApp(){
const $=id=>document.getElementById(id);
const app=$('app'), detail=$('detail'), search=$('search-dialog'), input=$('q');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lv=e=>e.level==null?'等级未知':`Lv.${e.level}`;
const paths={search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',list:'<path d="m3 6 1.6 1.7L7.5 4M10 6h11M3 12h3m4 0h11M3 18h3m4 0h11"/>',moon:'<path d="M20 15a8 8 0 0 1-11-11 8 8 0 1 0 11 11z"/>',flag:'<path d="M5 21V3q4-2 8 0t7 0v10q-3 2-7 0t-8 0"/>',pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0z"/><circle cx="12" cy="10" r="2"/>',tick:'<path d="m4 12 5 5L20 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',sync:'<path d="M4 9a8 8 0 0 1 14-3l2 3m0-5v5h-5M20 15a8 8 0 0 1-14 3l-2-3m0 5v-5h5"/>',mask:'<path d="M4 5h16v6a8 8 0 0 1-16 0z"/><path d="M8 10h2m4 0h2M9 14c2 1 4 1 6 0"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c0-3.4 2.8-5.6 6.2-5.6s6.2 2.2 6.2 5.6"/><path d="M16.2 5.3a3.2 3.2 0 0 1 0 5.4M17.8 14.9c2.2.7 3.4 2.5 3.4 5.1"/>'};
const icon=n=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n]||''}</svg>`;
document.querySelectorAll('[data-ico]').forEach(el=>el.innerHTML=icon(el.dataset.ico));

const [catalog,requestData,planData,feedSnapshot,socialPayload,videoSnapshot]=await Promise.all([
  fetch('/missions.json').then(r=>{if(!r.ok)throw Error('missions');return r.json()}),
  fetch('/requests.json').then(r=>r.json()).catch(()=>({requests:[]})),
  fetch('/daily-plan.json').then(r=>r.json()).catch(()=>({months:[]})),
  fetch('/feed.json').then(r=>{if(!r.ok)throw Error('feed');return r.json()}),
  fetch('/social.json').then(r=>r.json()).catch(()=>({platforms:{}})),
  fetch('/video-feed.json').then(r=>r.json()).catch(()=>({items:[]}))
]);
const {chapters,missions,confidants}=catalog;
const requests=Array.isArray(requestData.requests)?requestData.requests:[];
const planMonths=Array.isArray(planData.months)?planData.months:[];
const planDays=planMonths.flatMap(m=>m.days.map(d=>({...d,month:m.id,monthTitle:m.title,keyId:m.id+'/'+d.d})));
const byId=new Map(missions.map(m=>[m.id,m]));
const byConf=new Map(confidants.map(c=>[c.id,c]));
const byArcana=new Map(confidants.map(c=>[c.arcana,c]));
const byPersona=new Map(personas.map(p=>[p.id,p]));
const byRequest=new Map(requests.map(r=>[String(r.num),r]));
const byEnemy=new Map(enemies.map(e=>[e.id,e]));
const enemiesByDate=new Map();
for(const e of enemies)for(const date of e.scheduleDates||[]){if(!enemiesByDate.has(date))enemiesByDate.set(date,[]);enemiesByDate.get(date).push(e)}
const chapterName=id=>chapters.find(c=>c.id===id)?.title||'';

let lastProgressView='';
const legacyPersonaIds=['raven','marionette','yukiko','satomi','aigis_p'];
const allowed=new Set([...missions.map(m=>'mission/'+m.id),...confidants.map(c=>'confidant/'+c.id),...topics.flatMap(t=>t.articles.map(a=>'guide/'+a.id)),...requests.map(r=>'request/'+r.num),...planDays.map(d=>'day/'+d.keyId),...personas.map(p=>'persona/'+p.id),...legacyPersonaIds.map(id=>'persona/'+id),...enemies.map(e=>'enemy/'+e.id)]);
const progress=createProgressSync(()=>{
  done=readDone();collected=progress.read('persona');defeated=progress.read('enemy');
  const view=JSON.stringify([[...done].sort(),[...progress.read('guide')].sort(),[...progress.read('confidant')].sort(),[...collected].sort(),[...defeated].sort(),[...progress.read('request')].sort(),[...progress.read('day')].sort(),progress.status().message,route().tab]);
  if(view===lastProgressView)return;
  lastProgressView=view;
  if(!search.open)render();
},allowed);
function readDone(){return progress.read('mission')}
let done=readDone(),feed=feedSnapshot,feedCategory='热门攻略',filter='全部',hideDone=false,fetching=false,toastTimer;
let collected=progress.read('persona');
let defeated=progress.read('enemy');
let videos=Array.isArray(videoSnapshot.items)?videoSnapshot.items:[],videoMeta=videoSnapshot,videoFetching=false;
let socialSelected='bilibili',personaTerm='',personaArcana='',compareA='',compareB='',personaOwnedOnly=false,personaSort='arcana',personaTier='all',personaSource='all';
let requestTerm='',requestChapter='全部',requestLimited=false,requestHideDone=false;
let planMonth='全部',planTag='全部',planKeyOnly=false,planHideDone=false,planTerm='',pendingDay='',lastDayKey='';
let enemyGroup='全部',enemyWeak='',enemyHideDone=false,enemyTerm='';
let confGroup='全部',confTerm='',confFilter='全部';
const pageInfo={home:'总览',chapters:'章节攻略',lists:'分类清单',confidants:'社群',requests:'委托大全',plan:'每日安排',personas:'人格面具',progress:'我的进度',enemies:'暗影图鉴',map:'暗影图鉴',paper:'满月月报',feed:'攻略与资讯'};
function route(){const [tab,param]=location.hash.slice(1).split('/');return {tab:pageInfo[tab]?tab:'home',param:decodeURIComponent(param||'')}}
function note(s){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.remove(),3200)}
const empty=s=>`<div class="empty">${esc(s)}</div>`;
function title(en,cn,desc=''){return `<div class="page-head"><div><div class="section-tag">${en}</div><h1>${cn}</h1><p>${desc}</p></div></div>`}
function progressBox(){const count=done.size,pc=personas.filter(p=>collected.has(p.id)).length;return `<div class="home-progress"><div class="pro-head"><strong>${icon('flag')} 我的进度</strong><span class="progress-count">${count} / ${missions.length}</span></div><div class="track"><div style="width:${missions.length?100*count/missions.length:0}%"></div></div><div class="row-top"><small>${esc(progress.status().message)} · 人格全书 ${pc}/${personas.length}</small><a class="quiet" href="#progress">查看可跟进事项</a></div></div>`}

const cats=['热门攻略','最新攻略','游戏资讯'];
function feedControls(){return `<div class="chips">${cats.map(s=>`<button class="chip ${s===feedCategory?'on':''}" data-feed="${s}" aria-pressed="${s===feedCategory}">${s}</button>`).join('')}</div>`}
function filteredFeed(){return feed.items.filter(i=>(i.categories||[i.category]).includes(feedCategory))}
function feedRows(n){const arr=filteredFeed().slice(0,n);return arr.map((i,j)=>`<a class="feedline" href="${esc(i.url)}" target="_blank" rel="noopener"><span class="rank">${String(j+1).padStart(2,'0')}</span><b>${esc(i.title)}</b><time>${esc((i.date||'推荐').slice(5))}</time></a>`).join('')||empty('当前分类暂无来源记录。')}
function feedStamp(){const dt=new Date(feed.fetchedAt);const time=Number.isFinite(+dt)?dt.toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'未知';const status=feed.partial?'部分来源暂不可达':({live:'来源已更新',cached:'来源缓存',snapshot:'上次采集快照'}[feed.status]||'上次采集');return `<div class="feed-meta"><span class="fresh">${status}</span> · ${esc(time)} · Google 新闻 / 随站快照</div>`}

const networks={bilibili:{name:'B 站',hosts:['bilibili.com']},douyin:{name:'抖音精选',hosts:['douyin.com']},xiaohongshu:{name:'小红书',hosts:['xiaohongshu.com']}};
function publicLink(value,hosts){
  if(typeof value!=='string'||!value)return '';
  try{
    const u=new URL(value);
    if(u.protocol!=='https:'||u.username||u.password)return '';
    if(hosts&&!hosts.some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))return '';
    return u.href;
  }catch{return ''}
}
const fmtPlay=n=>n>=10000?(n/10000).toFixed(n>=100000?0:1)+'万':String(n||0);
const fmtDur=s=>s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function videoCard(post){
  const url=publicLink(post.url,networks.bilibili.hosts);if(!url)return '';
  const cover=post.cover?`<span class="social-cover"><img src="${esc(post.cover)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`:'';
  const meta=[post.author,post.topic,fmtPlay(post.play)+'播放',post.duration?fmtDur(post.duration):''].filter(Boolean).join(' · ');
  return `<a class="social-card social-video" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${cover}<span class="social-video-body"><b>${esc(post.title)}</b><small>${esc(meta)} ↗</small></span></a>`;
}
function videoStamp(){
  const status=videoMeta.partial?'部分查询成功':({live:'实时采集',cached:'采集缓存',snapshot:'随站快照'}[videoMeta.status]||'已采集');
  const count=Array.isArray(videoMeta.items)?videoMeta.items.length:videos.length;
  return `<small>${status} · ${count} 条真实视频 · 每 10 分钟更新</small>`;
}
function socialPanel(){
  const groups=socialPayload.platforms||{};
  const key=networks[socialSelected]?socialSelected:Object.keys(networks).find(k=>groups[k]?.items?.length)||'bilibili';
  let cards,foot;
  if(key==='bilibili'){
    cards=videos.slice(0,6).map(videoCard).join('');
    foot=`<div class="social-foot">${videoStamp()}<button class="chip" data-video-refresh ${videoFetching?'disabled':''}>${videoFetching?'更新中':'刷新视频'}</button></div>`;
  }else{
    const group=groups[key]||{},network=networks[key];
    const items=Array.isArray(group.items)?group.items.filter(p=>p?.title&&publicLink(p.url,network.hosts)):[];
    cards=items.slice(0,6).map(post=>`<a class="social-card" href="${esc(publicLink(post.url,network.hosts))}" target="_blank" rel="noopener noreferrer"><b>${esc(post.title)}</b><small>${esc([post.topic,post.author].filter(Boolean).join(' · '))} ↗</small></a>`).join('');
    foot='<div class="social-foot"><small>人工整理的公开页面入口，点击跳转到平台搜索结果</small></div>';
  }
  return `<div class="section-head"><div><div class="section-tag">COMMUNITY / DISCOVERY</div><h2>社区精选</h2></div><div class="chips" role="group" aria-label="选择来源平台">${Object.entries(networks).map(([k,n])=>`<button class="chip ${k===key?'on':''}" data-social="${k}" aria-pressed="${k===key}">${n.name}</button>`).join('')}</div></div>${cards?`<div class="social-grid${key==='bilibili'?' social-videos':''}">${cards}</div>`:`<div class="social-empty">暂无该平台的精选入口。</div>`}${foot}`;
}
function updateSocialPanel(){
  const panel=$('social-panel');if(!panel)return;
  const focus=panel.contains(document.activeElement)?document.activeElement.dataset.social:null;
  panel.innerHTML=socialPanel();
  if(focus)panel.querySelector(`[data-social="${focus}"]`)?.focus({preventScroll:true});
}
async function refreshVideos(manual=false){
  if(videoFetching)return;videoFetching=true;if(manual&&socialSelected==='bilibili')updateSocialPanel();
  try{
    const r=await fetch('/api/videos',{cache:'no-store',signal:AbortSignal.timeout(25000)});
    if(!r.ok)throw Error();const data=await r.json();
    if(!Array.isArray(data.items)||!data.items.length)throw Error();
    videos=data.items;videoMeta=data;
  }catch{videoMeta={...videoMeta,status:videoMeta.status==='snapshot'?'snapshot':'cached',partial:true}}
  finally{videoFetching=false;if(socialSelected==='bilibili'&&route().tab==='home')updateSocialPanel()}
}

const entries=[['plan','clock','每日安排','全年日程照着做，BOSS 直达打法'],['chapters','book','章节攻略','按剧情顺序查看任务'],['lists','list','分类清单','日程、社群、爬塔与委托'],['confidants','users','社群','22 条社群线：前置与好感需求'],['requests','list','委托大全','101 条伊丽莎白委托速查'],['personas','mask','人格面具','图鉴与双面具对比'],['enemies','pin','暗影图鉴','弱点、抗性与 BOSS 打法'],['progress','flag','我的进度','勾选并记录可跟进事项'],['paper','moon','满月月报','生成进度长图']];
function home(){
  return `<section class="hero"><div class="hero-copy"><div class="eyebrow">SHADOW HOUR / FIELD GUIDE</div><h1><b>Persona 3 Reload</b><br>中文攻略站</h1><p>按章节推进剧情，追踪社群与委托，查找人格面具合成、暗影弱点、固定宝箱与 BOSS 打法。</p><div class="actions"><a href="#chapters" class="btn primary">${icon('book')} 浏览章节</a><a href="#progress" class="btn">${icon('flag')} 我的进度</a></div><span class="credit">PERSONA 3 RELOAD · ATLUS / SEGA</span></div><figure class="hero-art"><img src="/hero-banner.jpg" alt="Persona 3 Reload 主视觉：满月与钟塔之下，S.E.E.S. 成员持召唤器" width="1536" height="1024" fetchpriority="high" decoding="async"></figure></section>
  <section class="social-panel" id="social-panel" aria-label="社区精选">${socialPanel()}</section>
  <div class="dashboard"><section><div class="section-head"><div><div class="section-tag">FIELD INDEX</div><h2>攻略索引</h2></div></div><div class="entries">${entries.map(([url,i,t,s])=>`<a class="entry" href="#${url}"><div class="entry-img"><span class="glyph">${icon(i)}</span></div><div class="entry-info"><b>${t}</b><small>${s}</small></div></a>`).join('')}</div>${progressBox()}</section><section class="feedpanel"><div class="section-head"><div><div class="section-tag">LIVE DESK</div><h2>攻略快讯</h2></div><a href="#feed" class="more">查看全部</a></div>${feedControls()}${feedRows(4)}${feedStamp()}</section></div>`;
}

const typeTabs=['全部','主线','社群','委托','限时','收集'];
function matchesType(m,f){return f==='全部'||m.type===f}
const risk=m=>m.missable||Boolean(m.cutoff);
function sideNav(items,selected,tab){return `<aside class="side" aria-label="选择分类">${items.map(([id,name,n])=>`<button class="${id===selected?'on':''}" aria-pressed="${id===selected}" data-go="${tab}/${esc(id)}">${esc(name)}<small>${n}</small></button>`).join('')}</aside>`}
function missionRow(m,reason=''){
  const marked=done.has(m.id);
  return `<div class="mission"><button class="check ${marked?'done':''}" data-toggle="${esc(m.id)}" aria-pressed="${marked}" aria-label="${marked?'取消完成':'标记完成'}：${esc(m.title)}">${marked?icon('tick'):''}</button><button class="mission-content" data-detail="${esc(m.id)}"><strong>${esc(m.title)}</strong><span class="badge">${esc(m.type)}</span>${risk(m)?'<span class="badge risk">留意时限</span>':''}<p>${esc(m.note)}</p>${reason?`<div class="hint">${esc(reason)}</div>`:''}</button></div>`;
}
function chapterPage(id){
  const c=chapters.find(x=>x.id===id)||chapters[0];
  const base=missions.filter(m=>m.chapter===c.id);
  const doneCount=base.filter(m=>done.has(m.id)).length;
  const shown=base.filter(m=>matchesType(m,filter)&&(!hideDone||!done.has(m.id)));
  const nav=chapters.map(c=>[c.id,c.title,missions.filter(m=>m.chapter===c.id).length]);
  return `<div class="page">${title('STORY / CHAPTERS','章节攻略','按剧情顺序查看任务步骤、前置条件与容易错过的节点。')}<div class="workspace">${sideNav(nav,c.id,'chapters')}<section class="sheet"><header class="chapter-brief"><small>${esc(c.title)} · ${base.length} 项</small><h2>${esc(c.focus)}</h2><p>${esc(c.summary)}</p><div class="chips">${c.pins.map(id=>byId.has(id)?`<button class="chip" data-detail="${id}">${esc(byId.get(id).title)} ›</button>`:'').join('')}</div></header><div class="chapter-progress"><div class="pro-head"><strong>本章完成度</strong><span class="progress-count">${doneCount} / ${base.length}</span></div><div class="track"><div style="width:${base.length?Math.round(100*doneCount/base.length):0}%"></div></div></div><div class="listbar"><h3>任务流程</h3><div class="filters">${typeTabs.map(t=>`<button data-filter="${t}" class="filter ${filter===t?'on':''}">${t}</button>`).join('')}<button data-undone class="filter ${hideDone?'on':''}" aria-pressed="${hideDone}">只看未完成</button></div></div>${shown.map(m=>missionRow(m)).join('')||empty('没有符合当前筛选的任务。')}</section></div></div>`;
}
function playChecks(){return progress.read('guide')}
function playPage(id){
  const topic=topics.find(x=>x.id===id)||topics[0],checks=playChecks();
  const nav=topics.map(x=>[x.id,x.name,x.articles.length]);
  const cards=topic.articles.map(a=>{
    const m=byId.get(a.mission),marked=checks.has(a.id);
    return `<article class="play-card" id="guide-${a.id}"><header><button class="check ${marked?'done':''}" data-play-check="${a.id}" aria-pressed="${marked}" aria-label="${marked?'取消完成':'标记完成'}：${esc(a.title)}">${marked?icon('tick'):''}</button><h3>${esc(a.title)}</h3></header><ol class="guide-steps">${a.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><div class="guide-sources">${topicSources(a,m).map(([label,url])=>`<a class="external" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div>${m?`<button class="chip related-guide" data-detail="${m.id}">${esc(chapterName(m.chapter))} · ${esc(m.title)} ›</button>`:''}</article>`;
  }).join('');
  return `<div class="page">${title('GUIDE / CHECKLISTS','分类清单','按想做的事找攻略，勾选后可在「我的进度」查看同步状态。')}<div class="workspace">${sideNav(nav,topic.id,'lists')}<section class="sheet"><header class="chapter-brief"><small>已完成 ${topic.articles.filter(a=>checks.has(a.id)).length} / ${topic.articles.length}</small><h2>${esc(topic.name)}</h2><p>${esc(topic.intro)}</p>${topic.id==='social'?'<div class="chips"><a class="chip" href="#confidants">社群总览 · 好感需求与选项 ›</a></div>':''}</header>${cards}</section></div></div>`;
}

function requestRow(r,marked){
  const key=String(r.num);
  const chap=chapters.find(c=>c.id===r.chapter);
  return `<div class="mission"><button class="check ${marked?'done':''}" data-req-toggle="${key}" aria-pressed="${marked}" aria-label="${marked?'取消完成':'标记完成'}：委托${r.num} ${esc(r.title)}">${marked?icon('tick'):''}</button><button class="mission-content" data-request="${key}"><strong>${String(r.num).padStart(3,'0')} · ${esc(r.title)}</strong>${r.deadline?'<span class="badge risk">限时</span>':''}<p class="req-line"><span class="req-unlock">${esc(r.unlock)}</span><span class="req-reward">→ 奖励 ${esc(r.reward)}</span></p>${requestChapter==='全部'&&chap?`<div class="hint">${esc(chap.title)}</div>`:''}</button></div>`;
}
function requestsPage(){
  const q=requestTerm.trim().toLowerCase();
  const marked=progress.read('request');
  const rows=requests.filter(r=>{
    if(requestChapter!=='全部'&&r.chapter!==requestChapter)return false;
    if(requestLimited&&!r.deadline)return false;
    if(requestHideDone&&marked.has(String(r.num)))return false;
    if(!q)return true;
    return [String(r.num),r.title,r.deadline,r.reward,r.unlock,r.how].join(' ').toLowerCase().includes(q);
  });
  const limitedCount=requests.filter(r=>r.deadline).length;
  const nav=[['全部','全部委托',requests.length],...chapters.map(c=>[c.id,c.title.replace(/^第[一二三]学期 ?· ?/,'')+'·',requests.filter(r=>r.chapter===c.id).length])].filter(([, ,n])=>n>0);
  return `<div class="page">${title('ELIZABETH / REQUESTS','委托大全',`共 ${requests.length} 条伊丽莎白委托，${limitedCount} 条有期限。勾选后可在「我的进度」查看完成度。`)}
  <div class="workspace">${sideNav(nav,requestChapter,'requests')}<section class="sheet">
    <header class="chapter-brief"><small>已完成 ${marked.size} / ${requests.length}</small><h2>${esc(requestChapter==='全部'?'全部委托':(chapters.find(c=>c.id===requestChapter)?.title||requestChapter))}</h2><p>按编号、奖励、解锁条件或完成方法搜索；限时委托请优先处理。</p></header>
    <div class="search" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px"><input id="request-q" type="search" value="${esc(requestTerm)}" placeholder="搜索编号、名称、奖励或方法…" style="flex:1;min-width:220px;background:#0c1428;border:1px solid var(--edge);border-radius:6px;padding:9px 12px"><button class="btn" data-request-search>搜索</button></div>
    <div class="listbar"><div class="filters"><button class="filter ${!requestLimited?'on':''}" data-req-limited="off" aria-pressed="${!requestLimited}">全部时限</button><button class="filter ${requestLimited?'on':''}" data-req-limited="on" aria-pressed="${requestLimited}">只看限时</button><button class="filter ${requestHideDone?'on':''}" data-req-undone aria-pressed="${requestHideDone}">只看未完成</button></div></div>
    ${rows.map(r=>requestRow(r,marked.has(String(r.num)))).join('')||empty('没有符合条件的委托，试试更短的关键词。')}
  </section></div></div>`;
}
function openRequest(num){
  const r=byRequest.get(String(num));if(!r)return;
  if(search.open)search.close();
  const marked=progress.read('request').has(String(num));
  const chap=chapters.find(c=>c.id===r.chapter);
  const steps=String(r.how||'').split('；').map(s=>s.trim()).filter(Boolean);
  $('detail-inner').innerHTML=`<div class="dialog-top"><span class="section-tag">REQUEST #${String(r.num).padStart(3,'0')} / ${esc(chap?.title||'')}</span><button data-close aria-label="关闭">×</button></div><h2>${esc(r.title)}</h2><p class="dialog-info">${r.deadline?`期限 ${esc(r.deadline)}`:'无期限'}${chap?' · '+esc(chap.title):''}</p><p><b>奖励：</b>${esc(r.reward)}</p><p><b>发生条件：</b>${esc(r.unlock)}</p><h3 class="subhead">完成方法</h3>${stepsList(steps)}<div class="actions"><button class="btn primary" data-req-toggle="${esc(num)}">${icon('tick')} ${marked?'取消完成':'标记完成'}</button><a class="external" href="${esc(requestData.crossCheck||'https://gamefaqs.gamespot.com/ps4/410282-persona-3-reload/faqs/81170/elizabeth-requests')}" target="_blank" rel="noopener">查看委托出处 ↗</a></div>`;
  detail.dataset.request=String(num);if(!detail.open)detail.showModal();detail.scrollTop=0;
}
const planTagList=Array.isArray(planData.tags)?planData.tags:['剧情','社群','爬塔','限时','委托','考试'];
const weakText=e=>e.weak?.length?e.weak.join('/'):'无属性弱点';
const enemyFloor=e=>{
  const range=e.where.match(/(\d+—\d+F)/);
  if(range)return range[1];
  const floor=e.where.match(/(\d+F)/);
  if(floor)return floor[1];
  const date=e.where.match(/^(\d+)月(\d+)日/);
  if(date)return `${date[1]}/${date[2]}`;
  if(/任意层|停留/.test(e.where))return '任意层';
  return '—';
};
const enemySortKey=e=>{
  const date=e.where.match(/^(\d+)月(\d+)日/);
  if(date){
    const m=+date[1],d=+date[2];
    return [0,(m>=4?m:m+12)*40+d];
  }
  const range=e.where.match(/(\d+)—(\d+)F/);
  if(range)return [1,+range[1]];
  const floor=e.where.match(/(\d+)F/);
  if(floor)return [1,+floor[1]];
  return [2,9999];
};
function enemyLinksForDay(d){
  const list=enemiesByDate.get(d.d)||[];
  if(!list.length)return '';
  return `<div class="plan-enemies"><span class="plan-label">BOSS 攻略链接</span><div class="chips">${list.map(e=>`<button class="chip" data-enemy="${esc(e.id)}">${esc(e.name)} · ${esc(weakText(e))} ›</button>`).join('')}</div></div>`;
}
function dialoguesForDay(d){
  const text=[...(d.day||[]),...(d.evening||[])].join(' ');
  const out=[];
  for(const arcana of dialogueArcanas){
    for(const rank of rankFromText(arcana,text)){
      const entry=getDialogue(arcana,rank);
      if(entry&&!out.some(x=>x.arcana===arcana&&x.rank===rank))out.push(entry);
    }
  }
  return out;
}
function dialogueTextOf(entry){
  if(!entry)return '';
  if(entry.auto)return entry.auto;
  if(entry.choices)return entry.choices.join(' ');
  if(entry.paths)return entry.paths.flatMap(p=>[p.name,...p.choices]).join(' ');
  return '';
}
function allDialogueText(arcana){
  const data=dialogueData[arcana];
  if(!data)return '';
  return Object.values(data.ranks).map(dialogueTextOf).join(' ');
}
const gainOf=n=>n===0?'<i class="cp-zero" title="无音符，0 分陷阱">0</i>':`<span class="cp-gain">+${[0,5,10,15][n]}</span>`;
function confPointsBlock(arcana,ranks){
  const table=rankPoints[arcana];
  const ending=`<div class="cp-ending"><b>结局影响</b>${esc(confidantEnding[arcana]||'不影响主线结局。')}</div>`;
  if(!table)return `<h3 class="subhead">升级需求与好感点数</h3><div class="conf-points"><p class="cp-auto">该社群随剧情自动升级，不消耗好感点数，也没有可选项。</p></div>${ending}`;
  const rows=ranks.filter(r=>table[r]).map(r=>{
    const [need,notes]=table[r];
    return `<div class="cp-row"><b>R${r}</b><span>${need?`需 ${need} 点`:'需 0 点'}</span><em>${notes.length?notes.map(gainOf).join('<span class="cp-sep">/</span>'):'任意选项'}</em></div>`;
  }).join('');
  const total=totalPoints(arcana);
  return `<h3 class="subhead">升级需求与好感点数</h3><div class="conf-points"><div class="cp-top"><span>${total?`升到 RANK 10 累计约 <b>${total}</b> 点`:'<b>无需好感点数</b> · 事件推进'}</span><span>同 Arcana 面具 ×1.5</span></div><div class="cp-grid">${rows}</div><p class="cp-hint">右侧按顺序列出该 RANK 每一轮对话「最佳答案」可得的好感：+15 / +10 / +5 对应游戏内的 ●●● / ●● / ●，0 是无音符陷阱。R1、R2 免费，未列出的 RANK 升一级需 0 点。</p></div><details class="cp-rules"><summary>点数怎么算 · 倍率与规则</summary><ul>${pointRules.map(([k,v])=>`<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ul></details>${ending}`;
}
function dialogueChoiceBox(entry,compact,anchor=''){
  const conf=byArcana.get(entry.arcana);
  const needPts=rankPoints[entry.arcana]?.[entry.rank]?.[0];
  const head=`<div class="dialogue-head"><b>${esc(entry.arcana)} · RANK ${entry.rank}</b>${compact?'':`<small>${esc(entry.persona||'')}</small>`}${needPts?`<small class="dl-need">升下一级需 ${needPts} 点</small>`:''}${conf?`<button class="inline-link" data-detail="${esc(conf.id)}">社群详情 ›</button>`:''}</div>`;
  let body='';
  const notes=rankPoints[entry.arcana]?.[entry.rank]?.[1]||[];
  const liOf=list=>{
    const aligned=notes.length===list.length;
    return list.map((c,i)=>{
      const n=notes[i];
      const gain=aligned?(n===0?'<span class="dl-gain zero">0</span>':`<span class="dl-gain">+${[0,5,10,15][n]}</span>`):'';
      return `<li>${esc(c)}${gain}</li>`;
    }).join('');
  };
  if(entry.auto)body=`<p class="dialogue-auto">${esc(entry.auto)}</p>`;
  else if(entry.choices)body=`<ul class="dialogue-choices">${liOf(entry.choices)}</ul>`;
  else if(entry.paths)body=entry.paths.map(p=>`<div class="dialogue-path"><span>${esc(p.name)}</span><ul class="dialogue-choices">${p.choices.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`).join('');
  return `<div class="dialogue-entry ${compact?'compact':''}"${anchor?` id="${esc(anchor)}"`:''}>${head}${body}${entry.note?`<small class="dialogue-note">${esc(entry.note)}</small>`:''}</div>`;
}
function dialogueSectionForDay(d){
  const entries=dialoguesForDay(d);
  if(!entries.length)return '';
  return `<div class="dialogue-box"><span class="plan-label">社群对话选项 · 完整展开</span>${entries.map(e=>dialogueChoiceBox(e,true)).join('')}</div>`;
}
function filteredPlanRows(){
  const q=planTerm.trim().toLowerCase();
  const marked=progress.read('day');
  const month=planMonth==='全部'?null:planMonths.find(m=>m.id===planMonth);
  const pool=month?month.days.map(d=>({...d,month:month.id,monthTitle:month.title,keyId:month.id+'/'+d.d})):planDays;
  return pool.filter(d=>{
    if(planTag!=='全部'&&!(d.tags||[]).includes(planTag))return false;
    if(planKeyOnly&&!d.key)return false;
    if(planHideDone&&marked.has(d.keyId))return false;
    if(!q)return true;
    return [d.d,d.day?.join(' '),d.evening?.join(' '),d.tags?.join(' '),dialoguesForDay(d).map(dialogueTextOf).join(' '),(enemiesByDate.get(d.d)||[]).map(e=>e.name+' '+e.en+' '+e.weak.join(' ')).join(' ')].join(' ').toLowerCase().includes(q);
  });
}
function batchPlan(action){
  const rows=action==='key'?planDays.filter(d=>d.key):filteredPlanRows();
  if(!rows.length){note('当前筛选没有可处理的安排');return}
  const marked=progress.read('day');
  const ids=rows.map(d=>d.keyId);
  const toCheck=action==='uncheck'?[]:ids.filter(id=>!marked.has(id));
  const toUncheck=action==='check'?[]:ids.filter(id=>marked.has(id));
  const toInvert=action==='invert'?ids:[];
  if(!toCheck.length&&!toUncheck.length&&!toInvert.length){note('当前筛选没有需要变更的安排');return}
  try{
    if(toCheck.length)progress.markMany('day',toCheck,true);
    if(toUncheck.length)progress.markMany('day',toUncheck,false);
    if(toInvert.length){
      progress.markMany('day',toInvert.filter(id=>!marked.has(id)),true);
      progress.markMany('day',toInvert.filter(id=>marked.has(id)),false);
    }
    note(`已批量处理 ${rows.length} 天安排`);
    render();
  }catch{note('浏览器未能保存进度')}
}
function planRow(d,marked){
  const dayItems=(d.day||[]).map(s=>`<li>${esc(s)}</li>`).join('');
  const nightItems=(d.evening||[]).map(s=>`<li>${esc(s)}</li>`).join('');
  return `<article class="plan-row ${d.key?'key':''} ${marked?'done':''}" data-day="${esc(d.d)}">
    <button class="check ${marked?'done':''}" data-day-toggle="${esc(d.keyId)}" aria-pressed="${marked}" aria-label="${marked?'取消完成':'标记完成'}：${esc(d.d)}">${marked?icon('tick'):''}</button>
    <div class="plan-body"><div class="plan-date"><b>${esc(d.d)}</b>${d.w?`<span>周${esc(d.w)}</span>`:''}${(d.tags||[]).map(t=>`<span class="badge">${esc(t)}</span>`).join('')}${d.key?'<span class="badge risk">关键</span>':''}</div>
    ${dayItems?`<div class="plan-block"><span class="plan-label">白天 / 放学后</span><ul>${dayItems}</ul></div>`:''}
    ${nightItems?`<div class="plan-block"><span class="plan-label">夜晚</span><ul>${nightItems}</ul></div>`:''}
    ${dialogueSectionForDay(d)}
    ${enemyLinksForDay(d)}</div>
  </article>`;
}
function planPage(){
  const marked=progress.read('day');
  const month=planMonth==='全部'?null:planMonths.find(m=>m.id===planMonth);
  const rows=filteredPlanRows();
  const unchecked=rows.filter(d=>!marked.has(d.keyId)).length;
  const checked=rows.length-unchecked;
  const keyTotal=planDays.filter(d=>d.key).length;
  const nav=[['全部','全年',planDays.length],...planMonths.map(m=>[m.id,m.title,m.days.length])];
  const doneCount=planDays.filter(d=>marked.has(d.keyId)).length;
  return `<div class="page">${title('CALENDAR / DAY BY DAY','每日安排',`把 ${planDays.length} 天按日期排好，照着做即可。社群对话选项按 RANK 完整展开，满月与守卫 BOSS 节点可直接点开弱点打法。剧情跳转（如 4 月主角昏迷）与未逐日收录的日子不单独列出。${planData.note||''}`)}
  <div class="workspace">${sideNav(nav,planMonth,'plan')}<section class="sheet">
    <header class="chapter-brief"><small>已完成 ${doneCount} / ${planDays.length} 天</small><h2>${esc(month?month.title+' · '+month.focus:'全年日程 · 4月—3月')}</h2><p>${esc(month?`本月 ${month.days.length} 天安排`:'按月份查看，勾选后进度会同步保存。')}</p></header>
    <div class="search" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px"><input id="plan-q" type="search" value="${esc(planTerm)}" placeholder="搜索日期、事项或标签…" style="flex:1;min-width:220px;background:#0c1428;border:1px solid var(--edge);border-radius:6px;padding:9px 12px"><button class="btn" data-plan-search>搜索</button></div>
    <div class="listbar"><div class="filters"><button class="filter ${planTag==='全部'?'on':''}" data-plan-tag="全部">全部事项</button>${planTagList.map(t=>`<button class="filter ${planTag===t?'on':''}" data-plan-tag="${esc(t)}">${esc(t)}</button>`).join('')}<button class="filter ${planKeyOnly?'on':''}" data-plan-key aria-pressed="${planKeyOnly}">只看关键</button><button class="filter ${planHideDone?'on':''}" data-plan-undone aria-pressed="${planHideDone}">只看未完成</button></div></div>
    <div class="plan-batch"><span class="plan-label">批量勾选</span><button class="chip" data-plan-batch="check" ${unchecked?'':'disabled'}>勾选当前 ${unchecked} 天</button><button class="chip" data-plan-batch="uncheck" ${checked?'':'disabled'}>取消当前 ${checked} 天</button><button class="chip" data-plan-batch="invert" ${rows.length?'':'disabled'}>反选当前</button><button class="chip" data-plan-batch="key" ${keyTotal?'':'disabled'}>勾选全部关键日（${keyTotal}）</button><small>先按月份 / 标签 / 搜索筛选，再批量处理；按住 Shift 点击勾选框可连续勾选一段。</small></div>
    <div class="plan-summary">${esc(planData.source||'')}${planData.crossCheck?` · <a class="external" href="${esc(planData.crossCheck)}" target="_blank" rel="noopener">查看出处 ↗</a>`:''} · 对话选项：${dialogueSources.map(([label,url])=>`<a class="external" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join(' · ')}</div>
    ${rows.map(d=>planRow(d,marked.has(d.keyId))).join('')||empty('没有符合条件的日程，试试更短的关键词或切换月份。')}
  </section></div></div>`;
}
function personaCard(p){
  const owned=collected.has(p.id);
  return `<div class="persona-card ${owned?'owned':''}">
    <button class="persona-check ${owned?'done':''}" data-persona-toggle="${esc(p.id)}" aria-pressed="${owned}" aria-label="${owned?'移出全书':'登记已收集'}：${esc(p.name)}">${owned?icon('tick'):''}</button>
    <button class="persona-main" data-persona="${esc(p.id)}"><div class="persona-arcana">${esc(p.arcana)} ${owned?'<span class="owned-tag">已登记</span>':''}</div><h3>${esc(p.name)}</h3><div class="persona-level">Lv.${p.level} · ${esc(p.trait)}</div><div class="persona-tags">${p.skills.slice(0,3).map(s=>`<span>${esc(s)}</span>`).join('')}</div></button>
  </div>`;
}
function compareTable(a,b){
  const rows=[['Arcana',a.arcana,b.arcana],['等级',`Lv.${a.level}`,`Lv.${b.level}`],['起手技能',a.trait,b.trait],['习得技能',a.skills.join('、'),b.skills.join('、')],['合成（参考）',a.fusion.join(' / '),b.fusion.join(' / ')],['备注',a.note,b.note]];
  return `<table class="compare-table"><thead><tr><th>对比项</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead><tbody>${rows.map(([k,x,y])=>`<tr><th>${esc(k)}</th><td>${esc(x)}</td><td>${esc(y)}</td></tr>`).join('')}</tbody></table>`;
}
const affTags=(list,cls)=>list?.length?list.map(x=>`<span class="aff ${cls}">${esc(x)}</span>`).join(''):'<span class="aff none">—</span>';
function enemyPage(){
  const q=enemyTerm.trim().toLowerCase();
  // 与委托、每日安排一致：每次重绘都直接读最新进度，避免读到过期快照。
  const beaten=progress.read('enemy');
  let rows=enemies.filter(e=>(enemyGroup==='全部'||e.group===enemyGroup)&&(!enemyWeak||(enemyWeak==='无'?!e.weak.length:e.weak?.includes(enemyWeak)))&&(!q||[e.name,e.en,e.where,e.threat,e.tactics?.join(' '),...e.weak,...e.resist,...(e.nulls||[]),...(e.repel||[]),...(e.drain||[])].join(' ').toLowerCase().includes(q)));
  if(enemyHideDone)rows=rows.filter(e=>!beaten.has(e.id));
  rows.sort((a,b)=>{const x=enemySortKey(a),y=enemySortKey(b);return x[0]-y[0]||x[1]-y[1]||a.name.localeCompare(b.name,'zh')});
  const total=enemies.length,doneCount=enemies.filter(e=>beaten.has(e.id)).length;
  const nav=[['全部','全部暗影',total],...enemyGroups.map(g=>[g.id,g.name,enemies.filter(e=>e.group===g.id).length])];
  const weakList=[...elementOrder,'斩击','打击','贯通'].map(x=>[x,x+'弱点']);
  const weakChips=[['','全部弱点'],...weakList,['无','无弱点']].map(([v,label])=>`<button class="chip ${v===enemyWeak?'on':''}" data-enemy-weak="${esc(v)}" aria-pressed="${v===enemyWeak}">${esc(label)}</button>`).join('');
  const table=rows.length?`<div class="collect-scroll"><table class="collect-table enemy-table"><thead><tr><th>击破</th><th>楼层 / 日期</th><th>暗影 / 出处</th><th>弱点</th><th>抗性 / 无效</th><th>要留意</th><th>打法速查</th></tr></thead><tbody>${rows.map(e=>{
    const got=beaten.has(e.id);
    const guards=[...e.resist.map(x=>['耐性',x]),...(e.nulls||[]).map(x=>['无效',x]),...(e.repel||[]).map(x=>['反射',x]),...(e.drain||[]).map(x=>['吸收',x])];
    return `<tr class="${got?'got':''}"><td><button class="row-check ${got?'on':''}" data-enemy-toggle="${esc(e.id)}" aria-label="${got?'取消击破':'标记已击破'}：${esc(e.name)}" aria-pressed="${got}">${got?'✓':''}</button></td>
      <td class="enemy-floor">${esc(enemyFloor(e))}</td>
      <td><button class="enemy-name" data-enemy="${esc(e.id)}"><b>${esc(e.name)}</b><small>${esc(e.en)} · ${lv(e)}</small></button><div class="collect-kind"><span class="enemy-where">${esc(e.where)}</span><button class="inline-link" data-enemy="${esc(e.id)}">详情 ›</button></div></td>
      <td><div class="aff-list">${affTags(e.weak,'weak')}</div></td>
      <td><div class="aff-list">${guards.length?guards.map(([k,v])=>`<span class="aff guard" title="${esc(k)}">${esc(v)}<i>${esc(k[0])}</i></span>`).join(''):'<span class="aff none">—</span>'}</div></td>
      <td><span class="enemy-threat">${esc(e.threat||'按机制处理')}</span></td>
      <td><div class="enemy-tactic">${esc((e.tactics||[])[0]||'点开详情查看打法。')}</div><button class="inline-link enemy-more" data-enemy="${esc(e.id)}">完整打法 ›</button></td></tr>`;
  }).join('')}</tbody></table></div>`:empty('没有匹配的暗影，换个弱点或更短的关键词试试。');
  const group=enemyGroups.find(g=>g.id===enemyGroup);
  return `<div class="page">${title('SHADOW COMPENDIUM','暗影图鉴',`按弱点、抗性与打法速查 ${total} 个重点暗影；每日安排里的满月与守卫 BOSS 可直接跳到这里。`)}
  <div class="compendium"><div class="com-head"><div><div class="section-tag">WEAKNESS / FIELD GUIDE</div><h3>弱点与打法速查</h3></div><span class="progress-count">${doneCount} / ${total}</span></div><div class="track"><div style="width:${total?100*doneCount/total:0}%"></div></div><small>勾选「击破」会保存进度；列表按楼层 / 日期排序，属性按火 / 冰 / 电 / 风 / 光 / 暗显示，物理单独列出。</small></div>
  <div class="workspace">${sideNav(nav,enemyGroup,'enemies')}<section class="sheet">
    <header class="chapter-brief"><small>${esc(group?group.name:'全部暗影')} · ${rows.length} 条</small><h2>${esc(group?group.name:'先看弱点，再决定谁上场')}</h2><p>${esc(group?group.desc:'点任意暗影查看完整属性、打法与对应日程；覆盖满月 BOSS、守卫、蒙纳多强敌与金手 / 精英怪。')}</p></header>
    <div class="chips" role="group" aria-label="按弱点筛选">${weakChips}</div>
    <div class="collect-tools"><input id="enemy-q" type="search" placeholder="搜索暗影、弱点、地点或打法…" value="${esc(enemyTerm)}" aria-label="搜索暗影"><label class="checkline"><input type="checkbox" id="enemy-undone" ${enemyHideDone?'checked':''}> 只看未击破</label></div>
    ${table}
    <div class="source-note">属性与弱点交叉核对：<div class="guide-sources">${allSources().map(([label,url])=>`<a class="external" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div></div>
  </section></div></div>`;
}
function personaPage(){
  const q=personaTerm.trim().toLowerCase();
  const ai=p=>arcanaOrder.indexOf(p.arcana);
  const sourceOf=p=>p.fusion[0]==='需对应联动 DLC'?'dlc':p.fusion[0].startsWith('无法普通合成')?'story':'fusable';
  const tierOk=p=>personaTier==='all'||(personaTier==='1-30'&&p.level<=30)||(personaTier==='31-60'&&p.level>=31&&p.level<=60)||(personaTier==='61-90'&&p.level>=61&&p.level<=90)||(personaTier==='91+'&&p.level>=91);
  const rows=personas.filter(p=>(!personaArcana||p.arcana===personaArcana)&&tierOk(p)&&(personaSource==='all'||sourceOf(p)===personaSource)&&(!q||[p.name,p.arcana,p.trait,p.skills.join(' '),p.note].join(' ').toLowerCase().includes(q)));
  if(personaSort==='level')rows.sort((a,b)=>a.level-b.level||ai(a)-ai(b));
  else if(personaSort==='level-desc')rows.sort((a,b)=>b.level-a.level||ai(a)-ai(b));
  else if(personaSort==='name')rows.sort((a,b)=>a.name.localeCompare(b.name,'zh'));
  else rows.sort((a,b)=>ai(a)-ai(b)||a.level-b.level);
  const aId=compareA||personas[0]?.id||'',bId=compareB||personas[1]?.id||'';
  const a=byPersona.get(aId),b=byPersona.get(bId);
  const options=personas.map(p=>`<option value="${p.id}" ${p.id===aId?'selected':''}>${esc(p.name)} · ${esc(p.arcana)}</option>`).join('');
  const options2=personas.map(p=>`<option value="${p.id}" ${p.id===bId?'selected':''}>${esc(p.name)} · ${esc(p.arcana)}</option>`).join('');
  const sel=(id,label,opts,cur)=>`<label class="checkline">${label}<select id="${id}" aria-label="${label}" style="background:#0c1428;border:1px solid var(--edge);border-radius:6px;padding:6px 8px;color:var(--ink)">${opts.map(([v,t])=>`<option value="${v}" ${cur===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
  const tools=`<div class="collect-tools" style="margin-bottom:14px">${sel('persona-sort','排序',[['arcana','Arcana → 等级'],['level','等级从低到高'],['level-desc','等级从高到低'],['name','名称']],personaSort)}${sel('persona-tier','等级',[['all','全部等级'],['1-30','Lv.1–30'],['31-60','Lv.31–60'],['61-90','Lv.61–90'],['91+','Lv.91+']],personaTier)}${sel('persona-source','获取',[['all','全部方式'],['fusable','可合成'],['story','剧情/队伍'],['dlc','联动 DLC']],personaSource)}</div>`;
  return `<div class="page">${title('COMPENDIUM / PERSONA','人格面具','按 Arcana、等级与获取方式查找面具，选择两体对比技能与合成配方（配方为参考路径）。')}<div class="sheet">
    <div class="search" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px"><input id="persona-q" type="search" value="${esc(personaTerm)}" placeholder="搜索面具名、技能或起手技能…" style="flex:1;min-width:220px;background:#0c1428;border:1px solid var(--edge);border-radius:6px;padding:9px 12px"><button class="btn" data-persona-search>搜索</button></div>
    <div class="chips" style="margin-bottom:8px"><button class="chip ${!personaArcana?'on':''}" data-arcana="">全部 Arcana</button>${arcanaOrder.map(x=>`<button class="chip ${x===personaArcana?'on':''}" data-arcana="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    ${tools}
    ${compendiumBox()}
    <div class="compare-picks"><select id="cmp-a" aria-label="选择第一个面具">${options}</select><select id="cmp-b" aria-label="选择第二个面具">${options2}</select></div>
    <button class="btn primary" data-do-compare>对比这两体</button>
    ${compareA&&compareB&&a&&b?(a.id===b.id?`<p class="compare-hint">两边选的是同一体，换一个再对比。</p>`:`<div class="compare-scroll" style="margin-top:16px">${compareTable(a,b)}</div>`):''}
    <div style="margin-top:20px"><div class="section-head"><div><div class="section-tag">${rows.length} 条记录</div><h2 style="font-size:18px">面具图鉴</h2></div><div class="chips"><button class="chip ${!personaOwnedOnly?'on':''}" data-persona-owned="all" aria-pressed="${!personaOwnedOnly}">全部</button><button class="chip ${personaOwnedOnly?'on':''}" data-persona-owned="locked" aria-pressed="${personaOwnedOnly}">只看未登记</button></div></div><div class="persona-grid">${rows.filter(p=>!personaOwnedOnly||!collected.has(p.id)).map(personaCard).join('')||empty('没有匹配的面具，试试放宽等级或获取方式筛选。')}</div></div>
  </div></div>`;
}
function compendiumBox(){
  const total=personas.length,own=personas.filter(p=>collected.has(p.id)).length;
  const pct=total?Math.round(100*own/total):0;
  const byArcana=arcanaOrder.filter(a=>personas.some(p=>p.arcana===a)).map(a=>{
    const all=personas.filter(p=>p.arcana===a),got=all.filter(p=>collected.has(p.id)).length;
    return `<span class="arcana-stat ${got===all.length?'full':''}">${esc(a)} ${got}/${all.length}</span>`;
  }).join('');
  return `<div class="compendium"><div class="pro-head"><strong>${icon('mask')} 人格全书完成度</strong><span class="progress-count">${own} / ${total}（${pct}%）</span></div>
    <div class="track"><div style="width:${pct}%"></div></div>
    <div class="arcana-stats">${byArcana}</div>
    <small>${pct>=30?'全书达成 30%：可享受召唤折扣并解锁特性。':'全书达到 30% 后可解锁特性并享受召唤折扣。'} 勾选卡片左上角即可登记已收集。</small></div>`;
}

const unlocked=()=>missions.filter(m=>!done.has(m.id)&&m.requires.length>0&&m.requires.every(id=>done.has(id))&&!(m.cutoff&&done.has(m.cutoff)));
function progressStats(){
  const personaOwned=personas.filter(p=>collected.has(p.id)).length;
  const items=[
    ['任务',done.size,missions.length,'chapters','book'],
    ['社群',progress.read('confidant').size,confidants.length,'confidants','users'],
    ['委托',progress.read('request').size,requests.length,'requests','list'],
    ['每日安排',progress.read('day').size,planDays.length,'plan','clock'],
    ['暗影',defeated.size,enemies.length,'enemies','pin'],
    ['面具',personaOwned,personas.length,'personas','mask']
  ];
  return `<div class="progress-stats">${items.map(([label,cur,total,tab,i])=>`<a class="ps-card" href="#${tab}"><span class="ps-ico">${icon(i)}</span><b>${esc(label)}</b><strong>${cur}<i> / ${total}</i></strong><span class="ps-track"><span style="width:${total?Math.round(100*cur/total):0}%"></span></span></a>`).join('')}</div>`;
}
function progressPage(){
  const available=unlocked(),passed=missions.filter(m=>m.cutoff&&done.has(m.cutoff)&&!done.has(m.id)),finished=missions.filter(m=>done.has(m.id));
  const grouped=new Map();for(const m of available){const label=m.requires.map(id=>byId.get(id)?.title||byConf.get(id)?.name||id).join('、');if(!grouped.has(label))grouped.set(label,[]);grouped.get(label).push(m)}
  return `<div class="page">${title('PLAYER / PROGRESS','我的进度','手动记录任务进度，根据已完成的前置事项提示接下来能做的事。')}${progressBox()}${progressStats()}
  <div class="sync-bar"><a class="external" href="#paper">生成我的《满月月报》 ↗</a><small>勾选状态保存在本机并同步到进度数据库。</small><button class="chip" data-sync>${icon('sync')} 立即同步</button></div>
  <div class="blocks spacer"><section class="block"><div class="pro-head"><h2>${icon('flag')} 可跟进的事项</h2><span class="progress-count">${available.length}</span></div>${available.length?[...grouped].map(([label,items])=>`<h3 class="subhead">完成「${esc(label)}」后</h3>${items.map(m=>missionRow(m)).join('')}`).join(''):`<p class="empty">勾选有后续分支的任务后，提醒会出现在这里。比如「加入学生会」。</p><button class="btn" data-detail="m4">查看「加入学生会」</button>`}</section>
  ${passed.length?`<section class="block"><h2 class="warn" style="color:var(--red)">已到截止节点，需核对</h2><p>你已勾选对应的截止任务。尚未勾选的事项请对照实际存档。</p>${passed.map(m=>missionRow(m,'截止参考：'+(byId.get(m.cutoff)?.title||''))).join('')}</section>`:''}
  <section class="block"><h2>${icon('mask')} 人格全书</h2>${compendiumBox()}<div class="persona-grid mini">${personas.filter(p=>collected.has(p.id)).map(p=>`<button class="persona-chip" data-persona="${esc(p.id)}"><span>${esc(p.arcana)}</span><b>${esc(p.name)}</b><small>Lv.${p.level}</small></button>`).join('')||empty('还没有登记面具，去「人格面具」页勾选已收集的条目。')}</div><a class="quiet" href="#personas">前往人格面具图鉴 ↗</a></section>
  <section class="block"><h2>${icon('pin')} 暗影图鉴</h2><p class="subhead">已击破 ${enemies.filter(e=>defeated.has(e.id)).length} / ${enemies.length} 个重点暗影</p><div class="track"><div style="width:${enemies.length?100*enemies.filter(e=>defeated.has(e.id)).length/enemies.length:0}%"></div></div><a class="quiet" href="#enemies">查看弱点与 BOSS 打法 ↗</a></section>
  <section class="block"><h2>已完成事项</h2>${finished.map(m=>missionRow(m,chapterName(m.chapter))).join('')||empty('还没有完成记录。可以在章节攻略中勾选任务。')}</section></div></div>`;
}
function feedPage(){return `<div class="page">${title('EDITORIAL / LIVE DESK','攻略与资讯','热门取自随站精选，最新攻略与资讯按来源列表排列。')}<div class="sheet"><div class="listbar">${feedControls()}<button class="btn" data-refresh ${fetching?'disabled':''}>${icon('sync')} ${fetching?'更新中':'检查更新'}</button></div><div class="news-grid">${feedRows(100)}</div>${feedStamp()}<p class="source-note" style="color:var(--muted);font-size:12px;margin-top:12px">页面打开期间每五分钟检查一次来源。来源暂不可达时保留最近一次采集内容。</p></div></div>`}

function render(){
  const {tab,param}=route();
  if(tab==='requests')requestChapter=(param&&requests.some(r=>r.chapter===param))?param:'全部';
  if(tab==='plan')planMonth=(param&&planMonths.some(m=>m.id===param))?param:'全部';
  if(tab==='enemies'||tab==='map')enemyGroup=(param&&enemyGroups.some(g=>g.id===param))?param:'全部';
  if(tab==='confidants')confGroup=(param&&confGroups.some(g=>g.id===param))?param:'全部';
  document.querySelectorAll('nav a').forEach(a=>{const active=a.hash==='#'+tab;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=pageInfo[tab]+' · P3R 影时间手册';
  app.innerHTML=tab==='paper'?moonPost({sample:param==='sample',marks:progress.records(),missions,chapters,topics}):
    tab==='chapters'?chapterPage(param):
    tab==='lists'?playPage(param):
    tab==='confidants'?confidantsPage():
    tab==='requests'?requestsPage():
    tab==='plan'?planPage():
    tab==='personas'?personaPage():
    tab==='progress'?progressPage():
    tab==='feed'?feedPage():
    (tab==='enemies'||tab==='map')?enemyPage():home();
  if(tab==='personas'){
    const q=$('persona-q');if(q){q.oninput=()=>{personaTerm=q.value;const pos=q.selectionStart;render();const next=$('persona-q');if(next){next.focus();next.setSelectionRange(pos,pos)}}}
    const a=$('cmp-a'),b=$('cmp-b');if(a)a.onchange=()=>{compareA=a.value};if(b)b.onchange=()=>{compareB=b.value};
    const s=$('persona-sort'),t=$('persona-tier'),f=$('persona-source');
    if(s)s.onchange=()=>{personaSort=s.value;render()};
    if(t)t.onchange=()=>{personaTier=t.value;render()};
    if(f)f.onchange=()=>{personaSource=f.value;render()};
  }
  if(tab==='requests'){
    const rq=$('request-q');if(rq)rq.oninput=()=>{requestTerm=rq.value;const pos=rq.selectionStart;render();const next=$('request-q');if(next){next.focus();next.setSelectionRange(pos,pos)}};
  }
  if(tab==='plan'){
    const pq=$('plan-q');if(pq)pq.oninput=()=>{planTerm=pq.value;const pos=pq.selectionStart;render();const next=$('plan-q');if(next){next.focus();next.setSelectionRange(pos,pos)}};
  }
  if(tab==='enemies'||tab==='map'){
    const eq=$('enemy-q');if(eq)eq.oninput=()=>{enemyTerm=eq.value;const pos=eq.selectionStart;render();const next=$('enemy-q');if(next){next.focus();next.setSelectionRange(pos,pos)}};
    const eu=$('enemy-undone');if(eu)eu.onchange=()=>{enemyHideDone=eu.checked;render()};
  }
  if(tab==='confidants'){
    const cq=$('conf-q');if(cq)cq.oninput=()=>{confTerm=cq.value;const pos=cq.selectionStart;render();const next=$('conf-q');if(next){next.focus();next.setSelectionRange(pos,pos)}};
  }
}

function stepsList(steps){return `<ol class="guide-steps">${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`}
function sourceLinks(links){return links.map(([label,url])=>`<a class="external" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}
function openMission(id){
  const m=byId.get(id);if(!m)return;
  if(search.open)search.close();
  const next=missions.filter(x=>x.requires.includes(id));
  const group=(s,ids)=>ids.length?`<h3 class="subhead">${s}</h3><div class="chips">${ids.map(k=>`<button class="chip" data-detail="${esc(k)}">${esc(byId.get(k)?.title||byConf.get(k)?.name||k)}</button>`).join('')}</div>`:'';
  $('detail-inner').innerHTML=`<div class="dialog-top"><span class="section-tag">${esc(chapterName(m.chapter))} / ${esc(m.type)}</span><button data-close aria-label="关闭">×</button></div><h2>${esc(m.title)}</h2><p class="dialog-info">${esc(m.character)} ${risk(m)?' · 留意时限':''}</p><p>${esc(m.note)}</p><h3 class="subhead">怎么完成</h3>${stepsList(m.steps)}${group('前置事项',m.requires)}${group('关联事项',next.map(v=>v.id))}${m.cutoff?group('时限参考',[m.cutoff]):''}<div class="actions"><button class="btn primary" data-toggle="${esc(id)}">${icon('tick')} ${done.has(id)?'取消完成':'标记完成'}</button><a class="external" href="${esc(m.url)}" target="_blank" rel="noopener">查看攻略出处 ↗</a></div>`;
  detail.dataset.id=id;if(!detail.open)detail.showModal();detail.scrollTop=0;
}
function confidantDays(c){
  const name=String(c.name||'').replace(/（.*?）/g,'');
  return planDays.filter(d=>{
    const text=[...(d.day||[]),...(d.evening||[])].join(' ');
    return rankFromText(c.arcana,text).length>0||text.includes(c.arcana)||(name&&text.includes(name));
  });
}
function confidantHighlights(c){
  const data=dialogueData[c.arcana];if(!data)return [];
  const out=[];
  for(const [rank,v] of Object.entries(data.ranks)){
    const num=Number(rank);
    if(v.note)out.push({rank:num,text:v.note});
    if(v.paths?.length>1)out.push({rank:num,text:`出现${v.paths.map(p=>p.name).join(' / ')}分支，按目标路线选择。`});
  }
  const seen=new Set();
  return out.filter(x=>{if(seen.has(x.text))return false;seen.add(x.text);return true});
}
const confGroups=[
  {id:'team',name:'队伍与剧情',ids:['c00','c02','c03','c06','c13','c20','c21'],desc:'随主线推进的核心成员与关键剧情社群；愚者、死神、审判完全自动升级，不需要好感点数。'},
  {id:'school',name:'校园学生',ids:['c01','c04','c07','c08','c10','c11'],desc:'月光馆学园的同学，多数要先加入社团或学生会，部分带属性门槛与前置对话。'},
  {id:'town',name:'城镇与夜晚',ids:['c05','c09','c12','c14','c15','c16','c17','c18','c19'],desc:'旧书店、神社、商店街与夜晚街头的关系，常带礼物前置、属性门槛或日期限制。'}
];
const confFilters=[['全部','全部社群'],['romance','恋爱线可选'],['auto','自动升级'],['locked','未解锁'],['done','已解锁']];
function confRanks(arcana){return Object.keys(dialogueData[arcana]?.ranks||{}).map(Number).sort((a,b)=>a-b)}
function confRomanceRanks(arcana){const d=dialogueData[arcana];return confRanks(arcana).filter(r=>d?.ranks[r]?.paths?.some(p=>/恋爱/.test(p.name)))}
function confCard(c){
  const checked=progress.read('confidant').has(c.id);
  const data=dialogueData[c.arcana],ranks=confRanks(c.arcana);
  const romance=confRomanceRanks(c.arcana);
  const auto=ranks.filter(r=>data?.ranks[r]?.auto).length;
  const pts=rankPoints[c.arcana]?totalPoints(c.arcana):0;
  const maxRank=ranks.length?ranks[ranks.length-1]:0;
  const badges=[
    romance.length?`<span class="conf-badge romance">恋爱线 R${romance.join(' / ')}</span>`:'',
    !ranks.length?'<span class="conf-badge auto">随剧情自动</span>':auto===ranks.length?'<span class="conf-badge auto">全程自动升级</span>':auto?`<span class="conf-badge auto">${auto} 级自动</span>`:'',
    pts?`<span class="conf-badge pts">满级约 ${pts} 点</span>`:'<span class="conf-badge pts">无需好感点数</span>'
  ].filter(Boolean).join('');
  return `<article class="conf-card${checked?' on':''}">
    <div class="conf-card-top"><button class="conf-name" data-detail="${esc(c.id)}"><span class="conf-arcana">${esc(c.arcana)}</span><b>${esc(c.name)}</b></button><button class="row-check ${checked?'on':''}" data-conf-toggle="${esc(c.id)}" aria-pressed="${checked}" aria-label="${checked?'取消解锁标记':'标记已解锁'}：${esc(c.name)}">${checked?'✓':''}</button></div>
    <div class="conf-meta"><span><i>解锁</i>${esc(c.date||'—')}</span><span><i>地点</i>${esc(c.location||'—')}</span><span><i>时段</i>${esc(c.days||'—')}</span></div>
    <p class="conf-req"><i>前置</i>${esc(c.requires||'—')}</p>
    <div class="conf-badges">${badges}</div>
    <div class="conf-card-foot"><span>${!ranks.length?'剧情自动推进':auto===ranks.length?`RANK ${maxRank} · 全程自动`:`RANK ${maxRank} · ${ranks.length} 级`}</span><button class="inline-link" data-detail="${esc(c.id)}">好感需求与选项 ›</button></div>
  </article>`;
}
function confidantsPage(){
  const marked=progress.read('confidant');
  const group=confGroups.find(g=>g.id===confGroup);
  const q=confTerm.trim().toLowerCase();
  const unlockCount=confidants.filter(c=>marked.has(c.id)).length;
  const rows=confidants.filter(c=>{
    if(group&&!group.ids.includes(c.id))return false;
    if(confFilter==='romance'&&!confRomanceRanks(c.arcana).length)return false;
    if(confFilter==='auto'){const ranks=confRanks(c.arcana);if(!ranks.length||ranks.some(r=>!dialogueData[c.arcana]?.ranks[r]?.auto))return false}
    if(confFilter==='locked'&&marked.has(c.id))return false;
    if(confFilter==='done'&&!marked.has(c.id))return false;
    if(!q)return true;
    return [c.name,c.arcana,c.date,c.location,c.days,c.requires].join(' ').toLowerCase().includes(q);
  });
  const nav=[['全部','全部社群',confidants.length],...confGroups.map(g=>[g.id,g.name,confidants.filter(c=>g.ids.includes(c.id)).length])];
  return `<div class="page">${title('SOCIAL / CONFIDANTS','社群',`${confidants.length} 条社群线的解锁日期、前置条件、每级好感需求与推荐对话选项；勾选解锁状态后可在「我的进度」查看。`)}
  <div class="workspace">${sideNav(nav,confGroup,'confidants')}<section class="sheet">
    <header class="chapter-brief"><small>${esc(group?group.name:'全部社群')} · ${rows.length} 条${confFilter==='全部'?'':' · 已筛选'}</small><h2>${esc(group?group.name:'先看解锁条件，再排进日程')}</h2><p>${esc(group?group.desc:'每条社群线点开都有逐级好感点数、每轮最佳答案与恋爱 / 友情分支；每日安排里也会同步显示短板需求。')}</p><div class="chips"><a class="chip" href="#lists/social">社群解锁步骤清单 ›</a><a class="chip" href="#plan">到每日安排排期 ›</a></div></header>
    <div class="conf-progress"><div class="pro-head"><strong>${icon('users')} 已解锁 ${unlockCount} / ${confidants.length}</strong><span class="progress-count">${confidants.length?Math.round(100*unlockCount/confidants.length):0}%</span></div><div class="track"><div style="width:${confidants.length?100*unlockCount/confidants.length:0}%"></div></div><small>好感点数：每一级门槛为 15 / 22 / 30 / 40 / 55 点，单次对话 +15 / +10 / +5 / 0；同 Arcana 面具 ×1.5。</small></div>
    <div class="collect-tools"><input id="conf-q" type="search" placeholder="搜索社群名、Arcana、地点或前置条件…" value="${esc(confTerm)}" aria-label="搜索社群"><div class="filters">${confFilters.map(([v,label])=>`<button class="filter ${confFilter===v?'on':''}" data-conf-filter="${v}" aria-pressed="${confFilter===v}">${label}</button>`).join('')}</div></div>
    <div class="conf-cards">${rows.map(confCard).join('')||empty('没有符合条件的社群，换个关键词或切回「全部社群」。')}</div>
    <div class="source-note">点数与选项出处：<div class="guide-sources">${dialogueSources.map(([label,url])=>`<a class="external" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div></div>
  </section></div></div>`;
}
function openConfidant(id){
  const c=byConf.get(id);if(!c)return;
  if(search.open)search.close();
  const checked=progress.read('confidant').has(id);
  const data=dialogueData[c.arcana];
  const ranks=Object.keys(data?.ranks||{}).map(Number).sort((a,b)=>a-b);
  const choiceBoxes=ranks.map(r=>dialogueChoiceBox(getDialogue(c.arcana,r),false,'conf-rank-'+r)).join('');
  const highlights=confidantHighlights(c);
  const related=confidantDays(c);
  const own=personas.filter(p=>p.arcana===c.arcana);
  const autoCount=ranks.filter(r=>data?.ranks[r]?.auto).length;
  const romanceRanks=ranks.filter(r=>data?.ranks[r]?.paths?.some(p=>/恋爱/.test(p.name)));
  const rankKind=r=>{const e=data?.ranks[r];if(!e)return'—';if(e.auto)return'自动';if(e.paths)return`分支 ${e.paths.length}`;if(e.choices)return`${e.choices.length} 选项`;return'—'};
  const info=[['解锁日期',c.date],['常驻地点',c.location],['出现时段',c.days],['解锁条件',c.requires],['携带面具',data?.persona||'随剧情推进'],['选项规模',ranks.length?`${ranks.length} 个 RANK · ${autoCount} 个自动升级`:'剧情自动'],['恋爱线',romanceRanks.length?`RANK ${romanceRanks.join(' / ')} 可选`:'无']];
  $('detail-inner').innerHTML=`<div class="dialog-top"><span class="section-tag">CONFIDANT / ${esc(c.arcana)}</span><button data-close aria-label="关闭">×</button></div><h2>${esc(c.name)}</h2><p class="dialog-info">${checked?'已标记解锁 · ':''}Arcana ${esc(c.arcana)} · 推荐选项覆盖 RANK ${ranks.length?ranks[0]+'—'+ranks[ranks.length-1]:'剧情自动'}</p>
  <h3 class="subhead">基本信息</h3><div class="conf-grid">${info.map(([k,v])=>`<div><span>${esc(k)}</span><b>${esc(v||'—')}</b></div>`).join('')}</div>
  ${confPointsBlock(c.arcana,ranks)}
  <h3 class="subhead">解锁与升级步骤</h3>${stepsList(c.steps||[])}
  ${highlights.length?`<h3 class="subhead">关键分支与提示</h3><ul class="conf-highlights">${highlights.map(h=>`<li><b>RANK ${h.rank}</b> ${esc(h.text.replace(/^RANK\s*\d+\s*/i,''))}</li>`).join('')}</ul>`:''}
  ${own.length?`<h3 class="subhead">同 Arcana 人格面具（${own.length}）</h3><div class="chips">${own.map(p=>`<button class="chip" data-persona="${esc(p.id)}">${esc(p.name)} · Lv.${p.level} ›</button>`).join('')}</div>`:''}
  ${related.length?`<h3 class="subhead">关联日程（${related.length} 天）</h3><div class="chips">${related.slice(0,40).map(d=>`<button class="chip" data-go-day="${esc(d.d)}">${esc(d.month)}月 ${esc(d.d)} ›</button>`).join('')}</div>${related.length>40?`<p style="color:var(--muted);font-size:12px;margin-top:6px">仅显示前 40 天，可到每日安排按 Arcana 搜索完整日期。</p>`:''}`:''}
  <h3 class="subhead">推荐对话选项 · RANK 1—10</h3><div class="conf-rank-index">${ranks.map(r=>`<button class="chip" data-conf-rank="${r}">R${r}</button>`).join('')}</div><div class="conf-rank-grid">${ranks.map(r=>`<div><b>R${r}</b><span>${esc(rankKind(r))}</span></div>`).join('')}</div><p style="color:var(--muted);font-size:12px;margin-top:6px">按推荐选项整理，中文为英文攻略选项意译；恋爱线与友情线均已列出，以游戏内中文文本为准。</p><div class="dialogue-list">${choiceBoxes||empty('该社群随剧情自动推进，无关键对话选项。')}</div><div class="source-note">选项出处：<div class="guide-sources">${dialogueSources.map(([label,url])=>`<a class="external" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div></div><div class="actions"><button class="btn primary" data-conf-toggle="${esc(id)}">${icon('tick')} ${checked?'取消解锁标记':'标记已解锁'}</button><a class="external" href="${esc(c.url)}" target="_blank" rel="noopener">查看攻略出处 ↗</a></div>`;
  detail.dataset.id=id;if(!detail.open)detail.showModal();detail.scrollTop=0;
}
function openPersona(id){
  const p=byPersona.get(id);if(!p)return;
  const owned=collected.has(id);
  detail.dataset.persona=id;
  $('detail-inner').innerHTML=`<div class="dialog-top"><span class="section-tag">PERSONA / ${esc(p.arcana)}</span><button data-close aria-label="关闭">×</button></div><h2>${esc(p.name)}</h2><p class="dialog-info">Lv.${p.level} · ${esc(p.trait)}</p><h3 class="subhead">技能</h3><div class="chips">${p.skills.map(s=>`<span class="chip">${esc(s)}</span>`).join('')}</div><h3 class="subhead">合成配方（参考）</h3><p>${esc(p.fusion.join(' / ')||'—')}</p><p style="color:var(--muted);font-size:.86em;margin-top:6px">配方为常见合成路径之一；同名素材与 DLC / 剧情面具以游戏内天鹅绒房间为准。</p><p style="color:var(--muted);margin-top:10px">${esc(p.note)}</p><div class="actions"><button class="chip ${owned?'on':''}" data-persona-toggle="${esc(id)}">${owned?'✓ 已登记全书':'+ 登记已收集'}</button><button class="chip" data-set-compare="${esc(id)}">设为对比 A</button><a class="external" href="https://gamefaqs.gamespot.com/pc/453439-persona-3-reload-episode-aigis-the-answer/faqs/81117/elizabeths-requests" target="_blank" rel="noopener">合成委托清单 ↗</a></div>`;
  if(!detail.open)detail.showModal();detail.scrollTop=0;
}
function openEnemy(id){
  const e=byEnemy.get(id);if(!e)return;
  if(search.open)search.close();
  const got=progress.read('enemy').has(id),group=enemyGroups.find(g=>g.id===e.group);
  const guardRows=[['弱点',e.weak,'weak'],['耐性',e.resist,'guard'],['无效',e.nulls,'guard'],['反射',e.repel,'guard'],['吸收',e.drain,'guard']];
  const affs=guardRows.map(([label,list,cls])=>`<div class="aff-row"><span>${label}</span><div class="aff-list">${affTags(list,cls)}</div></div>`).join('');
  const dayLinks=(e.scheduleDates||[]).map(date=>`<button class="chip" data-go-day="${esc(date)}">${esc(date)} 日程 ›</button>`).join('');
  const [sourceLabel,sourceUrl]=enemySources(e);
  detail.dataset.enemy=id;
  $('detail-inner').innerHTML=`<div class="dialog-top"><span class="section-tag">SHADOW / ${esc(group?.name||'重点敌人')}</span><button data-close aria-label="关闭">×</button></div><h2>${esc(e.name)}</h2><p class="dialog-info">${esc(e.en)} · ${lv(e)} · ${esc(e.where)}</p>
    <p class="enemy-threat-line"><b>要留意：</b>${esc(e.threat||'按机制处理')}</p>
    <h3 class="subhead">属性与抗性</h3><div class="aff-grid">${affs}</div>
    <h3 class="subhead">弱点打法</h3>${stepsList(e.tactics||[])}
    <p class="enemy-team"><b>推荐队伍：</b>${esc(e.team||'按当前队伍灵活调整')}</p>
    ${dayLinks?`<h3 class="subhead">对应每日安排</h3><div class="chips">${dayLinks}</div>`:''}
    <div class="actions"><button class="btn primary" data-enemy-toggle="${esc(id)}">${icon('tick')} ${got?'取消击破':'标记已击破'}</button><a class="external" href="${esc(sourceUrl)}" target="_blank" rel="noopener">${esc(sourceLabel)} ↗</a></div>`;
  if(!detail.open)detail.showModal();detail.scrollTop=0;
}
function toggle(id){
  if(!byId.has(id))return;
  done=readDone();
  if(done.has(id))done.delete(id);else done.add(id);
  try{progress.mark('mission',id,done.has(id))}catch{note('浏览器未能保存进度')}
  render();if(detail.open&&detail.dataset.id===id)openMission(id);
}
function toggleRequest(num){
  const key=String(num);if(!byRequest.has(key))return;
  const marked=progress.read('request');
  const next=!marked.has(key);
  try{progress.mark('request',key,next)}catch{note('浏览器未能保存进度')}
  render();if(detail.open&&detail.dataset.request===key)openRequest(key);
}
function toggleDay(keyId,shift=false){
  const pool=filteredPlanRows();
  const idx=pool.findIndex(d=>d.keyId===keyId);
  if(idx<0)return;
  const marked=progress.read('day');
  const next=!marked.has(keyId);
  let ids=[keyId];
  if(shift&&lastDayKey&&lastDayKey!==keyId){
    const other=pool.findIndex(d=>d.keyId===lastDayKey);
    if(other>=0){const [a,b]=[other,idx].sort((x,y)=>x-y);ids=pool.slice(a,b+1).map(d=>d.keyId)}
  }
  lastDayKey=keyId;
  try{
    progress.markMany('day',ids,next);
    if(ids.length>1)note(`已连续勾选 ${ids.length} 天安排`);
    render();
  }catch{note('浏览器未能保存进度')}
}
function toggleEnemy(id){
  if(!byEnemy.has(id))return;
  const next=!progress.read('enemy').has(id);
  try{progress.mark('enemy',id,next)}catch{note('浏览器未能保存进度')}
  render();if(detail.open&&detail.dataset.enemy===id)openEnemy(id);
}
function togglePersona(id){
  if(!byPersona.has(id))return;
  collected=progress.read('persona');
  const next=!collected.has(id);
  try{progress.mark('persona',id,next);collected=progress.read('persona')}
  catch{note('浏览器未能保存进度')}
  render();if(detail.open&&detail.dataset.persona===id)openPersona(id);
}

function results(){
  const q=input.value.trim().toLowerCase();
  if(!q){$('results').innerHTML=empty('输入任务名、社群、面具、暗影弱点或玩法关键词。');return}
  const matched=missions.filter(m=>[m.title,m.note,m.character,chapterName(m.chapter)].join(' ').toLowerCase().includes(q));
  const confMatched=confidants.filter(c=>[c.name,c.arcana,c.requires,c.location,allDialogueText(c.arcana)].join(' ').toLowerCase().includes(q));
  const pMatched=personas.filter(p=>[p.name,p.arcana,p.trait,p.skills.join(' '),p.note].join(' ').toLowerCase().includes(q));
  const enemyMatched=enemies.filter(e=>[e.name,e.en,e.where,e.threat,(e.tactics||[]).join(' '),...e.weak,...e.resist,...(e.nulls||[]),...(e.repel||[]),...(e.drain||[])].join(' ').toLowerCase().includes(q));
  const reqMatched=requests.filter(r=>[String(r.num),'委托'+r.num,r.title,r.reward,r.unlock,r.how].join(' ').toLowerCase().includes(q));
  const dayMatched=planDays.filter(d=>[d.d,d.day?.join(' '),d.evening?.join(' '),d.tags?.join(' '),dialoguesForDay(d).map(dialogueTextOf).join(' ')].join(' ').toLowerCase().includes(q));
  const playMatches=topics.flatMap(t=>t.articles.filter(a=>[t.name,a.title,...a.steps].join(' ').toLowerCase().includes(q)).map(a=>`<button class="result" data-find-play="${a.id}" data-topic="${t.id}">${esc(a.title)} <small>${esc(t.name)}</small></button>`));
  const articles=feed.items.filter(i=>i.title.toLowerCase().includes(q));
  $('results').innerHTML=playMatches.join('')+
    dayMatched.slice(0,12).map(d=>`<button class="result" data-go="plan/${esc(d.month)}">${esc(d.monthTitle)}${esc(d.d)} 日程 <small>${esc((d.day||[])[0]||(d.evening||[])[0]||'每日安排')}</small></button>`).join('')+
    confMatched.slice(0,12).map(c=>`<button class="result" data-detail="${c.id}">${esc(c.name)} <small>社群 · ${esc(c.arcana)}</small></button>`).join('')+
    pMatched.slice(0,12).map(p=>`<button class="result" data-persona="${p.id}">${esc(p.name)} <small>人格面具 · ${esc(p.arcana)}</small></button>`).join('')+
    enemyMatched.slice(0,12).map(e=>`<button class="result" data-enemy="${e.id}">${esc(e.name)} <small>暗影 · 弱点 ${esc(weakText(e))}</small></button>`).join('')+
    reqMatched.slice(0,16).map(r=>`<button class="result" data-request="${r.num}">委托${String(r.num).padStart(3,'0')} · ${esc(r.title)} <small>${esc(chapterName(r.chapter))} · ${r.deadline?'限时':'委托'}</small></button>`).join('')+
    matched.slice(0,24).map(m=>`<button class="result" data-detail="${m.id}">${esc(m.title)} <small>${esc(chapterName(m.chapter))} · ${esc(m.type)}</small></button>`).join('')+
    articles.slice(0,10).map(i=>`<a class="result" target="_blank" rel="noopener" href="${esc(i.url)}">${esc(i.title)} <small>${esc(i.source)}</small></a>`).join('')||empty('没有匹配结果。试试更短的关键词。');
}
let searchMode='web',webController;
const webPrompt=()=>{$('results').innerHTML=empty('输入任务名或想解决的问题，按回车搜索全网攻略。')};
function chooseSearchMode(mode){
  webController?.abort();searchMode=mode;
  for(const key of ['web','local']){const btn=$('mode-'+key);btn.classList.toggle('on',key===mode);btn.setAttribute('aria-pressed',String(key===mode))}
  if(mode==='local')results();else if(input.value.trim())void performSearch();else webPrompt();
  input.focus();
}
function indexedGuideLinks(q,liveUrls){
  const words=Array.from(new Intl.Segmenter('zh',{granularity:'word'}).segment(q.toLowerCase())).filter(x=>x.isWordLike&&x.segment.length>=2&&!['攻略','怎么','哪些','p3r','persona','reload','如何'].includes(x.segment)).map(x=>x.segment);
  const phrase=q.trim().toLowerCase();if(phrase.length>=2)words.push(phrase);
  if(!words.length)return '';
  const picks=new Map();
  const add=(label,url,text)=>{
    if(!publicLink(url)||liveUrls.has(url))return;
    const score=words.reduce((sum,w)=>sum+(label.toLowerCase().includes(w)?4:0)+(text.toLowerCase().includes(w)?1:0),0);
    if(score>(picks.get(url)?.score||0))picks.set(url,{label,url,score});
  };
  for(const t of topics)for(const a of t.articles)for(const [label,url] of topicSources(a,byId.get(a.mission)))add(label,url,t.name+' '+a.title);
  for(const m of missions)add(m.title,m.url,chapterName(m.chapter)+' '+m.type+' '+m.note);
  for(const c of confidants)add(c.name+' · '+c.arcana,c.url,c.requires+' '+c.location);
  for(const e of enemies){const [label,url]=enemySources(e);add(e.name+'+'+label,url,[e.name,e.en,e.threat,...e.weak].join(' '))}
  const rows=[...picks.values()].sort((a,b)=>b.score-a.score).slice(0,4);
  return rows.length?`<h3 class="subhead">已收录的站外攻略</h3>${rows.map(x=>`<a class="result" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)} ↗ <small>${esc(new URL(x.url).hostname)}</small></a>`).join('')}`:'';
}
async function performSearch(){
  if(searchMode==='local'){results();return}
  webController?.abort();
  const q=input.value.trim();if(!q){webPrompt();input.focus();return}
  const controller=new AbortController();webController=controller;
  const out=$('results');out.textContent='正在搜索全网攻略…';
  const fallback=query=>`<div class="search-more"><span>继续全网搜索</span><a class="external" href="https://www.baidu.com/s?wd=${encodeURIComponent(query)}" target="_blank" rel="noopener noreferrer">百度 ↗</a><a class="external" href="https://www.bing.com/search?q=${encodeURIComponent(query)}" target="_blank" rel="noopener noreferrer">必应 ↗</a></div>`;
  const degraded=msg=>empty(msg)+`<div class="search-more"><span>站内结果已列在下方</span><button class="chip" data-mode-local>改用站内搜索</button><span class="search-more-sep">或</span></div>`+fallback('Persona 3 Reload '+q);
  const timeout=typeof AbortSignal.timeout==='function'?AbortSignal.timeout(20000):null;
  const signal=(timeout&&typeof AbortSignal.any==='function')?AbortSignal.any([controller.signal,timeout]):controller.signal;
  try{
    const r=await fetch('/api/web-search?q='+encodeURIComponent(q),{signal});
    if(!r.ok)throw Error('HTTP '+r.status);
    const data=await r.json();if(controller.signal.aborted)return;
    const rows=data.items.filter(item=>publicLink(item.url));
    out.innerHTML=(rows.length?`<small class="search-count">${esc(data.provider)} · ${rows.length} 条网页结果</small>`+rows.map(item=>`<a class="result web-hit" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><small>${esc(item.source)}</small><strong>${esc(item.title)} ↗</strong>${item.summary?`<p>${esc(item.summary)}</p>`:''}</a>`).join(''):degraded(data.available?'没有找到相关攻略网页，试试更短的任务名，或改用站内搜索。':'全网搜索接口暂不可用（可能离线或被限流），已为你列出站内结果。'))+indexedGuideLinks(q,new Set(rows.map(r=>r.url)))+(rows.length?fallback('Persona 3 Reload '+q):'');
  }catch(err){
    if(controller.signal.aborted)return;
    const timed=err?.name==='TimeoutError'||(timeout&&timeout.aborted);
    out.innerHTML=degraded(timed?'全网搜索超时（20 秒），已为你列出站内结果。':'全网搜索暂不可用（网络或接口异常），已为你列出站内结果。')+indexedGuideLinks(q,new Set());
  }
}
function openSearch(){if(detail.open)detail.close();if(!search.open)search.showModal();input.value='';chooseSearchMode('web')}
$('search-open').onclick=openSearch;
$('mode-web').onclick=()=>chooseSearchMode('web');$('mode-local').onclick=()=>chooseSearchMode('local');
$('guide-search').onsubmit=e=>{e.preventDefault();void performSearch()};
input.oninput=()=>{if(searchMode==='local')results();else{webController?.abort();webPrompt()}};
search.addEventListener('close',()=>webController?.abort());

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('modeLocal' in d){chooseSearchMode('local');return}
  if('saveMoon' in d){void saveMoonPost(b).catch(()=>note('长图生成失败，请重试。'));return}
  if('sync' in d){void progress.refresh();return}
  if('close' in d){b.closest('dialog').close();return}
  if(d.detail){if(byId.has(d.detail))openMission(d.detail);else if(byConf.has(d.detail))openConfidant(d.detail);return}
  if(d.request){openRequest(d.request);return}
  if('reqToggle' in d){toggleRequest(d.reqToggle);return}
  if('reqLimited' in d){requestLimited=d.reqLimited==='on';render();return}
  if('reqUndone' in d){requestHideDone=!requestHideDone;render();return}
  if('requestSearch' in d){requestTerm=$('request-q')?.value||'';render();return}
  if('dayToggle' in d){toggleDay(d.dayToggle,e.shiftKey);return}
  if('planBatch' in d){batchPlan(d.planBatch);return}
  if('planTag' in d){planTag=d.planTag;render();return}
  if('planKey' in d){planKeyOnly=!planKeyOnly;render();return}
  if('planUndone' in d){planHideDone=!planHideDone;render();return}
  if('planSearch' in d){planTerm=$('plan-q')?.value||'';render();return}
  if('enemyToggle' in d){toggleEnemy(d.enemyToggle);return}
  if('enemyWeak' in d){enemyWeak=d.enemyWeak;render();return}
  if(d.enemy){openEnemy(d.enemy);return}
  if('goDay' in d){
    const date=d.goDay,month=(String(date).match(/^(\d+)/)||[])[1];
    pendingDay=date;if(detail.open)detail.close();
    const target=month?'plan/'+month:'plan';
    if(location.hash.slice(1)!==target)location.hash=target;else{render();scrollToGuide()}
    return;
  }
  if('personaToggle' in d){togglePersona(d.personaToggle);return}
  if('personaOwned' in d){personaOwnedOnly=d.personaOwned==='locked';render();return}
  if(d.persona){if(detail.open)detail.close();openPersona(d.persona);return}
  if('setCompare' in d){compareA=d.setCompare;if(detail.open)detail.close();location.hash='personas';note('已设为对比 A，再到图鉴选择 B 并点击对比。');return}
  if(d.toggle){toggle(d.toggle);return}
  if('confFilter' in d){confFilter=d.confFilter;render();return}
  if('confRank' in d){$('conf-rank-'+d.confRank)?.scrollIntoView({block:'center'});return}
  if('confToggle' in d){
    const marked=progress.read('confidant').has(d.confToggle),next=!marked;
    try{progress.mark('confidant',d.confToggle,next);note(next?'已标记解锁':'已取消解锁标记')}catch{note('浏览器未能保存')}
    render();if(detail.open)openConfidant(d.confToggle);
    return;
  }
  if(d.playCheck){
    const checks=playChecks();checks.has(d.playCheck)?checks.delete(d.playCheck):checks.add(d.playCheck);
    try{progress.mark('guide',d.playCheck,checks.has(d.playCheck));render();app.querySelector(`[data-play-check="${d.playCheck}"]`)?.focus({preventScroll:true})}catch{note('浏览器未能保存勾选')}
    return;
  }
  if(d.findPlay){search.close();const target='lists/'+d.topic+'/'+d.findPlay;if(location.hash.slice(1)===target)scrollToGuide();else location.hash=target;return}
  if(d.social&&networks[d.social]){socialSelected=d.social;updateSocialPanel();if(d.social==='bilibili')void refreshVideos();return}
  if('videoRefresh' in d){void refreshVideos(true);return}
  if('arcana' in d){personaArcana=d.arcana;render();return}
  if('personaSearch' in d){personaTerm=$('persona-q')?.value||'';render();return}
  if('doCompare' in d){
    const a=$('cmp-a')?.value||'',b=$('cmp-b')?.value||'';
    if(a&&b&&a===b){note('请选择两个不同的面具再对比。');return}
    compareA=a;compareB=b;render();return;
  }
  if('go' in d){location.hash=d.go;return}
  if(d.filter){filter=d.filter;render();return}
  if('undone' in d){hideDone=!hideDone;render();return}
  if(d.feed){feedCategory=d.feed;render();return}
  if('refresh' in d){void refreshFeed(true);return}
});
for(const el of [search,detail])el.addEventListener('click',e=>{if(e.target===el){const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}});
window.addEventListener('keydown',e=>{if(e.key==='/'&&!search.open&&!detail.open&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openSearch()}});
function scrollToGuide(){
  const [tab,,article]=location.hash.slice(1).split('/');
  if(tab==='plan'&&pendingDay){
    const el=app.querySelector(`.plan-row[data-day="${pendingDay}"]`);pendingDay='';
    if(el){el.scrollIntoView({block:'start'});return}
  }
  if(tab==='lists'&&article){const el=document.getElementById('guide-'+article);if(el){el.scrollIntoView({block:'start'});return}}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{if(detail.open)detail.close();if(search.open)search.close();filter='全部';hideDone=false;render();scrollToGuide()});
async function refreshFeed(manual=false){
  if(fetching)return;fetching=true;if(manual)render();
  try{
    const r=await fetch('/api/feed',{cache:'no-store',signal:AbortSignal.timeout(25000)});
    if(!r.ok)throw Error();const data=await r.json();if(!Array.isArray(data.items))throw Error();feed=data;
  }catch{feed={...feed,status:feed===feedSnapshot?'snapshot':'cached',partial:true}}
  finally{fetching=false;if(['home','feed'].includes(route().tab))render();if(search.open&&searchMode==='local')results()}
}
render();void progress.refresh();if(route().tab==='lists')scrollToGuide();refreshFeed();refreshVideos();
setInterval(()=>{if(!document.hidden){refreshFeed();refreshVideos()}},600000);
})().catch(()=>{document.getElementById('app').innerHTML='<p class="loading">攻略数据未能载入，请刷新重试。</p>'});
