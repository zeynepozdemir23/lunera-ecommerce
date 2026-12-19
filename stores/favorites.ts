import {defineStore} from 'pinia'
import type {Product} from '~/types'
export const useFavoritesStore=defineStore('favorites',()=>{
 const items=ref<Product[]>([])
 const contains=(id:string)=>items.value.some(p=>p.id===id)
 function toggle(product:Product){if(contains(product.id))items.value=items.value.filter(p=>p.id!==product.id);else items.value.push(product)}
 return {items,contains,toggle}
})
