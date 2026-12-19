import {defineStore} from 'pinia'
import type {CartItem,Product} from '~/types'
export const useCartStore=defineStore('cart',()=>{
 const items=ref<CartItem[]>([])
 const coupon=ref('')
 const count=computed(()=>items.value.reduce((s,i)=>s+i.quantity,0))
 const subtotal=computed(()=>items.value.reduce((s,i)=>s+i.product.price*i.quantity,0))
 const discount=computed(()=>coupon.value.toUpperCase()==='LUNERA10'?subtotal.value*.1:0)
 const total=computed(()=>subtotal.value-discount.value)
 function add(product:Product,size:string,quantity=1){const existing=items.value.find(i=>i.product.id===product.id&&i.size===size);if(existing)existing.quantity=Math.min(product.stock,existing.quantity+quantity);else items.value.push({product,size,quantity:Math.max(1,Math.min(quantity,product.stock))})}
 function remove(productId:string,size:string){items.value=items.value.filter(i=>i.product.id!==productId||i.size!==size)}
 function update(id:string,size:string,quantity:number){const item=items.value.find(i=>i.product.id===id&&i.size===size);if(item)item.quantity=Math.max(1,Math.min(item.product.stock,quantity))}
 function clear(){items.value=[];coupon.value=''}
 return {items,coupon,count,subtotal,discount,total,add,remove,update,clear}
})
