import net from 'node:net';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';

const root=path.dirname(fileURLToPath(import.meta.url));
process.chdir(root);
process.env.GUIDE_LOCAL_WORK ||= path.join(root,'.local');
process.env.GUIDE_PREVIEW_DB ||= path.join(root,'.local','preview-data','progress.sqlite');

const host=process.env.GUIDE_LAN==='1'?'0.0.0.0':'127.0.0.1';

async function available(port){
  const probe=net.createServer();
  return new Promise((resolve,reject)=>{
    probe.once('error',error=>{
      if(error.code==='EADDRINUSE'||error.code==='EACCES')resolve(false);
      else reject(error);
    });
    probe.listen(port,host,()=>probe.close(()=>resolve(true)));
  });
}
let port=Number(process.env.PORT||4288);
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('PORT must be an integer between 1 and 65535');
while(port<=65535&&!(await available(port)))port++;
if(port>65535)throw new Error('No available port');
process.env.PORT=String(port);
await import('./server.mjs');

const address='http://127.0.0.1:'+port;
console.log('P3R 攻略站首页 '+address+'/');
console.log('P3R 攻略站数据目录 '+address+'/data-directory.html');
if(process.platform==='win32'&&!process.env.GUIDE_NO_BROWSER){
  spawn('explorer.exe',[address+'/'],{windowsHide:true}).unref();
}
