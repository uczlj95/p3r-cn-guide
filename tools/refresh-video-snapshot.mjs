// Refresh the offline snapshot of real Bilibili P3R videos.
// Usage: node tools/refresh-video-snapshot.mjs
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const queries = [
  {q:'P3R 全流程 攻略', topic:'全流程'},
  {q:'女神异闻录3 Reload 白金 攻略', topic:'白金'},
  {q:'P3R 人格面具 合成', topic:'面具'},
  {q:'P3R 伊丽莎白 委托', topic:'委托'},
  {q:'P3R 社群 MAX 日程', topic:'社群'}
];
const plain = value => String(value || '').replace(/<[^>]*>/g, '').replace(/&(amp|quot|apos|lt|gt|nbsp);/g, (_, k) =>
  ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '}[k] || _)).replace(/\s+/g, ' ').trim();
const httpsUrl = raw => {
  if (typeof raw !== 'string' || !raw) return null;
  try { const u = new URL(raw.startsWith('//') ? 'https:' + raw : raw); return u.protocol === 'https:' ? u.href : null; }
  catch { return null; }
};
const isP3R = row => /女神异闻录\s*3|persona\s*3|p3r|p3\s*reload/i.test(plain(row.title + ' ' + row.description + ' ' + row.tag));
const byBvid = new Map();
const sources = [];

for (const query of queries) {
  const url = new URL('https://api.bilibili.com/x/web-interface/search/type');
  url.search = new URLSearchParams({search_type:'video', keyword:query.q, page:'1', order:'totalrank'});
  let ok = false;
  try {
    const res = await fetch(url, {headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36', Referer:'https://www.bilibili.com/'}, signal:AbortSignal.timeout(9000)});
    const json = await res.json();
    if (res.ok && json.code === 0 && Array.isArray(json.data.result)) {
      ok = true;
      let added = 0;
      for (const row of json.data.result) {
        if (row.type !== 'video' || !/^BV[0-9A-Za-z]{10}$/.test(row.bvid || '')) continue;
        const title = plain(row.title);
        if (!title || !isP3R(row)) continue;
        const secs = String(row.duration || '').split(':').reduce((t, p) => t * 60 + (Number(p) || 0), 0);
        const found = byBvid.get(row.bvid);
        if (found) { if (!found.sources.includes(query.topic)) found.sources.push(query.topic); continue; }
        byBvid.set(row.bvid, {
          bvid:row.bvid, title, url:'https://www.bilibili.com/video/'+row.bvid,
          author:plain(row.author).slice(0,60), cover:httpsUrl(row.pic),
          topic:query.topic, sources:[query.topic], description:plain(row.description).slice(0,160),
          play:Number(row.play)||0, favorites:Number(row.favorites)||0, like:Number(row.like)||0,
          duration:secs, pubdate:Number(row.pubdate)?new Date(row.pubdate*1000).toISOString().slice(0,10):''
        });
        if (++added >= 8) break;
      }
    }
  } catch {}
  sources.push({name:query.q, ok});
  console.log(query.q, ok ? 'ok' : 'failed', byBvid.size);
}

if (!byBvid.size) throw new Error('No videos collected; snapshot left unchanged.');
const snapshot = {
  fetchedAt:new Date().toISOString(), status:'snapshot', partial:sources.some(s=>s.ok)&&!sources.every(s=>s.ok),
  sources, items:[...byBvid.values()].sort((a,b)=>b.play-a.play).slice(0,30)
};
const target = fileURLToPath(new URL('../src/video-feed.json', import.meta.url));
await writeFile(target, JSON.stringify(snapshot, null, 2) + '\n');
console.log('Wrote', snapshot.items.length, 'videos to', target);
