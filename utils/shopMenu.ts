import type { MenuEntry, MenuLink, ProductFilters, MenuGroup } from '../types'
import { categoriesNav } from './navigation'
import collections from '../server-api/data/collections.json'

const link=(label:string,to:string,photo=1):MenuLink=>({label,to,photo})
const section=(heading:string,links:MenuLink[]):MenuGroup=>({heading,links})
const names:Record<string,string>=Object.fromEntries(categoriesNav.map(c=>[c.slug,c.name]))
export const photoSrc=(id:number)=>'/images/lunera-v2/LUN-'+String(id).padStart(4,'0')+'.webp'
function filtered(label:string,photo:number,filters:ProductFilters){
  const {category='tumu',...query}=filters
  const params=new URLSearchParams(Object.entries(query).filter(([,v])=>!!v).map(([k,v])=>[k,String(v)]))
  return link(label,'/kategori/'+category+(params.size?'?'+params:''),photo)
}
function family(category:string,photo:number,designs:string[],material?:string,group=names[category]||category){
  return section(group,[...(category==="cocuk"?[]:[filtered("Tüm "+group,photo,{category,material})]),
    ...designs.map(design=>filtered(design,photo,{category,material,design}))])
}
const gold=(category:string,photo:number,list:string[])=>family(category,photo,list,'Altın')
const diamond=(category:string,photo:number,list:string[])=>family(category,photo,list,'Pırlanta')
const male=(design:string,photo:number)=>section(design,[filtered('Erkek '+design,photo,{category:'erkek',design}),...['Altın','Gümüş'].map(material=>filtered(material+' Erkek '+design,photo,{category:'erkek',material,design}))])
const same=(material:string)=>section(material,['yuzuk','kolye','kupe','bileklik','bilezik'].map(category=>filtered(material+' '+names[category],material==='Altın'?4:1,{category,sameDay:'1',material})))
const entry=(label:string,to:string,photo:number,groups:MenuGroup[]=[]):MenuEntry=>({...link(label,to,photo),groups})
export const menus:MenuEntry[]=[
 entry('Yılbaşı','/hediye/yeni-yil',17,[
  section('Hediye önerileri',[
   filtered('Yılbaşı kolyeleri',11,{category:'kolye',gift:'yeni-yil'}),
   filtered('Yılbaşı küpeleri',21,{category:'kupe',gift:'yeni-yil'}),
   filtered('Yılbaşı yüzükleri',1,{category:'yuzuk',gift:'yeni-yil'})
  ]),
  section('Bileklik ve bilezik',[
   filtered('Bileklik',36,{category:'bileklik',gift:'yeni-yil'}),
   filtered('Bilezik',41,{category:'bilezik',gift:'yeni-yil'})
  ]),
  section('Kime hediye?',[
   filtered('Erkek',62,{category:'erkek',gift:'yeni-yil'}),
   filtered('Çocuk',73,{category:'cocuk',gift:'yeni-yil'})
  ])
 ]),
 entry('Altın','/kategori/altin',41,[
  gold('bileklik',31,['Zincir','Sade','Tasarım','Kişiselleştirilmiş','Charm','Şahmeran']),
  gold('kolye',11,['Zincir','Sade','Tasarım','Kişiselleştirilmiş','Kolye ucu']),
  gold('kupe',22,['Halka','Sade','Tasarım','Sallantılı','Kıkırdak','Tragus','Helix']),
  gold('yuzuk',4,['Sade','Taşlı','Tasarım','Serçe parmak','Baget']),
  gold('bilezik',41,['Ajda','Sade','Tasarım','Koleksiyon']),
  gold('dugun-seti',101,['Düğün','Mini set']),
  section('Diğer modeller',[filtered('Alyans',81,{category:'alyans',material:'Altın'}),filtered('Halhal',51,{category:'halhal',material:'Altın'}),filtered('22 Ayar',41,{karat:'22 Ayar'}),filtered('15.000 TL altı',23,{material:'Altın',max:15000}),filtered('En beğenilenler',9,{material:'Altın',sort:'rating'})])
 ]),
 entry('Pırlanta','/kategori/pirlanta',1,[
 diamond('yuzuk',1,['Tektaş','Beştaş','Tamtur','Renkli taşlı','Tasarım','Baget']),
 section('Baget',['yuzuk','kolye','kupe','bileklik'].map(category=>filtered('Baget '+names[category],2,{category,design:'Baget',material:'Pırlanta'}))),
 diamond('kolye',12,['Tektaş','Renkli taşlı','Suyolu']),diamond('kupe',28,['Tektaş','Renkli taşlı']),
 diamond('bileklik',34,['Suyolu','Baget']),diamond('bilezik',45,['Taşlı']),
 section('Özel seçkiler',[filtered('Yarımtur alyans',88,{design:'Yarımtur'}),filtered('Elmas',12,{design:'Elmas'}),filtered('Pırlanta set',102,{category:'dugun-seti',material:'Pırlanta'}),filtered('İndirimli pırlantalar',1,{material:'Pırlanta',sale:'1'}),link('Katalog','/katalog')])
 ]),
 entry('Erkek','/kategori/erkek',61,[
 male('Yüzük',67),male('Kolye',63),male('Bileklik',62),
 section('Erkek zincir',[filtered('Tüm erkek zincirleri',68,{design:'Erkek zincir'})]),
 section('Aksesuar',[
  filtered('Tespih',121,{category:'erkek',design:'Tespih'}),
  filtered('Kol Düğmesi',64,{category:'erkek',design:'Kol Düğmesi'}),
  filtered('Yaka İğnesi',122,{category:'erkek',design:'Yaka İğnesi'})
 ]),
 section('Küpe',[filtered('Erkek küpe',123,{category:'erkek',design:'Küpe'})])
 ]),
 entry('Çocuk','/kategori/cocuk',73,[section('Bileklikler',[filtered('Kişiselleştirilmiş künye',127,{category:'cocuk',design:'Künye'}),filtered('Çocuk bileklik',71,{category:'cocuk',design:'Bileklik'})]),family('cocuk',72,['Küpe','Yüzük','Kolye','Bebek İğnesi'],undefined,'Çocuk takıları')]),
 entry('Zincir','/kategori/zincir',114,[family('zincir',111,['Kolye','Bileklik','Gurmet','Örgü']),section('Erkek zincir',[filtered('Kolye',68,{design:'Erkek zincir',q:'kolye'}),filtered('Bileklik',62,{design:'Erkek zincir',q:'bileklik'})])]),
 entry('Koleksiyonlar','/koleksiyonlar',14,[section('Lunera koleksiyonları',collections.map((c,i)=>link(c.name,'/koleksiyon/'+c.slug,[1,12,3,4,5,6,114,14][i]))),section('Keşfet',[link('Hediye rehberi','/hediyeler'),link('Fırsatlar','/kampanyalar'),link('Yeni gelenler','/kategori/yeni'),link('Markalar','/markalar'),link('Katalog','/katalog')])]),
 entry('Monte Zincir','/koleksiyon/monte',114,[section('Monte',['bileklik','kolye','yuzuk','kupe','zincir'].map(category=>filtered('Monte '+names[category],114,{category,collection:'monte'}))),section('Seriler',['Cuff','Aqua'].map(design=>filtered(design,47,{design,collection:'monte'})))]),
 entry('Aynı Gün Kargo','/kategori/ayni-gun-kargo',34,[same('Altın'),same('Pırlanta'),section('Hızlı gönderim',[filtered('Monte Zincir',114,{collection:'monte',sameDay:'1'}),filtered('Tektaş',91,{category:'tektas',sameDay:'1'}),filtered('Pırlanta baget',2,{design:'Baget',sameDay:'1',material:'Pırlanta'}),filtered('Erkek',61,{category:'erkek',sameDay:'1'}),filtered('Çocuk',71,{category:'cocuk',sameDay:'1'})])]),
 entry('Geometri Koleksiyonu','/koleksiyon/geometri',14,[
  section('Yüzükler',[
   filtered('Yüzük',6,{category:'yuzuk',collection:'geometri'}),
   filtered('Alyans',87,{category:'alyans',collection:'geometri'}),
   filtered('Tektaş',98,{category:'tektas',collection:'geometri'})
  ]),
  section('Kolye ve küpe',[
   filtered('Küpe',26,{category:'kupe',collection:'geometri'}),
   filtered('Kolye',14,{category:'kolye',collection:'geometri'})
  ]),
  section('Bilek takıları',[
   filtered('Bileklik',38,{category:'bileklik',collection:'geometri'}),
   filtered('Bilezik',48,{category:'bilezik',collection:'geometri'}),
   filtered('Halhal',58,{category:'halhal',collection:'geometri'})
  ])
 ])
]
