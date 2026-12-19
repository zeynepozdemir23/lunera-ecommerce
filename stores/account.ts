import {defineStore} from 'pinia'
import type {Address,Order,Review} from '~/types'
import {newId} from '~/utils/format'
export const useAccountStore=defineStore('account',()=>{
 const addresses=ref<Address[]>([]),orders=ref<Order[]>([]),reviews=ref<Review[]>([])
 function saveAddress(address:Address){const i=addresses.value.findIndex(a=>a.id===address.id);if(i>=0)addresses.value[i]={...address};else addresses.value.push({...address,id:address.id||newId()})}
 function removeAddress(id:string){addresses.value=addresses.value.filter(a=>a.id!==id)}
 function saveOrder(order:Order){orders.value.unshift(order)}
 function addReview(review:Review){reviews.value.unshift(review)}
 return {addresses,orders,reviews,saveAddress,removeAddress,saveOrder,addReview}
})
