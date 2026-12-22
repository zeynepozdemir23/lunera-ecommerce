import {test} from 'node:test'
import assert from 'node:assert/strict'
import {menus} from '../utils/shopMenu.ts'
import {queryProducts} from '../server-api/catalog.ts'
test('Üst menüde her ürün seçimi en az bir sonuç getirir',()=>{
 assert.equal(menus.length,10)
 for(const menu of menus) assert.ok(menu.groups.length && menu.groups.every(g=>g.links.length),menu.label)
 const empty=[]
 for(const m of menus)for(const l of m.groups.flatMap(g=>g.links)){
  if(!l.to.startsWith('/kategori/'))continue
  const u=new URL(l.to,'http://localhost'),category=u.pathname.split('/').pop()
  if(!queryProducts({category:category==='tumu'||category==='yeni'?undefined:category,...Object.fromEntries(u.searchParams)}).total)empty.push(l.to)
 }
 assert.deepEqual(empty,[])
})
