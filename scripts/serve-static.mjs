import http from 'node:http'
import path from 'node:path'
import fs from 'node:fs'
const root=path.resolve(process.argv[2]||'.output/public')
const port=Number(process.env.PORT||4173)
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp'}
http.createServer((req,res)=>{
 try{
  const url=new URL(req.url||'/','http://localhost')
  if(url.pathname.startsWith('/api/')){res.writeHead(404,{'Content-Type':'application/json'});return res.end(JSON.stringify({message:'Statik demo API; yerel katalog kullanılacak.'}))}
  let file=path.resolve(root,'.'+decodeURIComponent(url.pathname))
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);return res.end('Forbidden')}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html')
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()){
   if(path.extname(file)&&path.extname(file)!=='.html'){res.writeHead(404);return res.end('Not found')}
   file=path.join(root,'200.html')
  }
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'})
  fs.createReadStream(file).pipe(res)
 }catch{res.writeHead(400);res.end('Bad request')}
}).listen(port,'127.0.0.1',()=>console.log('Lunera statik demo: http://localhost:'+port))
