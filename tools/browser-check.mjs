// 真实浏览器回归：纯 Node CDP，不依赖 Playwright/Puppeteer。
//
// 1) 先启动带调试端口的 Chrome：
//    "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new \
//      --remote-debugging-port=9222 --user-data-dir=<临时目录> about:blank
// 2) 启动站点（npm start）。
// 3) node tools/browser-check.mjs
//
// 可用环境变量：BASE_URL（默认 http://127.0.0.1:4288）、CDP_PORT（默认 9222）。
import fs from 'node:fs';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4288';
const CDP = process.env.CDP_PORT || '9222';

const targets = await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json();
let page = targets.find(t => t.type === 'page' && t.url.includes('127.0.0.1'))
        || targets.find(t => t.type === 'page');
if (!page) {
  page = await (await fetch(`http://127.0.0.1:${CDP}/json/new?about:blank`, { method: 'PUT' })).json();
}
if (!page) throw new Error('没有可用的页面 target，请先启动 Chrome。');

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let seq = 0;
const pending = new Map();
ws.onmessage = e => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
const send = (method, params = {}) => new Promise(res => {
  const id = ++seq;
  pending.set(id, res);
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async expression => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
  return r.result?.result?.value;
};

// 关键：CDP 会复用缓存的 CSS，必须禁用缓存并强制刷新，否则样式改动看不到。
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });

const wait = ms => new Promise(r => setTimeout(r, ms));
const issues = [];
const report = [];

async function nav(hash) {
  await send('Page.navigate', { url: `${BASE}/#${hash}` });
  await evaluate(`new Promise(r=>{const t=setInterval(()=>{if(document.querySelector('.sheet')||document.querySelector('.page')){clearInterval(t);r(true)}},50);setTimeout(()=>{clearInterval(t);r(false)},5000)})`);
}
async function viewport(w, h, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await wait(120);
}
const overflow = () => evaluate(`({cw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth})`);

// ---------- 图鉴页：数据与交互 ----------
await nav('personas');
await viewport(1280, 900);
const basic = await evaluate(`(()=>{
  const cards=document.querySelectorAll('.persona-card').length;
  const ids=['persona-sort','persona-tier','persona-source'];
  const has=id=>!!document.getElementById(id);
  const opts=id=>has(id)?[...document.getElementById(id).options].map(o=>o.value):[];
  return {cards,allSelects:ids.every(has),
    sortOpts:opts('persona-sort'),tierOpts:opts('persona-tier'),sourceOpts:opts('persona-source'),
    firstCard:document.querySelector('.persona-card h3')?.textContent,
    lastCard:[...document.querySelectorAll('.persona-card h3')].pop()?.textContent};
})()`);
report.push(['图鉴基础', basic]);
if (basic.cards !== 213) issues.push(`卡片数 ${basic.cards} ≠ 213`);
if (!basic.allSelects) issues.push('排序/等级/获取下拉缺失');
if (basic.firstCard !== '俄耳甫斯') issues.push(`默认排序首卡 ${basic.firstCard}`);

async function pick(id, value) {
  await evaluate(`(()=>{const el=document.getElementById('${id}');el.value='${value}';el.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await wait(150);
  return evaluate(`(()=>({cards:document.querySelectorAll('.persona-card').length,first:document.querySelector('.persona-card h3')?.textContent}))()`);
}
const sortLevel = await pick('persona-sort', 'level');
const sortDesc = await pick('persona-sort', 'level-desc');
const tier91 = await pick('persona-tier', '91+');
await pick('persona-tier', 'all');            // 必须先重置，否则与获取方式筛选叠加
const dlc = await pick('persona-source', 'dlc');
report.push(['等级升序', sortLevel], ['等级降序', sortDesc], ['Lv.91+', tier91], ['联动DLC', dlc]);
if (sortLevel.first !== '俄耳甫斯') issues.push(`等级升序首卡 ${sortLevel.first}`);
if (sortDesc.first !== '俄耳甫斯·改') issues.push(`等级降序首卡 ${sortDesc.first}`);
if (tier91.cards !== 2) issues.push(`Lv.91+ 数量 ${tier91.cards}`);
if (dlc.cards !== 21) issues.push(`联动DLC 数量 ${dlc.cards}`);

// 复位
await evaluate(`(()=>{for(const [id,v] of [['persona-sort','arcana'],['persona-tier','all'],['persona-source','all']]){const el=document.getElementById(id);if(el){el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}))}}})()`);
await wait(150);

// 搜索
await evaluate(`(()=>{const q=document.getElementById('persona-q');q.value='路西法';q.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await wait(150);
const search = await evaluate(`document.querySelectorAll('.persona-card').length`);
report.push(['搜索', { cards: search }]);
if (search < 1 || search > 213) issues.push(`搜索结果异常 ${search}`);
await evaluate(`(()=>{const q=document.getElementById('persona-q');q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await wait(150);

// 详情
await evaluate(`document.querySelector('.persona-main')?.click()`);
await wait(200);
const detail = await evaluate(`(()=>({dialog:!!document.querySelector('dialog[open]')}))()`);
report.push(['详情弹窗', detail]);
if (!detail.dialog) issues.push('详情弹窗未打开');
await evaluate(`document.querySelector('dialog[open]')?.close()`);

// ---------- 多视口横向溢出 ----------
for (const [w, h, mobile] of [[390, 844, true], [768, 1024, false], [1280, 900, false]]) {
  await viewport(w, h, mobile);
  await nav('personas');
  const o = await overflow();
  const cards = await evaluate(`document.querySelectorAll('.persona-card').length`);
  report.push([`视口 ${w}`, { ...o, cards }]);
  if (o.sw > o.cw + 1) issues.push(`${w}px 横向溢出 ${o.sw}>${o.cw}`);
  if (cards !== 213) issues.push(`${w}px 卡片数 ${cards}`);
}

// ---------- 其它路由 ----------
await viewport(1280, 900);
for (const hash of ['progress', 'paper', '']) {
  await nav(hash);
  const o = await evaluate(`({cw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth})`);
  report.push([`路由 #${hash || '(home)'}`, o]);
  if (o.sw > o.cw + 1) issues.push(`路由 #${hash} 横向溢出`);
}

console.log('=== REPORT ===');
for (const [k, v] of report) console.log(k, JSON.stringify(v));
console.log('=== ISSUES ===', issues.length);
issues.forEach(i => console.log(' -', i));
ws.close();
process.exit(issues.length ? 1 : 0);
