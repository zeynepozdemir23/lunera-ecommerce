import products from './server-api/data/products.json'
import categories from './server-api/data/categories.json'
import collections from './server-api/data/collections.json'
import brands from './server-api/data/brands.json'
import {giftLinks,infoLinks} from './utils/navigation'
import {articles} from './utils/articles'
const staticMode=process.argv.includes('generate') || process.env.NUXT_STATIC_GENERATE==='1'
const generatedRoutes=staticMode?[
  '/', '/kategori/tumu','/kategori/altin','/kategori/pirlanta','/kategori/gumus','/kategori/yeni','/kategori/ayni-gun-kargo','/kategori/cok-satan','/kategori/hediye-onerileri',
  ...products.map(p=>'/urun/'+p.id),...categories.map(c=>'/kategori/'+c.slug),...collections.map(c=>'/koleksiyon/'+c.slug),...brands.map(b=>'/marka/'+b.slug),...giftLinks.map(g=>'/hediye/'+g[0]),...infoLinks.map(i=>'/bilgi/'+i[0]),...articles.map(a=>'/blog/'+a.slug),
  '/arama','/koleksiyonlar','/markalar','/hediyeler','/kampanyalar','/katalog','/magazalar','/blog','/sertifika','/siparis-takibi',
  '/sepet','/giris','/kayit','/sifre-sifirlama','/favoriler','/odeme','/siparis-onayi','/hesabim','/hesabim/adresler','/hesabim/siparisler','/hesabim/yorumlar'
]:[]
export default defineNuxtConfig({
  compatibilityDate:'2025-11-01',
  modules:['@pinia/nuxt'],
  css:['~/assets/css/main.css'],
  components:[{path:'~/components',pathPrefix:false}],
  typescript:{strict:true,typeCheck:false},
  devtools:{enabled:false},
  experimental:{payloadExtraction:false},
  app:{head:{htmlAttrs:{lang:'tr'},title:'Lunera | Mücevher',meta:[{name:'description',content:'Özgün mücevher alışveriş deneyimi.'},{name:'theme-color',content:'#163d35'}]}},
  runtimeConfig:{catalogApi:'http://localhost:3001/api',public:{firebaseApiKey:'',firebaseAuthDomain:'',firebaseProjectId:'',firebaseStorageBucket:'',firebaseMessagingSenderId:'',firebaseAppId:''}},
  routeRules:{
    '/':{ssr:true},'/kategori/**':{ssr:true},'/urun/**':{ssr:true},'/arama':{ssr:true},'/marka/**':{ssr:true},'/koleksiyon/**':{ssr:true},'/kampanyalar':{ssr:true},'/hediye/**':{ssr:true},
    '/hakkimizda':{prerender:true},'/sss':{prerender:true},'/iletisim':{prerender:true},'/gizlilik':{prerender:true},'/iade':{prerender:true},'/kullanim-kosullari':{prerender:true},'/site-haritasi':{prerender:true},
    '/sepet':{ssr:false},'/odeme':{ssr:false},'/hesabim':{ssr:false},'/odeme/**':{ssr:false},'/hesabim/**':{ssr:false},'/favoriler':{ssr:false},'/giris':{ssr:false},'/kayit':{ssr:false},'/sifre-sifirlama':{ssr:false},'/siparis-onayi':{ssr:false}
  },
  nitro:{prerender:{crawlLinks:false,routes:[...generatedRoutes,'/hakkimizda','/sss','/iletisim','/gizlilik','/iade','/kullanim-kosullari','/site-haritasi']}}
})
