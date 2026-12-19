import type {ApiResponse,ProductFilters} from '~/types'
export async function catalogFetch<T>(path:string,query?:ProductFilters):Promise<ApiResponse<T>>{
  try{
    const result=await $fetch<ApiResponse<T>>('/api/catalog/'+path,{query})
    if(result&&typeof result==='object'&&'data' in result)return result
    throw new Error('Invalid catalog response')
  }catch(error){
    if(import.meta.server)throw error
    const {catalogResponse}=await import('../server-api/catalog')
    const result=catalogResponse(path,query)
    if(result.status!==200)throw error
    return result.body as ApiResponse<T>
  }
}
