import {catalogFetch} from "~/utils/catalogFetch";
import {defineStore} from 'pinia'
import type {Category,Brand,Collection,ApiResponse} from '~/types'
export const useCatalogStore=defineStore('catalog',()=>{
 const categories=ref<Category[]>([]),brands=ref<Brand[]>([]),collections=ref<Collection[]>([])
 async function load(){const [a,b,c]=await Promise.all([catalogFetch<Category[]>('categories'),catalogFetch<Brand[]>('brands'),catalogFetch<Collection[]>('collections')]);categories.value=a.data;brands.value=b.data;collections.value=c.data}
 return {categories,brands,collections,load}
})
