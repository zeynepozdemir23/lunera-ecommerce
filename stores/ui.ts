import {defineStore} from 'pinia'
import type {Product} from '~/types'
export const useUiStore=defineStore('ui',()=>{
 const drawer=ref<'cart'|'menu'|null>(null),modal=ref<'login'|'preview'|null>(null),preview=ref<Product|null>(null),toast=ref('')
 let timer:ReturnType<typeof setTimeout>|undefined
 function notify(message:string){toast.value=message;if(timer)clearTimeout(timer);timer=setTimeout(()=>toast.value='',3500)}
 function quickView(p:Product){preview.value=p;modal.value='preview'}
 function close(){drawer.value=null;modal.value=null}
 return {drawer,modal,preview,toast,notify,quickView,close}
})
