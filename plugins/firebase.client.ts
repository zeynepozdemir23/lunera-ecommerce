import {initializeApp} from 'firebase/app'
import {getAuth,onAuthStateChanged} from 'firebase/auth'
import {getFirestore,doc,getDoc,setDoc} from 'firebase/firestore'
import products from '~/server-api/data/products.json'
import type {Address,CartItem,Order,Product,Review,User} from '~/types'
export default defineNuxtPlugin(async()=>{
 const config=useRuntimeConfig().public
 const enabled=!!(config.firebaseApiKey&&config.firebaseProjectId&&config.firebaseAppId)
 const app=enabled?initializeApp({apiKey:config.firebaseApiKey,authDomain:config.firebaseAuthDomain,projectId:config.firebaseProjectId,storageBucket:config.firebaseStorageBucket,messagingSenderId:config.firebaseMessagingSenderId,appId:config.firebaseAppId}):null
 const firebase=app?{auth:getAuth(app),db:getFirestore(app)}:null
 const auth=useAuthStore(),cart=useCartStore(),favorites=useFavoritesStore(),account=useAccountStore()
 type State={items:CartItem[];coupon:string;favorites:Product[];addresses:Address[];orders:Order[];reviews:Review[]}
 const empty=():State=>({items:[],coupon:'',favorites:[],addresses:[],orders:[],reviews:[]})
 const snapshot=():State=>JSON.parse(JSON.stringify({items:cart.items,coupon:cart.coupon,favorites:favorites.items,addresses:account.addresses,orders:account.orders,reviews:account.reviews}))
 let loading=true,active='guest',revision=0
 function localRead(key:string):State{try{return {...empty(),...JSON.parse(localStorage.getItem('lunera-data:'+key)||'{}')}}catch{return empty()}}
 function apply(s:State){cart.items=s.items;cart.coupon=s.coupon;favorites.items=s.favorites;account.addresses=s.addresses;account.orders=s.orders;account.reviews=s.reviews}
 async function load(uid:string){
   const ticket=++revision;loading=true;const guest=active==='guest'?snapshot():empty();active=uid
   let state=localRead(uid)
   let cloudLoaded=false
   if(!firebase&&uid==='demo-demo@lunera.test'&&!localStorage.getItem('lunera-data:'+uid)) {
     const address:Address={id:'demo-address',title:'Demo Ev',name:'Demo Kullanıcı',phone:'05000000000',city:'İstanbul',district:'Kadıköy',street:'Örnek Mahalle, Demo Sokak 1',postalCode:'34710'};const product=products[0] as Product;state.addresses=[address];state.orders=[{id:'LN-DEMO2026',items:[{product,quantity:1,size:product.sizes[0]||'Standart'}],total:product.price,address,shipping:'Standart kargo',payment:'Demo havale',date:'2026-12-01T12:00:00Z',status:'Teslim edildi'}]
   }
   if(firebase&&uid!=='guest'){
    try{const keys=['carts','favorites','addresses','orders','reviews'] as const
     const docs=await Promise.all(keys.map(k=>getDoc(doc(firebase.db,k,uid))))
     const values=docs.map(d=>d.data())
     cloudLoaded=true
     state={items:(values[0]?.items||[]) as CartItem[],coupon:values[0]?.coupon||'',favorites:(values[1]?.items||[]) as Product[],addresses:(values[2]?.items||[]) as Address[],orders:(values[3]?.items||[]) as Order[],reviews:(values[4]?.items||[]) as Review[]}
    }catch{useUiStore().notify('Çevrimdışı yerel veriler kullanılıyor.')}
   }
   if(ticket!==revision)return
   if(uid!=='guest'&&guest.items.length){
     if(guest.coupon.trim()) state.coupon=guest.coupon.trim().toUpperCase()
     for(const item of guest.items){const existing=state.items.find(x=>x.product.id===item.product.id&&x.size===item.size);if(existing)existing.quantity=Math.min(existing.product.stock,existing.quantity+item.quantity);else state.items.push(item)}
   }
   if(uid!=='guest'&&guest.favorites.length)for(const product of guest.favorites){if(!state.favorites.some(p=>p.id===product.id))state.favorites.push(product)}
   apply(state);localStorage.setItem('lunera-data:'+uid,JSON.stringify(state))
   const merged=uid!=='guest'&&(guest.items.length>0||guest.favorites.length>0)
   if(merged)localStorage.removeItem('lunera-data:guest')
   loading=false
   // Store watchers are suspended while loading. Persist only the merged collections.
   if(firebase&&cloudLoaded&&merged){
     const writes=[]
     if(guest.items.length)writes.push(setDoc(doc(firebase.db,'carts',uid),{items:state.items,coupon:state.coupon}))
     if(guest.favorites.length)writes.push(setDoc(doc(firebase.db,'favorites',uid),{items:state.favorites}))
     void Promise.all(writes).catch(()=>useUiStore().notify('Birleştirilen veriler yalnızca bu cihazda kaydedildi.'))
   }
 }
 if(firebase){await new Promise<void>(resolve=>{const stop=onAuthStateChanged(firebase.auth,current=>{auth.user=current?{uid:current.uid,email:current.email||'',name:current.displayName||current.email?.split('@')[0]||'Üye'}:null;stop();resolve()})});onAuthStateChanged(firebase.auth,current=>{auth.user=current?{uid:current.uid,email:current.email||'',name:current.displayName||current.email?.split('@')[0]||'Üye'}:null})}
 else {try{auth.user=JSON.parse(localStorage.getItem('lunera-session')||'null') as User|null}catch{auth.user=null}}
 await load(auth.user?.uid||'guest');auth.ready=true
 let pendingAccount=Promise.resolve()
 watch(()=>auth.user?.uid,uid=>{
   pendingAccount=load(uid||'guest')
 },{flush:'sync'})
 let timer:ReturnType<typeof setTimeout>|undefined
 watch(()=>[cart.items,cart.coupon,favorites.items,account.addresses,account.orders,account.reviews],()=>{if(loading)return;const uid=active,state=snapshot();localStorage.setItem('lunera-data:'+uid,JSON.stringify(state))
  if(firebase&&uid!=='guest'){if(timer)clearTimeout(timer);timer=setTimeout(async()=>{if(active!==uid||auth.user?.uid!==uid)return;try{await Promise.all([setDoc(doc(firebase.db,'users',uid),{name:auth.user?.name||'',email:auth.user?.email||''}),setDoc(doc(firebase.db,'carts',uid),{items:state.items,coupon:state.coupon}),...(['favorites','addresses','orders','reviews'] as const).map(k=>setDoc(doc(firebase.db,k,uid),{items:state[k]}))])}catch{useUiStore().notify('Bulut eşitlemesi yapılamadı. Yerel kayıt korundu.')}},250)}
 },{deep:true,flush:'sync'})
 return {provide:{firebase,waitForAccount:()=>pendingAccount}}
})
