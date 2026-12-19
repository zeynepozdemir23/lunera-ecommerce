export default defineNuxtRouteMiddleware(to=>{if(import.meta.client&& !useAuthStore().loggedIn)return navigateTo({path:'/giris',query:{next:to.fullPath}})})
