import {catalog} from './tools/catalog.mjs';
import {previewDB} from './tools/preview-db.mjs';
import http from 'node:http';
import {access} from 'node:fs/promises';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
try { await access('dist/server/index.js'); } catch {
  const build=spawn(process.execPath,['build.mjs'],{stdio:'inherit'});
  const [code]=await once(build,'exit');
  if(code!==0)process.exit(code);
}
const {default:worker}=await import('./dist/server/index.js');
const port=Number(process.env.PORT||4288);

http.createServer(async(req,res)=>{
  try {
    if(req.method==='GET'&&req.url==='/api/local-catalog'){
      res.setHeader('Content-Type','application/json; charset=utf-8');
      res.end(JSON.stringify(await catalog()));
      return;
    }
    if(req.url==='/api/progress'){
      const url=new URL('http://'+req.headers.host),origin=url.origin;
      const ip=url.hostname.split('.').map(Number);
      const local=['localhost','127.0.0.1'].includes(url.hostname);
      const privateLAN=ip.length===4&&ip.every(n=>Number.isInteger(n)&&n>=0&&n<=255)&&
        (ip[0]===10||(ip[0]===172&&ip[1]>=16&&ip[1]<=31)||(ip[0]===192&&ip[1]===168));
      if(Number(url.port||80)!==port||(!local&&!privateLAN)||
         (req.method==='POST'&&req.headers.origin&&req.headers.origin!==origin)){
        res.writeHead(403);res.end();return;
      }
      let body='';
      for await(const chunk of req){
        body+=chunk;
        if(body.length>50000){res.writeHead(413);res.end();return}
      }
      const headers={'Content-Type':req.headers['content-type']||''};
      const request=new Request(origin+req.url,{method:req.method,headers,body:req.method==='POST'?body:undefined});
      const result=await worker.fetch(request,{PROGRESS_DB:previewDB,authenticatedUserId:'local-preview'});
      res.writeHead(result.status,Object.fromEntries(result.headers));
      res.end(await result.text());
      return;
    }
    const response=await worker.fetch(new Request(new URL(req.url,'http://127.0.0.1:'+port),{method:req.method}));
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(500);res.end('Request failed');
  }
// }).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
}).listen(port,'0.0.0.0',()=>console.log('http://0.0.0.0:'+port));  //兼容局域网访问
