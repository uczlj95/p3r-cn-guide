import snapshot from './feed.json' with { type: 'json' };

const queries = [
  {q:'女神异闻录3 Reload 攻略', category:'热门攻略'},
  {q:'Persona 3 Reload 女神异闻录3 资讯', category:'游戏资讯'}
];
const cacheLifetime = 5 * 60 * 1000;
let activeRefresh;
let nextRefresh = 0;
let previous = snapshot;

function plainText(value) {
  return value.replace(/<[^>]*>/g, '').replace(/&(amp|quot|apos|lt|gt|nbsp);/g, (_, key) =>
    ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '}[key] || _))
    .replace(/\s+/g, ' ').trim();
}

function readItems(xml, category) {
  const items = [];
  for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const field = tag => match[1].match(new RegExp('<'+tag+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+tag+'>','i'))?.[1] || '';
    const title = plainText(field('title'));
    const link = plainText(field('link'));
    if (!title || !link.startsWith('https://')) continue;
    const source = plainText(field('source')) || 'Google 新闻';
    items.push({title, url:link, source, category, date:plainText(field('pubDate')).slice(0,16)});
    if (items.length >= 20) break;
  }
  return items;
}

async function load(query) {
  const url = new URL('https://news.google.com/rss/search');
  url.search = new URLSearchParams({q:query.q, hl:'zh-CN', gl:'CN', ceid:'CN:zh-Hans'});
  const response = await fetch(url, {signal:AbortSignal.timeout(8000)});
  if (!response.ok) throw new Error('Source HTTP ' + response.status);
  const xml = await response.text();
  if (!/<rss\b/i.test(xml)) throw new Error('Invalid feed');
  const items = readItems(xml, query.category);
  if (!items.length) throw new Error('Empty feed');
  return items;
}

async function refresh() {
  const results = await Promise.allSettled(queries.map(load));
  const now = new Date().toISOString();
  const items = [];
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') items.push(...result.value);
    else items.push(...snapshot.items.filter(item => (item.categories||[item.category]).includes(queries[index].category)));
  });
  const byUrl = new Map();
  for (const item of items) {
    const found = byUrl.get(item.url);
    if (!found) byUrl.set(item.url, {...item, categories:[item.category]});
    else if (!found.categories.includes(item.category)) found.categories.push(item.category);
  }
  const live = results.every(result => result.status === 'fulfilled');
  const partial = results.some(result => result.status === 'fulfilled');
  previous = {
    items:[...byUrl.values()],
    sources:queries.map((query, index) => ({name:query.q, url:'Google 新闻', ok:results[index].status === 'fulfilled'})),
    fetchedAt:partial ? now : snapshot.fetchedAt,
    status:live ? 'live' : partial ? 'cached' : 'snapshot',
    partial:partial && !live
  };
  nextRefresh = Date.now() + cacheLifetime;
  return previous;
}

export async function getFeed() {
  if (Date.now() < nextRefresh) {
    return previous.status === 'snapshot' ? previous : {...previous, status:'cached'};
  }
  if (!activeRefresh) activeRefresh = refresh().finally(() => { activeRefresh = undefined; });
  return activeRefresh;
}
