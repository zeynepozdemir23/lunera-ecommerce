import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const base=path.resolve('.output/public')
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.name.endsWith('.html')?[path.join(dir,e.name)]:[])
const files=walk(base)
let count=0;const missing=new Set()
for(const file of files){
 const text=fs.readFileSync(file,'utf8')
 for(const match of text.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)){
  count++;const href=match[1].replaceAll('&amp;','&')
  if(!href.startsWith('/')||href.startsWith('//'))continue
  const url=decodeURIComponent(new URL(href,'https://demo.invalid').pathname)
  const target=path.join(base,url)
  if(!(fs.existsSync(target)&&fs.statSync(target).isFile())&&!fs.existsSync(path.join(target,'index.html')))missing.add(url)
 }
}
assert.ok(fs.existsSync(path.join(base,'index.html')),'Ana sayfa üretilmedi')
assert.ok(files.length>=200,'Dinamik sayfalar eksik')
assert.equal(missing.size,0,'Eksik URL: '+[...missing].join(', '))
console.log(files.length+' HTML sayfası, '+count+' bağlantı, 0 çözümlenemeyen dahili hedef.')
