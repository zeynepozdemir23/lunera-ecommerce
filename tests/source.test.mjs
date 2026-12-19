import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {parse} from '@vue/compiler-sfc'
import path from 'node:path'
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.name.endsWith('.vue')?[path.join(dir,e.name)]:[])}
test('minimum Atomic Design, pages, templates and Vue SFC syntax',()=>{
 for(const [d,min] of Object.entries({pages:15,layouts:4,'components/atoms':15,'components/molecules':12,'components/organisms':8}))assert.ok(walk(d).length>=min,d)
 for(const f of [...walk('pages'),...walk('components'),...walk('layouts'),'app.vue','error.vue']){
   const result=parse(fs.readFileSync(f,'utf8'),{filename:f})
   assert.equal(result.errors.length,0,f+': '+result.errors.map(e=>e.message).join(', '))
 }
})
test('required menu and support page destinations',async()=>{
 const {footerGroups,accountLinks,categoriesNav,giftLinks}=await import('../utils/navigation.ts')
 const {detailedInfo}=await import('../utils/info.ts')
 const paths=[...footerGroups.flatMap(g=>g.links),...accountLinks]
 for(const [url] of paths){
  if(url.startsWith('/bilgi/'))assert.ok(detailedInfo[url.split('/').at(-1)],url)
  else assert.ok(fs.existsSync('pages'+url+'.vue')||fs.existsSync('pages'+url+'/index.vue'),url)
 }
 assert.equal(categoriesNav.length,12);assert.equal(giftLinks.length,8)
})
