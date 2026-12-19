import {catalogResponse} from '../../../server-api/catalog'
import type {ProductFilters} from '../../../types'
export default defineEventHandler(async event=>{
  const path=getRouterParam(event,'path')||''
  const query=getQuery(event) as ProductFilters
  const base=useRuntimeConfig(event).catalogApi
  try{return await $fetch(base+'/'+path,{query,timeout:1500,retry:0})}
  catch {
    const result=catalogResponse(path,query)
    setResponseStatus(event,result.status)
    return result.body
  }
})
