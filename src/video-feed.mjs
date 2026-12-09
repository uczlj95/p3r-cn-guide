import videoSnapshot from './video-feed.json' with { type: 'json' };

// Public Bilibili search endpoint only. No login, no browser bridge, no local Python.
// Top-level identifiers are prefixed (v*) to avoid collisions with feed.mjs in the bundled worker.
const vQueries = [
  {q:'P3R 全流程 攻略', topic:'全流程'},
  {q:'女神异闻录3 Reload 白金 攻略', topic:'白金'},
  {q:'P3R 人格面具 合成', topic:'面具'},
  {q:'P3R 伊丽莎白 委托', topic:'委托'},
  {q:'P3R 社群 MAX 日程', topic:'社群'}
];
const vCacheLifetime = 10 * 60 * 1000;
let vActiveRefresh;
let vNextRefresh = 0;
let vPrevious = videoSnapshot;

function vPlain(value) {
  return String(value || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&(amp|quot|apos|lt|gt|nbsp|#\d+);/g, (all, key) =>
      ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '}[key] || (key[0] === '#' ? String.fromCodePoint(Number(key.slice(1))) : all)))
    .replace(/\s+/g, ' ').trim();
}

function vHttps(raw) {
  if (typeof raw !== 'string' || !raw) return null;
  const value = raw.startsWith('//') ? 'https:' + raw : raw;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) return null;
    if (!/\.(?:hdslb\.com|biliimg\.com|bilibili\.com)$/.test(url.hostname) && !/(^|\.)bilibili\.com$/.test(url.hostname)) return null;
    return url.href;
  } catch { return null; }
}

function vIsP3R(row) {
  const text = vPlain((row.title || '') + ' ' + (row.description || '') + ' ' + (row.tag || ''));
  return /女神异闻录\s*3|persona\s*3\s*(?:reload|r)?|p3r|p3\s*reload|ペルソナ3/i.test(text) &&
         /攻略|全流程|白金|解说|剧情|社群|coop|commu|面具|委托|爬塔|收集|实况|流程|教学/i.test(text);
}

function vRead(json, query) {
  const rows = json?.data?.result;
  if (!Array.isArray(rows)) throw new Error('Unexpected search payload');
  const items = [];
  for (const row of rows) {
    if (row.type !== 'video' || !/^BV[0-9A-Za-z]{10}$/.test(row.bvid || '')) continue;
    const title = vPlain(row.title);
    if (!title || !vIsP3R(row)) continue;
    const secs = String(row.duration || '').split(':').reduce((total, part) => total * 60 + (Number(part) || 0), 0);
    items.push({
      bvid: row.bvid,
      title,
      url: 'https://www.bilibili.com/video/' + row.bvid,
      author: vPlain(row.author).slice(0, 60),
      cover: vHttps(row.pic) || null,
      topic: query.topic,
      description: vPlain(row.description).slice(0, 160),
      play: Number(row.play) || 0,
      favorites: Number(row.favorites) || 0,
      like: Number(row.like) || 0,
      duration: secs,
      pubdate: Number(row.pubdate) ? new Date(row.pubdate * 1000).toISOString().slice(0, 10) : ''
    });
    if (items.length >= 8) break;
  }
  return items;
}

async function vLoad(query) {
  const url = new URL('https://api.bilibili.com/x/web-interface/search/type');
  url.search = new URLSearchParams({search_type:'video', keyword:query.q, page:'1', order:'totalrank'});
  const res = await fetch(url, {
    headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36', Referer:'https://www.bilibili.com/'},
    signal:AbortSignal.timeout(9000)
  });
  if (!res.ok) throw new Error('Bilibili HTTP ' + res.status);
  const json = await res.json();
  if (json.code !== 0) throw new Error('Bilibili code ' + json.code);
  return vRead(json, query);
}

async function vRefresh() {
  const results = await Promise.allSettled(vQueries.map(vLoad));
  const now = new Date().toISOString();
  const byBvid = new Map();
  results.forEach((result, index) => {
    const source = vQueries[index];
    const rows = result.status === 'fulfilled'
      ? result.value
      : videoSnapshot.items.filter(item => (item.sources || [item.topic]).includes(source.topic));
    for (const item of rows) {
      const found = byBvid.get(item.bvid);
      if (!found) byBvid.set(item.bvid, {...item, sources:[item.topic || source.topic]});
      else if (!found.sources.includes(source.topic)) found.sources.push(source.topic);
    }
  });
  const items = [...byBvid.values()].sort((a, b) => (b.play || 0) - (a.play || 0)).slice(0, 30);
  const live = results.every(result => result.status === 'fulfilled');
  const partial = results.some(result => result.status === 'fulfilled');
  vPrevious = {
    items,
    sources: vQueries.map((query, index) => ({name:query.q, ok:results[index].status === 'fulfilled'})),
    fetchedAt: partial ? now : videoSnapshot.fetchedAt,
    status: live ? 'live' : partial ? 'cached' : videoSnapshot.status === 'snapshot' ? 'snapshot' : 'cached',
    partial: partial && !live
  };
  vNextRefresh = Date.now() + (live ? vCacheLifetime : 30_000);
  return vPrevious;
}

export async function getVideos() {
  if (Date.now() < vNextRefresh) {
    return vPrevious.status === 'snapshot' ? vPrevious : {...vPrevious, status:'cached'};
  }
  if (!vActiveRefresh) vActiveRefresh = vRefresh().finally(() => { vActiveRefresh = undefined; });
  return vActiveRefresh;
}
