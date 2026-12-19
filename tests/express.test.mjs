import {test} from 'node:test'
import assert from 'node:assert/strict'
import {app} from '../server-api/app.ts'
import {once} from 'node:events'
import http from 'node:http'
test('Express HTTP routing, CORS, filters and 404',async()=>{
 const server=app.listen(0,'127.0.0.1');await once(server,'listening');const port=server.address().port
 function get(path){return new Promise((resolve,reject)=>{http.get({host:'127.0.0.1',port,path,headers:{Origin:'http://localhost:3000'}},res=>{let data='';res.on('data',c=>data+=c);res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,json:JSON.parse(data)}))}).on('error',reject)})}
 try{let result=await get('/api/health');assert.equal(result.status,200);assert.equal(result.json.data.status,'ok');assert.equal(result.headers['access-control-allow-origin'],'http://localhost:3000')
 result=await get('/api/products?material=Alt%C4%B1n&limit=2&sort=price-asc');assert.equal(result.status,200);assert.equal(result.json.data.length,2);assert.ok(result.json.data.every(p=>p.material==='Altın'));assert.ok(result.json.data[0].price<=result.json.data[1].price)
 result=await get('/api/products/unknown');assert.equal(result.status,404)}finally{server.close()}
})
