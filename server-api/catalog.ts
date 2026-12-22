import productsJson from './data/products.json'
import categories from './data/categories.json'
import brands from './data/brands.json'
import collections from './data/collections.json'
import campaigns from './data/campaigns.json'
import banners from './data/banners.json'
import locations from './data/locations.json'
import reviews from './data/reviews.json'
import type {Product,ProductFilters,ApiResponse} from '../types'
export const products=productsJson as Product[]
const normalize=(s:string)=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
// Tektaş yüzüklerin ayrı vitrini de var. Yüzük filtrelerinde iki grubu birlikte tara.
function matchesCategory(p:Product, category?:string) {
  return !category || p.category===category || (category==='yuzuk' && p.category==='tektas')
}
export function queryProducts(f:ProductFilters={}):ApiResponse<Product[]> {
  let result=products.filter(p=>
    matchesCategory(p,f.category)&&(!f.design||p.designs.includes(f.design))&&(!f.material||p.material===f.material)&&(!f.brand||p.brand===f.brand)&&(!f.color||p.color===f.color)&&(!f.karat||p.karat===f.karat)&&(!f.collection||p.collection===f.collection)&&(!f.gift||p.gift===f.gift)&&(!f.min||p.price>=Number(f.min))&&(!f.max||p.price<=Number(f.max))&&(!f.sameDay||p.sameDay)&&(!f.sale||p.originalPrice>p.price)&&(!f.q||normalize(f.q).trim().split(/\s+/).every(word=>normalize([p.id,p.name,p.category,p.brand,p.color,p.karat,p.collection,...p.designs].join(' ')).includes(word))))
  if(f.sort==='price-asc')result.sort((a,b)=>a.price-b.price)
  if(f.sort==='price-desc')result.sort((a,b)=>b.price-a.price)
  if(f.sort==='rating')result.sort((a,b)=>b.rating-a.rating)
  if(f.sort==='newest')result.reverse()
  if(f.sort==='discount')result.sort((a,b)=>a.price/a.originalPrice-b.price/b.originalPrice)
  const limit=Math.max(1,Math.min(120,Number(f.limit)||12)),page=Math.max(1,Number(f.page)||1),total=result.length
  return {data:result.slice((page-1)*limit,page*limit),total,page,pages:Math.max(1,Math.ceil(total/limit))}
}
export function catalogResponse(path:string,f:ProductFilters={}):{status:number;body:ApiResponse<unknown>} {
  const [resource,id,sub]=path.split('/').filter(Boolean)
  const ok=(data:unknown)=>({status:200,body:{data}})
  const fail=()=>({status:404,body:{data:null,message:'Kayıt bulunamadı.'}})
  if(resource==='products'&&!id||resource==='search')return {status:200,body:queryProducts(f)}
  if(resource==='products'&&id){
    const p=products.find(x=>x.id===id);if(!p)return fail()
    if(sub==='related')return ok(products.filter(x=>x.category===p.category&&x.id!==id).slice(0,4))
    if(sub==='reviews')return ok(reviews.filter(x=>x.productId===id))
    return ok(p)
  }
  if(resource==='suggestions')return ok(queryProducts({...f,limit:6}).data.map(p=>({id:p.id,name:p.name})))
  if(resource==='featured')return ok(products.filter((_,i)=>i%13===0).slice(0,8))
  if(resource==='filters')return ok({materials:['Altın','Pırlanta','Gümüş'],colors:['Sarı Altın','Beyaz Altın','Rose Altın','Gümüş'],karats:['14 Ayar','18 Ayar','22 Ayar','925 Ayar']})
  if(resource==='locations')return ok(locations.filter(l=>!f.q||normalize(l.city).includes(normalize(f.q))))
  const list=({categories,brands,collections,campaigns,banners} as Record<string,unknown[]>)[resource||'']
  if(list){if(!id)return ok(list);const item=list.find((v)=>typeof v==='object'&&v!==null&&'slug' in v&&v.slug===id);return item?ok(item):fail()}
  return fail()
}
