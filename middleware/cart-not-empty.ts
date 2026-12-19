export default defineNuxtRouteMiddleware(()=>{if(import.meta.client&&useCartStore().count===0)return navigateTo('/sepet')})
