import {catalogFetch} from "~/utils/catalogFetch";
import type {ApiResponse,Product,ProductFilters} from '~/types'
export function useProducts(filters:Ref<ProductFilters>|ComputedRef<ProductFilters>,key:string){return useAsyncData(key,()=> catalogFetch<Product[]>('products',filters.value),{watch:[filters]})}
