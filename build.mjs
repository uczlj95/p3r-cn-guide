import {topics} from './src/play-guides.js';
import {personas} from './src/persona-data.js';
import {enemies} from './src/enemy-data.js';
import {mkdir, readdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';

const src = new URL('./src/', import.meta.url);
const media = {html:'text/html; charset=utf-8', js:'text/javascript; charset=utf-8', css:'text/css; charset=utf-8', json:'application/json; charset=utf-8', svg:'image/svg+xml', webp:'image/webp', png:'image/png', jpg:'image/jpeg'};
const binaryExt = new Set(['webp','png','jpg']);
const assets = {};
for (const file of await readdir(src)) {
  const ext = path.extname(file).slice(1);
  if (!(ext in media)) continue;
  const bytes = await readFile(new URL(file, src));
  const isBinary = binaryExt.has(ext);
  assets['/'+file] = {type:media[ext], body:bytes.toString(isBinary?'base64':'utf8'), binary:isBinary};
}
assets['/html2canvas.min.js'] = {type:media.js, binary:false, body:await readFile(new URL('./node_modules/html2canvas/dist/html2canvas.min.js',import.meta.url),'utf8')};

const snapshot = JSON.parse(assets['/feed.json'].body);
const videoSnapshot = JSON.parse(assets['/video-feed.json'].body);
const feedSource = (await readFile(new URL('feed.mjs',src),'utf8'))
  .replace(/^import snapshot[^\n]+\n/,'')
  .replace('export async function getFeed','async function getFeed');
const videoFeedSource = (await readFile(new URL('video-feed.mjs',src),'utf8'))
  .replace(/^import videoSnapshot[^\n]+\n/,'')
  .replace('export async function getVideos','async function getVideos');
const webSearchSource = await readFile(new URL('web-search.mjs',src),'utf8');
const progressSource = await readFile(new URL('progress-api.mjs',src),'utf8');
const missionData = JSON.parse(assets['/missions.json'].body);
const requestData = JSON.parse(assets['/requests.json'].body);
const planData = JSON.parse(assets['/daily-plan.json'].body);
const progressKeys = [
  ...missionData.missions.map(m=>'mission/'+m.id),
  ...topics.flatMap(t=>t.articles.map(a=>'guide/'+a.id)),
  ...(missionData.confidants||[]).map(c=>'confidant/'+c.id),
  ...requestData.requests.map(r=>'request/'+r.num),
  ...planData.months.flatMap(m=>m.days.map(d=>'day/'+m.id+'/'+d.d)),
  ...personas.map(p=>'persona/'+p.id),
  ...['raven','marionette','yukiko','satomi','aigis_p'].map(id=>'persona/'+id),
  ...enemies.map(e=>'enemy/'+e.id)
];

const handler = `export default {
  async fetch(request,env={},ctx) {
    const path=new URL(request.url).pathname;
    if(path==='/api/progress')return progressAPI(request,env.PROGRESS_DB,env.authenticatedUserId);
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
    const url=new URL(request.url);
    if(url.pathname==='/api/web-search')return searchGuideWeb(request);
    if(url.pathname==='/api/feed'){
      const data=await getFeed();
      return new Response(request.method==='HEAD'?null:JSON.stringify(data),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
    }
    if(url.pathname==='/api/videos'){
      const data=await getVideos();
      return new Response(request.method==='HEAD'?null:JSON.stringify(data),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
    }
    const asset=assets[url.pathname==='/'?'/index.html':url.pathname];
    if(!asset)return new Response('Not found',{status:404});
    const body=asset.binary?Uint8Array.from(atob(asset.body),c=>c.charCodeAt(0)):asset.body;
    return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':asset.type,'X-Content-Type-Options':'nosniff','Cache-Control':asset.binary?'public, max-age=86400':'no-cache'}});
  }
}`;

await mkdir('dist/server',{recursive:true});
await writeFile('dist/server/index.js',
  'const assets='+JSON.stringify(assets)+';\n'+
  'const snapshot='+JSON.stringify(snapshot)+';\n'+
  'const videoSnapshot='+JSON.stringify(videoSnapshot)+';\n'+
  feedSource+'\n'+videoFeedSource+'\n'+webSearchSource+'\n'+
  'const allowedProgressItems=new Set('+JSON.stringify(progressKeys)+');\n'+
  progressSource+'\n'+handler);
console.log('Built server with '+Object.keys(assets).length+' assets and '+progressKeys.length+' progress keys.');
