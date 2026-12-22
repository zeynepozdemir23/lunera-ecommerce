import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalogResponse,queryProducts,products} from '../server-api/catalog.ts'
test('136 unique products, 12 categories and 8 brands',()=>{
 assert.equal(products.length,136);assert.equal(new Set(products.map(p=>p.id)).size,136)
 assert.equal(catalogResponse('categories').body.data.length,12)
 assert.equal(catalogResponse('brands').body.data.length,8)
})
test('combined filters, price range, sort and pagination',()=>{
 const result=queryProducts({category:'yuzuk',material:'Altın',min:5000,max:30000,sort:'price-asc',limit:2,page:1})
 assert.equal(result.data.length,2);assert.ok(result.total>=2)
 assert.ok(result.data.every(p=>p.category==='yuzuk'&&p.material==='Altın'&&p.price>=5000&&p.price<=30000))
 assert.ok(result.data[0].price<=result.data[1].price)
 const second=queryProducts({category:'yuzuk',material:'Altın',min:5000,max:30000,sort:'price-asc',limit:2,page:2})
 assert.ok(second.data.every(p=>!result.data.find(x=>x.id===p.id)))
})
test('Turkish search normalization',()=>assert.ok(queryProducts({q:'pirlanta'}).data.every(p=>p.material==='Pırlanta')))
test('valid detail, related, reviews and 404',()=>{
 assert.equal(catalogResponse('products/LUN-0001').status,200)
 assert.equal(catalogResponse('products/LUN-0001/related').body.data.length,4)
 assert.equal(catalogResponse('products/LUN-0001/reviews').body.data.length,1)
 assert.equal(catalogResponse('products/unknown').status,404)
 assert.equal(catalogResponse('missing').status,404)
})
test('all public resource endpoints',()=>{
 for(const path of ['products','categories','categories/yuzuk','brands','brands/aurea','campaigns','campaigns/sezon','banners','search','suggestions','featured','filters','locations','collections','collections/aurora'])assert.equal(catalogResponse(path).status,200,path)
})
test('same-day, sale, collection and gifts',()=>{
 assert.ok(queryProducts({sameDay:'1',sale:'1'}).data.every(p=>p.sameDay&&p.originalPrice>p.price))
 assert.ok(queryProducts({collection:'celeste'}).data.every(p=>p.collection==='celeste'))
 assert.ok(queryProducts({gift:'yeni-yil'}).data.every(p=>p.gift==='yeni-yil'))
})
