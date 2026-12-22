<script setup lang="ts">import type {ProductFilters} from '~/types';import {categoriesNav} from '~/utils/navigation';const route=useRoute();const slug=computed(()=>String(route.params.slug));const specials:Record<string,string>={tumu:'Tüm mücevherler',altin:'Altın Mücevher',pirlanta:'Pırlanta Mücevher',gumus:'Gümüş Mücevher',yeni:'Yeni Gelenler','ayni-gun-kargo':'Aynı Gün Kargo','cok-satan':'En Beğenilenler','hediye-onerileri':'15.000 TL Altı Hediyeler'};
const read=(key:string)=>typeof route.query[key]==='string'?route.query[key]:undefined
const initial=computed<ProductFilters>(()=>{
 const f:ProductFilters={}
 if(categoriesNav.some(c=>c.slug===slug.value)) f.category=slug.value
 if(slug.value==='altin') f.material='Altın'
 if(slug.value==='pirlanta') f.material='Pırlanta'
 if(slug.value==='gumus') f.material='Gümüş'
 if(slug.value==='yeni') f.sort='newest'
 if(slug.value==='cok-satan') f.sort='rating'
 if(slug.value==='ayni-gun-kargo') f.sameDay='1'
 if(slug.value==='hediye-onerileri') f.max=15000
 for(const k of ['material','karat','collection','gift','sort','design','q','sale','sameDay'] as const){
  const value=read(k)
  if(value) f[k]=value
 }
 if(read('max')) f.max=Number(read('max'))
 return f
})
const title=computed(()=>{
 const f=initial.value
 const label=specials[slug.value]||categoriesNav.find(c=>c.slug===slug.value)?.name
 const productLabel = ['erkek','cocuk'].includes(slug.value)
   ? [label,f.design]
   : [f.design,slug.value==='tumu'&&Object.keys(f).length?'':label]
 const parts=[read('sameDay')?'Aynı gün kargo':'',f.gift?'Yılbaşı':'',f.collection==='monte'?'Monte':f.collection==='geometri'?'Geometri':'',read('material'),f.karat,...productLabel,f.q,read('max')&&f.max?f.max.toLocaleString('tr-TR')+' TL altı':'',f.sale?'İndirimli':'',read('sort')==='rating'?'En beğenilenler':'']
 return parts.filter(Boolean).join(' ')
})
if(!specials[slug.value]&&!categoriesNav.some(c=>c.slug===slug.value))throw createError({statusCode:404,statusMessage:'Kategori bulunamadı'});usePageSeo(title)</script>
<template><CatalogListing :key="route.fullPath" :title="title" description="Tarzınıza uygun özgün tasarımları keşfedin." :initial="initial"/></template>
