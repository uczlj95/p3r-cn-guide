// Refresh the offline snapshot of guide news (src/feed.json).
// Usage: node tools/refresh-feed-snapshot.mjs
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {getFeed} from '../src/feed.mjs';

const data = await getFeed();
const sources = data.sources || [];
const okCount = sources.filter(s => s.ok).length;

// 全部来源失败时 getFeed 会用现有快照补齐，此时写入只会丢条目、改时间戳。
if (!okCount) {
  console.error('所有来源都不可达，快照保持不变。');
  process.exit(1);
}
if (!data.items?.length) {
  console.error('未采到条目，快照保持不变。');
  process.exit(1);
}

const snapshot = {...data, status: 'snapshot'};
const target = fileURLToPath(new URL('../src/feed.json', import.meta.url));
await writeFile(target, JSON.stringify(snapshot, null, 2) + '\n');
console.log('Wrote', snapshot.items.length, 'items to', target);
console.log('sources', sources.map(s => `${s.name}:${s.ok ? 'ok' : 'failed'}`).join(' / '));
