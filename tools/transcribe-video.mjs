// Optional speech-to-text for a collected Bilibili video (口播稿转写).
// This site does NOT run transcription automatically: it needs a local ffmpeg + Whisper toolchain
// that is not bundled with the guide site. Run this script only when that toolchain is installed.
//
// Usage:
//   node tools/transcribe-video.mjs BV12t421W7QS
//   VIDEO_TRANSCRIBE_PY=/path/to/python.exe node tools/transcribe-video.mjs BV12t421W7QS
//
// Input : tools/transcribe-bili.py  (Whisper CLI wrapper; writes .local/speech-cache/full-<key>.json)
// Output: src/transcripts.json     (indexed by the site's data directory)
//         <transcript records are also kept under .local/speech-cache/ for the running site)
import {access, readFile, writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const key = process.argv[2] || '';
const match = key.match(/^(BV[0-9A-Za-z]{10}|\d{12,24})-p([1-9]\d{0,3})$/);
if (!match) {
  console.error('用法: node tools/transcribe-video.mjs <BV号>-p<分P>，例如 BV12t421W7QS-p1');
  process.exit(1);
}
const videoId = match[1];
const work = process.env.GUIDE_LOCAL_WORK || path.join(root, '.local');
const python = process.env.VIDEO_TRANSCRIBE_PY || path.join(work, 'transcribe-env', 'Scripts', 'python.exe');
const wrapper = path.join(root, 'tools', 'transcribe-bili.py');
const cache = path.join(work, 'speech-cache');
const resultFile = path.join(cache, 'full-' + key + '.json');
const indexFile = path.join(root, 'src', 'transcripts.json');

try {
  await access(wrapper);
  await access(python);
} catch {
  console.error('未检测到本机转写环境：需要 ' + python + '（含 ffmpeg/Whisper）与 tools/transcribe-bili.py。');
  console.error('本机缺 ffmpeg/Whisper 时，口播稿转写为可选项，站点其余功能不受影响。');
  process.exit(2);
}

const code = await new Promise((resolve, reject) => {
  const child = spawn(python, [wrapper, key], {cwd: root, windowsHide: true, stdio: 'inherit',
    env: {...process.env, PYTHONIOENCODING:'utf8', GUIDE_LOCAL_WORK: work}});
  child.once('error', reject);
  child.once('close', resolve);
});
if (code !== 0) {
  console.error('转写进程退出码 ' + code);
  process.exit(code);
}

const record = JSON.parse(await readFile(resultFile, 'utf8'));
let index = {records: []};
try { index = JSON.parse(await readFile(indexFile, 'utf8')); } catch {}
index.records = index.records.filter(r => r.key !== key);
index.records.push({key, url:'https://www.bilibili.com/video/' + videoId, method:record.method || 'Whisper 本机转写',
  duration:record.duration || 0, segments:(record.segments || []).length, transcribedAt:new Date().toISOString()});
await writeFile(indexFile, JSON.stringify(index, null, 2) + '\n');
console.log('已转写并入数据目录:', key, '段落数:', (record.segments || []).length);
