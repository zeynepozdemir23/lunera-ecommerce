<script setup lang="ts">
import {catalogFetch} from "~/utils/catalogFetch";

import {UserRound,Heart,ShoppingBag,Menu,Truck,MapPin} from 'lucide-vue-next'
import {menus,photoSrc} from '~/utils/shopMenu'


const cart=useCartStore(),auth=useAuthStore(),ui=useUiStore(),favorites=useFavoritesStore()
const search=ref(''),debounced=useDebounce(search),suggestions=ref<{id:string;name:string}[]>([]),focused=ref(false),hover=ref('')
watch(search,()=>{suggestions.value=[]})
watch(debounced,async(q,_,onCleanup)=>{
 let current=true
 onCleanup(()=>{current=false})
 if(q.trim().length<2)return
 try{
  const result=await catalogFetch<{id:string;name:string}[]>('suggestions',{q:q.trim()})
  if(current&&search.value===q)suggestions.value=result.data
 }catch{if(current)suggestions.value=[]}
})
function goSearch(q:string){
 focused.value=false
 hover.value=''
 navigateTo({path:'/arama',query:{q:q.trim()}})
}
function leaveSearch(e:FocusEvent){
 if(!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node|null))focused.value=false
}
const catalog=useCatalogStore()
await callOnce('shop-navigation',()=>catalog.load())
const nav=computed(()=>menus.map(m=>m.to==='/koleksiyonlar'&&catalog.collections.length?{...m,groups:m.groups.map((g,i)=>i?g:{...g,links:catalog.collections.map((c,j)=>({label:c.name,to:'/koleksiyon/'+c.slug,photo:g.links[j]?.photo||1}))})}:m))
const active=computed(()=>nav.value.find(m=>m.label===hover.value&&m.groups.length))
const route=useRoute()
watch(()=>route.fullPath,()=>{hover.value='';focused.value=false;ui.close()})
function leave(e:FocusEvent){if(!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node|null))hover.value=''}
</script>
<template>
<header class="site-header" @keydown.esc="hover='';focused=false">
 <div class="announcement"><NuxtLink to="/sertifika">LUNERA GÜVENCEMDE · DİJİTAL SERTİFİKA</NuxtLink></div>
 <div class="head-main container">
  <div class="header-left">
   <IconButton class="mobile-only" label="Menü" @click="ui.drawer='menu'"><Menu/></IconButton>
   <NuxtLink class="desktop-only subtle-link" to="/magazalar"><MapPin :size="18"/> Mağazalar</NuxtLink>
   <button class="icon-btn desktop-only" aria-label="Hesabım" @click="auth.loggedIn?navigateTo('/hesabim'):ui.modal='login'"><UserRound/></button>
   <NuxtLink class="desktop-only icon-btn" aria-label="Sipariş takibi" to="/siparis-takibi"><Truck/></NuxtLink>
   <NuxtLink class="desktop-only icon-btn" to="/favoriler" aria-label="Favoriler"><Heart/><ClientOnly><span v-if="favorites.items.length" class="counter">{{favorites.items.length}}</span></ClientOnly></NuxtLink>
  </div>
  <NuxtLink to="/" class="brand">LUNERA<small>FINE JEWELLERY</small></NuxtLink>
  <div class="header-actions">
   <div class="search-wrap desktop-only" @focusin="focused=true" @focusout="leaveSearch">
    <SearchBar v-model="search" @search="goSearch"/>
    <div v-if="focused&&suggestions.length" class="suggestions" @mousedown.prevent @click="focused=false">
     <NuxtLink v-for="s in suggestions" :key="s.id" :to="'/urun/'+s.id">{{s.name}}</NuxtLink>
     <button class="text-link" @click="goSearch(search)">Tüm sonuçları gör</button>
    </div>
   </div>
   <button class="icon-btn mobile-only" aria-label="Hesabım" @click="auth.loggedIn?navigateTo('/hesabim'):ui.modal='login'"><UserRound/></button>
   <NuxtLink class="mobile-only icon-btn" to="/favoriler" aria-label="Favoriler"><Heart/><ClientOnly><span v-if="favorites.items.length" class="counter">{{favorites.items.length}}</span></ClientOnly></NuxtLink>
   <button class="icon-btn" aria-label="Sepetim" @click="ui.drawer='cart'"><ShoppingBag/><ClientOnly><span class="counter">{{cart.count}}</span></ClientOnly></button>
  </div>
 </div>
 <div class="nav-wrap" @mouseleave="hover=''" @focusout="leave">
  <nav class="main-nav" aria-label="Ana menü">
   <NuxtLink v-for="m in nav" :key="m.to" :class="{open:active===m}" :to="m.to" @mouseenter="hover=m.label" @focus="hover=m.label" @click="hover=''">{{m.label}}</NuxtLink>
  </nav>
  <div v-if="active" class="shop-panel">
   <div class="shop-inner">
    <div class="shop-rail">
     <NuxtLink :to="active.to"><img :src="photoSrc(active.photo)" alt="">{{active.label}} · Tümü</NuxtLink>
     <NuxtLink v-for="g in active.groups.slice(0,5)" :key="g.heading" :to="g.links[0]!.to"><img :src="photoSrc(g.links[0]!.photo)" alt="">{{g.links[0]!.label}}</NuxtLink>
    </div>
    <div class="shop-columns"><div v-for="g in active.groups" :key="g.heading">
     <strong>{{g.heading}}</strong>
     <NuxtLink v-for="l in g.links" :key="l.to" :to="l.to">{{l.label}}</NuxtLink>
    </div></div>
    <NuxtLink v-if="active.groups.length<6 || active.to==='/kategori/erkek'" class="shop-poster" :to="active.to"><img :src="photoSrc(active.photo)" :alt="active.label">{{active.label}} →</NuxtLink>
   </div>
  </div>
 </div>
 <div class="mobile-search" @focusin="focused=true" @focusout="leaveSearch">
    <SearchBar v-model="search" @search="goSearch"/>
    <div v-if="focused&&suggestions.length" class="suggestions" @mousedown.prevent @click="focused=false">
     <NuxtLink v-for="s in suggestions" :key="s.id" :to="'/urun/'+s.id">{{s.name}}</NuxtLink>
     <button class="text-link" @click="goSearch(search)">Tüm sonuçları gör</button>
    </div>
   </div>
</header>
</template>
