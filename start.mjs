// Chỉ phục vụ bản sao trên máy cá nhân. Không yêu cầu cài gói npm.
import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname, extname, resolve, sep} from 'node:path';

const root=dirname(fileURLToPath(import.meta.url));
const port=Number(process.argv[2]||8080);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml',
  '.mp3':'audio/mpeg','.pdf':'application/pdf','.zip':'application/zip'};

const server=createServer(async(req,res)=>{
  const finish=code=>{res.writeHead(code);res.end()};
  if(!['GET','HEAD'].includes(req.method))return finish(405);
  try{
    let name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1);
    if(name.endsWith('/')||!name)name+='index.html';
    if(!/^(?:(?:listen|assets|originals|content|downloads)\/[a-zA-Z0-9_.\/-]+|[a-z]+\.(?:html|css|js))$/.test(name))return finish(404);
    const path=resolve(root,name);
    const mime=types[extname(path)];
    if(!mime||!path.startsWith(root+sep)||name.includes('..'))return finish(404);
    const info=await stat(path);
    if(!info.isFile())return finish(404);
    const len=info.size;
    const headers={'Content-Type':mime,'Accept-Ranges':'bytes','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'};
    if(mime==="application/zip")headers["Content-Disposition"]='attachment; filename="Autumn-English-data.zip"';
    let start=0,end=len-1,code=200;
    const range=req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
    if(range&&(range[1]||range[2])){
      if(range[1]){
        start=Number(range[1]);
        if(range[2])end=Math.min(end,Number(range[2]));
      }else start=Math.max(0,len-Number(range[2]));
      if(start>end){res.setHeader('Content-Range','bytes */'+len);return finish(416)}
      code=206;headers['Content-Range']='bytes '+start+'-'+end+'/'+len;
    }
    res.writeHead(code,{...headers,'Content-Length':end-start+1});
    if(req.method==='HEAD')return res.end();
    const stream=createReadStream(path,{start,end});
    stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  }catch{finish(404)}
});
server.on('error',err=>{console.error(err.message);process.exitCode=1});
server.listen(port,'127.0.0.1',()=>console.log('Autumn English  http://127.0.0.1:'+port+'   Ctrl+C de dung'));
